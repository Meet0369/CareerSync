import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Explore Careers",
  description: "Browse career paths with required skills, salaries, market demand and learning roadmaps.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
