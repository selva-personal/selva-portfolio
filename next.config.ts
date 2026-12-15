import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Tests build into their own folder, so they never disturb a running dev server.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: { qualities: [75, 90] },
};

export default nextConfig;
