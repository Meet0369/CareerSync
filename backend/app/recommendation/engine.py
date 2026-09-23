"""
Career Recommendation Engine — Weighted scoring system.

Score = Skill Match × 40% + Interest Match × 25% + Academic Match × 15%
      + Preference Match × 10% + Goal Alignment × 10%
"""

from typing import Dict, List, Tuple
from sqlalchemy.orm import Session
from app.models import (
    User, StudentProfile, StudentSkill, StudentInterest,
    AcademicRecord, Career, CareerMatch, SkillGap, Skill, Interest
)
from app.config import get_settings

settings = get_settings()

PROFICIENCY_MAP = {"beginner": 30, "intermediate": 60, "advanced": 90}
INTEREST_MAP = {"low": 30, "medium": 60, "high": 90}


def _get_student_skills(db: Session, user_id: str) -> Dict[str, int]:
    """Return dict of {skill_name: proficiency_score}."""
    rows = (
        db.query(StudentSkill, Skill)
        .join(Skill, StudentSkill.skill_id == Skill.id)
        .filter(StudentSkill.user_id == user_id)
        .all()
    )
    return {skill.name: PROFICIENCY_MAP.get(ss.proficiency_level, 30) for ss, skill in rows}


def _get_student_interests(db: Session, user_id: str) -> Dict[str, int]:
    """Return dict of {interest_name: interest_score}."""
    rows = (
        db.query(StudentInterest, Interest)
        .join(Interest, StudentInterest.interest_id == Interest.id)
        .filter(StudentInterest.user_id == user_id)
        .all()
    )
    return {interest.name: INTEREST_MAP.get(si.interest_level, 60) for si, interest in rows}


def _get_academic_strengths(db: Session, user_id: str) -> Dict[str, float]:
    """Return dict of {subject: score}."""
    records = db.query(AcademicRecord).filter(AcademicRecord.user_id == user_id).all()
    strengths = {}
    for r in records:
        score = r.percentage or (r.marks if r.marks and r.marks <= 100 else 50)
        if r.is_strong:
            score = min(score + 10, 100)
        if r.is_favorite:
            score = min(score + 5, 100)
        strengths[r.subject.lower()] = score
    return strengths


def _skill_match_score(student_skills: Dict[str, int], career: Career) -> Tuple[float, List[str], List[str]]:
    """Calculate how well student skills match career requirements. Returns (score, strong_matches, gaps)."""
    required = career.required_skills or []
    if not required:
        return 50.0, [], []

    total = 0.0
    strong = []
    gaps = []

    for req in required:
        skill_name = req.get("skill", "")
        required_level = req.get("level", 50)
        student_level = student_skills.get(skill_name, 0)

        match = min(student_level / max(required_level, 1) * 100, 100)
        total += match

        if student_level >= required_level * 0.7:
            strong.append(skill_name)
        elif student_level < required_level * 0.5:
            gaps.append(skill_name)

    return total / len(required), strong, gaps


def _interest_match_score(student_interests: Dict[str, int], career: Career) -> float:
    """Calculate interest alignment score."""
    career_interests = career.interests_match or []
    if not career_interests:
        return 50.0

    matches = 0
    for ci in career_interests:
        if ci in student_interests:
            matches += student_interests[ci] / 90  # Normalize to 0-1
    return min((matches / len(career_interests)) * 100, 100)


def _academic_match_score(academic_strengths: Dict[str, float], career: Career) -> float:
    """Calculate academic alignment score based on career category and requirements."""
    if not academic_strengths:
        return 50.0

    category = (career.category or "").lower()
    relevant_subjects = {
        "technology": ["mathematics", "computer science", "programming", "physics", "cs", "it", "computers"],
        "data & analytics": ["mathematics", "statistics", "computer science", "economics", "cs"],
        "design & creative": ["art", "design", "media", "english", "communication"],
        "business & management": ["economics", "business", "commerce", "management", "english"],
        "finance": ["mathematics", "economics", "commerce", "accounting", "business"],
        "marketing & media": ["english", "communication", "media", "business", "psychology"],
        "research & academia": ["mathematics", "science", "physics", "chemistry", "biology", "statistics"],
        "education": ["english", "science", "mathematics", "psychology", "any"],
    }

    relevant = relevant_subjects.get(category, [])
    if not relevant:
        return sum(academic_strengths.values()) / max(len(academic_strengths), 1)

    scores = []
    for subj, score in academic_strengths.items():
        if any(r in subj for r in relevant):
            scores.append(score)

    if not scores:
        avg = sum(academic_strengths.values()) / max(len(academic_strengths), 1)
        return avg * 0.7

    return sum(scores) / len(scores)


