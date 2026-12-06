import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained server bundle for Docker images; Vercel uses its native Next.js runtime
  output: process.env.VERCEL ? undefined : "standalone",
};

export default nextConfig;
