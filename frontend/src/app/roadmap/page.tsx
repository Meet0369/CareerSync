"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/services/api";
import type { Roadmap, RoadmapStep } from "@/types";
import {
  Map,
  Check,
  Target,
  Zap,
  Circle,
  ExternalLink,
  BookOpen,
  Clock,
  ArrowRight,
  MessageSquare,
  Compass,
} from "lucide-react";

export default function RoadmapPage() {
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>([]);
  const [activeRoadmap, setActiveRoadmap] = useState<Roadmap | null>(null);
  const [loading, setLoading] = useState(true);
  const [updatingStepId, setUpdatingStepId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "in_progress" | "completed" | "not_started">("all");

  useEffect(() => {
    loadRoadmaps();
  }, []);

  const loadRoadmaps = async () => {
    setLoading(true);
    try {
      const data = await api.roadmap.getAll();
      setRoadmaps(data);
      if (data.length > 0) {
        setActiveRoadmap(data[0]);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load roadmaps.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStepStatus = async (stepId: string, currentStatus: string) => {
    let nextStatus = "in_progress";
    if (currentStatus === "not_started") nextStatus = "in_progress";
    else if (currentStatus === "in_progress") nextStatus = "completed";
    else nextStatus = "not_started";

    setUpdatingStepId(stepId);
    try {
      const updatedStep = await api.roadmap.updateStepProgress(stepId, nextStatus);

      if (activeRoadmap) {
        const updatedSteps = activeRoadmap.steps.map((s) =>
          s.id === stepId ? { ...s, status: updatedStep.status } : s
        );
        const completedCount = updatedSteps.filter((s) => s.status === "completed").length;
        const progress = Math.round((completedCount / (updatedSteps.length || 1)) * 100);

        setActiveRoadmap({
          ...activeRoadmap,
          steps: updatedSteps,
          progress_percentage: progress,
        });

        setRoadmaps((prev) =>
          prev.map((r) =>
            r.id === activeRoadmap.id
              ? { ...r, steps: updatedSteps, progress_percentage: progress }
              : r
          )
        );
      }
    } catch (err: unknown) {
      console.error("Failed to update step progress:", err);
    } finally {
      setUpdatingStepId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-4 text-center flex flex-col items-center justify-center">
        <div className="max-w-md mx-auto p-10 rounded-3xl bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] shadow-xl">
          <div className="w-12 h-12 border-4 border-violet-500/20 border-t-violet-600 rounded-full animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Loading Career Roadmap</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Retrieving structured milestone sequence and verified learning resources...
          </p>
        </div>
      </div>
    );
  }

  if (error || roadmaps.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-4 text-center flex flex-col items-center justify-center relative">
        <div className="max-w-lg mx-auto p-10 rounded-3xl bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-violet-100 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center mx-auto mb-4 border border-violet-200 dark:border-violet-500/20">
            <Map className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2">No Active Roadmap Found</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            Generate a personalized curriculum from your career assessment results, or select a role from the Career Explorer.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/results"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-violet-600/30 transition-all flex items-center justify-center gap-1.5"
            >
              <span>View Match Results</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/careers"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 font-bold text-xs sm:text-sm transition-all"
            >
              Explore Careers
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const completedSteps = activeRoadmap?.steps.filter((s) => s.status === "completed").length || 0;
  const inProgressSteps = activeRoadmap?.steps.filter((s) => s.status === "in_progress").length || 0;
  const totalSteps = activeRoadmap?.steps.length || 1;
  const progressPercent = Math.round((completedSteps / totalSteps) * 100);

  const displayedSteps = (activeRoadmap?.steps || []).filter((s) => {
    if (filterStatus === "all") return true;
    return s.status === filterStatus;
  });

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 sm:px-6 max-w-5xl mx-auto relative transition-colors duration-300">
      {/* Top Header Card */}
      <div className="bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm mb-10 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                Adaptive Learning Pathway
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-400 font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                <span>Est. Duration: <strong className="text-slate-900 dark:text-white">{activeRoadmap?.duration || "6 Months"}</strong></span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {activeRoadmap?.title || "Career Roadmap"}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Target Profession: <strong className="text-violet-600 dark:text-cyan-400 font-semibold">{activeRoadmap?.career_name}</strong>
            </p>
          </div>

          {/* Roadmap Switcher if multiple */}
          {roadmaps.length > 1 && (
            <div className="flex items-center gap-2 bg-slate-100 dark:bg-black/40 p-1.5 rounded-2xl border border-slate-200 dark:border-white/[0.08]">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 pl-2">Switch:</span>
              <select
                value={activeRoadmap?.id}
                onChange={(e) => {
                  const rm = roadmaps.find((r) => r.id === e.target.value);
                  if (rm) setActiveRoadmap(rm);
                }}
                className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500 cursor-pointer"
              >
                {roadmaps.map((r) => (
                  <option key={r.id} value={r.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                    {r.career_name}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Progress Metrics & Bar */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-white/[0.06]">
          <div className="grid grid-cols-3 gap-3 mb-4 text-center">
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.04]">
              <div className="text-xs text-slate-500 dark:text-slate-400">Milestones</div>
              <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">{completedSteps} / {totalSteps}</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.04]">
              <div className="text-xs text-amber-600 dark:text-amber-400">In Progress</div>
              <div className="text-xl font-bold text-amber-600 dark:text-amber-400 mt-0.5">{inProgressSteps}</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.04]">
              <div className="text-xs text-cyan-600 dark:text-cyan-400">Overall Progress</div>
              <div className="text-xl font-bold text-cyan-600 dark:text-cyan-400 mt-0.5">{progressPercent}%</div>
            </div>
          </div>

          <div className="w-full bg-slate-100 dark:bg-slate-900/80 h-3 rounded-full overflow-hidden border border-slate-200/80 dark:border-white/[0.06] p-0.5">
            <div
              className="bg-gradient-to-r from-violet-600 via-pink-600 to-cyan-500 h-full rounded-full transition-all duration-700 shadow-sm"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter Tabs & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>Milestone Sequence</span>
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
              (Click the status button on each card to cycle progress)
            </span>
          </h2>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-white/[0.03] rounded-xl border border-slate-200/80 dark:border-white/[0.06]">
          {(
            [
              { id: "all", label: "All Steps" },
              { id: "in_progress", label: "In Progress" },
              { id: "completed", label: "Completed" },
              { id: "not_started", label: "Upcoming" },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              onClick={() => setFilterStatus(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                filterStatus === f.id
                  ? "bg-violet-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline with Vertical Guide */}
      <div className="relative pl-6 sm:pl-10 border-l-2 border-violet-300 dark:border-violet-500/20 space-y-6">
        {displayedSteps.length === 0 ? (
          <div className="p-8 rounded-2xl bg-white/80 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/[0.06] text-center text-slate-500 dark:text-slate-400 text-sm">
            No milestones matching &quot;{filterStatus}&quot;.
          </div>
        ) : (
          displayedSteps.map((step, idx) => {
            const isCompleted = step.status === "completed";
            const isInProgress = step.status === "in_progress";
            const isUpdating = updatingStepId === step.id;

            return (
              <div key={step.id} className="relative group">
                {/* Timeline node icon */}
                <div
                  className={`absolute -left-[33px] sm:-left-[49px] top-6 w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 flex items-center justify-center text-xs font-black transition-all duration-300 ${
                    isCompleted
                      ? "bg-emerald-500 border-emerald-400 text-white shadow-md shadow-emerald-500/40"
                      : isInProgress
                      ? "bg-violet-600 border-cyan-400 text-white shadow-md shadow-violet-500/40 ring-4 ring-violet-500/20 animate-pulse"
                      : "bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500 group-hover:border-slate-400 dark:group-hover:border-slate-500"
                  }`}
                >
                  {isCompleted ? <Check className="w-4 h-4" /> : idx + 1}
                </div>

                {/* Step Card */}
                <div
                  className={`p-6 rounded-3xl border transition-all duration-300 ${
                    isCompleted
                      ? "bg-emerald-50/40 dark:bg-emerald-950/15 border-emerald-200 dark:border-emerald-500/30 hover:border-emerald-300 dark:hover:border-emerald-500/50 shadow-sm"
                      : isInProgress
                      ? "bg-white dark:bg-gradient-to-r dark:from-violet-950/30 dark:via-slate-900/80 dark:to-slate-900/80 border-violet-300 dark:border-violet-500/40 ring-1 ring-violet-400/20 dark:ring-violet-500/30 shadow-md"
                      : "bg-white/90 dark:bg-white/[0.02] border-slate-200/80 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/[0.12]"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400 px-2.5 py-0.5 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20">
                        Milestone {step.step_number}
                      </span>
                      {step.estimated_duration && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/[0.05] flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{step.estimated_duration}</span>
                        </span>
                      )}
                      {step.skill && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/20 flex items-center gap-1">
                          <Target className="w-3 h-3 text-cyan-500" />
                          <span>{step.skill}</span>
                        </span>
                      )}
                    </div>

                    {/* Cycle Status Button */}
                    <button
                      type="button"
                      disabled={isUpdating}
                      onClick={() => handleUpdateStepStatus(step.id, step.status)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                        isCompleted
                          ? "bg-emerald-500 hover:bg-emerald-600 text-white shadow-sm"
                          : isInProgress
                          ? "bg-gradient-to-r from-amber-500 to-orange-500 hover:opacity-95 text-white shadow-sm"
                          : "bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.12] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/[0.08]"
                      }`}
                    >
                      {isUpdating ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <>
                          {isCompleted ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Completed</span>
                            </>
                          ) : isInProgress ? (
                            <>
                              <Zap className="w-3.5 h-3.5" />
                              <span>In Progress</span>
                            </>
                          ) : (
                            <>
                              <Circle className="w-3.5 h-3.5" />
                              <span>Not Started</span>
                            </>
                          )}
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {step.description}
                  </p>

                  {/* Learning Resources */}
                  {step.resources && step.resources.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-white/[0.06]">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 block mb-2">
                        Recommended Resources:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {step.resources.map((res: any, rIdx: number) => {
                          const title = typeof res === "string" ? res : res.title || "Resource";
                          const url = typeof res === "object" ? res.url : null;
                          return url ? (
                            <a
                              key={rIdx}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold px-3 py-1 rounded-xl bg-violet-50 dark:bg-violet-500/10 hover:bg-violet-100 dark:hover:bg-violet-500/20 text-violet-700 dark:text-cyan-300 border border-violet-200 dark:border-violet-500/20 transition-all flex items-center gap-1.5"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>{title}</span>
                            </a>
                          ) : (
                            <span
                              key={rIdx}
                              className="text-xs font-semibold px-3 py-1 rounded-xl bg-slate-100 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/[0.06] flex items-center gap-1.5"
                            >
                              <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                              <span>{title}</span>
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom Career Navigator Banner */}
      <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-700 via-violet-700 to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 block mb-1">
            Personalized Career Navigation
          </span>
          <h3 className="text-xl font-extrabold text-white">Need advice or practice project recommendations?</h3>
          <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-xl leading-relaxed">
            Your personalized Career Navigator has access to your roadmap progress and can suggest project exercises and study timelines.
          </p>
        </div>
        <Link
          href="/mentor"
          className="px-6 py-3 rounded-xl bg-white text-blue-700 hover:bg-slate-100 font-bold text-xs sm:text-sm shadow-md transition-all whitespace-nowrap flex-shrink-0 flex items-center gap-2 hover:scale-105 active:scale-95"
        >
          <Compass className="w-4 h-4" />
          <span>Open Career Navigator</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
