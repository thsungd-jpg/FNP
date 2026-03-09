import { test, expect } from "@playwright/test";

test.beforeEach(async ({}, testInfo) => {
  test.skip(testInfo.project.name !== "vitality", "Vitality suite only runs against the vitality project.");
});

test.describe("Vitality — Encyclopedia", () => {
  test("encyclopedia page renders", async ({ page }) => {
    await page.goto("/encyclopedia");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});

test.describe("Vitality — Circadian Atlas", () => {
  test("circadian atlas page loads", async ({ page }) => {
    await page.goto("/circadian-atlas");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});

test.describe("Vitality — Tools", () => {
  test("synthesizer page loads", async ({ page }) => {
    await page.goto("/synthesizer");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("PRAL calculator page loads", async ({ page }) => {
    await page.goto("/pral-calculator");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("fasting protocol page loads", async ({ page }) => {
    await page.goto("/fasting-protocol");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});

test.describe("Vitality — Evidence", () => {
  test("evidence framework page loads", async ({ page }) => {
    await page.goto("/evidence-framework");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
