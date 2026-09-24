"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { api } from "@/services/api";
import { useApiData } from "@/hooks/useApiData";
import { ErrorState, Spinner } from "@/components/ui/PageState";
import { TrendBadge } from "@/components/career/FutureOutlookCard";
import { useAuth } from "@/contexts/AuthContext";
import type { Career, CareerMatch } from "@/types";
import { FIELD_ORDER } from "@/lib/fields";
import { Search, X, ArrowRight, Compass, Wallet, Clock } from "lucide-react";

type SortKey = "match" | "name" | "growth";

// Higher = stronger outlook, used for "Best outlook" sorting
const TREND_RANK: Record<string, number> = { "strong growth": 3, growing: 2, stable: 1, shifting: 0 };

function skillName(item: NonNullable<Career["required_skills"]>[number]) {
  return typeof item === "string" ? item : item.skill;
}

function roadmapMonths(career: Career): number | null {
  const steps = career.roadmap_template ?? [];
  if (steps.length === 0) return null;
  let months = 0;
  for (const step of steps) {
    const text = (step.duration ?? "").toLowerCase();
    const amount = parseFloat(text) || 1;
    months += text.includes("week") ? amount / 4.345 : amount;
  }
  return Math.max(1, Math.round(months));
}

// useSearchParams needs a Suspense boundary so the rest of the page can still be pre-rendered
export default function CareersExplorerPage() {
  return (
    <Suspense fallback={null}>
      <CareersExplorer />
    </Suspense>
  );
}

