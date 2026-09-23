"""Google sign-in must be verified server-side; client-supplied emails are never trusted."""

import pytest
from fastapi.testclient import TestClient

from app.main import app
from app.middleware import rate_limit
from app.services import google_auth


@pytest.fixture(autouse=True)
def reset_rate_limits():
    rate_limit.auth_rate_limit._hits.clear()
    yield
    rate_limit.auth_rate_limit._hits.clear()


# No `with` block, so the startup hook (DB create/seed) doesn't run
client = TestClient(app)


def test_google_login_rejects_bare_email():
    res = client.post("/api/auth/google", json={"email": "victim@example.com", "name": "Victim"})
    assert res.status_code == 401


def test_google_login_rejects_unsigned_credential(monkeypatch):
    class FakeResponse:
        status_code = 400

        def json(self):
            return {"error": "invalid_token"}

    monkeypatch.setattr(google_auth.httpx.Client, "get", lambda self, *a, **k: FakeResponse())
    forged = "aaa.eyJlbWFpbCI6InZAeC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZX0.sig"
    res = client.post("/api/auth/google", json={"credential": forged})
    assert res.status_code == 401


def test_google_token_for_other_client_is_rejected(monkeypatch):
    class FakeResponse:
        status_code = 200

        def json(self):
            return {
                "iss": "https://accounts.google.com",
                "aud": "someone-elses-app.apps.googleusercontent.com",
                "email": "user@example.com",
                "email_verified": "true",
            }

    monkeypatch.setattr(google_auth.httpx.Client, "get", lambda self, *a, **k: FakeResponse())
    with pytest.raises(google_auth.GoogleAuthError, match="not issued for this application"):
        google_auth.verify_google_identity("header.payload.sig", None)


def test_unverified_google_email_is_rejected(monkeypatch):
    from app.config import get_settings

    class FakeResponse:
        status_code = 200

        def json(self):
            return {
                "iss": "accounts.google.com",
                "aud": get_settings().GOOGLE_CLIENT_ID,
                "email": "user@example.com",
                "email_verified": "false",
            }

    monkeypatch.setattr(google_auth.httpx.Client, "get", lambda self, *a, **k: FakeResponse())
    with pytest.raises(google_auth.GoogleAuthError, match="not verified"):
        google_auth.verify_google_identity("header.payload.sig", None)


def test_login_is_rate_limited():
    codes = [client.post("/api/auth/google", json={}).status_code for _ in range(12)]
    assert codes[:10] == [401] * 10
    assert codes[10:] == [429, 429]


def test_register_requires_8_char_password():
    res = client.post("/api/auth/register", json={"name": "Test", "email": "t@example.com", "password": "short"})
    assert res.status_code == 422
