"""Server-side verification of Google sign-in tokens."""

import httpx
from app.config import get_settings

TOKENINFO_URL = "https://oauth2.googleapis.com/tokeninfo"
USERINFO_URL = "https://www.googleapis.com/oauth2/v3/userinfo"
VALID_ISSUERS = {"accounts.google.com", "https://accounts.google.com"}


class GoogleAuthError(Exception):
    pass


def _check_audience(info: dict) -> None:
    client_id = get_settings().GOOGLE_CLIENT_ID
    if not client_id:
        raise GoogleAuthError("Google sign-in is not configured on the server")
    if client_id not in (info.get("aud"), info.get("azp")):
        raise GoogleAuthError("Google token was not issued for this application")


def _check_email(info: dict) -> str:
    email = (info.get("email") or "").strip().lower()
    if not email or str(info.get("email_verified")).lower() != "true":
        raise GoogleAuthError("Google account email is not verified")
    return email


def verify_google_identity(credential: str | None, access_token: str | None) -> tuple[str, str, str | None]:
    """Verify a Google ID token or OAuth access token with Google.

    Returns (email, name, avatar_url). Raises GoogleAuthError if the token is
    invalid, expired, issued for another client, or lacks a verified email.
    """
    try:
        with httpx.Client(timeout=8) as client:
            if credential:
                res = client.get(TOKENINFO_URL, params={"id_token": credential})
                if res.status_code != 200:
                    raise GoogleAuthError("Invalid or expired Google credential")
                info = res.json()
                if info.get("iss") not in VALID_ISSUERS:
                    raise GoogleAuthError("Invalid Google token issuer")
                _check_audience(info)
                email = _check_email(info)
                return email, info.get("name") or email.split("@")[0], info.get("picture")

            if access_token:
                res = client.get(TOKENINFO_URL, params={"access_token": access_token})
                if res.status_code != 200:
                    raise GoogleAuthError("Invalid or expired Google access token")
                _check_audience(res.json())
                profile_res = client.get(USERINFO_URL, headers={"Authorization": f"Bearer {access_token}"})
                if profile_res.status_code != 200:
                    raise GoogleAuthError("Unable to read Google profile")
                profile = profile_res.json()
                email = _check_email(profile)
                return email, profile.get("name") or email.split("@")[0], profile.get("picture")
    except httpx.HTTPError as exc:
        raise GoogleAuthError("Could not reach Google to verify sign-in") from exc

    raise GoogleAuthError("A Google credential or access token is required")
