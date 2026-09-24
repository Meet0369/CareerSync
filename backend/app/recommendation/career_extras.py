"""
Extra career content: future outlook, career progression and a detailed,
step-by-step learning roadmap for each career in career_data.CAREERS.

Keys must match CAREERS[*]["name"] exactly, and every roadmap step's "skill"
must be one of that career's required_skills.
"""

WEF_FOJ_2025 = {
    "title": "Future of Jobs Report 2025",
    "url": "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
}

CAREER_EXTRAS: dict[str, dict] = {
    # ─────────────────────────────────────────────────────────────
    "Software Developer": {
        "future_outlook": {
            "summary": (
                "Software development remains one of the largest technology careers, and demand continues to grow "
                "(US BLS projects about 17% growth for software developers, QA analysts and testers, 2023–33). "
                "The entry-level market is more competitive than a few years ago, because AI coding assistants "
                "raise the bar for what a junior developer is expected to deliver."
            ),
            "demand_trend": "growing",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Most developers will write code alongside AI assistants that draft functions, tests and boilerplate. "
                        "Hiring favours people who can read, review and debug code quickly, not just type it. "
                        "Strong fundamentals, a visible portfolio and internship experience matter more than ever for freshers in India."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Routine CRUD features and simple integrations will be largely generated, so the developer's job shifts "
                        "towards system design, specifying behaviour precisely, reviewing AI output and owning reliability and security. "
                        "Domain knowledge (payments, healthcare, logistics) becomes a real differentiator. "
                        "Teams may be smaller, but each engineer will own more of the system."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "The role is likely to look closer to today's senior engineer or architect: deciding what should be built, "
                        "how parts fit together and how to verify that software is correct, safe and maintainable. "
                        "Writing code by hand becomes a smaller share of the work, while judgement, debugging of complex systems and "
                        "clear communication with non-engineers stay human. People who keep learning new paradigms and understand "
                        "the business they build for will stay relevant."
                    ),
                },
            ],
            "ai_impact": (
                "AI already writes a meaningful share of boilerplate, tests and documentation, and that share will grow. "
                "What grows in value is the ability to break down ambiguous problems, design systems, review code critically "
                "and take responsibility for what ships to production."
            ),
            "automation_exposure": "medium",
            "automation_note": "Individual coding tasks are highly automatable, but designing, integrating and owning real systems is not.",
            "future_proof_skills": [
                "System design",
                "Debugging and code review",
                "Security basics",
                "Domain knowledge",
                "Working effectively with AI coding tools",
                "Clear technical writing",
            ],
            "sources": [
                {
                    "title": "US BLS Occupational Outlook Handbook: Software Developers, QA Analysts, and Testers",
                    "url": "https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm",
                },
                WEF_FOJ_2025,
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Associate / Junior Software Engineer", "focus": "Ship small, well-tested features and learn the team's codebase, tools and review culture."},
            {"stage": "2–4 years", "title": "Software Engineer", "focus": "Own complete features end to end, from design notes to deployment and monitoring."},
            {"stage": "4–7 years", "title": "Senior Software Engineer", "focus": "Design subsystems, mentor juniors and make trade-offs that balance speed, cost and reliability."},
            {"stage": "7–10 years", "title": "Staff Engineer / Tech Lead or Engineering Manager", "focus": "Set technical direction across teams, or move into managing people and delivery."},
            {"stage": "10+ years", "title": "Principal Engineer / Architect / Director of Engineering or Founder", "focus": "Shape the long-term architecture and engineering culture of an organisation, or build your own product."},
        ],
        "roadmap": [
            {
                "title": "Programming Fundamentals with JavaScript",
                "duration": "5 weeks",
                "skill": "Programming",
                "description": (
                    "Learn variables, control flow, functions, arrays, objects and basic debugging in JavaScript. "
                    "Write many small programs instead of only watching videos, and get comfortable reading error messages."
                ),
                "weekly_plan": [
                    "Week 1–2: Syntax, conditions, loops and functions with daily small exercises",
                    "Week 3: Arrays, objects and string manipulation",
                    "Week 4: Using the browser DevTools and a debugger, reading stack traces",
                    "Week 5: Build and polish one small interactive web page",
                ],
                "milestone_project": "A browser-based expense tracker that adds, deletes and totals entries using plain HTML, CSS and JavaScript.",
                "checkpoint": "You're ready to move on when you can solve simple problems in JavaScript without copying code and explain each line you wrote.",
                "coach_tip": "Code a little every day, even 45 minutes; consistency beats weekend marathons, and nobody in your class learned this in a week.",
                "resources": [
                    {"title": "The Odin Project – Foundations", "provider": "The Odin Project", "url": "https://www.theodinproject.com/", "type": "course", "cost": "free"},
                    {"title": "JavaScript Algorithms and Data Structures", "provider": "freeCodeCamp", "url": "https://www.freecodecamp.org/learn", "type": "course", "cost": "free"},
                    {"title": "JavaScript Guide and Reference", "provider": "MDN Web Docs", "url": "https://developer.mozilla.org/en-US/docs/Web/JavaScript", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Git and Collaborative Workflow",
                "duration": "2 weeks",
                "skill": "Git",
                "description": (
                    "Learn how to track changes, branch, merge and resolve conflicts, and how teams use pull requests for review. "
                    "From this point on, every project you build should live on GitHub with a clear README."
                ),
                "weekly_plan": [
                    "Week 1 (first half): Commits, staging, history and undoing mistakes",
                    "Week 1 (second half): Branches and merging",
                    "Week 2: GitHub pull requests, resolving merge conflicts and writing good commit messages",
                ],
                "milestone_project": "Push your expense tracker to GitHub with a README, then add a feature on a branch and merge it through a pull request.",
                "checkpoint": "You're ready to move on when you can create a branch, open a pull request and fix a merge conflict without panicking.",
                "coach_tip": "Recruiters in India do open GitHub profiles, so treat every commit as a small public note about how you work.",
                "resources": [
                    {"title": "Learn Git Branching", "provider": "learngitbranching.js.org", "url": "https://learngitbranching.js.org/", "type": "practice", "cost": "free"},
                    {"title": "Pro Git Book", "provider": "git-scm.com", "url": "https://git-scm.com/book/en/v2", "type": "book", "cost": "free"},
                ],
            },
            {
                "title": "Data Structures and Algorithms",
                "duration": "6 weeks",
                "skill": "Data Structures & Algorithms",
                "description": (
                    "Study arrays, hashing, stacks, queues, linked lists, trees, graphs, sorting and binary search, along with Big-O analysis. "
                    "Practise by pattern rather than by random problem, since most placement tests reuse a small set of patterns."
                ),
                "weekly_plan": [
                    "Week 1–2: Complexity analysis, arrays, strings and hashing",
                    "Week 3–4: Stacks, queues, linked lists, recursion and binary search",
                    "Week 5–6: Trees, graphs (BFS/DFS) and an introduction to dynamic programming",
                ],
                "milestone_project": "A public repository of 60–80 solved problems grouped by pattern, each with a short note on the approach and its complexity.",
                "checkpoint": "You're ready to move on when you can solve most easy and some medium problems within 30–40 minutes and explain your reasoning aloud.",
                "coach_tip": "Do not compare your problem count with others on LinkedIn; understanding 80 problems deeply beats rushing through 400.",
                "resources": [
                    {"title": "NeetCode Roadmap", "provider": "NeetCode", "url": "https://neetcode.io/roadmap", "type": "practice", "cost": "free"},
                    {"title": "LeetCode", "provider": "LeetCode", "url": "https://leetcode.com/", "type": "practice", "cost": "free"},
                    {"title": "NPTEL Programming, Data Structures and Algorithms courses", "provider": "NPTEL / SWAYAM", "url": "https://nptel.ac.in/", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "TypeScript for Real Projects",
                "duration": "3 weeks",
                "skill": "TypeScript",
                "description": (
                    "Add static types to your JavaScript: interfaces, unions, generics and type narrowing. "
                    "Convert one of your earlier projects to TypeScript so you feel how types catch bugs early."
                ),
                "weekly_plan": [
                    "Week 1: Basic types, interfaces, type aliases and functions",
                    "Week 2: Unions, narrowing, generics and utility types",
                    "Week 3: Migrate an existing project to TypeScript with strict mode on",
                ],
                "milestone_project": "Your expense tracker rewritten in strict TypeScript with typed data models and no 'any' types.",
                "checkpoint": "You're ready to move on when you can read a type error, understand it and fix it without disabling the check.",
                "coach_tip": "Type errors feel annoying at first; treat each one as a bug caught before a user found it.",
                "resources": [
                    {"title": "The TypeScript Handbook", "provider": "Microsoft / typescriptlang.org", "url": "https://www.typescriptlang.org/docs/", "type": "docs", "cost": "free"},
                    {"title": "Full Stack Open – Part 9 (TypeScript)", "provider": "University of Helsinki", "url": "https://fullstackopen.com/en/", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Frontend with React and Next.js",
                "duration": "6 weeks",
                "skill": "Next.js & React",
                "description": (
                    "Learn components, props, state, effects and forms in React, then routing, data fetching and server rendering in Next.js. "
                    "Focus on building accessible, responsive pages that talk to a real API."
                ),
                "weekly_plan": [
                    "Week 1–2: React components, state, events and lists",
                    "Week 3–4: Next.js routing, layouts, data fetching and server components",
                    "Week 5–6: Forms, loading and error states, deployment to Vercel",
                ],
                "milestone_project": "A deployed Next.js app, such as a college events board, that fetches data, handles errors and works well on mobile.",
                "checkpoint": "You're ready to move on when you can build a multi-page React app from scratch and explain where each piece of state lives.",
                "coach_tip": "Build something you or your friends would actually use; real users give you better feedback than any tutorial.",
                "resources": [
                    {"title": "React – Learn", "provider": "react.dev", "url": "https://react.dev/learn", "type": "docs", "cost": "free"},
                    {"title": "Next.js Learn Course", "provider": "Vercel", "url": "https://nextjs.org/learn", "type": "course", "cost": "free"},
                    {"title": "Full Stack Open", "provider": "University of Helsinki", "url": "https://fullstackopen.com/en/", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Backend APIs and PostgreSQL",
                "duration": "6 weeks",
                "skill": "RESTful & GraphQL APIs",
                "description": (
                    "Build REST APIs with Node.js or Python, design relational schemas in PostgreSQL, and add authentication, validation and tests. "
                    "Learn when GraphQL helps and when a simple REST API is enough."
                ),
                "weekly_plan": [
                    "Week 1–2: HTTP, REST design, routing and validation",
                    "Week 3–4: PostgreSQL schema design, joins, indexes and an ORM or query builder",
                    "Week 5: Authentication (sessions or JWT) and automated API tests",
                    "Week 6: GraphQL basics and connecting your Next.js frontend",
                ],
                "milestone_project": "A full-stack app with login, a PostgreSQL database and a tested REST API, for example a hostel complaint tracker.",
                "checkpoint": "You're ready to move on when you can design tables for a new feature, expose them through a secure API and write tests for it.",
                "coach_tip": "When you get stuck for more than an hour, ask for help in a community or from a senior; asking well is a skill teams value.",
                "resources": [
                    {"title": "PostgreSQL Documentation – Tutorial", "provider": "PostgreSQL", "url": "https://www.postgresql.org/docs/", "type": "docs", "cost": "free"},
                    {"title": "Introduction to GraphQL", "provider": "graphql.org", "url": "https://graphql.org/learn/", "type": "docs", "cost": "free"},
                    {"title": "Full Stack Open – Parts 3 and 4 (Node.js backend)", "provider": "University of Helsinki", "url": "https://fullstackopen.com/en/", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "System Design Basics and Capstone",
                "duration": "6 weeks",
                "skill": "Microservices Architecture",
                "description": (
                    "Learn caching, queues, load balancing and the trade-offs between a monolith and microservices, then containerise and deploy a capstone with CI. "
                    "Write a clear README and a short design document, because interviewers often ask you to walk through your own project."
                ),
                "weekly_plan": [
                    "Week 1–2: Scalability basics, caching, queues and the monolith vs microservices trade-off",
                    "Week 3–4: Docker, a CI pipeline with GitHub Actions, and cloud deployment",
                    "Week 5–6: Build, load-test and document the capstone",
                ],
                "milestone_project": "A deployed capstone split into two or three services with a queue or cache, CI checks and a design document explaining your choices.",
                "checkpoint": "You're ready to move on when you can draw your system on a whiteboard and justify each component in a mock interview.",
                "coach_tip": "One finished, well-documented project is worth more in placements than five half-built ones, so protect time to finish.",
                "resources": [
                    {"title": "The System Design Primer", "provider": "GitHub (donnemartin)", "url": "https://github.com/donnemartin/system-design-primer", "type": "docs", "cost": "free"},
                    {"title": "Microservice Architecture Patterns", "provider": "microservices.io", "url": "https://microservices.io/", "type": "docs", "cost": "free"},
                    {"title": "Docker Get Started Guide", "provider": "Docker", "url": "https://docs.docker.com/get-started/", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
    # ─────────────────────────────────────────────────────────────
    "AI/ML Engineer": {
        "future_outlook": {
            "summary": (
                "AI and machine learning roles are among the fastest-growing technology jobs worldwide, and the WEF Future of Jobs Report 2025 "
                "lists AI and machine learning specialists among the fastest-growing roles. The field changes quickly, so the job "
                "is increasingly about building reliable products on top of models rather than training everything from scratch."
            ),
            "demand_trend": "strong growth",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Most industry work centres on applying foundation models: retrieval-augmented generation, fine-tuning, evaluation and deployment. "
                        "Indian IT services firms, GCCs and startups are hiring for applied GenAI, but they expect solid Python, ML fundamentals and "
                        "shipped projects, not only certificates."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Tools will automate much of model selection, hyperparameter tuning and pipeline boilerplate. "
                        "The valuable work moves to evaluation, data quality, safety, cost and latency optimisation, and integrating AI into real "
                        "workflows where mistakes are costly. Engineers who understand both the model and the domain will stand out."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "'AI engineer' may stop being a separate title as AI becomes part of most software, much like 'web developer' blended into general engineering. "
                        "Specialists will remain in research, model infrastructure, safety and evaluation, while many others become software or product "
                        "engineers who are fluent in AI. Strong mathematics, scientific thinking and the ability to measure whether a system actually works "
                        "will keep people relevant through many waves of new tools."
                    ),
                },
            ],
            "ai_impact": (
                "AI tools already generate training code, tune models and write evaluation scripts, which lowers the barrier to entry. "
                "What grows in value is careful evaluation, understanding failure modes, data curation and responsible deployment."
            ),
            "automation_exposure": "medium",
            "automation_note": "Routine modelling steps are being automated, but designing, evaluating and taking responsibility for AI systems is not.",
            "future_proof_skills": [
                "Linear algebra, probability and statistics",
                "Model evaluation and error analysis",
                "Data quality and curation",
                "MLOps and cost-aware deployment",
                "AI safety and responsible AI practices",
            ],
            "sources": [
                WEF_FOJ_2025,
                {"title": "NASSCOM – Indian technology industry research", "url": "https://nasscom.in/"},
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Junior ML Engineer / AI Engineer", "focus": "Clean data, run experiments and help deploy models under guidance."},
            {"stage": "2–4 years", "title": "ML Engineer", "focus": "Own a model or GenAI feature from data pipeline to monitored production service."},
            {"stage": "4–7 years", "title": "Senior ML Engineer", "focus": "Design ML systems, set evaluation standards and mentor others."},
            {"stage": "7–10 years", "title": "Staff ML Engineer / ML Tech Lead / Applied Scientist Lead", "focus": "Set the technical direction for AI across products and teams."},
            {"stage": "10+ years", "title": "Head of AI / Principal Scientist or AI Founder", "focus": "Lead AI strategy, research agendas or an AI-first company."},
        ],
        "roadmap": [
            {
                "title": "Python for Data and ML",
                "duration": "4 weeks",
                "skill": "Python",
                "description": (
                    "Become fluent in Python, including functions, classes, virtual environments, NumPy and Pandas. "
                    "Practise writing clean, reusable scripts rather than long notebooks."
                ),
                "weekly_plan": [
                    "Week 1: Core Python, data structures and functions",
                    "Week 2: Classes, modules, virtual environments and packages",
                    "Week 3: NumPy arrays and vectorised operations",
                    "Week 4: Pandas for loading, cleaning and summarising data",
                ],
                "milestone_project": "A Python package that cleans and summarises a public Indian dataset (for example data.gov.in) with a short command-line interface.",
                "checkpoint": "You're ready to move on when you can load, clean and analyse a CSV in Pandas without looking up every function.",
                "coach_tip": "Python is the base for everything that follows, so a few extra days here saves weeks later.",
                "resources": [
                    {"title": "The Python Tutorial", "provider": "Python.org", "url": "https://docs.python.org/3/tutorial/", "type": "docs", "cost": "free"},
                    {"title": "Kaggle Learn – Python and Pandas", "provider": "Kaggle", "url": "https://www.kaggle.com/learn", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Mathematics for Machine Learning",
                "duration": "5 weeks",
                "skill": "Mathematics",
                "description": (
                    "Revise linear algebra, calculus and probability with a focus on intuition: vectors, matrices, gradients and distributions. "
                    "Connect every concept to code by implementing it in NumPy."
                ),
                "weekly_plan": [
                    "Week 1–2: Vectors, matrices, dot products and matrix multiplication",
                    "Week 3: Derivatives, gradients and the chain rule",
                    "Week 4–5: Probability, distributions, expectation and Bayes' rule",
                ],
                "milestone_project": "Implement linear regression with gradient descent from scratch in NumPy and plot the loss curve.",
                "checkpoint": "You're ready to move on when you can explain what a gradient is and why gradient descent reduces loss.",
                "coach_tip": "If maths felt hard in college, that is normal; go slowly, draw pictures and revisit topics without guilt.",
                "resources": [
                    {"title": "Essence of Linear Algebra", "provider": "3Blue1Brown", "url": "https://www.3blue1brown.com/topics/linear-algebra", "type": "video", "cost": "free"},
                    {"title": "Mathematics for Machine Learning (book)", "provider": "Deisenroth, Faisal and Ong", "url": "https://mml-book.github.io/", "type": "book", "cost": "free"},
                    {"title": "Statistics and Probability", "provider": "Khan Academy", "url": "https://www.khanacademy.org/math/statistics-probability", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Core Algorithms and Classical ML Thinking",
                "duration": "4 weeks",
                "skill": "Data Structures & Algorithms",
                "description": (
                    "Strengthen data structures and algorithms for interviews, and learn classical ML with scikit-learn: train/test splits, "
                    "regression, trees, ensembles and cross-validation. Both are commonly tested in Indian ML hiring rounds."
                ),
                "weekly_plan": [
                    "Week 1–2: Arrays, hashing, trees and graphs practice alongside scikit-learn basics",
                    "Week 3: Model evaluation, cross-validation and feature engineering",
                    "Week 4: A full Kaggle-style project with a baseline and improvements",
                ],
                "milestone_project": "A documented Kaggle notebook that beats a simple baseline and explains which features helped and why.",
                "checkpoint": "You're ready to move on when you can choose a sensible metric, avoid data leakage and justify your model choice.",
                "coach_tip": "Start with a simple baseline every time; senior engineers do this too, and it keeps you honest.",
                "resources": [
                    {"title": "Machine Learning Specialization", "provider": "DeepLearning.AI / Stanford on Coursera", "url": "https://www.coursera.org/specializations/machine-learning-introduction", "type": "course", "cost": "free to audit"},
                    {"title": "scikit-learn User Guide", "provider": "scikit-learn", "url": "https://scikit-learn.org/stable/user_guide.html", "type": "docs", "cost": "free"},
                    {"title": "NeetCode Roadmap", "provider": "NeetCode", "url": "https://neetcode.io/roadmap", "type": "practice", "cost": "free"},
                ],
            },
            {
                "title": "Deep Learning with PyTorch",
                "duration": "7 weeks",
                "skill": "PyTorch & Deep Learning",
                "description": (
                    "Learn tensors, autograd, training loops, CNNs and transformers in PyTorch. "
                    "Train small models end to end and learn to diagnose overfitting and unstable training."
                ),
                "weekly_plan": [
                    "Week 1–2: Tensors, autograd and writing a training loop",
                    "Week 3–4: CNNs, transfer learning and data augmentation",
                    "Week 5–6: Attention and transformers, fine-tuning a small pretrained model",
                    "Week 7: Experiment tracking and a short write-up of results",
                ],
                "milestone_project": "Fine-tune a pretrained image or text model on a small custom dataset and publish results with an error analysis.",
                "checkpoint": "You're ready to move on when you can write a PyTorch training loop yourself and explain why your model makes its mistakes.",
                "coach_tip": "Free Kaggle and Colab GPUs are enough for learning; do not let lack of hardware stop you.",
                "resources": [
                    {"title": "Practical Deep Learning for Coders", "provider": "fast.ai", "url": "https://course.fast.ai/", "type": "course", "cost": "free"},
                    {"title": "PyTorch Tutorials", "provider": "PyTorch", "url": "https://docs.pytorch.org/tutorials/", "type": "docs", "cost": "free"},
                    {"title": "Deep Learning Specialization", "provider": "DeepLearning.AI on Coursera", "url": "https://www.coursera.org/specializations/deep-learning", "type": "course", "cost": "free to audit"},
                ],
            },
            {
                "title": "LLMs and Prompt Engineering",
                "duration": "4 weeks",
                "skill": "LLMs & Prompt Engineering",
                "description": (
                    "Understand how large language models work, how tokenisation and context windows affect behaviour, and how to write "
                    "reliable prompts, structured outputs and tool calls. Build a habit of testing prompts against examples rather than guessing."
                ),
                "weekly_plan": [
                    "Week 1: Transformers and tokenisation at a conceptual level",
                    "Week 2: Prompt patterns, structured output and function calling",
                    "Week 3: Building a small evaluation set and comparing prompts",
                    "Week 4: Fine-tuning basics with Hugging Face",
                ],
                "milestone_project": "An LLM-powered tool, such as a syllabus question generator, with an evaluation set that measures its accuracy.",
                "checkpoint": "You're ready to move on when you can show measured, not anecdotal, improvement from a prompt or model change.",
                "coach_tip": "This area changes monthly, so focus on principles and evaluation habits rather than memorising any one tool.",
                "resources": [
                    {"title": "Hugging Face LLM Course", "provider": "Hugging Face", "url": "https://huggingface.co/learn/llm-course", "type": "course", "cost": "free"},
                    {"title": "Prompt Engineering Guide", "provider": "DAIR.AI", "url": "https://www.promptingguide.ai/", "type": "docs", "cost": "free"},
                    {"title": "Short Courses on Generative AI", "provider": "DeepLearning.AI", "url": "https://www.deeplearning.ai/courses/", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "RAG Systems and Vector Databases",
                "duration": "4 weeks",
                "skill": "RAG Architectures",
                "description": (
                    "Build retrieval-augmented generation: chunking documents, creating embeddings, storing them in a vector database and "
                    "retrieving relevant context. Measure retrieval quality and answer faithfulness, not just whether the demo looks good."
                ),
                "weekly_plan": [
                    "Week 1: Embeddings, similarity search and chunking strategies",
                    "Week 2: Vector databases (Chroma, pgvector or Pinecone) and hybrid search",
                    "Week 3: Building the RAG pipeline with citations",
                    "Week 4: Evaluating retrieval and answer quality",
                ],
                "milestone_project": "A question-answering assistant over your university's regulations or course notes that cites its sources and reports evaluation scores.",
                "checkpoint": "You're ready to move on when you can explain why your RAG system gave a wrong answer and fix it.",
                "coach_tip": "Many student RAG demos look alike; the evaluation section is what will make yours stand out in interviews.",
                "resources": [
                    {"title": "Pinecone Learning Center", "provider": "Pinecone", "url": "https://www.pinecone.io/learn/", "type": "docs", "cost": "free"},
                    {"title": "Chroma Documentation", "provider": "Chroma", "url": "https://docs.trychroma.com/", "type": "docs", "cost": "free"},
                    {"title": "Hugging Face LLM Course", "provider": "Hugging Face", "url": "https://huggingface.co/learn/llm-course", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "MLOps and Model Deployment",
                "duration": "4 weeks",
                "skill": "MLOps & Model Deployment",
                "description": (
                    "Serve a model behind a FastAPI endpoint, containerise it with Docker, track experiments and set up monitoring. "
                    "Learn to think about latency, cost and what happens when input data drifts."
                ),
                "weekly_plan": [
                    "Week 1: Packaging a model and serving it with FastAPI",
                    "Week 2: Docker and deploying to a cloud free tier",
                    "Week 3: Experiment tracking and model versioning with MLflow",
                    "Week 4: Monitoring, logging and a CI pipeline for the model",
                ],
                "milestone_project": "A deployed, containerised model API with CI, versioned models and a simple monitoring dashboard.",
                "checkpoint": "You're ready to move on when someone else can call your model's API and you can roll back to a previous version.",
                "coach_tip": "Recruiters notice candidates who deploy; a live link in your resume often starts the best interview conversations.",
                "resources": [
                    {"title": "Made With ML", "provider": "Goku Mohandas", "url": "https://madewithml.com/", "type": "course", "cost": "free"},
                    {"title": "MLOps Zoomcamp", "provider": "DataTalks.Club", "url": "https://github.com/DataTalksClub/mlops-zoomcamp", "type": "course", "cost": "free"},
                    {"title": "MLflow Documentation", "provider": "MLflow", "url": "https://mlflow.org/docs/latest/index.html", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
    # ─────────────────────────────────────────────────────────────
    "Data Scientist": {
        "future_outlook": {
            "summary": (
                "Data science continues to grow as organisations try to make better decisions from data "
                "(US BLS projects about 36% growth for data scientists, 2023–33). "
                "The role is becoming more specialised, with more emphasis on experimentation, causal reasoning and business impact than on building models alone."
            ),
            "demand_trend": "strong growth",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Companies expect data scientists to use AI assistants for code and quick analysis while focusing on framing the right questions. "
                        "In India, analytics teams at banks, e-commerce, GCCs and consulting firms hire freshers with strong SQL, statistics and a practical portfolio."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "AutoML and AI agents will handle much of routine model building and exploratory analysis. "
                        "Data scientists will spend more time on experiment design, causal inference, data quality and explaining uncertainty to decision-makers. "
                        "Domain depth in areas like finance, health or supply chains becomes increasingly valuable."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "The generalist 'data scientist' title may split further into decision scientists, ML engineers and analytics leaders. "
                        "What stays human is deciding which questions matter, designing trustworthy studies, and being accountable for conclusions that affect people and money. "
                        "Strong statistics, scientific scepticism and communication will outlast any specific tool."
                    ),
                },
            ],
            "ai_impact": (
                "AI can already write analysis code, fit standard models and draft summaries. "
                "It is much weaker at choosing the right question, spotting biased data and designing experiments, which is where data scientists add value."
            ),
            "automation_exposure": "medium",
            "automation_note": "Routine modelling and reporting are automatable, but problem framing, experiment design and judgement about uncertainty are not.",
            "future_proof_skills": [
                "Statistics and experiment design",
                "Causal reasoning",
                "SQL and data quality",
                "Domain knowledge",
                "Data storytelling",
            ],
            "sources": [
                {"title": "US BLS Occupational Outlook Handbook: Data Scientists", "url": "https://www.bls.gov/ooh/math/data-scientists.htm"},
                WEF_FOJ_2025,
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Associate Data Scientist / Analyst", "focus": "Clean data, run analyses and build baseline models under guidance."},
            {"stage": "2–4 years", "title": "Data Scientist", "focus": "Own analyses and models that answer a business question end to end."},
            {"stage": "4–7 years", "title": "Senior Data Scientist", "focus": "Design experiments, set methodology standards and influence product decisions."},
            {"stage": "7–10 years", "title": "Lead / Staff Data Scientist or Data Science Manager", "focus": "Guide a team's analytical direction and grow other data scientists."},
            {"stage": "10+ years", "title": "Head of Data Science / Chief Data Officer", "focus": "Set organisation-wide data strategy and decide where data can create the most value."},
        ],
        "roadmap": [
            {
                "title": "Python and Pandas for Analysis",
                "duration": "4 weeks",
                "skill": "Python",
                "description": (
                    "Get fluent with Python, NumPy and Pandas for loading, cleaning, reshaping and summarising data. "
                    "Work on real, messy datasets rather than tidy textbook ones."
                ),
                "weekly_plan": [
                    "Week 1: Core Python and Jupyter notebooks",
                    "Week 2: Pandas selection, filtering, grouping and merging",
                    "Week 3: Handling missing values, dates and text columns",
                    "Week 4: Basic plotting with Matplotlib and Seaborn",
                ],
                "milestone_project": "A cleaned and documented analysis of a public Indian dataset, such as state-wise rainfall or crop yields.",
                "checkpoint": "You're ready to move on when you can take a messy CSV and produce a clean, analysis-ready table.",
                "coach_tip": "Most real data work is cleaning; if it feels slow, you are learning exactly what the job needs.",
                "resources": [
                    {"title": "Kaggle Learn – Python, Pandas and Data Cleaning", "provider": "Kaggle", "url": "https://www.kaggle.com/learn", "type": "course", "cost": "free"},
                    {"title": "Pandas Getting Started", "provider": "pandas", "url": "https://pandas.pydata.org/docs/getting_started/index.html", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "SQL and Data Wrangling",
                "duration": "4 weeks",
                "skill": "SQL",
                "description": (
                    "Learn SELECT, joins, aggregation, subqueries, CTEs and window functions. "
                    "SQL is tested in almost every data interview, so practise until it feels natural."
                ),
                "weekly_plan": [
                    "Week 1: Filtering, sorting and aggregation",
                    "Week 2: Joins and subqueries",
                    "Week 3: CTEs and window functions",
                    "Week 4: Timed interview-style SQL practice",
                ],
                "milestone_project": "A set of SQL queries answering 10 business questions on a sample e-commerce database, published with explanations.",
                "checkpoint": "You're ready to move on when you can write a window function query for ranking or running totals without help.",
                "coach_tip": "Practise SQL a little every day; it is the most reliable skill to get you shortlisted.",
                "resources": [
                    {"title": "SQLBolt Interactive Lessons", "provider": "SQLBolt", "url": "https://sqlbolt.com/", "type": "practice", "cost": "free"},
                    {"title": "SQL Tutorial for Data Analysis (formerly Mode)", "provider": "ThoughtSpot", "url": "https://www.thoughtspot.com/sql-tutorial", "type": "course", "cost": "free"},
                    {"title": "Kaggle Learn – Intro and Advanced SQL", "provider": "Kaggle", "url": "https://www.kaggle.com/learn", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Mathematics Refresher",
                "duration": "3 weeks",
                "skill": "Mathematics",
                "description": (
                    "Refresh the linear algebra and calculus that sit underneath machine learning: vectors, matrices, derivatives and optimisation. "
                    "Aim for intuition you can explain, not proofs."
                ),
                "weekly_plan": [
                    "Week 1: Vectors, matrices and matrix operations",
                    "Week 2: Derivatives, gradients and optimisation",
                    "Week 3: Implement linear regression with gradient descent in NumPy",
                ],
                "milestone_project": "A notebook implementing linear regression from scratch and comparing it with scikit-learn's result.",
                "checkpoint": "You're ready to move on when you can explain how a model 'learns' by minimising a loss.",
                "coach_tip": "Visual explanations help a lot here; it is fine to watch the same concept twice until it clicks.",
                "resources": [
                    {"title": "Essence of Linear Algebra", "provider": "3Blue1Brown", "url": "https://www.3blue1brown.com/topics/linear-algebra", "type": "video", "cost": "free"},
                    {"title": "Mathematics for Machine Learning (book)", "provider": "Deisenroth, Faisal and Ong", "url": "https://mml-book.github.io/", "type": "book", "cost": "free"},
                ],
            },
            {
                "title": "Probability and Inferential Statistics",
                "duration": "5 weeks",
                "skill": "Statistics",
                "description": (
                    "Study distributions, sampling, confidence intervals, hypothesis tests and regression, with a focus on when each is appropriate. "
                    "Learn to design and analyse an A/B test correctly."
                ),
                "weekly_plan": [
                    "Week 1: Descriptive statistics, probability and distributions",
                    "Week 2: Sampling, the central limit theorem and confidence intervals",
                    "Week 3: Hypothesis tests, p-values and common mistakes",
                    "Week 4–5: Regression and A/B test design and analysis",
                ],
                "milestone_project": "A simulated A/B test analysis with sample size calculation, results, confidence intervals and a plain-English recommendation.",
                "checkpoint": "You're ready to move on when you can explain a p-value and a confidence interval correctly to a non-technical friend.",
                "coach_tip": "Statistics is where many candidates are weak, so time spent here genuinely sets you apart.",
                "resources": [
                    {"title": "OpenIntro Statistics", "provider": "OpenIntro", "url": "https://www.openintro.org/book/os/", "type": "book", "cost": "free"},
                    {"title": "Statistics and Probability", "provider": "Khan Academy", "url": "https://www.khanacademy.org/math/statistics-probability", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Machine Learning Modelling",
                "duration": "7 weeks",
                "skill": "Machine Learning",
                "description": (
                    "Learn supervised and unsupervised methods with scikit-learn, including feature engineering, cross-validation and model interpretation. "
                    "Always compare against a simple baseline and check for leakage."
                ),
                "weekly_plan": [
                    "Week 1–2: Linear and logistic regression, trees and evaluation metrics",
                    "Week 3–4: Ensembles (random forests, gradient boosting) and hyperparameter tuning",
                    "Week 5: Clustering and dimensionality reduction",
                    "Week 6–7: Interpretability (feature importance, SHAP) and an end-to-end project",
                ],
                "milestone_project": "A churn or default-risk model with a baseline, tuned model, interpretation of key drivers and a note on limitations.",
                "checkpoint": "You're ready to move on when you can choose a metric that fits the business problem and defend it.",
                "coach_tip": "Explain your model's weaknesses openly in your project write-up; interviewers trust candidates who do.",
                "resources": [
                    {"title": "An Introduction to Statistical Learning (with Python)", "provider": "James, Witten, Hastie, Tibshirani, Taylor", "url": "https://www.statlearning.com/", "type": "book", "cost": "free"},
                    {"title": "Machine Learning Specialization", "provider": "DeepLearning.AI / Stanford on Coursera", "url": "https://www.coursera.org/specializations/machine-learning-introduction", "type": "course", "cost": "free to audit"},
                    {"title": "scikit-learn User Guide", "provider": "scikit-learn", "url": "https://scikit-learn.org/stable/user_guide.html", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Visualisation and Exploratory Analysis",
                "duration": "3 weeks",
                "skill": "Data Analysis",
                "description": (
                    "Learn to explore data systematically and build clear charts and simple interactive dashboards. "
                    "Focus on choosing the right chart and removing clutter."
                ),
                "weekly_plan": [
                    "Week 1: Exploratory analysis checklist and chart selection",
                    "Week 2: Seaborn and Plotly for clear, labelled charts",
                    "Week 3: A small Streamlit dashboard",
                ],
                "milestone_project": "An interactive Streamlit dashboard exploring a public dataset, with three key findings highlighted.",
                "checkpoint": "You're ready to move on when each chart you make answers one clear question and is readable without explanation.",
                "coach_tip": "Show your charts to a friend outside tech; if they understand them, you have done it well.",
                "resources": [
                    {"title": "Kaggle Learn – Data Visualization", "provider": "Kaggle", "url": "https://www.kaggle.com/learn", "type": "course", "cost": "free"},
                    {"title": "Streamlit Documentation", "provider": "Streamlit", "url": "https://docs.streamlit.io/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Communicating Results and Capstone",
                "duration": "4 weeks",
                "skill": "Technical Communication",
                "description": (
                    "Package a complete project: problem statement, data, method, results, limitations and recommendations. "
                    "Practise presenting it in 5 minutes to a non-technical audience."
                ),
                "weekly_plan": [
                    "Week 1–2: Build the capstone analysis and model",
                    "Week 3: Write a blog-style report and a one-page executive summary",
                    "Week 4: Record a short presentation and do mock interviews on the project",
                ],
                "milestone_project": "A published capstone (GitHub plus blog post) that ends with a clear, actionable recommendation backed by evidence.",
                "checkpoint": "You're ready to move on when you can present your project in 5 minutes and answer 'so what should we do?' confidently.",
                "coach_tip": "Clear communication is a skill you build by practising, not a talent you are born with, so rehearse out loud.",
                "resources": [
                    {"title": "Applied Data Science with Python Specialization", "provider": "University of Michigan on Coursera", "url": "https://www.coursera.org/specializations/data-science-python", "type": "course", "cost": "free to audit"},
                    {"title": "Kaggle Competitions and Datasets", "provider": "Kaggle", "url": "https://www.kaggle.com/", "type": "practice", "cost": "free"},
                ],
            },
        ],
    },
    # ─────────────────────────────────────────────────────────────
    "Cloud Engineer": {
        "future_outlook": {
            "summary": (
                "Cloud adoption keeps expanding in India and globally, and most new software is built to run on cloud platforms. "
                "The work is shifting from manually configuring servers to defining infrastructure as code, managing cost and securing complex environments."
            ),
            "demand_trend": "growing",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Demand remains steady for engineers who can build secure, well-automated environments on AWS, Azure or GCP. "
                        "Indian IT services firms and GCCs hire freshers with Linux, networking and a foundational certification, especially if they have hands-on projects."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "AI tools will generate much of the Terraform, Kubernetes configuration and troubleshooting steps. "
                        "Engineers will spend more time on architecture, cost optimisation (FinOps), security, compliance and running AI workloads that need GPUs. "
                        "Platform engineering, where teams build internal self-service platforms for developers, is likely to grow."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "Cloud engineering will likely merge further with platform engineering, security and reliability engineering. "
                        "Routine provisioning becomes largely automated, but designing resilient systems, handling major incidents and making cost and risk trade-offs stay human. "
                        "Deep understanding of networking, operating systems and distributed systems keeps engineers relevant as specific services change."
                    ),
                },
            ],
            "ai_impact": (
                "AI assistants can write infrastructure code, explain errors and suggest fixes, which speeds up routine work. "
                "Architecture decisions, security design, incident leadership and cost governance grow in importance."
            ),
            "automation_exposure": "medium",
            "automation_note": "Provisioning and configuration are increasingly automated, while architecture, security and incident response still need human judgement.",
            "future_proof_skills": [
                "Networking and Linux fundamentals",
                "Cloud architecture and cost optimisation",
                "Security and identity management",
                "Infrastructure as code",
                "Incident response",
            ],
            "sources": [
                {"title": "US BLS Occupational Outlook Handbook: Computer Network Architects", "url": "https://www.bls.gov/ooh/computer-and-information-technology/computer-network-architects.htm"},
                WEF_FOJ_2025,
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Cloud Support / Junior Cloud Engineer", "focus": "Handle provisioning, monitoring and troubleshooting tasks in existing cloud environments."},
            {"stage": "2–4 years", "title": "Cloud Engineer", "focus": "Build and automate infrastructure for applications using infrastructure as code."},
            {"stage": "4–7 years", "title": "Senior Cloud Engineer / Platform Engineer", "focus": "Design multi-account, secure, cost-efficient environments and internal platforms."},
            {"stage": "7–10 years", "title": "Cloud Architect", "focus": "Own the cloud architecture strategy for large systems or multiple clients."},
            {"stage": "10+ years", "title": "Principal Architect / Head of Cloud and Infrastructure", "focus": "Set infrastructure direction, governance and budgets across an organisation."},
        ],
        "roadmap": [
            {
                "title": "Linux Fundamentals and Shell Scripting",
                "duration": "4 weeks",
                "skill": "Linux Administration",
                "description": (
                    "Get comfortable on the Linux command line: files, permissions, processes, services, package management and Bash scripting. "
                    "Most cloud servers run Linux, so this is non-negotiable."
                ),
                "weekly_plan": [
                    "Week 1: Navigation, files, permissions and users",
                    "Week 2: Processes, services (systemd) and logs",
                    "Week 3: Bash scripting and cron jobs",
                    "Week 4: SSH, package managers and a small automation script",
                ],
                "milestone_project": "A Bash script that sets up a fresh Linux VM with users, a firewall and a web server, with logs.",
                "checkpoint": "You're ready to move on when you can debug why a service is not starting using logs and systemctl.",
                "coach_tip": "Install Linux in a VM or WSL and use it daily; comfort comes from repetition, not reading.",
                "resources": [
                    {"title": "Linux Journey", "provider": "LabEx", "url": "https://labex.io/linuxjourney", "type": "course", "cost": "free"},
                    {"title": "OverTheWire: Bandit", "provider": "OverTheWire", "url": "https://overthewire.org/wargames/bandit/", "type": "practice", "cost": "free"},
                ],
            },
            {
                "title": "Networking Essentials",
                "duration": "3 weeks",
                "skill": "Networking",
                "description": (
                    "Learn IP addressing, subnetting, DNS, HTTP/HTTPS, TLS, load balancers and firewalls. "
                    "These concepts map directly onto cloud VPCs, security groups and routing."
                ),
                "weekly_plan": [
                    "Week 1: OSI and TCP/IP models, IP addressing and subnetting",
                    "Week 2: DNS, HTTP, TLS and load balancing",
                    "Week 3: Firewalls, NAT and troubleshooting with ping, dig and curl",
                ],
                "milestone_project": "A written network diagram and subnet plan for a small company, with public and private subnets and firewall rules.",
                "checkpoint": "You're ready to move on when you can calculate subnets and explain what happens when you type a URL into a browser.",
                "coach_tip": "Networking questions come up in almost every cloud interview, so revisit these notes often.",
                "resources": [
                    {"title": "Cloudflare Learning Center", "provider": "Cloudflare", "url": "https://www.cloudflare.com/learning/", "type": "docs", "cost": "free"},
                    {"title": "Networking courses (Networking Basics)", "provider": "Cisco Networking Academy", "url": "https://www.netacad.com/", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Cloud Computing Foundations",
                "duration": "3 weeks",
                "skill": "Cloud Computing",
                "description": (
                    "Understand cloud service models, regions, pricing, shared responsibility and core services for compute, storage and databases. "
                    "Prepare for a foundational certification such as AWS Cloud Practitioner or Azure AZ-900."
                ),
                "weekly_plan": [
                    "Week 1: IaaS, PaaS, SaaS, regions and the shared responsibility model",
                    "Week 2: Core compute, storage and database services, pricing and free tiers",
                    "Week 3: Practice exams for a foundational certification",
                ],
                "milestone_project": "Host a static portfolio site on cloud object storage with a CDN and a custom domain, and document monthly cost.",
                "checkpoint": "You're ready to move on when you can explain which cloud service fits a given use case and estimate its cost.",
                "coach_tip": "Set a billing alert on day one; every cloud learner has a story about a surprise bill.",
                "resources": [
                    {"title": "AWS Skill Builder", "provider": "Amazon Web Services", "url": "https://skillbuilder.aws/", "type": "course", "cost": "free"},
                    {"title": "Microsoft Learn – Azure Fundamentals", "provider": "Microsoft", "url": "https://learn.microsoft.com/en-us/training/", "type": "course", "cost": "free"},
                    {"title": "Google Cloud Training", "provider": "Google Cloud", "url": "https://cloud.google.com/learn/training", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Core AWS / GCP Architecture",
                "duration": "6 weeks",
                "skill": "AWS / GCP Cloud Architecture",
                "description": (
                    "Design and build real architectures: VPCs, IAM, virtual machines, managed databases, load balancers, object storage and serverless functions. "
                    "Learn the Well-Architected principles of reliability, security, cost and performance."
                ),
                "weekly_plan": [
                    "Week 1–2: VPC design, IAM users, roles and policies",
                    "Week 3–4: Compute, load balancing, autoscaling and managed databases",
                    "Week 5: Serverless functions, queues and event-driven patterns",
                    "Week 6: Well-Architected review of your own design",
                ],
                "milestone_project": "A three-tier web application on AWS or GCP with a load balancer, autoscaling group, private database and least-privilege IAM.",
                "checkpoint": "You're ready to move on when you can design a highly available architecture and explain its failure modes.",
                "coach_tip": "Draw your architecture before you build it; a clear diagram is also a strong addition to your resume.",
                "resources": [
                    {"title": "AWS Well-Architected Framework", "provider": "Amazon Web Services", "url": "https://aws.amazon.com/architecture/well-architected/", "type": "docs", "cost": "free"},
                    {"title": "AWS Skill Builder", "provider": "Amazon Web Services", "url": "https://skillbuilder.aws/", "type": "course", "cost": "free"},
                    {"title": "Google Skills (formerly Cloud Skills Boost)", "provider": "Google Cloud", "url": "https://www.skills.google/", "type": "practice", "cost": "free"},
                ],
            },
            {
                "title": "Docker and Kubernetes",
                "duration": "6 weeks",
                "skill": "Kubernetes Orchestration",
                "description": (
                    "Containerise applications with Docker, then deploy and manage them on Kubernetes using deployments, services, ingress and config maps. "
                    "Learn how scaling, rolling updates and health checks work in practice."
                ),
                "weekly_plan": [
                    "Week 1–2: Docker images, multi-stage builds and Docker Compose",
                    "Week 3–4: Kubernetes pods, deployments, services and ingress",
                    "Week 5: ConfigMaps, secrets, probes and autoscaling",
                    "Week 6: Helm charts and deploying to a managed cluster",
                ],
                "milestone_project": "A multi-service application running on a Kubernetes cluster with autoscaling, health checks and a Helm chart.",
                "checkpoint": "You're ready to move on when you can deploy, scale and roll back an application on Kubernetes and debug a crashing pod.",
                "coach_tip": "Local tools like kind or minikube let you practise Kubernetes for free, so you do not need a paid cluster.",
                "resources": [
                    {"title": "Docker Get Started Guide", "provider": "Docker", "url": "https://docs.docker.com/get-started/", "type": "docs", "cost": "free"},
                    {"title": "Kubernetes Tutorials", "provider": "kubernetes.io", "url": "https://kubernetes.io/docs/tutorials/", "type": "docs", "cost": "free"},
                    {"title": "Kubernetes the Hard Way", "provider": "Kelsey Hightower (GitHub)", "url": "https://github.com/kelseyhightower/kubernetes-the-hard-way", "type": "practice", "cost": "free"},
                ],
            },
            {
                "title": "Infrastructure as Code with Terraform",
                "duration": "4 weeks",
                "skill": "Terraform (IaC)",
                "description": (
                    "Define cloud infrastructure in Terraform, manage state safely and organise code into reusable modules. "
                    "Rebuild your earlier architecture entirely from code."
                ),
                "weekly_plan": [
                    "Week 1: Providers, resources, variables and outputs",
                    "Week 2: Remote state, locking and workspaces",
                    "Week 3: Modules and environment separation (dev and prod)",
                    "Week 4: Recreate your three-tier architecture in Terraform",
                ],
                "milestone_project": "A Terraform repository that provisions your full three-tier architecture from scratch with one command and tears it down cleanly.",
                "checkpoint": "You're ready to move on when you can destroy and recreate your environment reliably from code alone.",
                "coach_tip": "Always run terraform destroy on practice environments; your future self and your wallet will thank you.",
                "resources": [
                    {"title": "Terraform Tutorials", "provider": "HashiCorp", "url": "https://developer.hashicorp.com/terraform/tutorials", "type": "course", "cost": "free"},
                    {"title": "Terraform Documentation", "provider": "HashiCorp", "url": "https://developer.hashicorp.com/terraform/docs", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "CI/CD, Observability and Capstone",
                "duration": "4 weeks",
                "skill": "CI/CD Automation",
                "description": (
                    "Automate testing and deployment with GitHub Actions, and add monitoring, logging and alerts. "
                    "Tie everything together into one capstone you can demo in interviews."
                ),
                "weekly_plan": [
                    "Week 1: GitHub Actions pipelines for build, test and deploy",
                    "Week 2: Prometheus and Grafana, or the cloud provider's monitoring tools",
                    "Week 3: Alerts, dashboards and a simulated incident",
                    "Week 4: Capstone documentation and a cost report",
                ],
                "milestone_project": "A capstone where a code push automatically builds, tests and deploys to your Terraform-managed cloud environment, with dashboards and alerts.",
                "checkpoint": "You're ready to move on when you can walk an interviewer through your pipeline and explain what happens when a deployment fails.",
                "coach_tip": "Write a short post-mortem for your simulated incident; it shows maturity that many freshers do not demonstrate.",
                "resources": [
                    {"title": "GitHub Actions Documentation", "provider": "GitHub", "url": "https://docs.github.com/en/actions", "type": "docs", "cost": "free"},
                    {"title": "Prometheus Overview", "provider": "Prometheus", "url": "https://prometheus.io/docs/introduction/overview/", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
    # ─────────────────────────────────────────────────────────────
    "DevOps Engineer": {
        "future_outlook": {
            "summary": (
                "DevOps practices are now standard in most software teams, and demand continues for engineers who can automate delivery and keep systems reliable. "
                "The role is evolving into platform engineering and site reliability engineering, with more focus on developer experience and security."
            ),
            "demand_trend": "growing",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Companies need people who can build CI/CD pipelines, manage containers and keep production stable. "
                        "In India, many freshers enter DevOps via support or cloud roles, so Linux skills and hands-on projects help you stand out."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "AI tools will write pipeline configuration, suggest fixes for failed builds and help triage alerts. "
                        "The job shifts towards designing internal developer platforms, securing the software supply chain and improving reliability using service-level objectives. "
                        "Running AI and ML workloads in production adds new infrastructure challenges."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "'DevOps engineer' as a title may fade as the practices become part of every engineering role, with specialists moving into platform, reliability and security engineering. "
                        "Automated remediation will handle many routine incidents, but humans will still lead major outages, design resilient systems and decide trade-offs between speed and risk. "
                        "Systems thinking, deep troubleshooting skills and clear incident communication keep people valuable."
                    ),
                },
            ],
            "ai_impact": (
                "AI can already generate CI/CD configuration, Dockerfiles and scripts, and it is starting to help with alert triage. "
                "Reliability engineering, system design, security of the delivery pipeline and incident leadership grow in value."
            ),
            "automation_exposure": "medium",
            "automation_note": "Much configuration and scripting is automatable, but reliability design and incident judgement are hard to automate.",
            "future_proof_skills": [
                "Linux and troubleshooting",
                "Platform engineering",
                "Site reliability engineering (SLOs, incident response)",
                "Software supply chain security",
                "Scripting and automation",
            ],
            "sources": [
                {"title": "Google SRE Books", "url": "https://sre.google/books/"},
                WEF_FOJ_2025,
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Junior DevOps Engineer / Build and Release Engineer", "focus": "Maintain pipelines, handle deployments and learn to troubleshoot production issues."},
            {"stage": "2–4 years", "title": "DevOps Engineer", "focus": "Design CI/CD, container platforms and monitoring for multiple services."},
            {"stage": "4–7 years", "title": "Senior DevOps / Site Reliability Engineer", "focus": "Own reliability targets, lead incident response and automate at scale."},
            {"stage": "7–10 years", "title": "Staff SRE / Platform Engineering Lead", "focus": "Build internal developer platforms and set reliability standards across teams."},
            {"stage": "10+ years", "title": "Head of Platform / Director of Infrastructure", "focus": "Lead infrastructure strategy, reliability culture and platform teams."},
        ],
        "roadmap": [
            {
                "title": "Linux and Bash Scripting",
                "duration": "4 weeks",
                "skill": "Linux Administration",
                "description": (
                    "Learn the Linux command line, permissions, processes, services, logs and networking commands, and write Bash scripts to automate tasks. "
                    "Nearly every DevOps task involves Linux."
                ),
                "weekly_plan": [
                    "Week 1: Files, permissions, users and package management",
                    "Week 2: Processes, systemd services and log analysis",
                    "Week 3: Bash scripting with loops, conditions and functions",
                    "Week 4: SSH, cron and networking tools (ss, curl, dig)",
                ],
                "milestone_project": "A Bash script that checks server health (disk, memory, services) and sends a summary report.",
                "checkpoint": "You're ready to move on when you can diagnose a failing service from its logs using only the terminal.",
                "coach_tip": "Use Linux as your daily environment for a month; it is the fastest way to become comfortable.",
                "resources": [
                    {"title": "Linux Journey", "provider": "LabEx", "url": "https://labex.io/linuxjourney", "type": "course", "cost": "free"},
                    {"title": "OverTheWire: Bandit", "provider": "OverTheWire", "url": "https://overthewire.org/wargames/bandit/", "type": "practice", "cost": "free"},
                ],
            },
            {
                "title": "Python for Automation",
                "duration": "3 weeks",
                "skill": "Python",
                "description": (
                    "Use Python for tasks that outgrow Bash: calling APIs, parsing logs and JSON, and writing small command-line tools. "
                    "Keep scripts readable and tested."
                ),
                "weekly_plan": [
                    "Week 1: Python basics, files and JSON",
                    "Week 2: Calling REST APIs and handling errors",
                    "Week 3: Building a small CLI tool with argparse and tests",
                ],
                "milestone_project": "A Python CLI that parses web server logs and reports error rates and slowest endpoints.",
                "checkpoint": "You're ready to move on when you can write a Python script that talks to an API and handles failures gracefully.",
                "coach_tip": "Automate a boring task from your own life; personal projects keep motivation high.",
                "resources": [
                    {"title": "Automate the Boring Stuff with Python", "provider": "Al Sweigart", "url": "https://automatetheboringstuff.com/", "type": "book", "cost": "free"},
                    {"title": "The Python Tutorial", "provider": "Python.org", "url": "https://docs.python.org/3/tutorial/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Git Workflows",
                "duration": "2 weeks",
                "skill": "Git",
                "description": (
                    "Master branching, merging, rebasing, tags and pull request workflows, including trunk-based development and semantic versioning. "
                    "Git is the trigger for almost every automated pipeline."
                ),
                "weekly_plan": [
                    "Week 1 (first half): Branching, merging and resolving conflicts",
                    "Week 1 (second half): Rebasing, cherry-picking and recovering with reflog",
                    "Week 2: Tags, semantic versioning, hooks and branch protection rules",
                ],
                "milestone_project": "A GitHub repository with protected branches, pull request templates and tagged releases.",
                "checkpoint": "You're ready to move on when you can recover from a bad merge or accidental commit calmly.",
                "coach_tip": "Everyone breaks Git history at some point; learning to recover is part of the skill.",
                "resources": [
                    {"title": "Learn Git Branching", "provider": "learngitbranching.js.org", "url": "https://learngitbranching.js.org/", "type": "practice", "cost": "free"},
                    {"title": "Pro Git Book", "provider": "git-scm.com", "url": "https://git-scm.com/book/en/v2", "type": "book", "cost": "free"},
                ],
            },
            {
                "title": "Docker and Containerisation",
                "duration": "5 weeks",
                "skill": "Docker & Containerization",
                "description": (
                    "Build efficient, secure Docker images, use multi-stage builds and run multi-container apps with Docker Compose. "
                    "Learn image scanning and why small images matter."
                ),
                "weekly_plan": [
                    "Week 1–2: Images, containers, volumes and networking",
                    "Week 3: Multi-stage builds and image size optimisation",
                    "Week 4: Docker Compose for multi-service apps",
                    "Week 5: Image scanning and container security basics",
                ],
                "milestone_project": "A web app, database and cache running together with Docker Compose, with optimised and scanned images.",
                "checkpoint": "You're ready to move on when you can containerise an unfamiliar app and explain each line of its Dockerfile.",
                "coach_tip": "Read other people's Dockerfiles on GitHub; you learn a lot from seeing good and bad examples.",
                "resources": [
                    {"title": "Docker Get Started Guide", "provider": "Docker", "url": "https://docs.docker.com/get-started/", "type": "docs", "cost": "free"},
                    {"title": "DevOps Roadmap", "provider": "roadmap.sh", "url": "https://roadmap.sh/devops", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "CI/CD Pipelines",
                "duration": "5 weeks",
                "skill": "CI/CD Automation",
                "description": (
                    "Build pipelines that lint, test, build images and deploy automatically using GitHub Actions or GitLab CI. "
                    "Add caching, secrets handling and environment-based approvals."
                ),
                "weekly_plan": [
                    "Week 1–2: Workflows, jobs, triggers and running tests",
                    "Week 3: Building and pushing Docker images from CI",
                    "Week 4: Secrets, environments and deployment approvals",
                    "Week 5: Caching, matrix builds and speeding up pipelines",
                ],
                "milestone_project": "A pipeline that tests, builds and deploys your Compose app to a cloud VM on every merge to main.",
                "checkpoint": "You're ready to move on when a teammate can merge code and have it deployed safely without any manual steps.",
                "coach_tip": "Keep a notes file of every pipeline error you fix; it becomes your personal troubleshooting guide.",
                "resources": [
                    {"title": "GitHub Actions Documentation", "provider": "GitHub", "url": "https://docs.github.com/en/actions", "type": "docs", "cost": "free"},
                    {"title": "GitLab CI/CD Documentation", "provider": "GitLab", "url": "https://docs.gitlab.com/ci/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Kubernetes and GitOps",
                "duration": "6 weeks",
                "skill": "Kubernetes Orchestration",
                "description": (
                    "Deploy applications on Kubernetes, package them with Helm and manage deployments declaratively with Argo CD. "
                    "Learn rolling updates, rollbacks, secrets and autoscaling."
                ),
                "weekly_plan": [
                    "Week 1–2: Pods, deployments, services and ingress on a local cluster",
                    "Week 3: ConfigMaps, secrets, probes and resource limits",
                    "Week 4: Helm charts",
                    "Week 5–6: GitOps with Argo CD and rollback practice",
                ],
                "milestone_project": "A GitOps setup where changing a Helm values file in Git automatically updates the app running on Kubernetes.",
                "checkpoint": "You're ready to move on when you can deploy, roll back and debug an application on Kubernetes confidently.",
                "coach_tip": "Kubernetes feels overwhelming at first for everyone; focus on a few core objects before exploring the rest.",
                "resources": [
                    {"title": "Kubernetes Tutorials", "provider": "kubernetes.io", "url": "https://kubernetes.io/docs/tutorials/", "type": "docs", "cost": "free"},
                    {"title": "Argo CD Documentation", "provider": "Argo Project", "url": "https://argo-cd.readthedocs.io/en/stable/", "type": "docs", "cost": "free"},
                    {"title": "Helm Documentation", "provider": "Helm", "url": "https://helm.sh/docs/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Infrastructure as Code and Reliability Capstone",
                "duration": "4 weeks",
                "skill": "DevOps",
                "description": (
                    "Provision infrastructure with Terraform, add monitoring and alerts, define service-level objectives and practise incident response. "
                    "Combine everything into a capstone that shows the full DevOps lifecycle."
                ),
                "weekly_plan": [
                    "Week 1: Terraform basics for your cloud environment",
                    "Week 2: Prometheus, Grafana and alerting",
                    "Week 3: SLOs, error budgets and a simulated incident with a post-mortem",
                    "Week 4: Capstone documentation and demo video",
                ],
                "milestone_project": "An end-to-end project: Terraform-provisioned infrastructure, GitOps deployments, dashboards, alerts and a written post-mortem.",
                "checkpoint": "You're ready to move on when you can explain how your system is deployed, monitored and recovered after failure.",
                "coach_tip": "Interviewers love hearing how you handled a failure, so document your mistakes and fixes honestly.",
                "resources": [
                    {"title": "Terraform Tutorials", "provider": "HashiCorp", "url": "https://developer.hashicorp.com/terraform/tutorials", "type": "course", "cost": "free"},
                    {"title": "Site Reliability Engineering books", "provider": "Google", "url": "https://sre.google/books/", "type": "book", "cost": "free"},
                    {"title": "Prometheus Overview", "provider": "Prometheus", "url": "https://prometheus.io/docs/introduction/overview/", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
    # ─────────────────────────────────────────────────────────────
    "Cybersecurity Analyst": {
        "future_outlook": {
            "summary": (
                "Cybersecurity is one of the most consistently in-demand technology fields, driven by rising attacks, regulation and digitisation "
                "(US BLS projects about 33% growth for information security analysts, 2023–33). "
                "In India, CERT-In directions and the Digital Personal Data Protection Act increase the need for skilled defenders."
            ),
            "demand_trend": "strong growth",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Security operations centres (SOCs), managed security providers and GCCs continue hiring analysts. "
                        "Entry roles often involve alert triage and vulnerability management, and hands-on lab experience plus a certification such as Security+ helps freshers get shortlisted."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "AI will automate much of first-level alert triage and log analysis, while attackers also use AI to scale phishing and find vulnerabilities. "
                        "Analysts will spend more time on threat hunting, investigating complex incidents, cloud and identity security, and securing AI systems themselves."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "Security will be built into every engineering and business function, with specialists focusing on adversarial thinking, incident command, risk and governance. "
                        "Because attackers adapt continuously, human creativity and judgement stay essential even as tools improve. "
                        "People who understand systems deeply, keep learning and can explain risk to leaders will remain in demand."
                    ),
                },
            ],
            "ai_impact": (
                "AI tools increasingly summarise alerts, correlate logs and draft incident reports, reducing repetitive Tier-1 work. "
                "Investigation, threat hunting, security architecture and understanding attacker behaviour grow in value."
            ),
            "automation_exposure": "medium",
            "automation_note": "Routine alert triage is being automated, but investigating novel attacks and managing risk require human judgement.",
            "future_proof_skills": [
                "Networking and operating system internals",
                "Incident response and threat hunting",
                "Cloud and identity security",
                "Security of AI systems",
                "Risk communication",
            ],
            "sources": [
                {"title": "US BLS Occupational Outlook Handbook: Information Security Analysts", "url": "https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm"},
                {"title": "CERT-In (Indian Computer Emergency Response Team)", "url": "https://www.cert-in.org.in/"},
                WEF_FOJ_2025,
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "SOC Analyst (Tier 1) / Junior Security Analyst", "focus": "Monitor alerts, triage incidents and follow response playbooks."},
            {"stage": "2–4 years", "title": "Security Analyst (Tier 2) / Penetration Tester", "focus": "Investigate incidents in depth or perform application and network security testing."},
            {"stage": "4–7 years", "title": "Senior Security Engineer / Threat Hunter", "focus": "Design detections, lead investigations and harden architectures."},
            {"stage": "7–10 years", "title": "Security Architect / Red Team or SOC Lead", "focus": "Design security across systems and lead specialised security teams."},
            {"stage": "10+ years", "title": "Head of Security / CISO", "focus": "Own the organisation's security strategy, risk posture and compliance."},
        ],
        "roadmap": [
            {
                "title": "Networking and Protocol Analysis",
                "duration": "5 weeks",
                "skill": "Networking",
                "description": (
                    "Learn TCP/IP, subnetting, DNS, HTTP, TLS and common ports, and inspect real traffic with Wireshark. "
                    "You cannot defend a network you do not understand."
                ),
                "weekly_plan": [
                    "Week 1–2: OSI and TCP/IP models, IP addressing and subnetting",
                    "Week 3: DNS, HTTP, TLS and common protocols",
                    "Week 4: Packet capture and analysis with Wireshark",
                    "Week 5: Firewalls, NAT and VPN basics",
                ],
                "milestone_project": "A written analysis of a packet capture identifying normal traffic, a DNS lookup, a TLS handshake and one suspicious pattern.",
                "checkpoint": "You're ready to move on when you can read a packet capture and explain what each conversation is doing.",
                "coach_tip": "Security builds on fundamentals; resist jumping straight to hacking tools before networking feels solid.",
                "resources": [
                    {"title": "Cisco Networking Academy", "provider": "Cisco", "url": "https://www.netacad.com/", "type": "course", "cost": "free"},
                    {"title": "Wireshark Documentation", "provider": "Wireshark", "url": "https://www.wireshark.org/docs/", "type": "docs", "cost": "free"},
                    {"title": "CompTIA Network+ and Security+ training videos", "provider": "Professor Messer", "url": "https://www.professormesser.com/", "type": "video", "cost": "free"},
                ],
            },
            {
                "title": "Linux Fundamentals and Hardening",
                "duration": "4 weeks",
                "skill": "Linux Administration",
                "description": (
                    "Become comfortable with the Linux command line, permissions, services and logs, then learn to harden a server. "
                    "Most security tools and servers you will work with run Linux."
                ),
                "weekly_plan": [
                    "Week 1: Command line, files, users and permissions",
                    "Week 2: Services, processes and log files",
                    "Week 3: SSH hardening, firewalls (ufw/iptables) and updates",
                    "Week 4: OverTheWire Bandit levels",
                ],
                "milestone_project": "A hardening checklist and script applied to a fresh Linux VM, with before-and-after scan results.",
                "checkpoint": "You're ready to move on when you can find suspicious login attempts in logs and lock down SSH access.",
                "coach_tip": "Practise only on your own machines and legal labs; ethics and legality are part of being a security professional.",
                "resources": [
                    {"title": "OverTheWire: Bandit", "provider": "OverTheWire", "url": "https://overthewire.org/wargames/bandit/", "type": "practice", "cost": "free"},
                    {"title": "Linux Journey", "provider": "LabEx", "url": "https://labex.io/linuxjourney", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Security Fundamentals and Cryptography",
                "duration": "4 weeks",
                "skill": "Cryptography & Encryption",
                "description": (
                    "Learn the CIA triad, authentication, common attack types, and how hashing, symmetric and asymmetric encryption, and certificates work. "
                    "This forms the base for certifications like CompTIA Security+."
                ),
                "weekly_plan": [
                    "Week 1: Core security concepts, threats and controls",
                    "Week 2: Hashing, symmetric and asymmetric encryption",
                    "Week 3: PKI, certificates and TLS",
                    "Week 4: Security+ style practice questions",
                ],
                "milestone_project": "A small Python tool that demonstrates password hashing with salts and file encryption, with a write-up of what can go wrong.",
                "checkpoint": "You're ready to move on when you can explain how HTTPS protects data and why passwords must be hashed, not encrypted.",
                "coach_tip": "Explain each concept in your own words in a notebook; teaching yourself is the best revision method.",
                "resources": [
                    {"title": "Cryptography I (Stanford)", "provider": "Coursera", "url": "https://www.coursera.org/learn/crypto", "type": "course", "cost": "free to audit"},
                    {"title": "CompTIA Security+ training videos", "provider": "Professor Messer", "url": "https://www.professormesser.com/", "type": "video", "cost": "free"},
                ],
            },
            {
                "title": "Web Application Security and Ethical Hacking",
                "duration": "6 weeks",
                "skill": "Ethical Hacking & Pen Testing",
                "description": (
                    "Study the OWASP Top 10 and practise finding and fixing vulnerabilities like SQL injection, XSS and broken access control in legal labs. "
                    "Learn Burp Suite and how to write a clear vulnerability report."
                ),
                "weekly_plan": [
                    "Week 1–2: OWASP Top 10 and Burp Suite basics",
                    "Week 3–4: PortSwigger labs on injection, XSS and access control",
                    "Week 5: TryHackMe beginner pentesting rooms",
                    "Week 6: Write professional reports for your findings",
                ],
                "milestone_project": "A penetration test report on an intentionally vulnerable app (such as OWASP Juice Shop) with findings, severity and fixes.",
                "checkpoint": "You're ready to move on when you can find, exploit in a lab and explain the fix for common web vulnerabilities.",
                "coach_tip": "Write-ups of your lab work are a strong portfolio; post them on a blog or GitHub as you go.",
                "resources": [
                    {"title": "Web Security Academy", "provider": "PortSwigger", "url": "https://portswigger.net/web-security", "type": "practice", "cost": "free"},
                    {"title": "OWASP Top Ten", "provider": "OWASP", "url": "https://owasp.org/www-project-top-ten/", "type": "docs", "cost": "free"},
                    {"title": "TryHackMe", "provider": "TryHackMe", "url": "https://tryhackme.com/", "type": "practice", "cost": "free"},
                ],
            },
            {
                "title": "SIEM, SOC Analysis and Threat Hunting",
                "duration": "5 weeks",
                "skill": "SIEM & Threat Hunting",
                "description": (
                    "Learn how SOCs collect and correlate logs in a SIEM, write detection rules and triage alerts. "
                    "Practise investigating simulated incidents and mapping them to MITRE ATT&CK."
                ),
                "weekly_plan": [
                    "Week 1: Log sources, SIEM concepts and the MITRE ATT&CK framework",
                    "Week 2–3: Hands-on SIEM (Splunk or Elastic) searches and dashboards",
                    "Week 4: Writing and tuning detection rules",
                    "Week 5: Investigating simulated incidents end to end",
                ],
                "milestone_project": "A home SOC lab that ingests logs from two machines, detects a simulated brute-force attack and documents the investigation.",
                "checkpoint": "You're ready to move on when you can take an alert, investigate it and decide whether it is a true or false positive with evidence.",
                "coach_tip": "SOC work rewards patience and careful notes; build that habit now and it will carry your career.",
                "resources": [
                    {"title": "MITRE ATT&CK", "provider": "MITRE", "url": "https://attack.mitre.org/", "type": "docs", "cost": "free"},
                    {"title": "Splunk Training", "provider": "Splunk", "url": "https://www.splunk.com/en_us/training.html", "type": "course", "cost": "free"},
                    {"title": "TryHackMe SOC Level 1 path", "provider": "TryHackMe", "url": "https://tryhackme.com/", "type": "practice", "cost": "paid"},
                ],
            },
            {
                "title": "Zero Trust, Identity and Certification Prep",
                "duration": "4 weeks",
                "skill": "Zero Trust Architecture",
                "description": (
                    "Learn identity-based access, multi-factor authentication, least privilege, network segmentation and endpoint protection under a Zero Trust model. "
                    "Use this step to prepare for an entry-level certification."
                ),
                "weekly_plan": [
                    "Week 1: Zero Trust principles (NIST SP 800-207)",
                    "Week 2: Identity, MFA, least privilege and cloud IAM",
                    "Week 3: Endpoint detection and segmentation",
                    "Week 4: Mock exams and revision",
                ],
                "milestone_project": "A Zero Trust design document for a small college network, covering identity, device checks and segmentation.",
                "checkpoint": "You're ready to move on when you can explain why 'trust nothing by default' changes how access is granted.",
                "coach_tip": "Certifications help with shortlisting in India, but pair them with lab work so you can talk confidently in interviews.",
                "resources": [
                    {"title": "NIST SP 800-207: Zero Trust Architecture", "provider": "NIST", "url": "https://csrc.nist.gov/pubs/sp/800/207/final", "type": "docs", "cost": "free"},
                    {"title": "Microsoft Learn – Security, Compliance and Identity", "provider": "Microsoft", "url": "https://learn.microsoft.com/en-us/training/", "type": "course", "cost": "free"},
                    {"title": "CompTIA Security+", "provider": "CompTIA", "url": "https://www.comptia.org/", "type": "course", "cost": "paid"},
                ],
            },
        ],
    },
    # ─────────────────────────────────────────────────────────────
    "UI/UX Designer": {
        "future_outlook": {
            "summary": (
                "Digital products keep multiplying, so design remains important, but the field is shifting as AI tools generate layouts and visuals quickly "
                "(US BLS projects about 8% growth for web developers and digital designers, 2023–33). "
                "Designers who combine research, product thinking and accessibility will be in a stronger position than those focused only on visuals."
            ),
            "demand_trend": "shifting",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Entry-level design hiring in India is competitive, and a strong case-study portfolio matters more than certificates. "
                        "AI tools already speed up wireframes, copy and visual exploration, so employers expect designers to use them while showing clear reasoning."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Much production UI work, such as screen variations and component layouts, will be generated from design systems. "
                        "Designers will spend more time on user research, defining problems, designing AI-powered experiences and ensuring accessibility and trust. "
                        "Understanding frontend code and product metrics becomes increasingly useful."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "The role is likely to merge with product strategy, becoming closer to product design leadership where designers decide what experience should exist and why. "
                        "Interfaces may become more conversational, voice-based and adaptive, which needs designers who understand human behaviour deeply. "
                        "Empathy, research skills, ethical judgement and the ability to align teams around a vision stay human."
                    ),
                },
            ],
            "ai_impact": (
                "AI can generate mockups, icons and layout variations in seconds, which reduces demand for purely visual production work. "
                "User research, problem framing, interaction design for AI products and accessibility grow in value."
            ),
            "automation_exposure": "medium",
            "automation_note": "Visual production is increasingly automated, but understanding users and deciding what to build still needs people.",
            "future_proof_skills": [
                "User research and synthesis",
                "Interaction design for AI products",
                "Accessibility (WCAG)",
                "Design systems",
                "Product thinking and metrics",
                "Basic frontend literacy",
            ],
            "sources": [
                {"title": "US BLS Occupational Outlook Handbook: Web Developers and Digital Designers", "url": "https://www.bls.gov/ooh/computer-and-information-technology/web-developers.htm"},
                WEF_FOJ_2025,
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Junior UI/UX Designer / Design Intern", "focus": "Create wireframes and screens within an existing design system and support research."},
            {"stage": "2–4 years", "title": "Product Designer", "focus": "Own features end to end, from research and flows to high-fidelity designs and handoff."},
            {"stage": "4–7 years", "title": "Senior Product Designer", "focus": "Lead design for a product area, run research and mentor junior designers."},
            {"stage": "7–10 years", "title": "Lead Designer / Design Systems Lead / Design Manager", "focus": "Set design direction across teams or manage a design team."},
            {"stage": "10+ years", "title": "Head of Design / Design Director or Founder", "focus": "Shape product experience strategy and design culture across the organisation."},
        ],
        "roadmap": [
            {
                "title": "Design Principles and Visual Hierarchy",
                "duration": "4 weeks",
                "skill": "Design",
                "description": (
                    "Learn typography, colour, contrast, spacing, grids and visual hierarchy. "
                    "Study well-designed apps and recreate screens to train your eye."
                ),
                "weekly_plan": [
                    "Week 1: Typography, spacing and alignment",
                    "Week 2: Colour, contrast and accessibility basics",
                    "Week 3: Grids, layout and visual hierarchy",
                    "Week 4: Recreate three screens from apps you use daily",
                ],
                "milestone_project": "A redesign of one screen from a popular Indian app, with a short note explaining each design decision.",
                "checkpoint": "You're ready to move on when you can explain why one layout is clearer than another using design principles.",
                "coach_tip": "Copying great work for practice is how most designers learn; just be clear it is a study, not your original product.",
                "resources": [
                    {"title": "Laws of UX", "provider": "Jon Yablonski", "url": "https://lawsofux.com/", "type": "docs", "cost": "free"},
                    {"title": "Refactoring UI", "provider": "Adam Wathan and Steve Schoger", "url": "https://www.refactoringui.com/", "type": "book", "cost": "paid"},
                    {"title": "Web Accessibility Fundamentals", "provider": "W3C WAI", "url": "https://www.w3.org/WAI/fundamentals/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Figma and Design Systems",
                "duration": "5 weeks",
                "skill": "Figma & Design Systems",
                "description": (
                    "Master Figma: frames, auto layout, components, variants, variables and styles. "
                    "Build a small design system and use it consistently across screens."
                ),
                "weekly_plan": [
                    "Week 1: Figma basics, frames and auto layout",
                    "Week 2: Components, variants and instances",
                    "Week 3: Variables, styles and design tokens",
                    "Week 4–5: Build a mini design system and a set of screens using it",
                ],
                "milestone_project": "A published Figma design system with colours, type scale, buttons, inputs and cards, used in a 5-screen app.",
                "checkpoint": "You're ready to move on when changing one component updates every screen correctly.",
                "coach_tip": "Name your layers and components clearly from day one; developers and interviewers notice tidy files.",
                "resources": [
                    {"title": "Figma Help Center and tutorials", "provider": "Figma", "url": "https://help.figma.com/hc/en-us", "type": "docs", "cost": "free"},
                    {"title": "Figma Resource Library", "provider": "Figma", "url": "https://www.figma.com/resource-library/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "User Research and Usability Testing",
                "duration": "5 weeks",
                "skill": "User Research & Usability",
                "description": (
                    "Learn to plan user interviews, write unbiased questions, synthesise findings and run usability tests. "
                    "Research is what separates a designer from someone who only makes screens look nice."
                ),
                "weekly_plan": [
                    "Week 1: Research goals, interview guides and recruiting participants",
                    "Week 2: Conducting 5 interviews with real students or users",
                    "Week 3: Affinity mapping, personas and journey maps",
                    "Week 4–5: Usability testing a prototype and reporting findings",
                ],
                "milestone_project": "A research report from five real interviews and a usability test, with prioritised problems and recommendations.",
                "checkpoint": "You're ready to move on when you can turn raw interview notes into clear, evidence-backed insights.",
                "coach_tip": "Talking to strangers feels awkward at first; start with classmates and family, and it gets easier quickly.",
                "resources": [
                    {"title": "Nielsen Norman Group Articles", "provider": "Nielsen Norman Group", "url": "https://www.nngroup.com/articles/", "type": "docs", "cost": "free"},
                    {"title": "Google UX Design Professional Certificate", "provider": "Google on Coursera", "url": "https://www.coursera.org/professional-certificates/google-ux-design", "type": "course", "cost": "paid"},
                ],
            },
            {
                "title": "Wireframing and Interactive Prototyping",
                "duration": "4 weeks",
                "skill": "Wireframing & Prototyping",
                "description": (
                    "Move from sketches to low-fidelity wireframes, user flows and interactive high-fidelity prototypes. "
                    "Test early and often rather than polishing too soon."
                ),
                "weekly_plan": [
                    "Week 1: Paper sketches and user flows",
                    "Week 2: Low-fidelity wireframes and quick testing",
                    "Week 3: High-fidelity screens using your design system",
                    "Week 4: Interactive prototype with transitions and edge cases",
                ],
                "milestone_project": "A clickable prototype for a student-focused app, including empty, error and loading states.",
                "checkpoint": "You're ready to move on when a new user can complete key tasks in your prototype without your help.",
                "coach_tip": "Design the error and empty states too; it shows real product thinking that many portfolios skip.",
                "resources": [
                    {"title": "Figma Help Center – Prototyping", "provider": "Figma", "url": "https://help.figma.com/hc/en-us", "type": "docs", "cost": "free"},
                    {"title": "Nielsen Norman Group Articles", "provider": "Nielsen Norman Group", "url": "https://www.nngroup.com/articles/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Responsive UI and Frontend Basics",
                "duration": "3 weeks",
                "skill": "Responsive UI & Tailwind",
                "description": (
                    "Learn how HTML and CSS Flexbox and Grid work, how responsive breakpoints behave and how Tailwind CSS maps to design tokens. "
                    "This makes your designs easier to build and your handoffs smoother."
                ),
                "weekly_plan": [
                    "Week 1: HTML structure and CSS box model",
                    "Week 2: Flexbox, Grid and responsive breakpoints",
                    "Week 3: Build one of your screens in Tailwind CSS",
                ],
                "milestone_project": "One of your Figma screens built as a responsive web page with Tailwind CSS.",
                "checkpoint": "You're ready to move on when you can explain to a developer exactly how a layout should adapt from mobile to desktop.",
                "coach_tip": "You do not need to become a developer, but understanding their constraints builds trust with engineering teams.",
                "resources": [
                    {"title": "Tailwind CSS Documentation", "provider": "Tailwind Labs", "url": "https://tailwindcss.com/docs", "type": "docs", "cost": "free"},
                    {"title": "Responsive Web Design Certification", "provider": "freeCodeCamp", "url": "https://www.freecodecamp.org/learn", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Case Study Writing and Presentation",
                "duration": "4 weeks",
                "skill": "Technical Communication",
                "description": (
                    "Turn your projects into case studies that tell the story: problem, research, options, decisions, outcome and lessons. "
                    "Practise presenting your work and receiving critique."
                ),
                "weekly_plan": [
                    "Week 1: Outline two case studies with problem and research",
                    "Week 2: Show iterations and explain trade-offs",
                    "Week 3: Publish on a portfolio site or Behance",
                    "Week 4: Portfolio reviews and mock design interviews",
                ],
                "milestone_project": "A portfolio with two in-depth case studies showing research, iterations and final designs.",
                "checkpoint": "You're ready to move on when you can present a case study in 10 minutes and handle critical questions calmly.",
                "coach_tip": "Ask for portfolio feedback from working designers on LinkedIn or ADPList; most are happy to help students.",
                "resources": [
                    {"title": "ADPList Mentorship", "provider": "ADPList", "url": "https://adplist.org/", "type": "practice", "cost": "free"},
                    {"title": "Nielsen Norman Group Articles", "provider": "Nielsen Norman Group", "url": "https://www.nngroup.com/articles/", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
    # ─────────────────────────────────────────────────────────────
    "Product Manager": {
        "future_outlook": {
            "summary": (
                "Product management remains a sought-after role in Indian startups, product companies and GCCs, though entry-level openings are limited and competitive. "
                "AI is changing the job by automating documentation and analysis, while raising the importance of judgement about what to build."
            ),
            "demand_trend": "stable",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Most PMs start as associate product managers or move in from engineering, design, analytics or business roles, often after an MBA. "
                        "Employers want evidence of product thinking: case studies, side projects and clear communication. "
                        "Familiarity with AI products is becoming a common expectation."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "AI tools will draft PRDs, summarise user feedback and run routine analyses, so PMs will spend more time on strategy, customer understanding and decision-making. "
                        "Smaller teams with AI support mean each PM may own larger areas. Understanding AI capabilities, limits and risks becomes core to the role."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "The boundaries between product manager, designer and engineer may blur, with small teams where each person covers more ground. "
                        "The durable core of product management is deciding what problem is worth solving, aligning people and taking responsibility for outcomes, which remains human. "
                        "Strong judgement, ethics, customer empathy and business understanding will keep PMs relevant."
                    ),
                },
            ],
            "ai_impact": (
                "AI can already write specifications, summarise interviews and analyse usage data, removing much routine PM work. "
                "Prioritisation, stakeholder alignment, understanding customers deeply and making trade-offs grow in value."
            ),
            "automation_exposure": "low",
            "automation_note": "Documentation and analysis are automatable, but deciding priorities and aligning people are hard to automate.",
            "future_proof_skills": [
                "Customer discovery",
                "Prioritisation and decision-making",
                "Data and experimentation literacy",
                "Understanding AI capabilities and risks",
                "Stakeholder communication",
            ],
            "sources": [
                WEF_FOJ_2025,
                {"title": "Silicon Valley Product Group articles", "url": "https://www.svpg.com/articles/"},
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Associate Product Manager (APM)", "focus": "Own small features, write specs and learn to work closely with engineering and design."},
            {"stage": "2–4 years", "title": "Product Manager", "focus": "Own a product area's roadmap and outcomes, balancing user needs with business goals."},
            {"stage": "4–7 years", "title": "Senior Product Manager", "focus": "Drive strategy for larger or more ambiguous areas and mentor other PMs."},
            {"stage": "7–10 years", "title": "Group Product Manager / Principal PM", "focus": "Lead multiple product teams or set direction for a major product line."},
            {"stage": "10+ years", "title": "Director / VP of Product / Chief Product Officer or Founder", "focus": "Set company-wide product vision and build the product organisation."},
        ],
        "roadmap": [
            {
                "title": "Product Thinking and Discovery",
                "duration": "5 weeks",
                "skill": "Product Strategy & Roadmapping",
                "description": (
                    "Learn how PMs identify problems worth solving, define target users and write clear problem statements. "
                    "Practise with frameworks like opportunity solution trees, but focus on real customer evidence."
                ),
                "weekly_plan": [
                    "Week 1: What PMs do, product vs project management",
                    "Week 2: Problem statements, user segments and value propositions",
                    "Week 3: Opportunity solution trees and continuous discovery",
                    "Week 4–5: Product teardowns of three Indian apps",
                ],
                "milestone_project": "A teardown of an app like Zomato, CRED or Swiggy identifying one user problem and a proposed solution with reasoning.",
                "checkpoint": "You're ready to move on when you can clearly separate a user problem from a feature idea.",
                "coach_tip": "Read about products you use daily and ask 'why did they build it this way?'; curiosity is the core PM habit.",
                "resources": [
                    {"title": "SVPG Articles", "provider": "Silicon Valley Product Group", "url": "https://www.svpg.com/articles/", "type": "docs", "cost": "free"},
                    {"title": "Product Talk (Continuous Discovery)", "provider": "Teresa Torres", "url": "https://www.producttalk.org/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "User Research for PMs",
                "duration": "3 weeks",
                "skill": "User Research & Usability",
                "description": (
                    "Learn to run customer interviews that uncover real behaviour instead of opinions, and to synthesise findings. "
                    "Talk to at least five real users of a product you care about."
                ),
                "weekly_plan": [
                    "Week 1: Interview techniques and avoiding leading questions",
                    "Week 2: Conducting five interviews",
                    "Week 3: Synthesis, insights and prioritised problems",
                ],
                "milestone_project": "A research summary from five interviews with evidence-backed insights and one validated problem.",
                "checkpoint": "You're ready to move on when you can conduct an interview without pitching your idea.",
                "coach_tip": "Listen more than you talk in interviews; the best insights come after a pause.",
                "resources": [
                    {"title": "The Mom Test", "provider": "Rob Fitzpatrick", "url": "https://www.momtestbook.com/", "type": "book", "cost": "paid"},
                    {"title": "Nielsen Norman Group Articles", "provider": "Nielsen Norman Group", "url": "https://www.nngroup.com/articles/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Agile Delivery and Technical Literacy",
                "duration": "4 weeks",
                "skill": "Agile & Scrum Methodologies",
                "description": (
                    "Understand Scrum and Kanban, write user stories with acceptance criteria and learn enough about APIs, databases and system architecture to work with engineers. "
                    "You do not need to code, but you must understand trade-offs."
                ),
                "weekly_plan": [
                    "Week 1: Scrum roles, events and artefacts",
                    "Week 2: Writing user stories and acceptance criteria",
                    "Week 3: How web apps, APIs and databases work at a high level",
                    "Week 4: Running a mock sprint on a project board",
                ],
                "milestone_project": "A backlog of prioritised user stories with acceptance criteria for a feature you designed, managed in Jira or Trello.",
                "checkpoint": "You're ready to move on when an engineer could start building from your user stories without needing clarification on basics.",
                "coach_tip": "Engineers respect PMs who ask good questions; saying 'help me understand' is a strength, not a weakness.",
                "resources": [
                    {"title": "The Scrum Guide", "provider": "Scrum.org", "url": "https://scrumguides.org/", "type": "docs", "cost": "free"},
                    {"title": "Agile Coach", "provider": "Atlassian", "url": "https://www.atlassian.com/agile", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Product Analytics and Experimentation",
                "duration": "5 weeks",
                "skill": "Product Analytics & A/B Testing",
                "description": (
                    "Learn product metrics (activation, retention, engagement), funnel and cohort analysis, basic SQL and A/B test design. "
                    "Good PMs make decisions with data while understanding its limits."
                ),
                "weekly_plan": [
                    "Week 1: North star metrics, AARRR funnel and choosing KPIs",
                    "Week 2: Basic SQL for product questions",
                    "Week 3: Cohorts, retention curves and funnels",
                    "Week 4–5: A/B test design, sample size and interpreting results",
                ],
                "milestone_project": "A metrics plan for a feature, with a funnel analysis on sample data and an A/B test design including success criteria.",
                "checkpoint": "You're ready to move on when you can define success metrics for a feature before it is built.",
                "coach_tip": "Metrics questions come up in almost every PM interview in India, so practise them out loud.",
                "resources": [
                    {"title": "SQLBolt Interactive Lessons", "provider": "SQLBolt", "url": "https://sqlbolt.com/", "type": "practice", "cost": "free"},
                    {"title": "Amplitude Academy", "provider": "Amplitude", "url": "https://academy.amplitude.com/", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Business Fundamentals and Prioritisation",
                "duration": "4 weeks",
                "skill": "Business Acumen",
                "description": (
                    "Learn business models, unit economics, pricing and market sizing, and prioritisation frameworks like RICE. "
                    "Connect product decisions to revenue, cost and strategy."
                ),
                "weekly_plan": [
                    "Week 1: Business models and how Indian startups make money",
                    "Week 2: Unit economics (CAC, LTV) and pricing",
                    "Week 3: Market sizing and competitive analysis",
                    "Week 4: Prioritisation with RICE and trade-off discussions",
                ],
                "milestone_project": "A one-page business case for a new feature with market sizing, expected impact and a RICE-prioritised roadmap.",
                "checkpoint": "You're ready to move on when you can explain how a feature affects the business, not just users.",
                "coach_tip": "Read company annual reports and founder interviews; they teach business thinking better than any framework.",
                "resources": [
                    {"title": "Y Combinator Startup Library", "provider": "Y Combinator", "url": "https://www.ycombinator.com/library", "type": "docs", "cost": "free"},
                    {"title": "Lenny's Newsletter", "provider": "Lenny Rachitsky", "url": "https://www.lennysnewsletter.com/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Communication, Leadership and PM Case Studies",
                "duration": "5 weeks",
                "skill": "Cross-Functional Leadership",
                "description": (
                    "Practise leading without authority: writing clear PRDs, running meetings, handling disagreements and presenting roadmaps. "
                    "Prepare for PM interviews with product sense, metrics and execution case questions."
                ),
                "weekly_plan": [
                    "Week 1: Writing a complete PRD",
                    "Week 2: Stakeholder mapping and handling conflicting requests",
                    "Week 3: Presenting a roadmap to a mixed audience",
                    "Week 4–5: Mock PM interviews and case practice",
                ],
                "milestone_project": "A complete product case study: problem, research, PRD, metrics, roadmap and a recorded 10-minute presentation.",
                "checkpoint": "You're ready to move on when you can defend your prioritisation calmly when someone disagrees.",
                "coach_tip": "APM roles are few, so also consider entering through analyst, design or engineering roles; many great PMs took that path.",
                "resources": [
                    {"title": "SVPG Articles", "provider": "Silicon Valley Product Group", "url": "https://www.svpg.com/articles/", "type": "docs", "cost": "free"},
                    {"title": "Lenny's Newsletter", "provider": "Lenny Rachitsky", "url": "https://www.lennysnewsletter.com/", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
    # ─────────────────────────────────────────────────────────────
    "Data Analyst": {
        "future_outlook": {
            "summary": (
                "Data analyst roles remain a common entry point into data careers in India, across IT services, banking, e-commerce and consulting. "
                "However, AI tools can now write SQL and build charts from plain-language questions, so the role is shifting from producing reports to interpreting data and influencing decisions."
            ),
            "demand_trend": "shifting",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Demand remains steady for analysts with strong SQL, Excel, a BI tool and good communication. "
                        "Many companies expect analysts to use AI assistants for queries and formulas, so speed alone is less of a differentiator than accuracy and business understanding."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Routine reporting and dashboard maintenance will be heavily automated by self-serve AI analytics. "
                        "Analysts who move towards analytics engineering, experimentation, domain expertise or data science will have stronger prospects. "
                        "Checking whether AI-generated numbers are correct becomes an important responsibility."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "The 'report builder' part of the role is likely to largely disappear, while the 'decision partner' part grows. "
                        "Long-term, data analysts may merge into roles like business analyst, analytics engineer or domain specialist with strong data skills. "
                        "Asking the right questions, understanding data quality and persuading people with evidence remain human skills."
                    ),
                },
            ],
            "ai_impact": (
                "AI can already turn plain-language questions into SQL, charts and summaries, which automates much routine reporting. "
                "Framing problems, validating data, understanding the business context and communicating recommendations grow in value."
            ),
            "automation_exposure": "high",
            "automation_note": "Routine querying and dashboard building are highly automatable, so analysts need to move towards interpretation and decision support.",
            "future_proof_skills": [
                "SQL and data modelling",
                "Statistics and experimentation",
                "Domain expertise",
                "Data quality validation",
                "Business storytelling",
            ],
            "sources": [
                WEF_FOJ_2025,
                {"title": "US BLS Occupational Outlook Handbook: Operations Research Analysts", "url": "https://www.bls.gov/ooh/math/operations-research-analysts.htm"},
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Junior Data Analyst / MIS Analyst", "focus": "Write queries, maintain reports and learn the business's key metrics."},
            {"stage": "2–4 years", "title": "Data Analyst", "focus": "Own analyses end to end and answer business questions with clear recommendations."},
            {"stage": "4–7 years", "title": "Senior Data Analyst / Analytics Engineer", "focus": "Design data models, lead complex analyses and mentor juniors."},
            {"stage": "7–10 years", "title": "Analytics Lead / Analytics Manager", "focus": "Lead an analytics team and set measurement standards for a business unit."},
            {"stage": "10+ years", "title": "Head of Analytics / Director of Data", "focus": "Shape how the organisation uses data to make decisions."},
        ],
        "roadmap": [
            {
                "title": "SQL for Analysis",
                "duration": "6 weeks",
                "skill": "SQL",
                "description": (
                    "Learn SQL thoroughly: filtering, aggregation, joins, subqueries, CTEs and window functions. "
                    "SQL is the most tested skill in data analyst interviews."
                ),
                "weekly_plan": [
                    "Week 1–2: SELECT, filtering, sorting and aggregation",
                    "Week 3: Joins and subqueries",
                    "Week 4: CTEs and window functions",
                    "Week 5–6: Timed interview-style practice on realistic datasets",
                ],
                "milestone_project": "A SQL analysis of a sample sales database answering 15 business questions, published with query explanations.",
                "checkpoint": "You're ready to move on when you can write multi-join queries with window functions confidently under time pressure.",
                "coach_tip": "Practise SQL daily for even 20 minutes; it compounds faster than you expect.",
                "resources": [
                    {"title": "SQLBolt Interactive Lessons", "provider": "SQLBolt", "url": "https://sqlbolt.com/", "type": "practice", "cost": "free"},
                    {"title": "SQL Tutorial for Data Analysis (formerly Mode)", "provider": "ThoughtSpot", "url": "https://www.thoughtspot.com/sql-tutorial", "type": "course", "cost": "free"},
                    {"title": "Kaggle Learn – Intro and Advanced SQL", "provider": "Kaggle", "url": "https://www.kaggle.com/learn", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Excel and Business Intelligence Dashboards",
                "duration": "6 weeks",
                "skill": "Data Analysis",
                "description": (
                    "Learn advanced Excel (pivot tables, lookups, charts) and a BI tool like Power BI or Tableau, including data modelling and DAX basics. "
                    "Design dashboards that answer specific questions rather than showing everything."
                ),
                "weekly_plan": [
                    "Week 1–2: Excel pivot tables, XLOOKUP and charts",
                    "Week 3–4: Power BI data modelling and DAX basics",
                    "Week 5: Dashboard design principles",
                    "Week 6: Build and publish a complete dashboard",
                ],
                "milestone_project": "A Power BI or Tableau dashboard tracking sales, customer retention and regional performance, with a short summary of insights.",
                "checkpoint": "You're ready to move on when a manager could use your dashboard to answer their question without asking you.",
                "coach_tip": "Excel is still used everywhere in Indian companies, so do not skip it in favour of only fancy tools.",
                "resources": [
                    {"title": "Power BI Documentation and Training", "provider": "Microsoft Learn", "url": "https://learn.microsoft.com/en-us/power-bi/", "type": "docs", "cost": "free"},
                    {"title": "Tableau Free Training Videos", "provider": "Tableau", "url": "https://www.tableau.com/learn/training", "type": "video", "cost": "free"},
                    {"title": "Google Data Analytics Professional Certificate", "provider": "Google on Coursera", "url": "https://www.coursera.org/professional-certificates/google-data-analytics", "type": "course", "cost": "paid"},
                ],
            },
            {
                "title": "Python for Data Analysis",
                "duration": "5 weeks",
                "skill": "Python",
                "description": (
                    "Use Python with Pandas to clean, combine and analyse data that is too messy or large for Excel, and create charts with Seaborn. "
                    "Automate a repetitive report."
                ),
                "weekly_plan": [
                    "Week 1: Python basics and Jupyter notebooks",
                    "Week 2–3: Pandas cleaning, grouping and merging",
                    "Week 4: Visualisation with Matplotlib and Seaborn",
                    "Week 5: Automating a weekly report",
                ],
                "milestone_project": "A Python notebook that cleans a messy public dataset and produces a reusable summary report with charts.",
                "checkpoint": "You're ready to move on when you can clean and analyse a new dataset in Pandas within an afternoon.",
                "coach_tip": "Pick datasets about topics you care about, like cricket or local elections; interest keeps you going.",
                "resources": [
                    {"title": "Kaggle Learn – Python and Pandas", "provider": "Kaggle", "url": "https://www.kaggle.com/learn", "type": "course", "cost": "free"},
                    {"title": "Pandas Getting Started", "provider": "pandas", "url": "https://pandas.pydata.org/docs/getting_started/index.html", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Statistics for Analysts",
                "duration": "4 weeks",
                "skill": "Statistics",
                "description": (
                    "Learn descriptive statistics, distributions, sampling, confidence intervals, hypothesis testing and correlation vs causation. "
                    "Statistics protects you from drawing wrong conclusions."
                ),
                "weekly_plan": [
                    "Week 1: Descriptive statistics and distributions",
                    "Week 2: Sampling and confidence intervals",
                    "Week 3: Hypothesis testing and A/B tests",
                    "Week 4: Correlation, causation and common analysis mistakes",
                ],
                "milestone_project": "An A/B test analysis on sample data with a clear recommendation and a statement of uncertainty.",
                "checkpoint": "You're ready to move on when you can tell whether a difference in numbers is meaningful or likely due to chance.",
                "coach_tip": "When results look surprising, check the data first; careful analysts earn trust quickly.",
                "resources": [
                    {"title": "OpenIntro Statistics", "provider": "OpenIntro", "url": "https://www.openintro.org/book/os/", "type": "book", "cost": "free"},
                    {"title": "Statistics and Probability", "provider": "Khan Academy", "url": "https://www.khanacademy.org/math/statistics-probability", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Business Problem Solving",
                "duration": "3 weeks",
                "skill": "Problem Solving",
                "description": (
                    "Learn to break vague business questions into specific, measurable ones, and practise guesstimates and case questions common in Indian analyst interviews. "
                    "Use frameworks like issue trees to structure your thinking."
                ),
                "weekly_plan": [
                    "Week 1: Structuring problems with issue trees and hypotheses",
                    "Week 2: Guesstimates and metric root-cause questions",
                    "Week 3: Case practice with a partner",
                ],
                "milestone_project": "A written root-cause analysis of a hypothetical drop in app orders, using data to test three hypotheses.",
                "checkpoint": "You're ready to move on when you can turn 'why did sales drop?' into a clear analysis plan.",
                "coach_tip": "Practise case questions with a friend; thinking aloud is a skill you only build by doing it.",
                "resources": [
                    {"title": "Kaggle Datasets", "provider": "Kaggle", "url": "https://www.kaggle.com/datasets", "type": "practice", "cost": "free"},
                    {"title": "Open Government Data Platform India", "provider": "Government of India", "url": "https://data.gov.in/", "type": "practice", "cost": "free"},
                ],
            },
            {
                "title": "Capstone and Data Storytelling",
                "duration": "4 weeks",
                "skill": "Technical Communication",
                "description": (
                    "Build an end-to-end capstone from raw data to recommendations, and present it as a clear story for decision-makers. "
                    "Practise presenting findings in 5 minutes."
                ),
                "weekly_plan": [
                    "Week 1–2: Capstone analysis with SQL, Python and a dashboard",
                    "Week 3: Write an executive summary and recommendations",
                    "Week 4: Presentation practice and portfolio polish",
                ],
                "milestone_project": "A published capstone with a dashboard, an analysis notebook and a one-page executive summary with recommendations.",
                "checkpoint": "You're ready to move on when a non-technical person can understand your key finding and what to do about it.",
                "coach_tip": "Recruiters spend little time on each portfolio, so put your key insight at the very top.",
                "resources": [
                    {"title": "Google Data Analytics Professional Certificate", "provider": "Google on Coursera", "url": "https://www.coursera.org/professional-certificates/google-data-analytics", "type": "course", "cost": "paid"},
                    {"title": "Streamlit Documentation", "provider": "Streamlit", "url": "https://docs.streamlit.io/", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
    # ─────────────────────────────────────────────────────────────
    "Financial Analyst": {
        "future_outlook": {
            "summary": (
                "Financial analysis remains a steady career, with demand from banks, corporates, investment firms and the large finance GCC sector in India "
                "(US BLS projects about 9% growth for financial and investment analysts, 2023–33). "
                "AI is automating data gathering and routine modelling, so analysts increasingly add value through judgement, industry insight and communication."
            ),
            "demand_trend": "stable",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Entry roles in FP&A, equity research, credit analysis and investment banking operations continue to hire, especially in Mumbai, Bengaluru, Gurugram and Hyderabad. "
                        "Strong Excel modelling, accounting knowledge and progress on a credential like CFA help candidates stand out."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "AI will extract data from filings, build first-draft models and write summaries of earnings calls. "
                        "Analysts will focus on checking assumptions, understanding industries deeply, assessing risk and advising decision-makers. "
                        "Python and data skills become a common expectation alongside Excel."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "Routine number-crunching roles are likely to shrink, while advisory, risk and strategy roles remain. "
                        "The analyst of the future looks more like an advisor who combines financial reasoning, technology and trust with clients or leadership. "
                        "Accountability for decisions, ethical judgement and relationships stay human."
                    ),
                },
            ],
            "ai_impact": (
                "AI can already pull financial data, build standard models and draft reports, reducing routine analyst hours. "
                "Scepticism about assumptions, deep sector knowledge, risk judgement and persuasive communication grow in value."
            ),
            "automation_exposure": "medium",
            "automation_note": "Data gathering and standard modelling are automatable, but judgement about assumptions and advising decision-makers are not.",
            "future_proof_skills": [
                "Accounting and valuation fundamentals",
                "Critical thinking about assumptions",
                "Python and data analysis",
                "Industry expertise",
                "Clear written and verbal communication",
            ],
            "sources": [
                {"title": "US BLS Occupational Outlook Handbook: Financial Analysts", "url": "https://www.bls.gov/ooh/business-and-financial/financial-analysts.htm"},
                WEF_FOJ_2025,
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Financial Analyst / Research Associate", "focus": "Build models, gather data and support senior analysts with reports."},
            {"stage": "2–4 years", "title": "Senior Financial Analyst", "focus": "Own models and analyses for a business unit, sector or set of companies."},
            {"stage": "4–7 years", "title": "Finance Manager / Associate Vice President", "focus": "Lead planning, research coverage or deal work and review juniors' work."},
            {"stage": "7–10 years", "title": "Vice President / FP&A Head / Portfolio Manager", "focus": "Make or strongly influence investment and budgeting decisions."},
            {"stage": "10+ years", "title": "CFO / Director of Finance / Fund Manager", "focus": "Lead financial strategy for a company or manage investment portfolios."},
        ],
        "roadmap": [
            {
                "title": "Accounting and Financial Statements",
                "duration": "5 weeks",
                "skill": "Business Acumen",
                "description": (
                    "Understand the income statement, balance sheet and cash flow statement, how they connect and what they reveal about a business. "
                    "Read annual reports of Indian listed companies to practise."
                ),
                "weekly_plan": [
                    "Week 1: Income statement and key line items",
                    "Week 2: Balance sheet and working capital",
                    "Week 3: Cash flow statement and how the three statements link",
                    "Week 4–5: Analyse two annual reports from NSE-listed companies",
                ],
                "milestone_project": "A written comparison of two companies in the same sector based on their last three years of financial statements.",
                "checkpoint": "You're ready to move on when you can explain how a change in revenue flows through all three statements.",
                "coach_tip": "Reading one annual report slowly teaches more than skimming ten; take notes as you go.",
                "resources": [
                    {"title": "Finance and Capital Markets", "provider": "Khan Academy", "url": "https://www.khanacademy.org/economics-finance-domain/core-finance", "type": "course", "cost": "free"},
                    {"title": "Screener.in (Indian company financials)", "provider": "Screener", "url": "https://www.screener.in/", "type": "practice", "cost": "free"},
                ],
            },
            {
                "title": "Financial Modelling and Valuation",
                "duration": "8 weeks",
                "skill": "Financial Modeling",
                "description": (
                    "Build three-statement models and discounted cash flow valuations in Excel, including WACC, terminal value and sensitivity analysis. "
                    "Learn relative valuation with multiples like P/E and EV/EBITDA."
                ),
                "weekly_plan": [
                    "Week 1–2: Excel modelling best practices and a three-statement model",
                    "Week 3–4: DCF valuation, WACC and terminal value",
                    "Week 5–6: Comparable company analysis and multiples",
                    "Week 7–8: Sensitivity tables, scenarios and model review",
                ],
                "milestone_project": "A full three-statement model and DCF valuation of an Indian listed company with scenario and sensitivity analysis.",
                "checkpoint": "You're ready to move on when you can build a DCF from scratch and explain which assumptions drive the valuation most.",
                "coach_tip": "Your first model will be messy; rebuild it once more and you will be surprised how much faster and cleaner it gets.",
                "resources": [
                    {"title": "Damodaran Online (valuation resources)", "provider": "Prof. Aswath Damodaran, NYU Stern", "url": "https://pages.stern.nyu.edu/~adamodar/", "type": "course", "cost": "free"},
                    {"title": "Corporate Finance Institute free courses", "provider": "CFI", "url": "https://corporatefinanceinstitute.com/", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Statistics for Finance",
                "duration": "4 weeks",
                "skill": "Statistics",
                "description": (
                    "Learn returns, volatility, correlation, regression and basic risk measures, and apply them to stock price data. "
                    "Understand the limits of historical data for predicting the future."
                ),
                "weekly_plan": [
                    "Week 1: Returns, mean, variance and volatility",
                    "Week 2: Correlation, covariance and diversification",
                    "Week 3: Regression and beta estimation",
                    "Week 4: Basic risk measures and a portfolio analysis",
                ],
                "milestone_project": "A portfolio analysis of five Nifty stocks showing returns, volatility, correlation and diversification benefits.",
                "checkpoint": "You're ready to move on when you can explain why diversification reduces risk, with numbers.",
                "coach_tip": "Be careful with any model that promises easy returns; honest scepticism is a strength in finance.",
                "resources": [
                    {"title": "OpenIntro Statistics", "provider": "OpenIntro", "url": "https://www.openintro.org/book/os/", "type": "book", "cost": "free"},
                    {"title": "Statistics and Probability", "provider": "Khan Academy", "url": "https://www.khanacademy.org/math/statistics-probability", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Data Analysis with Python and SQL",
                "duration": "5 weeks",
                "skill": "Data Analysis",
                "description": (
                    "Use Python (Pandas) and SQL to pull, clean and analyse financial data, and automate ratio calculations and reports. "
                    "This is increasingly expected alongside Excel."
                ),
                "weekly_plan": [
                    "Week 1: Python and Pandas basics",
                    "Week 2: SQL for querying financial datasets",
                    "Week 3: Calculating financial ratios automatically",
                    "Week 4–5: Automating a monthly performance report",
                ],
                "milestone_project": "A Python script that downloads price data, calculates key metrics for a watchlist and produces a formatted report.",
                "checkpoint": "You're ready to move on when you can automate a repetitive Excel task with Python.",
                "coach_tip": "Even basic Python sets you apart from many finance graduates, so it is worth the effort.",
                "resources": [
                    {"title": "Kaggle Learn – Python, Pandas and SQL", "provider": "Kaggle", "url": "https://www.kaggle.com/learn", "type": "course", "cost": "free"},
                    {"title": "SQLBolt Interactive Lessons", "provider": "SQLBolt", "url": "https://sqlbolt.com/", "type": "practice", "cost": "free"},
                ],
            },
            {
                "title": "Equity Research and Investment Writing",
                "duration": "5 weeks",
                "skill": "Technical Communication",
                "description": (
                    "Learn to write a clear equity research report: business overview, industry analysis, valuation, risks and a recommendation. "
                    "Practise presenting a stock pitch in 5 minutes."
                ),
                "weekly_plan": [
                    "Week 1: Structure of an equity research report",
                    "Week 2: Industry and competitive analysis",
                    "Week 3: Writing the investment thesis and risks",
                    "Week 4–5: Final report and stock pitch practice",
                ],
                "milestone_project": "An initiating-coverage style report on an Indian company with your valuation, thesis, key risks and recommendation.",
                "checkpoint": "You're ready to move on when you can pitch a stock in 5 minutes and handle tough questions about your assumptions.",
                "coach_tip": "Share your reports with seniors or finance clubs for feedback; critique now makes interviews much easier later.",
                "resources": [
                    {"title": "CFA Institute (CFA Program information)", "provider": "CFA Institute", "url": "https://www.cfainstitute.org/", "type": "course", "cost": "paid"},
                    {"title": "SEBI Investor Education", "provider": "SEBI", "url": "https://investor.sebi.gov.in/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Case Practice and Interview Readiness",
                "duration": "3 weeks",
                "skill": "Problem Solving",
                "description": (
                    "Practise technical finance interview questions, modelling tests and business case questions. "
                    "Review your portfolio and prepare clear stories about your projects."
                ),
                "weekly_plan": [
                    "Week 1: Accounting and valuation technical questions",
                    "Week 2: Timed modelling test practice",
                    "Week 3: Mock interviews and portfolio review",
                ],
                "milestone_project": "A timed 3-hour modelling test completed and reviewed, plus a one-page summary of your portfolio projects.",
                "checkpoint": "You're ready to move on when you can complete a modelling test on time and explain your approach clearly.",
                "coach_tip": "Rejections are normal in finance recruiting; treat each interview as practice and keep going.",
                "resources": [
                    {"title": "Corporate Finance Institute free resources", "provider": "CFI", "url": "https://corporatefinanceinstitute.com/", "type": "practice", "cost": "free"},
                    {"title": "Damodaran Online", "provider": "Prof. Aswath Damodaran, NYU Stern", "url": "https://pages.stern.nyu.edu/~adamodar/", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
    # ─────────────────────────────────────────────────────────────
    "Business Analyst": {
        "future_outlook": {
            "summary": (
                "Business analysts connect business needs with technology solutions, and organisations continue to invest in digital transformation "
                "(US BLS projects about 11% growth for management analysts, a closely related occupation, 2023–33). "
                "AI is taking over documentation and routine analysis, so BAs who understand processes, data and people deeply become more valuable."
            ),
            "demand_trend": "growing",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "IT services firms, consulting companies, banks and GCCs in India hire BAs for requirement gathering, process mapping and UAT. "
                        "Freshers with SQL, Excel, clear writing and some domain knowledge (banking, insurance, retail) have an advantage."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "AI will draft requirements, user stories, process maps and meeting summaries. "
                        "BAs will focus more on facilitating decisions, redesigning processes around AI and automation, and validating that solutions actually deliver value. "
                        "Data skills and change management become more important."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "The BA role is likely to blend with product management, process automation and data analysis, becoming more of a transformation or solution consultant. "
                        "Understanding how organisations work, negotiating between stakeholders and managing change are deeply human skills that stay in demand. "
                        "Domain expertise and trust built with business teams will keep BAs relevant."
                    ),
                },
            ],
            "ai_impact": (
                "AI can generate requirement documents, user stories and process diagrams from meeting notes, removing much routine writing. "
                "Stakeholder facilitation, critical questioning, process redesign and change management grow in value."
            ),
            "automation_exposure": "medium",
            "automation_note": "Documentation tasks are automatable, but understanding stakeholders and driving organisational change are not.",
            "future_proof_skills": [
                "Stakeholder facilitation",
                "Process design and automation",
                "SQL and data literacy",
                "Domain expertise",
                "Change management",
            ],
            "sources": [
                {"title": "US BLS Occupational Outlook Handbook: Management Analysts", "url": "https://www.bls.gov/ooh/business-and-financial/management-analysts.htm"},
                {"title": "International Institute of Business Analysis (IIBA)", "url": "https://www.iiba.org/"},
                WEF_FOJ_2025,
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Associate / Junior Business Analyst", "focus": "Document requirements, support UAT and learn the business domain."},
            {"stage": "2–4 years", "title": "Business Analyst", "focus": "Lead requirement gathering for projects and bridge business and technical teams."},
            {"stage": "4–7 years", "title": "Senior Business Analyst / Product Owner", "focus": "Own complex initiatives, shape solutions and guide junior BAs."},
            {"stage": "7–10 years", "title": "Lead BA / Business Architect / Consultant", "focus": "Design business processes and solutions across departments or clients."},
            {"stage": "10+ years", "title": "Head of Business Analysis / Transformation Director", "focus": "Lead large transformation programmes and the analysis practice."},
        ],
        "roadmap": [
            {
                "title": "Business Analysis Foundations and Process Modelling",
                "duration": "5 weeks",
                "skill": "Business Acumen",
                "description": (
                    "Learn what BAs do, how businesses operate, and how to model processes with BPMN and flowcharts. "
                    "Practise gap analysis between current and desired processes."
                ),
                "weekly_plan": [
                    "Week 1: Role of a BA and the BABOK knowledge areas",
                    "Week 2: How businesses create value, core business functions",
                    "Week 3: BPMN process modelling",
                    "Week 4–5: As-is and to-be process maps with gap analysis",
                ],
                "milestone_project": "As-is and to-be BPMN diagrams for a real process, such as college admission or canteen ordering, with a gap analysis.",
                "checkpoint": "You're ready to move on when you can map a real process and identify its bottlenecks.",
                "coach_tip": "Look for processes around you, like fee payment or library issue; every inefficient process is practice material.",
                "resources": [
                    {"title": "IIBA – Business Analysis resources", "provider": "IIBA", "url": "https://www.iiba.org/", "type": "docs", "cost": "free"},
                    {"title": "BPMN Tutorial", "provider": "Camunda", "url": "https://camunda.com/bpmn/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Requirement Elicitation and Documentation",
                "duration": "4 weeks",
                "skill": "Technical Communication",
                "description": (
                    "Learn interviewing, workshops and observation to gather requirements, and write clear business requirement and functional specification documents. "
                    "Practise turning vague requests into precise, testable requirements."
                ),
                "weekly_plan": [
                    "Week 1: Elicitation techniques and stakeholder interviews",
                    "Week 2: Writing functional and non-functional requirements",
                    "Week 3: Use cases and wireframes for clarity",
                    "Week 4: A complete BRD for a sample project",
                ],
                "milestone_project": "A business requirements document for a small system, such as a hostel maintenance request portal, based on real interviews.",
                "checkpoint": "You're ready to move on when your requirements are specific enough that a developer and tester would interpret them the same way.",
                "coach_tip": "Good BAs ask 'why?' politely many times; it is how hidden needs come to the surface.",
                "resources": [
                    {"title": "IIBA – Business Analysis resources", "provider": "IIBA", "url": "https://www.iiba.org/", "type": "docs", "cost": "free"},
                    {"title": "Nielsen Norman Group Articles (interviewing)", "provider": "Nielsen Norman Group", "url": "https://www.nngroup.com/articles/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "SQL for Business Analysts",
                "duration": "4 weeks",
                "skill": "SQL",
                "description": (
                    "Learn to query databases to validate business assumptions, check data and support decisions. "
                    "Cover filtering, joins, aggregation and basic window functions."
                ),
                "weekly_plan": [
                    "Week 1: SELECT, filtering and aggregation",
                    "Week 2: Joins across related tables",
                    "Week 3: Subqueries and CTEs",
                    "Week 4: Answering business questions on a sample database",
                ],
                "milestone_project": "A set of SQL queries that validate three business hypotheses on a sample orders database, with findings.",
                "checkpoint": "You're ready to move on when you can answer a business question with SQL without waiting for a data team.",
                "coach_tip": "SQL makes you far more independent as a BA, and interviewers in India often test it.",
                "resources": [
                    {"title": "SQLBolt Interactive Lessons", "provider": "SQLBolt", "url": "https://sqlbolt.com/", "type": "practice", "cost": "free"},
                    {"title": "SQL Tutorial for Data Analysis (formerly Mode)", "provider": "ThoughtSpot", "url": "https://www.thoughtspot.com/sql-tutorial", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Data Analysis and Dashboards",
                "duration": "4 weeks",
                "skill": "Data Analysis",
                "description": (
                    "Use Excel and a BI tool such as Power BI to analyse data, build simple dashboards and support cost-benefit analyses. "
                    "Focus on answering specific stakeholder questions."
                ),
                "weekly_plan": [
                    "Week 1: Excel pivot tables, lookups and charts",
                    "Week 2: Power BI basics and data modelling",
                    "Week 3: Cost-benefit and ROI analysis",
                    "Week 4: A dashboard for a business process",
                ],
                "milestone_project": "A dashboard and cost-benefit analysis showing the expected impact of your to-be process design.",
                "checkpoint": "You're ready to move on when you can support a recommendation with a clear chart and numbers.",
                "coach_tip": "Keep dashboards simple; a stakeholder should understand the main point in ten seconds.",
                "resources": [
                    {"title": "Power BI Documentation and Training", "provider": "Microsoft Learn", "url": "https://learn.microsoft.com/en-us/power-bi/", "type": "docs", "cost": "free"},
                    {"title": "Kaggle Learn – Data Visualization", "provider": "Kaggle", "url": "https://www.kaggle.com/learn", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Agile Delivery, User Stories and UAT",
                "duration": "4 weeks",
                "skill": "Agile & Scrum Methodologies",
                "description": (
                    "Learn Scrum and Kanban, write user stories with acceptance criteria, manage a backlog in Jira and plan user acceptance testing. "
                    "Most Indian IT projects now run in some form of agile."
                ),
                "weekly_plan": [
                    "Week 1: Agile principles, Scrum roles and ceremonies",
                    "Week 2: Epics, user stories and acceptance criteria",
                    "Week 3: Backlog management in Jira",
                    "Week 4: UAT planning, test cases and sign-off",
                ],
                "milestone_project": "A Jira backlog with prioritised user stories and a UAT plan with test cases for your portal project.",
                "checkpoint": "You're ready to move on when you can write acceptance criteria that clearly define when a story is done.",
                "coach_tip": "Agile certifications help, but interviewers care more that you can write a good user story on the spot.",
                "resources": [
                    {"title": "The Scrum Guide", "provider": "Scrum.org", "url": "https://scrumguides.org/", "type": "docs", "cost": "free"},
                    {"title": "Agile Coach", "provider": "Atlassian", "url": "https://www.atlassian.com/agile", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Stakeholder Leadership and Capstone Case Study",
                "duration": "4 weeks",
                "skill": "Cross-Functional Leadership",
                "description": (
                    "Practise facilitating workshops, managing conflicting stakeholder needs and presenting recommendations. "
                    "Combine all your work into one end-to-end case study."
                ),
                "weekly_plan": [
                    "Week 1: Stakeholder mapping and communication plans",
                    "Week 2: Facilitating a requirements workshop (mock or real)",
                    "Week 3: Assembling the end-to-end case study",
                    "Week 4: Presentation and mock BA interviews",
                ],
                "milestone_project": "A complete BA case study: process maps, BRD, SQL analysis, dashboard, user stories, UAT plan and a final presentation.",
                "checkpoint": "You're ready to move on when you can present your case study and handle a stakeholder who disagrees with your recommendation.",
                "coach_tip": "Volunteer to coordinate a college fest or club project; it is real stakeholder management practice you can talk about in interviews.",
                "resources": [
                    {"title": "IIBA – ECBA certification information", "provider": "IIBA", "url": "https://www.iiba.org/", "type": "course", "cost": "paid"},
                    {"title": "Atlassian Team Playbook", "provider": "Atlassian", "url": "https://www.atlassian.com/team-playbook", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
    # ─────────────────────────────────────────────────────────────
    "Entrepreneur / Tech Founder": {
        "future_outlook": {
            "summary": (
                "India has one of the world's largest startup ecosystems, supported by programmes like Startup India and a growing base of digital users. "
                "AI tools have made it much cheaper to build a first product, which means more competition but also more opportunities for small teams. "
                "Most startups fail, so founding is best approached with clear eyes, savings or a safety net, and a willingness to learn quickly."
            ),
            "demand_trend": "growing",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Small founding teams can build and launch MVPs with AI coding and design tools in weeks. "
                        "Investors increasingly look for evidence of real customer demand and sensible unit economics rather than growth at any cost. "
                        "Many successful founders first gain a few years of industry experience to understand a problem deeply."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Building software becomes cheaper still, so advantage shifts to distribution, customer trust, proprietary data and deep domain understanding. "
                        "Opportunities are likely in areas like AI-enabled services, vernacular-language products, healthcare, agriculture, climate and financial inclusion for Bharat. "
                        "Founders will run leaner teams, with AI handling many operational tasks."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "Company building may involve very small teams achieving what once needed hundreds of people, making entrepreneurship more accessible. "
                        "What stays human is spotting real problems, earning customer trust, making hard decisions under uncertainty and building a team culture. "
                        "Resilience, learning speed, ethics and the ability to sell an idea will remain the core founder skills."
                    ),
                },
            ],
            "ai_impact": (
                "AI dramatically lowers the cost of building products, writing content and running operations, which helps first-time founders. "
                "It also lowers barriers for competitors, so understanding customers, distribution and building trust grow in value."
            ),
            "automation_exposure": "low",
            "automation_note": "AI automates many tasks inside a startup, but the founder's role of choosing problems, taking risk and leading people cannot be automated.",
            "future_proof_skills": [
                "Customer discovery",
                "Sales and distribution",
                "Financial literacy and unit economics",
                "Building and leading teams",
                "Using AI tools to build quickly",
                "Resilience and decision-making",
            ],
            "sources": [
                {"title": "Startup India (Government of India)", "url": "https://www.startupindia.gov.in/"},
                {"title": "NASSCOM – Indian technology and startup research", "url": "https://nasscom.in/"},
                WEF_FOJ_2025,
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Early Employee / Student Founder / Side-Project Builder", "focus": "Learn how startups work by joining one early or building small products and talking to customers."},
            {"stage": "2–4 years", "title": "Founder (Pre-seed / MVP stage)", "focus": "Validate a problem, launch an MVP and find the first paying customers."},
            {"stage": "4–7 years", "title": "Founder / CEO (Seed to Series A)", "focus": "Find product-market fit, raise funding if needed and hire the first team."},
            {"stage": "7–10 years", "title": "CEO of a Scaling Company", "focus": "Build leadership teams, processes and culture to grow sustainably."},
            {"stage": "10+ years", "title": "Serial Founder / Angel Investor / Mentor", "focus": "Start new ventures, invest in and mentor the next generation of founders."},
        ],
        "roadmap": [
            {
                "title": "Customer Discovery and Problem Validation",
                "duration": "5 weeks",
                "skill": "Business Acumen",
                "description": (
                    "Pick a problem area you understand, interview at least 15 potential customers and validate that the problem is real and painful. "
                    "Learn to size the market and study existing alternatives."
                ),
                "weekly_plan": [
                    "Week 1: Choose a problem space and form hypotheses",
                    "Week 2–3: Conduct 15 customer interviews using The Mom Test approach",
                    "Week 4: Market sizing and competitor analysis",
                    "Week 5: Lean canvas and a decision to continue or pivot",
                ],
                "milestone_project": "A validation report with interview evidence, market sizing, competitor analysis and a lean canvas.",
                "checkpoint": "You're ready to move on when you have clear evidence from real people that the problem is worth solving.",
                "coach_tip": "Fall in love with the problem, not your first idea; changing direction based on evidence is a sign of strength.",
                "resources": [
                    {"title": "Y Combinator Startup School", "provider": "Y Combinator", "url": "https://www.startupschool.org/", "type": "course", "cost": "free"},
                    {"title": "The Mom Test", "provider": "Rob Fitzpatrick", "url": "https://www.momtestbook.com/", "type": "book", "cost": "paid"},
                ],
            },
            {
                "title": "Building and Launching an MVP",
                "duration": "7 weeks",
                "skill": "Product Strategy & Roadmapping",
                "description": (
                    "Define the smallest product that tests your core assumption, build it with code or no-code and AI tools, and launch it to real users. "
                    "Measure whether people actually use it and would pay."
                ),
                "weekly_plan": [
                    "Week 1: Define the MVP scope and success metrics",
                    "Week 2–5: Build the MVP with the simplest tools that work",
                    "Week 6: Launch to your interviewees and early users",
                    "Week 7: Measure usage and collect feedback",
                ],
                "milestone_project": "A live MVP with at least 20 real users and a short report on usage, feedback and willingness to pay.",
                "checkpoint": "You're ready to move on when you have real usage data and at least a few users who would be disappointed if the product disappeared.",
                "coach_tip": "Launch before you feel ready; early feedback is worth far more than extra polish.",
                "resources": [
                    {"title": "Y Combinator Startup Library", "provider": "Y Combinator", "url": "https://www.ycombinator.com/library", "type": "docs", "cost": "free"},
                    {"title": "Full Stack Open", "provider": "University of Helsinki", "url": "https://fullstackopen.com/en/", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Unit Economics and Financial Planning",
                "duration": "4 weeks",
                "skill": "Financial Modeling",
                "description": (
                    "Learn customer acquisition cost, lifetime value, gross margin, burn rate and runway, and build a simple financial model. "
                    "Understand how your business can become sustainable."
                ),
                "weekly_plan": [
                    "Week 1: Revenue models and pricing experiments",
                    "Week 2: CAC, LTV and gross margin",
                    "Week 3: Burn rate, runway and a 12-month financial model",
                    "Week 4: Scenario planning (best, base and worst case)",
                ],
                "milestone_project": "A 12-month financial model for your startup with unit economics and three scenarios.",
                "checkpoint": "You're ready to move on when you can explain how many customers you need to break even and what it costs to get them.",
                "coach_tip": "Be honest with your numbers; optimistic spreadsheets have ended many promising startups.",
                "resources": [
                    {"title": "Corporate Finance Institute free courses", "provider": "CFI", "url": "https://corporatefinanceinstitute.com/", "type": "course", "cost": "free"},
                    {"title": "Y Combinator Startup Library", "provider": "Y Combinator", "url": "https://www.ycombinator.com/library", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Problem Solving Under Uncertainty",
                "duration": "3 weeks",
                "skill": "Problem Solving",
                "description": (
                    "Learn to run quick experiments, decide with incomplete information and prioritise ruthlessly. "
                    "Study how other founders handled early setbacks."
                ),
                "weekly_plan": [
                    "Week 1: Hypothesis-driven experiments and simple metrics",
                    "Week 2: Prioritisation and saying no",
                    "Week 3: Run two growth or pricing experiments and review results",
                ],
                "milestone_project": "A log of at least two experiments with hypotheses, results and decisions taken.",
                "checkpoint": "You're ready to move on when you make decisions based on experiment results rather than gut feeling alone.",
                "coach_tip": "Keep a weekly decision journal; looking back at your reasoning is one of the fastest ways to improve.",
                "resources": [
                    {"title": "Paul Graham Essays", "provider": "Paul Graham", "url": "https://paulgraham.com/articles.html", "type": "docs", "cost": "free"},
                    {"title": "Y Combinator Startup School", "provider": "Y Combinator", "url": "https://www.startupschool.org/", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Pitching and Fundraising",
                "duration": "4 weeks",
                "skill": "Technical Communication",
                "description": (
                    "Learn to tell your startup's story clearly in a pitch deck and in person, and understand funding options from bootstrapping and grants to angels and VCs. "
                    "Understand basic terms like equity, dilution and cap tables."
                ),
                "weekly_plan": [
                    "Week 1: Funding options in India, including Startup India and incubator programmes",
                    "Week 2: Building a 10-slide pitch deck",
                    "Week 3: Cap tables, dilution and term sheet basics",
                    "Week 4: Pitch practice with mentors or an incubator",
                ],
                "milestone_project": "A 10-slide pitch deck and a recorded 3-minute pitch, reviewed by at least two mentors.",
                "checkpoint": "You're ready to move on when you can explain your problem, solution, traction and ask in under three minutes.",
                "coach_tip": "Your college incubator or E-Cell is a great place to practise pitching and find mentors, so use it.",
                "resources": [
                    {"title": "Startup India", "provider": "Government of India", "url": "https://www.startupindia.gov.in/", "type": "docs", "cost": "free"},
                    {"title": "Y Combinator Startup Library (fundraising)", "provider": "Y Combinator", "url": "https://www.ycombinator.com/library", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Go-to-Market, Hiring and Leadership",
                "duration": "5 weeks",
                "skill": "Cross-Functional Leadership",
                "description": (
                    "Plan how you will reach customers, whether through sales, content, partnerships or product-led growth, and learn how to hire and lead a small team. "
                    "Culture starts with the first few people."
                ),
                "weekly_plan": [
                    "Week 1–2: Choosing and testing one acquisition channel",
                    "Week 3: Founder-led sales and handling objections",
                    "Week 4: Hiring your first team members and setting expectations",
                    "Week 5: Defining values, rituals and how decisions are made",
                ],
                "milestone_project": "A go-to-market plan with results from one tested channel, plus a hiring plan and a one-page culture document.",
                "checkpoint": "You're ready to move on when you have a repeatable way to get customers and a clear plan for your first hires.",
                "coach_tip": "Look after your health and relationships; a startup is a marathon, and burning out helps no one.",
                "resources": [
                    {"title": "Y Combinator Startup School", "provider": "Y Combinator", "url": "https://www.startupschool.org/", "type": "course", "cost": "free"},
                    {"title": "Paul Graham Essays", "provider": "Paul Graham", "url": "https://paulgraham.com/articles.html", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
}

# Extras for careers in the other fields
from app.recommendation.fields import FIELD_EXTRAS  # noqa: E402

CAREER_EXTRAS.update(FIELD_EXTRAS)
