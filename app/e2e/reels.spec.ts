import { test, expect } from "./fixtures";

const slides = "[data-testid=reel]";

test("AC-02.6 reels show one home at a time, and a swipe up brings the next", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Reels" }).click();
  const first = page.locator(slides).nth(0);
  const second = page.locator(slides).nth(1);
  await expect(first).toBeInViewport({ ratio: 0.9 });
  await expect(second).not.toBeInViewport({ ratio: 0.5 });
  await expect(first).toContainText("450");
  await expect(first).toContainText("Two-bedroom flat in Abdoun");
  await expect(first).toContainText("110 m²");

  await first.hover();
  await page.mouse.wheel(0, 700);
  await expect(second).toBeInViewport({ ratio: 0.9 });
  const title = await second.getByRole("heading").innerText();
  await second.getByRole("link", { name: "View home" }).click();
  await expect(page.getByRole("heading", { name: title })).toBeVisible();

  // Coming back lands on the same home.
  await page.getByRole("link", { name: "Back" }).click();
  await expect(page.locator(slides).nth(1)).toBeInViewport({ ratio: 0.9 });
});

test("AC-02.6 the photos of the home on screen move by themselves, and a tap pauses them", async ({ page }) => {
  await page.goto("/#/reels");
  const first = page.locator(slides).nth(0);
  const photo = first.locator("img.on");
  await expect(photo).not.toHaveCSS("animation-name", "none");
  const src = await photo.getAttribute("src");
  await page.waitForTimeout(4000);
  await expect(photo).not.toHaveAttribute("src", src!);

  await first.getByRole("button", { name: "Pause" }).click();
  const held = await photo.getAttribute("src");
  await page.waitForTimeout(4500);
  await expect(photo).toHaveAttribute("src", held!);
});

test("AC-02.6 reduced motion keeps the photos still until tapped", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#/reels");
  const first = page.locator(slides).nth(0);
  const photo = first.locator("img.on");
  await expect(photo).toHaveCSS("animation-name", "none");
  const src = await photo.getAttribute("src");
  await page.waitForTimeout(4500);
  await expect(photo).toHaveAttribute("src", src!);
  await first.getByRole("button", { name: "Next photo" }).click();
  await expect(photo).not.toHaveAttribute("src", src!);
});

test("AC-02.6 pausing keeps the time already watched", async ({ page }) => {
  await page.goto("/#/reels");
  const first = page.locator(slides).nth(0);
  const photo = first.locator("img.on");
  const src = await photo.getAttribute("src");
  await page.waitForTimeout(2500);
  await first.getByRole("button", { name: "Pause" }).click();
  await page.waitForTimeout(2000);
  await first.getByRole("button", { name: "Play" }).click();
  // About a second is left, not another three and a half.
  await expect(photo).not.toHaveAttribute("src", src!, { timeout: 2200 });
});

test("AC-02.6 a featured home is labelled in reels too", async ({ page }) => {
  await page.goto("/#/reels");
  await expect(page.locator(slides).nth(0)).toContainText("Featured");
});
