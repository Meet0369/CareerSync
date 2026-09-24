"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import Logo from "@/components/common/Logo";
import AuthShowcase from "@/components/auth/AuthShowcase";
import { useGoogleSignIn } from "@/hooks/useGoogleSignIn";
import { getPostLoginRedirect } from "@/lib/config";
import { destinationAfterSignIn } from "@/lib/postSignIn";
import { consumeExpiredFlag } from "@/lib/session";
import {
  Sparkles,
  AlertCircle,
  Info,
  Eye,
  EyeOff,
  CheckCircle2,
  Lock,
  Mail,
  ArrowRight,
  X,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { user, login, demoLogin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);

  // Explain the redirect when this tab's session ran out (the flag lives in sessionStorage)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (consumeExpiredFlag()) setSessionExpired(true);
  }, []);

  // Client validation
  const [emailTouched, setEmailTouched] = useState(false);
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setEmailTouched(true);

    if (!isEmailValid) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);
    try {
      await login(email, password, rememberMe);
      // New students go straight to the assessment; returning ones to their dashboard
      router.push(await destinationAfterSignIn());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Invalid credentials. Please check your email and password.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemo = async () => {
    setError(null);
    setDemoLoading(true);
    try {
      await demoLogin();
      router.push(getPostLoginRedirect());
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load demo profile.");
    } finally {
      setDemoLoading(false);
    }
  };

  const { signInWithGoogle, googleLoading } = useGoogleSignIn({
    onSuccess: async () => router.push(await destinationAfterSignIn()),
    onError: setError,
  });

  return (
    <div className="min-h-screen pt-20 pb-16 flex items-center justify-center px-4 sm:px-6 relative overflow-hidden">
      {/* Dynamic Background Glow Orbs */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-violet-600/10 rounded-full blur-[100px] animate-blob" style={{ animationDelay: "3s" }} />
      </div>

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <AuthShowcase
          title={
            <>
              Turn your skills into a{" "}
              <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                clear career plan.
              </span>
            </>
          }
          subtitle="Sign in to pick up where you left off: your matches, skill gaps and roadmap are saved to your profile."
        />

        {/* Right Side: Elevated Auth Card */}
        <div className="lg:col-span-6 w-full max-w-[440px] mx-auto">
          <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-white/[0.08]">
            {/* Header */}
            <div className="text-center mb-6">
              <div className="lg:hidden mb-4 flex justify-center">
                <Logo size="md" variant="brand" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Welcome Back
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5">
                Sign in to sync your profile and access your career roadmap
              </p>
            </div>

            {sessionExpired && !error && (
              <div role="status" className="mb-5 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-amber-800 dark:text-amber-300 text-xs sm:text-sm flex items-start gap-2.5">
                <Info className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>Your session expired. Please sign in again to continue.</span>
              </div>
            )}

            {user && (
              <div role="status" className="mb-5 p-3.5 rounded-2xl bg-violet-500/10 border border-violet-500/20 text-violet-800 dark:text-violet-200 text-xs sm:text-sm flex items-start gap-2.5">
                <Info className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  You&apos;re already signed in as <strong>{user.email}</strong>.{" "}
                  <Link href="/dashboard" className="font-semibold underline">
                    Go to your dashboard
                  </Link>{" "}
                  or sign in with a different account below.
                </span>
              </div>
            )}

            {/* Error Banner */}
            {error && (
              <div role="alert" className="mb-5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs sm:text-sm flex items-start gap-2.5 animate-fade-in">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* 1-Click Direct Google Sign-In Button (Hero placement) */}
            <button
              type="button"
              disabled={loading || demoLoading || googleLoading}
              onClick={signInWithGoogle}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-slate-800 dark:text-white bg-white dark:bg-white/[0.06] hover:bg-slate-50 dark:hover:bg-white/[0.1] border border-slate-300 dark:border-white/[0.12] transition-all text-xs sm:text-sm flex items-center justify-center gap-3 cursor-pointer shadow-sm hover:shadow-md disabled:opacity-50 group mb-4"
            >
              {googleLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
                  <span>Connecting to Google...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </button>

            {/* Divider */}
            <div className="relative my-4 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-[1px] bg-slate-200 dark:bg-white/10" />
              </div>
              <span className="relative px-3 bg-white dark:bg-[#121526] text-xs text-slate-500 uppercase tracking-[0.18em] font-bold">
                Or Sign In with Email
              </span>
            </div>

            {/* Standard Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Input with Format Feedback */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400">
                    Email Address
                  </label>
                  {emailTouched && (
                    <span className="text-xs font-semibold">
                      {isEmailValid ? (
                        <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Valid
                        </span>
                      ) : (
                        <span className="text-rose-500">Invalid format</span>
                      )}
                    </span>
                  )}
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (!emailTouched) setEmailTouched(true);
                    }}
                    onBlur={() => setEmailTouched(true)}
                    placeholder="student@example.com"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 transition-all focus:outline-none focus:ring-2 shadow-sm ${
                      emailTouched && !isEmailValid
                        ? "border-rose-400 focus:ring-rose-500"
                        : "border-slate-200 dark:border-white/[0.08] focus:ring-violet-500"
                    }`}
                  />
                </div>
              </div>

              {/* Password Input with Visibility Toggle */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForgotPassword(true);
                    }}
                    className="text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your account password"
                    className="w-full pl-10 pr-11 py-3 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 transition-all focus:outline-none focus:ring-2 focus:ring-violet-500 shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember Me Toggle */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  id="remember-me"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-violet-500 cursor-pointer"
                />
                <label htmlFor="remember-me" className="text-xs text-slate-600 dark:text-slate-400 select-none cursor-pointer">
                  Remember this device for 30 days
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || demoLoading}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 shadow-xl shadow-blue-500/25 disabled:opacity-50 transition-all text-xs sm:text-sm flex items-center justify-center gap-2 hover:shadow-blue-500/40 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to CareerSync</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Instant Demo Preview Divider */}
            <div className="relative my-4 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-[1px] bg-slate-200 dark:bg-white/10" />
              </div>
              <span className="relative px-3 bg-white dark:bg-[#121526] text-xs text-slate-500 uppercase tracking-[0.18em] font-bold">
                Or Instant Preview
              </span>
            </div>

            {/* 1-Click Instant Demo Button */}
            <button
              type="button"
              onClick={handleDemo}
              disabled={loading || demoLoading}
              className="w-full py-3 px-4 rounded-xl font-bold text-slate-800 dark:text-white bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.08] transition-all text-xs sm:text-sm flex items-center justify-center gap-2 group cursor-pointer shadow-sm"
            >
              {demoLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
                  <span>Loading Demo Profile...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform" />
                  <span>Explore Demo as <strong>Atmiya Patel</strong></span>
                  <span className="text-xs bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold px-2 py-0.5 rounded-full ml-1">
                    1-Click
                  </span>
                </>
              )}
            </button>

            {/* Switch to Register */}
            <div className="text-center mt-5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              New to CareerSync?{" "}
              <Link href="/register" className="font-bold text-violet-600 dark:text-violet-400 hover:underline">
                Create an account free
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot password: no email reset backend yet, so point to support */}
      {showForgotPassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
          <div role="dialog" aria-modal="true" aria-labelledby="forgot-title" className="relative w-full max-w-md bg-white dark:bg-[#111422] rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-white/[0.1] animate-scale-in">
            <button
              onClick={() => setShowForgotPassword(false)}
              aria-label="Close"
              className="absolute top-5 right-5 p-1.5 rounded-full text-slate-500 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
              <Lock className="w-5 h-5" />
            </div>

            <h3 id="forgot-title" className="text-xl font-bold text-slate-900 dark:text-white">
              Forgot your password?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
              Email password reset isn&apos;t available yet. If you signed up with Google, use{" "}
              <strong>Continue with Google</strong>. Otherwise, send us a message and we&apos;ll help you get back in.
            </p>
            <div className="mt-5 flex flex-col sm:flex-row gap-2">
              <Link
                href="/feedback"
                className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm text-center"
              >
                Contact support
              </Link>
              <button
                type="button"
                onClick={() => setShowForgotPassword(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-white/[0.1] text-slate-700 dark:text-slate-200 font-bold text-sm"
              >
                Back to sign in
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
