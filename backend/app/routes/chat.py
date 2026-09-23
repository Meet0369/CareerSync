"""AI Mentor Chat routes."""

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models import User, ChatMessage, StudentProfile, StudentSkill, StudentInterest, Skill, Interest, CareerMatch, Career
from app.schemas import ChatRequest, ChatMessageResponse
from app.middleware.auth import get_current_user
from app.ai.service import get_ai_service
from app.middleware.rate_limit import ai_rate_limit

router = APIRouter(prefix="/api/ai", tags=["AI Mentor"])


def _build_student_context(db: Session, user: User) -> dict:
    """Build student context for AI conversation."""
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    
    student_skills_query = (
        db.query(Skill.name, StudentSkill.proficiency_level, StudentSkill.verified)
        .join(StudentSkill, StudentSkill.skill_id == Skill.id)
        .filter(StudentSkill.user_id == user.id)
        .all()
    )
    skills = [s[0] for s in student_skills_query]
    skills_detailed = [
        {"name": s[0], "level": s[1] or "Intermediate", "verified": s[2]}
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

    return {
        "name": user.name,
        "education_level": profile.education_level if profile else "",
        "stream": profile.stream if profile else "",
        "skills": skills,
        "skills_detailed": skills_detailed,
        "interests": interests,
        "top_careers": top_careers,
        "career_matches": career_matches,
        "target_career": top_careers[0] if top_careers else "",
        "goals": profile.long_term_goals if profile else "",
    }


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
