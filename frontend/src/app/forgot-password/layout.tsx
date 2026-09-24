import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Get a link to reset your CareerSync password.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
