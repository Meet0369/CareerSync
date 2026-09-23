import pytest

from app.config import DEV_JWT_SECRET, Settings


def test_dev_allows_default_secret():
    settings = Settings(APP_ENV="development", JWT_SECRET="")
    settings.validate_for_runtime()
    assert settings.JWT_SECRET == DEV_JWT_SECRET


@pytest.mark.parametrize("secret", ["", DEV_JWT_SECRET, "too-short"])
def test_production_rejects_weak_secret(secret):
    with pytest.raises(RuntimeError):
        Settings(APP_ENV="production", JWT_SECRET=secret).validate_for_runtime()


def test_production_accepts_strong_secret():
    Settings(APP_ENV="production", JWT_SECRET="x" * 40).validate_for_runtime()
