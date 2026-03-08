import { test, expect } from "@playwright/test";

test.describe("Cosmetology — Ingredients", () => {
  test("ingredient list renders", async ({ page }) => {
    await page.goto("/ingredients");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});

test.describe("Cosmetology — Formulator", () => {
  test("formulator page loads", async ({ page }) => {
    await page.goto("/formulator");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});

test.describe("Cosmetology — Intelligence Pages", () => {
  test("skin intelligence page loads", async ({ page }) => {
    await page.goto("/skin-intelligence");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("hair intelligence page loads", async ({ page }) => {
    await page.goto("/hair-intelligence");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
