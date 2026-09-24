"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/services/api";
import EducationSelect from "@/components/common/EducationSelect";
import { educationLabel } from "@/lib/education";
import { trackForProgramme } from "@/lib/programmes";
import { splitStreams, subjectsForStream } from "@/lib/streamSubjects";
import type { SkillOption, InterestOption } from "@/types";
import {
  GraduationCap,
  Code,
  Heart,
  Target,
  Compass,
  Check,
  Award,
  X,
  Plus,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ClipboardCheck,
  AlertCircle,
} from "lucide-react";

/** Display names for the backend's skill categories, in the order the tabs appear. */
const SKILL_CATEGORY_LABELS: Record<string, string> = {
  web_and_systems: "Software & Web",
  ai_and_data: "Data & AI",
  cloud_and_devops: "Cloud & DevOps",
  cybersecurity: "Cybersecurity",
  product_and_design: "Product & UX",
  business_and_management: "Business & Management",
  finance_and_accounting: "Finance & Accounting",
  marketing_and_sales: "Marketing & Sales",
  creative_and_media: "Creative & Media",
  engineering_and_science: "Engineering & Science",
  healthcare: "Healthcare",
  law_and_humanities: "Law, Humanities & Education",
  hospitality_and_services: "Hospitality & Services",
  core_and_soft: "Soft Skills",
};

// Used only if the skill catalog can't be loaded from the server
const FALLBACK_SKILLS: Record<string, string[]> = {
  web_and_systems: ["Programming", "Python", "JavaScript", "Java", "C / C++", "HTML & CSS", "Web Development", "Git"],
  ai_and_data: ["Data Analysis", "SQL", "Excel & Spreadsheets", "Statistics", "Mathematics", "Machine Learning"],
  cloud_and_devops: ["Cloud Computing", "Linux Administration", "DevOps"],
  cybersecurity: ["Security", "Networking"],
  product_and_design: ["Design", "User Research & Usability"],
  business_and_management: ["Business Acumen", "Project Management", "Entrepreneurship"],
  finance_and_accounting: ["Financial Modeling", "Accounting & Bookkeeping", "Financial Analysis"],
  marketing_and_sales: ["Digital Marketing", "Content Writing & Copywriting", "Sales & Business Development"],
  creative_and_media: ["Graphic Design", "Video Editing", "Creative Writing"],
  engineering_and_science: ["AutoCAD & CAD Drafting", "Electronics & Circuit Design", "Physics", "Chemistry", "Biology & Life Sciences"],
  healthcare: ["Patient Care", "Psychology & Counselling", "Public Health"],
  law_and_humanities: ["Legal Research & Drafting", "Economics", "Teaching & Tutoring"],
  hospitality_and_services: ["Hospitality Management", "Event Management"],
  core_and_soft: ["Problem Solving", "Communication", "Teamwork & Collaboration", "Leadership", "Critical Thinking", "Research"],
};

// The API accepts at most this many skills per assessment
const MAX_SKILLS = 60;

const ALL_INTERESTS_FALLBACK = [
  "Artificial Intelligence & Generative AI",
  "Software Engineering & Web Systems",
  "Cloud Architecture & DevOps",
  "Cybersecurity & Ethical Defense",
  "Data Science & Predictive Analytics",
  "Product Management & UX Design",
  "FinTech & Financial Modeling",
  "High-Performance Systems & Algorithms",
  "Startups & Technology Leadership",
  "Research & Scientific Computing",
  "Technology",
  "Problem Solving",
  "Design",
  "Business",
  "Finance",
  "Healthcare & Medicine",
  "Law, Justice & Policy",
  "Teaching & Education",
  "Arts, Music & Performing Arts",
  "Media, Journalism & Content Creation",
  "Engineering & Manufacturing",
];

/** Red asterisk for required fields (screen readers get "required" from aria-required instead). */
function Req() {
  return (
    <span className="text-rose-500 ml-0.5" aria-hidden="true">
      *
    </span>
  );
}

