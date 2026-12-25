import { test, expect } from "./fixtures";
import type { Page } from "@playwright/test";

async function openDeal(page: Page) {
  await page.goto("/#/verify");
  await page.getByRole("button", { name: "Continue with Sanad" }).click();
  await page.goto("/#/deals");
}
const step = (page: Page, name: string) => page.getByRole("list", { name: "Deal steps" }).getByRole("listitem").filter({ hasText: name });
const log = (page: Page) => page.getByRole("list", { name: "Deal log" }).getByRole("listitem");

test("AC-07.1 completing a step opens the next", async ({ page }) => {
  await page.goto("/#/verify");
  await page.getByRole("button", { name: "Continue with Sanad" }).click();
  await page.goto("/#/offer/p1");
  await page.getByRole("button", { name: /^Send offer/ }).click();
  await page.goto("/#/account");
  await page.getByRole("button", { name: /Ahmad/ }).click();
  await page.goto("/#/deals");
  const card = page.getByRole("article").filter({ hasText: "Lina" }).first();
  await card.getByRole("button", { name: "Accept offer" }).click();
  await card.getByRole("link", { name: "Open the deal" }).click();

  await expect(step(page, "Agreement")).toHaveAttribute("aria-current", "step");
  await page.getByRole("button", { name: "Sign the agreement" }).click();
  await expect(step(page, "Documents")).toHaveAttribute("aria-current", "step");
  await page.getByRole("button", { name: "Confirm the documents" }).click();
  await expect(step(page, "Escrow payment")).toHaveAttribute("aria-current", "step");
  await page.getByRole("button", { name: "Pay 900 JOD into escrow" }).click();
  await expect(step(page, "Handover")).toHaveAttribute("aria-current", "step");
  await page.getByRole("button", { name: "Confirm the handover" }).click();
  await expect(page.getByText("Deal complete")).toBeVisible();
});

test("AC-07.2 everything in an active deal is logged with its time", async ({ page }) => {
  await openDeal(page);
  const before = await log(page).count();
  await page.getByRole("link", { name: "Message" }).click();
  await page.getByRole("textbox", { name: "Message" }).fill("When do I get the keys?");
  await page.getByRole("button", { name: "Send" }).click();
  await expect(page.getByRole("log").locator(".bubble")).toHaveCount(2);
  await page.getByRole("link", { name: "Back" }).click();
  // The message and the reply it got.
  await expect(log(page)).toHaveCount(before + 2);
  await expect(log(page).nth(1)).toContainText("message sent");
  await expect(log(page).first()).toContainText(/Today \d{1,2}:\d{2}/);
});

test("AC-07.3 a message shows in the conversation and gets a reply", async ({ page }) => {
  await openDeal(page);
  await page.goto("/#/property/p3");
  await page.getByRole("link", { name: "Message" }).click();
  await expect(page.getByRole("heading", { name: "Rania Haddadin" })).toBeVisible();
  await page.getByRole("button", { name: "Is it still available?" }).click();
  await page.getByRole("button", { name: "Send" }).click();
  const thread = page.getByRole("log").locator(".bubble");
  await expect(thread.nth(0)).toHaveText("Is it still available?");
  await expect(thread.nth(1)).toContainText("Yes");
});

test("AC-07.4 review and dispute show their status", async ({ page }) => {
  await openDeal(page);
  await page.getByRole("link", { name: "Review or report a problem" }).click();
  await page.getByRole("button", { name: "Publish review" }).click();
  await expect(page.getByText("Choose a number of stars")).toBeVisible();
  await expect(page.getByText("Write a few words")).toBeVisible();
  await page.getByRole("button", { name: "4 stars" }).click();
  await page.getByRole("textbox", { name: "What should others know?" }).fill("Honest and on time.");
  await page.getByRole("button", { name: "Publish review" }).click();
  await expect(page.getByRole("list", { name: "Your reviews" })).toContainText("Published");

  await page.getByRole("button", { name: "Report a problem" }).click();
  await page.getByRole("textbox", { name: "What went wrong?" }).fill("The heater does not work.");
  await page.getByRole("button", { name: "Send the report" }).click();
  await expect(page.getByRole("list", { name: "Your disputes" }).getByRole("listitem").first()).toContainText("Under review");
});

test("AC-07.5 no platform fee amount is shown", async ({ page }) => {
  await openDeal(page);
  const main = page.getByRole("main");
  await expect(main).toContainText("Rent");
  await expect(main).toContainText("Deposit");
  await expect(main).toContainText("Any service fee is shown before you confirm.");
  expect(await main.innerText()).not.toMatch(/fee[^.\n]*\d|\d[^.\n]*fee|%/i);
});

test("AC-07.2 a review and a dispute on an active deal are logged", async ({ page }) => {
  await openDeal(page);
  const before = await log(page).count();
  await page.getByRole("link", { name: "Review or report a problem" }).click();
  await expect(page.getByRole("heading", { name: /Ahmad/ })).toBeVisible();
  await page.getByRole("button", { name: "4 stars" }).click();
  await page.getByRole("textbox", { name: "What should others know?" }).fill("Honest and on time.");
  await page.getByRole("button", { name: "Publish review" }).click();
  await page.getByRole("button", { name: "Report a problem" }).click();
  await page.getByRole("textbox", { name: "What went wrong?" }).fill("The heater does not work.");
  await page.getByRole("button", { name: "Send the report" }).click();
  await page.getByRole("link", { name: "Back" }).click();
  await expect(log(page)).toHaveCount(before + 2);
  await expect(log(page).first()).toContainText("problem reported");
  await expect(log(page).nth(1)).toContainText("review published");
});

test("AC-06.1 an owner is not offered to send an offer", async ({ page }) => {
  await page.goto("/#/account");
  await page.getByRole("button", { name: /Ahmad/ }).click();
  await page.goto("/#/property/p1");
  await expect(page.getByRole("link", { name: /send an offer/ })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Switch to a home seeker to continue" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Message", exact: true })).toHaveCount(0);
  await page.goto("/#/offer/p1");
  await expect(page.getByRole("button", { name: /^Send offer/ })).toHaveCount(0);
});
