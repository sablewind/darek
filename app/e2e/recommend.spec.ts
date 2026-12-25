import { test, expect } from "./fixtures";

test("AC-03.1 offer asks for verification first", async ({ page }) => {
  await page.goto("/#/property/p1");
  await page.getByRole("link", { name: "Pick dates and send an offer" }).click();
  await expect(page.getByRole("heading", { name: "Verify once, then deal directly" })).toBeVisible();
  await page.getByRole("button", { name: "Continue with Sanad" }).click();
  await expect(page).toHaveURL(/#\/offer\/p1$/);
  await expect(page.getByRole("heading", { name: "Choose your term" })).toBeVisible();

  await page.goto("/#/account");
  await expect(page.getByRole("button", { name: /Lina/ })).toContainText("Verified");
  await page.goto("/#/property/p1");
  await page.getByRole("link", { name: "Message" }).click();
  await expect(page).toHaveURL(/#\/messages\/p1$/);
});

test("AC-03.2 the feed suits the person and says why each home fits", async ({ page }) => {
  const first = page.getByRole("article").first();
  const verify = async (button: string) => {
    await page.goto("/#/verify");
    await page.getByRole("button", { name: button }).click();
  };
  await verify("Continue with Sanad");
  await page.goto("/");
  await expect(first).toContainText("Two-bedroom flat in Abdoun");
  await expect(first).toContainText("12 minutes from your work, within your budget");

  await page.goto("/#/account");
  await page.getByRole("button", { name: /Samer/ }).click();
  await verify("Continue with Sanad");
  await page.goto("/");
  await expect(first).toContainText(/room for the family/i);
});

test("AC-03.3 verification alone personalises the feed, without saying what was read", async ({ page }) => {
  const first = page.getByRole("article").first();
  await page.goto("/#/account");
  await expect(page.getByText("Change your situation")).toHaveCount(0);
  await page.getByRole("button", { name: /Daniel/ }).click();
  await page.goto("/");
  await expect(page.getByText(/^For /)).toHaveCount(0);
  await expect(page.getByText(/near your university/i)).toHaveCount(0);

  await page.goto("/#/verify");
  await page.getByRole("button", { name: "Continue with passport" }).click();
  await page.goto("/");
  await expect(first).toContainText("Studio in Jubeiha");
  await expect(first).toContainText(/near your university/i);
  await expect(page.getByText(/passport|From your/i)).toHaveCount(0);
});

test("AC-03.3 the preview address does not personalise another person's feed", async ({ page }) => {
  await page.goto("/#/account");
  await page.getByRole("button", { name: /Daniel/ }).click();
  await page.goto("/?preview=1#/");
  await expect(page.getByRole("article").first()).toBeVisible();
  await expect(page.getByText(/near your university/i)).toHaveCount(0);
});
