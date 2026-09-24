from pydantic_settings import BaseSettings
from functools import lru_cache


DEV_JWT_SECRET = "careersync-dev-secret-key-2024"
DEFAULT_GOOGLE_CLIENT_ID = "428509848312-t15gvf5tbrtr63ruu2p4daclk2cclmrj.apps.googleusercontent.com"


class Settings(BaseSettings):
    # Database
    DATABASE_URL: str = "postgresql://postgres:123456789@localhost:5432/careersync"

    # JWT
    JWT_SECRET: str = DEV_JWT_SECRET
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRATION_MINUTES: int = 1440
    JWT_REMEMBER_ME_DAYS: int = 30

    # AI
    AI_API_KEY: str = ""
    AI_MODEL: str = "gemini-2.0-flash"
    # Claude (Anthropic) mentor: used first when a key is set; get one at console.anthropic.com
    ANTHROPIC_API_KEY: str = ""
    CLAUDE_MODEL: str = "claude-opus-5"

    # Google OAuth � must match NEXT_PUBLIC_GOOGLE_CLIENT_ID on the frontend
    GOOGLE_CLIENT_ID: str = DEFAULT_GOOGLE_CLIENT_ID

    # App
    APP_ENV: str = "development"
    ENABLE_DEMO_LOGIN: bool = True
    CORS_ORIGINS: str = "http://localhost:3000"
    # Public address of the website, used in password-reset links
    FRONTEND_URL: str = "http://localhost:3000"

    # Outgoing email (password resets). Leave SMTP_HOST empty to skip sending: in development the
    # reset link is then shown on screen and written to the server log instead.
    SMTP_HOST: str = ""
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    SMTP_FROM: str = "CareerSync <no-reply@careersync.app>"
    PASSWORD_RESET_MINUTES: int = 30

    # Recommendation weights (configurable)
    WEIGHT_SKILL: float = 0.40
    WEIGHT_INTEREST: float = 0.25
    WEIGHT_ACADEMIC: float = 0.15
    WEIGHT_PREFERENCE: float = 0.10
    WEIGHT_GOAL: float = 0.10

    class Config:
        env_file = ".env"
        extra = "ignore"

    @property
    def is_development(self) -> bool:
        return self.APP_ENV.lower() in ("development", "dev", "local")

    def validate_for_runtime(self) -> None:
        """Fill blank values from examples and refuse insecure secrets outside development."""
        if not self.GOOGLE_CLIENT_ID:
            self.GOOGLE_CLIENT_ID = DEFAULT_GOOGLE_CLIENT_ID
        if not self.JWT_SECRET:
            if not self.is_development:
                raise RuntimeError("JWT_SECRET must be set when APP_ENV is not 'development'.")
            self.JWT_SECRET = DEV_JWT_SECRET
        if not self.is_development and (self.JWT_SECRET == DEV_JWT_SECRET or len(self.JWT_SECRET) < 32):
            raise RuntimeError(
                "JWT_SECRET must be set to a random value of at least 32 characters "
                "when APP_ENV is not 'development'."
            )


@lru_cache()
def get_settings() -> Settings:
    return Settings()
