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

test("AC-03.2 foreign student sees a university studio first with its reason", async ({ page }) => {
  const first = page.getByRole("article").first();
  await page.goto("/");
  await expect(first).toContainText("Two-bedroom flat in Abdoun");
  await expect(first).toContainText("12 minutes from your work, within your budget");

  await page.getByRole("link", { name: "Change" }).click();
  await page.getByRole("button", { name: /Daniel/ }).click();
  await page.getByRole("link", { name: "Home" }).click();
  await expect(first).toContainText("Studio in Jubeiha");
  await expect(first).toContainText(/near your university/i);

  await page.getByRole("link", { name: "Change" }).click();
  await page.getByText("Change your situation").click();
  await page.getByRole("checkbox", { name: "Student" }).uncheck();
  await page.getByRole("checkbox", { name: "Married" }).check();
  await page.getByRole("link", { name: "Home" }).click();
  await expect(first).not.toContainText("Studio in Jubeiha");
  await expect(first).toContainText(/room for the family/i);
});
