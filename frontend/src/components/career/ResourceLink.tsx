import { BookOpen, Code2, ExternalLink, FileText, GraduationCap, PlayCircle } from "lucide-react";
import type { LearningResource } from "@/types";

const TYPE_ICONS: Record<string, typeof BookOpen> = {
  course: GraduationCap,
  docs: FileText,
  book: BookOpen,
  practice: Code2,
  video: PlayCircle,
};

const COST_STYLES: Record<string, string> = {
  free: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20",
  "free to audit": "bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/20",
  paid: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20",
};

/** A learning resource with its provider, type and cost, opening in a new tab. */
export default function ResourceLink({ resource }: { resource: LearningResource }) {
  const Icon = TYPE_ICONS[resource.type] ?? ExternalLink;
  const cost = resource.cost?.toLowerCase();
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group min-w-0 flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] hover:border-violet-400 dark:hover:border-violet-500/50 transition-colors"
    >
      <span className="w-8 h-8 rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-300 flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white group-hover:text-violet-700 dark:group-hover:text-violet-300">
          <span className="truncate">{resource.title}</span>
          <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 opacity-60" aria-hidden="true" />
        </span>
        <span className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
          {resource.provider && <span>{resource.provider}</span>}
          {resource.type && <span className="capitalize">· {resource.type}</span>}
          {cost && (
            <span className={`px-1.5 py-0.5 rounded-md border font-semibold capitalize ${COST_STYLES[cost] ?? COST_STYLES.paid}`}>
              {resource.cost}
            </span>
          )}
        </span>
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
