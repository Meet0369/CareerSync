"""
Career Recommendation Engine — Category-Driven Weighted Scoring System.

Score = Skill Match × 40% + Interest Match × 25% + Academic Match × 15%
      + Preference Match × 10% + Goal Alignment × 10%

Interest matching is strictly category-driven: careers are only recommended
when they strongly align with the student's selected domain interests.
"""

import re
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

# ── Domain category mapping for interest-career alignment ──
CAREER_DOMAIN_MAP = {
    "AI & Data Science": ["Artificial Intelligence & Generative AI", "Data Science & Predictive Analytics", "Research & Scientific Computing", "Technology", "Problem Solving"],
    "Full-Stack & Systems Engineering": ["Software Engineering & Web Systems", "High-Performance Systems & Algorithms", "Technology", "Problem Solving"],
    "Cloud & DevOps Architecture": ["Cloud Architecture & DevOps", "Software Engineering & Web Systems", "Technology", "Problem Solving"],
    "Cybersecurity & Defense": ["Cybersecurity & Ethical Defense", "High-Performance Systems & Algorithms", "Technology", "Problem Solving"],
    "Product & UI/UX Design": ["Product Management & UX Design", "Startups & Technology Leadership", "Design", "Technology", "Problem Solving"],
    "Data & Business Analytics": ["Data Science & Predictive Analytics", "FinTech & Financial Modeling", "Business", "Problem Solving", "Technology"],
}


# Academic subjects that signal aptitude for each broad field (matched against the student's subject names)
FIELD_SUBJECTS = {
    "technology & it": ["mathematics", "maths", "computer", "computers", "programming", "cs", "it", "data", "statistics", "physics", "information"],
    "business & management": ["business", "management", "economics", "commerce", "marketing", "accounting", "accountancy", "statistics", "english", "communication", "psychology", "organisational", "organizational"],
    "finance & commerce": ["accounting", "accountancy", "finance", "financial", "economics", "commerce", "mathematics", "maths", "statistics", "taxation", "business", "banking", "auditing", "costing"],
    "healthcare & life sciences": ["biology", "anatomy", "physiology", "biochemistry", "chemistry", "pharmacology", "pharmaceutics", "nursing", "medicine", "pathology", "microbiology", "psychology", "zoology", "botany", "health", "nutrition", "community"],
    "science, research & agriculture": ["biology", "chemistry", "physics", "biotechnology", "microbiology", "genetics", "environmental", "environment", "agriculture", "agronomy", "botany", "zoology", "mathematics", "statistics", "ecology", "soil"],
    "core engineering": ["mathematics", "maths", "physics", "mechanics", "thermodynamics", "electrical", "electronics", "civil", "mechanical", "drawing", "structures", "structural", "circuits", "machines", "materials", "manufacturing", "surveying", "control"],
    "design & creative arts": ["design", "art", "arts", "drawing", "fashion", "architecture", "graphics", "animation", "painting", "sketching", "photography", "textile", "textiles", "english"],
    "media & communication": ["english", "journalism", "media", "literature", "communication", "hindi", "political", "history", "sociology", "writing", "advertising", "mass"],
    "education & social impact": ["education", "psychology", "sociology", "english", "social", "economics", "history", "political", "pedagogy", "development", "child"],
    "law & public service": ["law", "legal", "political", "politics", "history", "economics", "sociology", "administration", "english", "constitution", "constitutional", "geography", "public", "governance"],
    "hospitality & services": ["hotel", "hospitality", "food", "tourism", "management", "english", "communication", "culinary", "accounting", "front", "housekeeping", "nutrition"],
}


