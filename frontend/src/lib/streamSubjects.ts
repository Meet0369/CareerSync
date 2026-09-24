/**
 * Core subjects for each stream / specialisation offered in lib/programmes.ts. Choosing a stream adds
 * these as subject rows, so a student picking "Criminal Law" starts with Criminal Law and its related
 * papers ready to score.
 */
const STREAM_SUBJECTS: Record<string, string[]> = {
  // Computer Science & IT
  "Computer Science": ["Programming", "Data Structures", "Algorithms", "Operating Systems"],
  "Information Technology": ["Database Management Systems", "Computer Networks", "Web Technologies", "Software Engineering"],
  "AI & Data Science": ["Machine Learning", "Statistics", "Python Programming", "Data Mining"],
  "Computer Applications": ["Programming in C", "Java Programming", "Database Management Systems", "Web Development"],
  // Electronics & Electrical
  "Electronics & Communication": ["Electronic Devices & Circuits", "Digital Electronics", "Signals & Systems", "Communication Systems"],
  "Electrical & Electronics": ["Electrical Machines", "Power Systems", "Control Systems", "Power Electronics"],
  Instrumentation: ["Transducers & Sensors", "Process Control", "Measurements & Instrumentation", "Control Systems"],
  // Mechanical
  "Mechanical Engineering": ["Thermodynamics", "Strength of Materials", "Machine Design", "Fluid Mechanics"],
  "Automobile Engineering": ["Automotive Engines", "Vehicle Dynamics", "Automotive Transmission", "Thermodynamics"],
  "Production & Industrial": ["Manufacturing Processes", "Industrial Engineering", "Operations Research", "Quality Control"],
  // Civil
  "Civil Engineering": ["Structural Analysis", "Surveying", "Geotechnical Engineering", "Transportation Engineering"],
  "Structural Engineering": ["Structural Analysis", "Design of Concrete Structures", "Design of Steel Structures", "Earthquake Engineering"],
  "Construction Management": ["Construction Planning", "Estimation & Costing", "Construction Materials", "Project Management"],
  // Architecture
  Architecture: ["Architectural Design", "Building Construction", "History of Architecture", "Building Services"],
  "Urban Design": ["Urban Planning", "Urban Design Studio", "Housing", "Landscape Planning"],
  "Landscape Architecture": ["Landscape Design", "Site Planning", "Plant Materials", "Environmental Studies"],
  // Other engineering
  "Chemical Engineering": ["Chemical Process Calculations", "Heat Transfer", "Mass Transfer", "Chemical Reaction Engineering"],
  Biotechnology: ["Molecular Biology", "Genetic Engineering", "Bioprocess Engineering", "Microbiology"],
  "Industrial Engineering": ["Operations Research", "Work Study", "Supply Chain Management", "Quality Engineering"],
  // Mathematics & Statistics
  Mathematics: ["Calculus", "Linear Algebra", "Real Analysis", "Differential Equations"],
  Statistics: ["Probability", "Statistical Inference", "Sampling Techniques", "Regression Analysis"],
  "Actuarial Science": ["Financial Mathematics", "Probability", "Life Contingencies", "Risk Theory"],
  // Agriculture
  Agriculture: ["Agronomy", "Soil Science", "Plant Pathology", "Agricultural Economics"],
  Horticulture: ["Fruit Science", "Vegetable Science", "Floriculture", "Post-harvest Technology"],
  Agronomy: ["Crop Production", "Weed Management", "Irrigation Management", "Soil Fertility"],
  // Nursing
  Nursing: ["Anatomy", "Physiology", "Fundamentals of Nursing", "Medical-Surgical Nursing"],
  "Community Health Nursing": ["Community Health Nursing", "Epidemiology", "Nutrition", "Health Education"],
  "Critical Care Nursing": ["Critical Care Nursing", "Emergency Care", "Pharmacology", "Medical-Surgical Nursing"],
  // Pharmacy
  Pharmacy: ["Pharmaceutics", "Pharmacology", "Pharmaceutical Chemistry", "Pharmacognosy"],
  Pharmaceutics: ["Pharmaceutics", "Physical Pharmacy", "Biopharmaceutics", "Industrial Pharmacy"],
  Pharmacology: ["Pharmacology", "Toxicology", "Clinical Pharmacy", "Biochemistry"],
  // Physiotherapy & allied health
  Physiotherapy: ["Anatomy", "Biomechanics", "Exercise Therapy", "Electrotherapy"],
  "Medical Laboratory Technology": ["Clinical Biochemistry", "Haematology", "Microbiology", "Pathology"],
  Radiology: ["Radiation Physics", "Radiographic Techniques", "Anatomy", "Imaging Technology"],
  // Medicine & dental
  Medicine: ["Anatomy", "Physiology", "Pathology", "Pharmacology"],
  Dentistry: ["Dental Anatomy", "Oral Pathology", "Prosthodontics", "Conservative Dentistry"],
  "Public Health": ["Epidemiology", "Biostatistics", "Health Policy", "Community Medicine"],
  "Ayurveda / Homeopathy": ["Materia Medica", "Anatomy", "Physiology", "Pharmacology"],
  // Life sciences
  Microbiology: ["General Microbiology", "Immunology", "Medical Microbiology", "Microbial Genetics"],
  "Zoology / Botany": ["Cell Biology", "Genetics", "Ecology", "Plant / Animal Physiology"],
  Biochemistry: ["Biomolecules", "Enzymology", "Metabolism", "Molecular Biology"],
  // Physical sciences
  Physics: ["Classical Mechanics", "Electromagnetism", "Quantum Mechanics", "Thermodynamics"],
  Chemistry: ["Organic Chemistry", "Inorganic Chemistry", "Physical Chemistry", "Analytical Chemistry"],
  "Environmental Science": ["Ecology", "Environmental Chemistry", "Pollution Control", "Environmental Impact Assessment"],
  // Commerce & finance
  "Accounting & Finance": ["Financial Accounting", "Corporate Accounting", "Cost Accounting", "Auditing"],
  "Banking & Insurance": ["Banking Law & Practice", "Insurance Principles", "Financial Services", "Risk Management"],
  Taxation: ["Income Tax", "Goods & Services Tax (GST)", "Tax Planning", "Business Law"],
  "Business Analytics": ["Business Statistics", "Data Analytics", "Excel for Business", "Management Accounting"],
  Finance: ["Financial Management", "Corporate Finance", "Investment Analysis", "Financial Markets"],
  Banking: ["Banking Law & Practice", "Credit Management", "Financial Services", "Risk Management"],
  "Investment Management": ["Security Analysis", "Portfolio Management", "Derivatives", "Financial Markets"],
  // Marketing
  Marketing: ["Marketing Management", "Consumer Behaviour", "Market Research", "Sales Management"],
  "Digital Marketing": ["Digital Marketing", "Social Media Marketing", "Search Engine Marketing", "Marketing Analytics"],
  Advertising: ["Advertising Management", "Brand Management", "Media Planning", "Copywriting"],
  // HR & management
  "Human Resources": ["Human Resource Management", "Labour Laws", "Performance Management", "Compensation Management"],
  "Organisational Behaviour": ["Organisational Behaviour", "Organisational Development", "Leadership", "Industrial Psychology"],
  "Business Administration": ["Principles of Management", "Business Economics", "Financial Accounting", "Business Communication"],
  Operations: ["Operations Management", "Supply Chain Management", "Quality Management", "Operations Research"],
  "International Business": ["International Business", "Export-Import Management", "International Finance", "Global Marketing"],
  Entrepreneurship: ["Entrepreneurship Development", "Business Planning", "Small Business Management", "Innovation Management"],
  // Economics
  Economics: ["Microeconomics", "Macroeconomics", "Indian Economy", "Econometrics"],
  "Development Economics": ["Development Economics", "Public Economics", "Indian Economy", "Agricultural Economics"],
  Econometrics: ["Econometrics", "Statistics", "Mathematical Economics", "Time Series Analysis"],
  // Psychology
  Psychology: ["General Psychology", "Developmental Psychology", "Social Psychology", "Research Methods"],
  "Clinical Psychology": ["Abnormal Psychology", "Psychological Assessment", "Psychotherapy", "Psychopathology"],
  "Counselling Psychology": ["Counselling Theories", "Counselling Skills", "Developmental Psychology", "Psychological Assessment"],
  // Social work
  "Social Work": ["Social Work Practice", "Social Casework", "Group Work", "Community Organisation"],
  "Community Development": ["Community Organisation", "Rural Development", "Social Policy", "Project Management"],
  "Development Studies": ["Development Theories", "Public Policy", "Gender & Development", "Research Methods"],
  // Law
  "Corporate Law": ["Company Law", "Contract Law", "Securities Law", "Mergers & Acquisitions"],
  "Constitutional Law": ["Constitutional Law", "Administrative Law", "Human Rights Law", "Interpretation of Statutes"],
  "Criminal Law": ["Criminal Law", "Criminal Procedure", "Law of Evidence", "Criminology"],
  "Intellectual Property": ["Patent Law", "Copyright Law", "Trademark Law", "IP & Technology Law"],
  "Family Law": ["Family Law", "Hindu Law", "Muslim Law", "Law of Succession"],
  "Taxation Law": ["Direct Tax Law", "GST Law", "International Taxation", "Tax Procedure"],
  "Cyber Law": ["Information Technology Law", "Data Protection Law", "Cyber Crime", "E-commerce Law"],
  "Labour Law": ["Labour Law", "Industrial Relations", "Social Security Law", "Employment Law"],
  // Design & fine arts
  "Communication Design": ["Typography", "Visual Communication", "Graphic Design", "Design Fundamentals"],
  "Fashion Design": ["Fashion Illustration", "Pattern Making", "Textile Science", "Garment Construction"],
  "Product Design": ["Product Design Studio", "Materials & Processes", "Ergonomics", "Design Thinking"],
  "Fine Arts": ["Drawing & Painting", "Art History", "Sculpture", "Printmaking"],
  // Media
  Journalism: ["Reporting & Editing", "Media Laws & Ethics", "News Writing", "Digital Journalism"],
  "Advertising & PR": ["Advertising", "Public Relations", "Brand Communication", "Copywriting"],
  "Film & Television": ["Film Studies", "Video Production", "Scriptwriting", "Editing"],
  // Languages & humanities
  "English Literature": ["British Literature", "Indian Writing in English", "Literary Theory", "American Literature"],
  History: ["Ancient Indian History", "Medieval Indian History", "Modern Indian History", "World History"],
  "Political Science": ["Political Theory", "Indian Government & Politics", "International Relations", "Public Administration"],
  Sociology: ["Sociological Theory", "Indian Society", "Research Methods", "Social Stratification"],
  // Education
  Education: ["Pedagogy", "Educational Psychology", "Curriculum Studies", "Assessment & Evaluation"],
  "Special Education": ["Inclusive Education", "Learning Disabilities", "Special Needs Assessment", "Educational Psychology"],
  "Educational Technology": ["ICT in Education", "Instructional Design", "E-learning Development", "Educational Psychology"],
  // Hospitality
  "Hotel Management": ["Front Office Operations", "Food & Beverage Service", "Housekeeping", "Food Production"],
  Tourism: ["Tourism Principles", "Travel Agency Operations", "Tour Planning", "Destination Management"],
  "Culinary Arts": ["Food Production", "Bakery & Confectionery", "Food Safety & Hygiene", "Nutrition"],
};

/** Subjects for a stream, matched case-insensitively; empty for a stream the student typed themselves. */
export function subjectsForStream(stream: string): string[] {
  const wanted = stream.trim().toLowerCase();
  const key = Object.keys(STREAM_SUBJECTS).find((s) => s.toLowerCase() === wanted);
  return key ? STREAM_SUBJECTS[key] : [];
}

/** "Criminal Law, Corporate Law" -> ["Criminal Law", "Corporate Law"] */
export function splitStreams(value: string): string[] {
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Every stream that has a subject list (used by tests/tools to check coverage). */
export const KNOWN_STREAMS = Object.keys(STREAM_SUBJECTS);
