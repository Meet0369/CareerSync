"use client";

import { createContext, useContext, useState, useEffect, useCallback, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@/types";
import { api, AUTH_EXPIRED_EVENT } from "@/services/api";
import {
  broadcastLogout,
  clearSession,
  flagExpired,
  onAuthBroadcast,
  restoreSession,
  saveSession,
  tokenExpiry,
  updateSessionUser,
  type StoredSession,
} from "@/lib/session";

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string, remember?: boolean) => Promise<void>;
  register: (name: string, email: string, password: string, educationLevel?: string) => Promise<void>;
  demoLogin: () => Promise<void>;
  googleLogin: (credentials: { credential?: string; access_token?: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

// setTimeout can't wait longer than ~24.8 days; longer sessions are re-checked when the timer fires
const MAX_TIMER_MS = 2_147_483_647;

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [session, setSession] = useState<StoredSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  // Lets the storage/broadcast callbacks see the current session without re-subscribing
  const sessionRef = useRef<StoredSession | null>(null);
  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  const endSession = useCallback((reason: "logout" | "expired" | "elsewhere") => {
    const current = sessionRef.current;
    clearSession(current);
    setSession(null);
    if (typeof window !== "undefined") window.dispatchEvent(new Event("careersync:clear-cache"));
    if (reason === "expired") flagExpired();
    if (reason === "logout" && current) broadcastLogout(current.user.id);
  }, []);

  // Restore this tab's session after hydration, then confirm it with the server
  useEffect(() => {
    const restored = restoreSession();
    // Reading browser storage has to wait until after hydration
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSession(restored);
    setIsLoading(false);
    if (!restored) return;
    api.auth
      .me()
      .then((fresh) => {
        // Keep the same object when nothing changed, so pages keyed on `user` don't refetch
        if (JSON.stringify(fresh) === JSON.stringify(restored.user)) return;
        updateSessionUser(fresh);
        setSession((s) => (s && s.token === restored.token ? { ...s, user: fresh } : s));
      })
      // A 401 is handled by the AUTH_EXPIRED_EVENT listener; network errors keep the session
      .catch(() => {});
  }, []);

  // Sign out on schedule when the token's lifetime runs out
  useEffect(() => {
    if (!session) return;
    const exp = tokenExpiry(session.token);
    if (exp === null) return;
    let timer: ReturnType<typeof setTimeout>;
    const check = () => {
      const msLeft = exp * 1000 - Date.now();
      if (msLeft <= 0) endSession("expired");
      else timer = setTimeout(check, Math.min(msLeft, MAX_TIMER_MS));
    };
    check();
    return () => clearTimeout(timer);
  }, [session, endSession]);

  // Backend rejected this tab's token (expired or revoked)
  useEffect(() => {
    const onExpired = () => endSession("expired");
    window.addEventListener(AUTH_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, onExpired);
  }, [endSession]);

  // Another tab signed this same account out; tabs using other accounts are unaffected
  useEffect(
    () =>
      onAuthBroadcast((msg) => {
        if (msg.type === "logout" && sessionRef.current?.user.id === msg.userId) endSession("elsewhere");
      }),
    [endSession]
  );

  const handleAuth = useCallback((data: { access_token: string; user: User }, remember = true) => {
    const next = { token: data.access_token, user: data.user };
    saveSession(next, remember);
    if (typeof window !== "undefined") window.dispatchEvent(new Event("careersync:clear-cache"));
    setSession(next);
  }, []);

  const login = useCallback(async (email: string, password: string, remember = true) => {
    const data = await api.auth.login({ email, password, remember });
    handleAuth(data, remember);
  }, [handleAuth]);

  const register = useCallback(async (name: string, email: string, password: string, educationLevel?: string) => {
    const data = await api.auth.register({ name, email, password, education_level: educationLevel });
    handleAuth(data);
  }, [handleAuth]);

  const demoLogin = useCallback(async () => {
    const data = await api.auth.demo();
    handleAuth(data);
  }, [handleAuth]);

  const googleLogin = useCallback(async (credentials: { credential?: string; access_token?: string }) => {
    const data = await api.auth.google(credentials);
    handleAuth(data);
  }, [handleAuth]);

  const logout = useCallback(() => {
    endSession("logout");
    router.push("/");
  }, [endSession, router]);

  return (
    <AuthContext.Provider
      value={{
        user: session?.user ?? null,
        token: session?.token ?? null,
        isLoading,
        login,
        register,
        demoLogin,
        googleLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
