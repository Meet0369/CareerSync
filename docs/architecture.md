# CareerSync System Architecture

## 1. Architecture Philosophy: Hybrid Deterministic + LLM Reasoning

Traditional career advising platforms fail in one of two ways:
1. **Rule-Only Systems:** Stiff, robotic, and incapable of personalized contextual explanations.
2. **Pure LLM Systems:** Hallucinate unverified matches, non-standard advice, and lack transparent scoring or reproducible math.

**CareerSync bridges this divide through a 4-Tier Hybrid Pipeline:**

```text
┌─────────────────────────────────────────────────────────────┐
│ 1. Structured Student Profile & Assessment Ingestion         │
│ (Academics, Proficiency-Scaled Skills, Interests, Goals)    │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 2. Deterministic Algorithmic Scoring Engine                 │
│ Skill Match (40%) + Interest (25%) + Academic (15%) +       │
│ Preference (10%) + Goal Alignment (10%)                     │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 3. LLM Reasoning & Explainability Layer (Google Gemini)     │
│ Synthesizes contextual "Why Recommended", identifies        │
│ strengths, and tailors customized career roadmaps           │
└──────────────────────────────┬──────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│ 4. Execution & Tracking Layer                               │
│ Visual Skill Gap Benchmarking, Month-by-Month Timeline,     │
│ Progress Check-offs, and Context-Aware AI Mentor            │
└─────────────────────────────────────────────────────────────┘
```

---

## 2. Database Schema Design (PostgreSQL)

The relational schema is properly normalized into 15 core entities:

1. **`users`**: Authentication credentials, hashed passwords, roles, demo flags.
2. **`student_profiles`**: Education level, stream, location, academic summary, goals, work styles.
3. **`academic_records`**: Subject-wise scores, favorite flags, strong flags.
4. **`skills`**: Standard skills taxonomy across Engineering, Design, Data, Management.
5. **`student_skills`**: User skill proficiencies (`beginner`, `intermediate`, `advanced`).
6. **`interests`**: Domain passions and industries.
7. **`student_interests`**: Level of interest per student.
8. **`assessments`**: JSON answer snapshot and completion status.
9. **`careers`**: Knowledge base containing 15+ modern careers, benchmark skills, education paths, responsibilities, and curriculum templates.
10. **`career_matches`**: Calculated match percentage, multi-factor breakdown, and AI explanations.
11. **`skill_gaps`**: Per-career gap analysis (`current_level`, `required_level`, `gap_score`, `priority`).
12. **`learning_resources`**: Curated courses, documentation, and tutorials.
13. **`roadmaps`**: User-selected career roadmap instances.
14. **`roadmap_steps`**: Monthly milestones, skills, duration, status (`not_started`, `in_progress`, `completed`).
15. **`chat_messages`**: Persistent conversational memory for the AI Career Mentor.

---

## 3. Security Considerations
- **Password Hashing:** Passwords hashed with salted PBKDF2-SHA256.
- **Stateless Tokens:** JWT tokens signed with HS256 and expiration controls.
- **SQL Injection Defense:** SQLAlchemy ORM with parameterized queries.
- **CORS Protection:** Configurable allowed origins on FastAPI.
- **Isolation:** All mutations and queries scoped strictly to the authenticated `user_id`.
