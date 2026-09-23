"""Skill gap analysis routes."""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models import User, Career, CareerMatch, SkillGap as SkillGapModel
from app.schemas import SkillGapResponse, SkillGapSummary
from app.middleware.auth import get_current_user
from app.recommendation.engine import compute_skill_gaps

router = APIRouter(prefix="/api/skills", tags=["Skill Gap"])


@router.get("/gaps", response_model=List[SkillGapSummary])
def get_skill_gaps(
    career_id: str = None,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Get skill gap analysis. If career_id is provided, only for that career. Otherwise for top matches."""
    if career_id:
        career = db.query(Career).filter(Career.id == career_id).first()
        if not career:
            raise HTTPException(status_code=404, detail="Career not found")
        careers_to_analyze = [(career, None)]
    else:
        # Get top 3 matched careers
        matches = (
            db.query(CareerMatch, Career)
            .join(Career, CareerMatch.career_id == Career.id)
            .filter(CareerMatch.user_id == user.id)
            .order_by(CareerMatch.match_percentage.desc())
            .limit(3)
            .all()
        )
        if not matches:
            return []
        careers_to_analyze = [(c, m) for m, c in matches]

    results = []
    for career, match in careers_to_analyze:
        gaps = compute_skill_gaps(db, user.id, career.id)

        # Save/update skill gaps in database
        db.query(SkillGapModel).filter(
            SkillGapModel.user_id == user.id,
            SkillGapModel.career_id == career.id,
        ).delete()

        import uuid
        gap_responses = []
        for g in gaps:
            gap_id = str(uuid.uuid4())
            gap_model = SkillGapModel(
                id=gap_id,
                user_id=user.id,
                career_id=career.id,
                skill_name=g["skill_name"],
                current_level=g["current_level"],
                required_level=g["required_level"],
                gap_score=g["gap_score"],
                priority=g["priority"],
            )
            db.add(gap_model)
            gap_responses.append(
                SkillGapResponse(
                    id=gap_id,
                    career_id=career.id,
                    career_name=career.name,
                    skill_name=g["skill_name"],
                    current_level=g["current_level"],
                    required_level=g["required_level"],
                    gap_score=g["gap_score"],
                    priority=g["priority"],
                )
            )

        # Calculate overall readiness
        if gaps:
            avg_gap = sum(g["gap_score"] for g in gaps) / len(gaps)
            readiness = max(0, min(100, 100 - avg_gap))
        else:
            readiness = 100.0

        priority_skills = [g["skill_name"] for g in gaps if g["priority"] in ("critical", "high")]

        results.append(
            SkillGapSummary(
                career_id=career.id,
                career_name=career.name,
                gaps=gap_responses,
                priority_skills=priority_skills,
                overall_readiness=round(readiness, 1),
            )
        )

    db.commit()
    return results
