"""Feedback route — stores student feedback submitted from the website."""

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import User, Feedback
from app.schemas import FeedbackCreate, FeedbackResponse
from app.middleware.auth import get_optional_user
from app.middleware.rate_limit import RateLimiter

router = APIRouter(prefix="/api/feedback", tags=["Feedback"])

feedback_rate_limit = RateLimiter(max_requests=5, window_seconds=300, scope="feedback")


@router.post("", response_model=FeedbackResponse, status_code=201, dependencies=[Depends(feedback_rate_limit)])
def submit_feedback(
    req: FeedbackCreate,
    user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    feedback = Feedback(
        user_id=user.id if user else None,
        rating=req.rating,
        category=req.category,
        message=req.message.strip(),
        contact_email=req.contact_email or (user.email if user else None),
    )
    db.add(feedback)
    db.commit()
    db.refresh(feedback)
    return feedback
