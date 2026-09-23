"""Auth routes — Register, Login, Demo."""

import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, StudentProfile, StudentSkill, StudentInterest, Skill, Interest, AcademicRecord
from app.schemas import RegisterRequest, LoginRequest, GoogleAuthRequest, AuthResponse, UserResponse
from app.services.auth_service import hash_password, verify_password, create_access_token

router = APIRouter(prefix="/api/auth", tags=["Authentication"])


@router.post("/register", response_model=AuthResponse)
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

    # Create empty profile
    profile = StudentProfile(user_id=user.id)
    db.add(profile)
    db.commit()

    token = create_access_token(user.id)
    return AuthResponse(
        access_token=token,
        user=UserResponse.model_validate(user),
    )


@router.post("/login", response_model=AuthResponse)
def login(req: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == req.email).first()
    if not user or not verify_password(req.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token(user.id)
    return AuthResponse(
        access_token=token,
        user=UserResponse.model_validate(user),
    )


@router.post("/demo", response_model=AuthResponse)
def demo_login(db: Session = Depends(get_db)):
    """Login as the demo student (Atmiya Patel). Creates the demo account if it doesn't exist."""
    demo_email = "atmiya.patel@demo.careersync.com"
    user = db.query(User).filter(User.email == demo_email).first()

    if not user:
        # Create demo user
        user = User(
            name="Atmiya Patel",
            email=demo_email,
            password_hash=hash_password("demo123456"),
            education_level="Undergraduate",
            is_demo=True,
        )
        db.add(user)
        db.commit()
        db.refresh(user)

        # Create profile
        profile = StudentProfile(
            user_id=user.id,
            age=20,
            education_level="Undergraduate",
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


import json
import base64
import urllib.request

@router.post("/google", response_model=AuthResponse)
def google_login(req: GoogleAuthRequest = None, db: Session = Depends(get_db)):
    """Authenticate via real Google OAuth access_token/credential or simulated Google Sign-In."""
    email = (req.email.strip() if req and req.email else "")
    name = (req.name.strip() if req and req.name else "")

    # 1. If real Google access_token is provided, verify with Google UserInfo API
    if req and req.access_token:
        try:
            google_req = urllib.request.Request(
                "https://www.googleapis.com/oauth2/v3/userinfo",
                headers={"Authorization": f"Bearer {req.access_token}"}
            )
            with urllib.request.urlopen(google_req, timeout=8) as res:
                google_info = json.loads(res.read().decode("utf-8"))
                if google_info.get("email"):
                    email = google_info.get("email").strip()
                if google_info.get("name"):
                    name = google_info.get("name").strip()
        except Exception:
            pass

    # 2. If real Google ID token (credential) is provided, decode payload
    elif req and req.credential:
        try:
            parts = req.credential.split(".")
            if len(parts) >= 2:
                padded = parts[1] + "=" * ((4 - len(parts[1]) % 4) % 4)
                decoded = base64.urlsafe_b64decode(padded.encode()).decode("utf-8")
                google_info = json.loads(decoded)
                if google_info.get("email"):
                    email = google_info.get("email").strip()
                if google_info.get("name"):
                    name = google_info.get("name").strip()
        except Exception:
            pass

    # Fallback default if empty
    if not email:
        email = "atmiya.patel@gmail.com"
    if not name:
        name = "Atmiya Patel"

    # Normalize demo aliases
    if email in ["atmiya.patel@gmail.com", "atmiya.patel@demo.careersync.com"]:
        return demo_login(db=db)

    user = db.query(User).filter(User.email == email).first()

    if not user:
        user = User(
            name=name,
            email=email,
            password_hash=hash_password(f"google_oauth_{uuid.uuid4().hex}"),
            education_level="Undergraduate",
            is_demo=False,
        )
        db.add(user)
        db.commit()
        db.refresh(user)

        # Create basic profile
        profile = StudentProfile(
            user_id=user.id,
            education_level="Undergraduate",
            stream="Computer Science & Technology",
            academic_summary="Authenticated via Google. Exploring personalized career synchronization.",
            location="India",
        )
        db.add(profile)

        # Seed essential default skills
        starter_skills = ["Python", "JavaScript", "Problem Solving", "Communication"]
        for s_name in starter_skills:
            sk = db.query(Skill).filter(Skill.name == s_name).first()
            if sk:
                db.add(StudentSkill(user_id=user.id, skill_id=sk.id, proficiency_level="intermediate"))

        starter_interests = ["Technology", "Problem Solving"]
        for i_name in starter_interests:
            it = db.query(Interest).filter(Interest.name == i_name).first()
            if it:
                db.add(StudentInterest(user_id=user.id, interest_id=it.id, interest_level="high"))

        db.commit()

    token = create_access_token(user.id)
    return AuthResponse(
        access_token=token,
        user=UserResponse.model_validate(user),
    )

