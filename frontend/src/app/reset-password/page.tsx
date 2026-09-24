"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { api } from "@/services/api";
import Logo from "@/components/common/Logo";
import { AlertCircle, CheckCircle2, Eye, EyeOff, LockKeyhole } from "lucide-react";

// useSearchParams needs a Suspense boundary so the page can still be pre-rendered
export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}

function ResetPasswordForm() {
  const token = useSearchParams().get("token") ?? "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password.length < 8) return setError("Your new password needs at least 8 characters.");
    if (password !== confirm) return setError("The two passwords don't match.");
    setLoading(true);
    try {
      const res = await api.auth.resetPassword(token, password);
      setDone(res.message);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Couldn't reset the password. Please request a new link.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full pl-4 pr-11 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500";

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md glass-card rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div className="flex justify-center mb-5">
          <Logo size="md" variant="brand" />
        </div>
        <div className="w-12 h-12 mx-auto rounded-2xl bg-violet-100 dark:bg-violet-500/15 text-violet-700 dark:text-violet-300 flex items-center justify-center mb-4">
          <LockKeyhole className="w-6 h-6" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-black text-center text-slate-900 dark:text-white">Choose a new password</h1>

        {!token ? (
          <div role="alert" className="mt-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300 text-sm">
            This reset link is incomplete. Please open the link from your email again, or{" "}
            <Link href="/forgot-password" className="font-bold underline">request a new one</Link>.
          </div>
        ) : done ? (
          <div role="status" className="mt-6 space-y-5">
            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/25 text-emerald-800 dark:text-emerald-300 text-sm flex gap-2.5">
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" aria-hidden="true" />
              <span>{done}</span>
            </div>
            <Link href="/login" className="block w-full text-center py-3 rounded-xl font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/25">
              Sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {error && (
              <div role="alert" className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {error}
                  {/expired|invalid/i.test(error) && (
                    <>
                      {" "}
                      <Link href="/forgot-password" className="font-bold underline">Request a new link</Link>.
                    </>
                  )}
                </span>
              </div>
            )}
            <div>
              <label htmlFor="new-password" className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400 mb-1">
                New password<span className="text-rose-500 ml-0.5" aria-hidden="true">*</span>
              </label>
              <div className="relative">
                <input id="new-password" type={show ? "text" : "password"} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="At least 8 characters" className={inputClass} />
                <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
                  {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="confirm-password" className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400 mb-1">
                Confirm new password<span className="text-rose-500 ml-0.5" aria-hidden="true">*</span>
              </label>
              <input id="confirm-password" type={show ? "text" : "password"} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Re-enter the new password" className={inputClass} />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/25 disabled:opacity-60 cursor-pointer">
              {loading ? "Saving..." : "Reset password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
