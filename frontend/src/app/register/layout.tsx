import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a free CareerSync account.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
