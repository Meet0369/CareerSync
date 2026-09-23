import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Progress",
  description: "Track each step of your CareerSync journey.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
