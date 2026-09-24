"use client";

import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { api } from "@/services/api";
import { useApiData } from "@/hooks/useApiData";
import {
  BookOpen,
  BarChart3,
  Map,
  Compass,
  CheckCircle2,
  Search,
  User,
  Target,
  Rocket,
  ArrowRight,
  Sparkles,
  Check,
  ChevronDown,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Diagnostic Career Assessment",
    description: "Structured multi-step evaluation analyzing your academic background, technical skills, domain interests, and work preferences.",
    gradient: "from-blue-600 to-violet-600",
    size: "md:col-span-2",
  },
  {
    icon: BarChart3,
    title: "Competency Gap Analysis",
    description: "Compare your current skill levels against industry market requirements and isolate exact gaps to bridge.",
    gradient: "from-violet-600 to-cyan-500",
    size: "",
  },
  {
    icon: Map,
    title: "Personalized Action Roadmap",
    description: "Get a structured milestone-by-milestone curriculum tailored to your target profession with verified resources.",
    gradient: "from-cyan-500 to-emerald-500",
    size: "",
  },
  {
    icon: Compass,
    title: "Personalized Career Navigator",
    description: "Access tailored guidance that understands your student profile, grades, and roadmap to provide tactical career steps.",
    gradient: "from-violet-500 to-blue-500",
    size: "md:col-span-2",
  },
  {
    icon: CheckCircle2,
    title: "Milestone & Growth Tracker",
    description: "Track your learning journey, mark milestones as complete, and visualize your real-time industry readiness index.",
    gradient: "from-emerald-500 to-teal-500",
    size: "",
  },
  {
    icon: Search,
    title: "Transparent Scoring Breakdown",
    description: "Understand transparently why each career was matched with detailed multi-dimensional score breakdowns.",
    gradient: "from-amber-500 to-orange-500",
    size: "",
  },
];

const howItWorks = [
  { step: "01", title: "Create Profile", description: "Share your education, competencies, and domain interests", icon: User },
  { step: "02", title: "Diagnostic Assessment", description: "Complete a structured evaluation of coursework and preferences", icon: BookOpen },
  { step: "03", title: "Review Role Matches", description: "Explore ranked career opportunities with transparent score rationale", icon: Target },
  { step: "04", title: "Execute Your Roadmap", description: "Work through step-by-step milestones to build verified readiness", icon: Rocket },
];

const stats = [
  { value: "", label: "Career Paths Profiled" },
  { value: "5", label: "Scoring Factors, Fully Explained" },
  { value: "Free", label: "Learning Roadmaps & Resources" },
  { value: "< 10 min", label: "Assessment Completion" },
];

const interactiveRoles = [
  {
    id: "ca",
    name: "Chartered Accountant",
    category: "Finance & Commerce",
    baseScore: 84,
    skills: ["Accounting & Bookkeeping", "Taxation (GST & Income Tax)", "Auditing", "Excel & Spreadsheets"],
    growthSkills: ["Financial Analysis", "Tally & Accounting Software"],
  },
  {
    id: "nurse",
    name: "Registered Nurse",
    category: "Healthcare & Life Sciences",
    baseScore: 88,
    skills: ["Patient Care", "Pharmacology", "First Aid & Emergency Care", "Communication"],
    growthSkills: ["Clinical Research", "Public Health"],
  },
  {
    id: "design",
    name: "Graphic Designer",
    category: "Design & Creative Arts",
    baseScore: 82,
    skills: ["Graphic Design", "Adobe Photoshop & Illustrator", "Illustration & Drawing", "Creativity & Innovation"],
    growthSkills: ["Brand Management", "Animation & Motion Graphics"],
  },
  {
    id: "swe",
    name: "Software Developer",
    category: "Technology & IT",
    baseScore: 86,
    skills: ["Programming", "Data Structures & Algorithms", "SQL", "Git"],
    growthSkills: ["Cloud Computing", "Software Testing & QA"],
  },
];

