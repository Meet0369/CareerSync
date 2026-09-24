"""Resume builder: draft from the student's data, save edits, export to Word/PDF, and where to apply."""

import re
from typing import List, Literal, Optional

from fastapi import APIRouter, Depends, Query
from fastapi.responses import Response
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.ai.jobs import apply_platforms
from app.database import get_db
from app.middleware.auth import get_current_user
from app.models import Resume, User
from app.resume.builder import build_draft, resume_context
from app.resume.export import to_docx, to_pdf

router = APIRouter(prefix="/api/resume", tags=["Resume"])

S = lambda n: Field("", max_length=n)  # noqa: E731 - optional short text field


class EducationItem(BaseModel):
    degree: str = S(200)
    institution: str = S(200)
    year: str = S(40)
    score: str = S(60)
    details: str = S(600)


class SkillItem(BaseModel):
    name: str = S(80)
    level: str = S(20)


class ProjectItem(BaseModel):
    title: str = S(200)
    description: str = S(800)


class TrainingItem(BaseModel):
    title: str = S(200)
    provider: str = S(200)
    details: str = S(600)


class ResumeData(BaseModel):
    full_name: str = Field(..., min_length=1, max_length=120)
    headline: str = S(160)
    email: str = S(255)
    phone: str = S(40)
    location: str = S(200)
    linkedin: str = S(255)
    portfolio: str = S(255)
    summary: str = S(1500)
    education: List[EducationItem] = Field(default_factory=list, max_length=8)
    skills: List[SkillItem] = Field(default_factory=list, max_length=60)
    projects: List[ProjectItem] = Field(default_factory=list, max_length=15)
    training: List[TrainingItem] = Field(default_factory=list, max_length=20)
    achievements: List[str] = Field(default_factory=list, max_length=15)
    languages: List[str] = Field(default_factory=list, max_length=10)


class RoadmapProgress(BaseModel):
    career: Optional[str] = None
    completed: int = 0
    total: int = 0
    complete: bool = False


class ResumeEnvelope(BaseModel):
    resume: ResumeData
    saved: bool
    roadmap: RoadmapProgress
    target_career: Optional[str] = None
    target_field: Optional[str] = None
    location: str = ""


def _envelope(db: Session, user: User, data: dict, saved: bool) -> ResumeEnvelope:
    return ResumeEnvelope(resume=ResumeData(**data), saved=saved, **resume_context(db, user))


@router.get("", response_model=ResumeEnvelope)
def get_resume(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """The student's saved resume, or a fresh draft built from their data."""
    saved = db.query(Resume).filter(Resume.user_id == user.id).first()
    if saved:
        return _envelope(db, user, saved.data, True)
    return _envelope(db, user, build_draft(db, user), False)


@router.put("", response_model=ResumeEnvelope)
def save_resume(data: ResumeData, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    record = db.query(Resume).filter(Resume.user_id == user.id).first()
    if record:
        record.data = data.model_dump()
    else:
        db.add(Resume(user_id=user.id, data=data.model_dump()))
    db.commit()
    return _envelope(db, user, data.model_dump(), True)


@router.post("/rebuild", response_model=ResumeEnvelope)
def rebuild_resume(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    """Discard edits and rebuild from the latest profile, skills and roadmap progress."""
    db.query(Resume).filter(Resume.user_id == user.id).delete()
    db.commit()
    return _envelope(db, user, build_draft(db, user), False)


@router.post("/export")
def export_resume(
    data: ResumeData,
    format: Literal["docx", "pdf"] = Query("pdf"),
    user: User = Depends(get_current_user),
):
    """Download the resume exactly as edited (it doesn't need to be saved first)."""
    content = to_docx(data.model_dump()) if format == "docx" else to_pdf(data.model_dump())
    safe_name = re.sub(r"[^A-Za-z0-9]+", "_", data.full_name).strip("_") or "Resume"
    media = (
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document" if format == "docx" else "application/pdf"
    )
    return Response(
        content=content,
        media_type=media,
        headers={"Content-Disposition": f'attachment; filename="{safe_name}_Resume.{format}"'},
    )


@router.get("/apply-links")
def apply_links(
    location: str = Query("", max_length=120),
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Where to apply for the student's target career, localised to their city."""
    ctx = resume_context(db, user)
    career = ctx["target_career"]
    if not career:
        return {"career": None, "groups": []}
    return {"career": career, "location": location or ctx["location"], "groups": apply_platforms(career, ctx["target_field"] or "", location or ctx["location"])}
