import { test, expect } from "./fixtures";

test("AC-09.1 valuation confirms its date", async ({ page }) => {
  await page.goto("/#/services");
  const date = new Date();
  date.setDate(date.getDate() + 1);
  while (date.getDay() !== 2) date.setDate(date.getDate() + 1);
  const iso = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  const shown = new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long" }).format(date);
  await expect(page.getByRole("button", { name: /Property valuation/ })).toHaveAttribute("aria-pressed", "true");
  await page.getByLabel("Visit date").fill(iso);
  await page.getByRole("button", { name: "Book valuation" }).click();
  // A visitor is verified first, then comes back to book.
  await page.getByRole("button", { name: "Continue with Sanad" }).click();
  await page.getByLabel("Visit date").fill(iso);
  await page.getByRole("button", { name: "Book valuation" }).click();
  await expect(page.getByRole("status")).toContainText(`Property valuation requested for ${shown}`);
});

test("AC-09.2 instalment is 620.24", async ({ page }) => {
  await page.goto("/#/mortgage");
  await page.getByRole("textbox", { name: "Property price, JOD" }).fill("100000");
  await page.getByRole("textbox", { name: "Down payment, JOD" }).fill("20000");
  await page.getByRole("textbox", { name: "Yearly rate %" }).fill("7");
  await page.getByRole("textbox", { name: "Years" }).fill("20");
  await expect(page.getByTestId("instalment")).toHaveText("620.24");
  await page.getByRole("textbox", { name: "Down payment, JOD" }).fill("120000");
  await expect(page.getByRole("alert")).toHaveText("The down payment cannot be above the price.");
  await expect(page.getByTestId("instalment")).toHaveText("—");
});
