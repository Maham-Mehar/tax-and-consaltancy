import { test, expect } from "@playwright/test";

test.describe("AccuTax admin", () => {
  test("redirects root to admin dashboard", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/admin\/dashboard/);
  });

  test("admin dashboard renders", async ({ page }) => {
    await page.goto("/admin/dashboard");
    await expect(page.getByRole("heading", { name: /Admin dashboard/i })).toBeVisible();
  });
});