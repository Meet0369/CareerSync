"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useState } from "react";
import { Settings, Sun, Moon, LogOut, UserPlus } from "lucide-react";

import Logo from "@/components/common/Logo";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const publicLinks = [
    { href: "/", label: "Home" },
    { href: "/careers", label: "Careers" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/about", label: "About" },
    { href: "/feedback", label: "Feedback" },
  ];

  const authLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/results", label: "My Matches" },
    { href: "/skill-gap", label: "Skill Gaps" },
    { href: "/roadmap", label: "Roadmap" },
    { href: "/mentor", label: "AI Mentor" },
    { href: "/careers", label: "Careers" },
  ];

  const links = user ? authLinks : publicLinks;

  return (
    <nav aria-label="Main" className="fixed top-0 left-0 right-0 z-50 bg-white/85 dark:bg-[#0a0c14]/85 backdrop-blur-2xl border-b border-slate-200/80 dark:border-white/[0.08] transition-colors duration-300">
      {/* Subtle top glow line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo with Official Image Asset */}
          <Logo href={user ? "/dashboard" : "/"} size="md" variant="brand" />

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? "text-violet-600 dark:text-white font-bold bg-violet-50/80 dark:bg-white/[0.06]"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-white/[0.04]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-4 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-cyan-500" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Dark/Light Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.08] transition-all duration-200 cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-white/10"
              aria-label="Toggle color theme"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-violet-600" aria-hidden="true" />
              )}
            </button>

            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/profile"
                  title={`Signed in as ${user.email}`}
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-all duration-200"
                >
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-violet-600 to-blue-600 text-white flex items-center justify-center text-xs font-black shadow-sm shadow-violet-500/20">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 hidden sm:inline">
                    {user.name.split(" ")[0]}
                  </span>
                </Link>

                <Link
                  href="/settings"
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-all hidden sm:flex items-center justify-center"
                  title="Settings"
                  aria-label="Settings"
                >
                  <Settings className="w-4 h-4" />
                </Link>

                {/* Each tab keeps its own session, so a second account opens in a new tab */}
                <a
                  href="/login"
                  target="_blank"
                  rel="noopener"
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-all hidden sm:flex items-center justify-center"
                  title="Use another account in a new tab"
                  aria-label="Use another account in a new tab"
                >
                  <UserPlus className="w-4 h-4" />
                </a>

                <button
                  onClick={logout}
                  className="p-2 sm:px-3 sm:py-1.5 text-xs font-semibold text-slate-500 hover:text-rose-500 dark:hover:text-rose-400 transition-colors flex items-center gap-1.5 cursor-pointer"
                  title="Log out"
                >
                  <LogOut className="w-3.5 h-3.5 sm:hidden" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="px-3.5 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className="relative px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-violet-600 to-blue-600 rounded-xl shadow-md shadow-violet-500/20 hover:shadow-violet-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                  Sign Up Free
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.06] transition-all cursor-pointer"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                {mobileOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div id="mobile-nav" className="lg:hidden pb-4 border-t border-slate-200/80 dark:border-white/[0.06] mt-2 pt-3 space-y-1 animate-fade-in">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={`block px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                  pathname === link.href
                    ? "bg-violet-50 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400 font-bold"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/[0.04]"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {user && (
              <div className="pt-2 border-t border-slate-200/80 dark:border-white/[0.06] flex items-center justify-between mt-2">
                <div className="flex gap-2">
                  <Link
                    href="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  >
                    Profile
                  </Link>
                  <Link
                    href="/settings"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  >
                    Settings
                  </Link>
                  <a
                    href="/login"
                    target="_blank"
                    rel="noopener"
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  >
                    Add account
                  </a>
                </div>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    logout();
                  }}
                  className="px-3 py-1.5 rounded-lg text-sm font-semibold text-rose-500 hover:text-rose-600 dark:text-rose-400 flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
