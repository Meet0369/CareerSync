/** Education levels offered at registration, in the assessment and on the profile. */
export const EDUCATION_GROUPS: { label: string; options: { value: string; label: string }[] }[] = [
  {
    label: "School & Diploma",
    options: [
      { value: "School (Class 10)", label: "Class 10 (SSC / Secondary)" },
      { value: "School (Class 11-12 Science PCM)", label: "Class 11–12 Science (PCM)" },
      { value: "School (Class 11-12 Science PCB)", label: "Class 11–12 Science (PCB)" },
      { value: "School (Class 11-12 Commerce)", label: "Class 11–12 Commerce" },
      { value: "School (Class 11-12 Arts)", label: "Class 11–12 Arts / Humanities" },
      { value: "Diploma (Polytechnic Engineering)", label: "Diploma / Polytechnic (Engineering)" },
      { value: "Diploma (Other)", label: "Diploma (Non-engineering)" },
      { value: "Diploma (ITI)", label: "ITI (Industrial Training)" },
    ],
  },
  {
    label: "Undergraduate (UG): Engineering & Computing",
    options: [
      { value: "Undergraduate (B.Tech/B.E. CSE/IT)", label: "B.Tech / B.E. (Computer Science & IT)" },
      { value: "Undergraduate (B.Tech/B.E. AI & Data)", label: "B.Tech / B.E. (AI, ML & Data Science)" },
      { value: "Undergraduate (B.Tech/B.E. ECE/EE/Mech)", label: "B.Tech / B.E. (Electronics & Electrical)" },
      { value: "Undergraduate (B.Tech/B.E. Mechanical)", label: "B.Tech / B.E. (Mechanical / Automobile)" },
      { value: "Undergraduate (B.Tech/B.E. Civil)", label: "B.Tech / B.E. (Civil)" },
      { value: "Undergraduate (B.Tech/B.E. Other)", label: "B.Tech / B.E. (Chemical, Biotech & other branches)" },
      { value: "Undergraduate (BCA)", label: "BCA (Bachelor of Computer Applications)" },
      { value: "Undergraduate (B.Sc CS/IT/Data)", label: "B.Sc (Computer Science / IT / Data Science)" },
      { value: "Undergraduate (B.Arch)", label: "B.Arch (Architecture)" },
    ],
  },
  {
    label: "Undergraduate (UG): Science, Health & Agriculture",
    options: [
      { value: "Undergraduate (B.Sc Math/Stats)", label: "B.Sc (Mathematics / Statistics)" },
      { value: "Undergraduate (B.Sc Physics/Chemistry)", label: "B.Sc (Physics / Chemistry)" },
      { value: "Undergraduate (B.Sc Life Sciences)", label: "B.Sc (Biology / Biotech / Life Sciences)" },
      { value: "Undergraduate (B.Sc Agriculture)", label: "B.Sc (Agriculture)" },
      { value: "Undergraduate (B.Sc Nursing)", label: "B.Sc (Nursing)" },
      { value: "Undergraduate (MBBS)", label: "MBBS" },
      { value: "Undergraduate (BDS)", label: "BDS (Dental)" },
      { value: "Undergraduate (B.Pharm)", label: "B.Pharm (Pharmacy)" },
      { value: "Undergraduate (BAMS/BHMS)", label: "BAMS / BHMS (Ayurveda / Homeopathy)" },
      { value: "Undergraduate (BPT)", label: "BPT (Physiotherapy)" },
    ],
  },
  {
    label: "Undergraduate (UG): Commerce, Arts & Professional",
    options: [
      { value: "Undergraduate (B.Com)", label: "B.Com (General / Accounting & Finance)" },
      { value: "Undergraduate (B.Com/BBA Analytics)", label: "B.Com / BBA (Business Analytics & FinTech)" },
      { value: "Undergraduate (BBA/BMS)", label: "BBA / BBM / BMS (Management)" },
      { value: "Undergraduate (BA Economics)", label: "BA (Economics)" },
      { value: "Undergraduate (BA Psychology)", label: "BA (Psychology)" },
      { value: "Undergraduate (BA English/Literature)", label: "BA (English / Literature / Languages)" },
      { value: "Undergraduate (BA Social Sciences)", label: "BA (Political Science / History / Sociology)" },
      { value: "Undergraduate (Law)", label: "LLB / BA LLB / BBA LLB (Law)" },
      { value: "Undergraduate (B.Des)", label: "B.Des (Design)" },
      { value: "Undergraduate (BFA)", label: "BFA (Fine Arts)" },
      { value: "Undergraduate (BJMC)", label: "BJMC / BMM (Journalism & Mass Communication)" },
      { value: "Undergraduate (BHM)", label: "BHM (Hotel Management)" },
      { value: "Undergraduate (B.Ed)", label: "B.Ed (Education)" },
      { value: "Undergraduate (B.Voc)", label: "B.Voc (Vocational)" },
    ],
  },
  {
    label: "Postgraduate (PG): Engineering, Computing & Science",
    options: [
      { value: "Postgraduate (M.Tech/M.E. CS/AI)", label: "M.Tech / M.E. (Computer Science & AI)" },
      { value: "Postgraduate (M.Tech/M.E. Other)", label: "M.Tech / M.E. (Other branches)" },
      { value: "Postgraduate (MCA)", label: "MCA (Master of Computer Applications)" },
      { value: "Postgraduate (M.Sc CS/Data Science)", label: "M.Sc (Computer Science / Data Science)" },
      { value: "Postgraduate (M.Sc Math/Stats)", label: "M.Sc (Mathematics / Statistics)" },
      { value: "Postgraduate (M.Sc Sciences)", label: "M.Sc (Physics / Chemistry / Life Sciences)" },
      { value: "Postgraduate (MS Computing)", label: "MS / Postgraduate Diploma in Advanced Computing" },
      { value: "Postgraduate (M.Arch)", label: "M.Arch (Architecture)" },
    ],
  },
  {
    label: "Postgraduate (PG): Management, Arts, Health & Law",
    options: [
      { value: "Postgraduate (MBA Tech/Analytics)", label: "MBA (Technology Management & Business Analytics)" },
      { value: "Postgraduate (MBA Finance)", label: "MBA (Finance)" },
      { value: "Postgraduate (MBA Marketing)", label: "MBA (Marketing)" },
      { value: "Postgraduate (MBA HR)", label: "MBA (Human Resources)" },
      { value: "Postgraduate (MBA General)", label: "MBA / PGDM (General / Operations)" },
      { value: "Postgraduate (M.Com)", label: "M.Com" },
      { value: "Postgraduate (MA Economics)", label: "MA (Economics)" },
      { value: "Postgraduate (MA Psychology)", label: "MA / M.Sc (Psychology)" },
      { value: "Postgraduate (MA Humanities)", label: "MA (English / Humanities / Social Sciences)" },
      { value: "Postgraduate (LLM)", label: "LLM (Law)" },
      { value: "Postgraduate (M.Des/MFA)", label: "M.Des / MFA (Design & Fine Arts)" },
      { value: "Postgraduate (MJMC)", label: "MJMC (Journalism & Mass Communication)" },
      { value: "Postgraduate (M.Pharm)", label: "M.Pharm (Pharmacy)" },
      { value: "Postgraduate (MD/MS/MDS)", label: "MD / MS / MDS (Medical & Dental)" },
      { value: "Postgraduate (MPH)", label: "MPH (Public Health)" },
      { value: "Postgraduate (M.Ed)", label: "M.Ed (Education)" },
    ],
  },
  {
    label: "Doctorate & Beyond",
    options: [
      { value: "Doctorate (PhD)", label: "PhD / Doctorate" },
      { value: "Graduate (Working Professional)", label: "Graduated, now working" },
    ],
  },
];

const KNOWN = new Set(EDUCATION_GROUPS.flatMap((g) => g.options.map((o) => o.value)));

/** True for values from the list above; anything else was typed in under "Other". */
export function isListedEducation(value: string): boolean {
  return KNOWN.has(value);
}

/** Friendly label for a stored value (typed-in values are shown as-is). */
export function educationLabel(value: string | null | undefined): string {
  if (!value) return "";
  for (const group of EDUCATION_GROUPS) {
    const match = group.options.find((o) => o.value === value);
    if (match) return match.label;
  }
  return value;
}
