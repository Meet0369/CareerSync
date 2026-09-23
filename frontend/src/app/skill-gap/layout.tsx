import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skill Gap Analysis",
  description: "See which skills you have and which you still need for your target career.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
