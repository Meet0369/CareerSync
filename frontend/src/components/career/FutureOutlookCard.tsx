import { Bot, Compass, ExternalLink, ShieldCheck, TrendingUp } from "lucide-react";
import type { CareerStage, FutureOutlook } from "@/types";

const TREND_STYLES: Record<string, string> = {
  "strong growth": "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25",
  growing: "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25",
  stable: "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/25",
  shifting: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25",
};

const EXPOSURE_LABEL: Record<string, string> = {
  low: "Low automation exposure",
  medium: "Medium automation exposure",
  high: "High automation exposure",
};

/** Calendar years for horizon 0 (next 1–3 years), 1 (3–8 years) and 2 (beyond 8 years). */
function horizonYears(idx: number): string {
  const year = new Date().getFullYear();
  return [`${year}–${year + 3}`, `${year + 3}–${year + 8}`, `${year + 8} onwards`][Math.min(idx, 2)];
}

export function TrendBadge({ trend }: { trend?: string }) {
  if (!trend) return null;
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-semibold capitalize whitespace-nowrap ${
        TREND_STYLES[trend] ?? TREND_STYLES.stable
      }`}
    >
      <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
      {trend}
    </span>
  );
}

/**
 * How the career is expected to evolve over the next 1–3 years, 3–8 years and beyond 8 years,
 * plus how AI changes it. `compact` (results page) leaves out the career stages.
 */
export default function FutureOutlookCard({
  careerName,
  outlook,
  progression,
  compact = false,
}: {
  careerName: string;
  outlook: FutureOutlook;
  progression?: CareerStage[] | null;
  compact?: boolean;
}) {
  return (
    <section
      aria-label={`The future of ${careerName}`}
      className="rounded-3xl bg-white/90 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-8 space-y-6"
    >
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            The future of {careerName}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">{outlook.summary}</p>
        </div>
        <TrendBadge trend={outlook.demand_trend} />
      </header>

      {/* Timeline: next few years, medium term, long run */}
      <ol className="grid gap-4 md:grid-cols-3">
        {outlook.horizons.map((h, idx) => (
          <li key={h.period} className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-violet-700 dark:text-violet-300">
              <span className="w-6 h-6 rounded-full bg-violet-600 text-white flex items-center justify-center text-xs">{idx + 1}</span>
              {h.period}
            </span>
            <span className="block mt-1 ml-8 text-xs font-semibold text-slate-500 dark:text-slate-400">{horizonYears(idx)}</span>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{h.outlook}</p>
          </li>
        ))}
      </ol>

      {Boolean(outlook.ai_impact || outlook.future_proof_skills?.length) && (
        <div className="grid gap-4 md:grid-cols-2">
          {outlook.ai_impact && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <Bot className="w-4 h-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
                How AI changes this role
              </h3>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{outlook.ai_impact}</p>
              {outlook.automation_exposure && (
                <p className="mt-3 text-xs text-slate-600 dark:text-slate-400">
                  <strong className="text-slate-800 dark:text-slate-200">{EXPOSURE_LABEL[outlook.automation_exposure]}.</strong>{" "}
                  {outlook.automation_note}
                </p>
              )}
            </div>
          )}
          {outlook.future_proof_skills && outlook.future_proof_skills.length > 0 && (
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06]">
              <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                Skills that stay valuable
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {outlook.future_proof_skills.map((skill) => (
                  <li key={skill} className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 text-xs font-semibold">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {!compact && progression && progression.length > 0 && (
        <div>
          <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white mb-3">
            <Compass className="w-4 h-4 text-violet-600 dark:text-violet-400" aria-hidden="true" />
            Where this career can take you
          </h3>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {progression.map((stage) => (
              <li key={stage.stage} className="p-4 rounded-2xl border border-slate-200 dark:border-white/[0.06] bg-white dark:bg-white/[0.02]">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{stage.stage}</span>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">{stage.title}</p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{stage.focus}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      {outlook.sources && outlook.sources.length > 0 && (
        <footer className="pt-4 border-t border-slate-200 dark:border-white/[0.06] text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold">Sources: </span>
          {outlook.sources.map((src, i) => (
            <span key={src.url}>
              {i > 0 && " · "}
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-violet-600 dark:hover:text-violet-300 inline-flex items-center gap-0.5"
              >
                {src.title}
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </span>
          ))}
          <span className="block mt-1">Forecasts are informed estimates, not guarantees. Use them alongside your own research.</span>
        </footer>
      )}
    </section>
  );
}
