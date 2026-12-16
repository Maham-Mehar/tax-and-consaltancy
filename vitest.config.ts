import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts", "packages/**/__tests__/**/*.test.ts"],
  },
  resolve: {
    alias: {
      "@accutax/types": path.resolve(__dirname, "packages/types/src"),
      "@accutax/validation": path.resolve(__dirname, "packages/validation/src"),
      "@accutax/backend": path.resolve(__dirname, "packages/backend/src"),
      "server-only": path.resolve(__dirname, "tests/mocks/server-only.ts"),
    },
  },
});