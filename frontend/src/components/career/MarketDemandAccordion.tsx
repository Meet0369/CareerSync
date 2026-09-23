"use client";

import { useState } from "react";
import {
  TrendingUp,
  ChevronDown,
  Zap,
  DollarSign,
  Building2,
  CheckSquare,
  Flame,
  Sparkles,
  GraduationCap,
} from "lucide-react";

const ACCORDION_SECTIONS = [
  {
    id: "velocity",
    title: "2026 Hiring Velocity & Growth",
    icon: TrendingUp,
    gradient: "from-violet-600 to-indigo-600",
    content: {
      stats: [
        { label: "Tech Hiring Growth (YoY)", value: "+38%", trend: "up" },
        { label: "AI/ML Roles Growth (YoY)", value: "+62%", trend: "up" },
        { label: "Cloud/DevOps Demand", value: "+41%", trend: "up" },
        { label: "Cybersecurity Openings", value: "+55%", trend: "up" },
      ],
      description:
        "India's technology sector demand is accelerating rapidly — AI/ML engineering roles are posting record-breaking hiring velocity with 62% year-over-year growth. Cloud architecture and cybersecurity are the fastest-growing adjacent domains.",
    },
  },
  {
    id: "salary",
    title: "UG/PG Placement & Salary Brackets",
    icon: DollarSign,
    gradient: "from-emerald-600 to-teal-600",
    content: {
      tiers: [
        {
          level: "Fresher (UG / PG — 0-1 yrs)",
          ug: "₹4.5L – ₹12L",
          pg: "₹6L – ₹18L",
          color: "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-300",
        },
        {
          level: "Mid-Level (2-5 yrs)",
          ug: "₹12L – ₹28L",
          pg: "₹15L – ₹35L",
          color: "bg-blue-500/10 border-blue-500/20 text-blue-700 dark:text-blue-300",
        },
        {
          level: "Lead / Senior (5+ yrs)",
          ug: "₹25L – ₹50L+",
          pg: "₹30L – ₹65L+",
          color: "bg-violet-500/10 border-violet-500/20 text-violet-700 dark:text-violet-300",
        },
      ],
      note: "Salary ranges represent India tech market 2026 projections. PG graduates commanding 20-30% premium over UG peers for equivalent roles.",
    },
  },
  {
    id: "skills",
    title: "2026 Hot In-Demand Skills",
    icon: Flame,
    gradient: "from-orange-500 to-red-500",
    content: {
      categories: [
        {
          name: "AI & LLM",
          skills: ["LLM Fine-tuning", "RAG Pipelines", "Prompt Engineering", "LangChain/LlamaIndex", "Vector DBs"],
        },
        {
          name: "Cloud & Platform",
          skills: ["Kubernetes", "Terraform IaC", "Serverless (Lambda/GCF)", "GitOps", "SRE"],
        },
        {
          name: "Full-Stack",
          skills: ["Next.js 15", "TypeScript", "tRPC", "Edge Computing", "Microservices"],
        },
        {
          name: "Security",
          skills: ["Zero Trust", "SIEM Analytics", "API Security", "Threat Modeling", "DevSecOps"],
        },
      ],
    },
  },
  {
    id: "industries",
    title: "Top Hiring Sectors 2026",
    icon: Building2,
    gradient: "from-cyan-600 to-blue-600",
    content: {
      sectors: [
        { name: "FinTech & Digital Banking", growth: "+45%", icon: "💰" },
        { name: "Enterprise SaaS & Cloud", growth: "+38%", icon: "☁️" },
        { name: "AI Research Labs & Products", growth: "+62%", icon: "🧠" },
        { name: "HealthTech & BioInformatics", growth: "+33%", icon: "🏥" },
        { name: "E-Commerce & Marketplace", growth: "+28%", icon: "🛒" },
        { name: "EdTech & Digital Learning", growth: "+25%", icon: "📚" },
      ],
    },
  },
  {
    id: "readiness",
    title: "Campus-to-Industry Readiness Checklist",
    icon: CheckSquare,
    gradient: "from-pink-600 to-rose-600",
    content: {
      checklist: [
        { item: "Strong DSA & problem-solving foundation (LeetCode 200+ problems)", priority: "critical" },
        { item: "At least 2 production-grade portfolio projects deployed live", priority: "critical" },
        { item: "One deep specialization domain (AI, Cloud, Security, or Full-Stack)", priority: "high" },
        { item: "Internship or open-source contribution experience", priority: "high" },
        { item: "Technical blog posts or conference presentations", priority: "medium" },
        { item: "Strong GitHub profile with meaningful commit history", priority: "high" },
        { item: "Professional networking on LinkedIn (100+ relevant connections)", priority: "medium" },
        { item: "Mock interview practice (technical + behavioral)", priority: "critical" },
      ],
    },
  },
];

