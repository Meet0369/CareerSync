import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "CareerSync — Sync Your Skills With Your Future",
    template: "%s | CareerSync",
  },
  description:
    "Personalized career navigation and guidance platform. Discover your ideal career path, analyze competency benchmarks, and follow structured roadmaps.",
  keywords: "career guidance, skill benchmarks, roadmaps, career assessment, professional pathways",
  icons: {
    icon: "/logo-icon.png",
    apple: "/logo-icon.png",
  },
};

// Runs before first paint so the saved theme is applied without a flash
const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem("theme")||"dark";document.documentElement.classList.toggle("dark",t==="dark");document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased dark`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-slate-50 dark:bg-[#0a0c14] text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" />
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-violet-600 focus:text-white focus:font-bold"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1 pt-16">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
