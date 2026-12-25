import { test as base, expect } from "@playwright/test";

// Map tiles and the release lookup come from the internet; tests never depend on them.
export const test = base.extend({
  context: async ({ context }, use) => {
    await context.route("**/server.arcgisonline.com/**", (r) => r.abort());
    await context.route("https://api.github.com/**", (r) => r.abort());
    await use(context);
  },
});
export { expect };
