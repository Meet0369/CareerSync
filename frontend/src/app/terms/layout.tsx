import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms for using CareerSync.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
