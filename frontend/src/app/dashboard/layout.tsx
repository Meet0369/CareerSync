import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your matches, skill gaps and roadmap progress at a glance.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
