"""AI Mentor Chat routes."""

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models import User, ChatMessage, StudentProfile, StudentSkill, StudentInterest, Skill, Interest, CareerMatch, Career, Roadmap
from app.recommendation.engine import compute_skill_gaps
from app.schemas import ChatRequest, ChatMessageResponse
from app.middleware.auth import get_current_user
from app.ai.service import get_ai_service
from app.middleware.rate_limit import ai_rate_limit

router = APIRouter(prefix="/api/ai", tags=["AI Mentor"])


def _build_student_context(db: Session, user: User) -> dict:
    """Build student context for AI conversation."""
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    
    student_skills_query = (
        db.query(Skill.name, StudentSkill.proficiency_level)
        .join(StudentSkill, StudentSkill.skill_id == Skill.id)
        .filter(StudentSkill.user_id == user.id)
        .all()
    )
    skills = [s[0] for s in student_skills_query]
    skills_detailed = [
        {"name": s[0], "level": s[1] or "intermediate"}
        for s in student_skills_query
    ]

    interests = [
        i[0] for i in
        db.query(Interest.name)
        .join(StudentInterest, StudentInterest.interest_id == Interest.id)
        .filter(StudentInterest.user_id == user.id)
        .all()
    ]

    match_query = (
        db.query(CareerMatch, Career)
        .join(Career, CareerMatch.career_id == Career.id)
        .filter(CareerMatch.user_id == user.id)
        .order_by(CareerMatch.match_percentage.desc())
        .limit(5)
        .all()
    )
    top_careers = [c.name for _, c in match_query]
    career_matches = [
        {"name": c.name, "match_percentage": round(cm.match_percentage)}
        for cm, c in match_query
    ]

    target_career = top_careers[0] if top_careers else ""
    target_id = match_query[0][1].id if match_query else None

    # Everything the mentor may cite for each career: outlook, roadmap and courses, pay, stages, entry routes
    career_catalog = {
        c.name: {
            "outlook": c.future_outlook,
            "roadmap": c.roadmap_template,
            "field": c.field,
            "category": c.category,
            "description": c.description,
            "salary": c.average_salary_range,
            "progression": c.career_progression,
            "education": c.education_requirements,
            "responsibilities": c.responsibilities,
            "related": c.related_careers,
            "required_skills": c.required_skills,
            "projects": c.projects,
        }
        for c in db.query(Career).all()
    }

    # Most recent roadmap and the first step that isn't finished
    active_roadmap = None
    roadmap = (
        db.query(Roadmap).filter(Roadmap.user_id == user.id).order_by(Roadmap.created_at.desc()).first()
    )
    if roadmap:
        steps = list(roadmap.steps)
        current = next((s for s in steps if s.status != "completed"), None)
        career = db.query(Career).filter(Career.id == roadmap.career_id).first()
        active_roadmap = {
            "career": career.name if career else "",
            "completed": sum(1 for s in steps if s.status == "completed"),
            "total": len(steps),
            "current_step": {
                "number": current.step_number,
                "title": current.title,
                "description": current.description,
                "resources": current.resources or [],
                **(current.details or {}),
            } if current else None,
        }

    return {
        "name": user.name,
        "career_catalog": career_catalog,
        "active_roadmap": active_roadmap,
        "skill_gaps": compute_skill_gaps(db, user.id, target_id) if target_id else [],
        "education_level": profile.education_level if profile else "",
        "stream": profile.stream if profile else "",
        "skills": skills,
        "skills_detailed": skills_detailed,
        "interests": interests,
        "top_careers": top_careers,
        "career_matches": career_matches,
        "target_career": target_career,
        "goals": profile.long_term_goals if profile else "",
    }


@router.get("/status")
def mentor_status(user: User = Depends(get_current_user)):
    """Which engine answers the mentor: a real model (Claude or Gemini) or the built-in mentor."""
    service = get_ai_service()
    kind = type(service).__name__
    if kind == "ClaudeAIService":
        return {"provider": "claude", "model": service.model, "live_search": True}
    if kind == "GeminiAIService":
        return {"provider": "gemini", "model": getattr(service, "model_name", None), "live_search": False}
    return {"provider": "built-in", "model": None, "live_search": False}


@router.post("/chat", response_model=ChatMessageResponse, dependencies=[Depends(ai_rate_limit)])
async def chat(
    req: ChatRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Send a message to the AI career mentor."""
    # Save user message
    user_msg = ChatMessage(user_id=user.id, role="user", message=req.message)
    db.add(user_msg)
    db.flush()

    # Get conversation history
    history = (
        db.query(ChatMessage)
        .filter(ChatMessage.user_id == user.id)
        .order_by(ChatMessage.timestamp.desc())
        .limit(20)
        .all()
    )
    history.reverse()
    # The new message is passed separately, so leave it out of the history
    history_data = [{"role": m.role, "message": m.message} for m in history if m.id != user_msg.id]

    # Build student context
    student_context = _build_student_context(db, user)

    # Get AI response
    ai_service = get_ai_service()
    response_text = await ai_service.chat(req.message, student_context, history_data)

    # Save AI response
    ai_msg = ChatMessage(user_id=user.id, role="assistant", message=response_text)
    db.add(ai_msg)
    db.commit()
    db.refresh(ai_msg)

    return ai_msg


@router.get("/history", response_model=List[ChatMessageResponse])
def get_history(
    limit: int = Query(50, ge=1, le=200),
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get chat history for the current user."""
    messages = (
        db.query(ChatMessage)
        .filter(ChatMessage.user_id == user.id)
        .order_by(ChatMessage.timestamp.asc())
        .limit(limit)
        .all()
    )
    return messages


@router.delete("/history", status_code=204)
def clear_history(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Start a fresh conversation by deleting the user's chat history."""
    db.query(ChatMessage).filter(ChatMessage.user_id == user.id).delete()
    db.commit()
