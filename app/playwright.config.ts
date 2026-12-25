import { defineConfig, devices } from "@playwright/test";

// Local runs use the installed Edge; set PW_CHANNEL=chromium to use Playwright's bundled browser (CI).
const channel = process.env.PW_CHANNEL ?? "msedge";

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: true,
  use: {
    baseURL: "http://localhost:5173",
    ...devices["Pixel 7"],
    channel: channel === "chromium" ? undefined : channel,
    locale: "en-US",
  },
  webServer: { command: "npm run dev", url: "http://localhost:5173", reuseExistingServer: true },
});
