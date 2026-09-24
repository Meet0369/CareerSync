"""Render a resume (the JSON the student edited) as a Word document or a PDF.

Both use a single-column, text-first layout so applicant-tracking systems on job portals read them
reliably. Empty sections are skipped.
"""

import io
from typing import Dict, List
from xml.sax.saxutils import escape

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt, RGBColor
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, Paragraph, SimpleDocTemplate, Spacer

ACCENT = (0x4F, 0x46, 0xE5)  # indigo, matches the site


def _contact_line(r: Dict) -> str:
    parts = [r.get(k, "").strip() for k in ("email", "phone", "location", "linkedin", "portfolio")]
    return "  |  ".join(p for p in parts if p)


def _skills_line(skills: List[Dict]) -> str:
    return ", ".join(f"{s['name']} ({s['level']})" if s.get("level") else s["name"] for s in skills if s.get("name"))


def _nonempty(items: List[Dict], key: str) -> List[Dict]:
    return [i for i in items or [] if (i.get(key) or "").strip()]


# ─────────────────────────── Word ───────────────────────────
def to_docx(r: Dict) -> bytes:
    doc = Document()
    for section in doc.sections:
        section.top_margin = section.bottom_margin = Pt(42)
        section.left_margin = section.right_margin = Pt(50)
    base = doc.styles["Normal"]
    base.font.name = "Calibri"
    base.font.size = Pt(10.5)

    def heading(text: str):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(10)
        p.paragraph_format.space_after = Pt(2)
        run = p.add_run(text.upper())
        run.bold = True
        run.font.size = Pt(11)
        run.font.color.rgb = RGBColor(*ACCENT)

    def line(text: str, bold_prefix: str = "", italic: bool = False, bullet: bool = False):
        p = doc.add_paragraph(style="List Bullet" if bullet else None)
        p.paragraph_format.space_after = Pt(1)
        if bold_prefix:
            b = p.add_run(bold_prefix)
            b.bold = True
        run = p.add_run(text)
        run.italic = italic

    name = doc.add_paragraph()
    name.alignment = WD_ALIGN_PARAGRAPH.CENTER
    n = name.add_run(r.get("full_name", ""))
    n.bold = True
    n.font.size = Pt(20)
    if r.get("headline"):
        h = doc.add_paragraph()
        h.alignment = WD_ALIGN_PARAGRAPH.CENTER
        hr = h.add_run(r["headline"])
        hr.font.size = Pt(11.5)
        hr.font.color.rgb = RGBColor(*ACCENT)
    contact = _contact_line(r)
    if contact:
        c = doc.add_paragraph()
        c.alignment = WD_ALIGN_PARAGRAPH.CENTER
        c.add_run(contact).font.size = Pt(9.5)

    if r.get("summary"):
        heading("Profile")
        line(r["summary"])
    education = _nonempty(r.get("education"), "degree")
    if education:
        heading("Education")
        for e in education:
            meta = " | ".join(x for x in (e.get("institution"), e.get("year"), e.get("score")) if x)
            line(meta and f" - {meta}" or "", bold_prefix=e["degree"])
            if e.get("details"):
                line(e["details"], italic=True)
    skills = [s for s in r.get("skills") or [] if s.get("name")]
    if skills:
        heading("Skills")
        line(_skills_line(skills))
    projects = _nonempty(r.get("projects"), "title")
    if projects:
        heading("Projects")
        for p in projects:
            line(f": {p.get('description', '')}" if p.get("description") else "", bold_prefix=p["title"], bullet=True)
    training = _nonempty(r.get("training"), "title")
    if training:
        heading("Training and Courses")
        for t in training:
            extra = " - ".join(x for x in (t.get("provider"), t.get("details")) if x)
            line(f" ({extra})" if extra else "", bold_prefix=t["title"], bullet=True)
    achievements = [a for a in r.get("achievements") or [] if a.strip()]
    if achievements:
        heading("Achievements")
        for a in achievements:
            line(a, bullet=True)
    languages = [lang for lang in r.get("languages") or [] if lang.strip()]
    if languages:
        heading("Languages")
        line(", ".join(languages))

    buffer = io.BytesIO()
    doc.save(buffer)
    return buffer.getvalue()


