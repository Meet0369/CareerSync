import Link from "next/link";
import { ClipboardList, Sliders, BarChart3, Map, Sparkles, ArrowRight, Compass } from "lucide-react";

export default function HowItWorksPage() {
  const steps = [
    {
      step: "01",
      title: "Comprehensive Student Assessment",
      desc: "Complete our structured 5-step assessment evaluating academic strengths, current technical & soft skills, domain interests, and work style preferences.",
      icon: ClipboardList,
      gradient: "from-violet-600 to-blue-600",
    },
    {
      step: "02",
      title: "Multi-Factor Compatibility Matching",
      desc: "Our engine maps your data against our career knowledge base using transparent weightings: Skills (40%), Interests (25%), Academics (15%), Work Style (10%), and Goals (10%).",
      icon: Sliders,
      gradient: "from-blue-600 to-cyan-500",
    },
    {
      step: "03",
      title: "Transparent Role Alignment Analysis",
      desc: "Our evaluation engine analyzes quantitative compatibility scores and crafts personalized explanations highlighting your strongest natural alignments and key focus areas.",
      icon: Compass,
      gradient: "from-cyan-500 to-emerald-500",
    },
    {
      step: "04",
      title: "Visual Skill Gap Analysis",
      desc: "Compare your current proficiency levels directly against verified industry role benchmarks, identifying critical skills requiring immediate focus.",
      icon: BarChart3,
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      step: "05",
      title: "Personalized Action Roadmap",
      desc: "Receive a month-by-month learning curriculum with practical project milestones and curated resources, allowing you to check off completed steps.",
      icon: Map,
      gradient: "from-amber-500 to-orange-500",
    },
    {
      step: "06",
      title: "Interactive Career Navigator",
      desc: "Consult anytime with a career navigator that retains full context of your profile, recommendations, and learning progress to provide actionable career advice.",
      icon: Compass,
      gradient: "from-rose-500 to-violet-500",
    },
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 sm:px-6 max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
        <span className="text-xs font-black uppercase tracking-[0.25em] px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-300 inline-block">
          How CareerSync Works
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-5 tracking-tight">
          From Confusion to a{" "}
          <span className="gradient-text-hero">Clear Career Path.</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-4 text-base sm:text-lg leading-relaxed">
          See how our end-to-end guidance pipeline transforms student profiles into personalized, actionable career success plans.
        </p>
      </div>

      {/* Steps List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 stagger-children">
        {steps.map((s) => {
          const IconComponent = s.icon;
          return (
            <div
              key={s.step}
              className="glass-card shimmer-border rounded-3xl p-6 sm:p-8 space-y-4 group hover:scale-[1.01] transition-transform duration-300 shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${s.gradient} text-white font-black text-sm flex items-center justify-center shadow-lg`}>
                  {s.step}
                </span>
                <div className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] flex items-center justify-center text-slate-700 dark:text-slate-300 group-hover:scale-110 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-all duration-300">
                  <IconComponent className="w-5 h-5" />
                </div>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white pt-1">
                {s.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {s.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Interactive Try Demo Box */}
      <div className="relative overflow-hidden rounded-3xl p-8 sm:p-10 text-center space-y-5 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-blue-600 to-cyan-600 animate-gradient-x" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <div className="absolute top-4 right-8 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-float" />

        <div className="relative z-10">
          <h2 className="text-2xl sm:text-3xl font-black text-white">Ready to Experience It in Action?</h2>
          <p className="text-white/80 text-xs sm:text-sm max-w-xl mx-auto mt-3">
            You can take the complete assessment right now or launch our 1-click Demo profile to inspect results immediately.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-5">
            <Link
              href="/assessment"
              className="px-8 py-3.5 rounded-xl bg-white text-violet-700 hover:bg-white/90 font-bold text-sm shadow-xl transition-all hover:scale-105 flex items-center gap-2"
            >
              <span>Take Career Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="px-8 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Try Demo as Atmiya Patel</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
