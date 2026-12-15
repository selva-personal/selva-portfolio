import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Tests build into their own folder, so they never disturb a running dev server.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: { qualities: [75, 90] },
  // Set here because netlify.toml headers don't reach pages Next.js serves.
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ],
    },
  ],
};

export default nextConfig;
