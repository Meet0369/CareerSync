"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/services/api";
import type { DashboardData } from "@/types";
import {
  Sparkles,
  Target,
  BarChart3,
  Map,
  Bot,
  Star,
  ArrowRight,
  Search,
  MessageSquare,
  Check,
  Lightbulb,
  Compass,
} from "lucide-react";

export default function DashboardPage() {
  const router = useRouter();
  const { user, token, isLoading: authLoading, demoLogin } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !token && typeof window !== "undefined" && !localStorage.getItem("token")) {
      router.push("/login?redirect=/dashboard");
      return;
    }
    if (token || (typeof window !== "undefined" && localStorage.getItem("token"))) {
      loadDashboard();
    }
  }, [authLoading, token, router]);

  const loadDashboard = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.dashboard.get();
      setData(res);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  };

  if (loading || authLoading) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto p-8 rounded-3xl bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] shadow-xl animate-scale-in">
          <div className="w-12 h-12 border-4 border-violet-500/20 border-t-violet-600 rounded-full animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-black text-slate-900 dark:text-white">Synchronizing Dashboard</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
            Loading your career matches, readiness index, and learning milestones...
          </p>
        </div>
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto p-8 rounded-3xl bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-4 font-bold text-xl">
            !
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Sign-In Required</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 mb-6">
            Please sign in to access your personal dashboard and career readiness data.
          </p>
          <div className="flex flex-col gap-2.5">
            <Link
              href="/login"
              className="w-full py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              Sign In to CareerSync
            </Link>
            <button
              onClick={async () => {
                await demoLogin();
                loadDashboard();
              }}
              className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 font-semibold text-xs transition-all cursor-pointer"
            >
              Explore Instant Demo
            </button>
          </div>
        </div>
      </div>
    );
  }

  const studentName = data?.user?.name || user?.name || "Student";
  const readiness = data?.career_readiness || 0;
  const topMatches = data?.top_matches || [];
  const skillGaps = data?.skill_gaps_summary || [];
  const currentRoadmap = data?.current_roadmap;
  const hasAssessment = data?.assessment_completed || topMatches.length > 0;

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 max-w-7xl mx-auto space-y-8 transition-colors duration-300">
      {/* ─── Hero Welcome Banner ─── */}
      <div className="relative overflow-hidden rounded-3xl p-8 sm:p-10 shadow-xl bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-700 text-white animate-fade-in-up">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-xs font-semibold mb-4 text-violet-100">
            <Compass className="w-3.5 h-3.5" />
            <span>CareerSync Command Center</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Welcome back, {studentName}
          </h1>
          <p className="text-violet-100/80 mt-2 text-sm sm:text-base leading-relaxed max-w-xl">
            Track your verified compatibility scores, bridge priority competency gaps, and execute your personalized roadmap.
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-6">
            {!hasAssessment ? (
              <Link
                href="/assessment"
                className="px-6 py-2.5 rounded-xl bg-white text-violet-700 hover:bg-violet-50 font-bold text-sm shadow-md transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <span>Take Career Assessment</span>
                <Sparkles className="w-4 h-4" />
              </Link>
            ) : (
              <Link
                href="/results"
                className="px-6 py-2.5 rounded-xl bg-white text-violet-700 hover:bg-violet-50 font-bold text-sm shadow-md transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
              >
                <span>View Career Matches</span>
                <Target className="w-4 h-4" />
              </Link>
            )}

            <Link
              href="/mentor"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-all flex items-center gap-2"
            >
              <Compass className="w-4 h-4" />
              <span>Career Navigator</span>
            </Link>

            <Link
              href="/careers"
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm transition-all flex items-center gap-2"
            >
              <Search className="w-4 h-4" />
              <span>Explore Careers</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ─── Top Metrics Row ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Metric 1: Career Readiness */}
        <div className="p-6 rounded-3xl bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
            <span>Readiness Index</span>
            <span className="w-8 h-8 rounded-xl bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center">
              <BarChart3 className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            {readiness > 0 ? `${Math.round(readiness)}%` : "Pending"}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            {readiness > 0 ? "Average across top matching roles" : "Complete assessment to compute"}
          </p>
          <div className="w-full bg-slate-100 dark:bg-white/[0.06] h-1.5 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-700"
              style={{ width: `${Math.min(100, Math.max(5, readiness))}%` }}
            />
          </div>
        </div>

        {/* Metric 2: Top Matched Role */}
        <div className="p-6 rounded-3xl bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
            <span>Best Match</span>
            <span className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Star className="w-4 h-4" />
            </span>
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white line-clamp-1">
            {topMatches[0]?.career_name || "Assessment Required"}
          </div>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-1">
            {topMatches[0] ? `${Math.round(topMatches[0].match_percentage)}% compatibility` : "No matches yet"}
          </p>
        </div>

        {/* Metric 3: Active Roadmap Progress */}
        <div className="p-6 rounded-3xl bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
            <span>Active Roadmap</span>
            <span className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Map className="w-4 h-4" />
            </span>
          </div>
          <div className="text-3xl font-black text-slate-900 dark:text-white">
            {currentRoadmap ? `${Math.round(currentRoadmap.progress_percentage)}%` : "0%"}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">
            {currentRoadmap ? currentRoadmap.title : "No active roadmap"}
          </p>
          <div className="w-full bg-slate-100 dark:bg-white/[0.06] h-1.5 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-700"
              style={{ width: `${Math.min(100, currentRoadmap?.progress_percentage || 0)}%` }}
            />
          </div>
        </div>

        {/* Metric 4: Career Navigator Status */}
        <div className="p-6 rounded-3xl bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 group">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
            <span>Navigator</span>
            <span className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Compass className="w-4 h-4" />
            </span>
          </div>
          <div className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Online & Ready</span>
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Context synced with your profile
          </p>
          <Link
            href="/mentor"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mt-3 transition-colors"
          >
            <span>Consult Navigator</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* ─── Main Content Split (2 Columns) ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Col: Top Career Matches & Skill Gap Preview (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Top Career Matches Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  Top Recommended Careers
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Synthesized through multi-factor competency benchmarking
                </p>
              </div>
              <Link
                href="/results"
                className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1"
              >
                <span>View All Matches</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {topMatches.length === 0 ? (
              <div className="text-center py-8 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">No career matches recorded yet.</p>
                <Link
                  href="/assessment"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-bold text-xs shadow-md"
                >
                  Start Career Assessment
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {topMatches.map((match, i) => (
                  <div
                    key={match.id}
                    className="p-4 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06] flex items-center justify-between gap-4 hover:border-violet-500/30 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-violet-100 dark:bg-violet-600/20 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 font-black text-xs flex items-center justify-center">
                        {i + 1}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                          {match.career_name}
                        </h3>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 capitalize">
                          {match.career_category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-base font-black gradient-text">
                          {Math.round(match.match_percentage)}%
                        </div>
                        <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">Match</span>
                      </div>
                      <Link
                        href={`/skill-gap?career_id=${match.career_id}`}
                        className="px-3 py-1.5 rounded-lg bg-white dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] hover:border-violet-500/30 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-all shadow-sm"
                      >
                        Gaps
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Skill Gap Visual Preview Card */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  Skill Competency & Gaps
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Priority skills to level up for your target career
                </p>
              </div>
              <Link
                href="/skill-gap"
                className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1"
              >
                <span>Full Analysis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {skillGaps.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4">
                Complete assessment to visualize your skill gap comparisons.
              </p>
            ) : (
              <div className="space-y-4">
                {skillGaps.map((gap) => (
                  <div key={gap.skill_name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-200">
                        {gap.skill_name}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-slate-500">Current: {gap.current_level}%</span>
                        <span className="text-cyan-600 dark:text-cyan-400 font-bold">Target: {gap.required_level}%</span>
                      </div>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-white/[0.06] h-2 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
                        style={{ width: `${Math.min(100, gap.current_level)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Current Roadmap & Quick Tasks (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Active Roadmap Timeline Widget */}
          <div className="p-6 sm:p-8 rounded-3xl bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  Active Career Roadmap
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  {currentRoadmap ? currentRoadmap.career_name : "Structured Curriculum"}
                </p>
              </div>
              <Link
                href="/roadmap"
                className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:underline flex items-center gap-1"
              >
                <span>Open Roadmap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {!currentRoadmap || !currentRoadmap.steps || currentRoadmap.steps.length === 0 ? (
              <div className="text-center py-8 p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
                <p className="text-xs text-slate-500 mb-3">No active roadmap generated yet.</p>
                <Link
                  href="/results"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 text-white font-bold text-xs shadow-md"
                >
                  Generate from Matches
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {currentRoadmap.steps.slice(0, 5).map((step, idx) => {
                  const isDone = step.status === "completed";
                  const isDoing = step.status === "in_progress";
                  return (
                    <div
                      key={step.id}
                      className={`p-3.5 rounded-2xl border flex items-start gap-3 transition-all ${
                        isDone
                          ? "bg-emerald-50/50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/20"
                          : isDoing
                          ? "bg-violet-50/50 dark:bg-violet-500/10 border-violet-200 dark:border-violet-500/20"
                          : "bg-slate-50/50 dark:bg-white/[0.02] border-slate-200/60 dark:border-white/[0.06]"
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 mt-0.5 ${
                          isDone
                            ? "bg-emerald-500 text-white shadow-sm"
                            : isDoing
                            ? "bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-sm"
                            : "bg-slate-200 dark:bg-white/[0.06] text-slate-500"
                        }`}
                      >
                        {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                            {step.title}
                          </h4>
                          <span
                            className={`text-[9px] font-black uppercase tracking-wider ${
                              isDone ? "text-emerald-600 dark:text-emerald-400" : isDoing ? "text-violet-600 dark:text-violet-400" : "text-slate-400"
                            }`}
                          >
                            {step.status.replace("_", " ")}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                          {step.skill ? `Focus: ${step.skill}` : step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick AI Mentorship Prompt Box */}
          <div className="relative overflow-hidden p-6 rounded-3xl bg-gradient-to-tr from-violet-900 via-indigo-900 to-slate-900 text-white shadow-xl">
            <div className="relative z-10 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-white/20 text-white flex items-center justify-center text-xs font-bold">
                  <Lightbulb className="w-4 h-4 text-amber-300" />
                </span>
                <h3 className="text-sm font-bold text-white">Need fast guidance?</h3>
              </div>
              <p className="text-xs text-violet-200/80 leading-relaxed">
                &quot;What is the fastest way to master SQL for my target BCA career?&quot;
              </p>
              <Link
                href="/mentor"
                className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold text-center transition-all cursor-pointer"
              >
                <span>Consult Career Navigator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
