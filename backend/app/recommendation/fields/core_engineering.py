"""Core Engineering careers (and Agricultural Officer) for CareerSync (data only)."""

GATE_PREP = {"title": "GATE Preparation Portal", "provider": "NPTEL", "url": "https://gate.nptel.ac.in/", "type": "practice", "cost": "free"}
UPSC_ESE = {"title": "Engineering Services Examination notices", "provider": "UPSC", "url": "https://upsc.gov.in/", "type": "docs", "cost": "free"}

CAREERS = [
    {
        "name": "Mechanical Engineer",
        "field": "Core Engineering",
        "category": "Design & Manufacturing",
        "description": (
            "Mechanical engineers design, build, test and maintain machines, thermal systems and manufactured products, from engines and pumps to production lines. "
            "In India they work in automobile and auto-component firms, capital-goods makers, PSUs such as BHEL, NTPC and IOCL, design and engineering services companies, and plant maintenance roles."
        ),
        "required_skills": [
            {"skill": "Physics", "level": 75},
            {"skill": "Mathematics", "level": 70},
            {"skill": "AutoCAD & CAD Drafting", "level": 75},
            {"skill": "SolidWorks / CATIA", "level": 75},
            {"skill": "MATLAB & Simulink", "level": 55},
            {"skill": "Operations Management", "level": 60},
            {"skill": "Problem Solving", "level": 80},
            {"skill": "Technical Communication", "level": 60},
        ],
        "education_requirements": [
            "B.E./B.Tech Mechanical Engineering (JEE Main / state CETs)",
            "Diploma in Mechanical Engineering with lateral entry to B.Tech",
            "GATE (ME) for M.Tech admissions and PSU recruitment",
            "UPSC Engineering Services Examination (Mechanical) or State PSC Assistant Engineer exams",
            "M.Tech in Thermal, Design or Manufacturing Engineering",
        ],
        "average_salary_range": "₹3L – ₹20L+",
        "responsibilities": [
            "Prepare 2D drawings and 3D CAD models of parts and assemblies with correct tolerances",
            "Carry out design calculations for strength, heat transfer and fluid flow, and select materials",
            "Plan and troubleshoot manufacturing processes, jigs, fixtures and machine settings on the shop floor",
            "Run preventive maintenance and root-cause analysis of breakdowns in plants and utilities",
            "Coordinate with vendors, quality and production teams on inspection, cost and delivery",
        ],
        "related_careers": ["Electrical Engineer", "Embedded Systems Engineer", "Supply Chain & Operations Manager"],
        "learning_resources": [
            {"title": "NPTEL: Design of Machine Elements I (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/112105124", "type": "course"},
            {"title": "NPTEL: Fundamentals of Manufacturing Processes (IIT Roorkee)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/112107219", "type": "course"},
            {"title": "Onshape Learning Center (free CAD training)", "provider": "Onshape", "url": "https://learn.onshape.com/", "type": "course"},
        ],
        "projects": [
            {"title": "Gearbox or pulley drive design", "difficulty": "intermediate", "description": "Design a two-stage speed reducer with calculations, a full CAD assembly and a drawing set with tolerances."},
            {"title": "Plant energy or maintenance study", "difficulty": "beginner", "description": "Study a pump, compressor or boiler in a local plant or college lab and write a report on efficiency losses and maintenance fixes."},
        ],
        "interests_match": ["Engineering & Manufacturing", "Automobile & Aerospace", "Problem Solving", "Technology"],
        "work_style": "field",
    },
    {
        "name": "Civil Engineer",
        "field": "Core Engineering",
        "category": "Infrastructure & Construction",
        "description": (
            "Civil engineers plan, design and supervise the construction of buildings, roads, bridges, water supply, drainage and other infrastructure. "
            "In India they work with construction and EPC companies, real-estate developers, design consultancies, and government bodies such as PWD, CPWD, NHAI, railways and municipal corporations."
        ),
        "required_skills": [
            {"skill": "Structural Analysis", "level": 80},
            {"skill": "Surveying & Site Management", "level": 75},
            {"skill": "AutoCAD & CAD Drafting", "level": 75},
            {"skill": "Mathematics", "level": 70},
            {"skill": "Project Management", "level": 65},
            {"skill": "Excel & Spreadsheets", "level": 60},
            {"skill": "Environmental Science", "level": 50},
            {"skill": "Communication", "level": 65},
        ],
        "education_requirements": [
            "B.E./B.Tech Civil Engineering (JEE Main / state CETs)",
            "Diploma in Civil Engineering (for Junior Engineer roles, e.g. SSC JE)",
            "GATE (CE) for M.Tech admissions and PSU recruitment",
            "UPSC Engineering Services Examination (Civil) or State PSC Assistant Engineer exams",
            "M.Tech in Structural, Geotechnical, Transportation or Construction Management",
        ],
        "average_salary_range": "₹3L – ₹18L+",
        "responsibilities": [
            "Supervise site work daily to check quality, safety and progress against drawings",
            "Carry out surveying, setting out and levelling for foundations, roads and structures",
            "Analyse and design structural members such as beams, columns and footings to IS codes",
            "Prepare quantity estimates, bills of quantities and contractor bills",
            "Coordinate with architects, contractors, clients and approving authorities",
        ],
        "related_careers": ["Architect", "Environmental Scientist", "Mechanical Engineer"],
        "learning_resources": [
            {"title": "NPTEL: Design of Reinforced Concrete Structures (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105105105", "type": "course"},
            {"title": "NPTEL: Surveying (IIT Roorkee)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105107122", "type": "course"},
            {"title": "Indian Standards (IS codes) public library", "provider": "Public.Resource.Org", "url": "https://law.resource.org/pub/in/manifest.in.html", "type": "docs"},
        ],
        "projects": [
            {"title": "G+2 residential building design", "difficulty": "intermediate", "description": "Prepare the AutoCAD plan, analyse the frame and design slabs, beams, columns and footings to IS 456 with a quantity estimate."},
            {"title": "Campus road and drainage survey", "difficulty": "beginner", "description": "Survey a stretch of campus road with a level and total station, then draw the longitudinal section and propose drainage fixes."},
        ],
        "interests_match": ["Civil Engineering & Infrastructure", "Architecture & Urban Planning", "Engineering & Manufacturing", "Problem Solving"],
        "work_style": "field",
    },
    {
        "name": "Electrical Engineer",
        "field": "Core Engineering",
        "category": "Power & Electrical Systems",
        "description": (
            "Electrical engineers design, install, operate and maintain systems that generate, transmit, distribute and use electric power, including motors, drives, substations and control panels. "
            "In India they work with power utilities and discoms, PSUs such as NTPC, POWERGRID and BHEL, renewable-energy developers, EPC contractors, electrical equipment makers and industrial plants."
        ),
        "required_skills": [
            {"skill": "Electronics & Circuit Design", "level": 75},
            {"skill": "Physics", "level": 70},
            {"skill": "Mathematics", "level": 75},
            {"skill": "MATLAB & Simulink", "level": 65},
            {"skill": "PLC & Industrial Automation", "level": 65},
            {"skill": "AutoCAD & CAD Drafting", "level": 50},
            {"skill": "Problem Solving", "level": 80},
            {"skill": "Technical Communication", "level": 60},
        ],
        "education_requirements": [
            "B.E./B.Tech Electrical or Electrical & Electronics Engineering",
            "Diploma in Electrical Engineering (for Junior Engineer and technician-supervisor roles)",
            "GATE (EE) for M.Tech admissions and PSU recruitment (e.g. NTPC, POWERGRID)",
            "UPSC Engineering Services Examination (Electrical) or state electricity board / State PSC Assistant Engineer exams",
            "BEE Certified Energy Auditor / Energy Manager examination (optional specialisation)",
        ],
        "average_salary_range": "₹3.5L – ₹20L+",
        "responsibilities": [
            "Design electrical layouts, single-line diagrams, cable sizing and protection schemes",
            "Test, commission and maintain transformers, switchgear, motors and drives",
            "Monitor substation or plant operations and respond to faults and outages safely",
            "Programme and troubleshoot PLC-based control panels in industrial plants",
            "Carry out load studies, energy audits and compliance with CEA safety regulations",
        ],
        "related_careers": ["Embedded Systems Engineer", "Mechanical Engineer", "Civil Engineer"],
        "learning_resources": [
            {"title": "NPTEL: Electrical Machines (IIT Delhi)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/108102146", "type": "course"},
            {"title": "NPTEL: Power System Analysis (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/108105067", "type": "course"},
            {"title": "Khan Academy: Electrical Engineering", "provider": "Khan Academy", "url": "https://www.khanacademy.org/science/electrical-engineering", "type": "course"},
        ],
        "projects": [
            {"title": "Rooftop solar system design", "difficulty": "intermediate", "description": "Size a grid-connected rooftop solar system for a house or hostel, including panel layout, inverter, cabling, protection and payback estimate."},
            {"title": "Motor starter control panel", "difficulty": "beginner", "description": "Wire and document a star-delta or DOL starter with protection relays, or simulate it with PLC ladder logic."},
        ],
        "interests_match": ["Engineering & Manufacturing", "Electronics & Hardware", "Environment & Sustainability", "Problem Solving"],
        "work_style": "field",
    },
    {
        "name": "Embedded Systems Engineer",
        "field": "Core Engineering",
        "category": "Embedded & IoT Hardware",
        "description": (
            "Embedded systems engineers write the firmware and design the hardware that runs inside devices such as vehicles, medical equipment, smart meters, appliances and industrial controllers. "
            "In India they work at automotive and semiconductor companies, global engineering and R&D centres in Bengaluru, Pune, Hyderabad and Chennai, electronics manufacturers and IoT start-ups."
        ),
        "required_skills": [
            {"skill": "C / C++", "level": 85},
            {"skill": "Embedded Systems & IoT", "level": 85},
            {"skill": "Electronics & Circuit Design", "level": 75},
            {"skill": "Linux Administration", "level": 55},
            {"skill": "Python", "level": 55},
            {"skill": "Git", "level": 60},
            {"skill": "Problem Solving", "level": 80},
            {"skill": "Attention to Detail", "level": 75},
        ],
        "education_requirements": [
            "B.E./B.Tech Electronics & Communication, Electrical & Electronics, Instrumentation or Computer Science",
            "GATE (EC/EE) for M.Tech admissions",
            "M.Tech in Embedded Systems, VLSI or Electronics Design",
            "C-DAC PG Diploma in Embedded Systems Design (PG-DESD)",
        ],
        "average_salary_range": "₹4L – ₹25L+",
        "responsibilities": [
            "Write and debug firmware in C/C++ for microcontrollers and their peripherals",
            "Bring up new boards, read schematics and datasheets, and debug with oscilloscopes and logic analysers",
            "Integrate sensors, communication protocols (UART, SPI, I2C, CAN) and wireless modules",
            "Work with RTOS or embedded Linux to meet timing, memory and power constraints",
            "Write test plans and documentation, and follow safety standards used in automotive or medical products",
        ],
        "related_careers": ["Electrical Engineer", "Software Developer", "AI/ML Engineer"],
        "learning_resources": [
            {"title": "NPTEL: Embedded System Design with ARM (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/106105193", "type": "course"},
            {"title": "Introduction to Embedded Systems Software and Development Environments", "provider": "Coursera (University of Colorado Boulder)", "url": "https://www.coursera.org/learn/introduction-embedded-systems", "type": "course"},
            {"title": "Arduino Documentation", "provider": "Arduino", "url": "https://docs.arduino.cc/", "type": "docs"},
        ],
        "projects": [
            {"title": "Smart energy meter prototype", "difficulty": "intermediate", "description": "Build a microcontroller-based meter that reads current and voltage sensors, logs data and sends readings over Wi-Fi to a dashboard."},
            {"title": "Bare-metal peripheral drivers", "difficulty": "advanced", "description": "Write register-level UART, timer and I2C drivers for an ARM Cortex-M board without vendor libraries, with a README and tests."},
        ],
        "interests_match": ["Electronics & Hardware", "Engineering & Manufacturing", "Technology", "Automobile & Aerospace", "Problem Solving"],
        "work_style": "office",
    },
    {
        "name": "Agricultural Officer",
        "field": "Science, Research & Agriculture",
        "category": "Agriculture & Extension",
        "description": (
            "Agricultural officers advise farmers on crops, soil, pests and water, implement government schemes, and assess farm credit and insurance. "
            "In India they work in state agriculture departments, as Agricultural Field Officers in public-sector banks, at NABARD and cooperatives, and with seed, fertiliser, agrochemical and agri-tech companies."
        ),
        "required_skills": [
            {"skill": "Biology & Life Sciences", "level": 80},
            {"skill": "Chemistry", "level": 65},
            {"skill": "Environmental Science", "level": 65},
            {"skill": "Economics", "level": 55},
            {"skill": "Banking Operations", "level": 50},
            {"skill": "Communication", "level": 80},
            {"skill": "Data Analysis", "level": 50},
            {"skill": "Problem Solving", "level": 65},
        ],
        "education_requirements": [
            "B.Sc (Hons) Agriculture from a State Agricultural University or ICAR-accredited college (4 years)",
            "IBPS Specialist Officer exam (Agricultural Field Officer) for public-sector banks",
            "State PSC / Subordinate Services Agriculture Officer or Agriculture Development Officer exams",
            "NABARD Grade A (Rural Development Banking Service) for specialist agriculture roles",
            "M.Sc Agriculture (ICAR AIEEA-PG) and ASRB NET / ARS for research and teaching",
        ],
        "average_salary_range": "₹3.5L – ₹15L+",
        "responsibilities": [
            "Visit farms and villages to diagnose crop, soil and pest problems and give advice",
            "Implement schemes such as soil health cards, crop insurance and irrigation subsidies, and verify beneficiaries",
            "Appraise, sanction and monitor Kisan Credit Card and farm loans (bank AFO roles)",
            "Organise farmer meetings, field demonstrations and training with KVKs and extension staff",
            "Collect and report crop area, yield and input data to the department or bank",
        ],
        "related_careers": ["Bank Probationary Officer", "Environmental Scientist", "Biotechnology Research Scientist"],
        "learning_resources": [
            {"title": "NPTEL: Basic Crop Production Practices (IIT Kanpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/126104001", "type": "course"},
            {"title": "NPTEL: Soil Science and Technology (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/126105016", "type": "course"},
            {"title": "Institute of Banking Personnel Selection (IBPS)", "provider": "IBPS", "url": "https://www.ibps.in/", "type": "docs"},
        ],
        "projects": [
            {"title": "Village crop and soil survey", "difficulty": "beginner", "description": "Survey 20 farms in a nearby village, record crops, soil test results and problems, and write an advisory note for each group of farmers."},
            {"title": "Kisan Credit Card appraisal case study", "difficulty": "intermediate", "description": "Prepare a scale-of-finance based loan appraisal and repayment plan for a sample farm family, as a bank AFO would."},
        ],
        "interests_match": ["Agriculture & Food", "Environment & Sustainability", "Government & Public Service", "Banking, Investment & Accounting"],
        "work_style": "field",
    },
]

