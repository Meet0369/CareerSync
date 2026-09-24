"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";
import type { CareerMatch } from "@/types";
import { useApiData } from "@/hooks/useApiData";
import { LoadingState, ErrorState, EmptyState, InlineError } from "@/components/ui/PageState";
import {
  Target,
  Check,
  Info,
  Star,
  TrendingUp,
  Map,
  X,
  Lightbulb,
  ArrowRight,
  Sparkles,
  Filter,
} from "lucide-react";
import FutureOutlookCard, { TrendBadge } from "@/components/career/FutureOutlookCard";
import FormattedMessage from "@/components/ui/FormattedMessage";


async function loadSnapshot() {
  const [academics, skills, interests] = await Promise.all([
    api.profile.getAcademics(),
    api.profile.getSkills(),
    api.profile.getInterests(),
  ]);
  const scored = academics.filter((a) => typeof a.percentage === "number");
  const average = scored.length
    ? Math.round(scored.reduce((sum, a) => sum + (a.percentage ?? 0), 0) / scored.length)
    : null;
  return { average, subjects: scored.length, skills: skills.length, interests: interests.length };
}

export default function ResultsPage() {
  const router = useRouter();
  const { data, loading, error, reload } = useApiData(api.career.getRecommendations, "Failed to load your matches.");
  const matches = data ?? [];
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { data: careerList } = useApiData(api.career.list, "");
  const { data: snapshot } = useApiData(loadSnapshot, "");
  const [generatingRoadmap, setGeneratingRoadmap] = useState<string | null>(null);
  const [roadmapError, setRoadmapError] = useState<string | null>(null);
  const [showFormulaModal, setShowFormulaModal] = useState(false);
  const [activeDomainTab, setActiveDomainTab] = useState("all");

  const handleGenerateRoadmap = async (careerId: string) => {
    setGeneratingRoadmap(careerId);
    setRoadmapError(null);
    try {
      await api.roadmap.generate(careerId);
      router.push("/roadmap");
    } catch (err: unknown) {
      setRoadmapError(err instanceof Error ? err.message : "Couldn't generate the roadmap. Please try again.");
      setGeneratingRoadmap(null);
    }
  };

  // Tabs group matches by broad field (Healthcare, Finance...), ordered by each field's best match
  const fieldOf = (m: CareerMatch) => m.career_field || m.career_category || "Other";
  const domainTabs = [
    { id: "all", label: "All" },
    ...Array.from(new Set(matches.map(fieldOf))).map((c) => ({ id: c, label: c })),
  ];

  const filteredMatches =
    activeDomainTab === "all"
      ? matches
      : matches.filter((m) => fieldOf(m) === activeDomainTab);

  // Keep the selection inside the current filter, defaulting to the top match
  const selectedMatch: CareerMatch | null =
    filteredMatches.find((m) => m.career_id === selectedId) ?? filteredMatches[0] ?? null;

  if (loading) {
    return <LoadingState title="Loading your recommendations" />;
  }

  if (error) {
    return <ErrorState title="Couldn't load your recommendations" message={error} onRetry={reload} />;
  }

  if (matches.length === 0) {
    return (
      <EmptyState
        icon={<Target className="w-6 h-6" aria-hidden="true" />}
        title="No recommendations yet"
        message="Complete the career assessment and we'll rank every career path against your skills, interests, academics and goals."
        actionHref="/assessment"
        actionLabel="Take the assessment"
      />
    );
  }


  return (
    <div className="min-h-screen pt-8 pb-20 px-4 sm:px-6 max-w-7xl mx-auto transition-colors duration-300">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 animate-fade-in-up">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.15em] px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" />
              <span>Analysis Complete</span>
            </span>
            <button
              onClick={() => setShowFormulaModal(true)}
              className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
              <span>How was this calculated?</span>
            </button>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-3 tracking-tight">
            Your Recommended Career{" "}
            <span className="gradient-text">Matches</span>
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Ranked by how well each career fits your skills, interests, academics, work style and goals.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/assessment"
            className="px-4 py-2.5 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/[0.08] transition-all shadow-sm"
          >
            Retake Assessment
          </Link>
          <Link
            href="/skill-gap"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-bold shadow-md shadow-violet-500/20 transition-all flex items-center gap-1.5"
          >
            <span>Skill Gap Analysis</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {snapshot && (
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08]">
            <dt className="text-xs text-slate-500 dark:text-slate-400">Academic average</dt>
            <dd className="font-heading text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
              {snapshot.average !== null ? `${snapshot.average}%` : "–"}
            </dd>
            <dd className="text-xs text-slate-500 dark:text-slate-400">across {snapshot.subjects} subject{snapshot.subjects === 1 ? "" : "s"}</dd>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08]">
            <dt className="text-xs text-slate-500 dark:text-slate-400">Skills assessed</dt>
            <dd className="font-heading text-2xl font-bold text-slate-900 dark:text-white mt-0.5">{snapshot.skills}</dd>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08]">
            <dt className="text-xs text-slate-500 dark:text-slate-400">Interests</dt>
            <dd className="font-heading text-2xl font-bold text-slate-900 dark:text-white mt-0.5">{snapshot.interests}</dd>
          </div>
          <div className="p-4 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08]">
            <dt className="text-xs text-slate-500 dark:text-slate-400">Top match</dt>
            <dd className="font-heading text-lg font-bold text-slate-900 dark:text-white mt-0.5 truncate">{matches[0]?.career_name}</dd>
            <dd className="text-xs text-violet-700 dark:text-violet-300 font-semibold">{Math.round(matches[0]?.match_percentage ?? 0)}% match</dd>
          </div>
        </dl>
      )}

      {/* Domain Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <div className="flex items-center gap-1.5 mr-2 text-slate-500">
          <Filter className="w-3.5 h-3.5" />
          <span className="text-xs font-bold uppercase tracking-wider">Field:</span>
        </div>
        {domainTabs.map((tab) => {
          const count = tab.id === "all" ? matches.length : matches.filter((m) => fieldOf(m) === tab.id).length;
          if (count === 0 && tab.id !== "all") return null;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveDomainTab(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer border ${
                activeDomainTab === tab.id
                  ? "bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-transparent shadow-md shadow-violet-500/20"
                  : "bg-white dark:bg-white/[0.03] border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-300 hover:border-violet-300 dark:hover:border-white/[0.15]"
              }`}
            >
              {tab.label}
              <span className="ml-1.5 text-xs opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Left side Match Cards list, Right side Active Match Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Match cards (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 px-1">
            {activeDomainTab === "all" ? "Top Matches" : activeDomainTab} ({filteredMatches.length})
          </h2>

          <div className="space-y-3">
            {filteredMatches.map((match, idx) => {
              const isSelected = selectedMatch?.career_id === match.career_id;
              const isTop = idx === 0;
              const pct = Math.min(100, Math.max(10, match.match_percentage));
              const outlook = careerList?.find((c) => c.id === match.career_id)?.future_outlook;

              return (
                <div
                  key={match.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedId(match.career_id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedId(match.career_id);
                    }
                  }}
                  className={`cursor-pointer focus-visible:outline-2 focus-visible:outline-violet-500 p-5 rounded-3xl border transition-all duration-300 ${
                    isSelected
                      ? "bg-white dark:bg-white/[0.05] border-violet-500/40 ring-1 ring-violet-500/20 shadow-md"
                      : "bg-white/80 dark:bg-white/[0.02] border-slate-200/80 dark:border-white/[0.06] hover:bg-white dark:hover:bg-white/[0.04] hover:border-slate-300 dark:hover:border-white/[0.12] shadow-sm"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      {isTop && (
                        <span className="text-xs font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-700 dark:text-amber-400 mb-1.5 inline-flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                          <span>Best Match</span>
                        </span>
                      )}
                      <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white truncate">
                        {match.career_name}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 capitalize mt-0.5">
                        {match.career_category}
                      </p>

                      {/* Where this career is heading, at a glance */}
                      {outlook && (
                        <div className="mt-2 flex flex-wrap items-center gap-1.5">
                          <TrendBadge trend={outlook.demand_trend} />
                          {outlook.automation_exposure && (
                            <span className="text-xs text-slate-600 dark:text-slate-400">
                              {outlook.automation_exposure === "high"
                                ? "Role changing fast with AI"
                                : outlook.automation_exposure === "medium"
                                ? "Partly reshaped by AI"
                                : "Low AI automation risk"}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Interest Alignment Badge */}
                      {match.interest_alignment_reason && (
                        <div className="mt-2 px-2.5 py-1 rounded-lg bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-xs font-semibold text-cyan-700 dark:text-cyan-300 flex items-center gap-1.5 w-fit">
                          <Sparkles className="w-3 h-3" />
                          <span className="line-clamp-1">{match.interest_alignment_reason}</span>
                        </div>
                      )}
                    </div>

                    {/* Mini Score Ring */}
                    <div className="relative flex-shrink-0">
                      <svg width="52" height="52" viewBox="0 0 52 52" className="-rotate-90">
                        <circle cx="26" cy="26" r="21" fill="none" stroke="currentColor" className="text-slate-200 dark:text-white/[0.06]" strokeWidth="4" />
                        <circle
                          cx="26"
                          cy="26"
                          r="21"
                          fill="none"
                          stroke="url(#matchGradientMini)"
                          strokeWidth="4"
                          strokeDasharray={`${2 * Math.PI * 21}`}
                          strokeDashoffset={`${2 * Math.PI * 21 * (1 - pct / 100)}`}
                          strokeLinecap="round"
                        />
                        <defs>
                          <linearGradient id="matchGradientMini" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#7c3aed" />
                            <stop offset="100%" stopColor="#06b6d4" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-xs font-black text-slate-900 dark:text-white">{Math.round(match.match_percentage)}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredMatches.length === 0 && (
              <div className="text-center py-10 text-sm text-slate-500">
                No recommendations found in this category. Try &quot;All Recommended&quot;.
              </div>
            )}
          </div>
        </div>

        {/* Right column: Selected Match Detail Card (7 cols) */}
        {selectedMatch && (
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-white/[0.06]">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300">
                    {selectedMatch.career_category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-2">
                    {selectedMatch.career_name}
                  </h2>

                  {/* Interest Alignment Reason Badge */}
                  {selectedMatch.interest_alignment_reason && (
                    <div className="mt-2 px-3 py-1.5 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-xs font-semibold text-cyan-700 dark:text-cyan-300 flex items-center gap-2 w-fit">
                      <Sparkles className="w-4 h-4 flex-shrink-0" />
                      <span>{selectedMatch.interest_alignment_reason}</span>
                    </div>
                  )}
                </div>

                {/* Main Large Score Ring */}
                <div className="relative flex items-center justify-center self-start sm:self-center">
                  <svg width="84" height="84" viewBox="0 0 84 84" className="-rotate-90">
                    <circle cx="42" cy="42" r="36" fill="none" stroke="currentColor" className="text-slate-200 dark:text-white/[0.06]" strokeWidth="6" />
                    <circle
                      cx="42"
                      cy="42"
                      r="36"
                      fill="none"
                      stroke="url(#matchGradientLarge)"
                      strokeWidth="6"
                      strokeDasharray={`${2 * Math.PI * 36}`}
                      strokeDashoffset={`${2 * Math.PI * 36 * (1 - selectedMatch.match_percentage / 100)}`}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="matchGradientLarge" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#7c3aed" />
                        <stop offset="50%" stopColor="#ec4899" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-xl font-black text-slate-900 dark:text-white">
                      {Math.round(selectedMatch.match_percentage)}%
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Match</span>
                  </div>
                </div>
              </div>

              {/* AI Reasoning Explanation Box */}
              {selectedMatch.explanation && (
                <div className="p-5 rounded-2xl bg-violet-50/70 dark:bg-violet-950/20 border border-violet-200/80 dark:border-violet-500/20">
                  <div className="flex items-center gap-2 mb-2 text-violet-700 dark:text-violet-300 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    <span>Why this career fits you</span>
                  </div>
                  <FormattedMessage content={selectedMatch.explanation} />
                </div>
              )}

              {/* Strong Matches & Areas to Improve */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Strong matches */}
                <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-500/5 border border-emerald-200/80 dark:border-emerald-500/15">
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-700 dark:text-emerald-400 mb-2.5 flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" />
                    <span>Strong Profile Matches</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {selectedMatch.strong_matches && selectedMatch.strong_matches.length > 0 ? (
                      selectedMatch.strong_matches.map((item, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-500 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-slate-500 italic">Foundation alignment detected</li>
                    )}
                  </ul>
                </div>

                {/* Areas to improve */}
                <div className="p-4 rounded-2xl bg-amber-50/60 dark:bg-amber-500/5 border border-amber-200/80 dark:border-amber-500/15">
                  <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-400 mb-2.5 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Skills To Build</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                    {selectedMatch.areas_to_improve && selectedMatch.areas_to_improve.length > 0 ? (
                      selectedMatch.areas_to_improve.map((item, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-amber-500 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-slate-500 italic">Skill gap analysis ready to view</li>
                    )}
                  </ul>
                </div>
              </div>

              {roadmapError && <InlineError message={roadmapError} onDismiss={() => setRoadmapError(null)} />}

              {/* Action Buttons */}
              {/* Primary action on its own row, secondary links split the row below, so nothing overlaps */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/80 dark:border-white/[0.06]">
                <button
                  type="button"
                  disabled={generatingRoadmap === selectedMatch.career_id}
                  onClick={() => handleGenerateRoadmap(selectedMatch.career_id)}
                  className="col-span-2 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-xs sm:text-sm shadow-md transition-all text-center flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  {generatingRoadmap === selectedMatch.career_id ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Generating Pathway...</span>
                    </>
                  ) : (
                    <>
                      <Map className="w-4 h-4" />
                      <span>Generate Career Roadmap</span>
                    </>
                  )}
                </button>

                <Link
                  href={`/skill-gap?career_id=${selectedMatch.career_id}`}
                  className="col-span-2 sm:col-span-1 w-full py-3 px-4 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-semibold text-xs sm:text-sm transition-colors text-center whitespace-nowrap"
                >
                  View Skill Gaps
                </Link>

                <Link
                  href={`/careers/${selectedMatch.career_id}`}
                  className="col-span-2 sm:col-span-1 w-full py-3 px-4 rounded-xl bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-semibold text-xs sm:text-sm transition-colors text-center whitespace-nowrap"
                >
                  Career Details
                </Link>
              </div>
            </div>

            {(() => {
              const details = careerList?.find((c) => c.id === selectedMatch.career_id);
              return details?.future_outlook ? (
                <div className="space-y-2">
                  <FutureOutlookCard careerName={details.name} outlook={details.future_outlook} compact />
                  <Link
                    href={`/careers/${details.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 dark:text-violet-300 hover:underline px-2"
                  >
                    Full outlook and career stages
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              ) : null;
            })()}
          </div>
        )}
      </div>

      {/* How Was This Calculated Modal */}
      {showFormulaModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0f1118] border border-slate-200 dark:border-white/10 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-4 shadow-2xl animate-scale-in">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                How Was Compatibility Calculated?
              </h3>
              <button
                onClick={() => setShowFormulaModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/[0.06] text-slate-500 hover:text-slate-900 dark:hover:text-white font-bold flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              CareerSync computes compatibility scores using an objective multi-factor competency framework with category-driven interest alignment:
            </p>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] font-mono text-xs text-slate-800 dark:text-slate-200 space-y-2">
              <div className="font-black text-violet-600 dark:text-cyan-400">Career Match Score =</div>
              <div className="pl-4 text-slate-600 dark:text-slate-400">Skill Match × 40%</div>
              <div className="pl-4 text-slate-600 dark:text-slate-400">+ Interest Match × 25% <span className="text-cyan-500 font-bold">(category-weighted)</span></div>
              <div className="pl-4 text-slate-600 dark:text-slate-400">+ Academic Match × 15%</div>
              <div className="pl-4 text-slate-600 dark:text-slate-400">+ Work Preference Match × 10%</div>
              <div className="pl-4 text-slate-600 dark:text-slate-400">+ Goal Alignment × 10%</div>
            </div>

            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <p>
                • <strong className="text-slate-900 dark:text-slate-200">Skill Match (40%):</strong> Evaluates overlapping competencies and verified levels (Beginner = 33%, Intermediate = 66%, Advanced = 100%).
              </p>
              <p>
                • <strong className="text-slate-900 dark:text-slate-200">Interest Match (25%):</strong> Category-driven scoring — domain-specific interests receive 2× weighting to ensure recommendations match your actual passions.
              </p>
              <p>
                • <strong className="text-slate-900 dark:text-slate-200">Academic Match (15%):</strong> Measures relevant subject scores and education level suitability.
              </p>
              <p>
                • <strong className="text-slate-900 dark:text-slate-200">Preference & Goals (20%):</strong> Aligns work style (tech vs people, analytical vs creative) and long-term targets.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
              <span>Note: Scores are indicative compatibility guides to empower informed student decision-making, not rigid constraints.</span>
            </div>

            <button
              onClick={() => setShowFormulaModal(false)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-xs shadow-md cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
