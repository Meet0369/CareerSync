"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/common/Logo";
import { ArrowUp } from "lucide-react";

const FOOTER_COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Platform",
    links: [
      { href: "/assessment", label: "Career Assessment" },
      { href: "/results", label: "My Recommendations" },
      { href: "/skill-gap", label: "Skill Gap Analysis" },
      { href: "/roadmap", label: "Learning Roadmaps" },
      { href: "/resume", label: "Resume Builder" },
      { href: "/mentor", label: "AI Career Mentor" },
      { href: "/careers", label: "Explore Careers" },
    ],
  },
  {
    title: "Career Fields",
    links: [
      { href: "/careers?field=Technology%20%26%20IT", label: "Technology & IT" },
      { href: "/careers?field=Finance%20%26%20Commerce", label: "Finance & Commerce" },
      { href: "/careers?field=Healthcare%20%26%20Life%20Sciences", label: "Healthcare & Life Sciences" },
      { href: "/careers?field=Core%20Engineering", label: "Core Engineering" },
      { href: "/careers?field=Law%20%26%20Public%20Service", label: "Law & Public Service" },
      { href: "/careers?field=Design%20%26%20Creative%20Arts", label: "Design & Creative Arts" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "About CareerSync" },
      { href: "/how-it-works", label: "How Scoring Works" },
      { href: "/feedback", label: "Send Feedback" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
];

// Full-screen chat pages render without the footer
const HIDDEN_ON = ["/mentor", "/chat"];

export default function Footer() {
  const pathname = usePathname();

  if (HIDDEN_ON.includes(pathname)) {
    return null;
  }

  return (
    <footer className="relative bg-white/55 dark:bg-[#07080d]/90 backdrop-blur-xl border-t border-indigo-100/80 dark:border-white/[0.08] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-5 space-y-4">
            <Logo size="md" variant="brand" />
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              CareerSync helps students discover careers that fit their skills and interests, see exactly which skills
              they are missing, and follow a step-by-step roadmap to get there.
            </p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="lg:col-span-2 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-900 dark:text-white">
                {column.title}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400">
          <span>
            &copy; {new Date().getFullYear()} CareerSync. Discover. Decide. Grow.
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1.5 text-violet-600 dark:text-violet-400 hover:underline font-semibold"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
