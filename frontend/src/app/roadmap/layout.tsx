import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Roadmap",
  description: "Your step-by-step learning roadmap toward your target career.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
