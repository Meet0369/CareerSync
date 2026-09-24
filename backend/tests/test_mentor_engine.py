"""Built-in mentor (any field, job links, no identical repeats) and the Claude provider's plumbing."""

import asyncio
from types import SimpleNamespace

from app.ai.claude import ClaudeAIService, _student_brief, _to_messages
from app.ai.jobs import job_links
from app.ai.mentor_engine import mentor_reply
from app.recommendation.career_data import CAREERS
from app.recommendation.career_extras import CAREER_EXTRAS


def _catalog():
    out = {}
    for c in CAREERS:
        extras = CAREER_EXTRAS[c["name"]]
        out[c["name"]] = {
            "outlook": extras["future_outlook"],
            "roadmap": extras["roadmap"],
            "field": c["field"],
            "category": c["category"],
            "description": c["description"],
            "salary": c["average_salary_range"],
            "progression": extras["career_progression"],
            "education": c["education_requirements"],
            "responsibilities": c["responsibilities"],
            "related": c["related_careers"],
            "required_skills": c["required_skills"],
            "projects": c["projects"],
        }
    return out


CTX = {
    "name": "Laxmi Rao",
    "career_catalog": _catalog(),
    "active_roadmap": None,
    "skill_gaps": [],
    "education_level": "Postgraduate (LLM)",
    "stream": "Criminal Law, Corporate Law",
    "skills": ["Legal Research & Drafting"],
    "interests": ["Law, Justice & Policy"],
    "career_matches": [{"name": "Corporate Lawyer", "match_percentage": 61}],
    "top_careers": ["Corporate Lawyer"],
    "target_career": "Corporate Lawyer",
}


def test_job_questions_get_live_search_links_for_any_field():
    reply = mentor_reply("What jobs can I apply for?", CTX, [])
    assert "### Jobs and internships for Corporate Lawyer" in reply
    assert "naukri.com/corporate-lawyer-jobs" in reply and "linkedin.com/jobs" in reply


def test_government_careers_include_official_portals():
    urls = [link["url"] for link in job_links("Civil Services Officer (IAS/IPS)")]
    assert "https://upsc.gov.in/examinations/active-exams" in urls


def test_future_answer_now_includes_openings():
    reply = mentor_reply("What is the future of chartered accountant?", CTX, [])
    assert reply.startswith("### The future of Chartered Accountant")
    assert "### Openings today" in reply and "chartered-accountant-jobs" in reply


def test_repeated_question_gets_a_different_answer():
    q = "How do I prepare for interviews?"
    first = mentor_reply(q, CTX, [])
    history = [{"role": "user", "message": q}, {"role": "assistant", "message": first}]
    second = mentor_reply(q, CTX, history)
    assert first != second


def test_compare_two_careers():
    reply = mentor_reply("Chartered Accountant vs Actuary, which is better?", CTX, [])
    assert "### Chartered Accountant vs Actuary" in reply and "| Typical pay |" in reply


def test_no_software_boilerplate_for_law_students():
    reply = mentor_reply("Give me some project ideas", CTX, [])
    assert "Kafka" not in reply and "Kubernetes" not in reply


def test_claude_messages_alternate_and_end_with_question():
    history = [
        {"role": "assistant", "message": "stray opener"},
        {"role": "user", "message": "a"},
        {"role": "user", "message": "b"},
        {"role": "assistant", "message": "c"},
    ]
    msgs = _to_messages(history, "new question")
    assert msgs[0]["role"] == "user" and msgs[-1] == {"role": "user", "content": "new question"}
    assert all(msgs[i]["role"] != msgs[i + 1]["role"] for i in range(len(msgs) - 1))


def test_student_brief_carries_target_career_and_job_links():
    brief = _student_brief(CTX)
    assert "Corporate Lawyer" in brief and "naukri.com" in brief and "Criminal Law" in brief


def _response(stop_reason, text=""):
    return SimpleNamespace(stop_reason=stop_reason, content=[SimpleNamespace(type="text", text=text)] if text else [])


def test_claude_chat_returns_model_text_and_resumes_paused_turns():
    service = ClaudeAIService(api_key="test", model="claude-opus-5")
    replies = iter([_response("pause_turn"), _response("end_turn", "Here are three openings...")])

    async def fake_create(**_):
        return next(replies)

    service._create = fake_create
    assert asyncio.run(service.chat("any jobs?", CTX, [])) == "Here are three openings..."


def test_claude_refusal_falls_back_to_built_in_mentor():
    service = ClaudeAIService(api_key="test", model="claude-opus-5")

    async def fake_create(**_):
        return _response("refusal")

    service._create = fake_create
    reply = asyncio.run(service.chat("What jobs can I apply for?", CTX, []))
    assert "### Jobs and internships for Corporate Lawyer" in reply
