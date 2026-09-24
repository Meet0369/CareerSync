"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/services/api";
import { LoadingState, ErrorState } from "@/components/ui/PageState";
import type { ApplyLinkGroup, ResumeData, ResumeEnvelope } from "@/types";
import {
  AlertCircle, Briefcase, CheckCircle2, Download, ExternalLink, FileText, MapPin, Plus, RefreshCw, Save, Trash2, Trophy, X,
} from "lucide-react";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];

const input =
  "w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500";
const label = "block text-xs font-bold uppercase tracking-[0.12em] text-slate-600 dark:text-slate-400 mb-1";

function Section({ title, children, action }: { title: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section className="glass-card rounded-2xl p-5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-black uppercase tracking-[0.12em] text-slate-800 dark:text-slate-100">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function AddButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="text-xs font-bold text-violet-700 dark:text-violet-300 flex items-center gap-1 hover:underline cursor-pointer">
      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
      {children}
    </button>
  );
}

function RemoveButton({ onClick, what }: { onClick: () => void; what: string }) {
  return (
    <button type="button" onClick={onClick} aria-label={`Remove ${what}`} title={`Remove ${what}`} className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10 cursor-pointer">
      <Trash2 className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}

function H({ children }: { children: React.ReactNode }) {
  return <h3 className="mt-4 mb-1 pb-0.5 border-b border-indigo-600 text-[0.72rem] font-bold uppercase tracking-wide text-indigo-700">{children}</h3>;
}

/** Live preview laid out like the downloaded file. */
function Preview({ r }: { r: ResumeData }) {
  const contact = [r.email, r.phone, r.location, r.linkedin, r.portfolio].filter(Boolean).join("  |  ");
  return (
    <div className="bg-white text-slate-900 rounded-xl shadow-xl border border-slate-200 p-6 sm:p-8 text-[0.8rem] leading-snug font-sans">
      <p className="text-center text-2xl font-bold">{r.full_name || "Your Name"}</p>
      {r.headline && <p className="text-center text-indigo-700 font-medium">{r.headline}</p>}
      {contact && <p className="text-center text-[0.7rem] text-slate-600 mt-0.5 break-words">{contact}</p>}
      {r.summary && (<><H>Profile</H><p>{r.summary}</p></>)}
      {r.education.some((e) => e.degree) && (
        <>
          <H>Education</H>
          {r.education.filter((e) => e.degree).map((e, i) => (
            <div key={i} className="mb-1">
              <p><b>{e.degree}</b>{[e.institution, e.year, e.score].filter(Boolean).length > 0 && ` - ${[e.institution, e.year, e.score].filter(Boolean).join(" | ")}`}</p>
              {e.details && <p className="italic text-slate-700">{e.details}</p>}
            </div>
          ))}
        </>
      )}
      {r.skills.some((s) => s.name) && (<><H>Skills</H><p>{r.skills.filter((s) => s.name).map((s) => (s.level ? `${s.name} (${s.level})` : s.name)).join(", ")}</p></>)}
      {r.projects.some((p) => p.title) && (
        <><H>Projects</H><ul className="list-disc pl-4 space-y-0.5">{r.projects.filter((p) => p.title).map((p, i) => <li key={i}><b>{p.title}</b>{p.description && `: ${p.description}`}</li>)}</ul></>
      )}
      {r.training.some((t) => t.title) && (
        <><H>Training and Courses</H><ul className="list-disc pl-4 space-y-0.5">{r.training.filter((t) => t.title).map((t, i) => <li key={i}><b>{t.title}</b>{[t.provider, t.details].filter(Boolean).length > 0 && ` (${[t.provider, t.details].filter(Boolean).join(" - ")})`}</li>)}</ul></>
      )}
      {r.achievements.some(Boolean) && (<><H>Achievements</H><ul className="list-disc pl-4">{r.achievements.filter(Boolean).map((a, i) => <li key={i}>{a}</li>)}</ul></>)}
      {r.languages.some(Boolean) && (<><H>Languages</H><p>{r.languages.filter(Boolean).join(", ")}</p></>)}
    </div>
  );
}

export default function ResumePage() {
  const [envelope, setEnvelope] = useState<ResumeEnvelope | null>(null);
  const [resume, setResume] = useState<ResumeData | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [newSkill, setNewSkill] = useState("");
  const [location, setLocation] = useState("");
  const [links, setLinks] = useState<ApplyLinkGroup[]>([]);
  const [linksCareer, setLinksCareer] = useState<string | null>(null);

  const loadLinks = useCallback(async (where: string) => {
    try {
      const res = await api.resume.applyLinks(where);
      setLinks(res.groups);
      setLinksCareer(res.career);
    } catch {
      setLinks([]);
    }
  }, []);

  const load = useCallback(async () => {
    setLoadError(null);
    try {
      const env = await api.resume.get();
      setEnvelope(env);
      setResume(env.resume);
      setLocation(env.location || env.resume.location || "");
      setDirty(false);
      loadLinks(env.location || env.resume.location || "");
    } catch (err: unknown) {
      setLoadError(err instanceof Error ? err.message : "Couldn't load your resume.");
    }
  }, [loadLinks]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch
    load();
  }, [load]);

  // Warn before leaving with unsaved edits
  useEffect(() => {
    const handler = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  if (loadError) return <ErrorState title="Couldn't load your resume" message={loadError} onRetry={load} />;
  if (!envelope || !resume) return <LoadingState title="Building your resume" />;

  const update = (patch: Partial<ResumeData>) => {
    setResume({ ...resume, ...patch });
    setDirty(true);
    setNotice(null);
  };
  const setListItem = <K extends "education" | "projects" | "training" | "skills">(key: K, idx: number, patch: Partial<ResumeData[K][number]>) =>
    update({ [key]: resume[key].map((item, i) => (i === idx ? { ...item, ...patch } : item)) } as Partial<ResumeData>);
  const removeListItem = (key: "education" | "projects" | "training" | "skills" | "achievements", idx: number) =>
    update({ [key]: (resume[key] as unknown[]).filter((_, i) => i !== idx) } as Partial<ResumeData>);

  const run = async (what: string, fn: () => Promise<void>) => {
    setBusy(what);
    setNotice(null);
    try {
      await fn();
    } catch (err: unknown) {
      setNotice({ kind: "error", text: err instanceof Error ? err.message : "Something went wrong. Please try again." });
    } finally {
      setBusy(null);
    }
  };

  const save = () =>
    run("save", async () => {
      if (!resume.full_name.trim()) throw new Error("Please enter your full name before saving.");
      const env = await api.resume.save(resume);
      setEnvelope(env);
      setDirty(false);
      setNotice({ kind: "ok", text: "Resume saved." });
    });

  const download = (format: "pdf" | "docx") =>
    run(format, async () => {
      if (!resume.full_name.trim()) throw new Error("Please enter your full name first.");
      await api.resume.download(resume, format);
      setNotice({ kind: "ok", text: `Downloaded your resume as ${format === "pdf" ? "PDF" : "a Word file"}.` });
    });

  const rebuild = () => {
    if (!window.confirm("Rebuild your resume from your latest profile, skills and roadmap? Your edits will be replaced.")) return;
    run("rebuild", async () => {
      const env = await api.resume.rebuild();
      setEnvelope(env);
      setResume(env.resume);
      setDirty(false);
      setNotice({ kind: "ok", text: "Rebuilt from your latest data." });
    });
  };

  const addSkill = () => {
    const name = newSkill.trim();
    if (!name || resume.skills.some((s) => s.name.toLowerCase() === name.toLowerCase())) return setNewSkill("");
    update({ skills: [{ name, level: "Intermediate" }, ...resume.skills] });
    setNewSkill("");
  };

  const { roadmap } = envelope;

  return (
    <div className="min-h-screen pt-10 pb-24 px-4 sm:px-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-violet-700 dark:text-violet-300 text-xs font-bold">
            <FileText className="w-3.5 h-3.5" aria-hidden="true" /> Resume Builder
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-3 tracking-tight">Your resume, ready to send</h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
            Built from your profile, marks, skills and roadmap. Edit anything, then download it as PDF or Word and apply with the links below.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={save} disabled={!!busy} className="px-4 py-2.5 rounded-xl text-sm font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center gap-2 disabled:opacity-60 cursor-pointer">
            <Save className="w-4 h-4" aria-hidden="true" /> {busy === "save" ? "Saving..." : dirty ? "Save changes" : "Saved"}
          </button>
          <button type="button" onClick={() => download("pdf")} disabled={!!busy} className="px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 shadow-md shadow-violet-500/25 flex items-center gap-2 disabled:opacity-60 cursor-pointer">
            <Download className="w-4 h-4" aria-hidden="true" /> {busy === "pdf" ? "Preparing..." : "Download PDF"}
          </button>
          <button type="button" onClick={() => download("docx")} disabled={!!busy} className="px-4 py-2.5 rounded-xl text-sm font-bold border border-violet-300 dark:border-violet-500/40 text-violet-700 dark:text-violet-200 bg-white/70 dark:bg-white/[0.04] flex items-center gap-2 disabled:opacity-60 cursor-pointer">
            <Download className="w-4 h-4" aria-hidden="true" /> {busy === "docx" ? "Preparing..." : "Download Word"}
          </button>
          <button type="button" onClick={rebuild} disabled={!!busy} className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-violet-700 flex items-center gap-2 disabled:opacity-60 cursor-pointer">
            <RefreshCw className={`w-4 h-4 ${busy === "rebuild" ? "animate-spin" : ""}`} aria-hidden="true" /> Rebuild from my data
          </button>
        </div>
      </div>

      {notice && (
        <div role={notice.kind === "error" ? "alert" : "status"} className={`p-3.5 rounded-2xl text-sm flex items-center justify-between gap-2 ${notice.kind === "error" ? "bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-rose-700 dark:text-rose-300" : "bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-800 dark:text-emerald-300"}`}>
          <span className="flex items-center gap-2">{notice.kind === "error" ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss"><X className="w-4 h-4" /></button>
        </div>
      )}

      {/* Roadmap status */}
      {roadmap.total > 0 && roadmap.complete ? (
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-500/10 dark:to-cyan-500/10 border border-emerald-200 dark:border-emerald-500/25 flex items-start gap-3">
          <Trophy className="w-6 h-6 text-emerald-600 dark:text-emerald-400 flex-shrink-0" aria-hidden="true" />
          <div className="text-sm text-emerald-900 dark:text-emerald-200">
            <p className="font-bold">You completed your {roadmap.career} roadmap.</p>
            <p>All {roadmap.total} stages and their projects are on your resume. Download it and start applying below.</p>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 text-sm text-amber-900 dark:text-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span>
            {roadmap.total > 0
              ? `Roadmap progress: ${roadmap.completed} of ${roadmap.total} stages done. Each completed stage adds training, skills and a project to your resume.`
              : "Generate a roadmap from My Matches: each completed stage adds training, skills and a project to your resume."}
          </span>
          <Link href={roadmap.total > 0 ? "/roadmap" : "/results"} className="font-bold underline whitespace-nowrap">
            {roadmap.total > 0 ? "Continue roadmap" : "Go to My Matches"}
          </Link>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2 items-start">
        {/* ── Editor ── */}
        <div className="space-y-5 min-w-0">
          <Section title="Personal details">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="r-name" className={label}>Full name<span className="text-rose-500 ml-0.5" aria-hidden="true">*</span></label>
                <input id="r-name" className={input} value={resume.full_name} onChange={(e) => update({ full_name: e.target.value })} maxLength={120} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="r-headline" className={label}>Headline</label>
                <input id="r-headline" className={input} value={resume.headline} onChange={(e) => update({ headline: e.target.value })} placeholder="e.g. Aspiring Chartered Accountant" maxLength={160} />
              </div>
              {([
                ["email", "Email", "you@example.com"],
                ["phone", "Phone", "+91 98765 43210"],
                ["location", "City", "e.g. Pune, Maharashtra"],
                ["linkedin", "LinkedIn", "linkedin.com/in/your-name"],
                ["portfolio", "Portfolio / website", "Optional"],
              ] as const).map(([key, text, ph]) => (
                <div key={key}>
                  <label htmlFor={`r-${key}`} className={label}>{text}</label>
                  <input id={`r-${key}`} className={input} value={resume[key]} onChange={(e) => update({ [key]: e.target.value } as Partial<ResumeData>)} placeholder={ph} maxLength={255} />
                </div>
              ))}
            </div>
          </Section>

          <Section title="Profile summary">
            <label htmlFor="r-summary" className="sr-only">Profile summary</label>
            <textarea id="r-summary" rows={4} className={input} value={resume.summary} onChange={(e) => update({ summary: e.target.value })} maxLength={1500} placeholder="Two or three lines about who you are and the role you want." />
          </Section>

          <Section title="Education" action={<AddButton onClick={() => update({ education: [...resume.education, { degree: "", institution: "", year: "", score: "", details: "" }] })}>Add education</AddButton>}>
            {resume.education.length === 0 && <p className="text-sm text-slate-500">No education added yet.</p>}
            {resume.education.map((e, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] space-y-2">
                <div className="flex gap-2">
                  <input aria-label="Degree" className={input} value={e.degree} onChange={(ev) => setListItem("education", i, { degree: ev.target.value })} placeholder="Degree and specialisation" />
                  <RemoveButton onClick={() => removeListItem("education", i)} what="education entry" />
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  <input aria-label="Institution" className={`${input} sm:col-span-3`} value={e.institution} onChange={(ev) => setListItem("education", i, { institution: ev.target.value })} placeholder="College / university" />
                  <input aria-label="Year" className={input} value={e.year} onChange={(ev) => setListItem("education", i, { year: ev.target.value })} placeholder="e.g. 2023 – 2026" />
                  <input aria-label="Score" className={`${input} sm:col-span-2`} value={e.score} onChange={(ev) => setListItem("education", i, { score: ev.target.value })} placeholder="e.g. 8.4 CGPA or 82%" />
                </div>
                <textarea aria-label="Details" rows={2} className={input} value={e.details} onChange={(ev) => setListItem("education", i, { details: ev.target.value })} placeholder="Key subjects, ranks, electives" />
              </div>
            ))}
          </Section>

          <Section title="Skills">
            <form onSubmit={(e) => { e.preventDefault(); addSkill(); }} className="flex gap-2">
              <input aria-label="Add a skill" className={input} value={newSkill} onChange={(e) => setNewSkill(e.target.value)} placeholder="Add a skill" maxLength={80} />
              <button type="submit" className="px-4 rounded-xl bg-violet-600 text-white text-sm font-bold cursor-pointer">Add</button>
            </form>
            <ul className="space-y-2">
              {resume.skills.map((s, i) => (
                <li key={i} className="flex items-center gap-2">
                  <input aria-label="Skill name" className={input} value={s.name} onChange={(e) => setListItem("skills", i, { name: e.target.value })} />
                  <select aria-label={`Level for ${s.name}`} className={`${input} w-40`} value={s.level} onChange={(e) => setListItem("skills", i, { level: e.target.value })}>
                    <option value="">No level</option>
                    {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                  <RemoveButton onClick={() => removeListItem("skills", i)} what={s.name || "skill"} />
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Projects" action={<AddButton onClick={() => update({ projects: [...resume.projects, { title: "", description: "" }] })}>Add project</AddButton>}>
            {resume.projects.length === 0 && <p className="text-sm text-slate-500">Finish roadmap stages to add their milestone projects, or add your own.</p>}
            {resume.projects.map((p, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] space-y-2">
                <div className="flex gap-2">
                  <input aria-label="Project title" className={input} value={p.title} onChange={(e) => setListItem("projects", i, { title: e.target.value })} placeholder="Project title" />
                  <RemoveButton onClick={() => removeListItem("projects", i)} what="project" />
                </div>
                <textarea aria-label="Project description" rows={2} className={input} value={p.description} onChange={(e) => setListItem("projects", i, { description: e.target.value })} placeholder="What you did and the result" />
              </div>
            ))}
          </Section>

          <Section title="Training and courses" action={<AddButton onClick={() => update({ training: [...resume.training, { title: "", provider: "", details: "" }] })}>Add training</AddButton>}>
            {resume.training.length === 0 && <p className="text-sm text-slate-500">Completed roadmap stages appear here automatically.</p>}
            {resume.training.map((t, i) => (
              <div key={i} className="p-3 rounded-xl bg-slate-50/80 dark:bg-white/[0.02] border border-slate-200 dark:border-white/[0.06] space-y-2">
                <div className="flex gap-2">
                  <input aria-label="Training title" className={input} value={t.title} onChange={(e) => setListItem("training", i, { title: e.target.value })} placeholder="Course or training" />
                  <RemoveButton onClick={() => removeListItem("training", i)} what="training" />
                </div>
                <input aria-label="Provider" className={input} value={t.provider} onChange={(e) => setListItem("training", i, { provider: e.target.value })} placeholder="Provider (e.g. NPTEL, Coursera, ICAI)" />
                <input aria-label="Training details" className={input} value={t.details} onChange={(e) => setListItem("training", i, { details: e.target.value })} placeholder="Details" />
              </div>
            ))}
          </Section>

          <Section title="Achievements" action={<AddButton onClick={() => update({ achievements: [...resume.achievements, ""] })}>Add achievement</AddButton>}>
            {resume.achievements.length === 0 && <p className="text-sm text-slate-500">Ranks, awards, certifications, volunteering...</p>}
            {resume.achievements.map((a, i) => (
              <div key={i} className="flex gap-2">
                <input aria-label={`Achievement ${i + 1}`} className={input} value={a} onChange={(e) => update({ achievements: resume.achievements.map((x, j) => (j === i ? e.target.value : x)) })} />
                <RemoveButton onClick={() => removeListItem("achievements", i)} what="achievement" />
              </div>
            ))}
          </Section>

          <Section title="Languages">
            <label htmlFor="r-languages" className="sr-only">Languages</label>
            <input id="r-languages" className={input} value={resume.languages.join(", ")} onChange={(e) => update({ languages: e.target.value.split(",").map((l) => l.trimStart()) })} placeholder="English, Hindi, Marathi" />
          </Section>
        </div>

        {/* ── Live preview ── */}
        <div className="lg:sticky lg:top-24 min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 mb-2">Live preview</p>
          <Preview r={resume} />
        </div>
      </div>

      {/* ── Where to apply ── */}
      <section className="glass-card rounded-3xl p-5 sm:p-7 space-y-5" aria-labelledby="apply-heading">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 id="apply-heading" className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-violet-600" aria-hidden="true" /> Apply with your resume
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {linksCareer ? <>Live openings for <b>{linksCareer}</b>. Each link opens a current search.</> : "Take the assessment to get job links for your best-matched career."}
            </p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); loadLinks(location); }} className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input aria-label="Your city" className={`${input} pl-9`} value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Your city, e.g. Pune" />
            </div>
            <button type="submit" className="px-4 rounded-xl bg-violet-600 text-white text-sm font-bold cursor-pointer">Update</button>
          </form>
        </div>

        <ol className="grid gap-2 sm:grid-cols-4 text-xs text-slate-700 dark:text-slate-300">
          {["Download your PDF above", "Upload it to Naukri and LinkedIn", "Turn on job alerts for this role", "Apply to a few openings every day"].map((step, i) => (
            <li key={step} className="p-3 rounded-xl bg-violet-50 dark:bg-violet-500/10 border border-violet-100 dark:border-violet-500/20 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-violet-600 text-white font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {links.map((g) => (
            <div key={g.group} className="p-4 rounded-2xl bg-white/70 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.08]">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">{g.group}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 mb-3">{g.description}</p>
              <ul className="space-y-1.5">
                {g.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-white/[0.03] hover:bg-violet-50 dark:hover:bg-violet-500/10 hover:text-violet-700 dark:hover:text-violet-300">
                      <span className="min-w-0 truncate">{l.title}</span>
                      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 opacity-60 group-hover:opacity-100" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
