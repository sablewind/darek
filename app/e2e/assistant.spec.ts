import { test, expect } from "./fixtures";

async function ask(page: import("@playwright/test").Page, question: string) {
  await page.getByRole("textbox", { name: "Ask" }).fill(question);
  await page.getByRole("button", { name: "Send" }).click();
  return page.getByTestId("turn").last();
}

test("AC-04.1 studios under 300", async ({ page }) => {
  await page.goto("/#/assistant");
  const reply = await ask(page, "furnished studio under 300");
  await expect(reply).toContainText("I found 2");
  await expect(reply.getByRole("link")).toHaveCount(2);
  await expect(reply).toContainText("Studio in Jubeiha");
  await expect(reply).toContainText("Studio in Sweileh");
  for (const price of await reply.locator(".price").allInnerTexts()) expect(Number.parseInt(price, 10)).toBeLessThan(300);
  await reply.getByRole("link").first().click();
  await expect(page).toHaveURL(/#\/property\/s1$/);
});

test("AC-04.2 unknown question offers suggestions", async ({ page }) => {
  await page.goto("/#/assistant");
  const reply = await ask(page, "what is the weather");
  await expect(reply).toContainText("I can help you find property");
  await expect(reply.getByRole("button")).toHaveCount(3);
  await reply.getByRole("button", { name: "Land for sale" }).click();
  await expect(page.getByTestId("turn").last()).toContainText("Land in Dabouq");
});