function CareersExplorer() {
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const [selectedField, setSelectedField] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("match");

  // Guests see the catalogue; signed-in students also get their match scores
  const fetchExplorer = useCallback(async () => {
    const [careers, recommendations] = await Promise.all([
      api.career.list(),
      user ? api.career.getRecommendations().catch(() => [] as CareerMatch[]) : Promise.resolve([] as CareerMatch[]),
    ]);
    const matches: { [careerId: string]: number } = {};
    recommendations.forEach((m) => {
      matches[m.career_id] = m.match_percentage;
    });
    return { careers, matches };
  }, [user]);
  const { data, loading, error, reload } = useApiData(fetchExplorer, "Failed to load careers.");
  const careers = useMemo(() => data?.careers ?? [], [data]);
  const matches = useMemo(() => data?.matches ?? {}, [data]);
  const hasMatches = Object.keys(matches).length > 0;

  // Pre-fill the search or field from links like /careers?q=Cloud or /careers?field=Healthcare%20%26%20Life%20Sciences
  // Re-applied whenever the URL changes, e.g. a footer field link while already on this page
  useEffect(() => {
    const q = searchParams.get("q");
    const field = searchParams.get("field");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing filters from the URL
    if (q) setSearchQuery(q);
    if (field) setSelectedField(field);
  }, [searchParams]);

  // Broad fields in a fixed order, each with how many careers it has
  const fields = useMemo(() => {
    const counts = new Map<string, number>();
    careers.forEach((c) => c.field && counts.set(c.field, (counts.get(c.field) ?? 0) + 1));
    const known = FIELD_ORDER.filter((f) => counts.has(f));
    const extra = [...counts.keys()].filter((f) => !FIELD_ORDER.includes(f)).sort();
    return [
      { name: "All", count: careers.length },
      ...[...known, ...extra].map((f) => ({ name: f, count: counts.get(f) ?? 0 })),
    ];
  }, [careers]);

  const visibleCareers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = careers.filter((c) => {
      if (selectedField !== "All" && c.field !== selectedField) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        (c.description?.toLowerCase().includes(q) ?? false) ||
        (c.category?.toLowerCase().includes(q) ?? false) ||
        (c.field?.toLowerCase().includes(q) ?? false) ||
        (c.required_skills?.some((s) => skillName(s)?.toLowerCase().includes(q)) ?? false)
      );
    });
    const effectiveSort = sortBy === "match" && !hasMatches ? "name" : sortBy;
    return [...filtered].sort((a, b) => {
      if (effectiveSort === "match") return (matches[b.id] ?? -1) - (matches[a.id] ?? -1);
      if (effectiveSort === "growth") {
        return (TREND_RANK[b.future_outlook?.demand_trend ?? ""] ?? -1) - (TREND_RANK[a.future_outlook?.demand_trend ?? ""] ?? -1);
      }
      return a.name.localeCompare(b.name);
    });
  }, [careers, matches, hasMatches, selectedField, searchQuery, sortBy]);

  return (
    <div className="min-h-screen pt-10 pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 inline-flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {careers.length || ""} career paths{fields.length > 1 ? ` across ${fields.length - 1} fields` : ""}
          </span>
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white mt-4 tracking-tight">
          Explore <span className="gradient-text">careers</span>
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
          Careers for every stream: technology, commerce, healthcare, engineering, law, design, media, education and
          more. See what each role involves, the skills it needs, typical salaries in India, how it&apos;s likely to
          change over the next decade, and a step-by-step roadmap to get there.
        </p>

        {!user && (
          <p className="mt-5 text-sm text-slate-600 dark:text-slate-400">
            <Link href="/register" className="font-semibold text-violet-700 dark:text-violet-300 hover:underline">
              Create a free account
            </Link>{" "}
            and take the assessment to see how well you match each career.
          </p>
        )}

        {/* Search */}
        <div className="mt-6 relative max-w-xl mx-auto">
          <label htmlFor="career-search" className="sr-only">
            Search careers
          </label>
          <input
            id="career-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by career, skill (e.g. Excel, Design, Python) or keyword"
            className="w-full px-5 py-3.5 pl-12 pr-10 rounded-2xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] text-base text-slate-900 dark:text-white placeholder-slate-400 shadow-sm"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 dark:hover:text-white p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by field">
          {fields.map((f) => (
            <button
              key={f.name}
              type="button"
              aria-pressed={selectedField === f.name}
              onClick={() => setSelectedField(f.name)}
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                selectedField === f.name
                  ? "bg-violet-600 text-white shadow-sm"
                  : "bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {f.name}
              <span className={`ml-1.5 text-xs ${selectedField === f.name ? "text-violet-100" : "text-slate-500 dark:text-slate-400"}`}>
                {f.count}
              </span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-shrink-0 self-end">
          <label htmlFor="career-sort" className="text-sm text-slate-600 dark:text-slate-400">
            Sort by
          </label>
          <select
            id="career-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/[0.1] text-sm font-semibold text-slate-900 dark:text-white"
          >
            {hasMatches && <option value="match">Best match for me</option>}
            <option value="growth">Best outlook</option>
            <option value="name">Name (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {error ? (
        <ErrorState title="Couldn't load careers" message={error} onRetry={reload} />
      ) : loading ? (
        <div role="status" className="flex flex-col items-center py-20 text-sm text-slate-500">
          <Spinner className="w-10 h-10 mb-3" />
          Loading careers...
        </div>
      ) : visibleCareers.length === 0 ? (
        <div className="text-center py-16 px-8 rounded-3xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] max-w-md mx-auto">
          <Search className="w-8 h-8 text-slate-500 mx-auto mb-3" aria-hidden="true" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">No careers match that search</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Try a different skill or clear the filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setSelectedField("All");
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCareers.map((career) => {
            const matchScore = matches[career.id];
            const months = roadmapMonths(career);
            return (
              <li key={career.id}>
                <article className="relative h-full rounded-3xl p-6 flex flex-col bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-violet-400 dark:hover:border-violet-500/40 transition-all duration-300 group">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {[career.field, career.category].filter(Boolean).join(" · ")}
                    </span>
                    {matchScore !== undefined && (
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-violet-600 text-white whitespace-nowrap">
                        {Math.round(matchScore)}% match
                      </span>
                    )}
                  </div>

                  <h2 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-violet-700 dark:group-hover:text-violet-300 transition-colors">
                    {/* Whole card is clickable via this stretched link */}
                    <Link href={`/careers/${career.id}`} className="after:absolute after:inset-0 after:rounded-3xl">
                      {career.name}
                    </Link>
                  </h2>

                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">{career.description}</p>

                  <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                    {career.average_salary_range && (
                      <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                        <Wallet className="w-4 h-4 text-slate-500" aria-hidden="true" />
                        <dt className="sr-only">Typical salary</dt>
                        <dd className="font-semibold">{career.average_salary_range}</dd>
                      </div>
                    )}
                    {months && (
                      <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                        <Clock className="w-4 h-4 text-slate-500" aria-hidden="true" />
                        <dt className="sr-only">Roadmap length</dt>
                        <dd>~{months} month roadmap</dd>
                      </div>
                    )}
                  </dl>

                  {career.required_skills && career.required_skills.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Key skills">
                      {career.required_skills.slice(0, 4).map((s) => (
                        <li
                          key={skillName(s)}
                          className="text-xs font-medium px-2 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300"
                        >
                          {skillName(s)}
                        </li>
                      ))}
                      {career.required_skills.length > 4 && (
                        <li className="text-xs font-medium px-2 py-1 text-slate-500">+{career.required_skills.length - 4} more</li>
                      )}
                    </ul>
                  )}

                  <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                    <TrendBadge trend={career.future_outlook?.demand_trend} />
                    <span className="ml-auto text-sm font-semibold text-violet-700 dark:text-violet-300 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      View details
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
