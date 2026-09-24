"use client";

import { use, useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";
import { useAuth } from "@/contexts/AuthContext";
import { useApiData } from "@/hooks/useApiData";
import FutureOutlookCard, { TrendBadge } from "@/components/career/FutureOutlookCard";
import ResourceLink from "@/components/career/ResourceLink";
import { LoadingState, ErrorState, InlineError } from "@/components/ui/PageState";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Map,
  BarChart3,
  Target,
  Briefcase,
  Check,
  GraduationCap,
  Compass,
} from "lucide-react";

export default function CareerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { user } = useAuth();
  const fetchCareer = useCallback(() => api.career.get(resolvedParams.id), [resolvedParams.id]);
  const { data: career, loading, error, reload } = useApiData(fetchCareer, "Failed to load career details.");
  const [generatingRoadmap, setGeneratingRoadmap] = useState(false);
  const [roadmapError, setRoadmapError] = useState<string | null>(null);

  const handleGenerateRoadmap = async () => {
    if (!career) return;
    if (!user) {
      router.push(`/login?redirect=${encodeURIComponent(`/careers/${career.id}`)}`);
      return;
    }
    setGeneratingRoadmap(true);
    setRoadmapError(null);
    try {
      await api.roadmap.generate(career.id);
      router.push("/roadmap");
    } catch (err: unknown) {
      setRoadmapError(err instanceof Error ? err.message : "Failed to generate roadmap.");
      setGeneratingRoadmap(false);
    }
  };

  if (loading) {
    return <LoadingState title="Loading career profile" />;
  }

  if (error && !(error.toLowerCase().includes("not found"))) {
    return <ErrorState title="Couldn't load this career" message={error} onRetry={reload} />;
  }

  if (error || !career) {
    return (
      <div className="min-h-screen pt-16 pb-24 px-4 text-center flex flex-col items-center justify-center">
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
    <div className="min-h-screen pt-8 pb-24 px-4 sm:px-6 max-w-6xl mx-auto space-y-10 relative transition-colors duration-300">
      {roadmapError && <InlineError message={roadmapError} onDismiss={() => setRoadmapError(null)} />}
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
                {[career.field, career.category].filter(Boolean).join(" · ")}
              </span>
              <TrendBadge trend={career.future_outlook?.demand_trend} />
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              {career.name}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {career.description}
            </p>

            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {career.average_salary_range && (
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Typical salary (India)</dt>
                  <dd className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{career.average_salary_range}</dd>
                </div>
              )}
              {career.work_style && (
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Work style</dt>
                  <dd className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 capitalize">{career.work_style}</dd>
                </div>
              )}
              {career.roadmap_template && career.roadmap_template.length > 0 && (
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Roadmap</dt>
                  <dd className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{career.roadmap_template.length} steps</dd>
                </div>
              )}
            </dl>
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
              href={`/mentor?ask=${encodeURIComponent(`What does it really take to become a ${career.name}, and is it a good fit for me?`)}`}
              className="w-full py-2.5 px-5 rounded-2xl hover:bg-violet-50 dark:hover:bg-violet-500/10 text-violet-700 dark:text-violet-300 font-semibold text-sm transition-all text-center flex items-center justify-center gap-1.5"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>Ask the AI mentor about this role</span>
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
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Level employers expect</span>
          </div>

          <div className="space-y-4">
            {career.required_skills && career.required_skills.length > 0 ? (
              career.required_skills.map((skillItem, i) => {
                const skillName = typeof skillItem === "string" ? skillItem : skillItem.skill;
                const level = typeof skillItem === "object" && skillItem.level ? skillItem.level : 75;

                return (
                  <div key={i} className="p-3.5 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.04]">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-bold text-slate-900 dark:text-white">{skillName}</span>
                      <span className="text-violet-700 dark:text-violet-300 font-semibold">{level}%</span>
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
              <p className="text-xs text-slate-500">Standard core competencies required.</p>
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
              <li className="text-slate-500">Details coming soon.</li>
            )}
          </ul>
        </div>
      </div>

      {career.future_outlook && (
        <FutureOutlookCard careerName={career.name} outlook={career.future_outlook} progression={career.career_progression} />
      )}

      {/* Suggested Learning Curriculum Preview */}      {/* Suggested Learning Curriculum Preview */}
      {career.roadmap_template && career.roadmap_template.length > 0 && (
        <div className="bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200/80 dark:border-white/[0.06]">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Map className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                <span>Learning roadmap preview</span>
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                The standard path. Generate your roadmap to get it adjusted to your current skills.
              </p>
            </div>
            <button
              onClick={handleGenerateRoadmap}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-violet-50 dark:bg-violet-600/30 hover:bg-violet-100 dark:hover:bg-violet-600/50 border border-violet-200 dark:border-violet-500/30 text-violet-700 dark:text-violet-300 text-xs font-bold transition-all cursor-pointer"
            >
              <span>Personalize this roadmap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {career.roadmap_template.map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50/70 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/[0.05] hover:border-violet-500/30 transition-all flex items-start gap-4"
              >
                <span className="w-7 h-7 rounded-xl bg-gradient-to-tr from-violet-600 to-pink-600 text-white font-black text-xs flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{step.title}</h3>
                    {step.duration && (
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-white/[0.05] text-slate-600 dark:text-slate-300">
                        {step.duration}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">{step.description}</p>
                  {step.resources && step.resources.length > 0 && (
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {step.resources.slice(0, 2).map((res) => (
                        <ResourceLink key={res.url} resource={res} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {(career.projects?.length || career.related_careers?.length) ? (
        <div className="grid gap-8 md:grid-cols-2">
          {career.projects && career.projects.length > 0 && (
            <section className="bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Portfolio project ideas</h2>
              <ul className="space-y-3">
                {career.projects.map((proj) => (
                  <li key={proj.title} className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{proj.title}</h3>
                      <span className="text-xs font-semibold capitalize text-slate-500 dark:text-slate-400">{proj.difficulty}</span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{proj.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {career.related_careers && career.related_careers.length > 0 && (
            <section className="bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] rounded-3xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Related careers</h2>
              <ul className="flex flex-wrap gap-2">
                {career.related_careers.map((name) => (
                  <li key={name}>
                    <Link
                      href={`/careers?q=${encodeURIComponent(name)}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-sm font-semibold text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-500/20"
                    >
                      {name}
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      ) : null}
    </div>
  );
}
