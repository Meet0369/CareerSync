"""Assessment routes — Submit multi-step career assessment."""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import (
    User, StudentProfile, AcademicRecord, StudentSkill, StudentInterest,
    Skill, Interest, Assessment
)
from app.schemas import AssessmentSubmit, AssessmentResponse
from app.middleware.auth import get_current_user

router = APIRouter(prefix="/api/assessment", tags=["Assessment"])


@router.post("", response_model=AssessmentResponse)
def submit_assessment(data: AssessmentSubmit, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Submit a complete career assessment (all 5 steps)."""

    # Step 1 — Update profile
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    if not profile:
        profile = StudentProfile(user_id=user.id)
        db.add(profile)

    profile_data = data.profile.model_dump(exclude_unset=True)
    for key, value in profile_data.items():
        setattr(profile, key, value)

    # Step 2 — Update academic records
    db.query(AcademicRecord).filter(AcademicRecord.user_id == user.id).delete()
    for academic in data.academics:
        d = academic.model_dump()
        if d.get("percentage") is not None:
            d["percentage"] = max(0.0, min(100.0, float(d["percentage"])))
        db.add(AcademicRecord(user_id=user.id, **d))

    # Step 3 — Update skills
    db.query(StudentSkill).filter(StudentSkill.user_id == user.id).delete()
    for skill_data in data.skills:
        skill_name = skill_data.name.strip()
        proficiency = skill_data.proficiency_level
        skill = db.query(Skill).filter(Skill.name == skill_name).first()
        if not skill:
            skill = Skill(name=skill_name, category="other")
            db.add(skill)
            db.flush()
        db.add(StudentSkill(user_id=user.id, skill_id=skill.id, proficiency_level=proficiency))

    # Step 4 — Update interests
    db.query(StudentInterest).filter(StudentInterest.user_id == user.id).delete()
    for interest_data in data.interests:
        interest_name = interest_data.name.strip()
        interest_level = interest_data.interest_level
        interest = db.query(Interest).filter(Interest.name == interest_name).first()
        if not interest:
            interest = Interest(name=interest_name, category="other")
            db.add(interest)
            db.flush()
        db.add(StudentInterest(user_id=user.id, interest_id=interest.id, interest_level=interest_level))

    # Step 5 — Save preferences and goals in profile
    if data.preferences:
        profile.preferred_work_style = data.preferences.get("work_style", profile.preferred_work_style)

    if data.goals:
        profile.short_term_goals = data.goals.get("short_term", profile.short_term_goals)
        profile.long_term_goals = data.goals.get("long_term", profile.long_term_goals)
        profile.preferred_industry = data.goals.get("preferred_industry", profile.preferred_industry)
        profile.higher_study_plans = data.goals.get("higher_study_plans", profile.higher_study_plans)

    # Create assessment record
    assessment = Assessment(
        user_id=user.id,
        assessment_type="full",
        answers={
            "profile": profile_data,
            "academics": [a.model_dump() for a in data.academics],
            "skills": [s.model_dump() for s in data.skills],
            "interests": [i.model_dump() for i in data.interests],
            "preferences": data.preferences,
            "goals": data.goals,
        },
        score=100.0,  # Completion score
    )
    db.add(assessment)
    db.commit()
    db.refresh(assessment)

    return assessment


@router.get("/{assessment_id}", response_model=AssessmentResponse)
def get_assessment(assessment_id: str, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    assessment = db.query(Assessment).filter(
        Assessment.id == assessment_id,
        Assessment.user_id == user.id,
    ).first()
    if not assessment:
        raise HTTPException(status_code=404, detail="Assessment not found")
    return assessment


@router.get("", response_model=list[AssessmentResponse])
def get_assessments(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(Assessment).filter(Assessment.user_id == user.id).order_by(Assessment.completed_at.desc()).all()
