import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Profile",
  description: "Edit your academic background, goals and preferences.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
