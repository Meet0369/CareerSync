import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Career Assessment",
  description: "Answer five short sections to get personalized career recommendations.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
