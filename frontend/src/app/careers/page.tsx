"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/services/api";
import { useApiData } from "@/hooks/useApiData";
import { ErrorState } from "@/components/ui/PageState";
import { useAuth } from "@/contexts/AuthContext";
import type { Career, CareerMatch } from "@/types";
import { Search, X, ArrowRight, Compass, Sparkles, CheckCircle2 } from "lucide-react";

const CATEGORIES = [
  "All",
  "Engineering",
  "Data & Analytics",
  "Cloud & DevOps",
  "Cybersecurity",
  "Design & Creative",
  "Business & Management",
  "Research & Education",
];

const CATEGORY_GRADIENTS: { [key: string]: string } = {
  "All": "from-violet-600 to-blue-600",
  "Engineering": "from-blue-600 to-cyan-500",
  "Data & Analytics": "from-violet-500 to-rose-500",
  "Cloud & DevOps": "from-cyan-500 to-emerald-500",
  "Cybersecurity": "from-red-500 to-amber-500",
  "Design & Creative": "from-rose-500 to-orange-500",
  "Business & Management": "from-amber-500 to-yellow-500",
  "Research & Education": "from-emerald-500 to-teal-500",
};

export default function CareersExplorerPage() {
  const { user, demoLogin } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Guests only see the catalogue; signed-in students also get their match scores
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
  const careers = data?.careers ?? [];
  const matches = data?.matches ?? {};

  // Pre-fill the search from links like /careers?q=Cloud
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the URL after hydration
    if (q) setSearchQuery(q);
  }, []);

  const matchesCategory = (c: Career, cat: string) => {
    if (cat === "All") return true;
    const name = (c.name || "").toLowerCase();
    const cCat = (c.category || "").toLowerCase();

    if (cat === "Engineering") {
      return cCat.includes("technology") || name.includes("engineer") || name.includes("developer");
    }
    if (cat === "Data & Analytics") {
      return cCat.includes("data") || name.includes("data") || name.includes("analyst") || name.includes("scientist");
    }
    if (cat === "Cloud & DevOps") {
      return name.includes("cloud") || name.includes("devops");
    }
    if (cat === "Cybersecurity") {
      return name.includes("security") || name.includes("cyber");
    }
    if (cat === "Design & Creative") {
      return cCat.includes("design") || name.includes("designer") || name.includes("marketer");
    }
    if (cat === "Business & Management") {
      return cCat.includes("business") || name.includes("product") || name.includes("entrepreneur") || cCat.includes("management");
    }
    if (cat === "Research & Education") {
      return cCat.includes("research") || cCat.includes("education") || name.includes("teacher") || name.includes("researcher");
    }
    return cCat.includes(cat.toLowerCase());
  };

  const filteredCareers = careers.filter((c) => {
    const isCategoryMatch = matchesCategory(c, selectedCategory);

    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false) ||
      (c.required_skills?.some((s) => {
        const skillName = typeof s === "string" ? s : s.skill;
        return skillName?.toLowerCase().includes(searchQuery.toLowerCase());
      }) ?? false);

    return isCategoryMatch && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 max-w-7xl mx-auto transition-colors duration-300">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 animate-fade-in-up">
        <span className="text-xs font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 inline-flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5" />
          <span>Career Directory & Knowledge Base</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-4 tracking-tight">
          Explore Career{" "}
          <span className="gradient-text">Opportunities</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
          Discover high-impact roles across modern tech, engineering, data science, product design, and business management.
        </p>

        {/* Guest Discovery Banner */}
        {!user && (
          <div className="mt-6 p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-500/10 border border-blue-200/80 dark:border-blue-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600/10 text-blue-600 dark:text-cyan-400 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  Browsing as Guest Visitor
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Explore full role benchmarks. Activate demo student mode to calculate real-time compatibility scores.
                </p>
              </div>
            </div>
            <button
              onClick={demoLogin}
              className="w-full sm:w-auto px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs shadow-sm transition-all whitespace-nowrap flex items-center justify-center gap-1.5 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>1-Click Demo Mode</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Search Bar */}
        <div className="mt-6 relative max-w-xl mx-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by career title, skill (e.g. Python, SQL), or keyword..."
            className="w-full px-5 py-3.5 pl-12 pr-10 rounded-2xl bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-violet-500/50 shadow-sm"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-4" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-4 top-3.5 text-slate-400 hover:text-slate-700 dark:hover:text-white p-1 rounded-full hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none justify-start sm:justify-center">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
              selectedCategory === cat
                ? `bg-gradient-to-r ${CATEGORY_GRADIENTS[cat] || "from-violet-600 to-blue-600"} text-white shadow-md shadow-violet-500/20`
                : "bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Career Cards Grid */}
      {error ? (
        <ErrorState title="Couldn't load careers" message={error} onRetry={reload} />
      ) : loading ? (
        <div className="text-center py-20">
          <div className="w-12 h-12 border-4 border-violet-500/20 border-t-violet-600 rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-slate-500">Loading careers from knowledge base...</p>
        </div>
      ) : filteredCareers.length === 0 ? (
        <div className="text-center py-16 p-8 rounded-3xl bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] max-w-md mx-auto shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-white/5 flex items-center justify-center mx-auto mb-3 text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">No matching careers found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Try searching for a different skill or select another category filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCareers.map((career) => {
            const matchScore = matches[career.id];
            return (
              <div
                key={career.id}
                className="rounded-3xl p-6 flex flex-col justify-between bg-white/85 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-violet-500/40 transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] text-slate-600 dark:text-slate-400">
                      {career.category}
                    </span>

                    {matchScore !== undefined ? (
                      <span className="text-xs font-black px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                        <span>{Math.round(matchScore)}% Match</span>
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-blue-700 dark:text-cyan-400 flex items-center gap-1">
                        <span>Verified Role</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-300 transition-colors duration-200">
                    {career.name}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {career.description}
                  </p>

                  {/* Skills Tags */}
                  {career.required_skills && career.required_skills.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {career.required_skills.slice(0, 4).map((skillItem, idx) => {
                        const skillName = typeof skillItem === "string" ? skillItem : skillItem.skill;
                        return (
                          <span
                            key={idx}
                            className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.06] text-slate-600 dark:text-slate-400"
                          >
                            {skillName}
                          </span>
                        );
                      })}
                      {career.required_skills.length > 4 && (
                        <span className="text-[10px] font-semibold px-2 py-1 text-slate-400">
                          +{career.required_skills.length - 4} more
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Bottom Actions */}
                <div className="mt-6 pt-4 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between">
                  <Link
                    href={`/careers/${career.id}`}
                    className="text-xs font-bold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 flex items-center gap-1.5 transition-colors group-hover:translate-x-0.5"
                  >
                    <span>View Role Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <Link
                    href={`/skill-gap?career_id=${career.id}`}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.08] hover:border-violet-500/30 text-slate-700 dark:text-slate-300 text-xs transition-all shadow-sm"
                  >
                    Analyze Skill Gap
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
