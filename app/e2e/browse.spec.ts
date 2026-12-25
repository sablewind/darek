import { test, expect } from "./fixtures";

test("AC-02.1 Arabic for an Arabic phone, English otherwise, with a manual switch", async ({ browser }) => {
  for (const [locale, lang] of [["ar-JO", "ar"], ["fr-FR", "en"]] as const) {
    const context = await browser.newContext({ locale, baseURL: "http://localhost:5173" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await context.close();
  }
  const context = await browser.newContext({ locale: "en-US", baseURL: "http://localhost:5173" });
  const page = await context.newPage();
  await page.goto("/?lang=en#/account");
  await page.getByRole("button", { name: "العربية" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await context.close();
});

test("AC-02.2 filters show only matches, with the same count in list and map", async ({ page }) => {
  await page.goto("/#/search");
  const count = page.getByTestId("result-count");
  const pins = page.locator(".leaflet-marker-icon");
  const results = page.getByRole("list", { name: "Results" }).getByRole("listitem");
  await expect(count).toHaveText("5 properties");
  await expect(pins).toHaveCount(5);
  await page.getByRole("button", { name: "List" }).click();
  await expect(results).toHaveCount(5);
  for (const item of await results.all()) await expect(item).toContainText("2 bed");

  await page.getByRole("button", { name: "2 bedrooms" }).click();
  await expect(count).not.toHaveText("5 properties");
  const n = await results.count();
  await expect(count).toHaveText(`${n} properties`);
  await page.getByRole("button", { name: "Map", exact: true }).click();
  await expect(pins).toHaveCount(n);

  await page.getByRole("textbox", { name: "Search by area" }).fill("nowhere at all");
  await expect(count).toHaveText("0 properties");
  await expect(page.getByText("No property matches")).toBeVisible();
});

test("AC-02.3 property page shows photos, price, details, verification and satellite view", async ({ page }) => {
  await page.goto("/#/property/p1");
  await expect(page.getByText("1 / 8")).toBeVisible();
  await expect(page.locator(".price")).toHaveText("450JOD a month");
  await expect(page.getByText("2 bed, 1 bath, 110 m², third floor, furnished")).toBeVisible();
  await expect(page.getByText("Ownership checked")).toBeVisible();
  await expect(page.getByRole("region", { name: /Satellite view/ })).toBeVisible();
  await expect(page.getByText("Esri, Maxar")).toBeVisible();

  await page.goto("/#/property/s2");
  await expect(page.getByText("Not verified yet")).toBeVisible();
  await expect(page.getByText("Ownership checked")).toHaveCount(0);
});

test("AC-02.4 a dark phone theme gives the dark app", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(10, 26, 29)");
});

test("AC-02.5 Buy shows the properties for sale, on the home feed and in search", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Buy", exact: true }).click();
  const cards = page.getByRole("article");
  expect(await cards.count()).toBeGreaterThanOrEqual(12);
  await expect(page.getByText("JOD a month")).toHaveCount(0);

  await page.goto("/#/search");
  await page.getByRole("button", { name: "Buy", exact: true }).click();
  await page.getByRole("button", { name: "List" }).click();
  const results = page.getByRole("list", { name: "Results" });
  expect(await results.getByRole("listitem").count()).toBeGreaterThanOrEqual(12);
  await expect(results).toContainText("Land in Dabouq");
  await expect(results).toContainText("2 bed");
  await expect(results.getByText("JOD a month")).toHaveCount(0);
});

test("AC-02.5 the map of homes for sale shows every pin", async ({ page }) => {
  await page.goto("/#/search");
  await page.getByRole("button", { name: "Buy", exact: true }).click();
  const map = (await page.locator(".livemap").boundingBox())!;
  const pins = page.locator(".leaflet-marker-icon");
  await expect(pins).toHaveCount(16);
  await expect
    .poll(async () => {
      const boxes = await Promise.all((await pins.all()).map((pin) => pin.boundingBox()));
      return boxes.filter((b) => b && b.x + b.width / 2 >= map.x && b.x + b.width / 2 <= map.x + map.width && b.y + b.height / 2 >= map.y && b.y + b.height / 2 <= map.y + map.height).length;
    })
    .toBe(16);
});

test("AC-02.5 choosing For sale in the filters also lists every sale", async ({ page }) => {
  await page.goto("/#/search");
  await page.getByRole("button", { name: "Filters" }).click();
  await page.getByLabel("Rent or sale").selectOption("sale");
  await expect(page.getByTestId("result-count")).toHaveText("16 properties");
});
