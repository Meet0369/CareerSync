import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Why CareerSync exists and how it helps students choose and prepare for a career.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