const faqs = [
  {
    q: "How does CareerSync determine my career compatibility score?",
    a: "CareerSync uses a multi-factor competency framework that objectively evaluates five dimensions: Core Skills (40%), Domain Interests (25%), Academic Records (15%), Work Style Preferences (10%), and Career Goals (10%). Every calculation is transparently broken down so you can see exactly why a role was recommended.",
  },
  {
    q: "Is CareerSync only for engineering or computer science students?",
    a: "No. CareerSync is for UG and PG students in every stream: commerce, science, arts, healthcare, law, design, engineering and more. The assessment covers skills from all these fields, and careers range from chartered accountant and nurse to civil services, architecture, journalism and software development.",
  },
  {
    q: "Are the learning roadmaps and resources free?",
    a: "CareerSync itself is free. Roadmaps link to well-known learning resources: most are free or open-access, and a few (such as certifications) are paid. Each resource is labelled so you can choose.",
  },
  {
    q: "What makes CareerSync different from standard career personality quizzes?",
    a: "Most generic career tests give subjective personality descriptions without tangible steps. CareerSync scores you against the concrete skills each role needs and generates month-by-month curricula with hands-on projects and verified progress checklists.",
  },
];

const noopSubscribe = () => () => {};

export default function HomePage() {
  const { demoLogin } = useAuth();
  const router = useRouter();
  // false during server render / hydration, true afterwards
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [demoLoading, setDemoLoading] = useState(false);

  // Interactive Live Simulator State
  const [activeRoleIdx, setActiveRoleIdx] = useState(0);
  const [bonusSkillAdded, setBonusSkillAdded] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { data: careerList } = useApiData(api.career.list, "");
  const fieldCount = new Set((careerList ?? []).map((c) => c.field).filter(Boolean)).size;
  const liveStats = stats.map((stat) =>
    stat.label === "Career Paths Profiled"
      ? {
          value: careerList ? String(careerList.length) : "…",
          label: fieldCount > 1 ? `Career Paths in ${fieldCount} Fields` : stat.label,
        }
      : stat
  );

  const handleDemo = async () => {
    setDemoLoading(true);
    try {
      await demoLogin();
      router.push("/dashboard");
    } catch {
      router.push("/login");
    } finally {
      setDemoLoading(false);
    }
  };

  const currentRole = interactiveRoles[activeRoleIdx];
  const simulatedScore = bonusSkillAdded ? Math.min(100, currentRole.baseScore + 7) : currentRole.baseScore;

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* ─── Hero Section ─── */}
<<<<<<< Updated upstream
      <section className="relative min-h-[max(90vh,56.25vw)] flex items-center justify-center pt-24 pb-20 overflow-hidden">

        {/* ── Background Video ──
            On wide screens the hero is at least 16:9 (56.25vw tall) so the whole frame fits. The source has a
            generator watermark near its bottom-right corner: a 1.14x zoom from the top-left pushes that corner
            outside the section, which clips it (overflow-hidden), while the title, logo and tagline stay in view. */}
        <video
          src="/CarrerSync.mp4"
=======
      <section className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-20 overflow-hidden">

        {/* ── Background Video ── */}
        <video
          src="/CareerSync-demo.mp4"
>>>>>>> Stashed changes
          autoPlay
          muted
          loop
          playsInline
<<<<<<< Updated upstream
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-[35%_top] -z-20 pointer-events-none scale-[1.14] origin-top-left saturate-[1.15] contrast-[1.05] dark:saturate-100 dark:contrast-100"
        />

        {/* ── Dark-mode overlay ── */}
        {/* Strong behind the headline (left), light on the right so the video stays clearly visible */}
        <div className="absolute inset-0 -z-10 pointer-events-none hidden dark:block bg-gradient-to-r from-[#02030a]/85 via-[#060818]/55 to-[#0a0520]/15" />

        {/* ── Light-mode overlay ── */}
        <div className="absolute inset-0 -z-10 pointer-events-none dark:hidden bg-gradient-to-r from-white/90 via-white/45 to-transparent" />
=======
          className="absolute inset-0 w-full h-full object-cover -z-20 pointer-events-none"
        />

        {/* ── Dark-mode overlay: deep navy + subtle gradient ── */}
        <div className="absolute inset-0 -z-10 pointer-events-none hidden dark:block bg-gradient-to-br from-[#02030a]/75 via-[#060818]/70 to-[#0a0520]/75" />

        {/* ── Light-mode overlay: frosted white + soft blue tint ── */}
        <div className="absolute inset-0 -z-10 pointer-events-none dark:hidden bg-gradient-to-br from-white/78 via-slate-50/72 to-blue-50/70 backdrop-blur-[1px]" />
