"""Mentor answers built from the student's real data (roadmap, skill gaps, career outlook, curated courses).

Used before the generic rule-based replies so the mentor stays useful without an LLM key.
Each function returns None when the question isn't one it can answer from data.
"""

import re
from datetime import date
from typing import Dict, List, Optional

_OUTLOOK_WORDS = ["future", "outlook", "scope", "demand", "10 years", "long term", "long-term", "replace", "automation", "ai take", "will ai", "safe career", "next decade"]
_COURSE_WORDS = ["course", "resource", "where to learn", "where can i learn", "tutorial", "book", "certification", "certificate", "study material"]
_NEXT_WORDS = ["next step", "work on next", "do next", "focus on now", "study next", "learn next", "what next", "what's next", "whats next", "what should i do now", "where am i", "my progress", "stuck", "my roadmap", "continue"]
_GAP_WORDS = ["skill gap", "gaps", "missing skill", "what am i missing", "weak", "improve first", "prioritize", "learn first"]


def _mentions(msg: str, words: List[str]) -> bool:
    return any(w in msg for w in words)


def _career_in_message(msg: str, catalog: Dict[str, Dict]) -> Optional[str]:
    """Longest career name mentioned in the message, e.g. 'data scientist' or 'doctor' for 'Doctor (Medical Officer)'."""

    def short_forms(name: str) -> List[str]:
        base = re.sub(r"\s*\(.*?\)", "", name.lower()).strip()  # drop "(Medical Officer)", "(IAS/IPS)"
        return [name.lower(), base, base.split(" /")[0].strip()]

    hits = [name for name in catalog if any(form and form in msg for form in short_forms(name))]
    return max(hits, key=len) if hits else None


def horizon_years(idx: int, today: Optional[date] = None) -> str:
    """Calendar years for outlook horizon 0 (next 1–3 years), 1 (3–8 years) or 2 (beyond 8 years)."""
    year = (today or date.today()).year
    return [f"{year}–{year + 3}", f"{year + 3}–{year + 8}", f"{year + 8} onwards"][min(idx, 2)]


def _format_resource(r: Dict) -> str:
    cost = f", {r['cost']}" if r.get("cost") else ""
    provider = f" ({r['provider']}{cost})" if r.get("provider") else ""
    return f"• [{r.get('title', 'Resource')}]({r.get('url', '')}){provider}"


def _repeat_count(message: str, history: Optional[List[Dict]]) -> int:
    """How many times this exact question was already asked, so repeats get a fresh angle."""
    norm = re.sub(r"[^a-z0-9 ]", "", message.lower()).strip()
    return sum(
        1 for m in history or []
        if m.get("role") == "user" and re.sub(r"[^a-z0-9 ]", "", m.get("message", "").lower()).strip() == norm
    )


