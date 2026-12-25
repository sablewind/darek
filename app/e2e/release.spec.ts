import { readFileSync } from "node:fs";
import { test, expect } from "./fixtures";

test("AC-01.6 release workflow attaches a versioned APK and the page links to it", async ({ page }) => {
  const workflow = readFileSync(new URL("../../.github/workflows/release.yml", import.meta.url), "utf8");
  expect(workflow).toContain("release_created");
  expect(workflow).toContain("darek-$VERSION.apk");
  expect(workflow).toContain('gh release upload "$TAG"');

  const apk = "https://github.com/sablewind/darek/releases/download/darek-v0.2.0/darek-0.2.0.apk";
  await page.route("https://api.github.com/repos/sablewind/darek/releases/latest", (route) =>
    route.fulfill({ json: { tag_name: "darek-v0.2.0", assets: [{ name: "darek-0.2.0.apk", browser_download_url: apk }] } }),
  );
  await page.goto("/showcase.html");
  await expect(page.getByRole("link", { name: "Download the APK" })).toHaveAttribute("href", apk);
});

// A secret piped from Windows PowerShell can start with a byte-order mark.
test("AC-01.6 the signing key decodes despite stray bytes", () => {
  const workflow = readFileSync(new URL("../../.github/workflows/release.yml", import.meta.url), "utf8");
  expect(workflow).toContain("base64 --decode --ignore-garbage");
});
