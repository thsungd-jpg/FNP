import { defineConfig, devices } from "@playwright/test";

const BASE_URLS = {
  herbal: "http://localhost:3000",
  cosmetology: "http://localhost:3001",
  vitality: "http://localhost:3002",
};

export default defineConfig({
  testDir: "./e2e",
  testMatch: "**/*.e2e.ts",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? "github" : "html",
  use: {
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "herbal",
      use: { ...devices["Desktop Chrome"], baseURL: BASE_URLS.herbal },
    },
    {
      name: "cosmetology",
      use: { ...devices["Desktop Chrome"], baseURL: BASE_URLS.cosmetology },
    },
    {
      name: "vitality",
      use: { ...devices["Desktop Chrome"], baseURL: BASE_URLS.vitality },
    },
  ],
  webServer: [
    {
      command: "pnpm --filter @wi-if/herbal run dev",
      url: BASE_URLS.herbal,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
    {
      command: "pnpm --filter @wi-if/cosmetology run dev",
      url: BASE_URLS.cosmetology,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
    {
      command: "pnpm --filter @wi-if/vitality run dev",
      url: BASE_URLS.vitality,
      reuseExistingServer: !process.env.CI,
      timeout: 60_000,
    },
  ],
});
