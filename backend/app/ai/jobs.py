"""Direct job and internship search links for a career, for Indian students.

Links open a live search on each portal for the career's title, so openings are always current
(no scraping, no stale listings). Official government portals are added for public-sector careers.
"""

import re
from typing import Dict, List
from urllib.parse import quote_plus

# Official recruitment portals for careers with a public-sector route
_GOVERNMENT_PORTALS: Dict[str, List[Dict[str, str]]] = {
    "Civil Services Officer (IAS/IPS)": [
        {"title": "UPSC examinations and notifications", "url": "https://upsc.gov.in/examinations/active-exams"},
    ],
    "Bank Probationary Officer": [
        {"title": "IBPS recruitment (PO / Clerk / SO)", "url": "https://www.ibps.in/"},
        {"title": "SBI careers", "url": "https://sbi.co.in/web/careers"},
    ],
    "Agricultural Officer": [
        {"title": "IBPS Specialist Officer (Agricultural Field Officer)", "url": "https://www.ibps.in/"},
    ],
    "Teacher / Lecturer": [
        {"title": "UGC-NET (college lecturer eligibility)", "url": "https://ugcnet.nta.ac.in/"},
    ],
    "Public Policy Analyst": [
        {"title": "National Career Service (government jobs)", "url": "https://www.ncs.gov.in/"},
    ],
}

# Shorter search keywords for careers whose display names are long or contain brackets
_SEARCH_TERMS = {
    "Doctor (Medical Officer)": "Medical Officer",
    "Civil Services Officer (IAS/IPS)": "Civil Services",
    "Entrepreneur / Tech Founder": "Startup Founder",
    "Teacher / Lecturer": "Lecturer",
    "AI/ML Engineer": "Machine Learning Engineer",
    "UI/UX Designer": "UI UX Designer",
    "Animation & VFX Artist": "Animation VFX Artist",
    "Content Writer & Copywriter": "Content Writer",
    "Sales & Business Development Manager": "Business Development",
    "Supply Chain & Operations Manager": "Supply Chain",
}


def _search_term(career: str) -> str:
    return _SEARCH_TERMS.get(career) or re.sub(r"\s*\(.*?\)", "", career).replace("/", " ").strip()


def _slug(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def job_links(career: str, location: str = "India") -> List[Dict[str, str]]:
    """Live job/internship searches for a career, plus official portals where relevant."""
    term = _search_term(career)
    q = quote_plus(term)
    loc = quote_plus(location)
    links = [
        {"title": f"{term} jobs on Naukri", "url": f"https://www.naukri.com/{_slug(term)}-jobs"},
        {"title": f"{term} jobs on LinkedIn", "url": f"https://www.linkedin.com/jobs/search/?keywords={q}&location={loc}"},
        {"title": f"{term} jobs on Indeed India", "url": f"https://in.indeed.com/jobs?q={q}&l={loc}"},
        {"title": f"{term} internships on Internshala", "url": f"https://internshala.com/internships/keywords-{_slug(term)}/"},
    ]
    links.extend(_GOVERNMENT_PORTALS.get(career, []))
    return links


def format_job_links(career: str) -> List[str]:
    """Markdown bullet lines for the mentor's replies."""
    return [f"• [{link['title']}]({link['url']})" for link in job_links(career)]


# Specialist boards per broad field (only sites verified to exist)
_FIELD_SITES: Dict[str, List[Dict[str, str]]] = {
    "Technology & IT": [
        {"title": "Wellfound (startup jobs)", "url": "https://wellfound.com/jobs"},
        {"title": "Instahyre (tech hiring)", "url": "https://www.instahyre.com/"},
        {"title": "Hirist (tech jobs)", "url": "https://www.hirist.tech/"},
    ],
    "Design & Creative Arts": [
        {"title": "Dribbble design jobs", "url": "https://dribbble.com/jobs"},
        {"title": "Wellfound (startup jobs)", "url": "https://wellfound.com/jobs"},
    ],
    "Law & Public Service": [
        {"title": "Lawctopus (law jobs & internships)", "url": "https://www.lawctopus.com/"},
    ],
    "Business & Management": [
        {"title": "Wellfound (startup jobs)", "url": "https://wellfound.com/jobs"},
        {"title": "TimesJobs", "url": "https://www.timesjobs.com/"},
    ],
    "Finance & Commerce": [
        {"title": "TimesJobs", "url": "https://www.timesjobs.com/"},
    ],
}


def apply_platforms(career: str, field: str = "", location: str = "") -> List[Dict]:
    """Grouped, ready-to-open job searches for a career, localised to the student's city when known."""
    term = _search_term(career)
    q = quote_plus(term)
    city = location.split(",")[0].strip()
    city_slug = _slug(city)
    where = f"{city}, India" if city else "India"
    loc = quote_plus(where)

    def naukri(slug_city: str) -> str:
        return f"https://www.naukri.com/{_slug(term)}-jobs" + (f"-in-{slug_city}" if slug_city else "")

    groups = [
        {
            "group": f"Top job portals{f' near {city}' if city else ''}",
            "description": "Upload your resume, set a job alert and apply the same day openings appear.",
            "links": [
                {"title": f"Naukri: {term} jobs{f' in {city}' if city else ''}", "url": naukri(city_slug)},
                {"title": f"LinkedIn Jobs: {term}", "url": f"https://www.linkedin.com/jobs/search/?keywords={q}&location={loc}"},
                {"title": f"Indeed: {term}", "url": f"https://in.indeed.com/jobs?q={q}&l={quote_plus(city or 'India')}"},
                {"title": f"Foundit: {term}", "url": f"https://www.foundit.in/srp/results?query={q}" + (f"&locations={quote_plus(city)}" if city else "")},
                {"title": f"Shine: {term}", "url": f"https://www.shine.com/job-search/{_slug(term)}-jobs" + (f"-in-{city_slug}" if city_slug else "")},
            ],
        },
        {
            "group": "Anywhere in India and remote",
            "description": "Widen the search if there are few openings near you.",
            "links": [
                {"title": f"Naukri: {term} jobs across India", "url": naukri("")},
                {"title": f"LinkedIn Jobs: {term} (remote)", "url": f"https://www.linkedin.com/jobs/search/?keywords={q}&location=India&f_WT=2"},
            ],
        },
        {
            "group": "Internships and fresher jobs",
            "description": "Best first step while studying or just after your degree.",
            "links": [
                {"title": f"Internshala internships: {term}", "url": f"https://internshala.com/internships/keywords-{_slug(term)}/"},
                {"title": f"Internshala fresher jobs: {term}", "url": f"https://internshala.com/jobs/keywords-{_slug(term)}/"},
                {"title": "Freshersworld", "url": "https://www.freshersworld.com/jobs"},
            ],
        },
        {
            "group": "Local jobs",
            "description": "Neighbourhood and city jobs, often with quick interviews.",
            "links": [{"title": "Apna jobs", "url": "https://apna.co/jobs"}],
        },
    ]
    specialist = _FIELD_SITES.get(field, [])
    if specialist:
        groups.append({"group": f"Specialist sites for {field}", "description": "Boards employers in your field use most.", "links": specialist})
    official = _GOVERNMENT_PORTALS.get(career, []) + [{"title": "National Career Service (Government of India)", "url": "https://www.ncs.gov.in/"}]
    groups.append({"group": "Government and official portals", "description": "Public-sector recruitment and notifications.", "links": official})
    return groups
