"""Profile routes — Get and update student profile."""

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, StudentProfile, AcademicRecord, StudentSkill, StudentInterest, Skill, Interest
from app.schemas import ProfileResponse, ProfileUpdate, AcademicRecordResponse, StudentSkillResponse, StudentInterestResponse, SkillResponse, InterestResponse
from app.middleware.auth import get_current_user
from typing import List

router = APIRouter(prefix="/api/profile", tags=["Profile"])


@router.get("", response_model=ProfileResponse)
def get_profile(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    if not profile:
        profile = StudentProfile(user_id=user.id)
        db.add(profile)
        db.commit()
        db.refresh(profile)
    return profile


@router.put("", response_model=ProfileResponse)
def update_profile(data: ProfileUpdate, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    if not profile:
        profile = StudentProfile(user_id=user.id)
        db.add(profile)

    for key, value in data.model_dump(exclude_unset=True).items():
        setattr(profile, key, value)

    db.commit()
    db.refresh(profile)
    return profile


@router.get("/academics", response_model=List[AcademicRecordResponse])
def get_academics(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return db.query(AcademicRecord).filter(AcademicRecord.user_id == user.id).all()


@router.get("/skills", response_model=List[StudentSkillResponse])
def get_student_skills(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    rows = (
        db.query(StudentSkill, Skill)
        .join(Skill, StudentSkill.skill_id == Skill.id)
        .filter(StudentSkill.user_id == user.id)
        .all()
    )
    return [
        StudentSkillResponse(
            id=ss.id,
            skill_id=ss.skill_id,
            skill_name=skill.name,
            proficiency_level=ss.proficiency_level,
        )
        for ss, skill in rows
    ]


@router.get("/interests", response_model=List[StudentInterestResponse])
def get_student_interests(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    rows = (
        db.query(StudentInterest, Interest)
        .join(Interest, StudentInterest.interest_id == Interest.id)
        .filter(StudentInterest.user_id == user.id)
        .all()
    )
    return [
        StudentInterestResponse(
            id=si.id,
            interest_id=si.interest_id,
            interest_name=interest.name,
            interest_level=si.interest_level,
        )
        for si, interest in rows
    ]


@router.get("/available-skills", response_model=List[SkillResponse])
def get_available_skills(db: Session = Depends(get_db)):
    return db.query(Skill).order_by(Skill.category, Skill.name).all()


@router.get("/available-interests", response_model=List[InterestResponse])
def get_available_interests(db: Session = Depends(get_db)):
    return db.query(Interest).order_by(Interest.category, Interest.name).all()
