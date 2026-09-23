"""Database seeding — Populates skills, interests, and career knowledge base."""

from sqlalchemy.orm import Session
from app.models import Skill, Interest, Career
from app.recommendation.career_data import CAREERS, ALL_SKILLS, ALL_INTERESTS


def seed_database(db: Session):
    """Seed the database with initial career data, skills, and interests, updating existing records."""

    # Seed / Update skills
    existing_skills_map = {s.name: s for s in db.query(Skill).all()}
    for skill_data in ALL_SKILLS:
        if skill_data["name"] not in existing_skills_map:
            db.add(Skill(name=skill_data["name"], category=skill_data["category"]))
        else:
            existing_skills_map[skill_data["name"]].category = skill_data["category"]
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
        if career_data["name"] in existing_careers_map:
            c = existing_careers_map[career_data["name"]]
            c.description = career_data["description"]
            c.category = career_data["category"]
            c.required_skills = career_data["required_skills"]
            c.education_requirements = career_data["education_requirements"]
            c.average_salary_range = career_data.get("average_salary_range")
            c.responsibilities = career_data["responsibilities"]
            c.related_careers = career_data["related_careers"]
            c.learning_resources = career_data.get("learning_resources")
            c.projects = career_data.get("projects")
            c.roadmap_template = career_data.get("roadmap_template")
            c.interests_match = career_data.get("interests_match")
            c.work_style = career_data.get("work_style")
        else:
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
    print(f"[OK] Database seeded & updated: {len(ALL_SKILLS)} skills, {len(ALL_INTERESTS)} interests, {len(CAREERS)} careers")
