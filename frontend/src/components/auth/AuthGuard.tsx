"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { LoadingState } from "@/components/ui/PageState";

// Pages that only make sense for a signed-in student
const PROTECTED_PREFIXES = ["/dashboard", "/results", "/roadmap", "/progress", "/profile", "/mentor", "/chat", "/settings", "/assessment", "/resume"];
// /skill-gap and /careers stay public: guests can preview role requirements

function isProtected(pathname: string) {
  return PROTECTED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));
}

/** Redirects signed-out visitors on protected pages to /login?redirect=<current page>. */
export default function AuthGuard({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const needsAuth = isProtected(pathname);

  useEffect(() => {
    if (needsAuth && !isLoading && !user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [needsAuth, isLoading, user, pathname, router]);

  if (needsAuth && (isLoading || !user)) {
    return <LoadingState title={isLoading ? "Loading..." : "Redirecting to sign in..."} />;
  }

  return <>{children}</>;
}
