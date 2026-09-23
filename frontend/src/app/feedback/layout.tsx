import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Feedback & Support",
  description: "Send feedback or ask for help with your CareerSync account.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
