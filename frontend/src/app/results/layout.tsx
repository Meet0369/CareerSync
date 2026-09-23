import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Career Matches",
  description: "Your ranked career matches with a full score breakdown.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