export default function MarketDemandAccordion() {
  const [openSections, setOpenSections] = useState<string[]>(["velocity"]);

  const toggleSection = (id: string) => {
    setOpenSections((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-3">
      {/* Section Title */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-violet-600 via-pink-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/25">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
            2026 Industry Demand Intelligence
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time market telemetry for UG/PG career planning
          </p>
        </div>
      </div>

      {ACCORDION_SECTIONS.map((section) => {
        const isOpen = openSections.includes(section.id);
        const Icon = section.icon;
        return (
          <div
            key={section.id}
            className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
              isOpen
                ? "bg-white/90 dark:bg-white/[0.04] border-slate-200/80 dark:border-white/[0.12] shadow-lg"
                : "bg-white/60 dark:bg-white/[0.02] border-slate-200/50 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/[0.1]"
            }`}
          >
            {/* Accordion Header */}
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between p-4 sm:p-5 cursor-pointer group"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl bg-gradient-to-r ${section.gradient} flex items-center justify-center shadow-md`}
                >
                  <Icon className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  {section.title}
                </span>
              </div>
              <ChevronDown
                className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Accordion Content */}
            <div
              className={`transition-all duration-300 ease-in-out ${
                isOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
              } overflow-hidden`}
            >
              <div className="px-4 sm:px-5 pb-5 space-y-4">
                {/* Hiring Velocity */}
                {section.id === "velocity" && section.content.stats && (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {section.content.stats.map((stat) => (
                        <div
                          key={stat.label}
                          className="p-3 rounded-xl bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-center"
                        >
                          <span className="text-xl font-black text-violet-700 dark:text-violet-300 block">
                            {stat.value}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-violet-600/70 dark:text-violet-400/70 mt-1 block">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {section.content.description}
                    </p>
                  </>
                )}

                {/* Salary Brackets */}
                {section.id === "salary" && section.content.tiers && (
                  <>
                    <div className="space-y-2.5">
                      {section.content.tiers.map((tier) => (
                        <div
                          key={tier.level}
                          className={`p-3.5 rounded-xl border ${tier.color} flex flex-col sm:flex-row sm:items-center justify-between gap-2`}
                        >
                          <span className="font-bold text-sm flex items-center gap-2">
                            <GraduationCap className="w-4 h-4" />
                            {tier.level}
                          </span>
                          <div className="flex items-center gap-4 text-xs font-semibold">
                            <span>
                              UG: <span className="font-black">{tier.ug}</span>
                            </span>
                            <span className="text-slate-300 dark:text-slate-600">|</span>
                            <span>
                              PG: <span className="font-black">{tier.pg}</span>
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 italic">
                      {section.content.note}
                    </p>
                  </>
                )}

                {/* Hot Skills */}
                {section.id === "skills" && section.content.categories && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {section.content.categories.map((cat) => (
                      <div
                        key={cat.name}
                        className="p-3.5 rounded-xl bg-orange-50 dark:bg-orange-500/5 border border-orange-200 dark:border-orange-500/15"
                      >
                        <span className="text-xs font-black uppercase tracking-wider text-orange-700 dark:text-orange-300 flex items-center gap-1.5 mb-2">
                          <Zap className="w-3.5 h-3.5" />
                          {cat.name}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {cat.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-1 rounded-lg bg-white dark:bg-white/[0.06] border border-orange-200/60 dark:border-orange-500/15 text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Top Hiring Sectors */}
                {section.id === "industries" && section.content.sectors && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {section.content.sectors.map((sector) => (
                      <div
                        key={sector.name}
                        className="p-3 rounded-xl bg-cyan-50 dark:bg-cyan-500/5 border border-cyan-200 dark:border-cyan-500/15 text-center"
                      >
                        <span className="text-2xl block mb-1">{sector.icon}</span>
                        <span className="text-xs font-bold text-slate-800 dark:text-white block line-clamp-1">
                          {sector.name}
                        </span>
                        <span className="text-[11px] font-black text-cyan-600 dark:text-cyan-400 block mt-0.5">
                          {sector.growth}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Readiness Checklist */}
                {section.id === "readiness" && section.content.checklist && (
                  <div className="space-y-2">
                    {section.content.checklist.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-2.5 rounded-xl bg-pink-50/50 dark:bg-pink-500/5 border border-pink-200/50 dark:border-pink-500/10"
                      >
                        <span
                          className={`mt-0.5 px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider flex-shrink-0 ${
                            item.priority === "critical"
                              ? "bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/20"
                              : item.priority === "high"
                              ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                              : "bg-slate-500/10 text-slate-500 dark:text-slate-400 border border-slate-500/10"
                          }`}
                        >
                          {item.priority}
                        </span>
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300 leading-relaxed">
                          {item.item}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