def answer_from_data(message: str, ctx: Dict, history: Optional[List[Dict]] = None) -> Optional[str]:
    msg = message.lower()
    repeat = _repeat_count(message, history)
    catalog: Dict[str, Dict] = ctx.get("career_catalog") or {}
    first = (ctx.get("name") or "there").split()[0]
    career = _career_in_message(msg, catalog) or ctx.get("target_career") or ""
    info = catalog.get(career, {})

    # Future of a career
    if _mentions(msg, _OUTLOOK_WORDS) and info.get("outlook"):
        o = info["outlook"]
        lines = [f"### The future of {career}", o.get("summary", ""), ""]
        for idx, h in enumerate(o.get("horizons", [])):
            lines.append(f"**{h['period']} ({horizon_years(idx)}):** {h['outlook']}")
            lines.append("")
        if o.get("ai_impact"):
            lines += ["### How AI changes it", o["ai_impact"], ""]
        if o.get("future_proof_skills"):
            lines.append("### Skills that keep you valuable")
            lines += [f"• {s}" for s in o["future_proof_skills"]]
            lines.append("")
        stages = info.get("progression") or []
        if stages:
            lines.append("### Where the career leads")
            lines += [f"• {p['stage']}: **{p['title']}**" for p in stages]
            lines.append("")
        if info.get("salary"):
            lines += [f"**Typical pay in India:** {info['salary']} a year.", ""]
        from app.ai.jobs import format_job_links  # local import keeps this module dependency-light
        lines.append("### Openings today")
        lines += format_job_links(career)
        lines.append("")
        lines.append("These are informed estimates, not guarantees. The best protection is to keep learning and keep building real projects.")
        return "\n".join(lines)

    # Where to learn
    if _mentions(msg, _COURSE_WORDS):
        roadmap = ctx.get("active_roadmap") or {}
        current = roadmap.get("current_step") if roadmap.get("career") == career or not _career_in_message(msg, catalog) else None
        if current and current.get("resources"):
            lines = [f"For where you are right now, step {current['number']} of your {roadmap['career']} roadmap (**{current['title']}**), these are the best places to learn:", ""]
            lines += [_format_resource(r) for r in current["resources"]]
            lines += ["", "Start with the first one and finish it before opening the next. Depth beats collecting courses."]
            return "\n".join(lines)
        steps = info.get("roadmap") or []
        every = [(s["title"], r) for s in steps for r in (s.get("resources") or [])]
        # Asked again: move on to the next set of resources instead of repeating the same six
        start = (repeat * 6) % len(every) if every else 0
        resources = (every[start:] + every[:start])[:6]
        if resources:
            lines = [f"### Learning resources for {career}", "Hand-picked, in the order you'd use them:", ""]
            lines += [f"{_format_resource(r)} (for *{step}*)" for step, r in resources]
            lines += ["", "Free options are listed first where possible. Generate your roadmap to get these arranged around your own skill gaps."]
            return "\n".join(lines)

    # What to do next on the roadmap
    if _mentions(msg, _NEXT_WORDS):
        roadmap = ctx.get("active_roadmap")
        if not roadmap:
            return (
                f"You don't have a roadmap yet, {first}. Open **My Matches**, pick the career you're most excited about, "
                "and choose **Generate Career Roadmap**. I'll then be able to tell you exactly what to work on each week."
            )
        current = roadmap.get("current_step")
        if not current:
            return (
                f"You've completed every step of your {roadmap['career']} roadmap. That's a real achievement, {first}. "
                "Next: polish your milestone projects into a portfolio, write them up on your resume, and start applying. "
                "Ask me for interview preparation whenever you're ready."
            )
        lines = [
            f"You've completed **{roadmap['completed']} of {roadmap['total']}** steps of your {roadmap['career']} roadmap.",
            "",
            f"### Your focus now: step {current['number']}, {current['title']}",
            current.get("description", ""),
        ]
        plan = current.get("weekly_plan") or []
        if repeat and plan:
            # Asked again: look further ahead and point at the proof project and courses
            lines += ["", "**Coming up after that:**"] + [f"• {w}" for w in plan[2:] or plan]
            if current.get("milestone_project"):
                lines += ["", f"**Milestone to finish this step:** {current['milestone_project']}"]
            if current.get("resources"):
                lines += ["", "**Best places to learn it:**"] + [_format_resource(r) for r in current["resources"]]
            return "\n".join(lines)
        if plan:
            lines += ["", "**This week:**"] + [f"• {w}" for w in plan[:2]]
        if current.get("checkpoint"):
            lines += ["", f"**You're ready to move on when:** {current['checkpoint']}"]
        if current.get("coach_tip"):
            lines += ["", f"*{current['coach_tip']}*"]
        return "\n".join(lines)

    # Skill gaps
    if _mentions(msg, _GAP_WORDS) and ctx.get("skill_gaps"):
        gaps = [g for g in ctx["skill_gaps"] if g["gap_score"] > 0][:5]
        if not gaps:
            return f"You already meet the expected level for every core {ctx.get('target_career')} skill. Focus on projects and interview practice now."
        lines = [f"### Your biggest gaps for {ctx.get('target_career')}", "Ordered by how far you are from what employers expect:", ""]
        for g in gaps:
            lines.append(f"• **{g['skill_name']}**: {g['current_level']}% now, {g['required_level']}% expected ({g['priority']} priority)")
        lines += [
            "",
            f"Work on **{gaps[0]['skill_name']}** first. Closing your largest gap moves your match score the most. "
            "Your roadmap has the right courses for each of these.",
        ]
        return "\n".join(lines)

    return None
