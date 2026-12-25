import { test, expect } from "./fixtures";

test("AC-01.1 the story runs from the problem to contact", async ({ page }) => {
  await page.goto("/showcase.html");
  const ids = await page.locator("main > section").evaluateAll((sections) => sections.map((s) => s.id));
  expect(ids).toEqual(["top", "problem", "product", "audiences", "features", "demo", "business", "download", "contact"]);
  const tops = await page.locator("main > section").evaluateAll((sections) => sections.map((s) => s.getBoundingClientRect().top));
  expect(tops).toEqual([...tops].sort((a, b) => a - b));
  await expect(page.getByRole("link", { name: "Download the APK" })).toHaveAttribute("href", "https://github.com/sablewind/darek/releases/latest");
  const contact = page.locator("#contact");
  await expect(contact.getByRole("link", { name: "sablewind.dev@gmail.com" })).toHaveAttribute("href", "mailto:sablewind.dev@gmail.com");
  await expect(contact.getByRole("link", { name: "+962 7 9874 8773" })).toHaveAttribute("href", "tel:+962798748773");
});

test("AC-01.2 picking an audience shows its benefits and features", async ({ page }) => {
  await page.goto("/showcase.html");
  await expect(page.getByRole("main").getByText("A safe space, free from fraud")).toBeVisible();
  await expect(page.getByRole("main").getByText("Plan before you fly")).toBeHidden();
  await page.getByRole("tab", { name: "Foreigners and tourists" }).click();
  await expect(page.getByRole("main").getByText("Plan before you fly")).toBeVisible();
  await expect(page.getByRole("main").getByText("A safe space, free from fraud")).toBeHidden();
  await expect(page.getByRole("tabpanel").getByText("Advance booking")).toBeVisible();
});

test("AC-01.3 the whole page follows the language and its direction", async ({ page }) => {
  await page.goto("/showcase.html");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  await page.getByRole("button", { name: "العربية" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("بيتك القادم، مباشرة من مالك موثّق");
  // textContent includes hidden panels, so untranslated text cannot hide in one.
  const text = await page.locator("#root").evaluate((root) => root.textContent!);
  const latin = text.replace(/sablewind\.dev@gmail\.com|English|APK|Sablewind/g, "").match(/[A-Za-z]{2,}/g);
  expect(latin).toBeNull();
  await expect(page.locator("iframe").first()).toHaveAttribute("src", /lang=ar/);
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
});

test("AC-01.4 the live demo runs the app without an account", async ({ page }) => {
  await page.goto("/showcase.html");
  await page.getByRole("link", { name: "Try the demo" }).click();
  const demo = page.locator("#demo iframe");
  await expect(demo).toBeInViewport();
  const app = page.frameLocator("#demo iframe");
  await expect(app.getByRole("heading", { name: "Darek" })).toBeVisible();
  await app.getByRole("link", { name: "Search" }).click();
  await expect(app.getByTestId("result-count")).toBeVisible();
});

test("AC-01.5 the demo label sits by the demo and the download", async ({ page }) => {
  await page.goto("/showcase.html");
  const label = "Demo with sample data. Identity checks and payments are simulated.";
  await expect(page.locator("#demo").getByText(label)).toBeVisible();
  await expect(page.locator("#download").getByText(label)).toBeVisible();
});

test("AC-01.7 a foldable panel lists each audience's benefits and the features", async ({ page }) => {
  await page.goto("/showcase.html?lang=en");
  const panel = page.getByRole("complementary", { name: "Benefits and features" });
  await expect(panel).toBeHidden();
  await page.getByRole("button", { name: "Benefits and features" }).click();
  await expect(panel.getByRole("heading", { name: "Locals" })).toBeVisible();
  await expect(panel.getByRole("heading", { name: "Foreigners and tourists" })).toBeVisible();
  await expect(panel.getByRole("heading", { name: "Features" })).toBeVisible();
  await expect(panel).toContainText("Plan before you fly");
  await expect(panel).toContainText("Compare up to four");
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();

  await page.goto("/showcase.html?lang=ar");
  await page.getByRole("button", { name: "المزايا والفوائد" }).click();
  await expect(page.getByRole("complementary")).toContainText("المقيمون");
  await page.getByRole("button", { name: "إغلاق" }).click();
  await expect(page.getByRole("complementary")).toBeHidden();
});
