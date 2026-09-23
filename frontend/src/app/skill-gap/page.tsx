"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/services/api";
import { useAuth } from "@/contexts/AuthContext";
import type { SkillGapSummary, Career, SkillGapItem } from "@/types";
import {
  Target,
  AlertTriangle,
  BarChart2,
  Check,
  Zap,
  MessageSquare,
  ArrowRight,
  Compass,
} from "lucide-react";

function SkillGapContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCareerId = searchParams.get("career_id") || undefined;
  const { user, demoLogin } = useAuth();

  const [summaries, setSummaries] = useState<SkillGapSummary[]>([]);
  const [allCareers, setAllCareers] = useState<Career[]>([]);
  const [selectedCareerId, setSelectedCareerId] = useState<string | undefined>(initialCareerId);
  const [activeFilter, setActiveFilter] = useState<"all" | "critical" | "high" | "medium" | "completed">("all");
  const [loading, setLoading] = useState(true);
  const [isGuestPreview, setIsGuestPreview] = useState(false);
  const [generatingRoadmap, setGeneratingRoadmap] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Loading is switched on by whoever changes selectedCareerId (initial state or the dropdown)
  const loadData = async () => {
    try {
      const [gapRes, careersRes] = await Promise.allSettled([
        // Guests get the benchmark preview below, so skip the authenticated call
        user ? api.skillGap.get(selectedCareerId) : Promise.resolve([] as SkillGapSummary[]),
        api.career.list(),
      ]);

      let careersList: Career[] = [];
      if (careersRes.status === "fulfilled") {
        careersList = careersRes.value;
        setAllCareers(careersList);
      }

      if (gapRes.status === "fulfilled" && gapRes.value && gapRes.value.length > 0) {
        setSummaries(gapRes.value);
        setIsGuestPreview(false);
        setError(null);
      } else {
        // Unauthenticated or No Assessment: Synthesize rich Industry Benchmark Preview!
        setIsGuestPreview(true);
        const targetCareer =
          careersList.find((c) => c.id === selectedCareerId) || careersList[0];

        if (targetCareer) {
          const synthesizedGaps: SkillGapItem[] = (targetCareer.required_skills || []).map(
            (s, idx) => {
              const skillName = typeof s === "string" ? s : s.skill;
              const reqLevel = typeof s === "string" ? 80 : s.level || 80;
              const priority = reqLevel >= 85 ? "Critical" : reqLevel >= 75 ? "High" : "Medium";
              return {
                id: `synthetic-${idx}`,
                career_id: targetCareer.id,
                career_name: targetCareer.name,
                skill_name: skillName,
                required_level: reqLevel,
                current_level: 0,
                gap_score: reqLevel,
                priority: priority,
              };
            }
          );

          const prioritySkills = synthesizedGaps
            .filter((g) => g.priority === "Critical" || g.priority === "High")
            .map((g) => g.skill_name)
            .slice(0, 3);

          const syntheticSummary: SkillGapSummary = {
            career_id: targetCareer.id,
            career_name: targetCareer.name,
            overall_readiness: 0,
            gaps: synthesizedGaps,
            priority_skills: prioritySkills.length > 0 ? prioritySkills : synthesizedGaps.map(g => g.skill_name).slice(0, 3),
          };

          setSummaries([syntheticSummary]);
        }
      }
    } catch (err: unknown) {
      if (err instanceof Error && !err.message.toLowerCase().includes("authenticated")) {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // State updates in loadData all happen after its awaits; refetch when the role or user changes
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCareerId, user]);

  const currentSummary = summaries.find((s) => s.career_id === selectedCareerId) || summaries[0];

  const handleGenerateRoadmap = async () => {
    if (!currentSummary) return;
    if (!user) {
      router.push("/login?redirect=/skill-gap");
      return;
    }
    setGeneratingRoadmap(true);
    try {
      await api.roadmap.generate(currentSummary.career_id);
      router.push("/roadmap");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to generate roadmap.");
      setGeneratingRoadmap(false);
    }
  };

  const filteredGaps = (currentSummary?.gaps || []).filter((gap) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "critical") return gap.priority.toLowerCase() === "critical";
    if (activeFilter === "high") return gap.priority.toLowerCase() === "high";
    if (activeFilter === "medium") return gap.priority.toLowerCase() === "medium";
    if (activeFilter === "completed") return gap.gap_score <= 0 || gap.current_level >= gap.required_level;
    return true;
  });

  const getPriorityBadge = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "critical":
        return {
          bg: "bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-400",
          dot: "bg-rose-500 dark:bg-rose-400 animate-pulse",
          label: "Critical Gap",
        };
      case "high":
        return {
          bg: "bg-amber-50 dark:bg-amber-500/15 border-amber-200 dark:border-amber-500/30 text-amber-700 dark:text-amber-400",
          dot: "bg-amber-500 dark:bg-amber-400",
          label: "High Priority",
        };
      case "medium":
        return {
          bg: "bg-blue-50 dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-400",
          dot: "bg-blue-500 dark:bg-blue-400",
          label: "Medium Priority",
        };
      default:
        return {
          bg: "bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400",
          dot: "bg-emerald-500 dark:bg-emerald-400",
          label: "On Track",
        };
    }
  };

  const readinessScore = Math.round(currentSummary?.overall_readiness || 0);

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 sm:px-6 max-w-7xl mx-auto relative transition-colors duration-300">
      {/* Header section */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-8 border-b border-slate-200/80 dark:border-white/[0.08]">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 text-xs font-semibold mb-3">
            <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
            <span>Verified Role Benchmarks & Competency Engine</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skill Gap & Readiness <span className="bg-gradient-to-r from-violet-600 via-pink-600 to-cyan-500 bg-clip-text text-transparent">Analysis</span>
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2 max-w-2xl leading-relaxed">
            Directly cross-reference your verified student competencies against required industry benchmarks for your target profession.
          </p>
        </div>

        {/* Career Selector */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-white/80 dark:bg-white/[0.03] p-2.5 rounded-2xl border border-slate-200/80 dark:border-white/[0.08] shadow-sm">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 px-2 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
            <span>Target Role:</span>
          </label>
          <select
            value={currentSummary?.career_id || selectedCareerId || ""}
            onChange={(e) => {
              setLoading(true);
              setSelectedCareerId(e.target.value);
            }}
            className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-slate-900 text-sm font-semibold text-slate-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all cursor-pointer min-w-[220px]"
          >
            {allCareers.map((c) => (
              <option key={c.id} value={c.id} className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Guest Mode Industry Benchmark Banner */}
      {isGuestPreview && (
        <div className="mb-8 p-5 rounded-3xl bg-gradient-to-r from-blue-600/10 via-violet-600/10 to-transparent border border-blue-500/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-fade-in">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Viewing Industry Benchmark for {currentSummary?.career_name || "Target Role"}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                You are previewing required competencies. Launch 1-Click Demo Mode or take the free assessment to compare your personal skills.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-auto flex-shrink-0">
            <button
              onClick={demoLogin}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-sm transition-all whitespace-nowrap cursor-pointer hover:scale-105 active:scale-95 flex items-center justify-center gap-1.5"
            >
              <span>1-Click Demo Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <Link
              href="/assessment"
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] text-slate-800 dark:text-white text-xs font-bold hover:bg-slate-50 dark:hover:bg-white/[0.1] transition-all whitespace-nowrap text-center"
            >
              Take Assessment
            </Link>
          </div>
        </div>
      )}

      {error && (
        <div className="mb-8 p-4 rounded-2xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-300 text-sm flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {loading ? (
        <div className="flex flex-col items-center justify-center py-28 text-center">
          <div className="w-12 h-12 border-4 border-violet-500/20 border-t-violet-600 rounded-full animate-spin mb-4" />
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Analyzing Role Benchmarks</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md">
            Analyzing verified role benchmarks and computing real-time competency gaps against industry standards...
          </p>
        </div>
      ) : !currentSummary ? (
        <div className="text-center py-20 p-10 rounded-3xl bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] max-w-lg mx-auto shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-violet-100 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center mx-auto mb-4 border border-violet-200 dark:border-violet-500/20">
            <BarChart2 className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No Assessment Data Yet</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
            Take the quick career assessment so CareerSync can assess your competencies and map role discrepancies.
          </p>
          <Link
            href="/assessment"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm shadow-md transition-all"
          >
            <span>Begin Assessment</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Visual Comparison (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Top Stat Summary Card */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] shadow-sm flex flex-col justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Skills</span>
                <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">{currentSummary.gaps.length}</div>
                <span className="text-xs text-slate-500 mt-1">Evaluated items</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] shadow-sm flex flex-col justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">Critical Gaps</span>
                <div className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">
                  {currentSummary.gaps.filter((g) => g.priority.toLowerCase() === "critical").length}
                </div>
                <span className="text-xs text-slate-500 mt-1">Immediate focus</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] shadow-sm flex flex-col justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">High Gaps</span>
                <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">
                  {currentSummary.gaps.filter((g) => g.priority.toLowerCase() === "high").length}
                </div>
                <span className="text-xs text-slate-500 mt-1">Secondary focus</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] shadow-sm flex flex-col justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Met / On Track</span>
                <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                  {currentSummary.gaps.filter((g) => g.gap_score <= 0).length}
                </div>
                <span className="text-xs text-slate-500 mt-1">Target satisfied</span>
              </div>
            </div>

            {/* Skills Comparison Box */}
            <div className="bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-200/80 dark:border-white/[0.06]">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                    <span>Role Competency Profile</span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-500/30">
                      {currentSummary.career_name}
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Direct comparison of your proficiency versus market requirement
                  </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-black/30 rounded-xl border border-slate-200 dark:border-white/[0.06] overflow-x-auto">
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "critical", label: "Critical" },
                      { id: "high", label: "High" },
                      { id: "completed", label: "Satisfied" },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setActiveFilter(f.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                        activeFilter === f.id
                          ? "bg-violet-600 text-white shadow-sm"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-end gap-5 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-r from-violet-600 to-cyan-400 shadow-sm" />
                  <span className="text-slate-700 dark:text-slate-200">Your Current Level</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-700 border border-slate-400 dark:border-slate-600" />
                  <span>Required Target</span>
                </div>
              </div>

              {/* Skills Comparison Bars */}
              <div className="space-y-5">
                {filteredGaps.length === 0 ? (
                  <div className="text-center py-12 text-slate-500 text-sm">
                    No skills match the selected filter.
                  </div>
                ) : (
                  filteredGaps.map((gap) => {
                    const badge = getPriorityBadge(gap.priority);
                    const isSatisfied = gap.gap_score <= 0;

                    return (
                      <div
                        key={gap.id || gap.skill_name}
                        className="p-4 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.05] hover:border-violet-500/30 hover:shadow-sm transition-all duration-200 group"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                          <div className="flex items-center gap-2.5">
                            <span className="font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors">
                              {gap.skill_name}
                            </span>
                            <span
                              className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border flex items-center gap-1.5 ${badge.bg}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                              <span>{gap.priority}</span>
                            </span>
                          </div>

                          <div className="flex items-center gap-3 text-xs font-semibold">
                            <span className="text-cyan-600 dark:text-cyan-400">Current: {gap.current_level}%</span>
                            <span className="text-slate-500">/</span>
                            <span className="text-slate-600 dark:text-slate-400">Required: {gap.required_level}%</span>
                            <span
                              className={`px-2 py-0.5 rounded-md font-bold text-xs flex items-center gap-1 ${
                                isSatisfied
                                  ? "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30"
                                  : gap.gap_score > 30
                                  ? "bg-rose-100 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-500/30"
                                  : "bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/30"
                              }`}
                            >
                              {isSatisfied ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>Target Met</span>
                                </>
                              ) : (
                                <span>Gap: -{gap.gap_score}%</span>
                              )}
                            </span>
                          </div>
                        </div>

                        {/* Dual Bar Display */}
                        <div className="space-y-1.5 pt-1">
                          <div className="relative h-2.5 w-full bg-slate-200 dark:bg-slate-900/80 rounded-full overflow-hidden border border-slate-300/60 dark:border-white/[0.05]">
                            {/* Required Target Background Marker */}
                            <div
                              className="absolute top-0 bottom-0 bg-slate-300 dark:bg-slate-800 rounded-full"
                              style={{ width: `${Math.min(gap.required_level, 100)}%` }}
                            />
                            {/* Current Skill Filled Bar */}
                            <div
                              className="absolute top-0 bottom-0 bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-400 rounded-full transition-all duration-700 shadow-sm"
                              style={{ width: `${Math.min(gap.current_level, 100)}%` }}
                            />
                          </div>

                          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 px-0.5">
                            <span>0% Basic</span>
                            <span>50% Intermediate</span>
                            <span>100% Industry Expert</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Readiness Meter & Priority Focus (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Readiness Card */}
            <div className="bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm text-center relative overflow-hidden">
              <span className="text-xs font-bold uppercase tracking-widest text-violet-700 dark:text-violet-300 px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20">
                Readiness Index
              </span>

              {/* Radial Score Gauge */}
              <div className="relative w-36 h-36 mx-auto my-6 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="currentColor"
                    className="text-slate-200 dark:text-white/[0.08]"
                    strokeWidth="8"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="url(#skillgap-readiness-gradient)"
                    strokeWidth="8"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={2 * Math.PI * 40 * (1 - readinessScore / 100)}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="skillgap-readiness-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#7c3aed" />
                      <stop offset="50%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-4xl font-black text-slate-900 dark:text-white">{readinessScore}%</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Match Level</span>
                </div>
              </div>

              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">{currentSummary.career_name}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-6 px-2">
                Calculated by weighting your current verified skill competencies against target industry requirements.
              </p>

              <button
                type="button"
                disabled={generatingRoadmap}
                onClick={handleGenerateRoadmap}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-violet-500/25 transition-all flex items-center justify-center gap-2 group cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                {generatingRoadmap ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Generating Pathway...</span>
                  </>
                ) : (
                  <>
                    <span>Generate Action Roadmap to Bridge Gaps</span>
                    <Zap className="w-4 h-4 text-amber-300" />
                  </>
                )}
              </button>
            </div>

            {/* Priority Focus Areas Card */}
            <div className="bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-4 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  <span>Priority Focus Areas</span>
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-500/20">
                  Immediate
                </span>
              </h3>

              <div className="space-y-3">
                {currentSummary.priority_skills.map((skill, index) => (
                  <div
                    key={skill}
                    className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.06] hover:border-violet-500/30 transition-all flex items-center gap-3.5"
                  >
                    <span className="w-7 h-7 rounded-xl bg-gradient-to-tr from-violet-600 to-pink-600 text-white font-black text-xs flex items-center justify-center shadow-sm flex-shrink-0">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{skill}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Critical gap — estimated 2-4 weeks focus
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/80 dark:border-white/[0.06] text-center">
                <Link
                  href="/mentor"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-600 dark:text-cyan-400 hover:underline transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Consult Career Navigator for study materials</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function SkillGapPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 text-center text-slate-500 flex flex-col items-center justify-center">
          <div className="w-10 h-10 border-4 border-violet-500/20 border-t-violet-600 rounded-full animate-spin mb-4" />
          <span>Loading Competency Benchmark Engine...</span>
        </div>
      }
    >
      <SkillGapContent />
    </Suspense>
  );
}
