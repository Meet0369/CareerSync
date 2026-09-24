"""AI Service — Provider-agnostic interface for LLM operations."""

from abc import ABC, abstractmethod
from functools import lru_cache
from typing import Dict, List, Optional


class AIServiceBase(ABC):
    """Abstract base class for AI service implementations."""

    @abstractmethod
    async def generate_explanation(self, career_name: str, match_data: Dict, student_data: Dict) -> str:
        """Generate a personalized explanation for why a career was recommended."""
        pass

    @abstractmethod
    async def generate_roadmap(self, career_name: str, skill_gaps: List[Dict], student_data: Dict) -> List[Dict]:
        """Generate a personalized learning roadmap."""
        pass

    @abstractmethod
    async def chat(self, message: str, student_context: Dict, history: List[Dict]) -> str:
        """Chat with the AI mentor using student context."""
        pass


@lru_cache()
def get_ai_service() -> AIServiceBase:
    """Return the configured AI service (created once and reused across requests)."""
    from app.config import get_settings
    settings = get_settings()

    # Claude first when its key is set, then Gemini, then the built-in mentor
    if settings.ANTHROPIC_API_KEY:
        try:
            from app.ai.claude import ClaudeAIService
            return ClaudeAIService(api_key=settings.ANTHROPIC_API_KEY, model=settings.CLAUDE_MODEL)
        except Exception:
            pass

    if settings.AI_API_KEY:
        try:
            from app.ai.gemini import GeminiAIService
            return GeminiAIService(api_key=settings.AI_API_KEY, model=settings.AI_MODEL)
        except Exception:
            pass

    from app.ai.fallback import FallbackAIService
    return FallbackAIService()
