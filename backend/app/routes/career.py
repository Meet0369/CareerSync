"""Career routes — Recommendation engine, career explorer, career details."""

import asyncio
import uuid

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.database import get_db
from app.models import User, Career, CareerMatch, StudentProfile, StudentSkill, StudentInterest, Skill, Interest
from app.schemas import CareerResponse, CareerMatchResponse
from app.middleware.auth import get_current_user
from app.recommendation.engine import run_recommendation_engine
from app.ai.service import get_ai_service
from app.middleware.rate_limit import ai_rate_limit

router = APIRouter(prefix="/api", tags=["Career"])


@router.get("/careers", response_model=List[CareerResponse])
def list_careers(category: str = None, db: Session = Depends(get_db)):
    """List all careers, optionally filtered by category."""
    query = db.query(Career)
    if category:
        query = query.filter(Career.category == category)
    return query.order_by(Career.name).all()


@router.get("/careers/{career_id}", response_model=CareerResponse)
def get_career(career_id: str, db: Session = Depends(get_db)):
    career = db.query(Career).filter(Career.id == career_id).first()
    if not career:
        raise HTTPException(status_code=404, detail="Career not found")
    return career


@router.post("/career/recommend", response_model=List[CareerMatchResponse], dependencies=[Depends(ai_rate_limit)])
async def recommend_careers(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Run the recommendation engine and save results."""
    has_skills = db.query(StudentSkill.id).filter(StudentSkill.user_id == user.id).first() is not None
    has_interests = db.query(StudentInterest.id).filter(StudentInterest.user_id == user.id).first() is not None
    if not has_skills and not has_interests:
        raise HTTPException(status_code=400, detail="Not enough profile data. Please complete the assessment first.")

    # Run the engine
    results = run_recommendation_engine(db, user.id)

    # Clear old matches
    db.query(CareerMatch).filter(CareerMatch.user_id == user.id).delete()

    ai_service = get_ai_service()

    # Build student context for AI explanations
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    student_skills = (
        db.query(Skill.name)
        .join(StudentSkill, StudentSkill.skill_id == Skill.id)
        .filter(StudentSkill.user_id == user.id)
        .all()
    )
    student_interests = (
        db.query(Interest.name)
        .join(StudentInterest, StudentInterest.interest_id == Interest.id)
        .filter(StudentInterest.user_id == user.id)
        .all()
    )

    student_data = {
        "education_level": profile.education_level if profile else "",
        "stream": profile.stream if profile else "",
        "skills": [s[0] for s in student_skills],
        "interests": [i[0] for i in student_interests],
        "goals": profile.long_term_goals if profile else "",
    }

    # Generate explanations for the top 5 concurrently
    async def explain(result: dict) -> str:
        try:
            return await ai_service.generate_explanation(result["career_name"], result, student_data)
        except Exception:
            return f"Your profile shows a {result['match_percentage']}% compatibility with {result['career_name']}."

    explanations = await asyncio.gather(*(explain(r) for r in results[:5]))

    saved_results = []
    for i, result in enumerate(results):
        explanation = explanations[i] if i < len(explanations) else ""
        match_id = str(uuid.uuid4())
        match = CareerMatch(
            id=match_id,
            user_id=user.id,
            career_id=result["career_id"],
            match_percentage=result["match_percentage"],
            explanation=explanation,
            strong_matches=result["strong_matches"],
            areas_to_improve=result["areas_to_improve"],
            score_breakdown=result["score_breakdown"],
        )
        db.add(match)
        saved_results.append(
            CareerMatchResponse(
                id=match_id,
                career_id=result["career_id"],
                career_name=result["career_name"],
                career_category=result.get("career_category"),
                career_field=result.get("career_field"),
                career_description=result.get("career_description"),
                match_percentage=result["match_percentage"],
                explanation=explanation,
                strong_matches=result["strong_matches"],
                areas_to_improve=result["areas_to_improve"],
                score_breakdown=result["score_breakdown"],
                interest_alignment_reason=result.get("interest_alignment_reason"),
            )
        )

    db.commit()
    return saved_results


@router.get("/career/recommendations", response_model=List[CareerMatchResponse])
def get_recommendations(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Get previously saved career recommendations."""
    matches = (
        db.query(CareerMatch, Career)
        .join(Career, CareerMatch.career_id == Career.id)
        .filter(CareerMatch.user_id == user.id)
        .order_by(CareerMatch.match_percentage.desc())
        .all()
    )
    return [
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
            interest_alignment_reason=None,
            created_at=m.created_at,
        )
        for m, c in matches
    ]
