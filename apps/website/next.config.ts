import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  transpilePackages: [
    "@accutax/backend",
    "@accutax/types",
    "@accutax/ui",
    "@accutax/validation",
    "@accutax/api-contracts",
  ],
  serverExternalPackages: ["@prisma/client", "@accutax/database"],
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