"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import Logo from "@/components/common/Logo";
import AuthShowcase from "@/components/auth/AuthShowcase";
import { useGoogleSignIn } from "@/hooks/useGoogleSignIn";
import { getPostLoginRedirect } from "@/lib/config";
import {
  Sparkles,
  AlertCircle,
  Eye,
  EyeOff,
  CheckCircle2,
  Lock,
  Mail,
  User,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { register, demoLogin } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [educationLevel, setEducationLevel] = useState("Undergraduate (B.Tech/B.E. CSE/IT)");
  const [agreedTerms, setAgreedTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  // Field validation states
  const [emailTouched, setEmailTouched] = useState(false);
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Password strength calculation
  const getPasswordStrength = () => {
    if (!password) return { score: 0, label: "None", color: "bg-slate-200" };
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    if (/[A-Z]/.test(password)) score += 1;

    if (score <= 1) return { score: 1, label: "Weak", color: "bg-rose-500", text: "text-rose-500" };
    if (score === 2 || score === 3) return { score: 2, label: "Medium", color: "bg-amber-500", text: "text-amber-500" };
    return { score: 3, label: "Strong", color: "bg-emerald-500", text: "text-emerald-500" };
  };

  const strength = getPasswordStrength();
  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setEmailTouched(true);

    if (!name.trim() || name.trim().length < 2) {
      setError("Please provide your full name (minimum 2 characters).");
      return;
    }

    if (!isEmailValid) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please re-type your confirmation password.");
      return;
    }

    if (!agreedTerms) {
      setError("Please accept the Terms of Service to create your account.");
      return;
    }

    setLoading(true);
    try {
      await register(name, email, password, educationLevel);
      router.push("/assessment");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Registration failed. Please try again with a different email.");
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
    onSuccess: () => router.push(getPostLoginRedirect()),
    onError: setError,
  });

  return (
    <div className="min-h-screen pt-20 pb-16 flex items-center justify-center px-4 sm:px-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-1/4 left-1/4 w-[450px] h-[450px] bg-blue-600/10 rounded-full blur-[100px] animate-blob" style={{ animationDelay: "3s" }} />
      </div>

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <AuthShowcase
          title={
            <>
              Start your personalized{" "}
              <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                career journey.
              </span>
            </>
          }
          subtitle="Create a free account to discover careers that fit you, see which skills you're missing, and get a roadmap to close the gap."
        />

        {/* Right Side: Register Card */}
        <div className="lg:col-span-6 w-full max-w-[480px] mx-auto">
          <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-white/[0.08]">
            <div className="text-center mb-5">
              <div className="lg:hidden mb-4 flex justify-center">
                <Logo size="md" variant="brand" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Create Free Account
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                Join CareerSync to begin your career assessment
              </p>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs sm:text-sm flex items-start gap-2.5 animate-fade-in">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* 1-Click Direct Google Sign-Up Button */}
            <button
              type="button"
              disabled={loading || demoLoading || googleLoading}
              onClick={signInWithGoogle}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-slate-800 dark:text-white bg-white dark:bg-white/[0.06] hover:bg-slate-50 dark:hover:bg-white/[0.1] border border-slate-300 dark:border-white/[0.12] transition-all text-xs sm:text-sm flex items-center justify-center gap-3 cursor-pointer shadow-sm hover:shadow-md disabled:opacity-50 group mb-3.5"
            >
              {googleLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
                  <span>Connecting with Google...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                  <span>Sign Up with Google</span>
                </>
              )}
            </button>

            <div className="relative my-3.5 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-[1px] bg-slate-200 dark:bg-white/10" />
              </div>
              <span className="relative px-3 bg-white dark:bg-[#121526] text-[10px] text-slate-500 uppercase tracking-[0.18em] font-bold">
                Or Register with Email
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Sharma"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 transition-all focus:outline-none focus:ring-2 focus:ring-violet-500 shadow-sm"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400">
                    Email Address
                  </label>
                  {emailTouched && (
                    <span className="text-[10px] font-semibold">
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
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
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
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 transition-all focus:outline-none focus:ring-2 shadow-sm ${
                      emailTouched && !isEmailValid
                        ? "border-rose-400 focus:ring-rose-500"
                        : "border-slate-200 dark:border-white/[0.08] focus:ring-violet-500"
                    }`}
                  />
                </div>
              </div>

              {/* Current Education Level */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400 mb-1">
                  Education Level
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <select
                    value={educationLevel}
                    onChange={(e) => setEducationLevel(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-white/[0.08] text-xs sm:text-sm text-slate-900 dark:text-white transition-all focus:outline-none focus:ring-2 focus:ring-violet-500 shadow-sm"
                  >
                    <optgroup label="Undergraduate (UG) Programs">
                      <option value="Undergraduate (B.Tech/B.E. CSE/IT)">B.Tech / B.E. (Computer Science & IT)</option>
                      <option value="Undergraduate (B.Tech/B.E. AI & Data)">B.Tech / B.E. (AI, ML & Data Science)</option>
                      <option value="Undergraduate (B.Tech/B.E. ECE/EE/Mech)">B.Tech / B.E. (ECE / Other Engineering)</option>
                      <option value="Undergraduate (BCA)">BCA (Bachelor of Computer Applications)</option>
                      <option value="Undergraduate (B.Sc CS/IT/Data)">B.Sc (Computer Science / IT / Data Science)</option>
                      <option value="Undergraduate (B.Sc Math/Stats)">B.Sc (Mathematics / Statistics / Physics)</option>
                      <option value="Undergraduate (B.Com/BBA Analytics)">B.Com / BBA (Business Analytics & FinTech)</option>
                    </optgroup>
                    <optgroup label="Postgraduate (PG) Programs">
                      <option value="Postgraduate (M.Tech/M.E. CS/AI)">M.Tech / M.E. (Computer Science & AI)</option>
                      <option value="Postgraduate (MCA)">MCA (Master of Computer Applications)</option>
                      <option value="Postgraduate (M.Sc CS/Data Science)">M.Sc (Computer Science / Data Science)</option>
                      <option value="Postgraduate (MBA Tech/Analytics)">MBA (Technology Management & Business Analytics)</option>
                      <option value="Postgraduate (MS Computing)">MS / Postgraduate Diploma in Advanced Computing</option>
                    </optgroup>
                  </select>
                </div>
              </div>

              {/* Password with Strength Meter */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400">
                    Password
                  </label>
                  {password.length > 0 && (
                    <span className={`text-[10px] font-bold ${strength.text}`}>
                      {strength.label}
                    </span>
                  )}
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 transition-all focus:outline-none focus:ring-2 focus:ring-violet-500 shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {password.length > 0 && (
                  <div className="grid grid-cols-3 gap-1.5 mt-1.5">
                    <div className={`h-1 rounded-full ${strength.score >= 1 ? strength.color : "bg-slate-200 dark:bg-white/10"}`} />
                    <div className={`h-1 rounded-full ${strength.score >= 2 ? strength.color : "bg-slate-200 dark:bg-white/10"}`} />
                    <div className={`h-1 rounded-full ${strength.score >= 3 ? strength.color : "bg-slate-200 dark:bg-white/10"}`} />
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400">
                    Confirm Password
                  </label>
                  {confirmPassword.length > 0 && (
                    <span className="text-[10px] font-semibold">
                      {passwordsMatch ? (
                        <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Matches
                        </span>
                      ) : (
                        <span className="text-rose-500">Mismatch</span>
                      )}
                    </span>
                  )}
                </div>

                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter your password"
                    className={`w-full pl-10 pr-11 py-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.04] border text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-600 transition-all focus:outline-none focus:ring-2 shadow-sm ${
                      confirmPassword.length > 0 && !passwordsMatch
                        ? "border-rose-400 focus:ring-rose-500"
                        : "border-slate-200 dark:border-white/[0.08] focus:ring-violet-500"
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start gap-2 pt-0.5">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded border-slate-300 text-blue-600 focus:ring-violet-500 cursor-pointer"
                />
                <label htmlFor="terms" className="text-[11px] text-slate-600 dark:text-slate-400 leading-tight select-none cursor-pointer">
                  I agree to the CareerSync <Link href="/terms" className="text-blue-600 dark:text-blue-400 underline">Terms of Service</Link> and <Link href="/privacy" className="text-blue-600 dark:text-blue-400 underline">Privacy Policy</Link>.
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || demoLoading}
                className="w-full py-3.5 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 shadow-xl shadow-blue-500/25 disabled:opacity-50 transition-all text-xs sm:text-sm flex items-center justify-center gap-2 hover:shadow-blue-500/40 hover:scale-[1.01] active:scale-[0.99] cursor-pointer mt-1"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Creating Your Account...</span>
                  </>
                ) : (
                  <>
                    <span>Complete Registration</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="relative my-3.5 text-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-[1px] bg-slate-200 dark:bg-white/10" />
              </div>
              <span className="relative px-3 bg-white dark:bg-[#121526] text-[10px] text-slate-500 uppercase tracking-[0.18em] font-bold">
                Or Instant Preview
              </span>
            </div>

            {/* Instant Demo */}
            <button
              type="button"
              onClick={handleDemo}
              disabled={loading || demoLoading}
              className="w-full py-2.5 px-4 rounded-xl font-bold text-slate-800 dark:text-white bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.08] transition-all text-xs sm:text-sm flex items-center justify-center gap-2 group cursor-pointer shadow-sm"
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
                </>
              )}
            </button>

            <div className="text-center mt-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Already registered?{" "}
              <Link href="/login" className="font-bold text-violet-600 dark:text-violet-400 hover:underline">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
