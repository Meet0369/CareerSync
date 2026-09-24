"""Built-in career mentor used when no LLM key is configured (and as the safety net when an LLM call fails).

Every answer is assembled from real data: the student's profile, matches, skill gaps and roadmap, and
the career catalog (outlook, salary, stages, entry routes, skills, projects). It covers every field, not
just technology, and uses the conversation history so that asking the same thing again gets a different
angle rather than an identical reply.
"""

import re
from typing import Dict, List, Optional

from app.ai.grounded import _career_in_message, answer_from_data
from app.ai.jobs import format_job_links

_JOB_WORDS = ["job", "internship", "opening", "vacanc", "hiring", "apply", "placement", "recruit", "work opportunit", "where to work", "companies"]
_SALARY_WORDS = ["salary", "salaries", "pay", "package", "ctc", "earn", "income", "lpa", "stipend"]
_INTERVIEW_WORDS = ["interview", "viva", "hr round", "group discussion", " gd"]
_RESUME_WORDS = ["resume", "cv", "cover letter", "linkedin profile", "portfolio review"]
_EDU_WORDS = ["exam", "entrance", "eligib", "degree", "qualification", "which course after", "higher stud", "masters", "master's", "certif", "licen", "registration"]
_PROJECT_WORDS = ["project", "portfolio", "practice", "hands-on", "experience", "build something"]
_COMPARE_WORDS = [" vs ", " versus ", "difference between", "compare", "better than", "or should i"]
_SUGGEST_WORDS = ["which career", "what career", "suit me", "suits me", "best career", "career options", "my matches", "recommend", "right career", "confused about career"]
_SKILL_WORDS = ["what skills", "skills needed", "skills required", "skills do i need", "which skills", "learn to become"]
_ROLE_WORDS = ["what does", "day in the life", "responsibilit", "what is a ", "what do they do", "role of"]
_PLAN_WORDS = ["30 day", "30-day", "plan", "schedule", "timetable", "this month", "week plan"]
_FEEL_WORDS = ["stress", "anxious", "confused", "lost", "demotivat", "scared", "worried", "fail", "not good enough"]
_GREETINGS = ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "namaste", "who are you"]


def _has(msg: str, words: List[str]) -> bool:
    return any(w in msg for w in words)


def _norm(text: str) -> str:
    return re.sub(r"[^a-z0-9 ]", "", text.lower()).strip()


def _times_asked(message: str, history: List[Dict]) -> int:
    """How many times the student already asked (nearly) this question in the recent conversation."""
    target = _norm(message)
    return sum(1 for m in history if m.get("role") == "user" and _norm(m.get("message", "")) == target)


def _pick(options: List[str], turn: int) -> str:
    return options[turn % len(options)]


def _skill_names(info: Dict) -> List[str]:
    return [s["skill"] if isinstance(s, dict) else str(s) for s in (info.get("required_skills") or [])]


