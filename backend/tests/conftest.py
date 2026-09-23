import os

# Tests never touch a real database or Gemini
os.environ.setdefault("APP_ENV", "development")
os.environ.setdefault("AI_API_KEY", "")
