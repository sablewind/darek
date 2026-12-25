import { test, expect } from "./fixtures";
import type { Page } from "@playwright/test";

/** A day button in the month on screen. */
const day = (page: Page, n: number) => page.getByRole("button", { name: new RegExp(`^${n} \\p{L}+`, "u") });

async function verify(page: Page) {
  await page.goto("/#/verify");
  await page.getByRole("button", { name: "Continue with Sanad" }).click();
}
async function become(page: Page, name: string) {
  await page.goto("/#/account");
  await page.getByRole("button", { name: new RegExp(name) }).click();
}

test("AC-06.1 six-month offer waits", async ({ page }) => {
  await verify(page);
  await page.goto("/#/offer/p3");
  await page.getByRole("button", { name: "6 months" }).click();
  await day(page, 1).click();
  const send = page.getByRole("button", { name: /^Send offer for 1 \w+ to (28|29|30|31) \w+$/ });
  await send.click();
  await expect(page.getByRole("status")).toContainText("Offer sent");
  await page.getByRole("link", { name: "See your offers" }).click();
  const offer = page.getByRole("list", { name: "Your offers" }).getByRole("listitem").first();
  await expect(offer).toContainText("6 months");
  await expect(offer).toContainText("Waiting");
});

test("AC-06.2 accept shows on both sides and books the dates", async ({ page }) => {
  await verify(page);
  await page.goto("/#/offer/p1");
  await page.getByRole("button", { name: /^Send offer for 7 / }).click();

  await become(page, "Ahmad");
  await page.getByRole("link", { name: "Deals" }).click();
  const card = page.getByRole("article").filter({ hasText: "Lina" }).first();
  await card.getByRole("button", { name: "Accept offer" }).click();
  await expect(card).toContainText("Accepted");

  await become(page, "Lina");
  await page.goto("/#/deals");
  await expect(page.getByRole("list", { name: "Your offers" }).getByRole("listitem").first()).toContainText("Accepted");
  await page.goto("/#/offer/p1");
  await expect(day(page, 7)).toHaveAccessibleName(/booked/);
});

test("AC-06.3 one day overlap is refused", async ({ page }) => {
  await verify(page);
  await page.goto("/#/offer/p1");
  // The current lease ends on the 4th of the month on screen.
  await expect(day(page, 4)).toHaveAccessibleName(/booked/);
  await expect(day(page, 5)).not.toHaveAccessibleName(/booked/);
  await day(page, 4).click();
  await expect(page.getByRole("alert")).toHaveText("These dates are taken");
  await expect(page.getByRole("button", { name: /^Send offer/ })).toBeDisabled();
  await day(page, 5).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /^Send offer/ })).toBeEnabled();
});
