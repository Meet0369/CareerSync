"use client";

import { useState } from "react";
import Link from "next/link";
import { Star, Check, ArrowRight, MessageSquare } from "lucide-react";

const categories = [
  "Recommendation Accuracy",
  "Career Navigator Experience",
  "Roadmap & Curricula",
  "UI & Design Aesthetics",
  "New Feature Idea",
];

export default function FeedbackPage() {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [category, setCategory] = useState("Recommendation Accuracy");
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setSubmitted(true);
  };

  const getRatingLabel = (score: number) => {
    switch (score) {
      case 5: return "Exceptional Experience (5/5)";
      case 4: return "Very Good (4/5)";
      case 3: return "Average (3/5)";
      case 2: return "Needs Improvement (2/5)";
      default: return "Poor Experience (1/5)";
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 max-w-xl mx-auto relative flex flex-col justify-center">
      {/* Background Aurora Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" />

      <div className="glass-card rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden">
        {submitted ? (
          <div className="text-center py-6 space-y-5 animate-scale-in">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-emerald-500 to-cyan-500 text-white font-black text-3xl flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/30">
              <Check className="w-10 h-10" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Thank You for Your Feedback!
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-md mx-auto">
              Your valuable input helps us continuously refine the CareerSync recommendation algorithms, benchmark accuracy, and student experience.
            </p>
            <div className="pt-4">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-purple-600/30 transition-all"
              >
                <span>Return to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-7">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-300 text-xs font-semibold">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Continuous Improvement</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Share Your Feedback
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                How has CareerSync supported your career and skill trajectory?
              </p>
            </div>

            {/* Star Rating */}
            <div className="text-center py-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                Overall Experience Rating
              </label>
              <div className="flex items-center justify-center gap-3">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = (hoverRating !== null ? hoverRating : rating) >= star;
                  return (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(null)}
                      onClick={() => setRating(star)}
                      className="p-1 transition-all duration-200 transform hover:scale-125 focus:outline-none cursor-pointer"
                    >
                      <Star
                        className={`w-7 h-7 sm:w-8 sm:h-8 transition-colors ${
                          active
                            ? "fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]"
                            : "text-slate-300 dark:text-slate-600 hover:text-slate-400"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] font-semibold text-purple-600 dark:text-purple-300 mt-3 block">
                {getRatingLabel(rating)}
              </span>
            </div>

            {/* Category Select */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                Feedback Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all cursor-pointer ${
                      category === cat
                        ? "bg-purple-600 text-white shadow-md shadow-purple-600/30 border border-purple-500"
                        : "bg-slate-100 dark:bg-white/[0.03] text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/[0.06] border border-slate-200 dark:border-white/[0.06]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  Your Suggestions & Observations
                </label>
                <span className="text-[10px] text-slate-400 dark:text-slate-500">{feedback.length}/500</span>
              </div>
              <textarea
                required
                rows={4}
                maxLength={500}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Let us know how your recommendations feel or any feature you'd love to see next..."
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all resize-none shadow-sm"
              />
            </div>

            <button
              type="submit"
              disabled={!feedback.trim()}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 hover:opacity-95 disabled:opacity-50 text-white font-bold text-xs sm:text-sm shadow-xl shadow-purple-600/30 transition-all cursor-pointer"
            >
              Submit Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
