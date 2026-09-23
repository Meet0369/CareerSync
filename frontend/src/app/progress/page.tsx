"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/services/api";
import type { DashboardData } from "@/types";
import { Flag, Check, ArrowLeft, ArrowRight, TrendingUp, Sparkles } from "lucide-react";

export default function ProgressPage() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.dashboard.get()
      .then(setDashboard)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const readiness = Math.round(dashboard?.career_readiness || 0);
  const hasAssessment = Boolean(dashboard?.assessment_completed || (dashboard?.top_matches && dashboard.top_matches.length > 0));
  const roadmap = dashboard?.current_roadmap;
  const completedSteps = roadmap?.steps?.filter((s) => s.status === "completed").length || 0;
  const totalSteps = roadmap?.steps?.length || 0;

  const milestones = [
    {
      title: "Account & Profile Setup",
      done: true,
      desc: "Created student credentials & academic profile data",
      category: "Foundation",
    },
    {
      title: "Multi-Step Career Assessment",
      done: hasAssessment,
      desc: "Evaluated academics, skills, and work style preferences",
      category: "Evaluation",
    },
    {
      title: "AI Compatibility Matches Generated",
      done: hasAssessment,
      desc: "Computed ranked career matches & AI reasoning explanations",
      category: "Analysis",
    },
    {
      title: "Personalized Roadmap Initialized",
      done: !!roadmap,
      desc: roadmap ? `Targeting: ${roadmap.career_name}` : "Generate a roadmap to begin your structured curriculum",
      category: "Curriculum",
    },
    {
      title: "Roadmap Milestones Achieved",
      done: completedSteps > 0,
      desc: `${completedSteps} of ${totalSteps} milestone steps completed`,
      category: "Execution",
    },
  ];

  const completedMilestoneCount = milestones.filter((m) => m.done).length;

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 max-w-5xl mx-auto space-y-10 relative">
      {/* Background Orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" />
      <div className="absolute top-60 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" style={{ animationDelay: "3s" }} />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-300 text-xs font-semibold">
          <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
          <span>Student Growth & Journey Tracker</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Progress & <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent">Readiness</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
          Track your step-by-step evolution from initial competency assessment to verified industry career readiness.
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-12 h-12 border-4 border-purple-500/20 border-t-cyan-500 rounded-full animate-spin mb-4" />
          <p className="text-xs text-slate-500 dark:text-slate-400">Loading progress data...</p>
        </div>
      ) : (
        <>
          {/* Readiness Radial Card */}
          <div className="glass-card rounded-3xl p-8 sm:p-10 shadow-xl text-center max-w-xl mx-auto relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            <span className="text-xs font-bold uppercase tracking-widest text-purple-600 dark:text-purple-300 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
              Aggregated Career Readiness Index
            </span>

            {/* Radial SVG Gauge */}
            <div className="relative w-44 h-44 mx-auto my-6 flex items-center justify-center">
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
                  stroke="url(#progress-ring-gradient)"
                  strokeWidth="8"
                  strokeDasharray={2 * Math.PI * 40}
                  strokeDashoffset={2 * Math.PI * 40 * (1 - readiness / 100)}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="progress-ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="50%" stopColor="#ec4899" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>
              </svg>

              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-5xl font-black text-slate-900 dark:text-white">{readiness}%</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-0.5">
                  Readiness
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-md mx-auto">
              Dynamic score computed from your verified coursework grades, tested technical proficiencies, work preferences, and roadmap milestones.
            </p>

            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-white/[0.06] flex items-center justify-center gap-6 text-xs text-slate-500 dark:text-slate-400">
              <div>
                <span className="font-bold text-slate-900 dark:text-white">{completedMilestoneCount} / {milestones.length}</span> Milestones Achieved
              </div>
              <div>•</div>
              <div>
                <span className="font-bold text-cyan-600 dark:text-cyan-400">{completedSteps}</span> Steps Done
              </div>
            </div>
          </div>

          {/* Milestones Checklist */}
          <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-slate-200 dark:border-white/[0.06]">
              <div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Flag className="w-5 h-5 text-purple-500" />
                  <span>CareerSync Journey Milestones</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Complete each milestone to maximize your industry readiness score
                </p>
              </div>

              <div className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-300">
                {Math.round((completedMilestoneCount / milestones.length) * 100)}% Journey Complete
              </div>
            </div>

            <div className="space-y-4">
              {milestones.map((m, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border backdrop-blur-md transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    m.done
                      ? "bg-emerald-500/10 dark:bg-emerald-950/20 border-emerald-500/30 hover:border-emerald-500/50"
                      : "bg-slate-50/70 dark:bg-white/[0.02] border-slate-200 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/[0.12]"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-9 h-9 rounded-2xl flex items-center justify-center font-black text-xs flex-shrink-0 mt-0.5 ${
                        m.done
                          ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                          : "bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      {m.done ? <Check className="w-4 h-4" /> : idx + 1}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                          {m.category}
                        </span>
                      </div>
                      <h3
                        className={`text-base font-bold mt-0.5 ${
                          m.done ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400"
                        }`}
                      >
                        {m.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{m.desc}</p>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border self-start sm:self-center flex-shrink-0 flex items-center gap-1.5 ${
                      m.done
                        ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border-emerald-500/30"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {m.done && <Check className="w-3 h-3" />}
                    <span>{m.done ? "Completed" : "Pending Action"}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-xl bg-white dark:bg-white/[0.04] hover:bg-slate-100 dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 font-bold text-xs transition-all flex items-center gap-2 shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Dashboard</span>
            </Link>
            <Link
              href="/roadmap"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-purple-600/30 transition-all flex items-center gap-2"
            >
              <span>View Milestone Steps</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
