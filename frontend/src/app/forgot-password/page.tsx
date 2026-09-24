"use client";

import { useState } from "react";
import Link from "next/link";
import { api } from "@/services/api";
import Logo from "@/components/common/Logo";
import { AlertCircle, ArrowLeft, CheckCircle2, KeyRound, Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [devLink, setDevLink] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    try {
      const res = await api.auth.forgotPassword(email.trim());
      setSentMessage(res.message);
      setDevLink(res.dev_reset_link ?? null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Couldn't send the reset link. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md glass-card rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div className="flex justify-center mb-5">
          <Logo size="md" variant="brand" />
        </div>
        <div className="w-12 h-12 mx-auto rounded-2xl bg-violet-100 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 flex items-center justify-center mb-4">
          <KeyRound className="w-6 h-6" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-black text-center text-slate-900 dark:text-white">Forgot your password?</h1>
        <p className="text-sm text-center text-slate-600 dark:text-slate-400 mt-1.5">
          Enter the email you signed up with and we&apos;ll send you a link to choose a new password.
        </p>

        {sentMessage ? (
          <div role="status" className="mt-6 space-y-4">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 text-emerald-800 dark:text-emerald-300 text-sm flex gap-2.5">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
              <span>{sentMessage}</span>
            </div>
            {devLink && (
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 text-sm text-amber-900 dark:text-amber-200">
                <p className="font-semibold">Development mode: email isn&apos;t set up on this server yet.</p>
                <p className="mt-1">Use this link to reset the password:</p>
                <a href={devLink} className="mt-2 inline-block font-bold text-violet-700 dark:text-violet-300 underline break-all">
                  Open reset link
                </a>
              </div>
            )}
            <p className="text-xs text-center text-slate-500 dark:text-slate-400">
              Didn&apos;t get it? Check spam, or{" "}
              <button type="button" onClick={() => setSentMessage(null)} className="font-semibold text-violet-700 dark:text-violet-300 underline">
                try again
              </button>
              .
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {error && (
              <div role="alert" className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}
            <div>
              <label htmlFor="forgot-email" className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400 mb-1">
                Email address<span className="text-rose-500 ml-0.5" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  id="forgot-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/25 disabled:opacity-60 cursor-pointer"
            >
              {loading ? "Sending link..." : "Send reset link"}
            </button>
          </form>
        )}

        <Link href="/login" className="mt-6 flex items-center justify-center gap-1.5 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-violet-700 dark:hover:text-violet-300">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
