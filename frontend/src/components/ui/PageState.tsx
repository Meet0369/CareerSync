import Link from "next/link";
import type { ReactNode } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

function StateCard({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md p-8 rounded-3xl bg-white/80 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08] shadow-xl text-center">
        {children}
      </div>
    </div>
  );
}

export function Spinner({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <div
      className={`${className} border-4 border-violet-500/20 border-t-violet-600 rounded-full animate-spin`}
      aria-hidden="true"
    />
  );
}

/** Full-page loading placeholder. */
export function LoadingState({ title = "Loading...", message }: { title?: string; message?: string }) {
  return (
    <StateCard>
      <div role="status" aria-live="polite" className="flex flex-col items-center">
        <Spinner className="w-12 h-12 mb-4" />
        <h2 className="text-xl font-black text-slate-900 dark:text-white">{title}</h2>
        {message && <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{message}</p>}
      </div>
    </StateCard>
  );
}

/** Full-page error with an optional retry button. */
export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <StateCard>
      <div role="alert" className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center mb-4">
          <AlertTriangle className="w-6 h-6" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{message}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition-colors"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            Try again
          </button>
        )}
      </div>
    </StateCard>
  );
}

/** Full-page "nothing here yet" with a call to action. */
export function EmptyState({
  icon,
  title,
  message,
  actionHref,
  actionLabel,
}: {
  icon?: ReactNode;
  title: string;
  message: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <StateCard>
      {icon && (
        <div className="w-12 h-12 rounded-2xl bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center mx-auto mb-4">
          {icon}
        </div>
      )}
      <h2 className="text-xl font-bold text-slate-900 dark:text-white">{title}</h2>
      <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{message}</p>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm transition-colors"
        >
          {actionLabel}
        </Link>
      )}
    </StateCard>
  );
}

/** Inline, dismissible error banner for failures that don't replace the whole page. */
export function InlineError({ message, onDismiss }: { message: string; onDismiss?: () => void }) {
  return (
    <div
      role="alert"
      className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-400 text-sm flex items-start justify-between gap-3"
    >
      <span className="flex items-start gap-2">
        <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
        {message}
      </span>
      {onDismiss && (
        <button type="button" onClick={onDismiss} aria-label="Dismiss" className="font-bold px-1 hover:opacity-70">
          ×
        </button>
      )}
    </div>
  );
}
