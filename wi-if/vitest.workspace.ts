import { defineWorkspace } from "vitest/config";

export default defineWorkspace([
  // Pure/unit packages — no DOM needed
  {
    test: {
      name: "packages",
      include: ["packages/*/src/**/*.test.ts"],
      exclude: ["e2e/**", "node_modules/**"],
      environment: "node",
    },
  },
  // React component tests — need jsdom
  {
    test: {
      name: "react",
      include: [
        "packages/*/src/**/*.test.tsx",
        "apps/*/src/**/*.test.tsx",
      ],
      exclude: ["e2e/**", "node_modules/**"],
      environment: "jsdom",
      setupFiles: ["./vitest.setup.ts"],
    },
  },
]);
