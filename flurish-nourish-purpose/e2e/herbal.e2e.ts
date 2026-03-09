import { test, expect } from "@playwright/test";

test.beforeEach(async ({}, testInfo) => {
  test.skip(testInfo.project.name !== "herbal", "Herbal suite only runs against the herbal project.");
});

test.describe("Herbal — Ingredients", () => {
  test("ingredient list renders cards", async ({ page }) => {
    await page.goto("/ingredients");
    const cards = page.locator('[class*="card"]');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
  });

  test("ingredient detail page renders profile", async ({ page }) => {
    await page.goto("/ingredients");
    const firstLink = page.locator('a[href*="/ingredients/"]').first();
    await firstLink.click();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});

test.describe("Herbal — Synthesizer", () => {
  test("synthesizer page loads with picker", async ({ page }) => {
    await page.goto("/synthesizer");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});

test.describe("Herbal — What If Articles", () => {
  test("what-if index page lists articles", async ({ page }) => {
    await page.goto("/what-if");
    const links = page.locator('a[href*="/what-if/"]');
    const count = await links.count();
    expect(count).toBeGreaterThan(0);
  });
});

test.describe("Herbal — Recipes", () => {
  test("recipes page loads", async ({ page }) => {
    await page.goto("/recipes");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