def _preference_match_score(profile: StudentProfile | None, career: Career) -> float:
    """Match work style and preferences."""
    if not profile:
        return 50.0

    score = 50.0
    career_style = career.work_style or "flexible"
    student_style = profile.preferred_work_style or ""

    if student_style and career_style:
        if student_style == career_style:
            score += 30
        elif career_style == "flexible":
            score += 20
        elif student_style == "hybrid":
            score += 10

    if profile.preferred_industry:
        industry = profile.preferred_industry.lower()
        career_cat = (career.category or "").lower()
        if industry in career_cat or career_cat in industry:
            score += 20

    return min(score, 100)


def _goal_alignment_score(profile: StudentProfile | None, career: Career) -> float:
    """Score alignment with student's goals."""
    if not profile:
        return 50.0

    score = 50.0
    career_name_lower = career.name.lower()
    career_cat_lower = (career.category or "").lower()

    for goal_text in [profile.short_term_goals, profile.long_term_goals]:
        if goal_text:
            goal_lower = goal_text.lower()
            if any(kw in goal_lower for kw in career_name_lower.split()):
                score += 25
            elif any(kw in goal_lower for kw in career_cat_lower.split()):
                score += 15

    return min(score, 100)


def run_recommendation_engine(db: Session, user_id: str) -> List[Dict]:
    """
    Run the full recommendation engine for a user.
    Returns a list of career match results sorted by match_percentage descending.
    """
    # Gather student data
    student_skills = _get_student_skills(db, user_id)
    student_interests = _get_student_interests(db, user_id)
    academic_strengths = _get_academic_strengths(db, user_id)
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user_id).first()

    # Get all careers
    careers = db.query(Career).all()
    results = []

    for career in careers:
        skill_score, strong_matches, skill_gaps = _skill_match_score(student_skills, career)
        interest_score = _interest_match_score(student_interests, career)
        academic_score = _academic_match_score(academic_strengths, career)
        preference_score = _preference_match_score(profile, career)
        goal_score = _goal_alignment_score(profile, career)

        # Weighted total
        total = (
            skill_score * settings.WEIGHT_SKILL
            + interest_score * settings.WEIGHT_INTEREST
            + academic_score * settings.WEIGHT_ACADEMIC
            + preference_score * settings.WEIGHT_PREFERENCE
            + goal_score * settings.WEIGHT_GOAL
        )

        # Clamp to reasonable range
        total = max(15, min(total, 98))

        results.append({
            "career_id": career.id,
            "career_name": career.name,
            "career_category": career.category,
            "career_description": career.description,
            "match_percentage": round(total, 1),
            "strong_matches": strong_matches,
            "areas_to_improve": skill_gaps,
            "score_breakdown": {
                "skill": round(skill_score, 1),
                "interest": round(interest_score, 1),
                "academic": round(academic_score, 1),
                "preference": round(preference_score, 1),
                "goal": round(goal_score, 1),
            },
        })

    results.sort(key=lambda x: x["match_percentage"], reverse=True)
    return results


def compute_skill_gaps(db: Session, user_id: str, career_id: str) -> List[Dict]:
    """Compute detailed skill gaps between student and a specific career."""
    student_skills = _get_student_skills(db, user_id)
    career = db.query(Career).filter(Career.id == career_id).first()
    if not career:
        return []

    gaps = []
    for req in (career.required_skills or []):
        skill_name = req.get("skill", "")
        required_level = req.get("level", 50)
        current_level = student_skills.get(skill_name, 0)
        gap = max(required_level - current_level, 0)

        priority = "low"
        if gap >= 50:
            priority = "critical"
        elif gap >= 30:
            priority = "high"
        elif gap >= 15:
            priority = "medium"

        gaps.append({
            "skill_name": skill_name,
            "current_level": current_level,
            "required_level": required_level,
            "gap_score": gap,
            "priority": priority,
        })

    gaps.sort(key=lambda x: x["gap_score"], reverse=True)
    return gaps
