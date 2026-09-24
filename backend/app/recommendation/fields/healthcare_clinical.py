"""Healthcare & Life Sciences careers for CareerSync (data only)."""

_FIELD = "Healthcare & Life Sciences"

CAREERS = [
    {
        "name": "Doctor (Medical Officer)",
        "field": _FIELD,
        "category": "Clinical Medicine",
        "description": (
            "Doctors diagnose and treat illness, prescribe medicines, perform procedures and counsel patients and families. "
            "In India, MBBS graduates work as Medical Officers in government primary health centres and district hospitals, as "
            "Resident Medical Officers or casualty doctors in private hospitals, and in clinics, the armed forces and public health programmes."
        ),
        "required_skills": [
            {"skill": "Patient Care", "level": 90},
            {"skill": "Biology & Life Sciences", "level": 85},
            {"skill": "Pharmacology", "level": 80},
            {"skill": "First Aid & Emergency Care", "level": 85},
            {"skill": "Decision Making", "level": 85},
            {"skill": "Communication", "level": 80},
            {"skill": "Emotional Intelligence", "level": 70},
            {"skill": "Public Health", "level": 60},
        ],
        "education_requirements": [
            "NEET-UG (conducted by NTA) for MBBS admission",
            "MBBS (about 5.5 years including a one-year compulsory rotating internship)",
            "Registration with the National Medical Commission / State Medical Council to practise",
            "NEET-PG (conducted by NBEMS) for MD / MS / DNB specialisation",
            "State PSC or UPSC Combined Medical Services exam for government Medical Officer posts",
        ],
        "average_salary_range": "₹6L – ₹40L+",
        "responsibilities": [
            "Take histories, examine patients and arrive at a working diagnosis in OPD, wards or casualty",
            "Order and interpret investigations and prescribe evidence-based treatment",
            "Stabilise emergencies, perform minor procedures and refer patients to specialists when needed",
            "Maintain accurate case records, medico-legal documentation and death or birth certification",
            "Run national health programme activities such as immunisation, TB and maternal health at PHC level",
        ],
        "related_careers": ["Public Health Specialist", "Clinical Research Associate", "Registered Nurse"],
        "learning_resources": [
            {"title": "National Medical Commission (curriculum, registration and notices)", "provider": "NMC", "url": "https://www.nmc.org.in/", "type": "docs"},
            {"title": "Health and Medicine", "provider": "Khan Academy", "url": "https://www.khanacademy.org/science/health-and-medicine", "type": "course"},
            {"title": "MSD Manual Professional Version", "provider": "MSD Manuals", "url": "https://www.msdmanuals.com/professional", "type": "docs"},
        ],
        "projects": [
            {"title": "Clinical case log", "difficulty": "beginner", "description": "Keep a structured, anonymised log of 30 cases seen during postings with history, findings, differential diagnosis and management."},
            {"title": "Community health survey", "difficulty": "intermediate", "description": "Plan and report a small community medicine survey (for example anaemia or hypertension screening) with your department's guidance and consent procedures."},
        ],
        "interests_match": ["Healthcare & Medicine", "Pharma, Biotech & Life Sciences", "Research & Academia", "Government & Public Service"],
        "work_style": "field",
    },
    {
        "name": "Registered Nurse",
        "field": _FIELD,
        "category": "Nursing Care",
        "description": (
            "Registered nurses assess patients, give medicines and treatments, monitor recovery and educate patients and families. "
            "In India they work in government and private hospitals, ICUs, operation theatres, community health programmes, schools and "
            "industry, and many also build careers abroad."
        ),
        "required_skills": [
            {"skill": "Patient Care", "level": 90},
            {"skill": "First Aid & Emergency Care", "level": 80},
            {"skill": "Pharmacology", "level": 70},
            {"skill": "Biology & Life Sciences", "level": 70},
            {"skill": "Attention to Detail", "level": 85},
            {"skill": "Communication", "level": 80},
            {"skill": "Teamwork & Collaboration", "level": 80},
            {"skill": "Emotional Intelligence", "level": 75},
        ],
        "education_requirements": [
            "B.Sc Nursing (4 years, INC-recognised institution)",
            "GNM diploma (3 years; check current INC notices as this route is being phased out in favour of B.Sc Nursing)",
            "Post Basic B.Sc Nursing or M.Sc Nursing for advancement",
            "Registration as a Registered Nurse and Registered Midwife with the State Nursing Council",
            "Recruitment exams such as AIIMS NORCET and state nursing officer exams for government posts",
        ],
        "average_salary_range": "₹2.5L – ₹12L+",
        "responsibilities": [
            "Assess and record vital signs, symptoms and nursing care plans for assigned patients",
            "Prepare and administer medicines, IV fluids and injections safely using the correct checks",
            "Carry out procedures such as catheterisation, wound dressing and ventilator or monitor care as trained",
            "Hand over patients clearly between shifts and escalate deterioration to doctors promptly",
            "Educate patients and families on medicines, diet, hygiene and discharge care",
        ],
        "related_careers": ["Doctor (Medical Officer)", "Public Health Specialist", "Clinical Research Associate"],
        "learning_resources": [
            {"title": "Indian Nursing Council (syllabus, recognised institutions, notices)", "provider": "INC", "url": "https://www.indiannursingcouncil.org/", "type": "docs"},
            {"title": "Fundamentals of Nursing", "provider": "OpenStax", "url": "https://openstax.org/details/books/fundamentals-nursing", "type": "book"},
            {"title": "Clinical Nursing Skills", "provider": "OpenStax", "url": "https://openstax.org/details/books/clinical-nursing-skills", "type": "book"},
        ],
        "projects": [
            {"title": "Nursing care plan portfolio", "difficulty": "beginner", "description": "Write five complete nursing care plans (assessment, diagnosis, goals, interventions, evaluation) from your clinical postings, with patient details anonymised."},
            {"title": "Ward hand hygiene audit", "difficulty": "intermediate", "description": "With your supervisor's approval, observe hand hygiene compliance in a ward using the WHO five moments and present findings with simple improvement ideas."},
        ],
        "interests_match": ["Healthcare & Medicine", "Social Work & NGOs", "Psychology & Mental Health", "Teaching & Education"],
        "work_style": "field",
    },
    {
        "name": "Pharmacist",
        "field": _FIELD,
        "category": "Pharmacy Practice",
        "description": (
            "Pharmacists dispense medicines, check prescriptions for safety, counsel patients and manage drug supply and quality. "
            "In India they work in hospital pharmacies, retail and chain pharmacies, pharmaceutical manufacturing and quality roles, "
            "regulatory affairs, pharmacovigilance and government drug control departments."
        ),
        "required_skills": [
            {"skill": "Pharmacology", "level": 90},
            {"skill": "Chemistry", "level": 75},
            {"skill": "Attention to Detail", "level": 90},
            {"skill": "Patient Care", "level": 65},
            {"skill": "Communication", "level": 75},
            {"skill": "Laboratory Techniques", "level": 60},
            {"skill": "Customer Service", "level": 65},
            {"skill": "Retail Management", "level": 55},
        ],
        "education_requirements": [
            "D.Pharm (2 years plus practical training, PCI-approved institution)",
            "B.Pharm (4 years, PCI-approved institution)",
            "Pharm.D (6 years including internship) for clinical pharmacy roles",
            "Registration as a pharmacist with the State Pharmacy Council under the Pharmacy Act, 1948",
            "GPAT (conducted by NBEMS) for M.Pharm admission; state PSC exams for Drug Inspector posts",
        ],
        "average_salary_range": "₹2.5L – ₹12L+",
        "responsibilities": [
            "Review prescriptions for dose, interactions, allergies and legibility before dispensing",
            "Counsel patients on how and when to take medicines and what side effects to watch for",
            "Manage stock, storage conditions, expiry and Schedule H / H1 / X record keeping as required by law",
            "Report adverse drug reactions and support pharmacovigilance and antimicrobial stewardship",
            "Work with doctors and nurses on formularies, substitutions and safe medication practices",
        ],
        "related_careers": ["Clinical Research Associate", "Biotechnology Research Scientist", "Doctor (Medical Officer)"],
        "learning_resources": [
            {"title": "Pharmacy Council of India (regulations, approved institutions)", "provider": "PCI", "url": "https://www.pci.nic.in/", "type": "docs"},
            {"title": "Pharmacology for Nurses (open textbook)", "provider": "OpenStax", "url": "https://openstax.org/details/books/pharmacology", "type": "book"},
            {"title": "Indian Pharmacopoeia Commission (IP and PvPI)", "provider": "IPC", "url": "https://ipc.gov.in/", "type": "docs"},
        ],
        "projects": [
            {"title": "Patient counselling leaflets", "difficulty": "beginner", "description": "Create simple bilingual counselling leaflets for five commonly dispensed medicines covering dose, timing, side effects and storage."},
            {"title": "Prescription audit", "difficulty": "intermediate", "description": "With permission from a hospital or pharmacy, audit 50 anonymised prescriptions against WHO prescribing indicators and summarise the findings."},
        ],
        "interests_match": ["Pharma, Biotech & Life Sciences", "Healthcare & Medicine", "Research & Scientific Computing", "Entrepreneurship & Startups"],
        "work_style": "field",
    },
    {
        "name": "Physiotherapist",
        "field": _FIELD,
        "category": "Rehabilitation Therapy",
        "description": (
            "Physiotherapists assess movement and function and treat pain, injury and disability using exercise, manual therapy and "
            "electrotherapy. In India they work in hospitals, rehabilitation and neuro centres, private clinics, sports teams and "
            "fitness settings, elder care and home-visit practice."
        ),
        "required_skills": [
            {"skill": "Physiotherapy", "level": 90},
            {"skill": "Biology & Life Sciences", "level": 80},
            {"skill": "Patient Care", "level": 85},
            {"skill": "Physics", "level": 55},
            {"skill": "Communication", "level": 80},
            {"skill": "Problem Solving", "level": 75},
            {"skill": "Emotional Intelligence", "level": 70},
            {"skill": "Entrepreneurship", "level": 55},
        ],
        "education_requirements": [
            "BPT (Bachelor of Physiotherapy, about 4.5 years including a six-month internship)",
            "MPT (2 years) in orthopaedics, neurology, cardiorespiratory, sports or paediatrics",
            "Registration with the relevant state council or authority where applicable (physiotherapy is covered by the NCAHP Act, 2021)",
            "Short certifications in manual therapy, dry needling or sports rehabilitation after graduation",
        ],
        "average_salary_range": "₹2.5L – ₹12L+",
        "responsibilities": [
            "Assess posture, range of motion, strength, balance and function and set treatment goals",
            "Plan and deliver exercise programmes, manual therapy and electrotherapy",
            "Rehabilitate patients after fractures, surgery, stroke, spinal injury or cardiac and lung illness",
            "Teach home exercise programmes and ergonomic advice to patients and caregivers",
            "Record progress with outcome measures and adjust treatment plans",
        ],
        "related_careers": ["Doctor (Medical Officer)", "Registered Nurse", "Public Health Specialist"],
        "learning_resources": [
            {"title": "Musculoskeletal Anatomy", "provider": "Coursera", "url": "https://www.coursera.org/learn/anatomy403-1x", "type": "course"},
            {"title": "WHO fact sheet: Rehabilitation", "provider": "World Health Organization", "url": "https://www.who.int/news-room/fact-sheets/detail/rehabilitation", "type": "docs"},
            {"title": "Indian Association of Physiotherapists", "provider": "IAP", "url": "https://www.physiotherapyindia.org/", "type": "docs"},
        ],
        "projects": [
            {"title": "Home exercise programme booklet", "difficulty": "beginner", "description": "Design an illustrated home exercise booklet for knee osteoarthritis or low back pain, following WHO guidance and your faculty's review."},
            {"title": "Outcome measure case series", "difficulty": "advanced", "description": "Track three anonymised patients during your internship with standard outcome measures and write up the change over treatment."},
        ],
        "interests_match": ["Healthcare & Medicine", "Sports, Fitness & Nutrition", "Social Work & NGOs", "Entrepreneurship & Startups"],
        "work_style": "field",
    },
]


