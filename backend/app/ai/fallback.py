"""Fallback AI Service — Rule-based responses when no LLM API key is configured."""

from typing import Dict, List
from app.ai.service import AIServiceBase


class FallbackAIService(AIServiceBase):
    """Provides deterministic, template-based responses without an external LLM."""

    async def generate_explanation(self, career_name: str, match_data: Dict, student_data: Dict) -> str:
        pct = match_data.get("match_percentage", 0)
        strong = match_data.get("strong_matches", [])
        gaps = match_data.get("areas_to_improve", [])
        breakdown = match_data.get("score_breakdown", {})

        explanation = f"Based on our analysis, {career_name} shows a {pct}% indicative compatibility with your profile.\n\n"

        if strong:
            explanation += f"**Your Strengths:** Your existing skills in {', '.join(strong[:4])} align well with the core requirements of this career. "
            explanation += "This gives you a solid foundation to build upon.\n\n"

        if breakdown:
            explanation += "**Score Breakdown:**\n"
            for factor, score in breakdown.items():
                explanation += f"• {factor.title()}: {score}%\n"
            explanation += "\n"

        if gaps:
            explanation += f"**Areas for Growth:** To strengthen your candidacy, consider developing skills in {', '.join(gaps[:3])}. "
            explanation += "These are common requirements for this career path and can be learned through structured coursework and practice projects.\n\n"

        explanation += "Remember, this is an indicative compatibility score based on your current profile. With dedicated effort, you can improve your alignment with any career path."

        return explanation

    async def generate_roadmap(self, career_name: str, skill_gaps: List[Dict], student_data: Dict) -> List[Dict]:
        """Generate a simple roadmap based on skill gaps — no LLM needed."""
        steps = []
        step_num = 1

        # Sort gaps by priority
        priority_order = {"critical": 0, "high": 1, "medium": 2, "low": 3}
        sorted_gaps = sorted(skill_gaps, key=lambda g: priority_order.get(g.get("priority", "low"), 3))

        for gap in sorted_gaps[:6]:
            skill = gap["skill_name"]
            gap_score = gap["gap_score"]

            if gap_score >= 40:
                duration = "6-8 weeks"
            elif gap_score >= 25:
                duration = "4-6 weeks"
            else:
                duration = "2-3 weeks"

            steps.append({
                "title": f"Learn {skill}",
                "description": f"Build your {skill} skills from your current level to meet career requirements. Focus on practical exercises and real-world applications.",
                "skill": skill,
                "estimated_duration": duration,
                "resources": [
                    {"title": f"{skill} Course", "url": "https://www.coursera.org", "type": "course"},
                    {"title": f"Practice {skill}", "url": "https://www.freecodecamp.org", "type": "practice"},
                ],
            })
            step_num += 1

        # Add portfolio and interview prep
        steps.append({
            "title": "Build Portfolio Projects",
            "description": f"Create 2-3 projects that demonstrate your skills relevant to {career_name}. Focus on solving real problems.",
            "skill": "Problem Solving",
            "estimated_duration": "6-8 weeks",
            "resources": [
                {"title": "Project Ideas", "url": "https://github.com/topics", "type": "reference"},
            ],
        })
        steps.append({
            "title": "Resume & Interview Preparation",
            "description": f"Prepare your resume, portfolio, and practice interviews for {career_name} positions.",
            "skill": "Communication",
            "estimated_duration": "2-3 weeks",
            "resources": [
                {"title": "Resume Guide", "url": "https://www.resumegenius.com", "type": "guide"},
            ],
        })

        return steps

    async def chat(self, message: str, student_context: Dict, history: List[Dict]) -> str:
        """Comprehensive domain-specific career knowledge engine."""
        msg_lower = message.lower().strip()
        name = student_context.get("name", "there")
        first_name = name.split()[0] if name else "there"
        skills = student_context.get("skills", [])
        interests = student_context.get("interests", [])
        top_careers = student_context.get("top_careers", [])
        career_matches = student_context.get("career_matches", [])
        target_career = student_context.get("target_career") or (top_careers[0] if top_careers else "Software Engineering")
        education_level = student_context.get("education_level", "Student")
        stream = student_context.get("stream", "Technology")

        primary_match = career_matches[0] if career_matches else None
        match_str = f" ({primary_match['match_percentage']}% compatibility)" if primary_match else ""

        # Questions we can answer from the student's own roadmap, gaps and career data come first
        from app.ai.grounded import answer_from_data
        grounded = answer_from_data(message, student_context)
        if grounded:
            return grounded

        # 1. GREETING INTENT
        if any(msg_lower == kw or msg_lower.startswith(kw + " ") for kw in ["hello", "hi", "hey", "greetings", "good morning", "good evening", "who are you"]):
            top_career_summary = f"**{target_career}**{match_str}" if target_career else "your target engineering path"
            skills_summary = f"{', '.join(skills[:3])}" if skills else "your coursework fundamentals"
            return (
                f"Hello {first_name}. I am your CareerSync Navigator.\n\n"
                f"I am actively tracking your academic trajectory in {stream} ({education_level}), "
                f"your verified competencies in {skills_summary}, and your compatibility alignment with {top_career_summary}.\n\n"
                f"### How I Can Guide You Today\n"
                f"• **Skill Prioritization**: Establish a step-by-step learning progression to close critical readiness gaps.\n"
                f"• **Portfolio Architecture**: Design production-grade, full-stack projects that stand out to technical hiring managers.\n"
                f"• **Internship Strategy**: Implement a 60-90 day tactical blueprint for technical interviews, resumes, and outreach.\n"
                f"• **30-Day Sprint**: Structure a focused 4-week execution plan tailored to your upcoming career goals.\n\n"
                f"What specific milestone or challenge would you like to tackle right now?"
            )

        # 2. PROJECTS / PORTFOLIO INTENT
        if any(kw in msg_lower for kw in ["project", "portfolio", "build", "create", "what to make", "ideas"]):
            is_data = any(kw in target_career.lower() for kw in ["data", "machine learning", "ai", "analytics"])
            is_cloud = any(kw in target_career.lower() for kw in ["cloud", "devops", "infrastructure", "security"])

            if is_data:
                return (
                    f"To make your portfolio stand out for **{target_career}**, avoid generic toy datasets (like Titanic or Iris). "
                    f"Engineering teams look for data pipeline resilience, data modeling rigor, and end-to-end deployment.\n\n"
                    f"### Project 1: High-Throughput Streaming Analytics & Anomaly Detection\n"
                    f"• **Core Architecture**: Ingest continuous time-series events via Kafka or RabbitMQ, process batches using Apache Spark or Polars, and persist aggregated features in PostgreSQL with TimescaleDB extension.\n"
                    f"• **Technical Depth**: Implement dynamic threshold alerting, handle out-of-order event streams, and create an automated health dashboard.\n"
                    f"• **Resume Bullet (XYZ Formula)**: *Architected real-time streaming ingestion pipeline processing 12,000 events/sec, detecting operational anomalies with 94% precision and sub-500ms latency.*\n\n"
                    f"### Project 2: Production Model Serving Pipeline with Automated Drift Monitoring\n"
                    f"• **Core Architecture**: Containerized FastAPI prediction microservice with ONNX runtime optimization, integrated with Prometheus metrics and Grafana drift tracking.\n"
                    f"• **Technical Depth**: Include automated data validation schemas using Pydantic, automated retraining triggers on distribution shift, and comprehensive integration tests.\n"
                    f"• **Resume Bullet (XYZ Formula)**: *Deployed low-latency model inference service reducing P99 latency by 35% through ONNX runtime quantization and automated Docker CI/CD pipelines.*\n\n"
                    f"### Key Portfolio Best Practices\n"
                    f"1. Include a comprehensive `README.md` with an architectural diagram and benchmark performance charts.\n"
                    f"2. Provide a one-click Docker Compose setup so any reviewer can spin it up in 30 seconds."
                )
            elif is_cloud:
                return (
                    f"For infrastructure and reliability roles in **{target_career}**, recruiters want to see infrastructure-as-code, "
                    f"observability, and automated zero-downtime deployments.\n\n"
                    f"### Project 1: Multi-Region GitOps Deployment & Self-Healing Cluster\n"
                    f"• **Core Architecture**: Declarative infrastructure provisioned with Terraform, orchestrated via Kubernetes (k8s/k3s), and synchronized with ArgoCD GitOps pipelines.\n"
                    f"• **Technical Depth**: Implement automated Horizontal Pod Autoscaling (HPA), ingress rate limiting, cert-manager automated TLS, and Prometheus/Grafana alerts.\n"
                    f"• **Resume Bullet (XYZ Formula)**: *Engineered automated GitOps deployment pipeline managing 8 microservices, achieving 99.95% uptime and eliminating manual deployment errors.*\n\n"
                    f"### Project 2: Distributed Secrets Management & Zero-Trust Audit Pipeline\n"
                    f"• **Core Architecture**: Centralized HashiCorp Vault cluster with dynamic database credentials, integrated with automated security scanning (Trivy, SonarQube).\n"
                    f"• **Technical Depth**: Configure role-based IAM policies, automated secret rotation, and structured JSON audit logging for compliance.\n"
                    f"• **Resume Bullet (XYZ Formula)**: *Automated zero-trust credentials lifecycle and vulnerability scanning across 15+ container repositories, cutting credential exposure risk to zero.*\n\n"
                    f"### Key Portfolio Best Practices\n"
                    f"1. Commit clean Terraform configurations with clear variable definitions and documentation.\n"
                    f"2. Include post-mortem logs demonstrating how your infrastructure handles simulated node failures."
                )
            else:
                return (
                    f"To make your portfolio compelling for **{target_career}**, prioritize systems that demonstrate architectural depth, "
                    f"concurrency handling, and production reliability over simple CRUD apps.\n\n"
                    f"### Project 1: Distributed Asynchronous Task Queue & Real-Time Notification Engine\n"
                    f"• **Core Architecture**: Decoupled backend architecture using Redis as a message broker, Celery/worker pools for asynchronous compute, and WebSocket connections for client push notifications.\n"
                    f"• **Technical Depth**: Implement at-least-once message delivery, exponential backoff retries, dead-letter queues, and dynamic rate limiting to prevent thundering herd issues.\n"
                    f"• **Resume Bullet (XYZ Formula)**: *Architected distributed task processing engine handling 8,000 background jobs/minute with sub-200ms dispatch latency using Redis and PostgreSQL.*\n\n"
                    f"### Project 2: High-Concurrency Enterprise API Gateway with RBAC & Audit Telemetry\n"
                    f"• **Core Architecture**: Reverse proxy service providing route aggregation, JWT authentication, sliding-window rate limiting, and distributed request tracing.\n"
                    f"• **Technical Depth**: Add structured request logging, schema validation on every payload, and automated Docker containerization with comprehensive integration tests.\n"
                    f"• **Resume Bullet (XYZ Formula)**: *Engineered high-throughput API gateway routing 5,000+ requests/sec, decreasing unauthorized endpoint access attempts by 99% through custom RBAC middleware.*\n\n"
                    f"### Essential Checklist for Your GitHub Repositories\n"
                    f"• Clean architecture diagrams in the root README.\n"
                    f"• 80%+ automated test coverage with passing CI badges.\n"
                    f"• One-click local setup via Docker Compose."
                )

        # 3. SKILLS / PRIORITIZATION INTENT
        if any(kw in msg_lower for kw in ["skill", "prioritize", "learn first", "what to learn", "order", "sequence", "gap"]):
            current_skills_str = ", ".join(skills[:3]) if skills else "your fundamental programming knowledge"
            return (
                f"Based on your profile targeting **{target_career}**, here is a structured 4-Tier Learning Progression. "
                f"Building on your current foundation in {current_skills_str}, focus in this exact order to maximize market readiness:\n\n"
                f"### Tier 1: Core Engineering Foundations (Weeks 1 to 3)\n"
                f"• **Language Mastery**: Deep fluency in memory models, concurrency primitives, and asynchronous execution.\n"
                f"• **Data Structures & Complexity**: Master algorithmic problem-solving (hash maps, trees, graphs, two pointers) with O(n) runtime and space analysis.\n"
                f"• **Version Control & Collaboration**: Professional Git workflows including feature branching, interactive rebasing, and conventional commits.\n\n"
                f"### Tier 2: System Architecture & Data Layer (Weeks 4 to 7)\n"
                f"• **Relational Database Design**: Complex PostgreSQL modeling, normalization, composite indexes, query optimization (EXPLAIN ANALYZE), and transaction ACID properties.\n"
                f"• **API Contracts & Security**: Clean RESTful and GraphQL architectures, idempotency keys, JWT auth lifecycle, and input sanitization.\n\n"
                f"### Tier 3: Production Tooling & Reliability (Weeks 8 to 10)\n"
                f"• **Containerization**: Multi-stage Docker builds, image size optimization, and local orchestration with Docker Compose.\n"
                f"• **Testing & CI/CD**: Automated unit and integration test suites (80%+ coverage) running on GitHub Actions.\n\n"
                f"### Tier 4: Distributed Systems & Scale (Weeks 11+)\n"
                f"• **Caching & Messaging**: In-memory caching strategies (Redis cache-aside), message broker queues, and horizontal scale bottlenecks.\n\n"
                f"Would you like me to drill into any specific tier or outline a daily study schedule for this week?"
            )

        # 4. INTERNSHIP / JOB HUNTING / INTERVIEW INTENT
        if any(kw in msg_lower for kw in ["internship", "job", "interview", "hiring", "prepare", "land", "recruit"]):
            return (
                f"Securing a competitive internship or junior engineering role in **{target_career}** requires a structured, multi-phase execution strategy. "
                f"Here is a tactical 60-90 day blueprint:\n\n"
                f"### Phase 1: High-Impact Application Assets (Days 1 to 15)\n"
                f"• **ATS-Optimized Resume**: Single-column layout with no tables or graphics. Every project bullet must follow the Google XYZ formula: *Accomplished [X], as measured by [Y], by doing [Z]*.\n"
                f"• **GitHub Presentation**: Pin your top 2 production-grade projects. Ensure each repository has an architectural diagram, clear setup guide, and active commit history.\n"
                f"• **LinkedIn Optimization**: Clear headline (*Aspiring {target_career} | Building Scalable Systems*), detailed technical project descriptions, and links to live demos.\n\n"
                f"### Phase 2: Technical Interview Pattern Mastery (Days 16 to 45)\n"
                f"• **Algorithm Patterns**: Master 5 core patterns: Two Pointers, Sliding Window, Trees/BFS/DFS, Hash Maps, and Binary Search. Focus on quality over volume (75 curated problems).\n"
                f"• **System Architecture Basics**: Practice explaining data flow, database indexing choices, caching layers, and failure modes.\n\n"
                f"### Phase 3: Strategic Outreach & Referral Pipeline (Days 46 to 60)\n"
                f"• **Alumni Outreach**: Connect with university alumni currently working in your target role. Send a concise 3-sentence message asking for a 15-minute informational chat.\n"
                f"• **Targeted Cold Pitch**: Reach out directly to engineering managers with a link to a project that solves a problem relevant to their team's stack.\n\n"
                f"### Phase 4: Behavioral & Closing Mastery (Days 61+)\n"
                f"• **STAR Method Mastery**: Prepare 5 versatile stories using Situation, Task, Action, Result covering: overcoming a technical blocker, cross-functional collaboration, resolving a conflict, handling a deadline crunch, and leadership initiative.\n\n"
                f"Which phase would you like to begin preparing today?"
            )

        # 5. 30-DAY SPRINT INTENT
        if any(kw in msg_lower for kw in ["30 day", "30-day", "plan", "roadmap", "month", "focus plan", "schedule"]):
            return (
                f"Here is a high-intensity, structured **30-Day Career Accelerator Plan** designed for your pursuit of **{target_career}**:\n\n"
                f"### Week 1: Diagnostics & Foundations (Days 1 to 7)\n"
                f"• Audit your primary programming language: deep-dive into closures, memory management, and asynchronous I/O.\n"
                f"• Solve 2 algorithmic problems daily focusing on array manipulations and hash map lookups.\n"
                f"• Set up a production-ready repository template with linter, formatter, and GitHub Actions CI.\n\n"
                f"### Week 2: Data Modeling & Architecture (Days 8 to 14)\n"
                f"• Design a relational database schema for your target portfolio project: write raw SQL queries, add B-Tree indexes, and test query execution plans.\n"
                f"• Implement secure authentication (JWT with refresh tokens, password hashing with bcrypt).\n"
                f"• Write comprehensive unit tests for all domain business logic.\n\n"
                f"### Week 3: API Integration & System Scale (Days 15 to 21)\n"
                f"• Implement asynchronous background job processing with Redis queues.\n"
                f"• Add rate limiting and structured request logging to protect endpoints against abuse.\n"
                f"• Build out client integration with clean optimistic UI updates and robust error boundaries.\n\n"
                f"### Week 4: Production Deployment & Career Packaging (Days 22 to 30)\n"
                f"• Containerize the entire application using multi-stage Docker builds.\n"
                f"• Deploy live to a cloud provider with automated SSL and health check endpoints.\n"
                f"• Craft your resume bullets using quantifiable metrics and record a 90-second video demo.\n\n"
                f"Start with Day 1: review your core language fundamentals and commit your baseline repository."
            )

        # 6. RESUME / CV INTENT
        if any(kw in msg_lower for kw in ["resume", "cv", "bullet", "ats", "format", "words"]):
            return (
                f"For technical roles in **{target_career}**, modern applicant tracking systems (ATS) and engineering managers look for precision, technical clarity, and quantified impact.\n\n"
                f"### Structural Architecture of a Winning Tech Resume\n"
                f"• **Contact Header**: Name, Email, Phone, Location (City, Country), LinkedIn URL, GitHub URL, Portfolio URL. No photos, graphics, or full addresses.\n"
                f"• **Technical Skills Matrix**: Organize categorically:\n"
                f"  - *Languages*: Python, TypeScript, SQL, etc.\n"
                f"  - *Frameworks & Libraries*: React, Next.js, FastAPI, Node.js, etc.\n"
                f"  - *Databases & Caching*: PostgreSQL, Redis, MongoDB, etc.\n"
                f"  - *Developer Tools & DevOps*: Docker, Git, Linux, GitHub Actions, AWS, etc.\n"
                f"• **Projects Section (2 to 3 In-Depth Projects)**:\n"
                f"  - Project Title | Key Technologies Used | Live Demo & GitHub Links\n"
                f"  - Bullet 1: The architectural scope and core feature delivered.\n"
                f"  - Bullet 2: The technical obstacle overcome (e.g. concurrency, caching, query optimization).\n"
                f"  - Bullet 3: The measurable performance outcome (e.g. latency reduction, throughput, user count).\n"
                f"• **Education & Relevant Coursework**: Degree, University, Graduation Year, CGPA/Distinction, and 4-6 advanced technical courses.\n\n"
                f"### Critical Red Flags to Eliminate\n"
                f"• Avoid subjective skill ratings (e.g. 'Java: 85%').\n"
                f"• Never use two-column layouts; single-column parses with 99%+ ATS accuracy.\n"
                f"• Ensure every project link is live and fully accessible without authentication hurdles."
            )

        # 7. CAREER MATCH / PATHWAYS INTENT
        if any(kw in msg_lower for kw in ["career", "which career", "what career", "match", "recommendation", "path"]):
            if career_matches:
                matches_list = "\n".join([
                    f"• **{m['name']}** — **{m['match_percentage']}% Compatibility**"
                    for m in career_matches[:4]
                ])
                return (
                    f"Based on your profile assessment, here are your top career compatibility matches:\n\n"
                    f"{matches_list}\n\n"
                    f"### Why You Are Positioned for {target_career}\n"
                    f"Your background demonstrates strong alignment in {', '.join(skills[:3]) if skills else 'analytical problem solving'} "
                    f"and matches your declared focus in {', '.join(interests[:3]) if interests else stream}.\n\n"
                    f"### High-Impact Next Steps\n"
                    f"1. Visit the **Skill Gap Analysis** tab to inspect the specific competencies required to move your match percentage into the 90%+ tier.\n"
                    f"2. Follow the dedicated **Roadmap** to prioritize your study milestones systematically."
                )
            return (
                f"To generate personalized career compatibility scores, please complete the **Career Assessment**. "
                f"Once completed, I will analyze your verified skills, interests, and academic background against 25+ real-world industry career benchmarks."
            )

        # 8. SPECIFIC TECHNOLOGY INQUIRY (Python, SQL, React, etc.)
        for tech in ["python", "sql", "react", "typescript", "docker", "aws", "kubernetes", "git", "linux", "system design"]:
            if tech in msg_lower:
                return (
                    f"### Deep Dive: Mastering {tech.title()} for {target_career}\n\n"
                    f"In modern production environments, knowing basic syntax in {tech.title()} is only the baseline. "
                    f"Here is how to elevate your competence to production-grade:\n\n"
                    f"• **Core Architectural Depth**: Learn the internal execution model, memory footprint, and common edge-case vulnerabilities.\n"
                    f"• **Production Patterns**: Implement industry-standard design patterns, connection pooling, and error handling boundaries.\n"
                    f"• **Testing & Quality**: Write automated test suites validating edge cases, concurrent access, and schema invalidation.\n"
                    f"• **Demonstrable Artifact**: Incorporate {tech.title()} directly into one of your two primary portfolio projects with documented benchmarks.\n\n"
                    f"Would you like recommendations on specific advanced topics or hands-on practice challenges for {tech.title()}?"
                )

        # 9. GENERAL / CONTEXTUAL SYNTHESIS FALLBACK
        return (
            f"### Strategic Guidance for {first_name}\n\n"
            f"Looking at your profile with competencies in {', '.join(skills[:3]) if skills else 'core computing fundamentals'} "
            f"and your trajectory toward **{target_career}**{match_str}:\n\n"
            f"• **Immediate Focus**: Prioritize building one deep, end-to-end production project rather than multiple surface-level tutorials.\n"
            f"• **Quality Over Quantity**: Ensure your code repositories demonstrate clean architecture, automated tests, and Docker containerization.\n"
            f"• **Market Alignment**: Check your Skill Gap Analysis page to target the highest-weight skills needed for {target_career}.\n\n"
            f"Feel free to ask for specific project ideas, interview prep guides, or a customized weekly study plan!"
        )
