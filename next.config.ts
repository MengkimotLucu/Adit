import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet" }];
    return [
      { source: "/admin", headers: noindex },
      { source: "/admin/:path*", headers: [...noindex, { key: "Cache-Control", value: "no-store" }] },
    ];
  },
};

export default nextConfig;
