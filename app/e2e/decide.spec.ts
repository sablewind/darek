import { test, expect } from "./fixtures";

test("AC-05.1 save into a suggested, new or existing group", async ({ page }) => {
  await page.goto("/#/property/p2");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  const sheet = page.getByRole("dialog");
  await sheet.getByRole("button", { name: /Abdoun rentals/ }).click();
  await expect(sheet).toHaveCount(0);

  await page.getByRole("button", { name: "Save", exact: true }).click();
  await sheet.getByRole("button", { name: /For my parents/ }).click();
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await sheet.getByRole("textbox", { name: "New group name" }).fill("Weekend list");
  await sheet.getByRole("button", { name: "Create and save" }).click();

  await page.goto("/#/saved");
  const group = (name: string) => page.getByRole("region", { name });
  await expect(group("Abdoun rentals")).toContainText("1");
  await expect(group("For my parents")).toContainText("5");
  await expect(group("Weekend list")).toContainText("1");
});

test("AC-05.2 compare side by side without internet", async ({ page, context }) => {
  await page.goto("/#/saved");
  await context.setOffline(true);
  await page.getByRole("link", { name: "Compare 3 from Near work" }).click();
  const table = page.getByRole("table");
  await expect(table.getByRole("columnheader")).toHaveCount(3);
  await expect(table.getByRole("row", { name: /JOD per m²/ })).toContainText("4.09");
  await expect(table.getByRole("row", { name: /JOD per m²/ })).toContainText("4.47");
  await expect(table.getByRole("row", { name: /JOD per m²/ })).toContainText("3.47");
  await expect(page.getByText("Deir Ghbar costs least per m² and has the most space.")).toBeVisible();
});

test("AC-05.3 a fifth property is refused", async ({ page }) => {
  await page.goto("/#/compare");
  const add = page.getByRole("combobox", { name: "Add a property" });
  const headers = page.getByRole("table").getByRole("columnheader");
  await add.selectOption("p5");
  await expect(headers).toHaveCount(4);
  await add.selectOption("p6");
  await expect(page.getByRole("alert")).toHaveText("You can compare up to 4");
  await expect(headers).toHaveCount(4);

  await page.goto("/#/property/p7");
  await page.getByRole("link", { name: "Compare" }).click();
  await expect(page.getByRole("alert")).toHaveText("You can compare up to 4");
  await expect(headers).toHaveCount(4);
});

test("AC-05.4 property history, newest first, without internet", async ({ page, context }) => {
  await page.goto("/#/property/p3");
  await context.setOffline(true);
  await page.getByRole("link", { name: "History" }).click();
  const events = page.getByRole("list", { name: "History" }).getByRole("listitem");
  await expect(events.filter({ hasText: "Rented" })).toHaveCount(2);
  const years = (await events.locator("time").allInnerTexts()).map((d) => Math.max(...d.match(/\d{4}/g)!.map(Number)));
  expect(years).toEqual([...years].sort((a, b) => b - a));
  await expect(page.getByText("Only events recorded in Darek.")).toBeVisible();

  await page.goto("/#/history/p4");
  await expect(page.getByText("Nothing recorded in Darek yet")).toBeVisible();
});
