from app.ai.grounded import answer_from_data
from app.recommendation.career_data import CAREERS
from app.recommendation.career_extras import CAREER_EXTRAS
from app.routes.roadmap import _personal_summary, _step_note

CTX = {
    "name": "Asha Rao",
    "target_career": "Data Scientist",
    "career_catalog": {
        "Data Scientist": {
            "outlook": CAREER_EXTRAS["Data Scientist"]["future_outlook"],
            "roadmap": CAREER_EXTRAS["Data Scientist"]["roadmap"],
        }
    },
    "active_roadmap": None,
    "skill_gaps": [
        {"skill_name": "Statistics", "current_level": 30, "required_level": 85, "gap_score": 55, "priority": "critical"},
        {"skill_name": "Python", "current_level": 90, "required_level": 85, "gap_score": 0, "priority": "low"},
    ],
}


def test_every_career_has_curated_extras():
    assert set(CAREER_EXTRAS) == {c["name"] for c in CAREERS}
    for name, extras in CAREER_EXTRAS.items():
        assert len(extras["future_outlook"]["horizons"]) == 3, name
        assert all(r["url"].startswith("https://") for step in extras["roadmap"] for r in step["resources"]), name


def test_mentor_answers_future_questions_from_outlook():
    reply = answer_from_data("What is the future of data scientist in 10 years?", CTX)
    assert reply.startswith("### The future of Data Scientist")
    assert "8+ years" in reply


def test_mentor_lists_real_courses():
    reply = answer_from_data("Which courses should I take?", CTX)
    assert "](https://" in reply


def test_mentor_without_roadmap_suggests_generating_one():
    reply = answer_from_data("What should I work on next?", CTX)
    assert "don't have a roadmap yet" in reply


def test_mentor_orders_skill_gaps_and_skips_met_skills():
    reply = answer_from_data("What are my biggest skill gaps?", CTX)
    assert "Statistics" in reply and "Python" not in reply


def test_unrelated_questions_fall_through():
    assert answer_from_data("How do I write a cover letter?", CTX) is None


def test_step_notes_reflect_the_students_level():
    assert "already meet" in _step_note(CTX["skill_gaps"][1])
    assert "biggest gaps" in _step_note(CTX["skill_gaps"][0])
    assert _step_note(None) is None


def test_personal_summary_names_gaps():
    summary = _personal_summary("Asha Rao", "Data Scientist", CTX["skill_gaps"], 7)
    assert summary.startswith("Hi Asha") and "Statistics" in summary and "Python" in summary
