from types import SimpleNamespace

from app.ai.gemini import _validate_roadmap_steps
from app.recommendation.engine import _goal_alignment_score, _keywords
from app.routes.roadmap import _total_months


def profile(short="", long=""):
    return SimpleNamespace(short_term_goals=short, long_term_goals=long)


def career(name, category):
    return SimpleNamespace(name=name, category=category)


def test_generic_words_do_not_match_every_career():
    goals = profile(long="Become a cloud engineer")
    assert _goal_alignment_score(goals, career("Cloud Engineer", "Cloud & DevOps")) == 75
    # "engineer" alone must not count as a match for other engineering roles
    assert _goal_alignment_score(goals, career("AI/ML Engineer", "AI & Data Science")) == 50


def test_keywords_drop_generic_terms():
    assert _keywords("Entrepreneur / Tech Founder") == {"entrepreneur", "founder"}
    assert _keywords("DevOps Engineer") == {"devops"}


def test_roadmap_duration_sums_steps():
    steps = [{"estimated_duration": "4 weeks"}, {"estimated_duration": "1.5 months"}, {"duration": "2 months"}]
    assert _total_months(steps) == 4.5
    assert _total_months([]) == 1.0


def test_roadmap_validation_drops_malformed_steps():
    raw = [
        {"title": "Learn SQL", "resources": [{"title": "x", "url": "javascript:alert(1)"}, {"title": "y", "url": "https://ok.dev"}]},
        {"description": "no title"},
        "not a dict",
    ]
    steps = _validate_roadmap_steps(raw)
    assert [s["title"] for s in steps] == ["Learn SQL"]
    assert [r["url"] for r in steps[0]["resources"]] == ["https://ok.dev"]
    assert _validate_roadmap_steps({"not": "a list"}) == []
