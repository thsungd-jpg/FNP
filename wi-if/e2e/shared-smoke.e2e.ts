import { test, expect } from "@playwright/test";

test.describe("Smoke tests", () => {
  test("homepage loads and renders heading", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/wi-if/i);
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toBeVisible();
  });

  test("ingredients page is reachable", async ({ page }) => {
    await page.goto("/ingredients");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("login page renders form", async ({ page }) => {
    await page.goto("/login");
    await expect(page.getByRole("button", { name: /sign in|log in/i })).toBeVisible();
  });

  test("404 page renders for unknown routes", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByText(/not found/i)).toBeVisible();
  });
});

test.describe("Navigation", () => {
  test("edition nav links are visible", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation");
    await expect(nav).toBeVisible();
  });

  test("main nav links work", async ({ page }) => {
    await page.goto("/");
    const ingredientsLink = page.getByRole("link", { name: /ingredient/i });
    await expect(ingredientsLink).toBeVisible();
    await ingredientsLink.click();
    await expect(page).toHaveURL(/ingredient/i);
  });
});

test.describe("Accessibility basics", () => {
  test("page has lang attribute", async ({ page }) => {
    await page.goto("/");
    const lang = await page.locator("html").getAttribute("lang");
    expect(lang).toBe("en");
  });

  test("all images have alt text", async ({ page }) => {
    await page.goto("/");
    const images = page.locator("img");
    const count = await images.count();
    for (let i = 0; i < count; i++) {
      const alt = await images.nth(i).getAttribute("alt");
      expect(alt).toBeTruthy();
    }
  });

  test("main landmark exists", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("main")).toBeVisible();
  });
});
