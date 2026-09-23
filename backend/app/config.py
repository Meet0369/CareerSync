from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    # Database
    DATABASE_URL: str = "postgresql://postgres:123456789@localhost:5432/careersync"

    # JWT
    JWT_SECRET: str = "careersync-dev-secret-key-2024"
    JWT_ALGORITHM: str = "HS256"
    JWT_EXPIRATION_MINUTES: int = 1440

    # AI
    AI_API_KEY: str = ""
    AI_MODEL: str = "gemini-2.0-flash"

    # App
    APP_ENV: str = "development"
    CORS_ORIGINS: str = "http://localhost:3000"

    # Recommendation weights (configurable)
    WEIGHT_SKILL: float = 0.40
    WEIGHT_INTEREST: float = 0.25
    WEIGHT_ACADEMIC: float = 0.15
    WEIGHT_PREFERENCE: float = 0.10
    WEIGHT_GOAL: float = 0.10

    class Config:
        env_file = ".env"
        extra = "ignore"


@lru_cache()
def get_settings() -> Settings:
    return Settings()