class MentorEngine:
    def __init__(self, message: str, ctx: Dict, history: List[Dict]):
        self.message = message
        self.msg = " " + message.lower().strip() + " "
        self.ctx = ctx
        self.history = history
        self.catalog: Dict[str, Dict] = ctx.get("career_catalog") or {}
        self.first = (ctx.get("name") or "there").split()[0]
        self.turn = _times_asked(message, history)
        mentioned = _career_in_message(self.msg, self.catalog)
        self.career = mentioned or ctx.get("target_career") or ""
        self.info = self.catalog.get(self.career, {})
        self.mentioned_careers = self._all_mentioned()

    # ── helpers ──
    def _all_mentioned(self) -> List[str]:
        found = []
        for name in self.catalog:
            base = re.sub(r"\s*\(.*?\)", "", name.lower()).split(" /")[0].strip()
            if base and base in self.msg:
                found.append(name)
        # Drop names contained in a longer match ("Data Analyst" inside "Business Data Analyst")
        return [n for n in found if not any(n != o and n.lower() in o.lower() for o in found)]

    def _no_career(self) -> str:
        return (
            f"I can give you a precise answer once I know which career you mean, {self.first}. "
            "Either name it (for example *\"jobs for a chartered accountant\"*), or take the **Career Assessment** "
            "so I can work from your own top matches."
        )

    def _stage_titles(self, n: int = 3) -> List[str]:
        return [f"{p['title']} ({p['stage']})" for p in (self.info.get("progression") or [])[:n]]

    # ── intents ──
    def greeting(self) -> str:
        matches = self.ctx.get("career_matches") or []
        opener = _pick([f"Hi {self.first}!", f"Hello {self.first}, good to see you.", f"Hey {self.first}, welcome back."], len(self.history))
        if matches:
            top = ", ".join(f"**{m['name']}** ({m['match_percentage']}%)" for m in matches[:3])
            body = f"Your strongest matches right now are {top}."
        else:
            body = "Once you finish the Career Assessment I'll know your matches, gaps and roadmap."
        return (
            f"{opener} {body}\n\nYou can ask me anything about your career, for example:\n"
            "• *What jobs can I apply for, and where?*\n"
            "• *What will this career look like in 8–10 years?*\n"
            "• *What should I study or practise this week?*\n"
            "• *How do I prepare for interviews or entrance exams?*"
        )

    def jobs(self) -> str:
        if not self.info:
            return self._no_career()
        stages = self._stage_titles(2)
        lines = [f"### Jobs and internships for {self.career}"]
        if self.info.get("salary"):
            lines.append(f"Typical pay in India: **{self.info['salary']}** a year, rising with experience.")
        if stages:
            lines += ["", "**Roles to search for:** " + "; ".join(stages)]
        lines += ["", "**Live openings (these open a current search):**", *format_job_links(self.career)]
        tips = [
            [
                "Apply within the first 48 hours of a posting; early applicants are read first.",
                "Tailor your resume's top three lines to each posting's key requirements.",
                "Ask seniors and alumni on LinkedIn for referrals; referred applications get far more replies.",
            ],
            [
                "Set job alerts on two portals so new openings reach you the same day.",
                "Internships count: many freshers are hired by the company where they interned.",
                "Keep one short portfolio or project document you can attach to every application.",
            ],
        ]
        lines += ["", "**How to stand out:**", *[f"• {t}" for t in _pick(tips, self.turn)]]
        related = self.info.get("related") or []
        if related:
            lines += ["", f"Also worth searching: {', '.join(related[:3])}."]
        return "\n".join(lines)

    def salary(self) -> str:
        if not self.info:
            return self._no_career()
        lines = [f"### Pay for {self.career} in India"]
        if self.info.get("salary"):
            lines.append(f"Range from fresher to experienced: **{self.info['salary']}** a year.")
        stages = self.info.get("progression") or []
        if stages:
            lines += ["", "**How pay grows with the role:**"]
            lines += [f"• {p['stage']}: {p['title']}. {p['focus']}" for p in stages]
        lines += [
            "",
            "Pay varies a lot by city, employer type (government, private, startup, MNC) and specialisation. "
            "Compare real offers on the live job links: ask me *\"jobs for " + self.career.lower() + "\"*.",
        ]
        return "\n".join(lines)

    def interview(self) -> str:
        if not self.info:
            return self._no_career()
        skills = _skill_names(self.info)
        resp = self.info.get("responsibilities") or []
        start = (self.turn * 3) % max(len(skills), 1)
        chosen = (skills[start:] + skills[:start])[:3]
        questions = [f"How have you used **{s}** in a project, internship or coursework? Give one concrete example." for s in chosen]
        if resp:
            questions.append(f"A typical task in this role is: *{resp[self.turn % len(resp)]}*. How would you approach it?")
        questions.append(_pick([
            f"Why {self.career}, and why this organisation?",
            "Tell us about a time you made a mistake and what you changed afterwards.",
            "Where do you see yourself in five years?",
        ], self.turn))
        return "\n".join([
            f"### Interview preparation for {self.career}",
            "Practise answering these out loud (60–90 seconds each):",
            "",
            *[f"{i}. {q}" for i, q in enumerate(questions, 1)],
            "",
            "**Method:** answer with Situation, Task, Action, Result, and end with what you learned.",
            _pick([
                "Record yourself once; you will spot filler words and rambling immediately.",
                "Do a mock interview with a friend playing the interviewer, then swap roles.",
                "Research the organisation's recent news so your answers sound specific, not generic.",
            ], self.turn),
        ])

    def resume(self) -> str:
        if not self.info:
            return self._no_career()
        skills = _skill_names(self.info)[:6]
        projects = self.info.get("projects") or []
        lines = [
            f"### Resume for {self.career} roles",
            "Keep it to one page, single column, so applicant-tracking systems can read it.",
            "",
            "**Sections in order:** contact details and LinkedIn → a two-line summary naming the role you want → "
            "education (with marks if strong) → projects, internships or practical work → skills → certifications and achievements.",
        ]
        if skills:
            lines += ["", "**Skills employers scan for:** " + ", ".join(skills)]
        if projects:
            p = projects[self.turn % len(projects)]
            lines += ["", f"**A project worth listing:** *{p['title']}*: {p['description']}"]
        lines += [
            "",
            "**Write each point as action + result:** *\"Prepared GST returns for 12 clients during articleship, cutting filing errors to zero\"* beats *\"Worked on GST\"*.",
        ]
        if "cover letter" in self.msg:
            lines += [
                "",
                "**Cover letter (three short paragraphs):** why this role and organisation → one proof you can do the job → a polite close asking for a conversation.",
            ]
        return "\n".join(lines)

    def education(self) -> str:
        if not self.info:
            return self._no_career()
        edu = self.info.get("education") or []
        lines = [f"### How to qualify for {self.career}"]
        if edu:
            lines += ["**Recognised routes:**", *[f"• {e}" for e in edu]]
        lines += [
            "",
            "Always confirm current eligibility, dates and syllabus on the official exam or council website, since they change.",
            f"Want the step-by-step study plan with courses? Ask *\"what should I work on next\"* after generating your {self.career} roadmap.",
        ]
        return "\n".join(lines)

    def projects(self) -> str:
        if not self.info:
            return self._no_career()
        projects = self.info.get("projects") or []
        roadmap = self.info.get("roadmap") or []
        milestones = [s.get("milestone_project") for s in roadmap if s.get("milestone_project")]
        pool = [f"**{p['title']}** ({p.get('difficulty', 'practice')}): {p['description']}" for p in projects] + milestones
        if not pool:
            return self._no_career()
        start = (self.turn * 2) % len(pool)
        picks = (pool[start:] + pool[:start])[:3]
        return "\n".join([
            f"### Practical work that proves you're ready for {self.career}",
            *[f"• {p}" for p in picks],
            "",
            "Document each one (what you did, what you found, what you would improve). That write-up is what you show in interviews.",
        ])

    def compare(self) -> Optional[str]:
        names = self.mentioned_careers[:2]
        if len(names) < 2:
            # "Compare my top two matches": use the student's own ranking
            ranked = [m["name"] for m in self.ctx.get("career_matches") or [] if m["name"] in self.catalog]
            if len(ranked) >= 2 and any(w in self.msg for w in ["top", "my match", "my career"]):
                names = ranked[:2]
        if len(names) < 2:
            return None
        a, b = (self.catalog[n] for n in names)
        def row(label: str, key_a: str, key_b: str) -> str:
            return f"| {label} | {key_a or '–'} | {key_b or '–'} |"
        ta = (a.get("outlook") or {}).get("demand_trend", "")
        tb = (b.get("outlook") or {}).get("demand_trend", "")
        ea = (a.get("outlook") or {}).get("automation_exposure", "")
        eb = (b.get("outlook") or {}).get("automation_exposure", "")
        return "\n".join([
            f"### {names[0]} vs {names[1]}",
            f"| | {names[0]} | {names[1]} |",
            "|---|---|---|",
            row("Field", a.get("field", ""), b.get("field", "")),
            row("Typical pay", a.get("salary", ""), b.get("salary", "")),
            row("Demand trend", ta, tb),
            row("AI automation exposure", ea, eb),
            row("Key skills", ", ".join(_skill_names(a)[:3]), ", ".join(_skill_names(b)[:3])),
            "",
            "Pick the one whose day-to-day work you would enjoy for years; pay differences shrink with experience, interest does not. "
            "Your match scores on **My Matches** show how your current profile fits each.",
        ])

    def suggest(self) -> str:
        matches = self.ctx.get("career_matches") or []
        if not matches:
            return (
                f"The honest answer depends on your skills, interests and marks, {self.first}. Take the **Career Assessment** "
                "(under 10 minutes) and I'll rank all careers for you with the reasons."
            )
        lines = [f"### Careers that fit you best, {self.first}"]
        for m in matches[:4]:
            info = self.catalog.get(m["name"], {})
            trend = (info.get("outlook") or {}).get("demand_trend", "")
            lines.append(f"• **{m['name']}**: {m['match_percentage']}% match" + (f", demand {trend}" if trend else "") + (f", {info['salary']}" if info.get("salary") else ""))
        lines += ["", "Open any of them on **My Matches** to see why it fits and what to improve, or ask me to compare two of them."]
        return "\n".join(lines)

    def skills(self) -> str:
        if not self.info:
            return self._no_career()
        req = self.info.get("required_skills") or []
        have = {s.lower() for s in self.ctx.get("skills") or []}
        lines = [f"### Skills employers expect from a {self.career}"]
        for s in sorted(req, key=lambda r: -r.get("level", 0) if isinstance(r, dict) else 0):
            name = s["skill"] if isinstance(s, dict) else s
            level = f" (expected level {s['level']}%)" if isinstance(s, dict) and s.get("level") else ""
            mark = " ✓ you have this" if name.lower() in have else ""
            lines.append(f"• **{name}**{level}{mark}")
        lines += ["", "Ask *\"what are my biggest skill gaps\"* to see exactly where you stand."]
        return "\n".join(lines)

    def role(self) -> str:
        if not self.info:
            return self._no_career()
        resp = self.info.get("responsibilities") or []
        return "\n".join([
            f"### What a {self.career} actually does",
            self.info.get("description", ""),
            "",
            "**A typical week includes:**",
            *[f"• {r}" for r in resp],
            "",
            f"Work style: {self.info.get('category', '')}, {self.info.get('field', '')}.",
        ])

    def plan(self) -> str:
        roadmap = self.ctx.get("active_roadmap")
        if roadmap and roadmap.get("current_step"):
            step = roadmap["current_step"]
            weeks = step.get("weekly_plan") or []
            return "\n".join([
                f"### Your next 4 weeks ({roadmap['career']})",
                f"You're on step {step['number']}: **{step['title']}**.",
                "",
                *[f"• {w}" for w in weeks[:4]],
                "",
                f"**Finish with:** {step.get('milestone_project', 'a small project that proves the skill')}",
                "Block 60–90 minutes a day at the same time; consistency beats long weekend sessions.",
            ])
        if not self.info:
            return self._no_career()
        steps = (self.info.get("roadmap") or [])[:2]
        return "\n".join([
            f"### A 30-day start towards {self.career}",
            *[f"• **{s['title']}** ({s.get('duration', '')}): {s.get('description', '')}" for s in steps],
            "",
            "Generate your roadmap from **My Matches** to get this broken into weekly tasks with courses.",
        ])

    def feelings(self) -> str:
        return _pick([
            f"That's a very normal feeling, {self.first}, and it usually means you care about getting this right. "
            "Let's make it smaller: pick one thing you can finish this week (a chapter, a course module, one application). "
            "Progress you can see is the best cure for feeling stuck. What's the one thing worrying you most?",
            f"You don't have to have everything figured out now, {self.first}. Most people change direction at least once. "
            "Your matches and roadmap are a starting point, not a life sentence. Tell me what's on your mind and we'll work through it.",
        ], self.turn)

    def default(self) -> str:
        if not self.info:
            return (
                f"I'm not sure I understood that, {self.first}. I can help with careers, jobs and internships, pay, entrance exams, "
                "interviews, resumes, skills and study plans for any field. Could you rephrase, or name the career you're asking about?"
            )
        outlook = self.info.get("outlook") or {}
        return "\n".join([
            f"Here's a quick picture of **{self.career}**, {self.first}:",
            "",
            f"• **What it is:** {self.info.get('description', '')}",
            f"• **Pay:** {self.info.get('salary', 'varies')}",
            f"• **Outlook:** {outlook.get('demand_trend', 'n/a')}; {outlook.get('summary', '')}",
            "",
            "Ask me about jobs and where to apply, the future of this career, interviews, exams or what to study next.",
        ])

    def answer(self) -> str:
        m = self.msg
        stripped = self.message.lower().strip(" !.?")
        if stripped in _GREETINGS or any(stripped.startswith(g + " ") for g in _GREETINGS):
            return self.greeting()
        if _has(m, _COMPARE_WORDS):
            compared = self.compare()
            if compared:
                return compared
        if _has(m, _FEEL_WORDS):
            return self.feelings()
        if _has(m, _JOB_WORDS):
            return self.jobs()
        if _has(m, _SALARY_WORDS):
            return self.salary()
        if _has(m, _INTERVIEW_WORDS):
            return self.interview()
        if _has(m, _RESUME_WORDS):
            return self.resume()
        if _has(m, _SUGGEST_WORDS):
            return self.suggest()
        if _has(m, _EDU_WORDS):
            return self.education()
        if _has(m, _PROJECT_WORDS):
            return self.projects()
        if _has(m, _SKILL_WORDS):
            return self.skills()
        if _has(m, _ROLE_WORDS):
            return self.role()
        if _has(m, _PLAN_WORDS):
            return self.plan()
        return self.default()


def mentor_reply(message: str, ctx: Dict, history: List[Dict]) -> str:
    """Grounded answers (future, courses, next step, gaps) first, then the broader mentor."""
    grounded = answer_from_data(message, ctx, history)
    if grounded:
        return grounded
    return MentorEngine(message, ctx, history).answer()
