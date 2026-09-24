import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Resume Builder",
  description: "Build, edit and download your resume, then apply for jobs.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
