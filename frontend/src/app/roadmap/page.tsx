"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { api } from "@/services/api";
import type { Roadmap } from "@/types";
import { useApiData, clearApiCache } from "@/hooks/useApiData";
import ResourceLink from "@/components/career/ResourceLink";
import { LoadingState, ErrorState, EmptyState, InlineError } from "@/components/ui/PageState";
import {
  Map,
  Check,
  Target,
  Zap,
  Circle,
  Clock,
  HeartHandshake,
  UserRound,
  CalendarDays,
  Hammer,
  Flag,
  ArrowRight,
  Compass,
  FileText,
  Trophy,
} from "lucide-react";

export default function RoadmapPage() {
  const { data, setData, loading, error, reload } = useApiData(api.roadmap.getAll, "Failed to load your roadmaps.");
  const roadmaps = data ?? [];
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeRoadmap: Roadmap | null = roadmaps.find((r) => r.id === activeId) ?? roadmaps[0] ?? null;
  const [updatingStepId, setUpdatingStepId] = useState<string | null>(null);
  const [updateError, setUpdateError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "in_progress" | "completed" | "not_started">("all");

  const handleUpdateStepStatus = async (stepId: string, currentStatus: string) => {
    if (!activeRoadmap) return;
    let nextStatus: "not_started" | "in_progress" | "completed" = "in_progress";
    if (currentStatus === "not_started") nextStatus = "in_progress";
    else if (currentStatus === "in_progress") nextStatus = "completed";
    else nextStatus = "not_started";

    const previousSteps = [...activeRoadmap.steps];
    const updatedSteps = activeRoadmap.steps.map((s) =>
      s.id === stepId ? { ...s, status: nextStatus } : s
    );
    const completedCount = updatedSteps.filter((s) => s.status === "completed").length;
    const progress = Math.round((completedCount / (updatedSteps.length || 1)) * 100);

    // Optimistically update UI
    setData((prev) =>
      (prev ?? []).map((r) =>
        r.id === activeRoadmap.id ? { ...r, steps: updatedSteps, progress_percentage: progress } : r
      )
    );

    setUpdatingStepId(stepId);
    setUpdateError(null);
    try {
      const updatedStep = await api.roadmap.updateStepProgress(stepId, nextStatus);
      setData((prev) =>
        (prev ?? []).map((r) =>
          r.id === activeRoadmap.id
            ? {
                ...r,
                steps: r.steps.map((s) => (s.id === stepId ? { ...s, status: updatedStep.status } : s)),
              }
            : r
        )
      );
      clearApiCache("/api/roadmap");
      clearApiCache("/api/dashboard");
    } catch (err: unknown) {
      // Rollback on error
      setData((prev) =>
        (prev ?? []).map((r) =>
          r.id === activeRoadmap.id ? { ...r, steps: previousSteps } : r
        )
      );
      setUpdateError(err instanceof Error ? err.message : "Couldn't update that step. Please try again.");
    } finally {
      setUpdatingStepId(null);
    }
  };

  const [regenerating, setRegenerating] = useState(false);
  const handleRegenerate = async () => {
    if (!activeRoadmap) return;
    setRegenerating(true);
    setUpdateError(null);
    try {
      const fresh = await api.roadmap.generate(activeRoadmap.career_id);
      setData((prev) => (prev ?? []).map((r) => (r.career_id === fresh.career_id ? fresh : r)));
      setActiveId(fresh.id);
    } catch (err: unknown) {
      setUpdateError(err instanceof Error ? err.message : "Couldn't update the roadmap. Please try again.");
    } finally {
      setRegenerating(false);
    }
  };

  if (loading) {
    return <LoadingState title="Loading your roadmap" />;
  }

  if (error) {
    return <ErrorState title="Couldn't load your roadmap" message={error} onRetry={reload} />;
  }

  if (roadmaps.length === 0) {
    return (
      <EmptyState
        icon={<Map className="w-6 h-6" aria-hidden="true" />}
        title="No roadmap yet"
        message="Open your career matches and choose Generate Career Roadmap for the role you want to pursue."
        actionHref="/results"
        actionLabel="View my matches"
      />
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
    <div className="min-h-screen pt-8 pb-24 px-4 sm:px-6 max-w-5xl mx-auto relative transition-colors duration-300">
      {updateError && (
        <div className="mb-6">
          <InlineError message={updateError} onDismiss={() => setUpdateError(null)} />
        </div>
      )}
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
                  if (rm) setActiveId(rm.id);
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

      {/* Resume builder: celebrated once every stage is done, otherwise a quiet preview link */}
      {activeRoadmap && activeRoadmap.steps.length > 0 && activeRoadmap.steps.every((s) => s.status === "completed") ? (
        <div className="mb-8 p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in-up">
          <div className="flex gap-3">
            <Trophy className="w-7 h-7 flex-shrink-0" aria-hidden="true" />
            <div>
              <p className="text-lg font-black">Roadmap complete. Congratulations!</p>
              <p className="text-sm text-emerald-50">
                Every stage, skill and project you finished is ready to go on your resume. Build it, download it as PDF or Word, and start applying.
              </p>
            </div>
          </div>
          <Link href="/resume" className="px-5 py-3 rounded-xl bg-white text-emerald-700 font-bold text-sm whitespace-nowrap flex items-center gap-2 hover:bg-emerald-50">
            <FileText className="w-4 h-4" aria-hidden="true" /> Build my resume
          </Link>
        </div>
      ) : activeRoadmap ? (
        <div className="mb-6 flex justify-end">
          <Link href="/resume" className="text-sm font-semibold text-violet-700 dark:text-violet-300 hover:underline flex items-center gap-1.5">
            <FileText className="w-4 h-4" aria-hidden="true" /> Preview your resume
          </Link>
        </div>
      ) : null}

      {activeRoadmap?.summary && (
        <div className="mb-8 p-5 sm:p-6 rounded-3xl bg-violet-50 dark:bg-violet-500/[0.07] border border-violet-200 dark:border-violet-500/20 flex gap-4">
          <HeartHandshake className="w-6 h-6 text-violet-600 dark:text-violet-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">{activeRoadmap.summary}</p>
        </div>
      )}

      {activeRoadmap && !activeRoadmap.steps.some((s) => s.details) && (
        <div className="mb-8 p-5 rounded-3xl bg-amber-50 dark:bg-amber-500/[0.07] border border-amber-200 dark:border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-800 dark:text-slate-200">
            <strong>A more detailed version of this roadmap is available:</strong> weekly plans, milestone projects,
            checkpoints and hand-picked courses. Regenerating resets this roadmap&apos;s progress.
          </p>
          <button
            type="button"
            disabled={regenerating}
            onClick={handleRegenerate}
            className="px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white text-sm font-bold whitespace-nowrap"
          >
            {regenerating ? "Updating..." : "Get the detailed roadmap"}
          </button>
        </div>
      )}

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
          displayedSteps.map((step) => {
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
                  {isCompleted ? <Check className="w-4 h-4" /> : step.step_number}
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
                      <span className="text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400 px-2.5 py-0.5 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20">
                        Milestone {step.step_number}
                      </span>
                      {step.estimated_duration && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/[0.05] flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-500" />
                          <span>{step.estimated_duration}</span>
                        </span>
                      )}
                      {step.skill && (
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-500/20 flex items-center gap-1">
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
                      title={isCompleted ? "Click to reset this step" : isInProgress ? "Click to mark as completed" : "Click to start this step"}
                      aria-label={`${step.title}: ${isCompleted ? "completed, click to reset" : isInProgress ? "in progress, click to mark completed" : "not started, click to start"}`}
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

                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {step.description}
                  </p>

                  {step.details?.personal_note && (
                    <p className="mt-4 p-3.5 rounded-2xl bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-sm text-violet-900 dark:text-violet-100 flex gap-2.5">
                      <UserRound className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{step.details.personal_note}</span>
                    </p>
                  )}

                  {(step.details?.weekly_plan?.length || step.details?.milestone_project || step.details?.checkpoint) && (
                    <div className="mt-4 grid gap-4 md:grid-cols-2">
                      {step.details?.weekly_plan && step.details.weekly_plan.length > 0 && (
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                            <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" /> Weekly plan
                          </h4>
                          <ul className="space-y-1.5">
                            {step.details.weekly_plan.map((item) => (
                              <li key={item} className="text-sm text-slate-700 dark:text-slate-300 flex gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-violet-500 mt-2 flex-shrink-0" aria-hidden="true" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="space-y-3">
                        {step.details?.milestone_project && (
                          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                              <Hammer className="w-3.5 h-3.5" aria-hidden="true" /> Milestone project
                            </h4>
                            <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">{step.details.milestone_project}</p>
                          </div>
                        )}
                        {step.details?.checkpoint && (
                          <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-500/[0.07] border border-emerald-200 dark:border-emerald-500/20">
                            <h4 className="text-xs font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                              <Flag className="w-3.5 h-3.5" aria-hidden="true" /> Ready to move on?
                            </h4>
                            <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">{step.details.checkpoint}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {step.details?.coach_tip && (
                    <p className="mt-4 text-sm italic text-slate-600 dark:text-slate-400 border-l-2 border-violet-400 pl-3">
                      Mentor tip: {step.details.coach_tip}
                    </p>
                  )}

                  {step.resources && step.resources.length > 0 && (
                    <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/[0.06]">
                      <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-2.5">
                        Learn with
                      </h4>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {step.resources
                          .filter((res) => typeof res === "object" && res.url)
                          .map((res) => (
                            <ResourceLink key={res.url} resource={res} />
                          ))}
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
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-300 block mb-1">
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
