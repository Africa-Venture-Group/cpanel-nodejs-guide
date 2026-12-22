import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Produces a minimal server bundle (.next/standalone) suited for low-RAM shared hosting.
  output: "standalone",
  compress: true,
  poweredByHeader: false,

  // Avoid Sharp native binary overhead on CloudLinux shared plans.
  images: {
    unoptimized: true,
  },

  // Bundle ESM-only packages that crash dynamic import() under LiteSpeed lsnode + Node 22.
  transpilePackages: ["next-mdx-remote"],

  // Keep only true binary/native server packages external.
  serverExternalPackages: [],
};

export default nextConfig;
