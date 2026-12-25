import { describe, expect, it } from "vitest";
import { resolveLang, west } from "./i18n";

describe("resolveLang", () => {
  it("prefers the address, then the stored choice, then the phone", () => {
    expect(resolveLang("ar", "en", "en-US")).toBe("ar");
    expect(resolveLang(null, "ar", "en-US")).toBe("ar");
    expect(resolveLang(null, null, "ar-JO")).toBe("ar");
    expect(resolveLang("fr", null, "fr-FR")).toBe("en");
  });
  it("keeps Western digits in Arabic", () => {
    expect(west("١١٠ م²، ٤٫٨")).toBe("110 م²، 4.8");
  });
});
