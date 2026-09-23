"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/services/api";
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
} from "lucide-react";

const ALL_SKILLS_FALLBACK = [
  "Python", "JavaScript", "SQL", "Communication", "Problem Solving", "Git",
  "Data Structures", "Algorithms", "Mathematics", "Statistics", "Machine Learning",
  "UI/UX Design", "Figma", "Web Development", "Database Design", "Cloud Computing",
  "Linux", "Cybersecurity", "Critical Thinking", "Team Leadership", "Public Speaking"
];

const ALL_INTERESTS_FALLBACK = [
  "Technology", "Artificial Intelligence", "Data & Analytics", "Design & UX",
  "Software Engineering", "Cybersecurity", "Cloud & Infrastructure", "Product Management",
  "Business & Finance", "Research & Innovation", "Problem Solving", "Creative Arts",
  "Education & Teaching", "Healthcare & Science", "Startups & Entrepreneurship"
];

export default function AssessmentPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState("");
  const [error, setError] = useState<string | null>(null);

  // Available skills & interests from backend
  const [availableSkills, setAvailableSkills] = useState<SkillOption[]>([]);
  const [availableInterests, setAvailableInterests] = useState<InterestOption[]>([]);

  // Step 1: Academic Profile
  const [educationLevel, setEducationLevel] = useState("Undergraduate");
  const [stream, setStream] = useState("Computer Applications / BCA / B.Tech");
  const [location, setLocation] = useState("India");
  const [academicSummary, setAcademicSummary] = useState("Undergraduate student with strong interest in technology and development.");
  const [subjects, setSubjects] = useState([
    { subject: "Mathematics", percentage: 80, is_favorite: false, is_strong: true },
    { subject: "Computer Science", percentage: 88, is_favorite: true, is_strong: true },
    { subject: "Programming", percentage: 85, is_favorite: true, is_strong: true },
    { subject: "English / Communication", percentage: 75, is_favorite: false, is_strong: false },
  ]);

  // Step 2: Skills
  const [selectedSkills, setSelectedSkills] = useState<{ [skill: string]: string }>({
    "Python": "intermediate",
    "JavaScript": "intermediate",
    "SQL": "beginner",
    "Problem Solving": "intermediate",
    "Communication": "intermediate",
  });

  // Step 3: Interests
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    "Technology", "Artificial Intelligence", "Problem Solving"
  ]);

  // Step 4: Preferences
  const [preferences, setPreferences] = useState({
    work_style: "flexible",
    people_or_tech: "technology",
    creative_or_analytical: "analytical",
    complex_problems: "yes",
    team_or_independent: "team",
    environment_style: "structured_flexible",
  });

  // Step 5: Goals
  const [goals, setGoals] = useState({
    desired_field: "Software Engineering & AI",
    higher_study_plans: "MCA or M.Tech in AI/Data Science",
    preferred_industry: "Technology",
    remote_preference: "hybrid",
    short_term: "Master full-stack web and backend fundamentals, build 2 major projects",
    long_term: "Work as a high-impact Software Engineer or AI Solutions Architect",
  });

  useEffect(() => {
    api.profile.getAvailableSkills()
      .then(setAvailableSkills)
      .catch(() => {});

    api.profile.getAvailableInterests()
      .then(setAvailableInterests)
      .catch(() => {});
  }, []);

  const steps = [
    { num: 1, title: "Academics", label: "Academic Profile", icon: GraduationCap },
    { num: 2, title: "Skills", label: "Skills & Levels", icon: Code },
    { num: 3, title: "Interests", label: "Interests & Passions", icon: Heart },
    { num: 4, title: "Preferences", label: "Work Style", icon: Target },
    { num: 5, title: "Goals", label: "Future Vision", icon: Compass },
  ];

  const handleAddSubject = () => {
    setSubjects([...subjects, { subject: "", percentage: 75, is_favorite: false, is_strong: false }]);
  };

  const handleRemoveSubject = (idx: number) => {
    setSubjects(subjects.filter((_, i) => i !== idx));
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
    setAnalyzing(true);
    setError(null);

    const steps = [
      "Normalizing academic performance & grade distribution...",
      "Evaluating technical proficiencies against market taxonomies...",
      "Computing multi-factor career compatibility scores...",
      "Synthesizing competency alignment & strategic role fit...",
      "Formulating personalized learning roadmap...",
    ];

    let stepIdx = 0;
    setAnalysisStep(steps[0]);
    const interval = setInterval(() => {
      stepIdx++;
      if (stepIdx < steps.length) {
        setAnalysisStep(steps[stepIdx]);
      }
    }, 600);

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
          .filter((s) => s.subject.trim() !== "")
          .map((s) => ({
            id: "",
            subject: s.subject,
            percentage: Number(s.percentage) || 75,
            is_strong: s.is_strong,
            is_favorite: s.is_favorite,
          })),
        skills: formattedSkills,
        interests: formattedInterests,
        preferences: {
          ...preferences,
        },
        goals: {
          short_term: goals.short_term,
          long_term: goals.long_term,
          preferred_industry: goals.preferred_industry,
          higher_study_plans: goals.higher_study_plans,
        },
      });

      clearInterval(interval);
      router.push("/results");
    } catch (err: unknown) {
      clearInterval(interval);
      setAnalyzing(false);
      setError(err instanceof Error ? err.message : "Failed to analyze assessment. Please try again.");
    }
  };

  const skillsList = availableSkills.length > 0
    ? availableSkills.map((s) => s.name)
    : ALL_SKILLS_FALLBACK;

  const interestsList = availableInterests.length > 0
    ? availableInterests.map((i) => i.name)
    : ALL_INTERESTS_FALLBACK;

  const SKILL_COLORS: { [key: string]: { bg: string; border: string; text: string } } = {
    beginner: { bg: "bg-blue-50 dark:bg-blue-500/10", border: "border-blue-300 dark:border-blue-500/40 ring-1 ring-blue-500/20", text: "text-blue-700 dark:text-blue-300" },
    intermediate: { bg: "bg-violet-50 dark:bg-violet-500/10", border: "border-violet-300 dark:border-violet-500/40 ring-1 ring-violet-500/20", text: "text-violet-700 dark:text-violet-300" },
    advanced: { bg: "bg-emerald-50 dark:bg-emerald-500/10", border: "border-emerald-300 dark:border-emerald-500/40 ring-1 ring-emerald-500/20", text: "text-emerald-700 dark:text-emerald-300" },
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 max-w-5xl mx-auto transition-colors duration-300">
      {/* Page Header */}
      <div className="text-center mb-10 animate-fade-in-up">
        <span className="text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-violet-100 dark:bg-violet-500/15 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 inline-block">
          Step {currentStep} of 5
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
        <div className="grid grid-cols-5 gap-2 sm:gap-4 relative">
          {/* Connecting line */}
          <div className="hidden sm:block absolute top-6 left-[10%] right-[10%] h-[2px] bg-slate-200 dark:bg-white/[0.06]">
            <div
              className="h-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-500"
              style={{ width: `${Math.max(0, (currentStep - 1) / 4 * 100)}%` }}
            />
          </div>

          {steps.map((step) => {
            const isDone = currentStep > step.num;
            const isCurrent = currentStep === step.num;
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                onClick={() => !analyzing && setCurrentStep(step.num)}
                className="cursor-pointer flex flex-col items-center text-center group relative z-10"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    isDone
                      ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/25"
                      : isCurrent
                      ? "bg-gradient-to-tr from-violet-600 to-blue-600 text-white shadow-md shadow-violet-500/30 ring-4 ring-violet-400/20 dark:ring-violet-500/20"
                      : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-slate-400"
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
                      : "text-slate-400"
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
        <div className="mb-8 p-4 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-400 text-sm flex items-center justify-between animate-fade-in">
          <span>{error}</span>
          <button onClick={() => setError(null)} className="font-bold text-lg px-2 hover:opacity-80 transition-opacity">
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
                Provide your current educational qualifications and performance metrics.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                  Current Level of Education
                </label>
                <select
                  value={educationLevel}
                  onChange={(e) => setEducationLevel(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-violet-500"
                >
                  <option value="Secondary / 10th">Secondary / 10th</option>
                  <option value="Higher Secondary / 12th">Higher Secondary / 12th</option>
                  <option value="Undergraduate">Undergraduate (BCA/B.Tech/B.Sc/B.Com)</option>
                  <option value="Postgraduate">Postgraduate (MCA/M.Tech/MBA)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                  Stream / Major / Specialization
                </label>
                <input
                  type="text"
                  value={stream}
                  onChange={(e) => setStream(e.target.value)}
                  placeholder="e.g. BCA, Computer Science, Commerce"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-slate-900 dark:text-white placeholder-slate-400 text-sm focus:ring-2 focus:ring-violet-500"
                />
              </div>
            </div>

            {/* Subjects Table */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-3">
                <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400">
                  Key Subjects & Performance
                </label>
                <button
                  type="button"
                  onClick={handleAddSubject}
                  className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Subject</span>
                </button>
              </div>

              <div className="space-y-3">
                {subjects.map((s, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3.5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06]"
                  >
                    <input
                      type="text"
                      value={s.subject}
                      onChange={(e) => {
                        const copy = [...subjects];
                        copy[idx].subject = e.target.value;
                        setSubjects(copy);
                      }}
                      placeholder="Subject Name"
                      className="flex-1 px-3 py-2.5 rounded-lg bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400"
                    />

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">Score:</span>
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={s.percentage}
                        onChange={(e) => {
                          const copy = [...subjects];
                          copy[idx].percentage = Number(e.target.value);
                          setSubjects(copy);
                        }}
                        className="w-20 px-3 py-2.5 rounded-lg bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-sm text-center font-bold text-slate-900 dark:text-white"
                      />
                      <span className="text-xs text-slate-500">%</span>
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
                        <Heart className={`w-3.5 h-3.5 ${s.is_favorite ? "text-rose-500 fill-rose-500" : "text-slate-400"}`} />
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
                        <Award className={`w-3.5 h-3.5 ${s.is_strong ? "text-amber-500" : "text-slate-400"}`} />
                        <span>Strong</span>
                      </label>

                      {subjects.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveSubject(idx)}
                          className="text-slate-400 hover:text-rose-500 text-sm ml-1 transition-colors p-1"
                          title="Remove subject"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                Brief Academic Summary / Context
              </label>
              <textarea
                rows={2}
                value={academicSummary}
                onChange={(e) => setAcademicSummary(e.target.value)}
                placeholder="Share your academic background or achievements..."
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
                Skills & Proficiency
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 flex flex-wrap items-center gap-1.5">
                <span>Tap on skills to cycle proficiency:</span>
                <span className="text-blue-600 dark:text-blue-400 font-bold">Beginner</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-violet-600 dark:text-violet-400 font-bold">Intermediate</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">Advanced</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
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
                    className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between h-20 cursor-pointer ${
                      colors
                        ? `${colors.bg} ${colors.border} ${colors.text} shadow-sm`
                        : "bg-slate-50/70 dark:bg-white/[0.02] border-slate-200 dark:border-white/[0.06] text-slate-600 dark:text-slate-400 hover:border-violet-300 dark:hover:border-white/[0.15] hover:bg-slate-100 dark:hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="font-bold text-xs sm:text-sm line-clamp-1">{skill}</span>
                    <span className="text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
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
                Interests & Passions
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Select the domains, topics, and industries that genuinely excite you.
              </p>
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
                    <span>{interest}</span>
                    <span>{selected ? <Check className="w-4 h-4" /> : <Plus className="w-3.5 h-3.5 text-slate-400" />}</span>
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
              {/* Question 1 */}
              <div className="p-5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06]">
                <p className="font-bold text-sm text-slate-900 dark:text-white mb-3">
                  1. Do you prefer working with people or technology?
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "technology", label: "Technology & Code" },
                    { id: "balanced", label: "Balanced Blend" },
                    { id: "people", label: "People & Leadership" },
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
              <div className="p-5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06]">
                <p className="font-bold text-sm text-slate-900 dark:text-white mb-3">
                  2. Do you prefer creative or analytical work?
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
              <div className="p-5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06]">
                <p className="font-bold text-sm text-slate-900 dark:text-white mb-3">
                  3. Team collaboration vs. deep independent focus?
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
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                  Desired Career Area / Role
                </label>
                <input
                  type="text"
                  value={goals.desired_field}
                  onChange={(e) => setGoals({ ...goals, desired_field: e.target.value })}
                  placeholder="e.g. Software Developer, AI Engineer, Data Scientist"
                  className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.15em] text-slate-600 dark:text-slate-400 mb-2">
                  Higher Studies / Upskilling Plans
                </label>
                <input
                  type="text"
                  value={goals.higher_study_plans}
                  onChange={(e) => setGoals({ ...goals, higher_study_plans: e.target.value })}
                  placeholder="e.g. MCA, MS in CS, or Direct Placement"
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
                placeholder="e.g. Master React and Python backend, build 2 production projects..."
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
                placeholder="e.g. Become a Senior Engineer or Tech Lead in an innovative AI startup..."
                className="w-full px-4 py-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-violet-500"
              />
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-8 border-t border-slate-200/80 dark:border-white/[0.06] mt-8">
          {currentStep > 1 ? (
            <button
              type="button"
              disabled={analyzing}
              onClick={() => setCurrentStep(currentStep - 1)}
              className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/[0.1] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : <div />}

          {currentStep < 5 ? (
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep + 1)}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-bold text-sm shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Continue</span>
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

            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-2">
              Synthesizing Career Guidance
            </h3>
            <p className="text-xs text-violet-600 dark:text-violet-400 font-bold mb-6 animate-pulse">
              {analysisStep}
            </p>

            <div className="space-y-2.5 text-left text-xs p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <Check className="w-3.5 h-3.5" /> <span>Profile & Academics verified</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <Check className="w-3.5 h-3.5" /> <span>Multi-factor compatibility weighted</span>
              </div>
              <div className="flex items-center gap-2 text-violet-600 dark:text-violet-400">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" /> <span>Running strategic competency & roadmap generator</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
