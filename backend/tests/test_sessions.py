"""Session tokens: default vs "remember this device" lifetimes, and /me rejecting bad tokens."""

from datetime import datetime, timezone

from fastapi.testclient import TestClient
from jose import jwt

from app.config import get_settings
from app.main import app
from app.recommendation.career_data import ALL_SKILLS
from app.services.auth_service import create_access_token, decode_access_token

settings = get_settings()
client = TestClient(app)


def _hours_left(token: str) -> float:
    exp = jwt.decode(token, settings.JWT_SECRET, algorithms=[settings.JWT_ALGORITHM])["exp"]
    return (exp - datetime.now(timezone.utc).timestamp()) / 3600


def test_default_token_uses_short_lifetime():
    hours = _hours_left(create_access_token("user-1"))
    assert abs(hours - settings.JWT_EXPIRATION_MINUTES / 60) < 0.1


def test_remembered_token_lasts_remember_me_days():
    token = create_access_token("user-1", remember=True)
    assert abs(_hours_left(token) - settings.JWT_REMEMBER_ME_DAYS * 24) < 0.1
    assert decode_access_token(token) == "user-1"


def test_me_requires_a_valid_token():
    assert client.get("/api/auth/me").status_code in (401, 403)
    assert client.get("/api/auth/me", headers={"Authorization": "Bearer not-a-token"}).status_code == 401


def test_skill_catalog_covers_non_tech_fields():
    categories = {s["category"] for s in ALL_SKILLS}
    for field in ["finance_and_accounting", "marketing_and_sales", "healthcare", "creative_and_media", "law_and_humanities"]:
        assert field in categories
    assert len({s["name"] for s in ALL_SKILLS}) == len(ALL_SKILLS)
