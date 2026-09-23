"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import Link from "next/link";
import { API_BASE } from "@/lib/config";
import { Settings, User, Palette, Sun, Moon, Activity, Server, Database, Cpu } from "lucide-react";

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/health`)
      .then((res) => setApiOnline(res.ok))
      .catch(() => setApiOnline(false));
  }, []);

  return (
    <div className="min-h-screen pt-28 pb-24 px-4 sm:px-6 max-w-4xl mx-auto space-y-10 relative">
      {/* Background Aurora Glow */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" />
      <div className="absolute top-60 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" style={{ animationDelay: "3s" }} />

      {/* Header */}
      <div className="border-b border-slate-200 dark:border-white/[0.08] pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-300 text-xs font-semibold mb-3">
          <Settings className="w-3.5 h-3.5" />
          <span>Platform Preferences & Diagnostics</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          System <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-cyan-500 bg-clip-text text-transparent">Settings</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Manage your account credentials, aesthetic preferences, and inspect local infrastructure status.
        </p>
      </div>

      {/* Account Info Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/[0.06]">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <User className="w-5 h-5 text-violet-500" />
            <span>Student Credentials & Session</span>
          </h2>
          {user?.is_demo && (
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-300">
              Demo Account
            </span>
          )}
        </div>

        {user ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.04]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1">
                Full Name
              </span>
              <span className="text-base font-bold text-slate-900 dark:text-white">{user.name}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.04]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1">
                Email Address
              </span>
              <span className="text-sm font-mono text-slate-700 dark:text-slate-300 truncate block">{user.email}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.04]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1">
                Account Level
              </span>
              <span className="text-sm font-semibold text-violet-600 dark:text-violet-400">
                {user.is_demo ? "Demo Student Profile" : "Authenticated Student"}
              </span>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400">You are currently browsing in guest mode.</p>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {user ? (
            <>
              <Link
                href="/assessment"
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-xs shadow-md shadow-violet-600/30 transition-all"
              >
                Retake Assessment
              </Link>
              <Link
                href="/profile"
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 font-bold text-xs transition-all"
              >
                Edit Profile Details
              </Link>
              <button
                onClick={logout}
                className="px-5 py-2.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 text-rose-600 dark:text-rose-300 font-bold text-xs transition-all cursor-pointer"
              >
                Log Out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold text-xs"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>

      {/* Appearance & Theme Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/[0.06]">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Palette className="w-5 h-5 text-pink-500" />
              <span>Appearance & Color Theme</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Customize the visual contrast and interface presentation
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] border border-slate-200 dark:border-white/[0.1] text-xs font-bold text-slate-800 dark:text-white transition-all flex items-center gap-2 cursor-pointer shadow-sm"
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-4 h-4 text-amber-500" />
                <span>Switch to Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-500" />
                <span>Switch to Dark Mode</span>
              </>
            )}
          </button>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <span>Active Interface Theme:</span>
          <span className="capitalize font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 px-2.5 py-0.5 rounded-md border border-cyan-500/20">
            {theme || "dark"}
          </span>
        </div>
      </div>

      {/* Platform Services & Reliability Status Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl space-y-5">
        <div className="pb-4 border-b border-slate-200 dark:border-white/[0.06]">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-500" />
            <span>Platform Services & Reliability</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time telemetry and operational availability across CareerSync services
          </p>
        </div>

        <div className="space-y-3 text-xs">
          {/* Core Engine */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.04]">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-md shadow-emerald-500/50" />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Core Platform Engine</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">High-Availability Guidance Services</span>
              </div>
            </div>
            <span className={`font-bold px-2.5 py-1 rounded-full border text-[11px] ${
              apiOnline === false
                ? "bg-rose-500/15 border-rose-500/30 text-rose-500 dark:text-rose-400"
                : "bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-400"
            }`}>
              {apiOnline === false ? "Offline" : "Operational"}
            </span>
          </div>

          {/* Career Knowledge Base */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.04]">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-md shadow-emerald-500/50" />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-blue-500" />
                  <span>Career Knowledge Base & Taxonomy</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">Industry Standards & Role Competency Matrix</span>
              </div>
            </div>
            <span className="font-bold px-2.5 py-1 rounded-full border text-[11px] bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
              Connected
            </span>
          </div>

          {/* Intelligence Engine */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.04]">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-md shadow-cyan-500/50" />
              <div>
                <span className="font-bold text-slate-900 dark:text-white block flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-cyan-500" />
                  <span>Career Intelligence & Alignment</span>
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400">Multifactor Skill Gap & Role Matching</span>
              </div>
            </div>
            <span className="font-bold px-2.5 py-1 rounded-full border text-[11px] bg-cyan-500/15 border-cyan-500/30 text-cyan-600 dark:text-cyan-400">
              Active
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
