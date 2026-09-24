import type { ReactNode } from "react";
import { Check, ClipboardList, Target, Map, MessageSquare } from "lucide-react";
import Logo from "@/components/common/Logo";

const STEPS = [
  { icon: ClipboardList, title: "Take the assessment", desc: "Skills, interests, grades and goals in under 10 minutes" },
  { icon: Target, title: "See your matches", desc: "Careers from every field ranked, with a clear score breakdown" },
  { icon: Map, title: "Follow a roadmap", desc: "Month-by-month milestones and learning resources" },
  { icon: MessageSquare, title: "Ask the AI mentor", desc: "Guidance that knows your profile and goals" },
];

/** Left-hand panel shared by the login and register pages (desktop only). */
export default function AuthShowcase({ title, subtitle }: { title: ReactNode; subtitle: string }) {
  return (
    <div className="hidden lg:flex lg:col-span-6 flex-col justify-center space-y-6 pr-4">
      <div>
        <Logo size="lg" variant="brand" className="mb-4" />
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
          {title}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2.5 leading-relaxed">{subtitle}</p>
      </div>

      <ol className="space-y-3">
        {STEPS.map((step, idx) => {
          const Icon = step.icon;
          return (
            <li
              key={step.title}
              className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/70 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] shadow-sm"
            >
              <div className="w-9 h-9 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                  <span className="text-slate-500 dark:text-slate-400 mr-1.5">{idx + 1}.</span>
                  {step.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{step.desc}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" aria-hidden="true" />
        Free for students. Your profile is only used to personalize your recommendations.
      </p>
    </div>
  );
}
