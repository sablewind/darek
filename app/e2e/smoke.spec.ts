import { test, expect } from "./fixtures";

test("shell shows the five tabs", async ({ page }) => {
  await page.goto("/");
  const tabs = page.getByRole("navigation").getByRole("link");
  await expect(tabs).toHaveText(["Home", "Search", "Saved", "Deals", "Account"]);
  await page.goto("/?lang=ar");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(tabs).toHaveText(["الرئيسية", "بحث", "المحفوظات", "الصفقات", "حسابي"]);
});
