import type {
  AuthResponse,
  Profile,
  AcademicRecord,
  SkillOption,
  StudentSkill,
  InterestOption,
  StudentInterest,
  AssessmentSubmit,
  Career,
  CareerMatch,
  SkillGapSummary,
  Roadmap,
  RoadmapStep,
  ChatMessage,
  DashboardData,
  User,
  ResumeData,
  ResumeEnvelope,
  ApplyLinkGroup,
} from "@/types";
import { API_BASE } from "@/lib/config";
import { getTabToken } from "@/lib/session";

/* ─── Helpers ─── */
export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
    this.name = "ApiError";
  }
}

/** Fired when the backend rejects the stored token; AuthContext listens and signs the user out. */
export const AUTH_EXPIRED_EVENT = "careersync:auth-expired";

/** Each tab sends its own account's token, so tabs signed in as different students stay separate. */
function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return getTabToken();
}

function extractDetail(data: unknown, status: number): string {
  const detail = (data as { detail?: unknown })?.detail;
  if (typeof detail === "string") return detail;
  // FastAPI validation errors: [{ loc, msg, ... }]
  if (Array.isArray(detail) && detail.length > 0) {
    return detail
      .map((d: { loc?: (string | number)[]; msg?: string }) => {
        const field = d.loc?.filter((l) => l !== "body").join(".");
        return field ? `${field}: ${d.msg}` : d.msg;
      })
      .join("; ");
  }
  if (status === 429) return "Too many requests. Please wait a moment and try again.";
  if (status >= 500) return "The server ran into a problem. Please try again shortly.";
  return `Request failed (${status})`;
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new ApiError("Can't reach the CareerSync server. Check your connection and try again.", 0);
  }

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    // A wrong password while switching accounts is a 401 too, but it says nothing about this tab's session
    const isSignInAttempt = path.startsWith("/api/auth/") && path !== "/api/auth/me";
    if (res.status === 401 && token && !isSignInAttempt && typeof window !== "undefined") {
      window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
      throw new ApiError("Your session has expired. Please sign in again.", 401);
    }
    throw new ApiError(extractDetail(data, res.status), res.status);
  }

  // 204 No Content (e.g. DELETE) has no body to parse
  if (res.status === 204) return undefined as T;
  return res.json();
}