EXTRAS = {
    "Mechanical Engineer": {
        "future_outlook": {
            "summary": (
                "Mechanical engineering is one of India's largest engineering branches, feeding automobiles, capital goods, energy, defence and a growing manufacturing base. "
                "Entry is competitive because many graduates are produced each year, and core jobs favour those with strong CAD, manufacturing and problem-solving skills or a good GATE score. "
                "The big change is the shift towards electric vehicles, automation and simulation-led design."
            ),
            "demand_trend": "stable",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Hiring continues in automobile and auto-component firms, engineering services companies and plant maintenance, but fresher pay in private core roles is often modest. "
                        "PSU recruitment through GATE and ESE remains highly competitive, with few seats relative to applicants. "
                        "Graduates with hands-on CAD, GD&T and shop-floor internship experience find openings more easily than those with marks alone."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Electric vehicles, battery thermal management, renewable energy equipment and defence manufacturing are likely to add new design and production roles. "
                        "Simulation (FEA, CFD) and digital manufacturing tools will become standard expectations rather than specialisations. "
                        "Engineers who combine mechanical basics with electronics, controls or data skills will have more options."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "The role will likely become more interdisciplinary, working on mechatronic systems, smart factories and sustainable products. "
                        "Generative design and AI will produce many design options, but engineers will still judge safety, manufacturability, cost and reliability. "
                        "Physical plant work, commissioning and field troubleshooting will stay human-led for a long time."
                    ),
                },
            ],
            "ai_impact": (
                "AI and generative design tools can draft CAD geometry, run optimisation studies and predict machine failures from sensor data. "
                "Engineering judgement, testing, root-cause analysis and hands-on plant knowledge grow in value."
            ),
            "automation_exposure": "medium",
            "automation_note": "Drafting and routine calculations are increasingly automated, while design decisions, testing and on-site work need people.",
            "future_proof_skills": [
                "Strong fundamentals in mechanics and thermal sciences",
                "Simulation (FEA/CFD)",
                "Design for manufacturing and GD&T",
                "Mechatronics and controls basics",
                "Data-driven maintenance",
            ],
            "sources": [
                {"title": "US BLS Occupational Outlook Handbook: Mechanical Engineers", "url": "https://www.bls.gov/ooh/architecture-and-engineering/mechanical-engineers.htm"},
                {"title": "IBEF: Manufacturing Sector in India", "url": "https://www.ibef.org/industry/manufacturing-sector-india"},
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Graduate Engineer Trainee / Design Engineer", "focus": "Learn company processes on the shop floor or in the design office and handle defined tasks."},
            {"stage": "2–5 years", "title": "Mechanical Engineer / Production or Design Engineer", "focus": "Own components, lines or maintenance areas and solve quality and reliability problems."},
            {"stage": "5–8 years", "title": "Senior Engineer / Assistant Manager", "focus": "Lead small teams, projects and vendor development."},
            {"stage": "8–12 years", "title": "Manager / Lead Engineer", "focus": "Manage a plant function, product line or engineering team and its budget."},
            {"stage": "12+ years", "title": "Plant Head / Head of Engineering / Chief Engineer", "focus": "Set technical direction, capacity plans and safety standards across operations."},
        ],
        "roadmap": [
            {
                "title": "Engineering Mechanics and Strength of Materials",
                "duration": "6 weeks",
                "skill": "Physics",
                "description": (
                    "Master free-body diagrams, stresses, strains, bending, torsion and deflection. "
                    "These are the base for every design calculation and carry heavy weight in GATE ME."
                ),
                "weekly_plan": [
                    "Week 1: Statics, free-body diagrams and friction",
                    "Week 2: Stress, strain and material properties",
                    "Week 3–4: Shear force, bending moment, bending and shear stresses",
                    "Week 5: Torsion of shafts and deflection of beams",
                    "Week 6: Columns, combined stresses and a set of GATE past questions",
                ],
                "milestone_project": "A worked calculation sheet sizing a shaft and a simply supported beam for given loads, checked against a spreadsheet.",
                "checkpoint": "You're ready to move on when you can draw SFD/BMD for any standard beam and find the maximum stress without notes.",
                "coach_tip": "Solve problems by hand every day; speed in mechanics comes from practice, not from watching lectures.",
                "resources": [
                    {"title": "NPTEL: Strength of Materials (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105105108", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Mechanics of Solids (IIT Madras)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105106116", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Thermodynamics and Fluid Mechanics",
                "duration": "6 weeks",
                "skill": "Physics",
                "description": (
                    "Learn the laws of thermodynamics, cycles, properties of steam and gases, and fluid statics and dynamics. "
                    "These power engines, turbines, pumps, HVAC and process plants where many Indian mechanical jobs are."
                ),
                "weekly_plan": [
                    "Week 1–2: Laws of thermodynamics, entropy and properties of pure substances",
                    "Week 3: Power and refrigeration cycles",
                    "Week 4: Fluid properties, statics and Bernoulli's equation",
                    "Week 5: Pipe flow, losses and pumps",
                    "Week 6: Mixed problem sets and GATE past questions",
                ],
                "milestone_project": "An efficiency analysis of a Rankine cycle or a pump-pipe system with calculations and a short report.",
                "checkpoint": "You're ready to move on when you can analyse a basic power cycle and size a pipe for a given flow.",
                "coach_tip": "Keep a one-page formula and assumptions sheet; most errors in thermal problems come from wrong assumptions.",
                "resources": [
                    {"title": "NPTEL: Basic Thermodynamics (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/112105123", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Fluid Mechanics (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/112105171", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Engineering Drawing and 2D CAD",
                "duration": "4 weeks",
                "skill": "AutoCAD & CAD Drafting",
                "description": (
                    "Learn projections, sections, dimensioning, limits, fits and tolerances, then produce clean drawings in a CAD tool. "
                    "Being able to read and create drawings is the first thing employers test."
                ),
                "weekly_plan": [
                    "Week 1: Orthographic and isometric projections",
                    "Week 2: Sectional views, dimensioning and title blocks",
                    "Week 3: Limits, fits, tolerances and surface finish symbols",
                    "Week 4: Drafting a complete part drawing in CAD",
                ],
                "milestone_project": "A complete drawing set for a flange coupling or bench vice with tolerances and a bill of materials.",
                "checkpoint": "You're ready to move on when you can read an unfamiliar production drawing and explain every dimension and symbol.",
                "coach_tip": "Redraw real drawings from a workshop or internship; industry drawings teach conventions faster than textbooks.",
                "resources": [
                    {"title": "NPTEL: Engineering Drawing and Computer Graphics (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/112105294", "type": "course", "cost": "free"},
                    {"title": "FreeCAD: Getting started", "provider": "FreeCAD", "url": "https://wiki.freecad.org/Getting_started", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "3D Modelling and Machine Design",
                "duration": "8 weeks",
                "skill": "SolidWorks / CATIA",
                "description": (
                    "Build parametric 3D parts and assemblies, then apply machine design to shafts, keys, bearings, gears, springs and fasteners. "
                    "Indian design and engineering services firms expect fluency in at least one 3D CAD tool such as SolidWorks, CATIA or Creo."
                ),
                "weekly_plan": [
                    "Week 1–2: Sketching, features and parametric part modelling",
                    "Week 3: Assemblies, mates and drawings from models",
                    "Week 4–5: Design against static and fatigue loads",
                    "Week 6–7: Shafts, bearings, gears and fasteners",
                    "Week 8: Full design of a small machine with CAD assembly",
                ],
                "milestone_project": "A gearbox or screw jack designed from calculations to a complete 3D assembly and drawing set.",
                "checkpoint": "You're ready to move on when you can take a design requirement to a checked CAD assembly on your own.",
                "coach_tip": "Use your college's CAD lab licence or a free edition, and put every model in a portfolio with its calculations.",
                "resources": [
                    {"title": "Onshape Learning Center", "provider": "Onshape", "url": "https://learn.onshape.com/", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Design of Machine Elements I (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/112105124", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Machine Design II (IIT Madras)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/112106137", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Manufacturing Processes and Shop-Floor Practice",
                "duration": "6 weeks",
                "skill": "Operations Management",
                "description": (
                    "Learn casting, forming, machining, welding, CNC and CAD/CAM, along with quality tools and lean basics. "
                    "Most freshers in India start in production, quality or maintenance, so this knowledge decides how fast you contribute."
                ),
                "weekly_plan": [
                    "Week 1: Casting, forming and joining processes",
                    "Week 2: Machining, tools and cutting parameters",
                    "Week 3: CNC programming and CAD/CAM basics",
                    "Week 4: Metrology, quality control and 7 QC tools",
                    "Week 5–6: Lean, 5S, OEE and a plant or workshop visit report",
                ],
                "milestone_project": "A process plan and cost estimate for manufacturing one of your designed parts, with a CNC program for one operation.",
                "checkpoint": "You're ready to move on when you can choose a process for a part and explain its cost and quality trade-offs.",
                "coach_tip": "Push for a summer internship on a real shop floor; interviewers value what you did there more than grades.",
                "resources": [
                    {"title": "NPTEL: Fundamentals of Manufacturing Processes (IIT Roorkee)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/112107219", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Computer Aided Design and Manufacturing (IIT Delhi)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/112102101", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Numerical Tools and GATE / PSU Preparation",
                "duration": "3 months",
                "skill": "MATLAB & Simulink",
                "description": (
                    "Learn numerical methods and MATLAB for engineering calculations, then prepare systematically for GATE ME and, if interested, UPSC ESE and state AE exams. "
                    "A good GATE score opens M.Tech seats at IITs/NITs and PSU jobs."
                ),
                "weekly_plan": [
                    "Week 1–2: MATLAB basics, root finding and solving linear systems",
                    "Week 3–4: Numerical integration and ODEs applied to mechanical problems",
                    "Week 5–10: Subject-wise GATE revision with past papers",
                    "Week 11–12: Full-length mock tests and error analysis",
                ],
                "milestone_project": "A MATLAB script that simulates a spring-mass-damper system, plus a scored set of three full GATE mock tests.",
                "checkpoint": "You're ready when you consistently finish GATE mocks on time and can solve a vibration or heat transfer problem numerically.",
                "coach_tip": "Analyse every wrong answer in mocks; the review matters more than the number of tests you take.",
                "resources": [
                    {"title": "NPTEL: MATLAB Programming for Numerical Computation (IIT Madras)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/103106118", "type": "course", "cost": "free"},
                    GATE_PREP,
                    UPSC_ESE,
                ],
            },
        ],
    },
    "Civil Engineer": {
        "future_outlook": {
            "summary": (
                "Civil engineering in India is driven by large public spending on roads, railways, metros, housing, water supply and urban infrastructure. "
                "Demand for site and project engineers is steady, but fresher pay in private construction can be low and site conditions demanding. "
                "The work is shifting towards digital tools such as BIM, drone surveying and project management software."
            ),
            "demand_trend": "growing",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Infrastructure and real-estate projects keep hiring site engineers, quantity surveyors and junior design engineers. "
                        "Government jobs through SSC JE, state AE exams, GATE-based PSUs and ESE remain popular and very competitive. "
                        "Freshers who can use AutoCAD, estimate quantities and have site internship experience stand out."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "BIM, digital project controls and drone or GIS surveying will become common on large projects. "
                        "Climate-resilient design, water management and green buildings are likely to grow as specialisations. "
                        "Engineers with project management, contracts and planning skills will move into better-paid roles."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "Much drafting, estimation and scheduling will be automated, and design will rely more on integrated digital models. "
                        "Site judgement, safety leadership, dealing with contractors and communities, and approving designs will stay human responsibilities. "
                        "India's long-term urbanisation means civil engineers will remain needed, especially in maintenance and upgrading of ageing assets."
                    ),
                },
            ],
            "ai_impact": (
                "AI tools can speed up quantity take-off, schedule planning, drawing checks and progress monitoring from drone images. "
                "Site leadership, safety, structural judgement and stakeholder coordination grow in importance."
            ),
            "automation_exposure": "low",
            "automation_note": "Physical site work, inspections and accountability for safety are hard to automate, though office tasks are becoming faster.",
            "future_proof_skills": [
                "Structural and geotechnical fundamentals",
                "BIM and digital project controls",
                "Contract and project management",
                "Sustainable and climate-resilient design",
                "Site safety leadership",
            ],
            "sources": [
                {"title": "US BLS Occupational Outlook Handbook: Civil Engineers", "url": "https://www.bls.gov/ooh/architecture-and-engineering/civil-engineers.htm"},
                {"title": "IBEF: Infrastructure Sector in India", "url": "https://www.ibef.org/industry/infrastructure-sector-india"},
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Graduate Engineer Trainee / Site Engineer", "focus": "Supervise daily site work, measurements and quality checks under a senior engineer."},
            {"stage": "2–5 years", "title": "Project Engineer / Design Engineer / Quantity Surveyor", "focus": "Own a work package, a set of designs or billing for a project."},
            {"stage": "5–8 years", "title": "Senior Engineer / Assistant Project Manager", "focus": "Plan schedules, manage contractors and coordinate design and site teams."},
            {"stage": "8–12 years", "title": "Project Manager / Executive Engineer", "focus": "Deliver whole projects on time, cost and quality."},
            {"stage": "12+ years", "title": "General Manager / Chief Engineer", "focus": "Lead multiple projects, business development or a government engineering division."},
        ],
        "roadmap": [
            {
                "title": "Mechanics and Strength of Materials",
                "duration": "6 weeks",
                "skill": "Structural Analysis",
                "description": (
                    "Build a solid base in statics, stresses, bending, shear and deflection. "
                    "Every structural design and GATE CE structures question depends on these."
                ),
                "weekly_plan": [
                    "Week 1: Statics and free-body diagrams",
                    "Week 2: Stress, strain and elastic constants",
                    "Week 3–4: Shear force and bending moment diagrams, bending stresses",
                    "Week 5: Deflection of beams",
                    "Week 6: Columns and a GATE past-question set",
                ],
                "milestone_project": "A hand-calculated analysis of a floor beam carrying slab and wall loads, verified in a spreadsheet.",
                "checkpoint": "You're ready to move on when you can find reactions, SFD, BMD and deflection for any determinate beam.",
                "coach_tip": "Draw every problem neatly; clear diagrams prevent most mistakes.",
                "resources": [
                    {"title": "NPTEL: Strength of Materials (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105105108", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Mechanics of Solids (IIT Madras)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105106116", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Surveying and Site Setting-Out",
                "duration": "4 weeks",
                "skill": "Surveying & Site Management",
                "description": (
                    "Learn chain, compass, levelling, theodolite and total station surveying, and how to set out buildings and roads. "
                    "Site engineers use these skills from their first week."
                ),
                "weekly_plan": [
                    "Week 1: Linear measurement, compass traversing and errors",
                    "Week 2: Levelling and contouring",
                    "Week 3: Theodolite and total station",
                    "Week 4: Setting out foundations and curves, and a field exercise",
                ],
                "milestone_project": "A contour map and longitudinal section of a small plot or road prepared from your own field data.",
                "checkpoint": "You're ready to move on when you can run a levelling survey and close it within permissible error.",
                "coach_tip": "Volunteer for every survey camp and site visit; handling the instrument yourself is what builds confidence.",
                "resources": [
                    {"title": "NPTEL: Surveying (IIT Roorkee)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105107122", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Surveying (IIT Kanpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105104101", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Building Drawing and AutoCAD",
                "duration": "4 weeks",
                "skill": "AutoCAD & CAD Drafting",
                "description": (
                    "Learn building drawing conventions, plans, sections and elevations, and produce them in CAD. "
                    "Reading and preparing working drawings is a daily task on Indian sites and in design offices."
                ),
                "weekly_plan": [
                    "Week 1: Projections and drawing conventions",
                    "Week 2: Plans, sections and elevations of a small building",
                    "Week 3: Layers, blocks, dimensions and plotting in CAD",
                    "Week 4: Structural and reinforcement detailing drawings",
                ],
                "milestone_project": "A full drawing set for a two-bedroom house: plan, section, elevation and footing layout.",
                "checkpoint": "You're ready to move on when you can turn a hand sketch into a correctly layered, dimensioned CAD drawing.",
                "coach_tip": "Collect real sanctioned drawings from a site and study how professionals lay them out.",
                "resources": [
                    {"title": "NPTEL: Engineering Drawing (IIT Guwahati)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/112103019", "type": "course", "cost": "free"},
                    {"title": "FreeCAD: Getting started", "provider": "FreeCAD", "url": "https://wiki.freecad.org/Getting_started", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Structural Analysis and RCC Design to IS Codes",
                "duration": "8 weeks",
                "skill": "Structural Analysis",
                "description": (
                    "Analyse indeterminate structures and design RCC slabs, beams, columns and footings using limit state design. "
                    "Indian practice follows BIS codes such as IS 456 and IS 875, so learn to work directly from them."
                ),
                "weekly_plan": [
                    "Week 1–2: Indeterminate structures, slope-deflection and moment distribution",
                    "Week 3: Loads on buildings and load combinations",
                    "Week 4–5: Limit state design of beams and slabs",
                    "Week 6: Columns and footings",
                    "Week 7–8: Complete design of a small building frame",
                ],
                "milestone_project": "A design report for a G+2 frame with calculations, reinforcement details and code references.",
                "checkpoint": "You're ready to move on when you can design and detail an RCC beam and column to IS 456 without a solved example.",
                "coach_tip": "Keep the actual code open while studying; interviewers often ask which clause you used.",
                "resources": [
                    {"title": "NPTEL: Structural Analysis II (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105105109", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Design of Reinforced Concrete Structures (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105105105", "type": "course", "cost": "free"},
                    {"title": "Indian Standards (IS codes) public library", "provider": "Public.Resource.Org", "url": "https://law.resource.org/pub/in/manifest.in.html", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Soil Mechanics and Foundations",
                "duration": "5 weeks",
                "skill": "Structural Analysis",
                "description": (
                    "Learn soil properties, classification, compaction, consolidation, shear strength and bearing capacity. "
                    "Foundation choices depend on this, and geotechnical engineering is a high-scoring GATE CE subject."
                ),
                "weekly_plan": [
                    "Week 1: Soil formation, index properties and classification",
                    "Week 2: Permeability, seepage and compaction",
                    "Week 3: Consolidation and settlement",
                    "Week 4: Shear strength and earth pressure",
                    "Week 5: Bearing capacity and choice of foundation",
                ],
                "milestone_project": "A foundation recommendation note for a building based on a sample soil investigation report.",
                "checkpoint": "You're ready to move on when you can read a soil report and justify a foundation type and size.",
                "coach_tip": "Do the soil lab tests yourself in college; understanding how numbers are measured helps you trust or question them.",
                "resources": [
                    {"title": "NPTEL: Soil Mechanics (IIT Guwahati)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105103097", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Geotechnical Engineering 1 (IIT Bombay)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105101201", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Estimation, Construction Management and Exam Preparation",
                "duration": "3 months",
                "skill": "Project Management",
                "description": (
                    "Learn quantity estimation, rate analysis, scheduling, contracts and site safety, using CPWD schedules of rates as a reference. "
                    "In parallel, prepare for GATE CE, SSC JE or state AE exams, or UPSC ESE if you aim for government service."
                ),
                "weekly_plan": [
                    "Week 1–2: Quantity estimation and bills of quantities",
                    "Week 3: Rate analysis and CPWD/state schedules of rates",
                    "Week 4–5: CPM/PERT scheduling and contracts",
                    "Week 6–12: Subject-wise exam revision with past papers and mocks",
                ],
                "milestone_project": "A detailed estimate and bar-chart schedule for a small building, plus scores from three full mock tests.",
                "checkpoint": "You're ready when you can price a small building and plan its schedule, and your mock scores are consistent.",
                "coach_tip": "Learn Excel well for estimates and billing; it is used on almost every Indian site.",
                "resources": [
                    {"title": "NPTEL: Principles of Construction Management (IIT Kanpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/105104161", "type": "course", "cost": "free"},
                    {"title": "Central Public Works Department (schedules of rates and manuals)", "provider": "CPWD", "url": "https://cpwd.gov.in/", "type": "docs", "cost": "free"},
                    GATE_PREP,
                ],
            },
        ],
    },
    "Electrical Engineer": {
        "future_outlook": {
            "summary": (
                "India's power sector is expanding and changing, with rising electricity demand, large renewable-energy additions, grid upgrades and growing use of electric vehicles. "
                "Utilities, PSUs, EPC contractors, equipment makers and industrial plants employ electrical engineers, though PSU and government entry through GATE and state exams is highly competitive. "
                "The big shift is towards renewables, storage, smart grids and power electronics."
            ),
            "demand_trend": "growing",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Solar, wind, transmission and substation projects are creating roles in design, commissioning and operations. "
                        "Private EPC and equipment firms hire freshers who understand machines, protection and wiring standards, while PSUs recruit mainly through GATE EE. "
                        "Practical exposure through internships at substations or plants makes a clear difference."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Battery storage, EV charging infrastructure, smart meters and grid automation will need engineers who combine power systems with electronics and data. "
                        "Energy efficiency and auditing work will grow in industries under regulatory pressure. "
                        "Engineers who can use simulation tools and understand protection and power quality will be in demand."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "Grids will be more digital and decentralised, with more automated monitoring and control. "
                        "Engineers will focus on system planning, reliability, cyber-physical security and integration of new technologies. "
                        "Field commissioning, fault handling and responsibility for electrical safety will remain human work."
                    ),
                },
            ],
            "ai_impact": (
                "AI can forecast load and renewable output, detect faults from sensor data and help with design calculations. "
                "System planning, protection coordination, safety and on-site commissioning grow in value."
            ),
            "automation_exposure": "low",
            "automation_note": "Monitoring and analysis are increasingly automated, but installation, testing and safety-critical decisions need qualified engineers on site.",
            "future_proof_skills": [
                "Power systems and protection",
                "Power electronics and drives",
                "Renewable energy and storage integration",
                "Industrial automation (PLC/SCADA)",
                "Electrical safety and standards",
            ],
            "sources": [
                {"title": "US BLS Occupational Outlook Handbook: Electrical and Electronics Engineers", "url": "https://www.bls.gov/ooh/architecture-and-engineering/electrical-and-electronics-engineers.htm"},
                {"title": "IBEF: Power Sector in India", "url": "https://www.ibef.org/industry/power-sector-india"},
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Graduate Engineer Trainee / Junior Electrical Engineer", "focus": "Assist in installation, testing, maintenance and drawings under supervision."},
            {"stage": "2–5 years", "title": "Electrical Engineer / Commissioning or Design Engineer", "focus": "Own substations, plant sections or design packages end to end."},
            {"stage": "5–8 years", "title": "Senior Engineer / Assistant Manager", "focus": "Lead projects, protection studies and teams of technicians."},
            {"stage": "8–12 years", "title": "Manager / Executive Engineer", "focus": "Manage operations, projects or a design department with budget responsibility."},
            {"stage": "12+ years", "title": "General Manager / Chief Electrical Engineer", "focus": "Set technical strategy, safety policy and investment plans for power assets."},
        ],
        "roadmap": [
            {
                "title": "Electrical Circuits and Network Theory",
                "duration": "5 weeks",
                "skill": "Electronics & Circuit Design",
                "description": (
                    "Learn DC and AC circuit analysis, network theorems, phasors, power in AC circuits and three-phase systems. "
                    "Everything in machines and power systems builds on these."
                ),
                "weekly_plan": [
                    "Week 1: KCL, KVL, nodal and mesh analysis",
                    "Week 2: Network theorems",
                    "Week 3: Transients in RL, RC and RLC circuits",
                    "Week 4: AC phasors, power and power factor",
                    "Week 5: Three-phase circuits and a problem set",
                ],
                "milestone_project": "A solved and simulated analysis of a three-phase load with power factor correction.",
                "checkpoint": "You're ready to move on when you can analyse any linear circuit in time and phasor domains.",
                "coach_tip": "Verify hand calculations with a free circuit simulator to build intuition.",
                "resources": [
                    {"title": "NPTEL: Basic Electrical Circuits (IIT Madras)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/108106172", "type": "course", "cost": "free"},
                    {"title": "Khan Academy: Electrical Engineering", "provider": "Khan Academy", "url": "https://www.khanacademy.org/science/electrical-engineering", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Electrical Machines",
                "duration": "6 weeks",
                "skill": "Physics",
                "description": (
                    "Understand transformers, DC machines, induction motors and synchronous machines, including testing and performance. "
                    "Machines are the backbone of industry and a major part of GATE EE and PSU interviews."
                ),
                "weekly_plan": [
                    "Week 1: Magnetic circuits and transformers",
                    "Week 2: Transformer tests, efficiency and three-phase connections",
                    "Week 3: DC machines",
                    "Week 4–5: Induction motors, starting and speed control",
                    "Week 6: Synchronous machines",
                ],
                "milestone_project": "A lab-style report on open-circuit and short-circuit tests of a transformer with efficiency and regulation calculations.",
                "checkpoint": "You're ready to move on when you can explain and calculate the performance of a transformer and an induction motor.",
                "coach_tip": "Spend extra time in the machines lab; seeing a motor start and load up makes the equations stick.",
                "resources": [
                    {"title": "NPTEL: Electrical Machines (IIT Delhi)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/108102146", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Electrical Machines I (IIT Madras)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/108106071", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Power Systems and Protection",
                "duration": "8 weeks",
                "skill": "Mathematics",
                "description": (
                    "Study generation, transmission, distribution, load flow, fault analysis, stability and protection with relays and circuit breakers. "
                    "These topics are central to utility, PSU and EPC work and follow CEA regulations in India."
                ),
                "weekly_plan": [
                    "Week 1–2: Per-unit system, transmission line parameters and performance",
                    "Week 3–4: Load flow studies",
                    "Week 5: Symmetrical and unsymmetrical faults",
                    "Week 6: Stability",
                    "Week 7–8: Relays, circuit breakers and protection schemes",
                ],
                "milestone_project": "A load flow and short-circuit study of a small sample network with a protection coordination sketch.",
                "checkpoint": "You're ready to move on when you can calculate fault currents and choose basic protection for a feeder.",
                "coach_tip": "Visit a substation if you can; linking single-line diagrams to real equipment helps enormously.",
                "resources": [
                    {"title": "NPTEL: Power System Analysis (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/108105067", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Power System Protection (IIT Bombay)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/108101039", "type": "course", "cost": "free"},
                    {"title": "Central Electricity Authority (regulations and reports)", "provider": "CEA", "url": "https://cea.nic.in/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Power Electronics, Drives and Control",
                "duration": "6 weeks",
                "skill": "MATLAB & Simulink",
                "description": (
                    "Learn converters, inverters, motor drives and control systems, and simulate them. "
                    "Power electronics is at the heart of solar inverters, EV chargers and variable-speed drives."
                ),
                "weekly_plan": [
                    "Week 1: Power semiconductor devices and rectifiers",
                    "Week 2: DC-DC converters and inverters",
                    "Week 3: Motor drives",
                    "Week 4–5: Control system basics, transfer functions and stability",
                    "Week 6: Simulating a converter or drive",
                ],
                "milestone_project": "A simulation of a buck converter or solar inverter with closed-loop control and a short report.",
                "checkpoint": "You're ready to move on when you can simulate a converter and explain its waveforms and control loop.",
                "coach_tip": "Change one parameter at a time in simulation and predict the result before running it.",
                "resources": [
                    {"title": "NPTEL: Power Electronics (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/108105066", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Control Systems (IIT Madras)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/107106081", "type": "course", "cost": "free"},
                    {"title": "NPTEL: MATLAB Programming for Numerical Computation (IIT Madras)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/103106118", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "PLC and Industrial Automation",
                "duration": "4 weeks",
                "skill": "PLC & Industrial Automation",
                "description": (
                    "Learn sensors, actuators, ladder logic, PLC programming and SCADA basics. "
                    "Many Indian plant, EPC and automation jobs expect electrical engineers to handle control panels."
                ),
                "weekly_plan": [
                    "Week 1: Sensors, actuators and control panel components",
                    "Week 2: Ladder logic and PLC programming basics",
                    "Week 3: Timers, counters and sequencing",
                    "Week 4: SCADA/HMI concepts and a small automation project",
                ],
                "milestone_project": "A ladder-logic program for a conveyor or tank-filling process tested in a PLC simulator.",
                "checkpoint": "You're ready to move on when you can write and debug a PLC program for a simple sequential process.",
                "coach_tip": "Short vendor or institute PLC trainings are useful, but make sure you practise programming yourself.",
                "resources": [
                    {"title": "NPTEL: Industrial Automation and Control (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/108105088", "type": "course", "cost": "free"},
                    {"title": "OpenPLC Project", "provider": "OpenPLC", "url": "https://www.openplcproject.com/", "type": "practice", "cost": "free"},
                ],
            },
            {
                "title": "Energy Efficiency, Renewables and GATE / PSU Preparation",
                "duration": "3 months",
                "skill": "Problem Solving",
                "description": (
                    "Learn energy auditing basics and renewable-energy system design, and prepare for GATE EE, UPSC ESE or state electricity board AE exams. "
                    "Bureau of Energy Efficiency material is a useful reference if you want to take the energy auditor exam later."
                ),
                "weekly_plan": [
                    "Week 1–2: Energy audits, tariffs and power factor improvement",
                    "Week 3–4: Solar PV and grid integration basics",
                    "Week 5–10: Subject-wise GATE revision with past papers",
                    "Week 11–12: Full-length mock tests and error analysis",
                ],
                "milestone_project": "A mini energy audit of your hostel or department with savings estimates, plus scores from three full mock tests.",
                "checkpoint": "You're ready when you can recommend energy savings with numbers and your mock scores are consistent.",
                "coach_tip": "Revise machines and power systems most; they carry the most weight in core electrical exams.",
                "resources": [
                    {"title": "Bureau of Energy Efficiency", "provider": "BEE, Government of India", "url": "https://beeindia.gov.in/", "type": "docs", "cost": "free"},
                    GATE_PREP,
                    UPSC_ESE,
                ],
            },
        ],
    },
    "Embedded Systems Engineer": {
        "future_outlook": {
            "summary": (
                "Embedded systems work in India is concentrated in automotive, industrial, consumer electronics, medical device and semiconductor R&D centres. "
                "Demand is growing with electric vehicles, IoT and government support for electronics and semiconductor manufacturing, but employers expect strong C and hardware debugging skills from day one. "
                "The big change is more connected, secure and AI-capable devices."
            ),
            "demand_trend": "growing",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Automotive electronics, EV and battery management, smart meters and industrial IoT continue to hire firmware engineers. "
                        "Freshers with microcontroller projects, clean C code and knowledge of protocols such as UART, SPI, I2C and CAN have a clear edge. "
                        "Competition for roles at large R&D centres is strong, so a visible project portfolio matters."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Electronics and semiconductor manufacturing supported by national missions is likely to add design, validation and testing roles in India. "
                        "Embedded Linux, functional safety (such as ISO 26262 in automotive), cybersecurity and running small AI models on devices will grow as specialisations. "
                        "Engineers who understand both hardware and software will move ahead fastest."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "Devices will be more software-defined, updated over the air and connected to cloud and AI services. "
                        "Code generation tools will write more routine drivers, but system architecture, hardware-software trade-offs, safety and security will remain human-led. "
                        "Deep knowledge of how hardware actually behaves will stay valuable as tools change."
                    ),
                },
            ],
            "ai_impact": (
                "AI assistants can generate boilerplate drivers, explain datasheets and suggest fixes, and more products will run AI models at the edge. "
                "Hardware debugging, real-time design, safety certification and system architecture grow in value."
            ),
            "automation_exposure": "medium",
            "automation_note": "Routine firmware coding is increasingly assisted by AI, but board bring-up, timing issues and safety-critical design need engineers.",
            "future_proof_skills": [
                "Embedded C and computer architecture",
                "Hardware debugging with lab instruments",
                "RTOS and embedded Linux",
                "Embedded security and functional safety",
                "Edge AI deployment",
            ],
            "sources": [
                {"title": "US BLS Occupational Outlook Handbook: Electrical and Electronics Engineers", "url": "https://www.bls.gov/ooh/architecture-and-engineering/electrical-and-electronics-engineers.htm"},
                {"title": "IBEF: Electronics System Design & Manufacturing", "url": "https://www.ibef.org/industry/electronics-system-design-manufacturing-esdm"},
                {"title": "India Semiconductor Mission", "url": "https://ism.gov.in/"},
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Trainee / Junior Embedded Software Engineer", "focus": "Write and test drivers and features on existing boards under guidance."},
            {"stage": "2–5 years", "title": "Embedded Systems Engineer", "focus": "Own firmware modules, board bring-up and integration of sensors and protocols."},
            {"stage": "5–8 years", "title": "Senior Embedded Engineer / Tech Lead", "focus": "Design firmware architecture, review code and lead small teams."},
            {"stage": "8–12 years", "title": "Embedded Architect / Engineering Manager", "focus": "Define hardware-software architecture and delivery for whole products."},
            {"stage": "12+ years", "title": "Principal Architect / Head of Embedded or Hardware R&D", "focus": "Set technology direction, platforms and safety and security practices."},
        ],
        "roadmap": [
            {
                "title": "C Programming for Embedded Work",
                "duration": "6 weeks",
                "skill": "C / C++",
                "description": (
                    "Learn C thoroughly: pointers, memory, structs, bit manipulation, volatile and the build process. "
                    "Most firmware in Indian automotive and industrial companies is written in C, and interviews test it deeply."
                ),
                "weekly_plan": [
                    "Week 1: Data types, operators and control flow",
                    "Week 2: Functions, arrays and strings",
                    "Week 3: Pointers and dynamic memory",
                    "Week 4: Structs, unions and bit manipulation",
                    "Week 5–6: Compilation, linking, makefiles and debugging",
                ],
                "milestone_project": "A ring buffer and a bit-field register library in C with unit tests.",
                "checkpoint": "You're ready to move on when you can explain what each line of a pointer-heavy C program does in memory.",
                "coach_tip": "Write small programs daily and read the compiler warnings; they teach you a lot.",
                "resources": [
                    {"title": "Learn C", "provider": "learn-c.org", "url": "https://www.learn-c.org/", "type": "practice", "cost": "free"},
                    {"title": "NPTEL: Problem Solving through Programming in C (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/106105171", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Digital Electronics and Circuit Basics",
                "duration": "5 weeks",
                "skill": "Electronics & Circuit Design",
                "description": (
                    "Learn logic gates, flip-flops, counters, ADC/DAC, basic analog circuits and how to read schematics. "
                    "Firmware engineers must understand the hardware their code controls."
                ),
                "weekly_plan": [
                    "Week 1: Number systems, logic gates and Boolean algebra",
                    "Week 2: Combinational circuits",
                    "Week 3: Sequential circuits, flip-flops and counters",
                    "Week 4: ADC, DAC and sensor interfacing basics",
                    "Week 5: Reading schematics and drawing one in a PCB tool",
                ],
                "milestone_project": "A schematic and PCB layout of a sensor breakout board with a microcontroller header.",
                "checkpoint": "You're ready to move on when you can read a microcontroller board schematic and trace every signal.",
                "coach_tip": "Keep a multimeter and a breadboard at hand and build the circuits you study.",
                "resources": [
                    {"title": "NPTEL: Digital Electronic Circuits (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/108105132", "type": "course", "cost": "free"},
                    {"title": "KiCad Documentation", "provider": "KiCad", "url": "https://docs.kicad.org/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Microcontrollers and Peripherals",
                "duration": "6 weeks",
                "skill": "Embedded Systems & IoT",
                "description": (
                    "Program microcontrollers: GPIO, timers, interrupts, ADC, PWM and serial protocols such as UART, SPI and I2C. "
                    "Start with Arduino for speed, then move to register-level programming."
                ),
                "weekly_plan": [
                    "Week 1: Microcontroller architecture and GPIO",
                    "Week 2: Timers, interrupts and PWM",
                    "Week 3: ADC and sensor reading",
                    "Week 4: UART, SPI and I2C",
                    "Week 5–6: A multi-sensor project with a display",
                ],
                "milestone_project": "A weather station that reads two sensors over I2C/SPI and shows data on an LCD, with documented code.",
                "checkpoint": "You're ready to move on when you can bring up a new sensor from its datasheet alone.",
                "coach_tip": "If you do not have hardware yet, use an online simulator, but move to a real board as soon as you can.",
                "resources": [
                    {"title": "NPTEL: Microprocessors and Microcontrollers (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/108105102", "type": "course", "cost": "free"},
                    {"title": "Arduino Documentation", "provider": "Arduino", "url": "https://docs.arduino.cc/", "type": "docs", "cost": "free"},
                    {"title": "Wokwi online microcontroller simulator", "provider": "Wokwi", "url": "https://wokwi.com/", "type": "practice", "cost": "free"},
                ],
            },
            {
                "title": "ARM Cortex-M and Real-Time Operating Systems",
                "duration": "6 weeks",
                "skill": "Embedded Systems & IoT",
                "description": (
                    "Work on ARM Cortex-M boards (such as STM32), learn startup code, the memory map and DMA, then use an RTOS for tasks, queues and semaphores. "
                    "Most industrial and automotive products use ARM with an RTOS."
                ),
                "weekly_plan": [
                    "Week 1: ARM Cortex-M architecture and toolchain",
                    "Week 2: Startup code, linker scripts and memory map",
                    "Week 3: Interrupts, NVIC and DMA",
                    "Week 4–5: RTOS tasks, scheduling, queues and semaphores",
                    "Week 6: A multi-task RTOS project",
                ],
                "milestone_project": "A FreeRTOS application with separate tasks for sensing, logging and communication, with timing measurements.",
                "checkpoint": "You're ready to move on when you can explain and fix a priority inversion or race condition in your code.",
                "coach_tip": "Learn to use a hardware debugger and breakpoints early; it will save you many hours.",
                "resources": [
                    {"title": "NPTEL: Embedded System Design with ARM (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/106105193", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Real Time Operating System (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/106105172", "type": "course", "cost": "free"},
                    {"title": "FreeRTOS Documentation", "provider": "FreeRTOS", "url": "https://www.freertos.org/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Embedded Linux, Tooling and Version Control",
                "duration": "5 weeks",
                "skill": "Linux Administration",
                "description": (
                    "Use Linux for development, learn cross-compilation, Git, and the basics of embedded Linux on boards such as Raspberry Pi. "
                    "Larger products in India increasingly run embedded Linux alongside microcontrollers."
                ),
                "weekly_plan": [
                    "Week 1: Linux command line and shell scripting",
                    "Week 2: Git workflows and code review",
                    "Week 3: Cross-compilation and build systems",
                    "Week 4–5: Boot process, device tree and a simple driver on an embedded Linux board",
                ],
                "milestone_project": "A Raspberry Pi or similar board running a custom service that reads a sensor through a kernel interface, managed in Git.",
                "checkpoint": "You're ready to move on when you can cross-compile, deploy and debug code on an embedded Linux board.",
                "coach_tip": "Keep all your projects on a public Git profile with clear READMEs; recruiters check them.",
                "resources": [
                    {"title": "Introduction to Embedded Systems Software and Development Environments", "provider": "Coursera (University of Colorado Boulder)", "url": "https://www.coursera.org/learn/introduction-embedded-systems", "type": "course", "cost": "free to audit"},
                    {"title": "Bootlin training materials (embedded Linux)", "provider": "Bootlin", "url": "https://bootlin.com/docs/", "type": "docs", "cost": "free"},
                    {"title": "Pro Git book", "provider": "git-scm.com", "url": "https://git-scm.com/book/en/v2", "type": "book", "cost": "free"},
                ],
            },
            {
                "title": "IoT Connectivity and a Complete Product",
                "duration": "6 weeks",
                "skill": "Python",
                "description": (
                    "Connect devices to the cloud over Wi-Fi or BLE, use Python for test scripts and data handling, and build a complete product prototype. "
                    "A finished, documented product is the strongest proof for embedded interviews."
                ),
                "weekly_plan": [
                    "Week 1: IoT architecture and protocols (MQTT, HTTP, BLE)",
                    "Week 2: Wi-Fi or BLE connectivity on a microcontroller",
                    "Week 3: Python scripts for serial testing and data logging",
                    "Week 4–5: Integrating hardware, firmware and a simple dashboard",
                    "Week 6: Testing, power measurement and documentation",
                ],
                "milestone_project": "A smart energy meter or asset tracker prototype with firmware, Python test scripts, a dashboard and a demo video.",
                "checkpoint": "You're ready to apply when you can demo a working product and explain every design decision in it.",
                "coach_tip": "Measure power consumption and document it; it shows interviewers you think like a product engineer.",
                "resources": [
                    {"title": "NPTEL: Introduction to Internet of Things (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/106105166", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Embedded Systems Design (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/106105159", "type": "course", "cost": "free"},
                ],
            },
        ],
    },
    "Agricultural Officer": {
        "future_outlook": {
            "summary": (
                "Agriculture employs a large share of India's workforce, and governments, banks and agri-businesses need trained graduates to deliver advice, credit and schemes to farmers. "
                "Government and bank posts are secure but limited and filled through competitive exams, while private agri-input and agri-tech firms offer more openings at varied pay. "
                "The big change is digital agriculture: soil health data, crop insurance technology, market platforms and climate-smart farming."
            ),
            "demand_trend": "stable",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Vacancies come through state agriculture department exams, IBPS SO Agricultural Field Officer recruitment and NABARD, and numbers vary year to year. "
                        "Seed, fertiliser, agrochemical and agri-tech companies hire B.Sc Agriculture graduates for field sales, farmer advisory and procurement. "
                        "Candidates who combine agronomy knowledge with banking awareness and good communication in the local language do best."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Digital platforms for soil health, crop insurance, market access and farm credit will change how officers work, with more data and less paperwork. "
                        "Climate change will increase demand for advice on water management, resilient varieties and natural or organic farming. "
                        "Officers who can use GIS, remote sensing and data tools will take on planning and monitoring roles."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "Routine advisories and monitoring will be increasingly automated through apps, drones and satellite data. "
                        "The role will likely become more about verifying data, solving complex local problems, building trust with farmers and coordinating value chains. "
                        "Field presence, judgement and communication with farming communities will remain human work."
                    ),
                },
            ],
            "ai_impact": (
                "AI and remote sensing can detect crop stress, forecast weather and pests and draft advisories in local languages. "
                "Field verification, farmer trust, credit judgement and scheme implementation grow in importance."
            ),
            "automation_exposure": "low",
            "automation_note": "Data collection and advisories are becoming digital, but field diagnosis, farmer engagement and loan appraisal still need people.",
            "future_proof_skills": [
                "Agronomy and soil science fundamentals",
                "Integrated pest and nutrient management",
                "Digital agriculture and GIS",
                "Rural credit and scheme knowledge",
                "Farmer communication in local languages",
            ],
            "sources": [
                {"title": "US BLS Occupational Outlook Handbook: Agricultural and Food Scientists", "url": "https://www.bls.gov/ooh/life-physical-and-social-science/agricultural-and-food-scientists.htm"},
                {"title": "IBEF: Agriculture in India", "url": "https://www.ibef.org/industry/agriculture-india"},
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Agricultural Field Officer / Agriculture Officer / Field Executive", "focus": "Visit farms, implement schemes or appraise farm loans under senior officers."},
            {"stage": "2–5 years", "title": "Agriculture Officer (block) / Senior Field Officer", "focus": "Manage a block, branch portfolio or sales territory independently."},
            {"stage": "5–8 years", "title": "Assistant Director / Manager (Agri Credit or Agri Business)", "focus": "Supervise officers, plan programmes and monitor targets across a district or region."},
            {"stage": "8–12 years", "title": "Deputy Director / Senior Manager", "focus": "Lead district-level agriculture planning, credit portfolios or regional business."},
            {"stage": "12+ years", "title": "Joint Director / Chief Manager / Head of Agri Business", "focus": "Shape policy implementation, large credit programmes or company strategy."},
        ],
        "roadmap": [
            {
                "title": "Crop Production and Agronomy",
                "duration": "6 weeks",
                "skill": "Biology & Life Sciences",
                "description": (
                    "Revise crop physiology, cropping systems, sowing, nutrient and water needs, and practices for major kharif and rabi crops. "
                    "Agronomy is the core of both state AO exams and the IBPS AFO professional knowledge paper."
                ),
                "weekly_plan": [
                    "Week 1: Crop classification, seasons and cropping systems",
                    "Week 2: Seeds, sowing and crop establishment",
                    "Week 3: Package of practices for cereals and pulses",
                    "Week 4: Oilseeds, commercial and horticultural crops",
                    "Week 5–6: Organic and natural farming, and a revision test",
                ],
                "milestone_project": "A crop calendar and package of practices for the three main crops of your district.",
                "checkpoint": "You're ready to move on when you can advise a farmer on sowing time, seed rate and fertiliser for a major local crop.",
                "coach_tip": "Talk to farmers and KVK scientists near you; local practice often differs from textbooks.",
                "resources": [
                    {"title": "NPTEL: Basic Crop Production Practices (IIT Kanpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/126104001", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Organic Farming for Sustainable Agricultural Production (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/126105014", "type": "course", "cost": "free"},
                ],
            },
            {
                "title": "Soil Science and Nutrient Management",
                "duration": "5 weeks",
                "skill": "Chemistry",
                "description": (
                    "Learn soil properties, soil testing, fertilisers, manures and integrated nutrient management. "
                    "Agriculture officers interpret soil health cards and recommend fertiliser doses, so this must be precise."
                ),
                "weekly_plan": [
                    "Week 1: Soil formation, physical and chemical properties",
                    "Week 2: Soil testing and interpreting soil health cards",
                    "Week 3: Fertilisers, manures and biofertilisers",
                    "Week 4: Problem soils and their reclamation",
                    "Week 5: Integrated nutrient management and practice questions",
                ],
                "milestone_project": "Fertiliser recommendations for five sample soil health cards, with reasons.",
                "checkpoint": "You're ready to move on when you can read a soil test report and give a balanced nutrient plan.",
                "coach_tip": "Learn fertiliser nutrient contents by heart; exams and farmers both ask for quick calculations.",
                "resources": [
                    {"title": "NPTEL: Soil Science and Technology (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/126105016", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Soil Fertility and Fertilizers (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/126105024", "type": "course", "cost": "free"},
                    {"title": "Soil Health Card portal", "provider": "Government of India", "url": "https://soilhealth.dac.gov.in/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Plant Protection and Integrated Pest Management",
                "duration": "5 weeks",
                "skill": "Biology & Life Sciences",
                "description": (
                    "Study major insect pests, diseases and weeds of Indian crops, and integrated pest management including safe pesticide use. "
                    "Pest outbreaks are among the most common problems farmers bring to officers."
                ),
                "weekly_plan": [
                    "Week 1: Insect pests of major crops",
                    "Week 2: Plant diseases and diagnosis",
                    "Week 3: Weeds and weed management",
                    "Week 4: IPM principles and biological control",
                    "Week 5: Pesticide safety and regulations",
                ],
                "milestone_project": "A photo-based field guide to ten common pests and diseases in your area with IPM recommendations.",
                "checkpoint": "You're ready to move on when you can identify common pests in the field and recommend an IPM-based response.",
                "coach_tip": "Carry a notebook and phone on farm visits and build your own pest image library.",
                "resources": [
                    {"title": "NPTEL: Integrated Pest Management (IIT Kanpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/126104003", "type": "course", "cost": "free"},
                    {"title": "Directorate of Plant Protection, Quarantine & Storage", "provider": "Government of India", "url": "https://ppqs.gov.in/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Water, Weather and Climate-Resilient Farming",
                "duration": "4 weeks",
                "skill": "Environmental Science",
                "description": (
                    "Learn irrigation methods, micro-irrigation, drainage, agro-meteorology and weather-based advisories. "
                    "Water scarcity and erratic monsoons make this knowledge central to modern extension work."
                ),
                "weekly_plan": [
                    "Week 1: Crop water requirement and irrigation scheduling",
                    "Week 2: Drip, sprinkler and drainage",
                    "Week 3: Weather forecasting and agro-advisories",
                    "Week 4: Climate-resilient practices and schemes such as PMKSY",
                ],
                "milestone_project": "A water-saving plan for a 2-hectare farm comparing flood and drip irrigation, including scheme support.",
                "checkpoint": "You're ready to move on when you can schedule irrigation for a crop and explain a weather-based advisory.",
                "coach_tip": "Follow your district's agro-advisories each week and compare them with what farmers actually do.",
                "resources": [
                    {"title": "NPTEL: Irrigation and Drainage (IIT Kharagpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/126105010", "type": "course", "cost": "free"},
                    {"title": "NPTEL: Weather Forecast in Agriculture and Agro-advisory (IIT Kanpur)", "provider": "NPTEL", "url": "https://nptel.ac.in/courses/126104005", "type": "course", "cost": "free"},
                    {"title": "Pradhan Mantri Krishi Sinchayee Yojana", "provider": "Government of India", "url": "https://pmksy.gov.in/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Agricultural Economics, Rural Credit and Schemes",
                "duration": "5 weeks",
                "skill": "Economics",
                "description": (
                    "Study farm economics, agricultural marketing, rural credit (Kisan Credit Card, scale of finance, priority sector lending) and major central and state schemes. "
                    "This is essential for bank AFO and NABARD roles and for implementing department schemes."
                ),
                "weekly_plan": [
                    "Week 1: Farm management and cost of cultivation",
                    "Week 2: Agricultural marketing, MSP and e-NAM",
                    "Week 3: Rural credit, KCC and priority sector lending",
                    "Week 4: Crop insurance and major schemes",
                    "Week 5: Loan appraisal case studies",
                ],
                "milestone_project": "A farm loan appraisal note using scale of finance for a sample farmer, with a repayment plan.",
                "checkpoint": "You're ready to move on when you can appraise a crop loan and explain which schemes a farmer qualifies for.",
                "coach_tip": "Read NABARD and ministry updates weekly; current schemes are asked in almost every exam and interview.",
                "resources": [
                    {"title": "National Bank for Agriculture and Rural Development", "provider": "NABARD", "url": "https://www.nabard.org/", "type": "docs", "cost": "free"},
                    {"title": "Department of Agriculture & Farmers Welfare", "provider": "Government of India", "url": "https://agriwelfare.gov.in/", "type": "docs", "cost": "free"},
                    {"title": "e-NAM (National Agriculture Market)", "provider": "Government of India", "url": "https://enam.gov.in/web/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Extension Skills and Exam Preparation",
                "duration": "3 months",
                "skill": "Communication",
                "description": (
                    "Learn extension methods, farmer group work and communication, and prepare for IBPS AFO, state AO and NABARD exams with past papers. "
                    "Good extension skills also help in interviews, which test how you would handle real field situations."
                ),
                "weekly_plan": [
                    "Week 1–2: Extension methods, KVKs, ATMA and farmer producer organisations",
                    "Week 3–4: Reasoning, English and quantitative aptitude for bank exams",
                    "Week 5–10: Subject-wise revision of agronomy, soils, plant protection and economics",
                    "Week 11–12: Full mock tests and interview practice",
                ],
                "milestone_project": "A farmer training session plan delivered to a group, plus scores from three full mock tests.",
                "checkpoint": "You're ready when your mock scores clear recent cut-offs and you can explain a scheme clearly to a farmer.",
                "coach_tip": "Practise explaining technical advice in simple local language; it is the skill that sets good officers apart.",
                "resources": [
                    {"title": "National Institute of Agricultural Extension Management", "provider": "MANAGE", "url": "https://www.manage.gov.in/", "type": "docs", "cost": "free"},
                    {"title": "Institute of Banking Personnel Selection (IBPS)", "provider": "IBPS", "url": "https://www.ibps.in/", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
}
