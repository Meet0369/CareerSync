"""Forgot/reset password flow, resume draft from real data, Word/PDF export, and apply links."""

import io
from datetime import datetime, timedelta

import pytest
from docx import Document
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.ai.jobs import apply_platforms
from app.database import get_db
from app.database.connection import Base
from app.main import app
from app.middleware import rate_limit
from app.models import (
    AcademicRecord, Career, PasswordResetToken, Roadmap, RoadmapStep, Skill, StudentProfile, StudentSkill, User,
)
from app.resume.builder import build_draft
from app.resume.export import to_docx, to_pdf
from app.services.auth_service import hash_password, verify_password

engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
TestingSession = sessionmaker(bind=engine, autoflush=False, autocommit=False)


@pytest.fixture()
def db():
    Base.metadata.create_all(bind=engine)
    session = TestingSession()
    app.dependency_overrides[get_db] = lambda: session
    rate_limit.auth_rate_limit._hits.clear()
    yield session
    session.close()
    app.dependency_overrides.clear()
    Base.metadata.drop_all(bind=engine)


client = TestClient(app)  # no `with`: startup (real DB seeding) doesn't run


def _user(db, email="asha@example.com"):
    user = User(name="Asha Rao", email=email, password_hash=hash_password("OldPassword1!"), education_level="Undergraduate (B.Com)")
    db.add(user)
    db.commit()
    return user


def test_forgot_password_does_not_reveal_accounts(db):
    _user(db)
    known = client.post("/api/auth/forgot-password", json={"email": "asha@example.com"}).json()
    unknown = client.post("/api/auth/forgot-password", json={"email": "nobody@example.com"}).json()
    assert known["message"] == unknown["message"]
    assert known["dev_reset_link"] and not unknown.get("dev_reset_link")


def test_reset_link_works_once_and_sets_new_password(db):
    user = _user(db)
    link = client.post("/api/auth/forgot-password", json={"email": "asha@example.com"}).json()["dev_reset_link"]
    token = link.split("token=")[1]
    ok = client.post("/api/auth/reset-password", json={"token": token, "password": "BrandNew123!"})
    assert ok.status_code == 200
    db.refresh(user)
    assert verify_password("BrandNew123!", user.password_hash)
    again = client.post("/api/auth/reset-password", json={"token": token, "password": "Another123!"})
    assert again.status_code == 400
    login = client.post("/api/auth/login", json={"email": "asha@example.com", "password": "BrandNew123!"})
    assert login.status_code == 200


def test_expired_reset_link_is_rejected(db):
    _user(db)
    token = client.post("/api/auth/forgot-password", json={"email": "asha@example.com"}).json()["dev_reset_link"].split("token=")[1]
    record = db.query(PasswordResetToken).first()
    record.expires_at = datetime.utcnow() - timedelta(minutes=1)
    db.commit()
    assert client.post("/api/auth/reset-password", json={"token": token, "password": "BrandNew123!"}).status_code == 400


def _student_with_roadmap(db):
    user = _user(db)
    db.add(StudentProfile(user_id=user.id, education_level="Undergraduate (B.Com)", stream="Taxation", location="Pune, Maharashtra"))
    db.add(AcademicRecord(user_id=user.id, subject="Income Tax", percentage=88, is_strong=True))
    tally = Skill(name="Tally & Accounting Software", category="finance_and_accounting")
    tax = Skill(name="Taxation (GST & Income Tax)", category="finance_and_accounting")
    db.add_all([tally, tax])
    db.flush()
    db.add(StudentSkill(user_id=user.id, skill_id=tally.id, proficiency_level="beginner"))
    career = Career(name="Chartered Accountant", category="Accounting & Audit", field="Finance & Commerce")
    db.add(career)
    db.flush()
    roadmap = Roadmap(user_id=user.id, career_id=career.id, title="CA roadmap")
    db.add(roadmap)
    db.flush()
    db.add(RoadmapStep(roadmap_id=roadmap.id, step_number=1, title="GST Fundamentals", skill="Taxation (GST & Income Tax)",
                       status="completed", resources=[{"title": "GST Portal", "url": "https://www.gst.gov.in/"}],
                       details={"milestone_project": "File a mock GST return for a small business."}))
    db.add(RoadmapStep(roadmap_id=roadmap.id, step_number=2, title="Audit Basics", skill="Auditing", status="not_started"))
    db.commit()
    return user


def test_draft_uses_real_data_and_completed_roadmap_work(db):
    draft = build_draft(db, _student_with_roadmap(db))
    assert draft["full_name"] == "Asha Rao" and draft["headline"] == "Aspiring Chartered Accountant"
    assert draft["education"][0]["degree"] == "B.Com (Taxation)" and "Income Tax (88%)" in draft["education"][0]["details"]
    skills = {s["name"]: s["level"] for s in draft["skills"]}
    assert skills["Taxation (GST & Income Tax)"] == "Intermediate"  # trained by a completed step
    assert "Auditing" not in skills  # step not completed: not claimed
    assert [t["title"] for t in draft["training"]] == ["GST Fundamentals"]
    assert draft["projects"][0]["description"].startswith("Filed a mock GST return")  # written as an accomplishment
    assert draft["phone"] == "" and draft["education"][0]["institution"] == ""  # unknown, left for the student


def test_word_and_pdf_exports(db):
    draft = build_draft(db, _student_with_roadmap(db))
    draft["phone"] = "+91 98765 43210"
    docx_bytes = to_docx(draft)
    text = "\n".join(p.text for p in Document(io.BytesIO(docx_bytes)).paragraphs)
    assert "Asha Rao" in text and "+91 98765 43210" in text and "GST Fundamentals" in text
    assert to_pdf(draft).startswith(b"%PDF")


def test_export_endpoint_returns_downloads(db):
    user = _student_with_roadmap(db)
    draft = build_draft(db, user)
    from app.middleware.auth import get_current_user
    app.dependency_overrides[get_current_user] = lambda: user
    pdf = client.post("/api/resume/export?format=pdf", json=draft)
    word = client.post("/api/resume/export?format=docx", json=draft)
    assert pdf.headers["content-type"] == "application/pdf" and pdf.content.startswith(b"%PDF")
    assert "Asha_Rao_Resume.docx" in word.headers["content-disposition"]


def test_apply_links_are_local_when_city_known():
    groups = apply_platforms("Chartered Accountant", "Finance & Commerce", "Pune, Maharashtra")
    urls = [link["url"] for g in groups for link in g["links"]]
    assert "https://www.naukri.com/chartered-accountant-jobs-in-pune" in urls
    assert any("ncs.gov.in" in u for u in urls)


def test_milestones_read_as_accomplishments():
    from app.resume.builder import as_accomplishment

    assert as_accomplishment("Prepare complete final accounts from your notes.") == "Prepared complete final accounts from my notes."
    assert as_accomplishment("A tax pack with GST returns.") == "A tax pack with GST returns."