/* ─── Auth ─── */
export const api = {
  auth: {
    register: (data: { name: string; email: string; password: string; education_level?: string }) =>
      apiFetch<AuthResponse>("/api/auth/register", { method: "POST", body: JSON.stringify(data) }),

    login: (data: { email: string; password: string; remember?: boolean }) =>
      apiFetch<AuthResponse>("/api/auth/login", { method: "POST", body: JSON.stringify(data) }),

    me: () => apiFetch<User>("/api/auth/me"),

    demo: () =>
      apiFetch<AuthResponse>("/api/auth/demo", { method: "POST" }),

    google: (data: { credential?: string; access_token?: string }) =>
      apiFetch<AuthResponse>("/api/auth/google", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    forgotPassword: (email: string) =>
      apiFetch<{ message: string; dev_reset_link?: string | null }>("/api/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email }),
      }),

    resetPassword: (token: string, password: string) =>
      apiFetch<{ message: string }>("/api/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password }),
      }),
  },

  /* ─── Resume builder ─── */
  resume: {
    get: () => apiFetch<ResumeEnvelope>("/api/resume"),
    save: (data: ResumeData) => apiFetch<ResumeEnvelope>("/api/resume", { method: "PUT", body: JSON.stringify(data) }),
    rebuild: () => apiFetch<ResumeEnvelope>("/api/resume/rebuild", { method: "POST" }),
    applyLinks: (location: string) =>
      apiFetch<{ career: string | null; location?: string; groups: ApplyLinkGroup[] }>(
        `/api/resume/apply-links?location=${encodeURIComponent(location)}`
      ),
    /** Downloads the resume as Word or PDF, exactly as currently edited */
    download: async (data: ResumeData, format: "docx" | "pdf") => {
      const token = getToken();
      let res: Response;
      try {
        res = await fetch(`${API_BASE}/api/resume/export?format=${format}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
          body: JSON.stringify(data),
        });
      } catch {
        throw new ApiError("Can't reach the CareerSync server. Check your connection and try again.", 0);
      }
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new ApiError(extractDetail(body, res.status), res.status);
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${data.full_name.replace(/[^A-Za-z0-9]+/g, "_") || "Resume"}_Resume.${format}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
  },

  /* ─── Profile ─── */
  profile: {
    get: () => apiFetch<Profile>("/api/profile"),
    update: (data: Partial<Profile>) =>
      apiFetch<Profile>("/api/profile", { method: "PUT", body: JSON.stringify(data) }),
    getAcademics: () => apiFetch<AcademicRecord[]>("/api/profile/academics"),
    updateAcademics: (data: Partial<AcademicRecord>[]) =>
      apiFetch<AcademicRecord[]>("/api/profile/academics", { method: "PUT", body: JSON.stringify(data) }),
    getSkills: () => apiFetch<StudentSkill[]>("/api/profile/skills"),
    getInterests: () => apiFetch<StudentInterest[]>("/api/profile/interests"),
    getAvailableSkills: () => apiFetch<SkillOption[]>("/api/profile/available-skills"),
    getAvailableInterests: () => apiFetch<InterestOption[]>("/api/profile/available-interests"),
  },

  /* ─── Assessment ─── */
  assessment: {
    submit: (data: AssessmentSubmit) =>
      apiFetch("/api/assessment", { method: "POST", body: JSON.stringify(data) }),
    getAll: () =>
      apiFetch<{ id: string; answers?: { preferences?: Record<string, string>; goals?: Record<string, string> } }[]>(
        "/api/assessment"
      ),
    get: (id: string) => apiFetch(`/api/assessment/${id}`),
  },

  /* ─── Career ─── */
  career: {
    list: (category?: string) =>
      apiFetch<Career[]>(`/api/careers${category ? `?category=${category}` : ""}`),
    get: (id: string) => apiFetch<Career>(`/api/careers/${id}`),
    recommend: () =>
      apiFetch<CareerMatch[]>("/api/career/recommend", { method: "POST" }),
    getRecommendations: () =>
      apiFetch<CareerMatch[]>("/api/career/recommendations"),
  },

  /* ─── Skill Gap ─── */
  skillGap: {
    get: (careerId?: string) =>
      apiFetch<SkillGapSummary[]>(`/api/skills/gaps${careerId ? `?career_id=${careerId}` : ""}`),
  },

  /* ─── Roadmap ─── */
  roadmap: {
    generate: (careerId: string) =>
      apiFetch<Roadmap>("/api/roadmap/generate", {
        method: "POST",
        body: JSON.stringify({ career_id: careerId }),
      }),
    getAll: () => apiFetch<Roadmap[]>("/api/roadmap"),
    updateStepProgress: (stepId: string, status: string) =>
      apiFetch<RoadmapStep>(`/api/roadmap/${stepId}/progress`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      }),
  },

  /* ─── AI Mentor ─── */
  chat: {
    send: (message: string) =>
      apiFetch<ChatMessage>("/api/ai/chat", {
        method: "POST",
        body: JSON.stringify({ message }),
      }),
    getHistory: (limit = 50) =>
      apiFetch<ChatMessage[]>(`/api/ai/history?limit=${limit}`),
    clearHistory: () => apiFetch<void>("/api/ai/history", { method: "DELETE" }),
    /** Which engine answers: a real model (Claude/Gemini) or the built-in mentor */
    status: () =>
      apiFetch<{ provider: "claude" | "gemini" | "built-in"; model: string | null; live_search: boolean }>("/api/ai/status"),
  },

  /* ─── Dashboard ─── */
  dashboard: {
    get: () => apiFetch<DashboardData>("/api/dashboard"),
  },

  feedback: {
    submit: (data: { rating: number; category: string; message: string; contact_email?: string }) =>
      apiFetch<{ id: string; created_at: string }>("/api/feedback", { method: "POST", body: JSON.stringify(data) }),
  },
};
