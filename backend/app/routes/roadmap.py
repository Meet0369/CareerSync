"""Roadmap routes — Generate and manage personalized career roadmaps."""

import re
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models import User, Career, Roadmap, RoadmapStep, StudentProfile, StudentSkill, Skill
from app.schemas import RoadmapResponse, RoadmapStepResponse, RoadmapGenerateRequest, StepProgressUpdate
from app.middleware.auth import get_current_user
from app.recommendation.engine import compute_skill_gaps
from app.ai.service import get_ai_service
from app.middleware.rate_limit import ai_rate_limit

router = APIRouter(prefix="/api/roadmap", tags=["Roadmap"])


def _build_roadmap_response(roadmap: Roadmap, career: Career) -> RoadmapResponse:
    steps = []
    completed = 0
    for step in roadmap.steps:
        steps.append(RoadmapStepResponse.model_validate(step))
        if step.status == "completed":
            completed += 1

    total = len(steps) if steps else 1
    progress = round((completed / total) * 100, 1)

    return RoadmapResponse(
        id=roadmap.id,
        career_id=roadmap.career_id,
        career_name=career.name if career else "Unknown",
        title=roadmap.title,
        duration=roadmap.duration,
        summary=roadmap.summary,
        steps=steps,
        progress_percentage=progress,
        created_at=roadmap.created_at,
    )


def _total_months(steps: list) -> float:
    """Sum step durations like "3 weeks" or "1.5 months"; unknown formats count as one month."""
    total = 0.0
    for step in steps:
        text = str(step.get("estimated_duration") or step.get("duration") or "").lower()
        match = re.search(r"(\d+(?:\.\d+)?)", text)
        amount = float(match.group(1)) if match else 1.0
        if "week" in text:
            total += amount / 4.345
        elif "day" in text:
            total += amount / 30
        elif "year" in text:
            total += amount * 12
        else:
            total += amount
    return max(1.0, round(total * 2) / 2)  # nearest half month


def _step_note(gap: dict | None) -> str | None:
    """One sentence telling the student how this step relates to their own skill level."""
    if not gap:
        return None
    skill, current, required = gap["skill_name"], gap["current_level"], gap["required_level"]
    if gap["gap_score"] <= 0:
        return f"You already meet the level employers expect in {skill}. Move through this step quickly and use the milestone project to prove it."
    if current == 0:
        return f"{skill} is new for you, and that's completely fine. Start with the first resource and don't skip the basics."
    if gap["priority"] in ("critical", "high"):
        return f"This is one of your biggest gaps ({current}% today vs {required}% expected), so give it extra time rather than rushing ahead."
    return f"You already have a base in {skill} ({current}%). This step takes you to the {required}% level employers look for."


def _personal_summary(name: str, career_name: str, gaps: list, total_months: float) -> str:
    first = (name or "there").split()[0]
    biggest = [g["skill_name"] for g in gaps if g["gap_score"] >= 30][:3]
    strong = [g["skill_name"] for g in gaps if g["gap_score"] <= 0][:3]
    parts = [f"Hi {first}, this {career_name} roadmap is built around where you are today."]
    if strong:
        parts.append(f"You already have a head start in {', '.join(strong)}.")
    if biggest:
        parts.append(f"Your biggest gaps are {', '.join(biggest)}, and we've flagged the steps that cover them.")
    parts.append(
        f"At about 8–10 hours a week this takes roughly {total_months:g} months. Finish each step's milestone project "
        "before moving on; those projects become your portfolio. Mark steps as you go and your progress updates automatically."
    )
    return " ".join(parts)


@router.post("/generate", response_model=RoadmapResponse, dependencies=[Depends(ai_rate_limit)])
async def generate_roadmap(
    req: RoadmapGenerateRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Generate a personalized roadmap for a specific career."""
    career = db.query(Career).filter(Career.id == req.career_id).first()
    if not career:
        raise HTTPException(status_code=404, detail="Career not found")

    # Delete existing roadmap for this career
    existing = db.query(Roadmap).filter(
        Roadmap.user_id == user.id,
        Roadmap.career_id == req.career_id,
    ).first()
    if existing:
        db.delete(existing)
        db.flush()

    # Get skill gaps for this career
    gaps = compute_skill_gaps(db, user.id, req.career_id)

    # Get student context
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    student_skills = (
        db.query(Skill.name)
        .join(StudentSkill, StudentSkill.skill_id == Skill.id)
        .filter(StudentSkill.user_id == user.id)
        .all()
    )
    student_data = {
        "education_level": profile.education_level if profile else "",
        "skills": [s[0] for s in student_skills],
    }

    # Curated template first: its courses and checkpoints are hand-picked and verified.
    # AI (or the rule-based fallback) only fills in for careers without one.
    roadmap_steps = list(career.roadmap_template or [])
    if len(roadmap_steps) < 3:
        try:
            ai_steps = await get_ai_service().generate_roadmap(career.name, gaps, student_data)
            if ai_steps and len(ai_steps) >= 3:
                roadmap_steps = ai_steps
        except Exception:
            pass
    if not roadmap_steps:
        from app.ai.fallback import FallbackAIService
        roadmap_steps = await FallbackAIService().generate_roadmap(career.name, gaps, student_data)

    gaps_by_skill = {g["skill_name"]: g for g in gaps}

    total_months = _total_months(roadmap_steps)
    roadmap = Roadmap(
        user_id=user.id,
        career_id=req.career_id,
        title=f"{career.name} Career Roadmap",
        duration=f"{total_months:g} month{'s' if total_months != 1 else ''}",
        summary=_personal_summary(user.name, career.name, gaps, total_months),
    )
    db.add(roadmap)
    db.flush()

    for i, step_data in enumerate(roadmap_steps, 1):
        skill = step_data.get("skill", "")
        details = {
            key: step_data[key]
            for key in ("weekly_plan", "milestone_project", "checkpoint", "coach_tip")
            if step_data.get(key)
        }
        note = _step_note(gaps_by_skill.get(skill))
        if note:
            details["personal_note"] = note
        db.add(RoadmapStep(
            roadmap_id=roadmap.id,
            step_number=i,
            title=step_data.get("title", f"Step {i}"),
            description=step_data.get("description", ""),
            skill=skill,
            estimated_duration=step_data.get("estimated_duration", step_data.get("duration", "1 month")),
            status="not_started",
            resources=step_data.get("resources"),
            details=details or None,
        ))

    db.commit()
    db.refresh(roadmap)

    return _build_roadmap_response(roadmap, career)


@router.get("", response_model=List[RoadmapResponse])
def get_roadmaps(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get all roadmaps for the current user."""
    roadmaps = db.query(Roadmap).filter(Roadmap.user_id == user.id).order_by(Roadmap.created_at.desc()).all()
    results = []
    for rm in roadmaps:
        career = db.query(Career).filter(Career.id == rm.career_id).first()
        results.append(_build_roadmap_response(rm, career))
    return results


@router.put("/{step_id}/progress", response_model=RoadmapStepResponse)
def update_step_progress(
    step_id: str,
    data: StepProgressUpdate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Update the status of a roadmap step."""
    step = (
        db.query(RoadmapStep)
        .join(Roadmap, RoadmapStep.roadmap_id == Roadmap.id)
        .filter(RoadmapStep.id == step_id, Roadmap.user_id == user.id)
        .first()
    )
    if not step:
        raise HTTPException(status_code=404, detail="Roadmap step not found")

    if data.status not in ("not_started", "in_progress", "completed"):
        raise HTTPException(status_code=400, detail="Invalid status")

    step.status = data.status
    db.commit()
    db.refresh(step)
    return step
