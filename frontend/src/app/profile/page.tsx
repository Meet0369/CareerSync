"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/services/api";
import type { Profile, AcademicRecord, StudentSkill, StudentInterest } from "@/types";
import {
  Check,
  X,
  Save,
  BookOpen,
  Heart,
  Zap,
  Target,
  Lightbulb,
  Plus,
  Trash2,
} from "lucide-react";

export default function ProfilePage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [academics, setAcademics] = useState<AcademicRecord[]>([]);
  const [skills, setSkills] = useState<StudentSkill[]>([]);
  const [interests, setInterests] = useState<StudentInterest[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savingAcademics, setSavingAcademics] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadProfileData = async () => {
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

      const failed = [prof, acad, skl, int].find((r) => r.status === "rejected");
      if (failed && failed.status === "rejected") {
        setError(failed.reason instanceof Error ? failed.reason.message : "Failed to load some of your profile data.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfileData();
  }, []);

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
      setSuccessMsg("Student preferences successfully saved!");
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  // Academic inline editing handlers
  const handleAddSubject = () => {
    const newRecord: AcademicRecord = {
      id: "temp_" + Date.now(),
      subject: "",
      percentage: 75,
      is_favorite: false,
      is_strong: false,
    };
    setAcademics([...academics, newRecord]);
  };

  const handleRemoveSubject = (idx: number) => {
    setAcademics(academics.filter((_, i) => i !== idx));
  };

  const handlePercentageChange = (idx: number, rawVal: string) => {
    let clean = rawVal.replace(/\D/g, "");
    if (clean.length > 1 && clean.startsWith("0")) {
      clean = clean.replace(/^0+/, "") || "0";
    }
    const num = clean === "" ? 0 : Math.max(0, Math.min(100, parseInt(clean, 10) || 0));
    const copy = [...academics];
    copy[idx] = { ...copy[idx], percentage: num };
    setAcademics(copy);
  };

  const handleSubjectNameChange = (idx: number, val: string) => {
    const copy = [...academics];
    copy[idx] = { ...copy[idx], subject: val };
    setAcademics(copy);
  };

  const handleToggleFavorite = (idx: number) => {
    const copy = [...academics];
    copy[idx] = { ...copy[idx], is_favorite: !copy[idx].is_favorite };
    setAcademics(copy);
  };

  const handleToggleStrong = (idx: number) => {
    const copy = [...academics];
    copy[idx] = { ...copy[idx], is_strong: !copy[idx].is_strong };
    setAcademics(copy);
  };

  const handleSaveAcademics = async () => {
    setSavingAcademics(true);
    setSuccessMsg(null);
    setError(null);

    const validAcademics = academics
      .filter((a) => a.subject.trim() !== "")
      .map((a) => ({
        subject: a.subject.trim(),
        percentage: Math.max(0, Math.min(100, Number(a.percentage) || 0)),
        is_favorite: a.is_favorite,
        is_strong: a.is_strong,
      }));

    try {
      const saved = await api.profile.updateAcademics(validAcademics);
      setAcademics(saved);
      setSuccessMsg("Academic records and live average updated successfully!");
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to update academic records.");
    } finally {
      setSavingAcademics(false);
    }
  };

  // Dynamic live calculated average
  // Subjects without a score don't count towards the average
  const scoredAcademics = academics.filter((a) => typeof a.percentage === "number");
  const avgAcademicScore = scoredAcademics.length > 0
    ? Math.round(scoredAcademics.reduce((acc, a) => acc + (a.percentage ?? 0), 0) / scoredAcademics.length)
    : null;

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-24 px-4 text-center flex flex-col items-center justify-center">
        <div className="max-w-md mx-auto p-10 rounded-3xl glass-card border border-slate-200/80 dark:border-white/[0.08] shadow-2xl">
          <div className="relative w-14 h-14 mx-auto mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-violet-500/20 animate-ping" />
            <div className="w-14 h-14 rounded-full border-4 border-violet-500/30 border-t-cyan-500 animate-spin" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Loading Student Profile</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Retrieving authenticated student credentials, skills, and academic records...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 max-w-5xl mx-auto space-y-10 relative">
      {/* Background Aurora Orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" />
      <div className="absolute top-60 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" style={{ animationDelay: "3s" }} />

      {/* Header Profile Badge Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-violet-600 via-pink-600 to-cyan-500 text-white font-black text-3xl flex items-center justify-center shadow-xl shadow-violet-600/30 ring-4 ring-violet-500/20 flex-shrink-0">
              {user?.name?.charAt(0) || "S"}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {user?.name || "Student Profile"}
                </h1>
                {user?.is_demo && (
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-300">
                    Demo account
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 font-mono">{user?.email}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-300">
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

          {/* Quick Metrics Bar: Dynamically updates with real-time average */}
          <div className="flex items-center gap-3 self-stretch sm:self-center">
            {avgAcademicScore !== null && (
              <div className="px-4 py-3 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/5 border border-cyan-500/20 text-center flex-1 sm:flex-initial">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  Academic average
                </span>
                <span className="text-xl font-black text-cyan-600 dark:text-cyan-400 animate-scale-in">
                  {avgAcademicScore}%
                </span>
              </div>
            )}
            <div className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] text-center flex-1 sm:flex-initial">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">Skills</span>
              <span className="text-xl font-black text-violet-600 dark:text-violet-400">{skills.length}</span>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] text-center flex-1 sm:flex-initial">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">Interests</span>
              <span className="text-xl font-black text-pink-600 dark:text-pink-400">{interests.length}</span>
            </div>
          </div>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-300 text-xs sm:text-sm font-semibold flex items-center gap-3 animate-fade-in">
          <Check className="w-5 h-5 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-300 text-xs sm:text-sm font-semibold flex items-center gap-3 animate-fade-in">
          <X className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* ─── Academic records (editable, clamped to 0–100) ─── */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/[0.06]">
          <div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-indigo-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Academic Performance Records
              </h2>
              {avgAcademicScore !== null && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400">
                  Calculated Average: {avgAcademicScore}%
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Add or modify your subject percentages (0–100%). Your profile average recalculates automatically.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-auto">
            <button
              type="button"
              onClick={handleAddSubject}
              className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.1] text-slate-700 dark:text-slate-200 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Subject</span>
            </button>

            <button
              type="button"
              onClick={handleSaveAcademics}
              disabled={savingAcademics}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white font-bold text-xs shadow-md shadow-blue-500/25 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {savingAcademics ? (
                <>
                  <div className="w-3 h-3 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Records</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Subjects Grid */}
        <div className="space-y-3">
          {academics.map((a, idx) => (
            <div
              key={a.id || idx}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-3.5 rounded-2xl bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200/70 dark:border-white/[0.06] hover:border-indigo-500/30 transition-all"
            >
              <input
                type="text"
                value={a.subject}
                onChange={(e) => handleSubjectNameChange(idx, e.target.value)}
                placeholder="Subject Name (e.g. Mathematics)"
                className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
              />

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-semibold">Score:</span>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={3}
                  value={a.percentage}
                  onChange={(e) => handlePercentageChange(idx, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowUp") {
                      e.preventDefault();
                      handlePercentageChange(idx, String(Math.min(100, (Number(a.percentage) || 0) + 1)));
                    } else if (e.key === "ArrowDown") {
                      e.preventDefault();
                      handlePercentageChange(idx, String(Math.max(0, (Number(a.percentage) || 0) - 1)));
                    }
                  }}
                  className="w-20 px-3 py-2 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-xs sm:text-sm text-center font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
                />
                <span className="text-xs text-slate-500 font-bold">%</span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleToggleFavorite(idx)}
                  className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    a.is_favorite
                      ? "bg-pink-500/15 border-pink-500/30 text-pink-600 dark:text-pink-300"
                      : "bg-white dark:bg-white/[0.03] border-slate-200 dark:border-white/[0.06] text-slate-500 hover:text-slate-600"
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${a.is_favorite ? "fill-pink-500 text-pink-500" : ""}`} />
                  <span>Fav</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleStrong(idx)}
                  className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                    a.is_strong
                      ? "bg-cyan-500/15 border-cyan-500/30 text-cyan-600 dark:text-cyan-300"
                      : "bg-white dark:bg-white/[0.03] border-slate-200 dark:border-white/[0.06] text-slate-500 hover:text-slate-600"
                  }`}
                >
                  <Zap className={`w-3.5 h-3.5 ${a.is_strong ? "fill-cyan-500 text-cyan-500" : ""}`} />
                  <span>Strong</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleRemoveSubject(idx)}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors cursor-pointer ml-1"
                  title="Remove subject"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {academics.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-500 border border-dashed border-slate-200 dark:border-white/10 rounded-2xl">
              No academic records recorded yet. Click &quot;Add Subject&quot; above to add your coursework.
            </div>
          )}
        </div>
      </div>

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
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-violet-600/30 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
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
              Education Level (UG / PG Only)
            </label>
            <select
              value={profile?.education_level || "Undergraduate (B.Tech/B.E. CSE/IT)"}
              onChange={(e) => setProfile(profile ? { ...profile, education_level: e.target.value } : null)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all shadow-sm"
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

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Stream / Degree Major
            </label>
            <input
              type="text"
              value={profile?.stream || ""}
              onChange={(e) => setProfile(profile ? { ...profile, stream: e.target.value } : null)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all shadow-sm"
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
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all shadow-sm"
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
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all shadow-sm"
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
            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all shadow-sm"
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
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all shadow-sm"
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
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/80 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all shadow-sm"
            />
          </div>
        </div>
      </form>

      {/* Current Skills & Interests Bento */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Skills */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-violet-500" />
              <span>Assessed Skills ({skills.length})</span>
            </h3>
            <span className="text-xs font-bold text-violet-600 dark:text-violet-400">Database Records</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <div
                key={s.id}
                className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] hover:border-violet-500/30 transition-all flex items-center gap-2"
              >
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">{s.skill_name}</span>
                <span className="text-xs font-bold uppercase px-1.5 py-0.5 rounded-md bg-violet-500/15 text-violet-600 dark:text-violet-300">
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
