from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict, Any, Literal
from datetime import datetime


# ──────────────────────────── Auth ─────────────────────────────
class RegisterRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)
    education_level: Optional[str] = None


class LoginRequest(BaseModel):
    email: EmailStr
    password: str
    remember: bool = False


class GoogleAuthRequest(BaseModel):
    credential: Optional[str] = None
    access_token: Optional[str] = None


class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: "UserResponse"


class UserResponse(BaseModel):
    id: str
    name: str
    email: str
    education_level: Optional[str] = None
    is_demo: bool = False
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ──────────────────────── Profile ──────────────────────────────
class ProfileUpdate(BaseModel):
    age: Optional[int] = Field(None, ge=10, le=100)
    education_level: Optional[str] = Field(None, max_length=120)
    stream: Optional[str] = Field(None, max_length=500)  # comma-separated when several are chosen
    academic_summary: Optional[str] = Field(None, max_length=2000)
    location: Optional[str] = Field(None, max_length=120)
    preferred_work_style: Optional[str] = Field(None, max_length=40)
    short_term_goals: Optional[str] = Field(None, max_length=1000)
    long_term_goals: Optional[str] = Field(None, max_length=1000)
    preferred_industry: Optional[str] = Field(None, max_length=120)
    higher_study_plans: Optional[str] = Field(None, max_length=500)


class ProfileResponse(BaseModel):
    id: str
    user_id: str
    age: Optional[int] = None
    education_level: Optional[str] = None
    stream: Optional[str] = None
    academic_summary: Optional[str] = None
    location: Optional[str] = None
    preferred_work_style: Optional[str] = None
    short_term_goals: Optional[str] = None
    long_term_goals: Optional[str] = None
    preferred_industry: Optional[str] = None
    higher_study_plans: Optional[str] = None

    class Config:
        from_attributes = True


# ──────────────────── Academic Records ─────────────────────────
class AcademicRecordCreate(BaseModel):
    subject: str
    marks: Optional[float] = None
    percentage: Optional[float] = Field(None, ge=0, le=100)
    grade: Optional[str] = None
    is_favorite: bool = False
    is_strong: bool = False


class AcademicRecordResponse(BaseModel):
    id: str
    subject: str
    marks: Optional[float] = None
    percentage: Optional[float] = None
    grade: Optional[str] = None
    is_favorite: bool = False
    is_strong: bool = False

    class Config:
        from_attributes = True


# ──────────────────────── Skills ───────────────────────────────
class SkillResponse(BaseModel):
    id: str
    name: str
    category: Optional[str] = None

    class Config:
        from_attributes = True


class StudentSkillCreate(BaseModel):
    skill_id: str
    proficiency_level: str  # beginner / intermediate / advanced


class StudentSkillResponse(BaseModel):
    id: str
    skill_id: str
    skill_name: Optional[str] = None
    proficiency_level: str

    class Config:
        from_attributes = True


# ─────────────────────── Interests ─────────────────────────────
class InterestResponse(BaseModel):
    id: str
    name: str
    category: Optional[str] = None

    class Config:
        from_attributes = True


class StudentInterestCreate(BaseModel):
    interest_id: str
    interest_level: str = "high"


class StudentInterestResponse(BaseModel):
    id: str
    interest_id: str
    interest_name: Optional[str] = None
    interest_level: str

    class Config:
        from_attributes = True


# ──────────────────────── Assessment ───────────────────────────
class AssessmentSkill(BaseModel):
    name: str = Field(..., min_length=1, max_length=80)
    proficiency_level: Literal["beginner", "intermediate", "advanced"] = "beginner"


class AssessmentInterest(BaseModel):
    name: str = Field(..., min_length=1, max_length=80)
    interest_level: Literal["low", "medium", "high"] = "high"


class AssessmentSubmit(BaseModel):
    profile: ProfileUpdate
    # Choosing every stream of a programme adds ~4 subjects each (8 law streams = 32)
    academics: List[AcademicRecordCreate] = Field(default_factory=list, max_length=60)
    skills: List[AssessmentSkill] = Field(default_factory=list, max_length=60)
    interests: List[AssessmentInterest] = Field(default_factory=list, max_length=30)
    preferences: Dict[str, Any] = {}
    goals: Dict[str, Any] = {}