EXTRAS = {
    "Doctor (Medical Officer)": {
        "future_outlook": {
            "summary": (
                "India needs doctors across public and private healthcare, and the number of MBBS seats has expanded significantly in recent years. "
                "Demand is strongest in district hospitals, smaller towns and rural areas, while postgraduate seats remain very competitive. "
                "Digital health, telemedicine and AI-assisted diagnostics are changing how doctors work, not whether they are needed."
            ),
            "demand_trend": "growing",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Fresh MBBS graduates can find Medical Officer and RMO posts, especially through state health departments, NHM contracts and private hospitals outside metros. "
                        "Salaries in the first years are modest compared with the effort, and many graduates spend a year or more preparing for NEET-PG. "
                        "Rules on licensing exams and registration can change, so follow NMC notices closely."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "As MBBS seats grow, the competition for PG seats and metro jobs is likely to stay intense, while rural and public health roles stay short-staffed. "
                        "Telemedicine, electronic health records under the Ayushman Bharat Digital Mission and decision-support tools will become part of routine practice. "
                        "Doctors who combine clinical skill with communication, digital comfort and management will progress faster."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "AI will likely handle more triage, image reading and documentation, and doctors will increasingly lead care teams rather than do every task themselves. "
                        "Chronic disease, ageing and mental health will shape demand. "
                        "Clinical judgement, procedures, ethical responsibility and the trust between a doctor and patient remain human."
                    ),
                },
            ],
            "ai_impact": (
                "AI can already help read X-rays, flag abnormal lab values, summarise records and draft notes, which saves time on routine tasks. "
                "Bedside examination, judgement under uncertainty, procedures, breaking bad news and accountability for decisions grow in value."
            ),
            "automation_exposure": "low",
            "automation_note": "Documentation and some diagnostic support are automatable, but examining, treating and taking responsibility for patients are not.",
            "future_proof_skills": [
                "Clinical examination and reasoning",
                "Emergency and critical care basics",
                "Evidence-based medicine",
                "Patient communication and counselling",
                "Digital health and telemedicine",
                "Team leadership in care settings",
            ],
            "sources": [
                {"title": "WHO: Health workforce", "url": "https://www.who.int/health-topics/health-workforce"},
                {"title": "IBEF: Healthcare industry in India", "url": "https://www.ibef.org/industry/healthcare-india"},
            ],
        },
        "career_progression": [
            {"stage": "0–1 years", "title": "Intern", "focus": "Complete the compulsory rotating internship and build confidence with ward, casualty and procedural work."},
            {"stage": "1–3 years", "title": "Medical Officer / Resident Medical Officer", "focus": "Manage OPD, wards and emergencies independently while preparing for NEET-PG or government exams."},
            {"stage": "3–6 years", "title": "Postgraduate Resident (MD / MS / DNB)", "focus": "Train in a chosen specialty with increasing clinical responsibility and a thesis."},
            {"stage": "6–10 years", "title": "Specialist / Senior Resident / Assistant Professor", "focus": "Practise as a specialist, teach students and take on super-speciality or academic tracks."},
            {"stage": "10+ years", "title": "Consultant / Head of Department / Medical Superintendent", "focus": "Lead departments or hospitals, run a practice or shape health programmes."},
        ],
        "roadmap": [
            {
                "title": "Pre-clinical foundations: anatomy, physiology and biochemistry",
                "duration": "3 months",
                "skill": "Biology & Life Sciences",
                "description": (
                    "Build a strong base in how the body is built and works, as every later subject depends on it. "
                    "Study system by system alongside your MBBS first-year timetable, linking structure to function and to common diseases."
                ),
                "weekly_plan": [
                    "Week 1–4: Musculoskeletal and cardiovascular systems with dissection and histology revision",
                    "Week 5–8: Respiratory, renal and gastrointestinal physiology with clinical correlations",
                    "Week 9–10: Neuroanatomy and endocrine physiology",
                    "Week 11–12: Biochemistry of metabolism and integrated revision with past university questions",
                ],
                "milestone_project": "A set of one-page system summaries with labelled diagrams and five clinical correlations each.",
                "checkpoint": "You're ready to move on when you can explain the normal function of each major system and predict what goes wrong in common diseases.",
                "coach_tip": "Draw diagrams from memory every day; it helps far more than re-reading notes.",
                "resources": [
                    {"title": "Anatomy and Physiology 2e", "provider": "OpenStax", "url": "https://openstax.org/details/books/anatomy-and-physiology-2e", "type": "book", "cost": "free"},
                    {"title": "Introductory Human Physiology", "provider": "Coursera (Duke University)", "url": "https://www.coursera.org/learn/physiology", "type": "course", "cost": "free to audit"},
                    {"title": "Health and Medicine", "provider": "Khan Academy", "url": "https://www.khanacademy.org/science/health-and-medicine", "type": "video", "cost": "free"},
                ],
            },
            {
                "title": "Pharmacology and rational prescribing",
                "duration": "2 months",
                "skill": "Pharmacology",
                "description": (
                    "Learn drug classes, mechanisms, doses, interactions and adverse effects, and practise writing safe prescriptions. "
                    "Use India's National List of Essential Medicines and WHO guidance to think about cost and availability as well as efficacy."
                ),
                "weekly_plan": [
                    "Week 1–2: General pharmacology, pharmacokinetics and adverse drug reactions",
                    "Week 3–4: Antimicrobials and antimicrobial resistance",
                    "Week 5–6: Cardiovascular, respiratory and endocrine drugs",
                    "Week 7–8: CNS drugs, analgesics and prescription-writing practice",
                ],
                "milestone_project": "Twenty model prescriptions for common conditions, each checked for dose, interactions and cost.",
                "checkpoint": "You're ready to move on when you can write a safe prescription for common OPD conditions and justify each drug choice.",
                "coach_tip": "Learn a small personal formulary of drugs really well rather than trying to memorise every brand.",
                "resources": [
                    {"title": "WHO Model Formulary 2008", "provider": "World Health Organization", "url": "https://www.who.int/publications/i/item/9789241547659", "type": "book", "cost": "free"},
                    {"title": "WHO fact sheet: Antimicrobial resistance", "provider": "World Health Organization", "url": "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance", "type": "docs", "cost": "free"},
                    {"title": "MSD Manual Professional Version", "provider": "MSD Manuals", "url": "https://www.msdmanuals.com/professional", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Clinical history, examination and case presentation",
                "duration": "3 months",
                "skill": "Patient Care",
                "description": (
                    "During clinical postings, practise taking complete histories, doing systematic examinations and presenting cases to seniors. "
                    "This is the core skill tested in university practicals and used every day as a Medical Officer."
                ),
                "weekly_plan": [
                    "Week 1–4: General and cardiovascular examination on ward patients",
                    "Week 5–8: Respiratory, abdominal and neurological examination",
                    "Week 9–10: Paediatric, obstetric and surgical case presentations",
                    "Week 11–12: Timed long-case and short-case practice with peers",
                ],
                "milestone_project": "Present five long cases to a senior resident or faculty member and incorporate their feedback.",
                "checkpoint": "You're ready to move on when you can complete a focused history and examination and give a clear differential diagnosis in 15 minutes.",
                "coach_tip": "Ask to present a case every posting; the discomfort goes away quickly and the feedback is invaluable.",
                "resources": [
                    {"title": "Teaching and Assessing Clinical Skills", "provider": "Coursera (University of Cambridge)", "url": "https://www.coursera.org/learn/clinical-skills", "type": "course", "cost": "free to audit"},
                    {"title": "Vital Signs: Understanding What the Body Is Telling Us", "provider": "Coursera (University of Pennsylvania)", "url": "https://www.coursera.org/learn/vital-signs", "type": "course", "cost": "free to audit"},
                    {"title": "Medical Neuroscience", "provider": "Coursera (Duke University)", "url": "https://www.coursera.org/learn/medical-neuroscience", "type": "course", "cost": "free to audit"},
                ],
            },
            {
                "title": "Emergency care and patient safety",
                "duration": "6 weeks",
                "skill": "First Aid & Emergency Care",
                "description": (
                    "Learn the ABCDE approach, basic life support, triage and stabilising the acutely ill before referral, which Medical Officers do daily in casualty and PHCs. "
                    "Combine this with patient safety habits such as surgical checklists and hand hygiene."
                ),
                "weekly_plan": [
                    "Week 1–2: ABCDE assessment and basic life support",
                    "Week 3–4: Trauma, shock, poisoning and snakebite management",
                    "Week 5: Surgical safety checklist and infection prevention",
                    "Week 6: Simulated emergency scenarios with peers",
                ],
                "milestone_project": "A pocket emergency protocol card for five common emergencies seen in Indian casualty departments, checked by a senior.",
                "checkpoint": "You're ready to move on when you can run a primary survey confidently and know when and how to refer.",
                "coach_tip": "Take a certified BLS/ACLS course during internship; hospitals value it and it builds real confidence.",
                "resources": [
                    {"title": "WHO-ICRC Basic Emergency Care: approach to the acutely ill and injured", "provider": "World Health Organization", "url": "https://www.who.int/publications/i/item/basic-emergency-care-approach-to-the-acutely-ill-and-injured", "type": "book", "cost": "free"},
                    {"title": "WHO Guidelines for Safe Surgery", "provider": "World Health Organization", "url": "https://www.who.int/publications/i/item/9789241598552", "type": "docs", "cost": "free"},
                    {"title": "Resuscitation Council UK guidelines", "provider": "Resuscitation Council UK", "url": "https://www.resus.org.uk/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Community medicine and national health programmes",
                "duration": "5 weeks",
                "skill": "Public Health",
                "description": (
                    "Understand how India's health system is organised, from sub-centres and PHCs to district hospitals, and how national programmes run. "
                    "Government Medical Officers spend much of their time on immunisation, TB, maternal and child health and disease surveillance."
                ),
                "weekly_plan": [
                    "Week 1: Structure of the public health system and the National Health Mission",
                    "Week 2: Immunisation, maternal and child health programmes",
                    "Week 3: TB, vector-borne disease and NCD programmes",
                    "Week 4–5: Epidemiology basics and a small field survey",
                ],
                "milestone_project": "A short report on one national health programme as implemented at a PHC you visited.",
                "checkpoint": "You're ready to move on when you can explain what a PHC Medical Officer is responsible for under the main national programmes.",
                "coach_tip": "Talk to ASHAs and ANMs during community postings; they know the ground reality better than any textbook.",
                "resources": [
                    {"title": "National Health Mission", "provider": "Ministry of Health and Family Welfare", "url": "https://nhm.gov.in/", "type": "docs", "cost": "free"},
                    {"title": "Ministry of Health and Family Welfare", "provider": "Government of India", "url": "https://www.mohfw.gov.in/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Internship, registration and NEET-PG / job readiness",
                "duration": "3 months",
                "skill": "Decision Making",
                "description": (
                    "Use your internship to become independent with ward work and decisions, then complete registration with the NMC or your State Medical Council. "
                    "In parallel, plan either NEET-PG preparation or applications for Medical Officer posts through state health departments, NHM or private hospitals."
                ),
                "weekly_plan": [
                    "Week 1–4: Take ownership of admissions, discharges and night duties under supervision",
                    "Week 5–8: Check registration requirements on the NMC site and prepare documents",
                    "Week 9–10: Build a NEET-PG study plan or shortlist MO vacancies",
                    "Week 11–12: Prepare a CV, practise interviews and revise high-yield subjects",
                ],
                "milestone_project": "Internship completion certificate, registration application filed and a written 6-month plan for NEET-PG or MO jobs.",
                "checkpoint": "You're ready when you can safely manage a ward shift on your own and have a clear next step after registration.",
                "coach_tip": "Rules on exit exams and registration can change; always rely on official NMC and NBEMS notices rather than rumours.",
                "resources": [
                    {"title": "National Medical Commission", "provider": "NMC", "url": "https://www.nmc.org.in/", "type": "docs", "cost": "free"},
                    {"title": "NEET (UG) information bulletin and notices", "provider": "National Testing Agency", "url": "https://neet.nta.nic.in/", "type": "docs", "cost": "free"},
                    {"title": "SWAYAM courses", "provider": "Government of India", "url": "https://swayam.gov.in/", "type": "course", "cost": "free"},
                ],
            },
        ],
    },
    "Registered Nurse": {
        "future_outlook": {
            "summary": (
                "Nurses are the largest group of health workers, and WHO reports a global shortage that makes Indian nurses sought after at home and abroad. "
                "Demand in India is rising with new hospitals, ICUs and home care, though pay in many private hospitals is still low for freshers. "
                "Specialisation, digital records and advanced practice roles are the big changes underway."
            ),
            "demand_trend": "strong growth",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "B.Sc Nursing graduates find jobs quickly in private hospitals, and government posts through AIIMS NORCET and state exams remain competitive but well paid. "
                        "Critical care, OT and emergency experience improves both salary and overseas options. "
                        "Many nurses prepare for international licensing exams, so language skills and documentation matter."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Specialist roles such as critical care, oncology, dialysis, infection control and nurse practitioner tracks are likely to grow. "
                        "Electronic health records and bedside monitoring systems will change charting and handovers. "
                        "Nurses with leadership skills can move into ward management, quality and education roles."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "Nursing is likely to shift further towards advanced practice, community care and care for an ageing population. "
                        "Technology will take over some monitoring and paperwork. "
                        "Hands-on care, clinical observation, compassion and patient advocacy remain human."
                    ),
                },
            ],
            "ai_impact": (
                "AI and smart monitors can flag early deterioration, automate charting and help schedule staff. "
                "Bedside skills, clinical observation, patient education and calm teamwork in emergencies grow in value."
            ),
            "automation_exposure": "low",
            "automation_note": "Documentation and monitoring are partly automatable, but direct physical and emotional care are not.",
            "future_proof_skills": [
                "Critical care nursing",
                "Infection prevention and control",
                "Medication safety",
                "Patient education",
                "Digital documentation",
                "Ward leadership",
            ],
            "sources": [
                {"title": "WHO: State of the world's nursing 2020", "url": "https://www.who.int/publications/i/item/9789240003279"},
                {"title": "WHO fact sheet: Nursing and midwifery", "url": "https://www.who.int/news-room/fact-sheets/detail/nursing-and-midwifery"},
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Staff Nurse / Nursing Officer", "focus": "Deliver safe bedside care in wards and build confidence with procedures and medicines."},
            {"stage": "2–5 years", "title": "Senior Staff Nurse / Specialty Nurse (ICU, OT, Dialysis)", "focus": "Develop specialist skills and mentor new nurses."},
            {"stage": "5–10 years", "title": "Ward Sister / Nurse Manager / Nurse Educator", "focus": "Manage a ward or unit, rosters, quality indicators and staff training."},
            {"stage": "10+ years", "title": "Nursing Superintendent / Chief Nursing Officer / Faculty", "focus": "Lead nursing services for a hospital or teach and research in a college of nursing."},
        ],
        "roadmap": [
            {
                "title": "Anatomy, physiology and microbiology for nurses",
                "duration": "2 months",
                "skill": "Biology & Life Sciences",
                "description": (
                    "Understand how the body works and how infections spread, which underpins every nursing assessment and procedure. "
                    "Link each system to the nursing observations you will make on the ward."
                ),
                "weekly_plan": [
                    "Week 1–2: Cells, tissues and the musculoskeletal system",
                    "Week 3–4: Cardiovascular and respiratory systems",
                    "Week 5–6: Renal, digestive and endocrine systems",
                    "Week 7–8: Microbiology, infection and immunity",
                ],
                "milestone_project": "Illustrated notes for each system with a list of the nursing observations linked to it.",
                "checkpoint": "You're ready to move on when you can explain what normal vital signs mean in terms of body systems.",
                "coach_tip": "Teach a topic to a classmate each week; explaining it out loud shows you what you have not understood.",
                "resources": [
                    {"title": "Anatomy and Physiology 2e", "provider": "OpenStax", "url": "https://openstax.org/details/books/anatomy-and-physiology-2e", "type": "book", "cost": "free"},
                    {"title": "Microbiology", "provider": "OpenStax", "url": "https://openstax.org/details/books/microbiology", "type": "book", "cost": "free"},
                    {"title": "Health and Medicine", "provider": "Khan Academy", "url": "https://www.khanacademy.org/science/health-and-medicine", "type": "video", "cost": "free"},
                ],
            },
            {
                "title": "Fundamentals of nursing and bedside care",
                "duration": "2 months",
                "skill": "Patient Care",
                "description": (
                    "Learn the nursing process, vital signs, hygiene, positioning, feeding, wound care and documentation. "
                    "These are practised in the skills lab and during clinical postings and are tested in INC-prescribed practical exams."
                ),
                "weekly_plan": [
                    "Week 1–2: Nursing process and care plans",
                    "Week 3–4: Vital signs, comfort, hygiene and positioning",
                    "Week 5–6: Wound care, catheter care and specimen collection",
                    "Week 7–8: Documentation and handover practice",
                ],
                "milestone_project": "Five complete nursing care plans from your clinical postings, reviewed by your clinical instructor.",
                "checkpoint": "You're ready to move on when you can assess a patient, write a care plan and hand over clearly.",
                "coach_tip": "Keep a procedure logbook and aim to be signed off on each skill early rather than at the end of the year.",
                "resources": [
                    {"title": "Fundamentals of Nursing", "provider": "OpenStax", "url": "https://openstax.org/details/books/fundamentals-nursing", "type": "book", "cost": "free"},
                    {"title": "Clinical Nursing Skills", "provider": "OpenStax", "url": "https://openstax.org/details/books/clinical-nursing-skills", "type": "book", "cost": "free"},
                    {"title": "Vital Signs: Understanding What the Body Is Telling Us", "provider": "Coursera (University of Pennsylvania)", "url": "https://www.coursera.org/learn/vital-signs", "type": "course", "cost": "free to audit"},
                ],
            },
            {
                "title": "Medication administration and safety",
                "duration": "6 weeks",
                "skill": "Pharmacology",
                "description": (
                    "Learn drug classes, dosage calculations, routes and the 'rights' of medication administration. "
                    "Medication errors are a leading cause of avoidable harm, so careful checking is a core professional habit."
                ),
                "weekly_plan": [
                    "Week 1–2: Drug classes and common ward medicines",
                    "Week 3–4: Dosage and IV flow-rate calculations",
                    "Week 5: High-alert medicines and double-checking",
                    "Week 6: Reporting and learning from medication errors",
                ],
                "milestone_project": "A set of 50 solved dosage and infusion calculations plus a one-page high-alert medicines checklist.",
                "checkpoint": "You're ready to move on when you can calculate doses accurately without a calculator error and explain each safety check.",
                "coach_tip": "Never give a medicine you cannot explain; asking a senior is always better than guessing.",
                "resources": [
                    {"title": "Pharmacology for Nurses", "provider": "OpenStax", "url": "https://openstax.org/details/books/pharmacology", "type": "book", "cost": "free"},
                    {"title": "WHO Medication Without Harm", "provider": "World Health Organization", "url": "https://www.who.int/initiatives/medication-without-harm", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Medical-surgical, maternal and child health nursing",
                "duration": "3 months",
                "skill": "Attention to Detail",
                "description": (
                    "Apply your fundamentals to adult medical and surgical patients, mothers and newborns and children. "
                    "Focus on recognising early warning signs and following protocols precisely, which is what supervisors notice most."
                ),
                "weekly_plan": [
                    "Week 1–4: Medical-surgical nursing: cardiac, respiratory, diabetes and post-operative care",
                    "Week 5–8: Maternal and newborn nursing: antenatal care, labour and newborn care",
                    "Week 9–10: Paediatric nursing and immunisation",
                    "Week 11–12: Case presentations and revision for university exams",
                ],
                "milestone_project": "A case study on one post-operative or postnatal patient covering assessment, care, complications watched for and discharge teaching.",
                "checkpoint": "You're ready to move on when you can spot early deterioration and know exactly whom to inform and what to record.",
                "coach_tip": "Use a personal checklist for every shift; good nurses rely on systems, not memory.",
                "resources": [
                    {"title": "Medical-Surgical Nursing", "provider": "OpenStax", "url": "https://openstax.org/details/books/medical-surgical-nursing", "type": "book", "cost": "free"},
                    {"title": "Maternal-Newborn Nursing", "provider": "OpenStax", "url": "https://openstax.org/details/books/maternal-newborn-nursing", "type": "book", "cost": "free"},
                ],
            },
            {
                "title": "Emergency care and infection prevention",
                "duration": "5 weeks",
                "skill": "First Aid & Emergency Care",
                "description": (
                    "Learn basic life support, emergency trolley checks, triage and infection prevention practices like hand hygiene and PPE use. "
                    "ICU, emergency and OT roles value nurses who are calm and competent here."
                ),
                "weekly_plan": [
                    "Week 1–2: Basic life support and the emergency trolley",
                    "Week 3: Triage and care of the acutely ill patient",
                    "Week 4: Hand hygiene, PPE and biomedical waste segregation",
                    "Week 5: Simulated emergency drills",
                ],
                "milestone_project": "A hand hygiene observation audit in one ward using the WHO five moments, done with supervisor approval.",
                "checkpoint": "You're ready to move on when you can perform BLS correctly and demonstrate the WHO five moments of hand hygiene.",
                "coach_tip": "A certified BLS course before your first job makes interviews easier and your first night shifts less stressful.",
                "resources": [
                    {"title": "WHO guidelines on hand hygiene in health care", "provider": "World Health Organization", "url": "https://www.who.int/publications/i/item/9789241597906", "type": "docs", "cost": "free"},
                    {"title": "WHO-ICRC Basic Emergency Care", "provider": "World Health Organization", "url": "https://www.who.int/publications/i/item/basic-emergency-care-approach-to-the-acutely-ill-and-injured", "type": "book", "cost": "free"},
                    {"title": "Resuscitation Council UK guidelines", "provider": "Resuscitation Council UK", "url": "https://www.resus.org.uk/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Registration, recruitment exams and first job",
                "duration": "2 months",
                "skill": "Communication",
                "description": (
                    "Complete your internship, register with your State Nursing Council and prepare for AIIMS NORCET, state nursing officer exams or private hospital interviews. "
                    "Practise clear handovers and patient communication, which interviewers test directly."
                ),
                "weekly_plan": [
                    "Week 1–2: Check registration steps and documents on your State Nursing Council and INC websites",
                    "Week 3–5: Revise high-yield topics and solve previous NORCET-style questions",
                    "Week 6–7: Practise SBAR handovers and mock interviews",
                    "Week 8: Apply to hospitals and government vacancies",
                ],
                "milestone_project": "Registration completed, an updated CV with skills logbook, and applications sent to at least ten employers.",
                "checkpoint": "You're ready when you hold your registration and can explain your clinical experience confidently in an interview.",
                "coach_tip": "Only trust registration and exam information from official council and exam websites.",
                "resources": [
                    {"title": "Indian Nursing Council", "provider": "INC", "url": "https://www.indiannursingcouncil.org/", "type": "docs", "cost": "free"},
                    {"title": "Psychiatric-Mental Health Nursing", "provider": "OpenStax", "url": "https://openstax.org/details/books/psychiatric-mental-health", "type": "book", "cost": "free"},
                    {"title": "SWAYAM courses", "provider": "Government of India", "url": "https://swayam.gov.in/", "type": "course", "cost": "free"},
                ],
            },
        ],
    },
    "Pharmacist": {
        "future_outlook": {
            "summary": (
                "India is a major producer of generic medicines, so pharmacy graduates have options in manufacturing, quality, regulatory work and pharmacovigilance as well as dispensing. "
                "Retail pharmacy jobs are plentiful but often low-paid, while hospital clinical pharmacy is still developing. "
                "E-pharmacies, automation and a stronger focus on medication safety are the big changes underway."
            ),
            "demand_trend": "growing",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "Freshers find work in chain pharmacies, hospital pharmacies, pharma production and QC labs, and pharmacovigilance or medical coding companies. "
                        "Starting salaries in retail are modest, so many graduates add M.Pharm through GPAT or specialise in regulatory or clinical research. "
                        "Registration with the State Pharmacy Council is essential for dispensing roles."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Online pharmacies and automated dispensing will reduce routine counting and billing work. "
                        "Clinical pharmacy, antimicrobial stewardship, pharmacovigilance and regulatory affairs are likely to grow in importance. "
                        "Pharmacists who counsel patients well and understand quality systems will be most valued."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "The pharmacist's role is likely to shift from supplying medicines to managing medication therapy and safety. "
                        "Software will check interactions and doses automatically. "
                        "Professional accountability, patient counselling and judgement on complex cases remain human."
                    ),
                },
            ],
            "ai_impact": (
                "AI and pharmacy software can check interactions, manage inventory and flag prescription errors. "
                "Patient counselling, clinical review of complex prescriptions and regulatory and quality judgement grow in value."
            ),
            "automation_exposure": "medium",
            "automation_note": "Dispensing, stock and billing are increasingly automated, but counselling and clinical review are not.",
            "future_proof_skills": [
                "Clinical pharmacy and medication review",
                "Pharmacovigilance",
                "Regulatory and quality systems (GMP)",
                "Patient counselling",
                "Antimicrobial stewardship",
            ],
            "sources": [
                {"title": "IBEF: Pharmaceutical industry in India", "url": "https://www.ibef.org/industry/pharmaceutical-india"},
                {"title": "WHO: Medication Without Harm", "url": "https://www.who.int/initiatives/medication-without-harm"},
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Registered Pharmacist / QC Chemist / Drug Safety Associate", "focus": "Dispense and counsel safely, or build lab and pharmacovigilance experience."},
            {"stage": "2–5 years", "title": "Senior Pharmacist / Clinical Pharmacist / Regulatory Associate", "focus": "Take on clinical review, specialist areas or regulatory submissions."},
            {"stage": "5–10 years", "title": "Pharmacy Manager / QA Manager / Drug Inspector", "focus": "Manage a pharmacy, quality systems or regulatory enforcement."},
            {"stage": "10+ years", "title": "Chief Pharmacist / Head of Regulatory Affairs / Pharmacy Owner", "focus": "Lead pharmacy services, company functions or your own business."},
        ],
        "roadmap": [
            {
                "title": "Pharmacology core: how drugs work",
                "duration": "2 months",
                "skill": "Pharmacology",
                "description": (
                    "Master pharmacokinetics, pharmacodynamics and the major drug classes, since this knowledge drives safe dispensing and counselling. "
                    "Align your study with the PCI syllabus for your D.Pharm or B.Pharm year."
                ),
                "weekly_plan": [
                    "Week 1–2: Pharmacokinetics and pharmacodynamics",
                    "Week 3–4: Autonomic, cardiovascular and respiratory drugs",
                    "Week 5–6: Antimicrobials, CNS drugs and analgesics",
                    "Week 7–8: Endocrine drugs and revision with past exam papers",
                ],
                "milestone_project": "Drug monographs for 25 commonly dispensed medicines covering mechanism, dose, interactions and counselling points.",
                "checkpoint": "You're ready to move on when you can explain the mechanism and key risks of any commonly prescribed drug.",
                "coach_tip": "Link every drug to a real patient scenario; it makes recall much easier.",
                "resources": [
                    {"title": "Pharmacology for Nurses", "provider": "OpenStax", "url": "https://openstax.org/details/books/pharmacology", "type": "book", "cost": "free"},
                    {"title": "WHO Model Formulary 2008", "provider": "World Health Organization", "url": "https://www.who.int/publications/i/item/9789241547659", "type": "book", "cost": "free"},
                    {"title": "MSD Manual Professional Version", "provider": "MSD Manuals", "url": "https://www.msdmanuals.com/professional", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Pharmaceutical chemistry and quality control",
                "duration": "6 weeks",
                "skill": "Laboratory Techniques",
                "description": (
                    "Understand drug structures, formulation basics and quality testing using the Indian Pharmacopoeia. "
                    "This prepares you for QC, production and regulatory roles in India's large generic medicines industry."
                ),
                "weekly_plan": [
                    "Week 1–2: Medicinal chemistry of major drug classes",
                    "Week 3–4: Dosage forms and formulation basics",
                    "Week 5–6: Pharmacopoeial testing, GMP and documentation",
                ],
                "milestone_project": "A lab report comparing assay results of two brands of a common tablet against pharmacopoeial limits, done in your college lab.",
                "checkpoint": "You're ready to move on when you can explain how a batch of tablets is tested and released.",
                "coach_tip": "Keep neat, complete lab records now; good documentation is exactly what QC and QA managers look for.",
                "resources": [
                    {"title": "Indian Pharmacopoeia Commission", "provider": "IPC", "url": "https://ipc.gov.in/", "type": "docs", "cost": "free"},
                    {"title": "Drug Discovery", "provider": "Coursera (UC San Diego)", "url": "https://www.coursera.org/learn/drug-discovery", "type": "course", "cost": "free to audit"},
                    {"title": "Drug Development", "provider": "Coursera (UC San Diego)", "url": "https://www.coursera.org/learn/drug-development", "type": "course", "cost": "free to audit"},
                ],
            },
            {
                "title": "Dispensing, prescription review and pharmacy law",
                "duration": "6 weeks",
                "skill": "Attention to Detail",
                "description": (
                    "Learn how to screen prescriptions, dispense accurately and follow the Drugs and Cosmetics Act and Rules on scheduled drugs and records. "
                    "Accuracy here protects patients and your registration."
                ),
                "weekly_plan": [
                    "Week 1–2: Prescription screening: dose, interactions, allergies",
                    "Week 3–4: Schedules, record keeping and storage requirements",
                    "Week 5–6: Supervised dispensing practice during training",
                ],
                "milestone_project": "A prescription-checking checklist tested on 50 anonymised prescriptions during your practical training.",
                "checkpoint": "You're ready to move on when you can screen and dispense a prescription with zero errors and cite the relevant rules.",
                "coach_tip": "Double-check look-alike and sound-alike drug names every single time.",
                "resources": [
                    {"title": "Central Drugs Standard Control Organisation", "provider": "CDSCO", "url": "https://www.cdsco.gov.in/", "type": "docs", "cost": "free"},
                    {"title": "WHO Medication Without Harm", "provider": "World Health Organization", "url": "https://www.who.int/initiatives/medication-without-harm", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Patient counselling and clinical pharmacy",
                "duration": "5 weeks",
                "skill": "Patient Care",
                "description": (
                    "Practise counselling patients on how to take medicines, adherence, side effects and lifestyle advice for chronic conditions. "
                    "Hospitals increasingly want pharmacists who can take part in ward rounds and medication reviews."
                ),
                "weekly_plan": [
                    "Week 1–2: Counselling for diabetes, hypertension and asthma medicines",
                    "Week 3: Antimicrobial use and stewardship",
                    "Week 4: Adverse drug reaction detection and reporting",
                    "Week 5: Role-play counselling sessions in local languages",
                ],
                "milestone_project": "Bilingual counselling leaflets for five chronic-disease medicines and two recorded role-play sessions.",
                "checkpoint": "You're ready to move on when you can counsel a patient clearly in under five minutes and check their understanding.",
                "coach_tip": "Ask patients to repeat instructions back to you; it is the quickest way to catch misunderstandings.",
                "resources": [
                    {"title": "WHO fact sheet: Antimicrobial resistance", "provider": "World Health Organization", "url": "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance", "type": "docs", "cost": "free"},
                    {"title": "Antimicrobial resistance - theory and methods", "provider": "Coursera (Technical University of Denmark)", "url": "https://www.coursera.org/learn/antimicrobial-resistance", "type": "course", "cost": "free to audit"},
                    {"title": "MedlinePlus drug information", "provider": "US National Library of Medicine", "url": "https://medlineplus.gov/", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Registration, GPAT and first job",
                "duration": "2 months",
                "skill": "Communication",
                "description": (
                    "Register with your State Pharmacy Council after completing your course and training, then choose between retail, hospital, industry or higher study. "
                    "Prepare for GPAT if you want M.Pharm, or for Drug Inspector and pharmacist exams run by state PSCs."
                ),
                "weekly_plan": [
                    "Week 1–2: Check registration requirements on PCI and your State Pharmacy Council website",
                    "Week 3–5: Revise pharmacology, pharmaceutics and chemistry for GPAT or job exams",
                    "Week 6–7: Build a CV highlighting training and projects; practise interviews",
                    "Week 8: Apply to hospitals, chains, pharma companies and pharmacovigilance firms",
                ],
                "milestone_project": "Registration completed and a targeted CV sent to at least ten employers across two sectors.",
                "checkpoint": "You're ready when you are registered and can explain in an interview which sector you want and why.",
                "coach_tip": "Rules on exit exams and registration can change; check official PCI notices rather than social media.",
                "resources": [
                    {"title": "Pharmacy Council of India", "provider": "PCI", "url": "https://www.pci.nic.in/", "type": "docs", "cost": "free"},
                    {"title": "SWAYAM courses", "provider": "Government of India", "url": "https://swayam.gov.in/", "type": "course", "cost": "free"},
                    {"title": "Pradhan Mantri Bhartiya Janaushadhi Pariyojana", "provider": "Government of India", "url": "https://janaushadhi.gov.in/", "type": "docs", "cost": "free"},
                ],
            },
        ],
    },
    "Physiotherapist": {
        "future_outlook": {
            "summary": (
                "WHO identifies a large unmet need for rehabilitation worldwide, driven by ageing, chronic disease and injuries, and India reflects this. "
                "Demand is growing in orthopaedic, neuro, cardiorespiratory, sports and elder-care settings, though fresher salaries in clinics can be low. "
                "Regulation under the NCAHP Act, tele-rehabilitation and wearable tracking are the big changes underway."
            ),
            "demand_trend": "growing",
            "horizons": [
                {
                    "period": "Next 1–3 years",
                    "outlook": (
                        "BPT graduates find roles in hospitals, rehab centres, clinics and home-visit services, especially in cities. "
                        "Starting pay varies widely, and many physiotherapists raise income through home visits, sports work or an MPT. "
                        "Keep track of how registration under the NCAHP Act is being implemented in your state."
                    ),
                },
                {
                    "period": "Next 3–8 years",
                    "outlook": (
                        "Tele-rehabilitation, apps for home exercise and wearable sensors will extend care beyond the clinic. "
                        "Specialised areas such as sports, neuro, paediatric and women's health physiotherapy are likely to grow. "
                        "Physiotherapists who measure outcomes and run efficient practices will do well."
                    ),
                },
                {
                    "period": "Beyond 8 years (the long run)",
                    "outlook": (
                        "Physiotherapy will likely be central to managing an ageing population and long-term conditions. "
                        "Technology will assist with movement analysis and remote monitoring. "
                        "Hands-on assessment, manual therapy, motivating patients and clinical reasoning remain human."
                    ),
                },
            ],
            "ai_impact": (
                "AI and motion-capture tools can analyse gait and posture and generate exercise plans. "
                "Hands-on assessment, manual therapy, clinical reasoning and keeping patients motivated grow in value."
            ),
            "automation_exposure": "low",
            "automation_note": "Movement analysis and exercise reminders can be automated, but hands-on treatment and patient motivation cannot.",
            "future_proof_skills": [
                "Clinical reasoning and assessment",
                "Evidence-based exercise prescription",
                "Manual therapy",
                "Tele-rehabilitation",
                "Patient motivation and education",
            ],
            "sources": [
                {"title": "WHO fact sheet: Rehabilitation", "url": "https://www.who.int/news-room/fact-sheets/detail/rehabilitation"},
                {"title": "WHO: Rehabilitation 2030", "url": "https://www.who.int/teams/noncommunicable-diseases/sensory-functions-disability-and-rehabilitation/rehabilitation-2030"},
            ],
        },
        "career_progression": [
            {"stage": "0–2 years", "title": "Physiotherapist / Junior Physiotherapist", "focus": "Treat a steady caseload in a hospital, clinic or rehab centre under senior guidance."},
            {"stage": "2–5 years", "title": "Senior Physiotherapist / Specialist (Sports, Neuro, Ortho)", "focus": "Specialise, often after an MPT, and handle complex cases."},
            {"stage": "5–10 years", "title": "Lead Physiotherapist / Clinic Owner / Team Physio", "focus": "Run a department, own a practice or work with sports teams."},
            {"stage": "10+ years", "title": "Head of Rehabilitation / Faculty / Consultant", "focus": "Lead rehab services, teach in colleges or build a multi-centre practice."},
        ],
        "roadmap": [
            {
                "title": "Anatomy, physiology and biomechanics",
                "duration": "3 months",
                "skill": "Biology & Life Sciences",
                "description": (
                    "Learn musculoskeletal and neuro anatomy in depth, exercise physiology and the biomechanics of joints and movement. "
                    "This is the foundation for every assessment and treatment in BPT."
                ),
                "weekly_plan": [
                    "Week 1–4: Upper and lower limb anatomy with surface marking",
                    "Week 5–8: Spine, neuroanatomy and peripheral nerves",
                    "Week 9–10: Exercise physiology",
                    "Week 11–12: Biomechanics of gait and major joints",
                ],
                "milestone_project": "A surface anatomy and muscle-testing video or photo guide for the major limb muscles, checked by faculty.",
                "checkpoint": "You're ready to move on when you can identify muscles, their actions and nerve supply on a partner.",
                "coach_tip": "Palpate on classmates daily; physiotherapy anatomy is learnt with your hands, not only your eyes.",
                "resources": [
                    {"title": "Musculoskeletal Anatomy", "provider": "Coursera", "url": "https://www.coursera.org/learn/anatomy403-1x", "type": "course", "cost": "free to audit"},
                    {"title": "Anatomy and Physiology 2e", "provider": "OpenStax", "url": "https://openstax.org/details/books/anatomy-and-physiology-2e", "type": "book", "cost": "free"},
                    {"title": "Medical Neuroscience", "provider": "Coursera (Duke University)", "url": "https://www.coursera.org/learn/medical-neuroscience", "type": "course", "cost": "free to audit"},
                ],
            },
            {
                "title": "Exercise therapy and electrotherapy",
                "duration": "2 months",
                "skill": "Physics",
                "description": (
                    "Understand the principles of therapeutic exercise and the physics behind electrotherapy modalities such as TENS, IFT, ultrasound and heat. "
                    "Know the indications, contraindications and safe settings for each."
                ),
                "weekly_plan": [
                    "Week 1–2: Principles of strengthening, stretching and endurance training",
                    "Week 3–4: Low and medium frequency currents",
                    "Week 5–6: Ultrasound, thermal agents and safety",
                    "Week 7–8: Supervised practice and practical exam preparation",
                ],
                "milestone_project": "A modality reference sheet listing parameters, indications and contraindications for eight common modalities.",
                "checkpoint": "You're ready to move on when you can choose and safely set up a modality for a given condition and justify it.",
                "coach_tip": "Exercise is usually the most effective treatment; use modalities as support, not the main plan.",
                "resources": [
                    {"title": "WHO guidelines on physical activity and sedentary behaviour", "provider": "World Health Organization", "url": "https://www.who.int/publications/i/item/9789240015128", "type": "docs", "cost": "free"},
                    {"title": "WHO: Physical activity", "provider": "World Health Organization", "url": "https://www.who.int/health-topics/physical-activity", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Musculoskeletal and sports physiotherapy",
                "duration": "3 months",
                "skill": "Physiotherapy",
                "description": (
                    "Learn assessment and management of common orthopaedic and sports conditions such as low back pain, knee osteoarthritis, fractures and ligament injuries. "
                    "These make up a large share of outpatient physiotherapy work in India."
                ),
                "weekly_plan": [
                    "Week 1–4: Assessment of spine, shoulder, hip and knee",
                    "Week 5–8: Management of low back pain, osteoarthritis and post-fracture rehab",
                    "Week 9–10: Sports injuries and return-to-play principles",
                    "Week 11–12: Case presentations during clinical postings",
                ],
                "milestone_project": "A home exercise booklet for low back pain or knee osteoarthritis, reviewed by a supervising physiotherapist.",
                "checkpoint": "You're ready to move on when you can assess a musculoskeletal patient and write a progressive treatment plan.",
                "coach_tip": "Record simple outcome measures at every visit so you can see and show progress.",
                "resources": [
                    {"title": "WHO fact sheet: Low back pain", "provider": "World Health Organization", "url": "https://www.who.int/news-room/fact-sheets/detail/low-back-pain", "type": "docs", "cost": "free"},
                    {"title": "WHO fact sheet: Musculoskeletal health", "provider": "World Health Organization", "url": "https://www.who.int/news-room/fact-sheets/detail/musculoskeletal-conditions", "type": "docs", "cost": "free"},
                    {"title": "MSD Manual Professional Version", "provider": "MSD Manuals", "url": "https://www.msdmanuals.com/professional", "type": "docs", "cost": "free"},
                ],
            },
            {
                "title": "Neuro and cardiorespiratory rehabilitation",
                "duration": "2 months",
                "skill": "Patient Care",
                "description": (
                    "Learn rehabilitation after stroke, spinal cord injury and Parkinson's disease, and chest physiotherapy for ICU, post-surgical and respiratory patients. "
                    "Use the WHO ICF framework to think about function and participation, not only impairment."
                ),
                "weekly_plan": [
                    "Week 1–2: Neuro assessment and stroke rehabilitation",
                    "Week 3–4: Spinal cord injury and balance training",
                    "Week 5–6: Chest physiotherapy and ICU mobilisation",
                    "Week 7–8: ICF-based goal setting with real patients",
                ],
                "milestone_project": "An anonymised case report of one neuro or cardiorespiratory patient using ICF-based goals and outcome measures.",
                "checkpoint": "You're ready to move on when you can plan safe rehabilitation for a stroke or post-operative chest patient.",
                "coach_tip": "Involve families in exercises early; most recovery happens between your sessions.",
                "resources": [
                    {"title": "International Classification of Functioning, Disability and Health (ICF)", "provider": "World Health Organization", "url": "https://www.who.int/standards/classifications/international-classification-of-functioning-disability-and-health", "type": "docs", "cost": "free"},
                    {"title": "WHO: Rehabilitation 2030", "provider": "World Health Organization", "url": "https://www.who.int/teams/noncommunicable-diseases/sensory-functions-disability-and-rehabilitation/rehabilitation-2030", "type": "docs", "cost": "free"},
                    {"title": "Vital Signs: Understanding What the Body Is Telling Us", "provider": "Coursera (University of Pennsylvania)", "url": "https://www.coursera.org/learn/vital-signs", "type": "course", "cost": "free to audit"},
                ],
            },
            {
                "title": "Internship, registration and building a practice",
                "duration": "3 months",
                "skill": "Communication",
                "description": (
                    "Use the internship to handle a full caseload, communicate clearly with patients and doctors and document well. "
                    "Check registration requirements in your state as NCAHP rules are implemented, and decide between hospital jobs, clinics, sports or an MPT."
                ),
                "weekly_plan": [
                    "Week 1–4: Manage a caseload across ortho, neuro and cardiorespiratory postings",
                    "Week 5–8: Collect case reports and outcome data for your portfolio",
                    "Week 9–10: Check registration steps with NCAHP or your state council and IAP membership",
                    "Week 11–12: Prepare a CV, practise interviews and apply for jobs or MPT",
                ],
                "milestone_project": "A portfolio with three case reports, a home exercise booklet and your internship logbook.",
                "checkpoint": "You're ready when you can independently assess and treat common cases and explain your plan to patients and doctors.",
                "coach_tip": "Build good relationships with orthopaedic surgeons and neurologists; referrals drive a physiotherapist's career.",
                "resources": [
                    {"title": "National Commission for Allied and Healthcare Professions", "provider": "NCAHP", "url": "https://ncahp.abdm.gov.in/", "type": "docs", "cost": "free"},
                    {"title": "Indian Association of Physiotherapists", "provider": "IAP", "url": "https://www.physiotherapyindia.org/", "type": "docs", "cost": "free"},
                    {"title": "SWAYAM courses", "provider": "Government of India", "url": "https://swayam.gov.in/", "type": "course", "cost": "free"},
                ],
            },
        ],
    },
}