# Which broad fields a UG/PG programme usually leads to (first matching pattern wins).
# Mirrors frontend/src/lib/programmes.ts; the programme is the student's education_level.
PROGRAMME_FIELDS = [
    (r"CSE|\bCS/|AI & Data|BCA|MCA|Computing|Data Science", ["Technology & IT"]),
    (r"ECE|Electronics|Electrical", ["Core Engineering", "Technology & IT"]),
    (r"Mechanical|Automobile|Civil|B\.Tech|B\.E\.|M\.Tech|M\.E\.", ["Core Engineering"]),
    (r"Arch", ["Design & Creative Arts", "Core Engineering"]),
    (r"Math|Stat", ["Finance & Commerce", "Technology & IT"]),
    (r"Agri", ["Science, Research & Agriculture"]),
    (r"Nursing|Pharm|BPT|Physio|Allied Health|MBBS|BDS|MD/|MDS|BAMS|BHMS|MPH|Medical|Dental", ["Healthcare & Life Sciences"]),
    (r"(?<!Social )Life Sciences|M\.Sc Sciences|Biotech|Physics|Chemistry|B\.Sc General", ["Science, Research & Agriculture", "Healthcare & Life Sciences"]),
    (r"B\.Com|M\.Com|Commerce|Account|MBA Finance", ["Finance & Commerce"]),
    (r"Marketing|MBA HR|BBA|BBM|BMS|MBA|PGDM|Management", ["Business & Management"]),
    (r"Economics", ["Law & Public Service", "Finance & Commerce"]),
    (r"Psycholog", ["Healthcare & Life Sciences", "Education & Social Impact"]),
    (r"BSW|MSW|Social Work|B\.Ed|M\.Ed|Education", ["Education & Social Impact"]),
    (r"Law|LLB|LLM", ["Law & Public Service"]),
    (r"B\.Des|M\.Des|BFA|MFA|Design|Fine Arts", ["Design & Creative Arts"]),
    (r"BJMC|BMM|MJMC|Journalism|Mass Comm", ["Media & Communication"]),
    (r"English|Literature|Humanities|Social Sciences|BA General|History|Political", ["Law & Public Service", "Media & Communication", "Education & Social Impact"]),
    (r"BHM|Hotel|Hospitality|Tourism", ["Hospitality & Services"]),
]


def fields_for_programme(programme: str | None) -> List[str]:
    if not programme:
        return []
    for pattern, fields in PROGRAMME_FIELDS:
        if re.search(pattern, programme, re.IGNORECASE):
            return fields
    return []


def _subject_matches(subject: str, keyword: str) -> bool:
    """Whole-word match (prefix for longer keywords), so "it" never matches "literature"."""
    words = re.findall(r"[a-z]+", subject.lower())
    if len(keyword) <= 3:
        return keyword in words
    return any(w.startswith(keyword) for w in words)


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
        if r.percentage is not None:
            score = r.percentage
        elif r.marks is not None and r.marks <= 100:
            score = r.marks
        else:
            score = 50  # no usable grade recorded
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


def _interest_match_score(student_interests: Dict[str, int], career: Career) -> Tuple[float, str]:
    """
    Calculate interest alignment score with category-driven logic.
    Returns (score, alignment_reason).
    """
    career_interests = career.interests_match or []
    career_category = career.category or ""

    if not career_interests:
        return 50.0, "General alignment based on overall profile"

    # Find which domain interests the student has that match this career's domain
    # Careers without a hand-made domain list treat their own listed interests as the domain
    domain_interests = CAREER_DOMAIN_MAP.get(career_category) or career_interests

    matched_names = []
    weighted_score = 0.0
    total_weight = 0.0

    for ci in career_interests:
        weight = 1.0
        # Give 2x weight to domain-specific interests (non-generic)
        if ci in domain_interests and ci not in ("Technology", "Problem Solving"):
            weight = 2.0

        total_weight += weight

        if ci in student_interests:
            normalized = student_interests[ci] / 90.0
            weighted_score += normalized * weight
            matched_names.append(ci)

    if total_weight == 0:
        return 50.0, "General profile match"

    raw_score = (weighted_score / total_weight) * 100.0

    # Build alignment reason
    if matched_names:
        top_matches = matched_names[:3]
        reason = f"Strongly aligned with your interest in {', '.join(top_matches)}"
    elif student_interests:
        reason = f"Partial alignment — consider exploring {career_category} domain"
    else:
        reason = "Complete your interests assessment for better alignment"

    return min(raw_score, 100.0), reason


def _academic_match_score(academic_strengths: Dict[str, float], career: Career, programme_fields: List[str] | None = None) -> float:
    """Academic alignment: marks in relevant subjects, blended with how well the student's programme fits the career's field."""
    subject_score = _subject_score(academic_strengths, career)
    if not programme_fields:
        return subject_score
    fit = 100.0 if getattr(career, "field", None) in programme_fields else 45.0
    return round(subject_score * 0.7 + fit * 0.3, 1)


