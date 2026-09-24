"""Database seeding — Populates skills, interests, and career knowledge base."""

from sqlalchemy import inspect, text
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session
from app.models import Skill, Interest, Career, CareerMatch, SkillGap, Roadmap
from app.recommendation.career_data import CAREERS, ALL_SKILLS, ALL_INTERESTS

try:
    from app.recommendation.career_extras import CAREER_EXTRAS
except ImportError:  # extras are optional
    CAREER_EXTRAS = {}

# Columns added after the first release. create_all() never alters existing tables,
# so add them here (only missing columns are added, so this is safe to run on every start).
_ADDED_COLUMNS = [
    ("careers", "future_outlook", "JSON"),
    ("careers", "career_progression", "JSON"),
    ("careers", "field", "VARCHAR(100)"),
    ("roadmaps", "summary", "TEXT"),
    ("roadmap_steps", "details", "JSON"),
]


def ensure_schema(engine: Engine) -> None:
    # Check existing columns first: SQLite has no "ADD COLUMN IF NOT EXISTS"
    existing = {table: {c["name"] for c in inspect(engine).get_columns(table)} for table in {t for t, _, _ in _ADDED_COLUMNS}}
    with engine.begin() as conn:
        for table, column, col_type in _ADDED_COLUMNS:
            if column not in existing[table]:
                conn.execute(text(f"ALTER TABLE {table} ADD COLUMN {column} {col_type}"))
        if engine.dialect.name == "postgresql":
            # stream grew from VARCHAR(100) to TEXT so several streams fit; a no-op once applied
            conn.execute(text("ALTER TABLE student_profiles ALTER COLUMN stream TYPE TEXT"))


def _career_fields(career_data: dict) -> dict:
    extras = CAREER_EXTRAS.get(career_data["name"], {})
    return {
        "description": career_data["description"],
        "category": career_data["category"],
        "field": career_data.get("field"),
        "required_skills": career_data["required_skills"],
        "education_requirements": career_data["education_requirements"],
        "average_salary_range": career_data.get("average_salary_range"),
        "responsibilities": career_data["responsibilities"],
        "related_careers": career_data["related_careers"],
        "learning_resources": career_data.get("learning_resources"),
        "projects": career_data.get("projects"),
        # Curated roadmap (real courses, checkpoints) replaces the short template when available
        "roadmap_template": extras.get("roadmap") or career_data.get("roadmap_template"),
        "interests_match": career_data.get("interests_match"),
        "work_style": career_data.get("work_style"),
        "future_outlook": extras.get("future_outlook"),
        "career_progression": extras.get("career_progression"),
    }


def seed_database(db: Session):
    """Seed the database with initial career data, skills, and interests, updating existing records."""

    # Seed / Update skills
    existing_skills_map = {s.name: s for s in db.query(Skill).all()}
    for skill_data in ALL_SKILLS:
        if skill_data["name"] not in existing_skills_map:
            db.add(Skill(name=skill_data["name"], category=skill_data["category"]))
        else:
            existing_skills_map[skill_data["name"]].category = skill_data["category"]
    # Skills dropped from the catalog stay on students' profiles but leave the picker ("other" is hidden)
    catalog_names = {s["name"] for s in ALL_SKILLS}
    for name, skill in existing_skills_map.items():
        if name not in catalog_names:
            skill.category = "other"
    db.flush()

    # Seed / Update interests
    existing_interests_map = {i.name: i for i in db.query(Interest).all()}
    for interest_data in ALL_INTERESTS:
        if interest_data["name"] not in existing_interests_map:
            db.add(Interest(name=interest_data["name"], category=interest_data["category"]))
        else:
            existing_interests_map[interest_data["name"]].category = interest_data["category"]
    db.flush()

    # Seed / Update careers
    existing_careers_map = {c.name: c for c in db.query(Career).all()}
    for career_data in CAREERS:
        fields = _career_fields(career_data)
        career = existing_careers_map.get(career_data["name"])
        if career:
            for key, value in fields.items():
                setattr(career, key, value)
        else:
            db.add(Career(name=career_data["name"], **fields))

    # Remove careers that were dropped from the dataset, with the matches/roadmaps pointing at them
    current_names = {c["name"] for c in CAREERS}
    stale_ids = [c.id for name, c in existing_careers_map.items() if name not in current_names]
    if stale_ids:
        db.query(CareerMatch).filter(CareerMatch.career_id.in_(stale_ids)).delete(synchronize_session=False)
        db.query(SkillGap).filter(SkillGap.career_id.in_(stale_ids)).delete(synchronize_session=False)
        for roadmap in db.query(Roadmap).filter(Roadmap.career_id.in_(stale_ids)).all():
            db.delete(roadmap)  # ORM delete cascades to its steps
        db.flush()  # send the roadmap deletes before removing the careers they reference
        db.query(Career).filter(Career.id.in_(stale_ids)).delete(synchronize_session=False)
        print(f"[OK] Removed {len(stale_ids)} careers no longer in the dataset")

    db.commit()
    print(f"[OK] Database seeded & updated: {len(ALL_SKILLS)} skills, {len(ALL_INTERESTS)} interests, {len(CAREERS)} careers")