# ─────────────────────────── PDF ───────────────────────────
def to_pdf(r: Dict) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer, pagesize=A4, leftMargin=18 * mm, rightMargin=18 * mm, topMargin=15 * mm, bottomMargin=15 * mm,
        title=f"{r.get('full_name', 'Resume')} - Resume", author=r.get("full_name", ""),
    )
    accent = colors.Color(ACCENT[0] / 255, ACCENT[1] / 255, ACCENT[2] / 255)
    s_name = ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=20, leading=24, alignment=TA_CENTER)
    s_head = ParagraphStyle("headline", fontName="Helvetica", fontSize=11.5, leading=15, alignment=TA_CENTER, textColor=accent)
    s_contact = ParagraphStyle("contact", fontName="Helvetica", fontSize=9, leading=12, alignment=TA_CENTER, textColor=colors.HexColor("#475569"))
    s_section = ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=10.5, leading=14, textColor=accent, spaceBefore=9, spaceAfter=2)
    s_body = ParagraphStyle("body", fontName="Helvetica", fontSize=9.8, leading=13.2)
    s_italic = ParagraphStyle("italic", parent=s_body, fontName="Helvetica-Oblique", textColor=colors.HexColor("#334155"))
    s_bullet = ParagraphStyle("bullet", parent=s_body, leftIndent=10, bulletIndent=0)

    e = lambda text: escape(text or "")  # noqa: E731 - reportlab paragraphs are mini-HTML
    story = [Paragraph(e(r.get("full_name")), s_name)]
    if r.get("headline"):
        story.append(Paragraph(e(r["headline"]), s_head))
    contact = _contact_line(r)
    if contact:
        story.append(Paragraph(e(contact), s_contact))
    story.append(Spacer(1, 4))

    def section(title: str):
        story.append(Paragraph(title.upper(), s_section))
        story.append(HRFlowable(width="100%", thickness=0.6, color=accent, spaceAfter=3))

    if r.get("summary"):
        section("Profile")
        story.append(Paragraph(e(r["summary"]), s_body))
    education = _nonempty(r.get("education"), "degree")
    if education:
        section("Education")
        for ed in education:
            meta = " | ".join(e(x) for x in (ed.get("institution"), ed.get("year"), ed.get("score")) if x)
            story.append(Paragraph(f"<b>{e(ed['degree'])}</b>" + (f" - {meta}" if meta else ""), s_body))
            if ed.get("details"):
                story.append(Paragraph(e(ed["details"]), s_italic))
    skills = [s for s in r.get("skills") or [] if s.get("name")]
    if skills:
        section("Skills")
        story.append(Paragraph(e(_skills_line(skills)), s_body))
    projects = _nonempty(r.get("projects"), "title")
    if projects:
        section("Projects")
        for p in projects:
            desc = f": {e(p['description'])}" if p.get("description") else ""
            story.append(Paragraph(f"<b>{e(p['title'])}</b>{desc}", s_bullet, bulletText="•"))
    training = _nonempty(r.get("training"), "title")
    if training:
        section("Training and Courses")
        for t in training:
            extra = " - ".join(e(x) for x in (t.get("provider"), t.get("details")) if x)
            story.append(Paragraph(f"<b>{e(t['title'])}</b>" + (f" ({extra})" if extra else ""), s_bullet, bulletText="•"))
    achievements = [a for a in r.get("achievements") or [] if a.strip()]
    if achievements:
        section("Achievements")
        for a in achievements:
            story.append(Paragraph(e(a), s_bullet, bulletText="•"))
    languages = [lang for lang in r.get("languages") or [] if lang.strip()]
    if languages:
        section("Languages")
        story.append(Paragraph(e(", ".join(languages)), s_body))

    doc.build(story)
    return buffer.getvalue()
