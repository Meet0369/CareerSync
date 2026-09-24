import Link from "next/link";
import { Sliders, Compass, Map, ArrowRight, ShieldCheck, Target, CheckCircle2, Award } from "lucide-react";

export default function AboutPage() {
  const pillars = [
    {
      icon: Sliders,
      title: "1. Precision Competency Matching",
      desc: "Calculates compatibility across Skills (40%), Domain Interests (25%), Academic Records (15%), Work Style Preferences (10%), and Career Goals (10%).",
      gradient: "from-blue-600/15 to-violet-600/15",
      border: "border-blue-500/20",
      iconColor: "text-blue-600 dark:text-blue-400",
    },
    {
      icon: Compass,
      title: "2. Strategic Role Compatibility",
      desc: "Comprehensive diagnostic analysis that illuminates your strongest natural alignments and specifies concrete steps to close skill gaps.",
      gradient: "from-violet-600/15 to-cyan-600/15",
      border: "border-violet-500/20",
      iconColor: "text-violet-600 dark:text-violet-400",
    },
    {
      icon: Map,
      title: "3. Structured Action Roadmaps",
      desc: "Synthesizes month-by-month learning milestones, practical projects, and vetted resources to build verified industry readiness.",
      gradient: "from-cyan-600/15 to-emerald-600/15",
      border: "border-cyan-500/20",
      iconColor: "text-emerald-600 dark:text-emerald-400",
    },
  ];

  return (
    <div className="min-h-screen pt-12 pb-20 px-4 sm:px-6 max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto animate-fade-in-up">
        <span className="text-xs font-black uppercase tracking-[0.25em] px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 inline-block">
          About CareerSync
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-5 tracking-tight">
          Sync Your Skills With{" "}
          <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
            Your Future.
          </span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-4 text-base sm:text-lg leading-relaxed">
          CareerSync is a personalized career navigation and guidance platform designed specifically for students and professionals transitioning into modern high-growth careers.
        </p>
      </div>

      {/* Mission Card */}
      <div className="relative overflow-hidden rounded-3xl p-8 sm:p-10 space-y-4 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-600 animate-gradient-x" />
        <div className="absolute inset-0 grid-pattern opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <div className="relative z-10">
          <span className="text-xs font-black uppercase tracking-[0.25em] px-3 py-1.5 rounded-full bg-white/20 text-white inline-block">
            Our Core Mission
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mt-3">
            &quot;Empowering students with structured, verifiable career guidance.&quot;
          </h2>
          <p className="text-white/80 text-sm sm:text-base leading-relaxed mt-3">
            Traditional career counseling is often generic, expensive, and based on subjective opinions rather than structured competency standards. Students frequently graduate without knowing which modern roles align with their strengths, what specific skills they lack, or what concrete steps to take next. CareerSync bridges this gap with transparent data and personalized roadmaps.
          </p>
        </div>
      </div>

      {/* Methodology Section */}
      <div className="glass-card rounded-3xl p-8 sm:p-10 space-y-6 shadow-xl">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
          Our Guidance Framework
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          CareerSync operates on a <strong className="text-slate-900 dark:text-white">three-stage competency-driven model</strong> that translates student aptitude into real-world career progress:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {pillars.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className={`p-5 rounded-2xl bg-gradient-to-br ${item.gradient} border ${item.border} space-y-3 hover:scale-[1.02] transition-transform duration-300 shadow-sm`}
              >
                <div className={`w-10 h-10 rounded-xl bg-white/80 dark:bg-white/[0.06] flex items-center justify-center ${item.iconColor} shadow-sm`}>
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Platform Quality Standards */}
      <div className="glass-card rounded-3xl p-8 shadow-xl">
        <h2 className="text-xl font-black text-slate-900 dark:text-white mb-5">
          Platform Quality Standards
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            {
              icon: Target,
              title: "Verified Role Taxonomy",
              desc: "Career paths across 11 fields, from technology and finance to healthcare, law and design, each with skills, salaries, outlook and roadmaps.",
            },
            {
              icon: Award,
              title: "Transparent Scoring",
              desc: "Objective mathematical model with no black-box mysteries.",
            },
            {
              icon: ShieldCheck,
              title: "Data Privacy First",
              desc: "Your profile information is strictly encrypted and protected.",
            },
            {
              icon: CheckCircle2,
              title: "Active Roadmaps",
              desc: "Milestones designed around real industry hiring standards.",
            },
          ].map((standard, idx) => {
            const Icon = standard.icon;
            return (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] space-y-2 shadow-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-xs">{standard.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{standard.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center pt-4">
        <Link
          href="/assessment"
          className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 text-white font-bold text-sm shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          <span>Start Your Free Assessment Now</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
