"""Forgot / reset password.

1. POST /api/auth/forgot-password with an email. If the account exists, a one-time link valid for
   PASSWORD_RESET_MINUTES is emailed. The response is the same whether or not the email is registered,
   so the form can't be used to discover accounts.
2. POST /api/auth/reset-password with the token from the link and a new password.

Only a SHA-256 hash of each token is stored; a token works once and older unused tokens are
invalidated when a new one is issued.
"""

import hashlib
import logging
import secrets
from datetime import datetime, timedelta, timezone
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.config import get_settings
from app.database import get_db
from app.middleware.rate_limit import auth_rate_limit
from app.models import PasswordResetToken, User
from app.services.auth_service import hash_password
from app.services.email import send_email

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/auth", tags=["Authentication"])

GENERIC_REPLY = "If an account exists for that email, we've sent a link to reset the password. It expires in {minutes} minutes."


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ForgotPasswordResponse(BaseModel):
    message: str
    # Development only (no email server configured): the link that would have been emailed
    dev_reset_link: Optional[str] = None


class ResetPasswordRequest(BaseModel):
    token: str = Field(..., min_length=20, max_length=200)
    password: str = Field(..., min_length=8, max_length=128)


def _hash(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()


def _now() -> datetime:
    # Stored naively in UTC so comparisons behave the same on SQLite and Postgres
    return datetime.now(timezone.utc).replace(tzinfo=None)


@router.post("/forgot-password", response_model=ForgotPasswordResponse, dependencies=[Depends(auth_rate_limit)])
def forgot_password(req: ForgotPasswordRequest, db: Session = Depends(get_db)):
    settings = get_settings()
    minutes = settings.PASSWORD_RESET_MINUTES
    reply = ForgotPasswordResponse(message=GENERIC_REPLY.format(minutes=minutes))

    user = db.query(User).filter(func.lower(User.email) == req.email.lower()).first()
    if not user or user.is_demo:
        return reply

    # One live link at a time
    db.query(PasswordResetToken).filter(
        PasswordResetToken.user_id == user.id, PasswordResetToken.used_at.is_(None)
    ).delete(synchronize_session=False)
    token = secrets.token_urlsafe(32)
    db.add(PasswordResetToken(user_id=user.id, token_hash=_hash(token), expires_at=_now() + timedelta(minutes=minutes)))
    db.commit()

    link = f"{settings.FRONTEND_URL.rstrip('/')}/reset-password?token={token}"
    sent = send_email(
        user.email,
        "Reset your CareerSync password",
        f"Hi {user.name.split()[0]},\n\n"
        f"We received a request to reset your CareerSync password. Open this link to choose a new one "
        f"(it works once and expires in {minutes} minutes):\n\n{link}\n\n"
        "If you didn't ask for this, you can ignore this email; your password stays the same.\n\n- CareerSync",
    )
    if not sent and settings.APP_ENV != "production":
        # No mail server in development: show the link so the flow can still be used and tested
        logger.warning("Password reset link for %s (email not configured): %s", user.email, link)
        reply.dev_reset_link = link
    return reply


@router.post("/reset-password", dependencies=[Depends(auth_rate_limit)])
def reset_password(req: ResetPasswordRequest, db: Session = Depends(get_db)):
    record = db.query(PasswordResetToken).filter(PasswordResetToken.token_hash == _hash(req.token)).first()
    if not record or record.used_at is not None or record.expires_at < _now():
        raise HTTPException(status_code=400, detail="This reset link is invalid or has expired. Please request a new one.")
    user = db.query(User).filter(User.id == record.user_id).first()
    if not user:
        raise HTTPException(status_code=400, detail="This reset link is invalid or has expired. Please request a new one.")

    user.password_hash = hash_password(req.password)
    record.used_at = _now()
    db.commit()
    return {"message": "Your password has been reset. You can now sign in with your new password."}
