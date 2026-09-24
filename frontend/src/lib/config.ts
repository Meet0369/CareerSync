export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

// Public OAuth client ID. Must match GOOGLE_CLIENT_ID on the backend.
export const GOOGLE_CLIENT_ID =
  process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID?.trim() ||
  "428509848312-t15gvf5tbrtr63ruu2p4daclk2cclmrj.apps.googleusercontent.com";

/** Where to go after signing in: the `?redirect=` path if it is a safe in-app path, else the fallback. */
export function getPostLoginRedirect(fallback = "/dashboard"): string {
  if (typeof window === "undefined") return fallback;
  const target = new URLSearchParams(window.location.search).get("redirect");
  return target && target.startsWith("/") && !target.startsWith("//") ? target : fallback;
}