>>>>>>> Stashed changes

        {/* ── Ambient Glow Orbs (sit above video, below content) ── */}
        <div className="absolute inset-0 pointer-events-none -z-[5] overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 dark:bg-blue-600/25 rounded-full blur-[120px] animate-blob" />
          <div className="absolute bottom-1/4 right-1/6 w-[450px] h-[450px] bg-violet-600/10 dark:bg-violet-600/25 rounded-full blur-[100px] animate-blob" style={{ animationDelay: "4s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-blue-500/[0.06] dark:border-blue-500/[0.12] rounded-full animate-spin-slow" />
        </div>

        {/* ── Hero Content ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
          <div className={`max-w-3xl ${mounted ? "animate-fade-in-up" : "opacity-0"}`}>
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-500/10 border border-blue-300/80 dark:border-blue-500/20 text-xs font-semibold mb-8 text-blue-700 dark:text-blue-300 shadow-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Next-Generation Career Navigation Platform</span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white leading-[1.02] mb-8 tracking-tight drop-shadow-sm">
              Find the Career
              <br />
              <span className="gradient-text-hero">
                That Fits You.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-2xl mb-10 leading-relaxed drop-shadow-sm">
<<<<<<< Updated upstream
              CareerSync looks at your academic record, skills, interests and goals, whatever your stream, and recommends careers across technology, commerce, healthcare, engineering, law, design, media and more, with a step-by-step roadmap for each.
=======
              CareerSync analyzes your academic records, technical proficiencies, and personal goals to generate transparent career recommendations and a step-by-step roadmap to mastery.
>>>>>>> Stashed changes
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="group relative px-8 py-4 text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 hover:opacity-95 rounded-2xl shadow-xl shadow-blue-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2"
              >
                <span>Start Free Assessment</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/careers"
                className="px-8 py-4 text-sm font-bold text-slate-700 dark:text-slate-300 bg-white/80 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.12] rounded-2xl hover:bg-white dark:hover:bg-white/[0.12] hover:text-slate-900 dark:hover:text-white transition-all duration-300 shadow-sm backdrop-blur-sm"
              >
                Explore Careers
              </Link>
              <button
                onClick={handleDemo}
                disabled={demoLoading}
                className="px-6 py-4 text-sm font-bold text-blue-700 dark:text-cyan-400 bg-blue-50/90 dark:bg-cyan-500/10 border border-blue-200 dark:border-cyan-500/20 rounded-2xl hover:bg-blue-100 dark:hover:bg-cyan-500/20 transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-sm backdrop-blur-sm"
              >
                <Sparkles className="w-4 h-4" />
                <span>{demoLoading ? "Loading Profile..." : "Try Demo Profile"}</span>
              </button>
            </div>
          </div>
        </div>
      </section>


      {/* ─── Stats Section ─── */}
      <section className="relative py-14 border-y border-slate-200/80 dark:border-white/[0.08] bg-slate-100/50 dark:bg-[#07080d]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {liveStats.map((stat) => (
              <div key={stat.label} className="text-center group">
                <div className="text-3xl sm:text-4xl font-black gradient-text mb-1 group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Interactive Live Career Simulator (Dynamic Feature) ─── */}
      <section className="py-20 sm:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-3 block">
              Interactive Preview
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">
              Test Drive Career Compatibility
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Pick a career from any field to see how the skills you build change your match score.
            </p>
          </div>

          <div className="max-w-4xl mx-auto glass-card rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200 dark:border-white/[0.08]">
            {/* Career Selector Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8 pb-6 border-b border-slate-200 dark:border-white/[0.06]">
              {interactiveRoles.map((role, idx) => (
                <button
                  key={role.id}
                  onClick={() => {
                    setActiveRoleIdx(idx);
                    setBonusSkillAdded(false);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeRoleIdx === idx
                      ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-500/25"
                      : "bg-slate-100 dark:bg-white/[0.04] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/[0.08]"
                  }`}
                >
                  {role.name}
                </button>
              ))}
            </div>

            {/* Live Role Card Content */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/20">
                    {currentRole.category}
                  </span>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-2">
                    {currentRole.name}
                  </h3>
                </div>

                {/* Validated Skills */}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Core Role Competencies
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {currentRole.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-semibold flex items-center gap-1.5"
                      >
                        <Check className="w-3 h-3" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Target Skills with Interactive Add Action */}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                    Priority Growth Skills
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {currentRole.growthSkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-700 dark:text-amber-400 text-xs font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                    <button
                      type="button"
                      onClick={() => setBonusSkillAdded(!bonusSkillAdded)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                        bonusSkillAdded
                          ? "bg-emerald-600 text-white shadow-md shadow-emerald-500/30"
                          : "bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 text-blue-600 dark:text-blue-300 hover:bg-blue-100"
                      }`}
                    >
                      <Zap className="w-3 h-3" />
                      <span>{bonusSkillAdded ? "Skill Mastered (+7%)" : "Simulate Learning Skill"}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Radial Meter */}
              <div className="md:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.04]">
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="currentColor"
                      strokeWidth="8"
                      className="text-slate-200 dark:text-white/[0.08]"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      fill="transparent"
                      stroke="url(#sim-gradient)"
                      strokeWidth="8"
                      strokeDasharray={2 * Math.PI * 40}
                      strokeDashoffset={2 * Math.PI * 40 * (1 - simulatedScore / 100)}
                      strokeLinecap="round"
                      className="transition-all duration-700 ease-out"
                    />
                    <defs>
                      <linearGradient id="sim-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="50%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-3xl font-black text-slate-900 dark:text-white transition-all">
                      {simulatedScore}%
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Match Fit
                    </span>
                  </div>
                </div>

                <div className="mt-4 text-center">
                  <Link
                    href="/assessment"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <span>Take official test for your full score</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="py-24 sm:py-32 relative bg-slate-100/40 dark:bg-white/[0.01] border-y border-slate-200/80 dark:border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-3 block">
              Methodology
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
              How CareerSync Works
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              From evaluation to verified industry milestone execution in four transparent steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {howItWorks.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative p-6 rounded-3xl bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group text-center"
                >
                  <div className="relative inline-flex mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-xs font-black shadow-md shadow-blue-500/30">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Features Bento Grid ─── */}
      <section className="py-24 sm:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400 mb-3 block">
              Core Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">
              Everything Needed to Accelerate Your Career
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Engineered with transparent multi-factor competency modeling.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className={`p-7 rounded-3xl bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-blue-500/40 transition-all duration-300 group ${feature.size}`}
                >
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-5 shadow-md group-hover:scale-105 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Interactive FAQ Accordion (Dynamic Feature) ─── */}
      <section className="py-20 sm:py-28 relative bg-slate-100/40 dark:bg-white/[0.01] border-y border-slate-200/80 dark:border-white/[0.08]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-3 block">
              Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">
              Got Questions? We Have Answers.
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Learn how CareerSync works and how our competency framework accelerates your trajectory.
            </p>
          </div>

          <div className="space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] overflow-hidden shadow-sm transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 dark:text-white cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 flex-shrink-0 ${isOpen ? "rotate-180 text-blue-600 dark:text-blue-400" : ""}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-white/[0.04] animate-fade-in">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Call to Action ─── */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="relative p-12 sm:p-16 rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-600 text-white">
            <h2 className="text-3xl sm:text-4xl font-black mb-4 tracking-tight">
              Ready to Discover Your Future?
            </h2>
            <p className="text-sm sm:text-base text-blue-100 mb-8 max-w-xl mx-auto leading-relaxed">
              Take the free multi-step assessment or explore the database to find the career that genuinely aligns with your strengths.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/register"
                className="px-8 py-3.5 text-sm font-bold text-blue-700 bg-white rounded-xl hover:bg-slate-100 shadow-lg hover:scale-105 active:scale-95 transition-all duration-200"
              >
                Get Started Free
              </Link>
              <button
                onClick={handleDemo}
                disabled={demoLoading}
                className="px-8 py-3.5 text-sm font-bold text-white border border-white/40 hover:bg-white/10 rounded-xl transition-all duration-200 cursor-pointer"
              >
                {demoLoading ? "Loading..." : "Launch Demo Student"}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
