import { expect, test } from "@playwright/test";

test.describe("Landing page", () => {
  test("renders hero, navigation and footer", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/JanMitra AI/);
    await expect(page.getByRole("heading", { level: 1, name: /Better Communities/ })).toBeVisible();
    await expect(page.getByRole("link", { name: /Launch Platform/ })).toBeVisible();
    await expect(page.getByRole("contentinfo")).toContainText("JanMitra AI");
  });

  test("mobile menu opens and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile-only behaviour");
    await page.goto("/");

    const menuButton = page.getByRole("button", { name: /navigation menu/i });
    await menuButton.click();
    await expect(page.locator("#mobile-nav")).toBeVisible();
    await menuButton.click();
    await expect(page.locator("#mobile-nav")).toBeHidden();
  });

  test("protected portal redirects to login without a session", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login\?redirect=%2Fadmin/);
  });
});
