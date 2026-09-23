# CareerSync — AI-Powered Personalized Career Guidance Platform
**Tagline:** *Sync Your Skills With Your Future.*  
**Motto:** *Discover. Decide. Grow.*  
**Supporting Line:** *Your AI-Powered Career Navigator*

---

## 🚀 Overview   IMP

CareerSync is a modern, production-grade EdTech web platform designed to solve the critical student guidance challenge:
> **"Developing personalized career guidance solutions for students using technology."**

Instead of a generic chatbot, CareerSync implements a **multi-dimensional assessment, algorithmic scoring engine, transparent AI reasoning layer (Google Gemini), skill-gap competency benchmarking, and interactive personalized roadmap tracking**.

---

## 🌟 Key Features & Complete Journey

1. **Multi-Step Assessment:**
   - Evaluates academic records, subjects, strong & favorite courses.
   - Skill self-assessment across 36+ skills with 3 proficiency tiers (Beginner, Intermediate, Advanced).
   - Domain interests and career goals.
   - Work environment style and psychological preferences.

2. **Multi-Factor Recommendation Engine:**
   - Deterministic compatibility scoring formula:
     $$\text{Career Match} = (\text{Skill Match} \times 40\%) + (\text{Interest Match} \times 25\%) + (\text{Academic Match} \times 15\%) + (\text{Preference Match} \times 10\%) + (\text{Goal Alignment} \times 10\%)$$
   - Full explainability modal showing exact formula and weights.

3. **AI Reasoning & Explanations (Google Gemini):**
   - Synthesizes personalized rationales explaining *why* each career is recommended based on student data.
   - Identifies strong profile matches and priority areas to improve.

4. **Skill Gap Analysis:**
   - Visual comparison bars comparing student skills against verified industry role benchmarks.
   - Computes gap scores and overall career readiness percentage.
   - Highlights critical priority skills to learn first.

5. **Personalized Career Roadmap:**
   - Month-by-month learning milestones with curated resources.
   - Interactive database progress tracking (toggle between Not Started, In Progress, and Completed).

6. **Context-Aware AI Mentor:**
   - Dedicated chat assistant loaded with the student's profile, assessment scores, and career aspirations.
   - Full chat history persistence in PostgreSQL.

7. **1-Click Demo Mode:**
   - Instant login as **Atmiya Patel** (BCA undergraduate, Tech & AI focus) with pre-populated records for immediate end-to-end evaluation.

---

## 🛠️ Technology Stack

### Frontend
- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4, CSS custom tokens, glassmorphism, responsive mobile-first design
- **State & Context:** React Context API (`AuthContext`, `ThemeContext`)
- **Icons & Visualization:** Lucide React, SVG charts, CSS animated progress bars

### Backend
- **Framework:** FastAPI (Python 3.12)
- **Database:** PostgreSQL 18
- **ORM:** SQLAlchemy with connection pooling
- **Data Validation:** Pydantic v2
- **Authentication:** JWT sessions with bcrypt password hashing; Google sign-in tokens are verified server-side with Google
- **AI Integration:** Google Gemini 2.0 API with graceful fallback logic

---

## 📁 Repository Structure

```text
CareerSync/
├── frontend/                     # Next.js 16 Client Application
│   ├── src/
│   │   ├── app/                  # 18 Application Routes & Pages
│   │   │   ├── page.tsx          # Landing Page
│   │   │   ├── login/            # Login & Demo Access
│   │   │   ├── register/         # Student Registration
│   │   │   ├── dashboard/        # Central Dashboard & Readiness
│   │   │   ├── assessment/       # 5-Step Career Assessment
│   │   │   ├── results/          # Ranked Matches & Explainability
│   │   │   ├── careers/          # Career Directory & [id] Detail
│   │   │   ├── skill-gap/        # Benchmark Competency Comparison
│   │   │   ├── roadmap/          # Action Milestones & Progress
│   │   │   ├── mentor/           # Context-Aware AI Chat
│   │   │   ├── profile/          # Profile & Academic Records
│   │   │   ├── progress/         # Milestone Velocity Tracker
│   │   │   ├── settings/         # Theme & System Health
│   │   │   ├── about/            # Mission & Architecture
│   │   │   ├── how-it-works/     # Journey Walkthrough
│   │   │   └── feedback/         # User Feedback
│   │   ├── components/layout/    # Responsive Navbar & Footer
│   │   ├── contexts/             # AuthContext & ThemeContext
│   │   ├── services/             # Typed API Client Layer
│   │   └── types/                # TypeScript Interfaces
│   └── package.json
│
├── backend/                      # FastAPI Python Application
│   ├── app/
│   │   ├── main.py               # Application Entrypoint & Lifespan
│   │   ├── config.py             # App Settings & Environment
│   │   ├── models/               # 15 Normalized SQLAlchemy Models
│   │   ├── schemas/              # Pydantic Request/Response Models
│   │   ├── routes/               # Modular REST Endpoints
│   │   │   ├── auth.py           # Register, Login, Demo
│   │   │   ├── profile.py        # Profile & Academics CRUD
│   │   │   ├── assessment.py     # Assessment Ingestion
│   │   │   ├── career.py         # Recommendation Engine & Catalog
│   │   │   ├── skillgap.py       # Gap Scoring Logic
│   │   │   ├── roadmap.py        # Roadmap Generator & Step Updater
│   │   │   ├── chat.py           # Contextual AI Chatbot
│   │   │   └── dashboard.py      # Aggregated Metrics
│   │   ├── recommendation/       # Multi-factor Engine & Knowledge Base
│   │   ├── ai/                   # Gemini Service & Offline Fallback
│   │   └── database/             # Connection & Seeder
│   ├── requirements.txt
│   └── .env
│
├── docs/                         # Technical Architecture & API Docs
│   ├── architecture.md
│   └── api.md
├── docker-compose.yml            # Dockerized Multi-Container Setup
└── README.md
```

---

## ⚙️ Setup & Local Development

### 1. Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- PostgreSQL (v14+)

### 2. Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate          # On Windows
source venv/bin/activate       # On macOS/Linux

pip install -r requirements.txt
# Copy environment file and configure DB credentials:
cp .env.example .env

# Run FastAPI backend (with automatic tables creation and seeder)
uvicorn app.main:app --reload --port 8000

# Run the tests
pip install -r requirements-dev.txt
pytest
```

Key backend settings (see `backend/.env.example`):

| Variable | Notes |
|---|---|
| `JWT_SECRET` | Required outside development. The server refuses to start with the default or a value under 32 characters when `APP_ENV` is not `development`. |
| `GOOGLE_CLIENT_ID` | Must match the frontend's `NEXT_PUBLIC_GOOGLE_CLIENT_ID`. Google tokens issued for any other client are rejected. |
| `ENABLE_DEMO_LOGIN` | `true` by default. Set to `false` in production to disable the shared demo account. |
| `AI_API_KEY` | Optional Gemini key. Without it, the rule-based fallback answers. |

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:3000** in your browser.

### 4. Docker (optional)
```bash
# From the repo root; JWT_SECRET is required
echo "JWT_SECRET=$(python -c 'import secrets; print(secrets.token_urlsafe(48))')" > .env
docker compose up --build
```

---

## ⚡ 1-Click Demo Evaluation

To quickly test the complete student journey without manually typing entries:
1. Navigate to `http://localhost:3000/login`
2. Click **"Try Demo as Atmiya Patel"**
3. Inspect the populated Dashboard, Career Recommendations, Skill Gap Analysis, interactive Roadmap, and contextual AI Mentor!
