import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Career Mentor",
  description: "Ask career questions and get guidance based on your profile.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
