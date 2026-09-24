/* ─── Auth ─── */
export interface User {
  id: string;
  name: string;
  email: string;
  education_level?: string;
  is_demo: boolean;
  created_at?: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

/* ─── Profile ─── */
export interface Profile {
  id: string;
  user_id: string;
  age?: number;
  education_level?: string;
  stream?: string;
  academic_summary?: string;
  location?: string;
  preferred_work_style?: string;
  short_term_goals?: string;
  long_term_goals?: string;
  preferred_industry?: string;
  higher_study_plans?: string;
}

/* ─── Academic Records ─── */
export interface AcademicRecord {
  id?: string;
  subject: string;
  marks?: number;
  percentage?: number;
  grade?: string;
  is_favorite: boolean;
  is_strong: boolean;
}

/* ─── Skills ─── */
export interface SkillOption {
  id: string;
  name: string;
  category?: string;
}

export interface StudentSkill {
  id: string;
  skill_id: string;
  skill_name?: string;
  proficiency_level: string;
}

/* ─── Interests ─── */
export interface InterestOption {
  id: string;
  name: string;
  category?: string;
}

export interface StudentInterest {
  id: string;
  interest_id: string;
  interest_name?: string;
  interest_level: string;
}

/* ─── Assessment ─── */
export interface AssessmentSubmit {
  profile: Partial<Profile>;
  academics: AcademicRecord[];
  skills: { name: string; proficiency_level: string }[];
  interests: { name: string; interest_level: string }[];
  preferences: Record<string, string>;
  goals: Record<string, string>;
}

/* ─── Career ─── */
export interface LearningResource {
  title: string;
  url: string;
  type: string;
  provider?: string;
  cost?: "free" | "free to audit" | "paid" | string;
}

export interface CuratedRoadmapStep {
  title: string;
  description: string;
  duration?: string;
  skill?: string;
  weekly_plan?: string[];
  milestone_project?: string;
  checkpoint?: string;
  coach_tip?: string;
  resources?: LearningResource[];
}

export interface FutureOutlook {
  summary: string;
  demand_trend: string;
  horizons: { period: string; outlook: string }[];
  ai_impact?: string;
  automation_exposure?: "low" | "medium" | "high";
  automation_note?: string;
  future_proof_skills?: string[];
  sources?: { title: string; url: string }[];
}

export interface CareerStage {
  stage: string;
  title: string;
  focus: string;
}

export interface Career {
  id: string;
  name: string;
  description?: string;
  category?: string;
  /** Broad field, e.g. "Healthcare & Life Sciences" */
  field?: string;
  required_skills?: (string | { skill: string; level: number })[];
  education_requirements?: string[] | string;
  average_salary_range?: string;
  responsibilities?: string[];
  related_careers?: string[];
  learning_resources?: LearningResource[];
  projects?: { title: string; difficulty: string; description: string }[];
  roadmap_template?: CuratedRoadmapStep[];
  interests_match?: string[];
  work_style?: string;
  future_outlook?: FutureOutlook | null;
  career_progression?: CareerStage[] | null;
}

export interface CareerMatch {
  id: string;
  career_id: string;
  career_name?: string;
  career_category?: string;
  career_field?: string;
  career_description?: string;
  match_percentage: number;
  explanation?: string;
  strong_matches?: string[];
  areas_to_improve?: string[];
  score_breakdown?: Record<string, number>;
  interest_alignment_reason?: string;
  created_at?: string;
}

/* ─── Skill Gap ─── */
export interface SkillGapItem {
  id: string;
  career_id: string;
  career_name?: string;
  skill_name: string;
  current_level: number;
  required_level: number;
  gap_score: number;
  priority: string;
}

export interface SkillGapSummary {
  career_id: string;
  career_name: string;
  gaps: SkillGapItem[];
  priority_skills: string[];
  overall_readiness: number;
}

/* ─── Roadmap ─── */
export interface RoadmapStep {
  id: string;
  step_number: number;
  title: string;
  description?: string;
  skill?: string;
  estimated_duration?: string;
  status: "not_started" | "in_progress" | "completed";
  resources?: LearningResource[];
  details?: {
    weekly_plan?: string[];
    milestone_project?: string;
    checkpoint?: string;
    coach_tip?: string;
    personal_note?: string;
  } | null;
}

export interface Roadmap {
  id: string;
  career_id: string;
  career_name?: string;
  title: string;
  duration?: string;
  summary?: string | null;
  steps: RoadmapStep[];
  progress_percentage: number;
  created_at?: string;
}

/* ─── Chat ─── */
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  message: string;
  timestamp?: string;
}

/* ─── Dashboard ─── */
export interface DashboardData {
  user: User;
  career_readiness: number;
  top_matches: CareerMatch[];
  skill_gaps_summary: SkillGapItem[];
  current_roadmap?: Roadmap;
  recent_activity: Record<string, unknown>[];
  assessment_completed: boolean;
}

/* ─── Resume ─── */
export interface ResumeEducation {
  degree: string;
  institution: string;
  year: string;
  score: string;
  details: string;
}

export interface ResumeData {
  full_name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  summary: string;
  education: ResumeEducation[];
  skills: { name: string; level: string }[];
  projects: { title: string; description: string }[];
  training: { title: string; provider: string; details: string }[];
  achievements: string[];
  languages: string[];
}

export interface ResumeEnvelope {
  resume: ResumeData;
  saved: boolean;
  roadmap: { career: string | null; completed: number; total: number; complete: boolean };
  target_career: string | null;
  target_field: string | null;
  location: string;
}

export interface ApplyLinkGroup {
  group: string;
  description: string;
  links: { title: string; url: string }[];
}
