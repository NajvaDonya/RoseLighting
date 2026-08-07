import { test, expect } from "@playwright/test";

/**
 * Critical purchase flow:
 * home → category → product → OTP login → add to cart → cart → checkout → order
 *
 * Skips when API health is down so UI work can proceed without a live backend.
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api/v1";

async function isApiUp(): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/health`, {
      signal: AbortSignal.timeout(2500),
    });
    return res.ok;
  } catch {
    return false;
  }
}

test.describe("critical purchase flow", () => {
  test.beforeEach(async () => {
    const up = await isApiUp();
    test.skip(!up, `API unavailable at ${API_URL}/health — skipping purchase flow`);
  });

  test("authenticated user can complete purchase journey", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("ROSE LIGHTING").first()).toBeVisible();
    await expect(page.getByRole("link", { name: "مشاهده مجموعه" })).toBeVisible();

    await page.getByRole("link", { name: "مشاهده مجموعه" }).click();
    await expect(page).toHaveURL(/\/categories\//);

    const productLink = page.locator('a[href^="/products/"]').first();
    if (await productLink.count()) {
      await productLink.click();
      await expect(page).toHaveURL(/\/products\//);
    } else {
      await page.goto("/products/modern-brass-chandelier-120");
    }

    await page.goto("/account");
    await page.getByPlaceholder("0912…").fill("09120000000");
    await page.getByRole("button", { name: "دریافت کد" }).click();
    await page.getByPlaceholder("123456").fill(process.env.OTP_DEV_CODE ?? "123456");
    await page.getByRole("button", { name: "ورود" }).click();
    await expect(page.getByText("ورود با موفقیت انجام شد.")).toBeVisible({ timeout: 10000 });

    await page.goto("/products/modern-brass-chandelier-120");
    const addBtn = page.getByRole("button", { name: "افزودن به سبد" });
    if (await addBtn.count()) await addBtn.click();

    await page.goto("/cart");
    await page.getByRole("link", { name: "ادامه تسویه" }).click();
    await expect(page).toHaveURL(/\/checkout/);

    await page.locator('input[name="fullName"]').fill("کاربر آزمایشی");
    await page.locator('input[name="phone"]').fill("09120000000");
    await page.locator('input[name="line1"]').fill("خیابان نمونه، پلاک ۱");
    await page.locator('input[name="city"]').fill("تهران");
    await page.locator('input[name="postalCode"]').fill("1234567890");
    await page.getByRole("button", { name: "ثبت سفارش" }).click();

    await expect(page).toHaveURL(/\/orders\//, { timeout: 15000 });
    await expect(page.getByText("جزئیات سفارش")).toBeVisible();

    await page.getByRole("button", { name: "پرداخت آزمایشی" }).click();
    await expect(page.getByText("وضعیت: PAID")).toBeVisible({ timeout: 15000 });
  });
});