def _subject_score(academic_strengths: Dict[str, float], career: Career) -> float:
    """Average marks in the subjects that matter for this career."""
    if not academic_strengths:
        return 50.0

    category = (career.category or "").lower()
    relevant_subjects = {
        "full-stack & systems engineering": ["mathematics", "computer science", "programming", "physics", "cs", "it", "computers", "data structures"],
        "ai & data science": ["mathematics", "statistics", "computer science", "programming", "cs", "data", "machine learning"],
        "cloud & devops architecture": ["mathematics", "computer science", "programming", "networking", "cs", "it", "linux"],
        "cybersecurity & defense": ["mathematics", "computer science", "networking", "security", "cs", "it", "physics"],
        "product & ui/ux design": ["design", "communication", "computer science", "mathematics", "english", "psychology"],
        "data & business analytics": ["mathematics", "statistics", "economics", "commerce", "accounting", "business", "finance"],
    }

    relevant = relevant_subjects.get(category) or FIELD_SUBJECTS.get((getattr(career, "field", None) or "").lower(), [])
    if not relevant:
        return sum(academic_strengths.values()) / max(len(academic_strengths), 1)

    scores = []
    for subj, score in academic_strengths.items():
        if any(_subject_matches(subj, r) for r in relevant):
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
        career_field = (getattr(career, "field", None) or "").lower()
        if industry in career_cat or career_cat in industry or (career_field and (industry in career_field or career_field in industry)):
            score += 20

    return min(score, 100)


def _goal_alignment_score(profile: StudentProfile | None, career: Career) -> float:
    """Score alignment with student's goals."""
    if not profile:
        return 50.0

    score = 50.0
    name_keywords = _keywords(career.name)
    category_keywords = _keywords(career.category or "") | _keywords(getattr(career, "field", None) or "")

    for goal_text in [profile.short_term_goals, profile.long_term_goals]:
        if not goal_text:
            continue
        goal_words = set(_WORD_RE.findall(goal_text.lower()))
        if career.name.lower() in goal_text.lower() or (name_keywords and name_keywords <= goal_words):
            score += 25  # names the career outright
        elif name_keywords & goal_words:
            score += 15  # mentions a distinctive part of the career name
        elif category_keywords & goal_words:
            score += 10  # mentions the career's field

    return min(score, 100)


_WORD_RE = re.compile(r"[a-z0-9]+")
# Words shared by many careers, so they say nothing about which one a goal refers to
_GENERIC_WORDS = {
    "engineer", "engineering", "analyst", "analytics", "manager", "management", "developer",
    "development", "designer", "design", "and", "the", "of", "tech", "technology", "systems",
    "specialist", "professional", "career", "role", "job", "work", "senior", "junior",
}


def _keywords(text: str) -> set[str]:
    return {w for w in _WORD_RE.findall(text.lower()) if w not in _GENERIC_WORDS}


def run_recommendation_engine(db: Session, user_id: str) -> List[Dict]:
    """
    Run the full recommendation engine for a user.
    Returns a list of career match results sorted by match_percentage descending.
    Category-driven: careers matching student interests are weighted much higher.
    """
    # Gather student data
    student_skills = _get_student_skills(db, user_id)
    student_interests = _get_student_interests(db, user_id)
    academic_strengths = _get_academic_strengths(db, user_id)
    profile = db.query(StudentProfile).filter(StudentProfile.user_id == user_id).first()
    programme_fields = fields_for_programme(profile.education_level if profile else None)

    # Get all careers
    careers = db.query(Career).all()
    results = []

    for career in careers:
        skill_score, strong_matches, skill_gaps = _skill_match_score(student_skills, career)
        interest_score, interest_reason = _interest_match_score(student_interests, career)
        academic_score = _academic_match_score(academic_strengths, career, programme_fields)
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

        total = max(0.0, min(total, 100.0))

        results.append({
            "career_id": career.id,
            "career_name": career.name,
            "career_category": career.category,
            "career_field": career.field,
            "career_description": career.description,
            "match_percentage": round(total, 1),
            "strong_matches": strong_matches,
            "areas_to_improve": skill_gaps,
            "interest_alignment_reason": interest_reason,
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
