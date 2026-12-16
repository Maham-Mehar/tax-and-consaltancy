import { test, expect } from "@playwright/test";

const SERVICE_SLUGS = [
  "fbr-tax-filing",
  "ntn-registration",
  "secp-company-registration",
  "sole-proprietorship-registration",
  "aop-partnership-registration",
  "dnbfb-aml-compliance",
];

test.describe("AccuTax website — public", () => {
  test("homepage hero and services", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        name: /Empowering Your.*Financial Future/i,
      }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /Get Started/i }).first()).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "Tax, Accounting & Business Support",
        exact: true,
      }),
    ).toBeVisible();
  });

  for (const slug of SERVICE_SLUGS) {
    test(`service page: ${slug}`, async ({ page }) => {
      await page.goto(`/services/${slug}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await expect(page.getByText("Application steps")).toBeVisible();
    });
  }
});