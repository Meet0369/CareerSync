"""Database seeding — Populates skills, interests, and career knowledge base."""

from sqlalchemy.orm import Session
from app.models import Skill, Interest, Career
from app.recommendation.career_data import CAREERS, ALL_SKILLS, ALL_INTERESTS


def seed_database(db: Session):
    """Seed the database with initial career data, skills, and interests."""

    # Seed skills
    existing_skills = {s.name for s in db.query(Skill).all()}
    for skill_data in ALL_SKILLS:
        if skill_data["name"] not in existing_skills:
            db.add(Skill(name=skill_data["name"], category=skill_data["category"]))
    db.flush()

    # Seed interests
    existing_interests = {i.name for i in db.query(Interest).all()}
    for interest_data in ALL_INTERESTS:
        if interest_data["name"] not in existing_interests:
            db.add(Interest(name=interest_data["name"], category=interest_data["category"]))
    db.flush()

    # Seed careers
    existing_careers = {c.name for c in db.query(Career).all()}
    for career_data in CAREERS:
        if career_data["name"] not in existing_careers:
            db.add(Career(
                name=career_data["name"],
                description=career_data["description"],
                category=career_data["category"],
                required_skills=career_data["required_skills"],
                education_requirements=career_data["education_requirements"],
                average_salary_range=career_data.get("average_salary_range"),
                responsibilities=career_data["responsibilities"],
                related_careers=career_data["related_careers"],
                learning_resources=career_data.get("learning_resources"),
                projects=career_data.get("projects"),
                roadmap_template=career_data.get("roadmap_template"),
                interests_match=career_data.get("interests_match"),
                work_style=career_data.get("work_style"),
            ))

    db.commit()
    print(f"[OK] Database seeded: {len(ALL_SKILLS)} skills, {len(ALL_INTERESTS)} interests, {len(CAREERS)} careers")
