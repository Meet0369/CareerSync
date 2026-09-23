"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { User } from "@/types";
import { api, AUTH_EXPIRED_EVENT } from "@/services/api";

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, educationLevel?: string) => Promise<void>;
  demoLogin: () => Promise<void>;
  googleLogin: (credentials: { credential?: string; access_token?: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");
    if (storedToken && storedUser) {
      // Restoring the session from storage has to happen after hydration
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setToken(storedToken);
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }
    setIsLoading(false);
  }, []);

  const handleAuth = useCallback((data: { access_token: string; user: User }) => {
    localStorage.setItem("token", data.access_token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setToken(data.access_token);
    setUser(data.user);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const data = await api.auth.login({ email, password });
    handleAuth(data);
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

  // Backend rejected the stored token (expired or revoked): clear the session
  useEffect(() => {
    const onExpired = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setToken(null);
      setUser(null);
    };
    window.addEventListener(AUTH_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, onExpired);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    if (typeof window !== "undefined") {
      window.location.href = "/";
    } else {
      router.push("/");
    }
  }, [router]);

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, demoLogin, googleLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
