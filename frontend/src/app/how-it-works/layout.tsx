import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How It Works",
  description: "How CareerSync scores careers from your skills, interests, academics, work style and goals.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
