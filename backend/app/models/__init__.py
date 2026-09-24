import uuid
from datetime import datetime, timezone
from sqlalchemy import (
    Column, String, Integer, Float, Text, Boolean, DateTime,
    ForeignKey, JSON, Enum as SAEnum
)
from sqlalchemy.orm import relationship
from app.database.connection import Base


def utcnow():
    return datetime.now(timezone.utc)


def gen_uuid():
    return str(uuid.uuid4())


# ──────────────────────────── Users ────────────────────────────
class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=gen_uuid)
    name = Column(String(120), nullable=False)
    email = Column(String(255), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    education_level = Column(String(100))
    is_demo = Column(Boolean, default=False)
    created_at = Column(DateTime, default=utcnow)

    profile = relationship("StudentProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    academic_records = relationship("AcademicRecord", back_populates="user", cascade="all, delete-orphan")
    student_skills = relationship("StudentSkill", back_populates="user", cascade="all, delete-orphan")
    student_interests = relationship("StudentInterest", back_populates="user", cascade="all, delete-orphan")
    assessments = relationship("Assessment", back_populates="user", cascade="all, delete-orphan")
    career_matches = relationship("CareerMatch", back_populates="user", cascade="all, delete-orphan")
    skill_gaps = relationship("SkillGap", back_populates="user", cascade="all, delete-orphan")
    roadmaps = relationship("Roadmap", back_populates="user", cascade="all, delete-orphan")
    chat_messages = relationship("ChatMessage", back_populates="user", cascade="all, delete-orphan")


# ──────────────────────── Student Profiles ─────────────────────
class StudentProfile(Base):
    __tablename__ = "student_profiles"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    age = Column(Integer)
    education_level = Column(String(100))
    stream = Column(Text)  # one or more streams, comma-separated
    academic_summary = Column(Text)
    location = Column(String(200))
    preferred_work_style = Column(String(50))  # remote / office / hybrid
    short_term_goals = Column(Text)
    long_term_goals = Column(Text)
    preferred_industry = Column(String(100))
    higher_study_plans = Column(String(200))

    user = relationship("User", back_populates="profile")


# ──────────────────────── Academic Records ─────────────────────
class AcademicRecord(Base):
    __tablename__ = "academic_records"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    subject = Column(String(150), nullable=False)
    marks = Column(Float)
    percentage = Column(Float)
    grade = Column(String(5))
    is_favorite = Column(Boolean, default=False)
    is_strong = Column(Boolean, default=False)

    user = relationship("User", back_populates="academic_records")


# ──────────────────────────── Skills ───────────────────────────
class Skill(Base):
    __tablename__ = "skills"

    id = Column(String, primary_key=True, default=gen_uuid)
    name = Column(String(100), unique=True, nullable=False)
    category = Column(String(50))  # technical / soft / analytical

    student_skills = relationship("StudentSkill", back_populates="skill")


class StudentSkill(Base):
    __tablename__ = "student_skills"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    skill_id = Column(String, ForeignKey("skills.id"), nullable=False)
    proficiency_level = Column(String(20), nullable=False)  # beginner / intermediate / advanced

    user = relationship("User", back_populates="student_skills")
    skill = relationship("Skill", back_populates="student_skills")


# ─────────────────────────── Interests ─────────────────────────
class Interest(Base):
    __tablename__ = "interests"

    id = Column(String, primary_key=True, default=gen_uuid)
    name = Column(String(100), unique=True, nullable=False)
    category = Column(String(50))


class StudentInterest(Base):
    __tablename__ = "student_interests"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    interest_id = Column(String, ForeignKey("interests.id"), nullable=False)
    interest_level = Column(String(20), default="high")  # low / medium / high

    user = relationship("User", back_populates="student_interests")
    interest = relationship("Interest")


# ─────────────────────────── Assessments ───────────────────────
class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    assessment_type = Column(String(50), default="full")
    answers = Column(JSON)
    score = Column(Float)
    completed_at = Column(DateTime, default=utcnow)

    user = relationship("User", back_populates="assessments")


# ──────────────────────────── Careers ──────────────────────────
class Career(Base):
    __tablename__ = "careers"

    id = Column(String, primary_key=True, default=gen_uuid)
    name = Column(String(150), unique=True, nullable=False)
    description = Column(Text)
    category = Column(String(100))
    field = Column(String(100))  # broad field, e.g. "Healthcare & Life Sciences"
    required_skills = Column(JSON)  # list of {skill, level}
    education_requirements = Column(JSON)
    average_salary_range = Column(String(100))
    responsibilities = Column(JSON)
    related_careers = Column(JSON)
    learning_resources = Column(JSON)
    projects = Column(JSON)
    roadmap_template = Column(JSON)
    interests_match = Column(JSON)  # which interests align
    work_style = Column(String(50))  # remote / office / hybrid / flexible
    future_outlook = Column(JSON)  # horizons, AI impact, sources (career_extras.py)
    career_progression = Column(JSON)  # list of {stage, title, focus}

    career_matches = relationship("CareerMatch", back_populates="career")


# ────────────────────── Career Matches ─────────────────────────
class CareerMatch(Base):
    __tablename__ = "career_matches"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    career_id = Column(String, ForeignKey("careers.id"), nullable=False)
    match_percentage = Column(Float, nullable=False)
    explanation = Column(Text)
    strong_matches = Column(JSON)
    areas_to_improve = Column(JSON)
    score_breakdown = Column(JSON)  # {skill: x, interest: y, ...}
    created_at = Column(DateTime, default=utcnow)

    user = relationship("User", back_populates="career_matches")
    career = relationship("Career", back_populates="career_matches")


# ──────────────────────── Skill Gaps ───────────────────────────
class SkillGap(Base):
    __tablename__ = "skill_gaps"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    career_id = Column(String, ForeignKey("careers.id"), nullable=False)
    skill_name = Column(String(100), nullable=False)
    current_level = Column(Float, default=0)
    required_level = Column(Float, default=0)
    gap_score = Column(Float, default=0)
    priority = Column(String(20), default="medium")  # low / medium / high / critical

    user = relationship("User", back_populates="skill_gaps")
    career = relationship("Career")


# ────────────────────── Learning Resources ─────────────────────
class LearningResource(Base):
    __tablename__ = "learning_resources"

    id = Column(String, primary_key=True, default=gen_uuid)
    title = Column(String(255), nullable=False)
    provider = Column(String(100))
    skill = Column(String(100))
    difficulty = Column(String(20))  # beginner / intermediate / advanced
    resource_url = Column(String(500))
    resource_type = Column(String(50))  # course / video / article / project


# ──────────────────────── Roadmaps ─────────────────────────────
class Roadmap(Base):
    __tablename__ = "roadmaps"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    career_id = Column(String, ForeignKey("careers.id"), nullable=False)
    title = Column(String(255), nullable=False)
    duration = Column(String(50))
    summary = Column(Text)  # personal note built from the student's skill gaps
    created_at = Column(DateTime, default=utcnow)

    user = relationship("User", back_populates="roadmaps")
    career = relationship("Career")
    steps = relationship("RoadmapStep", back_populates="roadmap", cascade="all, delete-orphan", order_by="RoadmapStep.step_number")


class RoadmapStep(Base):
    __tablename__ = "roadmap_steps"

    id = Column(String, primary_key=True, default=gen_uuid)
    roadmap_id = Column(String, ForeignKey("roadmaps.id", ondelete="CASCADE"), nullable=False)
    step_number = Column(Integer, nullable=False)
    title = Column(String(255), nullable=False)
    description = Column(Text)
    skill = Column(String(100))
    estimated_duration = Column(String(50))
    status = Column(String(20), default="not_started")  # not_started / in_progress / completed
    resources = Column(JSON)
    details = Column(JSON)  # weekly_plan, milestone_project, checkpoint, coach_tip, personal_note

    roadmap = relationship("Roadmap", back_populates="steps")


# ────────────────────── Chat Messages ──────────────────────────
class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    role = Column(String(20), nullable=False)  # user / assistant
    message = Column(Text, nullable=False)
    timestamp = Column(DateTime, default=utcnow)

    user = relationship("User", back_populates="chat_messages")


# ──────────────────────────── Feedback ─────────────────────────
class Feedback(Base):
    __tablename__ = "feedback"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True)
    rating = Column(Integer, nullable=False)
    category = Column(String(80), nullable=False)
    message = Column(Text, nullable=False)
    contact_email = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=utcnow)


# ─────────────────────── Password resets ───────────────────────
class PasswordResetToken(Base):
    """One-time password reset link. Only a SHA-256 hash of the token is stored."""

    __tablename__ = "password_reset_tokens"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    token_hash = Column(String(64), nullable=False, unique=True, index=True)
    expires_at = Column(DateTime, nullable=False)
    used_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=utcnow)


# ─────────────────────────── Resumes ───────────────────────────
class Resume(Base):
    """The student's edited resume (sections as JSON). Absent until they save one."""

    __tablename__ = "resumes"

    id = Column(String, primary_key=True, default=gen_uuid)
    user_id = Column(String, ForeignKey("users.id", ondelete="CASCADE"), nullable=False, unique=True)
    data = Column(JSON, nullable=False)
    updated_at = Column(DateTime, default=utcnow, onupdate=utcnow)
