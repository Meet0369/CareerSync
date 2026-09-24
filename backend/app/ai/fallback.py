"""Fallback AI Service — Rule-based responses when no LLM API key is configured."""

from typing import Dict, List
from app.ai.service import AIServiceBase


class FallbackAIService(AIServiceBase):
    """Provides deterministic, template-based responses without an external LLM."""

    async def generate_explanation(self, career_name: str, match_data: Dict, student_data: Dict) -> str:
        pct = match_data.get("match_percentage", 0)
        strong = match_data.get("strong_matches", [])
        gaps = match_data.get("areas_to_improve", [])
        breakdown = match_data.get("score_breakdown", {})

        explanation = f"Based on our analysis, {career_name} shows a {pct}% indicative compatibility with your profile.\n\n"

        if strong:
            explanation += f"**Your Strengths:** Your existing skills in {', '.join(strong[:4])} align well with the core requirements of this career. "
            explanation += "This gives you a solid foundation to build upon.\n\n"

        if breakdown:
            explanation += "**Score Breakdown:**\n"
            for factor, score in breakdown.items():
                explanation += f"• {factor.title()}: {score}%\n"
            explanation += "\n"

        if gaps:
            explanation += f"**Areas for Growth:** To strengthen your candidacy, consider developing skills in {', '.join(gaps[:3])}. "
            explanation += "These are common requirements for this career path and can be learned through structured coursework and practice projects.\n\n"

        explanation += "Remember, this is an indicative compatibility score based on your current profile. With dedicated effort, you can improve your alignment with any career path."

        return explanation

    async def generate_roadmap(self, career_name: str, skill_gaps: List[Dict], student_data: Dict) -> List[Dict]:
        """Generate a simple roadmap based on skill gaps — no LLM needed."""
        steps = []
        step_num = 1

        # Sort gaps by priority
        priority_order = {"critical": 0, "high": 1, "medium": 2, "low": 3}
        sorted_gaps = sorted(skill_gaps, key=lambda g: priority_order.get(g.get("priority", "low"), 3))

        for gap in sorted_gaps[:6]:
            skill = gap["skill_name"]
            gap_score = gap["gap_score"]

            if gap_score >= 40:
                duration = "6-8 weeks"
            elif gap_score >= 25:
                duration = "4-6 weeks"
            else:
                duration = "2-3 weeks"

            steps.append({
                "title": f"Learn {skill}",
                "description": f"Build your {skill} skills from your current level to meet career requirements. Focus on practical exercises and real-world applications.",
                "skill": skill,
                "estimated_duration": duration,
                "resources": [
                    {"title": f"{skill} Course", "url": "https://www.coursera.org", "type": "course"},
                    {"title": f"Practice {skill}", "url": "https://www.freecodecamp.org", "type": "practice"},
                ],
            })
            step_num += 1

        # Add portfolio and interview prep
        steps.append({
            "title": "Build Portfolio Projects",
            "description": f"Create 2-3 projects that demonstrate your skills relevant to {career_name}. Focus on solving real problems.",
            "skill": "Problem Solving",
            "estimated_duration": "6-8 weeks",
            "resources": [
                {"title": "Project Ideas", "url": "https://github.com/topics", "type": "reference"},
            ],
        })
        steps.append({
            "title": "Resume & Interview Preparation",
            "description": f"Prepare your resume, portfolio, and practice interviews for {career_name} positions.",
            "skill": "Communication",
            "estimated_duration": "2-3 weeks",
            "resources": [
                {"title": "Resume Guide", "url": "https://www.resumegenius.com", "type": "guide"},
            ],
        })

        return steps

    async def chat(self, message: str, student_context: Dict, history: List[Dict]) -> str:
        """Built-in mentor: answers assembled from the student's data and the career catalog, for any field."""
        from app.ai.mentor_engine import mentor_reply
        return mentor_reply(message, student_context, history)
