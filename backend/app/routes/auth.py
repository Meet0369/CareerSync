"""Auth routes — Register, Login, Demo."""

import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, StudentProfile, StudentSkill, StudentInterest, Skill, Interest, AcademicRecord
from app.schemas import RegisterRequest, LoginRequest, GoogleAuthRequest, AuthResponse, UserResponse
from app.services.auth_service import hash_password, verify_password, create_access_token
from app.services.google_auth import verify_google_identity, GoogleAuthError
from app.config import get_settings
from app.middleware.rate_limit import auth_rate_limit
from app.middleware.auth import get_current_user

settings = get_settings()

router = APIRouter(prefix="/api/auth", tags=["Authentication"])
rate_limited = [Depends(auth_rate_limit)]


@router.post("/register", response_model=AuthResponse, dependencies=rate_limited)
def register(req: RegisterRequest, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == req.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user = User(
        name=req.name,
        email=req.email,
        password_hash=hash_password(req.password),
        education_level=req.education_level,
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    # Start the profile with what the student already told us, so the assessment doesn't ask again
    profile = StudentProfile(user_id=user.id, education_level=req.education_level)
    db.add(profile)
    db.commit()

    token = create_access_token(user.id)
    return AuthResponse(
        access_token=token,
        user=UserResponse.model_validate(user),
    )


@router.post("/login", response_model=AuthResponse, dependencies=rate_limited)
def login(req: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == req.email).first()
    if not user or not verify_password(req.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token(user.id, remember=req.remember)
    return AuthResponse(
        access_token=token,
        user=UserResponse.model_validate(user),
    )


@router.get("/me", response_model=UserResponse)
def me(user: User = Depends(get_current_user)):
    """The account behind the current token; the frontend uses it to confirm a stored session is still valid."""
    return user


@router.post("/demo", response_model=AuthResponse)
def demo_login(db: Session = Depends(get_db)):
    """Login as the demo student (Atmiya Patel). Creates the demo account if it doesn't exist."""
    if not settings.ENABLE_DEMO_LOGIN:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Demo login is disabled")
    demo_email = "atmiya.patel@demo.careersync.com"
    user = db.query(User).filter(User.email == demo_email).first()

    if not user:
        # Create demo user
        user = User(
            name="Atmiya Patel",
            email=demo_email,
            password_hash=hash_password(uuid.uuid4().hex),
            education_level="Undergraduate (BCA)",
            is_demo=True,
        )
        db.add(user)
        db.commit()
        db.refresh(user)

        # Create profile
        profile = StudentProfile(
            user_id=user.id,
            age=20,
            education_level="Undergraduate (BCA)",
            stream="BCA",
            academic_summary="Currently pursuing BCA with strong interest in technology and AI",
            location="Gujarat, India",
            preferred_work_style="flexible",
            short_term_goals="Learn full-stack development and AI fundamentals",
            long_term_goals="Become a Software Developer or AI/ML Engineer",
            preferred_industry="Technology",
            higher_study_plans="MCA or M.Tech in AI/ML",
        )
        db.add(profile)

        # Add academic records
        academics = [
            {"subject": "Mathematics", "percentage": 82, "is_favorite": False, "is_strong": True},
            {"subject": "Computer Science", "percentage": 88, "is_favorite": True, "is_strong": True},
            {"subject": "English", "percentage": 70, "is_favorite": False, "is_strong": False},
            {"subject": "Physics", "percentage": 75, "is_favorite": False, "is_strong": False},
            {"subject": "Programming", "percentage": 85, "is_favorite": True, "is_strong": True},
        ]
        for a in academics:
            db.add(AcademicRecord(user_id=user.id, **a))

        # Add skills
        demo_skills = {
            "Python": "intermediate",
            "JavaScript": "intermediate",
            "SQL": "beginner",
            "Communication": "intermediate",
            "Problem Solving": "intermediate",
            "Git": "beginner",
            "Data Structures": "beginner",
            "Mathematics": "intermediate",
        }
        for skill_name, level in demo_skills.items():
            skill = db.query(Skill).filter(Skill.name == skill_name).first()
            if skill:
                db.add(StudentSkill(user_id=user.id, skill_id=skill.id, proficiency_level=level))

        # Add interests
        demo_interests = ["Technology", "Problem Solving", "Science", "Research"]
        for interest_name in demo_interests:
            interest = db.query(Interest).filter(Interest.name == interest_name).first()
            if interest:
                db.add(StudentInterest(user_id=user.id, interest_id=interest.id, interest_level="high"))

        db.commit()

    token = create_access_token(user.id)
    return AuthResponse(
        access_token=token,
        user=UserResponse.model_validate(user),
    )


@router.post("/google", response_model=AuthResponse, dependencies=rate_limited)
def google_login(req: GoogleAuthRequest, db: Session = Depends(get_db)):
    """Authenticate with a Google ID token or access token, verified server-side."""
    try:
        email, name, _avatar_url = verify_google_identity(req.credential, req.access_token)
    except GoogleAuthError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=str(exc))

    user = db.query(User).filter(func.lower(User.email) == email).first()

    if not user:
        user = User(
            name=name,
            email=email,
            password_hash=hash_password(f"google_oauth_{uuid.uuid4().hex}"),
            is_demo=False,
        )
        db.add(user)
        db.commit()
        db.refresh(user)

        # Start with an empty profile; the student fills it in via the assessment
        db.add(StudentProfile(user_id=user.id))
        db.commit()

    token = create_access_token(user.id)
    return AuthResponse(
        access_token=token,
        user=UserResponse.model_validate(user),
    )