class AssessmentResponse(BaseModel):
    id: str
    user_id: str
    assessment_type: str
    score: Optional[float] = None
    answers: Optional[Dict] = None
    completed_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ──────────────────────── Career ───────────────────────────────
class CareerResponse(BaseModel):
    id: str
    name: str
    description: Optional[str] = None
    category: Optional[str] = None
    field: Optional[str] = None
    required_skills: Optional[List[Dict]] = None
    education_requirements: Optional[List[str]] = None
    average_salary_range: Optional[str] = None
    responsibilities: Optional[List[str]] = None
    related_careers: Optional[List[str]] = None
    learning_resources: Optional[List[Dict]] = None
    projects: Optional[List[Dict]] = None
    roadmap_template: Optional[List[Dict]] = None
    interests_match: Optional[List[str]] = None
    work_style: Optional[str] = None
    future_outlook: Optional[Dict[str, Any]] = None
    career_progression: Optional[List[Dict]] = None

    class Config:
        from_attributes = True


class CareerMatchResponse(BaseModel):
    id: Optional[str] = None
    career_id: str
    career_name: Optional[str] = None
    career_category: Optional[str] = None
    career_field: Optional[str] = None
    career_description: Optional[str] = None
    match_percentage: float
    explanation: Optional[str] = None
    strong_matches: Optional[List[str]] = None
    areas_to_improve: Optional[List[str]] = None
    score_breakdown: Optional[Dict[str, float]] = None
    interest_alignment_reason: Optional[str] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


# ──────────────────── Skill Gap ────────────────────────────────
class SkillGapResponse(BaseModel):
    id: Optional[str] = None
    career_id: str
    career_name: Optional[str] = None
    skill_name: str
    current_level: float
    required_level: float
    gap_score: float
    priority: str

    class Config:
        from_attributes = True


class SkillGapSummary(BaseModel):
    career_id: str
    career_name: str
    gaps: List[SkillGapResponse]
    priority_skills: List[str]
    overall_readiness: float


# ──────────────────── Roadmap ──────────────────────────────────
class RoadmapStepResponse(BaseModel):
    id: str
    step_number: int
    title: str
    description: Optional[str] = None
    skill: Optional[str] = None
    estimated_duration: Optional[str] = None
    status: str = "not_started"
    resources: Optional[List[Dict]] = None
    details: Optional[Dict[str, Any]] = None

    class Config:
        from_attributes = True


class RoadmapResponse(BaseModel):
    id: str
    career_id: str
    career_name: Optional[str] = None
    title: str
    duration: Optional[str] = None
    summary: Optional[str] = None
    steps: List[RoadmapStepResponse] = []
    progress_percentage: float = 0.0
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class RoadmapGenerateRequest(BaseModel):
    career_id: str


class StepProgressUpdate(BaseModel):
    status: str  # not_started / in_progress / completed


# ──────────────────── Chat ─────────────────────────────────────
class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000)


class ChatMessageResponse(BaseModel):
    id: str
    role: str
    message: str
    timestamp: Optional[datetime] = None

    class Config:
        from_attributes = True


# ──────────────────── Dashboard ────────────────────────────────
class DashboardResponse(BaseModel):
    user: UserResponse
    career_readiness: float
    top_matches: List[CareerMatchResponse]
    skill_gaps_summary: List[Dict]
    current_roadmap: Optional[RoadmapResponse] = None
    recent_activity: List[Dict] = []
    assessment_completed: bool = False


# ──────────────────────────── Feedback ─────────────────────────
class FeedbackCreate(BaseModel):
    rating: int = Field(..., ge=1, le=5)
    category: str = Field(..., min_length=1, max_length=80)
    message: str = Field(..., min_length=1, max_length=4000)
    contact_email: Optional[EmailStr] = None


class FeedbackResponse(BaseModel):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True
