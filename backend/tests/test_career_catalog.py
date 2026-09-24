"""The career catalog covers every field, and each entry is internally consistent."""

from types import SimpleNamespace

from app.recommendation.career_data import ALL_INTERESTS, ALL_SKILLS, CAREERS
from app.recommendation.career_extras import CAREER_EXTRAS
from app.recommendation.engine import _academic_match_score, _subject_matches

FIELDS = {
    "Technology & IT",
    "Business & Management",
    "Finance & Commerce",
    "Healthcare & Life Sciences",
    "Science, Research & Agriculture",
    "Core Engineering",
    "Design & Creative Arts",
    "Media & Communication",
    "Education & Social Impact",
    "Law & Public Service",
    "Hospitality & Services",
}
NAMES = {c["name"] for c in CAREERS}
SKILLS = {s["name"] for s in ALL_SKILLS}
INTERESTS = {i["name"] for i in ALL_INTERESTS}


def test_catalog_spans_every_field():
    assert len(NAMES) == len(CAREERS), "duplicate career names"
    assert {c["field"] for c in CAREERS} == FIELDS
    assert len(CAREERS) >= 45


def test_careers_reference_real_skills_interests_and_careers():
    for c in CAREERS:
        assert {s["skill"] for s in c["required_skills"]} <= SKILLS, c["name"]
        assert set(c["interests_match"]) <= INTERESTS, c["name"]
        assert set(c["related_careers"]) <= NAMES - {c["name"]}, c["name"]


def test_roadmap_steps_train_the_careers_own_skills():
    for c in CAREERS:
        required = {s["skill"] for s in c["required_skills"]}
        for step in CAREER_EXTRAS[c["name"]]["roadmap"]:
            assert step["skill"] in required, (c["name"], step["title"])


def test_subject_matching_uses_whole_words():
    assert _subject_matches("English Literature", "english")
    assert not _subject_matches("English Literature", "it")
    assert _subject_matches("Financial Accounting", "account")


def test_academics_use_field_subjects_for_new_careers():
    nurse = SimpleNamespace(category="Clinical Nursing", field="Healthcare & Life Sciences")
    strong_bio = {"anatomy": 90.0, "english": 40.0}
    assert _academic_match_score(strong_bio, nurse) == 90.0


def test_programme_steers_academic_fit():
    from app.recommendation.engine import fields_for_programme

    assert fields_for_programme("Undergraduate (B.Com)") == ["Finance & Commerce"]
    assert fields_for_programme("Undergraduate (B.Sc Nursing)") == ["Healthcare & Life Sciences"]
    assert fields_for_programme("Undergraduate (BA Social Sciences)")[0] == "Law & Public Service"
    marks = {"accounting": 80.0}
    ca = SimpleNamespace(category="Accounting & Audit", field="Finance & Commerce")
    nurse = SimpleNamespace(category="Clinical Nursing", field="Healthcare & Life Sciences")
    commerce = fields_for_programme("Undergraduate (B.Com)")
    assert _academic_match_score(marks, ca, commerce) > _academic_match_score(marks, nurse, commerce)
