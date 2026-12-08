import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    alias: { "astro:middleware": "astro/middleware" },
  },
  test: {
    include: ["tests/unit/*.test.ts"],
  },
});
