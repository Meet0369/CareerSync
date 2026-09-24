"""Dashboard route — Aggregated data for the student dashboard."""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import (
    User, CareerMatch, Career, SkillGap, Roadmap, RoadmapStep,
    Assessment, StudentSkill, Skill
)
from app.schemas import (
    DashboardResponse, UserResponse, CareerMatchResponse, RoadmapResponse, RoadmapStepResponse
)
from app.middleware.auth import get_current_user

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])


@router.get("", response_model=DashboardResponse)
def get_dashboard(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get aggregated dashboard data."""

    # Check if assessment completed
    assessment = db.query(Assessment).filter(Assessment.user_id == user.id).first()
    assessment_completed = assessment is not None

    # Top career matches
    matches = (
        db.query(CareerMatch, Career)
        .join(Career, CareerMatch.career_id == Career.id)
        .filter(CareerMatch.user_id == user.id)
        .order_by(CareerMatch.match_percentage.desc())
        .limit(5)
        .all()
    )
    top_matches = [
        CareerMatchResponse(
            id=m.id,
            career_id=m.career_id,
            career_name=c.name,
            career_category=c.category,
            career_field=c.field,
            career_description=c.description,
            match_percentage=m.match_percentage,
            explanation=m.explanation,
            strong_matches=m.strong_matches,
            areas_to_improve=m.areas_to_improve,
            score_breakdown=m.score_breakdown,
            created_at=m.created_at,
        )
        for m, c in matches
    ]

    # Career readiness (average of top match percentages)
    if top_matches:
        career_readiness = round(sum(m.match_percentage for m in top_matches) / len(top_matches), 1)
    else:
        career_readiness = 0.0

    # Skill gap summary for top career
    skill_gaps_summary = []
    if matches:
        top_career_id = matches[0][0].career_id
        gaps = (
            db.query(SkillGap)
            .filter(SkillGap.user_id == user.id, SkillGap.career_id == top_career_id)
            .order_by(SkillGap.gap_score.desc())
            .limit(6)
            .all()
        )
        skill_gaps_summary = [
            {
                "skill_name": g.skill_name,
                "current_level": g.current_level,
                "required_level": g.required_level,
                "gap_score": g.gap_score,
                "priority": g.priority,
            }
            for g in gaps
        ]

    # Current roadmap (most recent)
    current_roadmap = None
    roadmap = (
        db.query(Roadmap)
        .filter(Roadmap.user_id == user.id)
        .order_by(Roadmap.created_at.desc())
        .first()
    )
    if roadmap:
        career = db.query(Career).filter(Career.id == roadmap.career_id).first()
        steps = []
        completed = 0
        for step in roadmap.steps:
            steps.append(RoadmapStepResponse.model_validate(step))
            if step.status == "completed":
                completed += 1

        total = len(steps) if steps else 1
        progress = round((completed / total) * 100, 1)

        current_roadmap = RoadmapResponse(
            id=roadmap.id,
            career_id=roadmap.career_id,
            career_name=career.name if career else "Unknown",
            title=roadmap.title,
            duration=roadmap.duration,
            steps=steps,
            progress_percentage=progress,
            created_at=roadmap.created_at,
        )

    return DashboardResponse(
        user=UserResponse.model_validate(user),
        career_readiness=career_readiness,
        top_matches=top_matches,
        skill_gaps_summary=skill_gaps_summary,
        current_roadmap=current_roadmap,
        assessment_completed=assessment_completed,
    )
