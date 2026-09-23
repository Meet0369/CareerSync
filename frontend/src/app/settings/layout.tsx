import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings",
  description: "Account and appearance settings.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
