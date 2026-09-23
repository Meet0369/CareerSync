"""Google Gemini AI Service Implementation."""

import google.generativeai as genai
from typing import Dict, List
from app.ai.service import AIServiceBase


class GeminiAIService(AIServiceBase):
    def __init__(self, api_key: str, model: str = "gemini-2.0-flash"):
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel(model)

    async def generate_explanation(self, career_name: str, match_data: Dict, student_data: Dict) -> str:
        prompt = f"""You are a career guidance expert for CareerSync platform.
Generate a personalized, encouraging explanation (3-4 paragraphs) for why the career "{career_name}" is recommended for this student.

Student Profile:
- Education: {student_data.get('education_level', 'N/A')}
- Stream: {student_data.get('stream', 'N/A')}
- Skills: {', '.join(student_data.get('skills', []))}
- Interests: {', '.join(student_data.get('interests', []))}
- Goals: {student_data.get('goals', 'N/A')}

Match Data:
- Overall Match: {match_data.get('match_percentage', 0)}%
- Strong Matches: {', '.join(match_data.get('strong_matches', []))}
- Areas to Improve: {', '.join(match_data.get('areas_to_improve', []))}
- Score Breakdown: {match_data.get('score_breakdown', {})}

Instructions:
- Be specific to this student's profile
- Mention their existing strengths
- Explain why their interests and skills align
- Briefly mention areas for growth
- Keep it encouraging and practical
- Do NOT make up facts not present in the data
- Label scores as indicative compatibility scores, not predictions
"""
        try:
            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            return f"Based on your profile analysis, {career_name} shows a {match_data.get('match_percentage', 0)}% compatibility match. Your strengths in {', '.join(match_data.get('strong_matches', ['various areas'])[:3])} align well with this career path."

    async def generate_roadmap(self, career_name: str, skill_gaps: List[Dict], student_data: Dict) -> List[Dict]:
        gaps_text = "\n".join([f"- {g['skill_name']}: Current {g['current_level']}% → Required {g['required_level']}% (Gap: {g['gap_score']}%)" for g in skill_gaps[:8]])

        prompt = f"""You are a career guidance expert. Generate a personalized learning roadmap for a student pursuing "{career_name}".

Student Profile:
- Education: {student_data.get('education_level', 'N/A')}
- Current Skills: {', '.join(student_data.get('skills', []))}

Skill Gaps to Address:
{gaps_text}

Generate a JSON array of 6-8 roadmap steps. Each step should have:
- "title": step name
- "description": what to learn/do (2-3 sentences)
- "skill": primary skill being developed
- "estimated_duration": realistic time estimate
- "resources": array of 1-2 objects with "title", "url", "type"

Focus on the highest-priority skill gaps first. Be practical and specific.
Return ONLY the JSON array, no markdown formatting.
"""
        try:
            response = self.model.generate_content(prompt)
            text = response.text.strip()
            if text.startswith("```"):
                text = text.split("\n", 1)[1].rsplit("```", 1)[0]
            import json
            return json.loads(text)
        except Exception:
            return []

    async def chat(self, message: str, student_context: Dict, history: List[Dict]) -> str:
        history_text = "\n".join([f"{m['role'].upper()}: {m['message']}" for m in history[-8:]])
        
        matches_formatted = ", ".join([
            f"{m.get('name')} ({m.get('match_percentage')}%)"
            for m in student_context.get("career_matches", [])
        ]) or ", ".join(student_context.get("top_careers", []))

        prompt = f"""You are the CareerSync Navigator, an expert career counselor and senior engineering mentor.
You provide deep, practical, and highly actionable guidance tailored to each student's career trajectory.

Student Profile:
- Name: {student_context.get('name', 'Student')}
- Education: {student_context.get('education_level', 'N/A')}
- Stream/Major: {student_context.get('stream', 'General')}
- Verified Skills: {', '.join(student_context.get('skills', [])) or 'Assessment pending'}
- Declared Interests: {', '.join(student_context.get('interests', [])) or 'General exploration'}
- Top Career Compatibility Matches: {matches_formatted or 'Assessment pending'}
- Primary Target Career: {student_context.get('target_career', 'Not selected yet')}
- Stated Goals: {student_context.get('goals', 'Career growth')}

Recent Conversation Context:
{history_text}

Student Query:
"{message}"

Instructions:
1. Provide a comprehensive, authoritative, and structured response using clear markdown headings (###), bold key terms, and bulleted steps.
2. If asked about projects, provide concrete production-grade project blueprints (architecture, stack choices, scale considerations, and measurable resume bullet points using the XYZ formula).
3. If asked about skills or skill gaps, outline a clear 4-tier learning progression (Core Fundamentals -> Frameworks & Architecture -> Production Tooling -> Domain Specialization).
4. If asked about internships or jobs, provide a tactical phase-based roadmap covering ATS resume optimization, coding pattern mastery, and outreach strategies.
5. Ground your advice directly in the student's declared skills and top career matches whenever applicable.
6. CRITICAL: Do NOT use ANY emojis anywhere in your response. Keep the tone professional, encouraging, and razor-sharp.
7. Do NOT disclose backend technologies or refer to yourself as a generic bot; you are the CareerSync Navigator.
"""
        try:
            response = self.model.generate_content(prompt)
            if response and response.text:
                return response.text.strip()
        except Exception:
            pass

        # Seamlessly fall back to the rich expert knowledge engine
        from app.ai.fallback import FallbackAIService
        fallback = FallbackAIService()
        return await fallback.chat(message, student_context, history)
