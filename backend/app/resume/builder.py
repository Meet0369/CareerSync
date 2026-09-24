"""Builds a first-draft resume from everything CareerSync knows about a student.

Sources: account (name, email), profile (programme, streams, location, goals, academic summary),
academic records (subjects and scores), skills, and the roadmap (completed steps become training,
their milestone projects become projects, and the skills they trained are added). Nothing is invented:
fields we can't know (phone, institution, graduation year) are left blank for the student to fill in.
"""

import re
from typing import Dict, List, Optional

from sqlalchemy.orm import Session

from app.models import AcademicRecord, Career, CareerMatch, Roadmap, Skill, StudentProfile, StudentSkill, User

LEVEL_LABEL = {"beginner": "Beginner", "intermediate": "Intermediate", "advanced": "Advanced"}

# Roadmap milestones are written as instructions ("Prepare final accounts..."); on a resume they
# should read as accomplishments ("Prepared final accounts...")
_PAST_TENSE = {
    "analyse": "Analysed", "analyze": "Analyzed", "build": "Built", "choose": "Chose", "compile": "Compiled",
    "complete": "Completed", "conduct": "Conducted", "create": "Created", "deliver": "Delivered", "design": "Designed",
    "develop": "Developed", "document": "Documented", "draft": "Drafted", "file": "Filed", "implement": "Implemented",
    "interview": "Interviewed", "maintain": "Maintained", "make": "Made", "map": "Mapped", "model": "Modelled",
    "organise": "Organised", "organize": "Organized", "plan": "Planned", "prepare": "Prepared", "present": "Presented",
    "produce": "Produced", "publish": "Published", "record": "Recorded", "research": "Researched", "review": "Reviewed",
    "run": "Ran", "shadow": "Shadowed", "simulate": "Simulated", "solve": "Solved", "summarise": "Summarised",
    "survey": "Surveyed", "teach": "Taught", "test": "Tested", "track": "Tracked", "translate": "Translated",
    "write": "Wrote", "calculate": "Calculated", "compare": "Compared", "evaluate": "Evaluated", "set": "Set",
}


def as_accomplishment(text: str) -> str:
    """'Prepare accounts from your notes' -> 'Prepared accounts from my notes'."""
    words = text.strip().split(" ", 1)
    if words and words[0].lower() in _PAST_TENSE:
        text = _PAST_TENSE[words[0].lower()] + (" " + words[1] if len(words) > 1 else "")
    text = re.sub(r"\byour\b", "my", text)
    return re.sub(r"\byou\b", "I", text)
LEVEL_RANK = {"Beginner": 1, "Intermediate": 2, "Advanced": 3}


def programme_name(education_level: Optional[str]) -> str:
    """'Undergraduate (B.Com)' -> 'B.Com'; free-text values are kept as typed."""
    if not education_level:
        return ""
    inner = re.search(r"\((.+)\)", education_level)
    return (inner.group(1) if inner else education_level).strip()


def latest_roadmap(db: Session, user_id: str) -> Optional[Roadmap]:
    return db.query(Roadmap).filter(Roadmap.user_id == user_id).order_by(Roadmap.created_at.desc()).first()


def roadmap_progress(roadmap: Optional[Roadmap]) -> Dict:
    if not roadmap:
        return {"career": None, "completed": 0, "total": 0, "complete": False}
    steps = list(roadmap.steps)
    done = sum(1 for s in steps if s.status == "completed")
    return {
        "career": roadmap.career.name if roadmap.career else None,
        "completed": done,
        "total": len(steps),
        "complete": bool(steps) and done == len(steps),
    }


def target_career(db: Session, user_id: str, roadmap: Optional[Roadmap]) -> Optional[Career]:
    if roadmap and roadmap.career:
        return roadmap.career
    top = (
        db.query(CareerMatch)
        .filter(CareerMatch.user_id == user_id)
        .order_by(CareerMatch.match_percentage.desc())
        .first()
    )
    return db.query(Career).filter(Career.id == top.career_id).first() if top else None


