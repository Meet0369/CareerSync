"""
CareerSync Backend — FastAPI Application
AI-powered personalized career guidance platform.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.config import get_settings
from app.database.connection import Base, engine, SessionLocal
from app.database.seed import seed_database, ensure_schema

# Import all models so they're registered with Base
from app.models import (  # noqa: F401
    User, StudentProfile, AcademicRecord, Skill, StudentSkill,
    Interest, StudentInterest, Assessment, Career, CareerMatch,
    SkillGap, LearningResource, Roadmap, RoadmapStep, ChatMessage, Feedback,
    PasswordResetToken, Resume,
)

settings = get_settings()
settings.validate_for_runtime()


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup: create tables and seed data."""
    Base.metadata.create_all(bind=engine)
    ensure_schema(engine)
    print("[OK] Database tables created")

    # Seed with initial data
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()

    yield


app = FastAPI(
    title="CareerSync API",
    description="AI-powered personalized career guidance platform API",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS
origins = [o.strip().rstrip("/") for o in settings.CORS_ORIGINS.split(",") if o.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
from app.routes.auth import router as auth_router
from app.routes.profile import router as profile_router
from app.routes.assessment import router as assessment_router
from app.routes.career import router as career_router
from app.routes.skillgap import router as skillgap_router
from app.routes.roadmap import router as roadmap_router
from app.routes.chat import router as chat_router
from app.routes.dashboard import router as dashboard_router
from app.routes.feedback import router as feedback_router
from app.routes.password import router as password_router
from app.routes.resume import router as resume_router

app.include_router(auth_router)
app.include_router(profile_router)
app.include_router(assessment_router)
app.include_router(career_router)
app.include_router(skillgap_router)
app.include_router(roadmap_router)
app.include_router(chat_router)
app.include_router(dashboard_router)
app.include_router(feedback_router)
app.include_router(password_router)
app.include_router(resume_router)


@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "CareerSync API"}
