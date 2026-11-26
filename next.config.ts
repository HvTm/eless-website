import type { NextConfig } from "next";

const isStaticExport = !!process.env.STATIC_EXPORT;

const nextConfig: NextConfig = {
  // Default (Vercel / `next start`): normal Next.js build in .next/.
  // STATIC_EXPORT=1 produces a plain static site in out/ (GitHub Pages, any static host).
  output: isStaticExport ? "export" : undefined,
  // GitHub Pages project sites live under /<repo-name>; the deploy workflow sets this.
  basePath: process.env.NEXT_BASE_PATH || undefined,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Security headers. Static hosts can't send headers, so only add them for server builds.
  ...(isStaticExport
    ? {}
    : {
        async headers() {
          return [
            {
              source: "/:path*",
              headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "SAMEORIGIN" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
