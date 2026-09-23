"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/services/api";
import type { Profile, AcademicRecord, StudentSkill, StudentInterest } from "@/types";
import { Check, X, Save, BookOpen, Heart, Zap, Target, Lightbulb, Sparkles, GraduationCap } from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [academics, setAcademics] = useState<AcademicRecord[]>([]);
  const [skills, setSkills] = useState<StudentSkill[]>([]);
  const [interests, setInterests] = useState<StudentInterest[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    setLoading(true);
    try {
      const [prof, acad, skl, int] = await Promise.allSettled([
        api.profile.get(),
        api.profile.getAcademics(),
        api.profile.getSkills(),
        api.profile.getInterests(),
      ]);

      if (prof.status === "fulfilled") setProfile(prof.value);
      if (acad.status === "fulfilled") setAcademics(acad.value);
      if (skl.status === "fulfilled") setSkills(skl.value);
      if (int.status === "fulfilled") setInterests(int.value);
    } catch (err: unknown) {
      setError("Failed to load profile data.");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    setSuccessMsg(null);
    setError(null);

    try {
      const updated = await api.profile.update({
        education_level: profile.education_level,
        stream: profile.stream,
        location: profile.location,
        academic_summary: profile.academic_summary,
        preferred_work_style: profile.preferred_work_style,
        preferred_industry: profile.preferred_industry,
        higher_study_plans: profile.higher_study_plans,
        short_term_goals: profile.short_term_goals,
        long_term_goals: profile.long_term_goals,
      });
      setProfile(updated);
      setSuccessMsg("Profile successfully updated!");
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-4 text-center flex flex-col items-center justify-center">
        <div className="max-w-md mx-auto p-10 rounded-3xl glass-card border border-slate-200/80 dark:border-white/[0.08] shadow-2xl">
          <div className="relative w-14 h-14 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-purple-500/20 animate-ping" />
            <div className="w-14 h-14 rounded-full border-4 border-purple-500/30 border-t-cyan-500 animate-spin" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Loading Student Profile</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Retrieving authenticated student credentials, skills, and academic records...
          </p>
        </div>
      </div>
    );
  }

  const avgAcademicScore = academics.length > 0
    ? Math.round(academics.reduce((acc, a) => acc + (a.percentage || 0), 0) / academics.length)
    : null;

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 max-w-5xl mx-auto space-y-10 relative">
      {/* Background Aurora Orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" />
      <div className="absolute top-60 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" style={{ animationDelay: "3s" }} />

      {/* Header Profile Badge Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-purple-600 via-pink-600 to-cyan-500 text-white font-black text-3xl flex items-center justify-center shadow-xl shadow-purple-600/30 ring-4 ring-purple-500/20 flex-shrink-0">
              {user?.name?.charAt(0) || "S"}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {user?.name || "Student Profile"}
                </h1>
                {user?.is_demo && (
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-300">
                    Verified Demo Student
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-mono">{user?.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-300">
                  {profile?.education_level || user?.education_level || "Undergraduate"}
                </span>
                {profile?.stream && (
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    • {profile.stream}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex items-center gap-3 self-stretch sm:self-center">
            {avgAcademicScore !== null && (
              <div className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] text-center flex-1 sm:flex-initial">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">Avg Score</span>
                <span className="text-xl font-black text-cyan-600 dark:text-cyan-400">{avgAcademicScore}%</span>
              </div>
            )}
            <div className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] text-center flex-1 sm:flex-initial">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">Skills</span>
              <span className="text-xl font-black text-purple-600 dark:text-purple-400">{skills.length}</span>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] text-center flex-1 sm:flex-initial">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">Interests</span>
              <span className="text-xl font-black text-pink-600 dark:text-pink-400">{interests.length}</span>
            </div>
          </div>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-300 text-xs sm:text-sm font-semibold flex items-center gap-3">
          <Check className="w-5 h-5 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-300 text-xs sm:text-sm font-semibold flex items-center gap-3">
          <X className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Edit Profile Form */}
      <form
        onSubmit={handleSaveProfile}
        className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl space-y-8"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/[0.06]">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Student Details & Preferences</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              These attributes configure your personalized career compatibility recommendations
            </p>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-purple-600/30 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {saving ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Education Level
            </label>
            <input
              type="text"
              value={profile?.education_level || ""}
              onChange={(e) => setProfile(profile ? { ...profile, education_level: e.target.value } : null)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Stream / Degree Major
            </label>
            <input
              type="text"
              value={profile?.stream || ""}
              onChange={(e) => setProfile(profile ? { ...profile, stream: e.target.value } : null)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Location / City
            </label>
            <input
              type="text"
              value={profile?.location || ""}
              onChange={(e) => setProfile(profile ? { ...profile, location: e.target.value } : null)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Preferred Work Style
            </label>
            <input
              type="text"
              value={profile?.preferred_work_style || ""}
              placeholder="e.g., Remote, Hybrid, Collaborative"
              onChange={(e) => setProfile(profile ? { ...profile, preferred_work_style: e.target.value } : null)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Academic Summary & Background
          </label>
          <textarea
            rows={2}
            value={profile?.academic_summary || ""}
            placeholder="Brief description of coursework and projects..."
            onChange={(e) => setProfile(profile ? { ...profile, academic_summary: e.target.value } : null)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm"
          />
        </div>

        {/* Ambitions & Goals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-slate-200 dark:border-white/[0.06]">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Short-Term Goals (Next 1-2 Years)
            </label>
            <textarea
              rows={2}
              value={profile?.short_term_goals || ""}
              placeholder="e.g., Land a Software Engineering internship..."
              onChange={(e) => setProfile(profile ? { ...profile, short_term_goals: e.target.value } : null)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Long-Term Goals (3-5 Years)
            </label>
            <textarea
              rows={2}
              value={profile?.long_term_goals || ""}
              placeholder="e.g., Become a Senior Full-Stack Architect or Founder..."
              onChange={(e) => setProfile(profile ? { ...profile, long_term_goals: e.target.value } : null)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all shadow-sm"
            />
          </div>
        </div>
      </form>

      {/* Academic Performance Grid */}
      {academics.length > 0 && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-500" />
              <span>Academic Performance Records</span>
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">{academics.length} Subjects Assessed</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {academics.map((a) => (
              <div
                key={a.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.05] hover:border-purple-500/30 transition-all group"
              >
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate group-hover:text-purple-600 dark:group-hover:text-white transition-colors">
                  {a.subject}
                </div>
                <div className="text-2xl font-black bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent mt-1">
                  {a.percentage}%
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {a.is_favorite && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-600 dark:text-pink-300 border border-pink-500/20 flex items-center gap-1">
                      <Heart className="w-2.5 h-2.5 fill-pink-500 text-pink-500" />
                      <span>Fav</span>
                    </span>
                  )}
                  {a.is_strong && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-300 border border-cyan-500/20 flex items-center gap-1">
                      <Zap className="w-2.5 h-2.5 fill-cyan-500 text-cyan-500" />
                      <span>Strong</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Current Skills & Interests Bento */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Skills */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-purple-500" />
              <span>Assessed Skills ({skills.length})</span>
            </h3>
            <span className="text-xs font-bold text-purple-600 dark:text-purple-400">Database Records</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <div
                key={s.id}
                className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] hover:border-purple-500/30 transition-all flex items-center gap-2"
              >
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{s.skill_name}</span>
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded-md bg-purple-500/15 text-purple-600 dark:text-purple-300">
                  {s.proficiency_level}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interests */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-pink-500" />
              <span>Assessed Interests ({interests.length})</span>
            </h3>
            <span className="text-xs font-bold text-pink-600 dark:text-pink-400">Database Records</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {interests.map((int) => (
              <span
                key={int.id}
                className="px-3 py-1.5 rounded-xl bg-pink-500/10 border border-pink-500/20 text-pink-600 dark:text-pink-300 text-xs font-semibold"
              >
                {int.interest_name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
