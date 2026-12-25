import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import tokens from "../../docs/02-ux/tokens.json";

const css = readFileSync(new URL("./theme.css", import.meta.url), "utf8");
const block = (selector: string) => css.slice(css.indexOf(selector), css.indexOf("}", css.indexOf(selector)));

describe("theme.css follows tokens.json", () => {
  for (const [theme, selector] of [["light", ":root {"], ["dark", "[data-theme=dark] {"]] as const) {
    it(`${theme} colours`, () => {
      for (const [name, token] of Object.entries(tokens.color[theme])) {
        if (typeof token === "object") expect(block(selector)).toContain(`--${name}: ${token.$value};`);
      }
    });
  }
});