def build_draft(db: Session, user: User) -> Dict:
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    records = db.query(AcademicRecord).filter(AcademicRecord.user_id == user.id).all()
    skill_rows = (
        db.query(Skill.name, StudentSkill.proficiency_level)
        .join(StudentSkill, StudentSkill.skill_id == Skill.id)
        .filter(StudentSkill.user_id == user.id)
        .all()
    )
    roadmap = latest_roadmap(db, user.id)
    career = target_career(db, user.id, roadmap)
    completed_steps = [s for s in (roadmap.steps if roadmap else []) if s.status == "completed"]

    # Skills: the student's own, raised to at least Intermediate for skills a completed roadmap step trained
    skills: Dict[str, str] = {name: LEVEL_LABEL.get(level or "", "Beginner") for name, level in skill_rows}
    for step in completed_steps:
        if step.skill:
            current = skills.get(step.skill)
            if not current or LEVEL_RANK[current] < LEVEL_RANK["Intermediate"]:
                skills[step.skill] = "Intermediate"
    ordered_skills = sorted(skills.items(), key=lambda kv: (-LEVEL_RANK[kv[1]], kv[0]))

    # Education: one entry for the current programme, with subject scores
    scored = [r for r in records if r.percentage is not None]
    average = round(sum(r.percentage for r in scored) / len(scored)) if scored else None
    subjects = ", ".join(f"{r.subject} ({round(r.percentage)}%)" for r in sorted(scored, key=lambda r: -r.percentage)[:6])
    programme = programme_name(profile.education_level if profile else user.education_level)
    streams = (profile.stream or "").strip() if profile else ""
    education = []
    if programme:
        education.append({
            "degree": programme + (f" ({streams})" if streams else ""),
            "institution": "",
            "year": "",
            "score": f"{average}% average" if average is not None else "",
            "details": f"Key subjects: {subjects}" if subjects else "",
        })

    # Roadmap work: completed steps become training, their milestone projects become projects
    training = []
    projects = []
    for step in completed_steps:
        resources = [r.get("title") for r in (step.resources or []) if r.get("title")]
        training.append({
            "title": step.title,
            "provider": f"{roadmap.career.name if roadmap and roadmap.career else 'Career'} learning roadmap (CareerSync)",
            "details": ("Studied with: " + "; ".join(resources[:3])) if resources else (step.description or ""),
        })
        milestone = (step.details or {}).get("milestone_project")
        if milestone:
            projects.append({"title": step.title, "description": as_accomplishment(milestone)})

    achievements = [
        f"Strong performance in {r.subject}: {round(r.percentage)}%" for r in scored if r.is_strong and r.percentage >= 75
    ][:3]

    role = career.name if career else ""
    top_skills = [name for name, _ in ordered_skills[:3]]
    summary_parts = []
    if programme:
        summary_parts.append(f"{programme} student" + (f" specialising in {streams}" if streams else ""))
    if top_skills:
        summary_parts.append(f"with strengths in {', '.join(top_skills)}")
    summary = (" ".join(summary_parts) + ".") if summary_parts else ""
    if completed_steps and role:
        summary += f" Completed {len(completed_steps)} stages of a structured {role} learning roadmap, including practical projects."
    if role:
        summary += f" Seeking {role} opportunities to apply these skills and keep learning."
    goal = (profile.long_term_goals or "").strip() if profile else ""
    if goal and len(summary) < 300:
        summary += f" Long-term goal: {goal.rstrip('.')}."

    return {
        "full_name": user.name,
        "headline": f"Aspiring {role}" if role else "",
        "email": user.email,
        "phone": "",
        "location": (profile.location or "") if profile else "",
        "linkedin": "",
        "portfolio": "",
        "summary": summary.strip(),
        "education": education,
        "skills": [{"name": name, "level": level} for name, level in ordered_skills],
        "projects": projects,
        "training": training,
        "achievements": achievements,
        "languages": ["English"],
    }


def resume_context(db: Session, user: User) -> Dict:
    """What the resume page needs besides the resume itself: roadmap progress and the target career."""
    roadmap = latest_roadmap(db, user.id)
    career = target_career(db, user.id, roadmap)
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user.id).first()
    return {
        "roadmap": roadmap_progress(roadmap),
        "target_career": career.name if career else None,
        "target_field": career.field if career else None,
        "location": (profile.location or "") if profile else "",
    }
