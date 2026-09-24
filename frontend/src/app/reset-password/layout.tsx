import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Choose a new CareerSync password.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
