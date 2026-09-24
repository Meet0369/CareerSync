import { api } from "@/services/api";
import { getPostLoginRedirect } from "@/lib/config";

/**
 * Where to send a student right after they sign in (email or Google):
 * the page they were trying to reach, else the assessment if they haven't taken it, else the dashboard.
 */
export async function destinationAfterSignIn(): Promise<string> {
  const requested = getPostLoginRedirect("");
  if (requested) return requested;
  try {
    const assessments = await api.assessment.getAll();
    return assessments.length > 0 ? "/dashboard" : "/assessment";
  } catch {
    return "/dashboard";
  }
}