/** A row of one-tap suggestion chips ("Suggested for Commerce: ..."). */
function SuggestionChips({
  label,
  items,
  onPick,
  isChosen,
}: {
  label: string;
  items: string[];
  onPick: (item: string) => void;
  isChosen?: (item: string) => boolean;
}) {
  if (items.length === 0) return null;
  return (
    <div className="mt-2 flex flex-wrap items-center gap-1.5">
      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-0.5">{label}</span>
      {items.map((item) => {
        const chosen = isChosen?.(item) ?? false;
        return (
          <button
            key={item}
            type="button"
            onClick={() => onPick(item)}
            aria-pressed={chosen}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
              chosen
                ? "bg-violet-600 text-white border-transparent"
                : "bg-violet-50 dark:bg-violet-500/10 border-violet-200 dark:border-violet-500/25 text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-500/20"
            }`}
          >
            {chosen ? "✓ " : "+ "}
            {item}
          </button>
        );
      })}
    </div>
  );
}

/** Inline message under a field that's missing, shown once the student has tried to continue. */
function FieldError({ id, show, children }: { id: string; show: boolean; children: React.ReactNode }) {
  if (!show) return null;
  return (
    <p id={id} className="mt-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 flex items-center gap-1">
      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

const FIELD_BASE =
  "w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2";
/** Input classes: normal, or red when the field is required and still empty. */
const fieldClass = (invalid: boolean) =>
  `${FIELD_BASE} ${invalid ? "border-rose-500 dark:border-rose-500 focus:ring-rose-500/40" : "border-slate-200 dark:border-white/[0.08] focus:ring-violet-500"}`;
const sectionBorder = (invalid: boolean) =>
  invalid ? "border-rose-400 dark:border-rose-500/70 ring-2 ring-rose-500/15" : "border-slate-200/60 dark:border-white/[0.06]";

type SubjectRow = {
  subject: string;
  percentage: number | null; // null until the student enters a score
  is_favorite: boolean;
  is_strong: boolean;
};

const emptySubject = (): SubjectRow => ({ subject: "", percentage: null, is_favorite: false, is_strong: false });

export default function AssessmentPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [analyzing, setAnalyzing] = useState(false);
  const [maxStepReached, setMaxStepReached] = useState(1);
  const [error, setError] = useState<string | null>(null);
  // Steps where "Continue" was pressed with required answers missing; their empty fields turn red
  const [attemptedSteps, setAttemptedSteps] = useState<number[]>([]);

  // Available skills & interests from backend
  const [availableSkills, setAvailableSkills] = useState<SkillOption[]>([]);
  const [availableInterests, setAvailableInterests] = useState<InterestOption[]>([]);

  // Step 1: Academic Profile
  const [educationLevel, setEducationLevel] = useState("");
  const [educationFromAccount, setEducationFromAccount] = useState(false);
  const [stream, setStream] = useState("");
  const [location, setLocation] = useState("");
  const [academicSummary, setAcademicSummary] = useState("");
  const [subjects, setSubjects] = useState<SubjectRow[]>([emptySubject(), emptySubject()]);

  // Step 2: Skills
  const [selectedSkills, setSelectedSkills] = useState<{ [skill: string]: string }>({});
  const [skillCategoryFilter, setSkillCategoryFilter] = useState("Suggested");
  const [skillSearch, setSkillSearch] = useState("");
  const [customSkill, setCustomSkill] = useState("");

  // Step 3: Interests
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  // Step 4: Preferences
  const [preferences, setPreferences] = useState({
    work_style: "flexible",
    people_or_tech: "",
    creative_or_analytical: "",
    complex_problems: "yes",
    team_or_independent: "",
    environment_style: "structured_flexible",
  });

  // Step 5: Goals
  const [goals, setGoals] = useState({
    desired_field: "",
    higher_study_plans: "",
    preferred_industry: "",
    remote_preference: "hybrid",
    short_term: "",
    long_term: "",
  });

  useEffect(() => {
    // Falls back to the built-in lists if these fail
    api.profile.getAvailableSkills()
      .then(setAvailableSkills)
      .catch(() => {});

    api.profile.getAvailableInterests()
      .then(setAvailableInterests)
      .catch(() => {});
  }, []);

  // Returning students: start from what they submitted last time
  useEffect(() => {
    if (!user) return;
    Promise.allSettled([
      api.profile.get(),
      api.profile.getAcademics(),
      api.profile.getSkills(),
      api.profile.getInterests(),
      api.assessment.getAll(),
    ]).then(([profile, academics, skills, interests, previous]) => {
      // Work-style answers and desired field only live on the last assessment
      if (previous.status === "fulfilled" && previous.value.length > 0) {
        const answers = previous.value[0].answers ?? {};
        if (answers.preferences) setPreferences((p) => ({ ...p, ...answers.preferences }));
        const desired = answers.goals?.desired_field;
        if (desired) setGoals((g) => ({ ...g, desired_field: desired }));
      }
      // Education was already given at sign-up; reuse it instead of asking again
      const knownEducation = (profile.status === "fulfilled" && profile.value?.education_level) || user.education_level;
      if (knownEducation) {
        setEducationLevel(knownEducation);
        setEducationFromAccount(true);
      }
      if (profile.status === "fulfilled" && profile.value) {
        const p = profile.value;
        if (p.stream) setStream(p.stream);
        if (p.location) setLocation(p.location);
        if (p.academic_summary) setAcademicSummary(p.academic_summary);
        setGoals((g) => ({
          ...g,
          preferred_industry: p.preferred_industry || g.preferred_industry,
          higher_study_plans: p.higher_study_plans || g.higher_study_plans,
          short_term: p.short_term_goals || g.short_term,
          long_term: p.long_term_goals || g.long_term,
        }));
      }
      if (academics.status === "fulfilled" && academics.value.length > 0) {
        setSubjects(
          academics.value.map((a) => ({
            subject: a.subject,
            percentage: a.percentage ?? null,
            is_favorite: a.is_favorite,
            is_strong: a.is_strong,
          }))
        );
      }
      if (skills.status === "fulfilled" && skills.value.length > 0) {
        setSelectedSkills(
          Object.fromEntries(
            skills.value.filter((sk) => sk.skill_name).map((sk) => [sk.skill_name as string, sk.proficiency_level])
          )
        );
      }
      if (interests.status === "fulfilled" && interests.value.length > 0) {
        setSelectedInterests(interests.value.map((i) => i.interest_name).filter((n): n is string => Boolean(n)));
      }
    });
  }, [user]);

  const steps = [
    { num: 1, title: "Academics", label: "Academic Profile", icon: GraduationCap },
    { num: 2, title: "Skills", label: "Skills & Levels", icon: Code },
    { num: 3, title: "Interests", label: "Interests & Passions", icon: Heart },
    { num: 4, title: "Preferences", label: "Work Style", icon: Target },
    { num: 5, title: "Goals", label: "Future Vision", icon: Compass },
    { num: 6, title: "Review", label: "Review & Submit", icon: ClipboardCheck },
  ];

  const scoredSubjects = subjects.filter((s) => s.percentage !== null);
  const academicAverage = scoredSubjects.length > 0
    ? Math.round(scoredSubjects.reduce((sum, s) => sum + (s.percentage ?? 0), 0) / scoredSubjects.length)
    : 0;

  // Which required answers are missing; only shown in red after a failed "Continue" on that step
  const shown = (step: number) => attemptedSteps.includes(step);
  const completeSubjects = subjects.filter((s) => s.subject.trim() && s.percentage !== null);
  const missing = {
    education: shown(1) && !educationLevel.trim(),
    subjects: shown(1) && completeSubjects.length === 0,
    scoreFor: (row: SubjectRow) => shown(1) && Boolean(row.subject.trim()) && row.percentage === null,
    skills: shown(2) && (Object.keys(selectedSkills).length < 3 || Object.keys(selectedSkills).length > MAX_SKILLS),
    interests: shown(3) && selectedInterests.length < 2,
    people_or_tech: shown(4) && !preferences.people_or_tech,
    creative_or_analytical: shown(4) && !preferences.creative_or_analytical,
    team_or_independent: shown(4) && !preferences.team_or_independent,
    desired_field: shown(5) && !goals.desired_field.trim(),
  };

  // Suggestions follow the programme chosen at registration (or edited in step 1)
  const track = trackForProgramme(educationLevel);
  const chosenStreams = splitStreams(stream);
  const hasSubject = (rows: SubjectRow[], name: string) =>
    rows.some((row) => row.subject.trim().toLowerCase() === name.toLowerCase());

  /** Adds subjects as rows (filling empty rows first), skipping ones already listed. */
  const withSubjects = (rows: SubjectRow[], names: string[]): SubjectRow[] => {
    const next = [...rows];
    for (const name of names) {
      if (hasSubject(next, name)) continue;
      const emptyIdx = next.findIndex((row) => !row.subject.trim());
      if (emptyIdx >= 0) next[emptyIdx] = { ...next[emptyIdx], subject: name };
      else next.push({ ...emptySubject(), subject: name });
    }
    return next;
  };

  const addSuggestedSubject = (name: string) => {
    if (hasSubject(subjects, name)) {
      // Tapping a chosen chip again removes that subject
      const next = subjects.filter((row) => row.subject.trim().toLowerCase() !== name.toLowerCase());
      setSubjects(next.length > 0 ? next : [emptySubject()]);
      return;
    }
    setSubjects(withSubjects(subjects, [name]));
  };

  /**
   * Sets the stream(s) and keeps subjects in step: a newly chosen stream adds its core subjects;
   * a removed stream takes away the subjects it added, unless the student already scored them.
   */
  const updateStreams = (nextValue: string) => {
    const before = splitStreams(stream).map((s) => s.toLowerCase());
    const after = splitStreams(nextValue);
    const afterLower = after.map((s) => s.toLowerCase());
    const added = after.filter((s) => !before.includes(s.toLowerCase()));
    const removed = splitStreams(stream).filter((s) => !afterLower.includes(s.toLowerCase()));

    const stillWanted = new Set(after.flatMap(subjectsForStream).map((s) => s.toLowerCase()));
    const dropNames = new Set(
      removed.flatMap(subjectsForStream).map((s) => s.toLowerCase()).filter((s) => !stillWanted.has(s))
    );
    let rows = subjects.filter((row) => !(dropNames.has(row.subject.trim().toLowerCase()) && row.percentage === null));
    rows = withSubjects(rows, added.flatMap(subjectsForStream));
    setSubjects(rows.length > 0 ? rows : [emptySubject()]);
    setStream(nextValue);
  };

  const toggleStream = (item: string) => {
    const has = chosenStreams.some((s) => s.toLowerCase() === item.toLowerCase());
    const next = has ? chosenStreams.filter((s) => s.toLowerCase() !== item.toLowerCase()) : [...chosenStreams, item];
    updateStreams(next.join(", "));
  };

  // Subject chips: those of the chosen streams first, then the programme's common subjects
  const suggestedSubjects = Array.from(
    new Map([...chosenStreams.flatMap(subjectsForStream), ...(track?.subjects ?? [])].map((s) => [s.toLowerCase(), s])).values()
  );

  const handleAddSubject = () => {
    setSubjects([...subjects, emptySubject()]);
  };

  /** Returns what's missing on a step, or null if it's complete. */
  const validateStep = (step: number): string | null => {
    switch (step) {
      case 1: {
        if (!educationLevel.trim()) return "Please select your current programme, or choose Other and type it.";
        const complete = subjects.filter((s) => s.subject.trim() && s.percentage !== null);
        if (complete.length === 0) return "Add at least one subject with its score.";
        if (subjects.some((s) => s.subject.trim() && s.percentage === null)) return "Enter a score for each subject you've listed.";
        return null;
      }
      case 2:
        if (Object.keys(selectedSkills).length < 3) return "Select at least 3 skills and set your level for each.";
        return Object.keys(selectedSkills).length > MAX_SKILLS ? `Pick your strongest ${MAX_SKILLS} skills at most.` : null;
      case 3:
        return selectedInterests.length < 2 ? "Pick at least 2 interests." : null;
      case 4:
        return !preferences.people_or_tech || !preferences.creative_or_analytical || !preferences.team_or_independent
          ? "Please answer all three work-style questions."
          : null;
      case 5:
        return !goals.desired_field.trim() ? "Tell us the career area or role you're aiming for." : null;
      default:
        return null;
    }
  };

  const goToStep = (target: number) => {
    if (analyzing) return;
    if (target > currentStep) {
      for (let step = currentStep; step < target; step++) {
        const problem = validateStep(step);
        if (problem) {
          setAttemptedSteps((prev) => (prev.includes(step) ? prev : [...prev, step]));
          setCurrentStep(step);
          setError(problem);
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
      }
    }
    setError(null);
    setCurrentStep(target);
    setMaxStepReached((m) => Math.max(m, target));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleRemoveSubject = (idx: number) => {
    const next = subjects.filter((_, i) => i !== idx);
    // Always keep one row to type into
    setSubjects(next.length > 0 ? next : [emptySubject()]);
  };

  const toggleSkillProficiency = (skillName: string) => {
    setSelectedSkills((prev) => {
      const copy = { ...prev };
      if (!copy[skillName]) {
        copy[skillName] = "beginner";
      } else if (copy[skillName] === "beginner") {
        copy[skillName] = "intermediate";
      } else if (copy[skillName] === "intermediate") {
        copy[skillName] = "advanced";
      } else {
        delete copy[skillName];
      }
      return copy;
    });
  };

  const toggleInterest = (interestName: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interestName)
        ? prev.filter((i) => i !== interestName)
        : [...prev, interestName]
    );
  };

  const handleSubmitAssessment = async () => {
    for (let step = 1; step <= 5; step++) {
      const problem = validateStep(step);
      if (problem) {
        setAttemptedSteps((prev) => (prev.includes(step) ? prev : [...prev, step]));
        setCurrentStep(step);
        setError(problem);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    setAnalyzing(true);
    setError(null);

    try {
      const formattedSkills = Object.entries(selectedSkills).map(([skill, level]) => ({
        name: skill,
        proficiency_level: level,
      }));

      const formattedInterests = selectedInterests.map((interest) => ({
        name: interest,
        interest_level: "high",
      }));

      await api.assessment.submit({
        profile: {
          education_level: educationLevel,
          stream,
          location,
          academic_summary: academicSummary,
          preferred_work_style: preferences.work_style,
          preferred_industry: goals.preferred_industry,
          higher_study_plans: goals.higher_study_plans,
          short_term_goals: goals.short_term,
          long_term_goals: goals.long_term,
        },
        academics: subjects
          .filter((s) => s.subject.trim() !== "" && s.percentage !== null)
          .map((s) => ({
            id: "",
            subject: s.subject.trim(),
            percentage: Math.min(100, Math.max(0, s.percentage ?? 0)),
            is_strong: s.is_strong,
            is_favorite: s.is_favorite,
          })),
        skills: formattedSkills,
        interests: formattedInterests,
        preferences: {
          ...preferences,
        },
        goals: {
          desired_field: goals.desired_field,
          short_term: goals.short_term,
          long_term: goals.long_term,
          preferred_industry: goals.preferred_industry,
          higher_study_plans: goals.higher_study_plans,
        },
      });

      // Score every career against the new answers so /results reflects this assessment
      await api.career.recommend();

      if (typeof window !== "undefined") window.dispatchEvent(new Event("careersync:clear-cache"));
      router.push("/results");
    } catch (err: unknown) {
      setAnalyzing(false);
      setError(err instanceof Error ? err.message : "Failed to analyze assessment. Please try again.");
    }
  };

  const skillGroups: Record<string, string[]> =
    availableSkills.length > 0
      ? availableSkills.reduce<Record<string, string[]>>((groups, skill) => {
          const key = skill.category && SKILL_CATEGORY_LABELS[skill.category] ? skill.category : "core_and_soft";
          (groups[key] ||= []).push(skill.name);
          return groups;
        }, {})
      : FALLBACK_SKILLS;
  const skillCategoryKeys = Object.keys(SKILL_CATEGORY_LABELS).filter((key) => skillGroups[key]?.length);
  const catalogSkills = skillCategoryKeys.flatMap((key) => skillGroups[key]);
  // Skills the student typed in themselves
  const customSkills = Object.keys(selectedSkills).filter((name) => !catalogSkills.includes(name));
  const skillQuery = skillSearch.trim().toLowerCase();

  const suggestedSkills = (track?.skills ?? []).filter((name) => catalogSkills.includes(name));
  const activeSkillTab = skillCategoryFilter === "Suggested" && suggestedSkills.length === 0 ? "All" : skillCategoryFilter;

  const skillsList = skillQuery
    ? [...catalogSkills, ...customSkills].filter((name) => name.toLowerCase().includes(skillQuery))
    : activeSkillTab === "Suggested"
    ? [...customSkills, ...suggestedSkills]
    : activeSkillTab === "Selected"
    ? // Skills the student added themselves come first, then the rest they picked
      [...customSkills, ...Object.keys(selectedSkills).filter((name) => !customSkills.includes(name))]
    : activeSkillTab === "All"
    ? [...customSkills, ...catalogSkills]
    : skillGroups[activeSkillTab] || [];

  const addCustomSkill = () => {
    const name = customSkill.trim().replace(/\s+/g, " ");
    if (!name) return;
    // Reuse the catalog spelling when the typed skill already exists
    const existing = [...catalogSkills, ...customSkills].find((s) => s.toLowerCase() === name.toLowerCase());
    const key = existing ?? name;
    setSelectedSkills((prev) => ({ ...prev, [key]: prev[key] ?? "beginner" }));
    setCustomSkill("");
    // Show it straight away among the student's own skills
    setSkillSearch("");
    setSkillCategoryFilter("Selected");
  };

  const allInterests = availableInterests.length > 0
    ? availableInterests.map((i) => i.name)
    : ALL_INTERESTS_FALLBACK;
  // Interests that fit the student's programme come first
  const suggestedInterests = (track?.interests ?? []).filter((name) => allInterests.includes(name));
  const interestsList = [...suggestedInterests, ...allInterests.filter((name) => !suggestedInterests.includes(name))];

  const SKILL_COLORS: { [key: string]: { bg: string; border: string; text: string } } = {
    beginner: { bg: "bg-blue-50 dark:bg-blue-500/10", border: "border-blue-300 dark:border-blue-500/40 ring-1 ring-blue-500/20", text: "text-blue-700 dark:text-blue-300" },
    intermediate: { bg: "bg-violet-50 dark:bg-violet-500/10", border: "border-violet-300 dark:border-violet-500/40 ring-1 ring-violet-500/20", text: "text-violet-700 dark:text-violet-300" },
    advanced: { bg: "bg-emerald-50 dark:bg-emerald-500/10", border: "border-emerald-300 dark:border-emerald-500/40 ring-1 ring-emerald-500/20", text: "text-emerald-700 dark:text-emerald-300" },
  };

  return (
    <div className="min-h-screen pt-10 pb-20 px-4 sm:px-6 max-w-5xl mx-auto transition-colors duration-300">
      {/* Page Header */}
      <div className="text-center mb-10 animate-fade-in-up">
        <span className="text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-violet-100 dark:bg-violet-500/15 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 inline-block">
          Step {currentStep} of {steps.length}
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-4 tracking-tight">
          Career Diagnostic Assessment
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto mt-2 text-sm sm:text-base leading-relaxed">
          Our intelligent engine calculates your personalized career compatibility score and custom roadmap based on your multi-dimensional profile.
        </p>
      </div>

      {/* Progress Timeline Bar */}
      <div className="mb-12">
        <div className="grid grid-cols-6 gap-2 sm:gap-4 relative">
          {/* Connecting line */}
          <div className="hidden sm:block absolute top-6 left-[10%] right-[10%] h-[2px] bg-slate-200 dark:bg-white/[0.06]">
            <div
              className="h-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-500"
              style={{ width: `${Math.max(0, (currentStep - 1) / 5 * 100)}%` }}
            />
          </div>

          {steps.map((step) => {
            const isDone = currentStep > step.num;
            const isCurrent = currentStep === step.num;
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                onClick={() => step.num <= maxStepReached && goToStep(step.num)}
                className="cursor-pointer flex flex-col items-center text-center group relative z-10"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    isDone
                      ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/25"
                      : isCurrent
                      ? "bg-gradient-to-tr from-violet-600 to-blue-600 text-white shadow-md shadow-violet-500/30 ring-4 ring-violet-400/20 dark:ring-violet-500/20"
                      : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-slate-500"
                  }`}
                >
                  {isDone ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                </div>
                <span
                  className={`mt-2.5 text-xs font-bold hidden sm:block transition-colors ${
                    isCurrent
                      ? "text-violet-600 dark:text-violet-400"
                      : isDone
                      ? "text-slate-900 dark:text-white"
                      : "text-slate-500"
                  }`}
                >
                  {step.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Error Alert */}
      {error && (
        <div role="alert" className="mb-8 p-4 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-400 text-sm flex items-center justify-between animate-fade-in">
          <span>{error}</span>
          <button onClick={() => setError(null)} aria-label="Dismiss error" className="font-bold text-lg px-2 hover:opacity-80 transition-opacity">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Assessment Form Card Container */}
      <div className="p-6 sm:p-10 rounded-3xl bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm">
        {/* ──────── STEP 1: ACADEMICS ──────── */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Academic Background
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Your current programme and how you&apos;re doing in your main subjects.
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                Fields marked <span className="text-rose-500 font-bold">*</span> are required.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="assessment-education" className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                  Current Programme (UG / PG)<Req />
                </label>
                <EducationSelect
                  id="assessment-education"
                  value={educationLevel}
                  onChange={(v) => {
                    setEducationLevel(v);
                    setEducationFromAccount(false);
                  }}
                  selectClassName={fieldClass(missing.education)}
                  inputClassName={fieldClass(missing.education)}
                />
                <FieldError id="education-error" show={missing.education}>
                  Choose your programme, or pick Other and type it.
                </FieldError>
                {educationFromAccount && (
                  <p className="mt-1.5 text-xs text-emerald-700 dark:text-emerald-400">
                    Filled in from your account. Change it only if it&apos;s out of date.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                  Stream / Major / Specialization
                </label>
                <input
                  type="text"
                  value={stream}
                  onChange={(e) => updateStreams(e.target.value)}
                  maxLength={500}
                  aria-describedby="stream-hint"
                  placeholder={track ? `e.g. ${track.streams.slice(0, 2).join(", ")}` : "e.g. Accounting, Nursing, Mechanical, Psychology"}
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:ring-2 focus:ring-violet-500"
                />
                <p id="stream-hint" className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                  Choose one or more. Separate your own with commas; each stream adds its core subjects below.
                </p>
                {track && (
                  <>
                    <SuggestionChips
                      label="Suggested:"
                      items={track.streams}
                      onPick={toggleStream}
                      isChosen={(item) => chosenStreams.some((s) => s.toLowerCase() === item.toLowerCase())}
                    />
                    {(() => {
                      const allChosen = track.streams.every((s) => chosenStreams.some((c) => c.toLowerCase() === s.toLowerCase()));
                      return (
                        <button
                          type="button"
                          onClick={() =>
                            updateStreams(
                              (allChosen
                                ? chosenStreams.filter((c) => !track.streams.some((s) => s.toLowerCase() === c.toLowerCase()))
                                : [...chosenStreams, ...track.streams.filter((s) => !chosenStreams.some((c) => c.toLowerCase() === s.toLowerCase()))]
                              ).join(", ")
                            )
                          }
                          className="mt-2 text-xs font-bold text-violet-700 dark:text-violet-300 hover:underline cursor-pointer"
                        >
                          {allChosen ? "Clear all" : "Select all"}
                        </button>
                      );
                    })()}
                  </>
                )}
              </div>
            </div>

            {/* Subjects Table */}
            <div className="pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400">
                    Key Subjects & Scores<Req />
                  </label>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-400">
                    Average: {academicAverage}%
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleAddSubject}
                  className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors flex items-center gap-1 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Subject</span>
                </button>
              </div>

              {suggestedSubjects.length > 0 && (
                <div className="mb-3 -mt-1">
                  <SuggestionChips
                    label={chosenStreams.length > 0 ? "Subjects for your stream:" : `Common in ${track?.label}:`}
                    items={suggestedSubjects}
                    onPick={addSuggestedSubject}
                    isChosen={(item) => hasSubject(subjects, item)}
                  />
                </div>
              )}

              <div className="space-y-3">
                {subjects.map((s, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3.5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border ${sectionBorder(
                      missing.scoreFor(s) || (missing.subjects && idx === 0)
                    )}`}
                  >
                    <input
                      type="text"
                      value={s.subject}
                      onChange={(e) => {
                        const copy = [...subjects];
                        copy[idx].subject = e.target.value;
                        setSubjects(copy);
                      }}
                      placeholder={track ? `Subject (e.g. ${track.subjects.slice(0, 2).join(", ")})` : "Subject (e.g. Accounting, Anatomy, Physics)"}
                      aria-label={`Subject ${idx + 1} name`}
                      className="flex-1 px-3 py-2.5 rounded-lg bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400"
                    />

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500 font-semibold">Score:</span>
                      <input
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={3}
                        value={s.percentage ?? ""}
                        onChange={(e) => {
                          let clean = e.target.value.replace(/\D/g, "");
                          // Disallow leading zeros: e.g. "09" -> "9", "099" -> "99"
                          if (clean.length > 1 && clean.startsWith("0")) {
                            clean = clean.replace(/^0+/, "") || "0";
                          }
                          const num = clean === "" ? null : Math.max(0, Math.min(100, parseInt(clean, 10) || 0));
                          const copy = [...subjects];
                          copy[idx].percentage = num;
                          setSubjects(copy);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "ArrowUp") {
                            e.preventDefault();
                            const copy = [...subjects];
                            copy[idx].percentage = Math.min(100, (Number(copy[idx].percentage) || 0) + 1);
                            setSubjects(copy);
                          } else if (e.key === "ArrowDown") {
                            e.preventDefault();
                            const copy = [...subjects];
                            copy[idx].percentage = Math.max(0, (Number(copy[idx].percentage) || 0) - 1);
                            setSubjects(copy);
                          }
                        }}
                        aria-label={`Score for subject ${idx + 1}`}
                        aria-invalid={missing.scoreFor(s) || undefined}
                        className={`w-20 px-3 py-2.5 rounded-lg bg-white dark:bg-white/[0.04] border text-sm text-center font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-violet-500 ${
                          missing.scoreFor(s) ? "border-rose-500" : "border-slate-200 dark:border-white/[0.08]"
                        }`}
                      />
                      <span className="text-xs text-slate-500 font-bold">%</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-white transition-colors">
                        <input
                          type="checkbox"
                          checked={s.is_favorite}
                          onChange={(e) => {
                            const copy = [...subjects];
                            copy[idx].is_favorite = e.target.checked;
                            setSubjects(copy);
                          }}
                          className="rounded text-violet-600"
                        />
                        <Heart className={`w-3.5 h-3.5 ${s.is_favorite ? "text-rose-500 fill-rose-500" : "text-slate-500"}`} />
                        <span>Favorite</span>
                      </label>

                      <label className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-white transition-colors">
                        <input
                          type="checkbox"
                          checked={s.is_strong}
                          onChange={(e) => {
                            const copy = [...subjects];
                            copy[idx].is_strong = e.target.checked;
                            setSubjects(copy);
                          }}
                          className="rounded text-violet-600"
                        />
                        <Award className={`w-3.5 h-3.5 ${s.is_strong ? "text-amber-500" : "text-slate-500"}`} />
                        <span>Strong</span>
                      </label>

                      {(subjects.length > 1 || s.subject.trim() !== "" || s.percentage !== null) && (
                        <button
                          type="button"
                          onClick={() => handleRemoveSubject(idx)}
                          className="text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 rounded-lg text-sm ml-1 transition-colors p-1.5"
                          title="Remove subject"
                          aria-label={`Remove ${s.subject.trim() || `subject ${idx + 1}`}`}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <FieldError id="subjects-error" show={missing.subjects || subjects.some((row) => missing.scoreFor(row))}>
                {missing.subjects ? "Add at least one subject with its score." : "Enter a score for each subject you've listed."}
              </FieldError>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                Brief Academic Summary / Context
              </label>
              <textarea
                rows={2}
                value={academicSummary}
                onChange={(e) => setAcademicSummary(e.target.value)}
                placeholder="e.g. Final-year B.Com student, college rank holder, volunteer at an NGO..."
                className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>
        )}

        {/* ──────── STEP 2: SKILLS ──────── */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Skills & Proficiency<Req />
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 flex flex-wrap items-center gap-1.5">
                <span>Tap on skills to cycle proficiency:</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">Beginner</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-violet-600 dark:text-violet-400 font-bold">Intermediate</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">Advanced</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                <span>Deselect.</span>
              </p>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] text-xs">
              <span className="font-bold text-slate-500">Legend:</span>
              <span className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 font-semibold">Beginner</span>
              <span className="px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/30 text-violet-700 dark:text-violet-300 font-semibold">Intermediate</span>
              <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-semibold">Advanced</span>
            </div>

            {/* Domain Category Filter Tabs */}
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="search"
                value={skillSearch}
                onChange={(e) => setSkillSearch(e.target.value)}
                placeholder={`Search ${catalogSkills.length}+ skills, e.g. Excel, Nursing, Video Editing`}
                aria-label="Search skills"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500"
              />
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addCustomSkill();
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={customSkill}
                  onChange={(e) => setCustomSkill(e.target.value)}
                  maxLength={80}
                  placeholder="Not listed? Type your own skill"
                  aria-label="Add a skill that isn't listed"
                  className="flex-1 min-w-0 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500"
                />
                <button
                  type="submit"
                  disabled={!customSkill.trim()}
                  className="px-4 py-3 rounded-xl text-sm font-bold bg-violet-600 hover:bg-violet-700 text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  Add
                </button>
              </form>
            </div>

            {!skillQuery && (
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill categories">
                {[
                  ...(suggestedSkills.length > 0
                    ? [{ key: "Suggested", label: `Suggested for ${track?.label}`, count: suggestedSkills.length }]
                    : []),
                  { key: "All", label: "All", count: catalogSkills.length + customSkills.length },
                  { key: "Selected", label: "My skills", count: Object.keys(selectedSkills).length },
                  ...skillCategoryKeys.map((key) => ({ key, label: SKILL_CATEGORY_LABELS[key], count: skillGroups[key].length })),
                ].map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={activeSkillTab === cat.key}
                    onClick={() => setSkillCategoryFilter(cat.key)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer border ${
                      activeSkillTab === cat.key
                        ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-transparent shadow-md shadow-violet-500/20"
                        : "bg-white dark:bg-white/[0.03] border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-300 hover:border-violet-300 dark:hover:border-white/[0.15]"
                    }`}
                  >
                    {cat.label}
                    <span className="ml-1.5 text-xs opacity-70">({cat.count})</span>
                  </button>
                ))}
              </div>
            )}

            <FieldError id="skills-error" show={missing.skills}>
              {Object.keys(selectedSkills).length > MAX_SKILLS
                ? `Pick your strongest ${MAX_SKILLS} skills at most (you have ${Object.keys(selectedSkills).length}).`
                : `Select at least 3 skills (you have ${Object.keys(selectedSkills).length}).`}
            </FieldError>

            {skillsList.length === 0 && (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                {skillQuery
                  ? <>No skill matches &ldquo;{skillSearch.trim()}&rdquo;. Add it with the box above.</>
                  : "You haven't picked any skills yet."}
              </p>
            )}

            {/* Interactive Skill Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {skillsList.map((skill) => {
                const level = selectedSkills[skill];
                const colors = level ? SKILL_COLORS[level] : null;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkillProficiency(skill)}
                    title={skill}
                    className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between h-20 cursor-pointer ${
                      colors
                        ? `${colors.bg} ${colors.border} ${colors.text} shadow-sm`
                        : "bg-slate-50/70 dark:bg-white/[0.02] border-slate-200 dark:border-white/[0.06] text-slate-600 dark:text-slate-400 hover:border-violet-300 dark:hover:border-white/[0.15] hover:bg-slate-100 dark:hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="flex items-center gap-1.5 min-w-0">
                      <span className="font-bold text-xs sm:text-sm line-clamp-1">{skill}</span>
                      {customSkills.includes(skill) && (
                        <span className="flex-shrink-0 px-1.5 py-0.5 rounded-md bg-amber-100 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 text-[0.65rem] font-bold uppercase tracking-wide">
                          Your skill
                        </span>
                      )}
                    </span>
                    <span className="text-xs font-black uppercase tracking-wider flex items-center gap-1">
                      {level ? (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          <span>{level}</span>
                        </>
                      ) : (
                        <span>+ Add</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ──────── STEP 3: INTERESTS ──────── */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Interests & Passions<Req />
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Pick at least 2 fields, topics or industries that genuinely excite you.
              </p>
              <FieldError id="interests-error" show={missing.interests}>
                Pick at least 2 interests (you have {selectedInterests.length}).
              </FieldError>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {interestsList.map((interest) => {
                const selected = selectedInterests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`p-3.5 rounded-2xl border text-sm font-semibold transition-all duration-200 flex items-center justify-between cursor-pointer ${
                      selected
                        ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white border-transparent shadow-md shadow-violet-500/20"
                        : "bg-slate-50/70 dark:bg-white/[0.02] border-slate-200 dark:border-white/[0.06] text-slate-700 dark:text-slate-300 hover:border-violet-300 dark:hover:border-white/[0.15] hover:bg-slate-100 dark:hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="text-left">
                      {interest}
                      {suggestedInterests.includes(interest) && (
                        <span className={`block text-xs font-bold mt-0.5 ${selected ? "text-violet-100" : "text-violet-600 dark:text-violet-400"}`}>
                          Suggested for you
                        </span>
                      )}
                    </span>
                    <span>{selected ? <Check className="w-4 h-4" /> : <Plus className="w-3.5 h-3.5 text-slate-500" />}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ──────── STEP 4: WORK PREFERENCES ──────── */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Work Style & Environment Preferences
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Understanding how you prefer to work ensures recommendations fit your personality.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                All three questions are required <span className="text-rose-500 font-bold">*</span>
              </p>
              {/* Question 1 */}
              <div className={`p-5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border ${sectionBorder(missing.people_or_tech)}`}>
                <p className="font-bold text-sm text-slate-900 dark:text-white mb-3">
                  1. Do you prefer working with people, or with tools, data and technology?<Req />
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "technology", label: "Tools, Data & Tech" },
                    { id: "balanced", label: "Balanced Blend" },
                    { id: "people", label: "People & Communication" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPreferences({ ...preferences, people_or_tech: opt.id })}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all duration-200 cursor-pointer ${
                        preferences.people_or_tech === opt.id
                          ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white border-transparent shadow-sm"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-white/[0.06] text-slate-700 dark:text-slate-300 hover:border-violet-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2 */}
              <div className={`p-5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border ${sectionBorder(missing.creative_or_analytical)}`}>
                <p className="font-bold text-sm text-slate-900 dark:text-white mb-3">
                  2. Do you prefer creative or analytical work?<Req />
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "creative", label: "Creative & Visual" },
                    { id: "hybrid", label: "Both Equally" },
                    { id: "analytical", label: "Analytical & Logic" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPreferences({ ...preferences, creative_or_analytical: opt.id })}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all duration-200 cursor-pointer ${
                        preferences.creative_or_analytical === opt.id
                          ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white border-transparent shadow-sm"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-white/[0.06] text-slate-700 dark:text-slate-300 hover:border-violet-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 3 */}
              <div className={`p-5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border ${sectionBorder(missing.team_or_independent)}`}>
                <p className="font-bold text-sm text-slate-900 dark:text-white mb-3">
                  3. Do you prefer teamwork or working independently?<Req />
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "team", label: "Team-Centric" },
                    { id: "flexible", label: "Flexible Mix" },
                    { id: "independent", label: "Independent Focus" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPreferences({ ...preferences, team_or_independent: opt.id })}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all duration-200 cursor-pointer ${
                        preferences.team_or_independent === opt.id
                          ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white border-transparent shadow-sm"
                          : "bg-white dark:bg-slate-900 border-slate-200 dark:border-white/[0.06] text-slate-700 dark:text-slate-300 hover:border-violet-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ──────── STEP 5: GOALS ──────── */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Career Goals & Aspirations
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Where do you see yourself in the near and distant future?
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                Only the career area is required <span className="text-rose-500 font-bold">*</span>. The rest helps personalise your roadmap.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="goal-desired-field" className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                  Desired Career Area / Role<Req />
                </label>
                <input
                  id="goal-desired-field"
                  type="text"
                  value={goals.desired_field}
                  onChange={(e) => setGoals({ ...goals, desired_field: e.target.value })}
                  placeholder="e.g. Accountant, Doctor, Designer, Lawyer"
                  aria-required="true"
                  aria-invalid={missing.desired_field || undefined}
                  aria-describedby={missing.desired_field ? "desired-field-error" : undefined}
                  className={fieldClass(missing.desired_field)}
                />
                <FieldError id="desired-field-error" show={missing.desired_field}>
                  Tell us the career area or role you&apos;re aiming for.
                </FieldError>
                {track && (
                  <SuggestionChips
                    label="Popular after your programme:"
                    items={track.roles}
                    onPick={(role) => setGoals({ ...goals, desired_field: role })}
                    isChosen={(role) => goals.desired_field.trim().toLowerCase() === role.toLowerCase()}
                  />
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                  Higher Studies / Upskilling Plans
                </label>
                <input
                  type="text"
                  value={goals.higher_study_plans}
                  onChange={(e) => setGoals({ ...goals, higher_study_plans: e.target.value })}
                  placeholder="e.g. MBA, M.Sc, CA, UPSC, or start working directly"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                Short-Term Goals (Next 6–12 months)
              </label>
              <textarea
                rows={2}
                value={goals.short_term}
                onChange={(e) => setGoals({ ...goals, short_term: e.target.value })}
                placeholder="e.g. Finish my degree with distinction, do an internship, learn a new skill..."
                className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                Long-Term Goals (3–5 years)
              </label>
              <textarea
                rows={2}
                value={goals.long_term}
                onChange={(e) => setGoals({ ...goals, long_term: e.target.value })}
                placeholder="e.g. Work as a clinical psychologist, run my own design studio, lead a finance team..."
                className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500"
              />
            </div>

          </div>
        )}

        {/* ──────── STEP 6: REVIEW ──────── */}
        {currentStep === 6 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">Review your answers</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Check everything looks right. You can jump back to any stage to change it.
                </p>
              </div>
              <div className="flex items-center gap-4 px-5 py-4 rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-600/25 self-start sm:self-auto">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-violet-100 block">Academic average</span>
                  <span className="font-heading text-3xl font-bold">{academicAverage}%</span>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/20">
                  {academicAverage >= 85 ? "Excellent" : academicAverage >= 70 ? "Good" : academicAverage >= 55 ? "Fair" : "Needs work"}
                </span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  step: 1,
                  title: "Academics",
                  main: `${scoredSubjects.length} subject${scoredSubjects.length === 1 ? "" : "s"} · ${academicAverage}% average`,
                  sub: [educationLabel(educationLevel), stream].filter(Boolean).join(" · "),
                },
                {
                  step: 2,
                  title: "Skills",
                  main: `${Object.keys(selectedSkills).length} skills`,
                  sub: `${Object.values(selectedSkills).filter((l) => l === "intermediate" || l === "advanced").length} at intermediate or advanced level`,
                },
                {
                  step: 3,
                  title: "Interests",
                  main: `${selectedInterests.length} interests`,
                  sub: selectedInterests.slice(0, 3).join(", "),
                },
                {
                  step: 4,
                  title: "Work style",
                  main: [preferences.people_or_tech, preferences.creative_or_analytical].filter(Boolean).join(" · "),
                  sub: preferences.team_or_independent ? `Prefers ${preferences.team_or_independent} work` : "",
                },
                {
                  step: 5,
                  title: "Goals",
                  main: goals.desired_field || "Goals set",
                  sub: goals.long_term,
                },
              ].map((card) => (
                <div key={card.step} className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                      Stage {card.step}: {card.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => goToStep(card.step)}
                      className="text-xs font-semibold text-violet-700 dark:text-violet-300 hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white capitalize">{card.main}</p>
                  {card.sub && <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{card.sub}</p>}
                </div>
              ))}
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">Subject scores</h3>
              <ul className="flex flex-wrap gap-2">
                {scoredSubjects.map((s) => (
                  <li
                    key={s.subject}
                    className="px-3 py-1.5 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-sm flex items-center gap-2"
                  >
                    <span className="text-slate-700 dark:text-slate-200">{s.subject}</span>
                    <span className="font-bold text-violet-700 dark:text-violet-300">{s.percentage}%</span>
                    {s.is_strong && <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold">Strong</span>}
                    {s.is_favorite && <span className="text-xs text-rose-600 dark:text-rose-400 font-semibold">Favourite</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-8 border-t border-slate-200/80 dark:border-white/[0.06] mt-8">
          {currentStep > 1 ? (
            <button
              type="button"
              disabled={analyzing}
              onClick={() => goToStep(currentStep - 1)}
              className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/[0.1] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : <div />}

          {currentStep < 6 ? (
            <button
              type="button"
              onClick={() => goToStep(currentStep + 1)}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-bold text-sm shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>{currentStep === 5 ? "Review answers" : "Continue"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={analyzing}
              onClick={handleSubmitAssessment}
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-600 text-white font-bold text-sm shadow-lg disabled:opacity-50 transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
            >
              <span>Analyze & Generate Career Matches</span>
              <Sparkles className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* AI Analyzing Overlay Modal */}
      {analyzing && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 dark:bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0f1118] border border-slate-200 dark:border-white/10 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl animate-scale-in">
            <div className="w-20 h-20 mx-auto mb-6 relative flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-4 border-violet-500/20 border-t-violet-600 animate-spin" />
              <div className="absolute inset-2 rounded-full border-4 border-cyan-500/10 border-b-cyan-500 animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white font-black text-sm shadow-md">
                AI
              </div>
            </div>

            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2" role="status">
              Analyzing your profile
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Scoring your skills, interests, academics, work style and goals against each career path. This usually
              takes a few seconds.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
