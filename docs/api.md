# CareerSync API Reference

Base URL: `http://localhost:8000`  
Interactive OpenAPI / Swagger UI: `http://localhost:8000/docs`

---

## 1. Authentication Endpoints

### Register
`POST /api/auth/register`
```json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "securepassword123",
  "education_level": "Undergraduate"
}
```

### Login
`POST /api/auth/login`
```json
{
  "email": "jane@example.com",
  "password": "securepassword123"
}
```

### 1-Click Demo Login
`POST /api/auth/demo`
- Automatically provisions or loads **Atmiya Patel** (BCA student) with pre-filled academics, skills, and goals.

---

## 2. Assessment & Profile Endpoints

### Submit Assessment
`POST /api/assessment`
- Ingests profile, academics array, skills array with proficiency levels, interests, preferences, and career goals in one transaction.

### Get Available Skills & Interests
- `GET /api/profile/available-skills`
- `GET /api/profile/available-interests`

### Student Profile CRUD
- `GET /api/profile`: Get authenticated student profile.
- `PUT /api/profile`: Update profile fields and goals.
- `GET /api/profile/academics`: List subjects and scores.
- `GET /api/profile/skills`: List evaluated skills.
- `GET /api/profile/interests`: List evaluated interests.

---

## 3. Career Recommendations & Knowledge Base

### Run Recommendation Engine
`POST /api/career/recommend`
- Triggers deterministic compatibility scoring across 15+ careers, calls Gemini for personalized explanation, stores results in `career_matches`, and returns ranked matches.

### Get Saved Recommendations
`GET /api/career/recommendations`

### Career Explorer
- `GET /api/careers`: List all careers (supports `?category=...`).
- `GET /api/careers/{career_id}`: Detailed view of a specific career.

---

## 4. Skill Gap Analysis

### Get Skill Gaps
`GET /api/skills/gaps` (or `GET /api/skills/gaps?career_id={id}`)
- Compares student skill levels against career benchmark requirements.
- Returns gap score, priority tier (`critical`, `high`, `medium`, `low`), and overall readiness score.

---

## 5. Personalized Roadmap

### Generate Roadmap
`POST /api/roadmap/generate`
```json
{
  "career_id": "uuid-here"
}
```
- Synthesizes month-by-month curriculum using Gemini AI or career knowledge template.

### Get Roadmaps
`GET /api/roadmap`

### Update Step Progress
`PUT /api/roadmap/{step_id}/progress`
```json
{
  "status": "completed"
}
```
- Statuses: `not_started`, `in_progress`, `completed`.

---

## 6. AI Career Mentor

### Chat
`POST /api/ai/chat`
```json
{
  "message": "What should I focus on this week?"
}
```
- Passes message + student profile context + recent chat history to Gemini model.

### Chat History
`GET /api/ai/history?limit=50`

---

## 7. Dashboard Metrics

### Aggregated Dashboard
`GET /api/dashboard`
- Returns unified payload: user info, career readiness index, top matches, skill gaps preview, active roadmap, and assessment status.
