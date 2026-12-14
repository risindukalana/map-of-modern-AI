import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
// Set NEXT_PUBLIC_BASE_PATH="/<repo-name>" in CI for GitHub Project Pages,
// or leave "" for custom domains and <username>.github.io root repos.
const basePath = isProd ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
