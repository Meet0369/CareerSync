"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, Check, ArrowRight, MessageSquare, AlertCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/services/api";

const categories = [
  "Recommendation Accuracy",
  "AI Mentor",
  "Roadmaps & Resources",
  "Design & Usability",
  "New Feature Idea",
  "Account / Sign-in Help",
];

const MAX_LENGTH = 1000;

const RATING_LABELS: Record<number, string> = {
  1: "Poor",
  2: "Needs improvement",
  3: "Average",
  4: "Very good",
  5: "Excellent",
};

export default function FeedbackPage() {
  const { user } = useAuth();
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [category, setCategory] = useState(categories[0]);
  const [feedback, setFeedback] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setError(null);
    setSubmitting(true);
    try {
      await api.feedback.submit({
        rating,
        category,
        message: feedback.trim(),
        contact_email: contactEmail.trim() || undefined,
      });
      setSubmitted(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Couldn't send your feedback. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const shownRating = hoverRating ?? rating;

  return (
    <div className="min-h-screen pt-16 pb-24 px-4 sm:px-6 max-w-xl mx-auto relative flex flex-col justify-center">
      <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        {submitted ? (
          <div className="text-center py-6 space-y-5 animate-scale-in" role="status">
            <div className="w-16 h-16 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
              <Check className="w-8 h-8" aria-hidden="true" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Thanks for your feedback!</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md mx-auto">
              We read every message.{" "}
              {contactEmail || user ? "If you asked for help, we'll reply by email." : "It helps us improve CareerSync for everyone."}
            </p>
            <Link
              href={user ? "/dashboard" : "/"}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm shadow-lg shadow-violet-600/25 transition-colors"
            >
              <span>{user ? "Back to dashboard" : "Back to home"}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-7">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-300 text-xs font-semibold">
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Feedback & Support</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Share your feedback
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Tell us what&apos;s working, what isn&apos;t, or ask for help with your account.
              </p>
            </div>

            {error && (
              <div role="alert" className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-sm flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <fieldset className="text-center">
              <legend className="w-full text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Overall experience
              </legend>
              <div className="flex items-center justify-center gap-2" role="radiogroup" onMouseLeave={() => setHoverRating(null)}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    role="radio"
                    aria-checked={rating === star}
                    aria-label={`${star} star${star > 1 ? "s" : ""}: ${RATING_LABELS[star]}`}
                    onMouseEnter={() => setHoverRating(star)}
                    onClick={() => setRating(star)}
                    className="p-1 rounded-lg transition-transform hover:scale-110"
                  >
                    <Star
                      aria-hidden="true"
                      className={`w-8 h-8 transition-colors ${
                        shownRating >= star ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-600"
                      }`}
                    />
                  </button>
                ))}
              </div>
              <span className="text-sm font-semibold text-violet-600 dark:text-violet-300 mt-2 block" aria-live="polite">
                {RATING_LABELS[shownRating]} ({shownRating}/5)
              </span>
            </fieldset>

            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                Topic
              </legend>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={category === cat}
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${
                      category === cat
                        ? "bg-violet-600 text-white border border-violet-500"
                        : "bg-slate-100 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/[0.06] border border-slate-200 dark:border-white/[0.06]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="feedback-message" className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Your message
                </label>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {feedback.length}/{MAX_LENGTH}
                </span>
              </div>
              <textarea
                id="feedback-message"
                required
                rows={5}
                maxLength={MAX_LENGTH}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="How do your recommendations feel? What would you like to see next?"
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
              />
            </div>

            {!user && (
              <div>
                <label htmlFor="feedback-email" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Email <span className="normal-case font-normal">(optional, if you&apos;d like a reply)</span>
                </label>
                <input
                  id="feedback-email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={!feedback.trim() || submitting}
              className="w-full py-3.5 px-5 rounded-2xl bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-violet-600/25 transition-colors"
            >
              {submitting ? "Sending..." : "Send feedback"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
