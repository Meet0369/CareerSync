import type {
  AuthResponse,
  User,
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
} from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

/* ─── Helpers ─── */
function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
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

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.detail || `API Error ${res.status}`);
  }

  return res.json();
}

/* ─── Auth ─── */
export const api = {
  auth: {
    register: (data: { name: string; email: string; password: string; education_level?: string }) =>
      apiFetch<AuthResponse>("/api/auth/register", { method: "POST", body: JSON.stringify(data) }),

    login: (data: { email: string; password: string }) =>
      apiFetch<AuthResponse>("/api/auth/login", { method: "POST", body: JSON.stringify(data) }),

    demo: () =>
      apiFetch<AuthResponse>("/api/auth/demo", { method: "POST" }),

    google: (data?: { email?: string; name?: string; credential?: string; access_token?: string; avatar_url?: string }) =>
      apiFetch<AuthResponse>("/api/auth/google", {
        method: "POST",
        body: JSON.stringify(data || {}),
      }),
  },

  /* ─── Profile ─── */
  profile: {
    get: () => apiFetch<Profile>("/api/profile"),
    update: (data: Partial<Profile>) =>
      apiFetch<Profile>("/api/profile", { method: "PUT", body: JSON.stringify(data) }),
    getAcademics: () => apiFetch<AcademicRecord[]>("/api/profile/academics"),
    getSkills: () => apiFetch<StudentSkill[]>("/api/profile/skills"),
    getInterests: () => apiFetch<StudentInterest[]>("/api/profile/interests"),
    getAvailableSkills: () => apiFetch<SkillOption[]>("/api/profile/available-skills"),
    getAvailableInterests: () => apiFetch<InterestOption[]>("/api/profile/available-interests"),
  },

  /* ─── Assessment ─── */
  assessment: {
    submit: (data: AssessmentSubmit) =>
      apiFetch("/api/assessment", { method: "POST", body: JSON.stringify(data) }),
    getAll: () => apiFetch("/api/assessment"),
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
  },

  /* ─── Dashboard ─── */
  dashboard: {
    get: () => apiFetch<DashboardData>("/api/dashboard"),
  },
};
