"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";
import type { Career } from "@/types";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Map,
  BarChart3,
  MessageSquare,
  Target,
  Briefcase,
  Check,
  GraduationCap,
  Compass,
} from "lucide-react";

export default function CareerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [career, setCareer] = useState<Career | null>(null);
  const [loading, setLoading] = useState(true);
  const [generatingRoadmap, setGeneratingRoadmap] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadCareer();
  }, [resolvedParams.id]);

  const loadCareer = async () => {
    setLoading(true);
    try {
      const data = await api.career.get(resolvedParams.id);
      setCareer(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load career details.");
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRoadmap = async () => {
    if (!career) return;
    setGeneratingRoadmap(true);
    try {
      await api.roadmap.generate(career.id);
      router.push("/roadmap");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to generate roadmap.");
      setGeneratingRoadmap(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-4 text-center flex flex-col items-center justify-center">
        <div className="max-w-md mx-auto p-10 rounded-3xl bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] shadow-xl">
          <div className="w-12 h-12 border-4 border-violet-500/20 border-t-violet-600 rounded-full animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Loading Career Profile</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Fetching market competencies, salary benchmarks, and roadmap sequence...
          </p>
        </div>
      </div>
    );
  }

  if (error || !career) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-4 text-center flex flex-col items-center justify-center">
        <div className="max-w-md mx-auto p-10 rounded-3xl bg-white/80 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] shadow-xl">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 dark:bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto mb-4 border border-rose-200 dark:border-rose-500/20">
            <Search className="w-8 h-8" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Career Not Found</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
            The requested career profile could not be located in our database.
          </p>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-xs shadow-md transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Career Explorer</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-10 relative transition-colors duration-300">
      {/* Back Button */}
      <Link
        href="/careers"
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-cyan-400 transition-colors group"
      >
        <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Career Explorer</span>
      </Link>

      {/* Hero Header Card */}
      <div className="bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
          <div className="space-y-4 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-500/15 border border-violet-200 dark:border-violet-500/30 text-violet-700 dark:text-violet-300">
                {career.category}
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                High Market Demand
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              {career.name}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {career.description}
            </p>
          </div>

          {/* Action Button Panel */}
          <div className="flex flex-col gap-3 flex-shrink-0 w-full lg:w-72">
            <button
              type="button"
              disabled={generatingRoadmap}
              onClick={handleGenerateRoadmap}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-violet-500/25 transition-all text-center flex items-center justify-center gap-2 group cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              {generatingRoadmap ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Generating Pathway...</span>
                </>
              ) : (
                <>
                  <Map className="w-4 h-4" />
                  <span>Generate Roadmap</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>

            <Link
              href={`/skill-gap?career_id=${career.id}`}
              className="w-full py-3 px-5 rounded-2xl bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.08] text-slate-800 dark:text-slate-200 font-bold text-xs sm:text-sm transition-all text-center flex items-center justify-center gap-2"
            >
              <BarChart3 className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <span>Analyze My Skill Gap</span>
            </Link>

            <Link
              href="/mentor"
              className="w-full py-2.5 px-5 rounded-2xl hover:bg-blue-50 dark:hover:bg-blue-500/10 text-blue-600 dark:text-cyan-400 font-semibold text-xs transition-all text-center flex items-center justify-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Consult Career Navigator about this role</span>
            </Link>
          </div>
        </div>

        {/* Education & Path Overview Row */}
        {career.education_requirements && (
          <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-white/[0.06] flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
            <GraduationCap className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            <span className="font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">Recommended Education:</span>
            <span className="text-slate-800 dark:text-slate-200 font-medium">
              {Array.isArray(career.education_requirements)
                ? career.education_requirements.join(" • ")
                : career.education_requirements}
            </span>
          </div>
        )}
      </div>

      {/* Two-Column Bento Layout: Skills & Responsibilities */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Core Required Skills */}
        <div className="bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/80 dark:border-white/[0.06]">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-violet-600 dark:text-violet-400" />
              <span>Required Competencies</span>
            </h2>
            <span className="text-[11px] font-bold text-violet-700 dark:text-violet-400 bg-violet-100 dark:bg-violet-500/10 px-2.5 py-0.5 rounded-full border border-violet-200 dark:border-violet-500/20">
              Market Benchmarks
            </span>
          </div>

          <div className="space-y-4">
            {career.required_skills && career.required_skills.length > 0 ? (
              career.required_skills.map((skillItem: any, i: number) => {
                const skillName = typeof skillItem === "string" ? skillItem : skillItem.skill;
                const level = typeof skillItem === "object" && skillItem.level ? skillItem.level : 75;

                return (
                  <div key={i} className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.04]">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-slate-900 dark:text-white">{skillName}</span>
                      <span className="text-cyan-600 dark:text-cyan-400 font-semibold">{level}% Target Proficiency</span>
                    </div>
                    <div className="w-full bg-slate-200 dark:bg-slate-900/80 h-2 rounded-full overflow-hidden border border-slate-300/60 dark:border-white/[0.04]">
                      <div
                        className="bg-gradient-to-r from-violet-600 to-cyan-500 h-full rounded-full transition-all"
                        style={{ width: `${level}%` }}
                      />
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-xs text-slate-400">Standard core competencies required.</p>
            )}
          </div>
        </div>

        {/* What You Do / Responsibilities */}
        <div className="bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/80 dark:border-white/[0.06]">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>Typical Daily Responsibilities</span>
            </h2>
            <span className="text-[11px] font-bold text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-500/10 px-2.5 py-0.5 rounded-full border border-cyan-200 dark:border-cyan-500/20">
              Role Scope
            </span>
          </div>

          <ul className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {career.responsibilities && career.responsibilities.length > 0 ? (
              career.responsibilities.map((resp: string, i: number) => (
                <li key={i} className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 dark:bg-white/[0.01] border border-slate-200/60 dark:border-white/[0.03]">
                  <span className="w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-400 text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{resp}</span>
                </li>
              ))
            ) : (
              <>
                <li className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 dark:bg-white/[0.01] border border-slate-200/60 dark:border-white/[0.03]">
                  <span className="w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-400 text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Collaborate with product and cross-functional technical teams</span>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 dark:bg-white/[0.01] border border-slate-200/60 dark:border-white/[0.03]">
                  <span className="w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-400 text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Architect and implement robust, scalable systems and features</span>
                </li>
                <li className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50/70 dark:bg-white/[0.01] border border-slate-200/60 dark:border-white/[0.03]">
                  <span className="w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-500/20 text-violet-700 dark:text-violet-400 text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>Conduct code reviews, mentor juniors, and stay updated with modern standards</span>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      {/* Suggested Learning Curriculum Preview */}
      {career.roadmap_template && career.roadmap_template.length > 0 && (
        <div className="bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/80 dark:border-white/[0.06]">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Map className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span>Curriculum & Milestone Preview</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Standard progression path synthesized by the CareerSync Engine
              </p>
            </div>
            <button
              onClick={handleGenerateRoadmap}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-50 dark:bg-violet-600/30 hover:bg-violet-100 dark:hover:bg-violet-600/50 border border-violet-200 dark:border-violet-500/30 text-violet-700 dark:text-violet-300 text-xs font-bold transition-all cursor-pointer"
            >
              <span>Personalize this Curriculum</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {career.roadmap_template.map((step: any, idx: number) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.05] hover:border-violet-500/30 transition-all flex items-start gap-4"
              >
                <span className="w-7 h-7 rounded-xl bg-gradient-to-tr from-violet-600 to-pink-600 text-white font-black text-xs flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
