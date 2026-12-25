import { test, expect } from "./fixtures";
import type { Page } from "@playwright/test";
import { fileURLToPath } from "node:url";

const photo = fileURLToPath(new URL("./plot.webp", import.meta.url));

async function openAsOwner(page: Page, path: string) {
  await page.goto("/#/account");
  await page.getByRole("button", { name: /Ahmad/ }).click();
  await page.goto(`/#${path}`);
}
const picker = (page: Page) => page.getByRole("application", { name: /Tap to pin/ });

test("AC-08.1 pinned land appears in search", async ({ page }) => {
  await openAsOwner(page, "/add");
  await page.getByRole("button", { name: "Land", exact: true }).click();
  await page.getByRole("textbox", { name: "Area m²" }).fill("820");
  await page.getByRole("textbox", { name: "Price, JOD" }).fill("71000");
  await page.getByLabel("Add photos").setInputFiles(photo);
  await expect(page.getByRole("img", { name: "Photo 1" })).toBeVisible();
  await picker(page).click({ position: { x: 175, y: 130 } });
  await expect(page.getByText("Pinned: Dabouq")).toBeVisible();
  await page.getByRole("button", { name: "Publish property" }).click();

  await expect(page).toHaveURL(/#\/property\//);
  await expect(page.getByRole("heading", { name: "Land in Dabouq" })).toBeVisible();
  await expect(page.getByRole("region", { name: /Satellite view/ })).toBeVisible();

  await page.goto("/#/search");
  await page.getByRole("button", { name: "Rent" }).click();
  await page.getByRole("button", { name: "2 bedrooms" }).click();
  await page.getByRole("button", { name: "List" }).click();
  await expect(page.getByRole("list", { name: "Results" }).getByRole("listitem").filter({ hasText: "71,000" })).toHaveCount(1);
  await page.getByRole("button", { name: "Map", exact: true }).click();
  await expect(page.locator(".leaflet-marker-icon", { hasText: "71k" })).toHaveCount(1);
});

test("AC-08.2 missing pin is named", async ({ page }) => {
  await openAsOwner(page, "/add");
  await page.getByRole("button", { name: "Publish property" }).click();
  for (const message of ["Enter the area", "Enter the price", "Add at least one photo", "Place the property on the map"]) {
    await expect(page.getByText(message)).toBeVisible();
  }
  await page.getByRole("textbox", { name: "Area m²" }).fill("500");
  await page.getByRole("textbox", { name: "Price, JOD" }).fill("50000");
  await page.getByLabel("Add photos").setInputFiles(photo);
  await page.getByRole("button", { name: "Publish property" }).click();
  await expect(page.getByText("Enter the area")).toHaveCount(0);
  await expect(page.getByRole("alert")).toContainText("Place the property on the map");
  await expect(page).toHaveURL(/#\/add$/);
});

test("AC-08.3 featured badge without a price", async ({ page }) => {
  await openAsOwner(page, "/deals");
  const land = page.getByRole("listitem").filter({ hasText: "Land in Dabouq" });
  await land.getByRole("button", { name: "Feature" }).click();
  await expect(land).toContainText("Featured");
  // Line by line: no line that speaks of featuring carries a price.
  expect(await page.getByRole("main").innerText()).not.toMatch(/featur[^\n]*(JOD|\d{2,})|(JOD)[^\n]*featur/i);
  await page.goto("/#/property/l1");
  await expect(page.getByText("Featured")).toBeVisible();

  await page.goto("/#/deals");
  await land.getByRole("link", { name: "Edit" }).click();
  await page.getByRole("textbox", { name: "Price, JOD" }).fill("66500");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.locator(".price")).toHaveText("66,500JOD");
});
