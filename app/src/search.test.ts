import { describe, expect, it } from "vitest";
import { PROPERTIES } from "./data/seed";
import { defaultFilters, filterProperties } from "./search";

describe("seed data", () => {
  it("has 24 properties with unique ids, some unverified", () => {
    expect(PROPERTIES).toHaveLength(24);
    expect(new Set(PROPERTIES.map((p) => p.id)).size).toBe(24);
    expect(PROPERTIES.some((p) => !p.verified)).toBe(true);
  });
});

describe("filterProperties", () => {
  it("starts on two-bedroom rentals", () => {
    const found = filterProperties(PROPERTIES, defaultFilters);
    expect(found).toHaveLength(5);
    expect(found.every((p) => p.deal === "rent" && p.beds === 2)).toBe(true);
  });
  it("matches an area in either language", () => {
    const all = { ...defaultFilters, deal: "any" as const, beds: 0 };
    expect(filterProperties(PROPERTIES, { ...all, query: "دابوق" }).length).toBeGreaterThan(0);
    expect(filterProperties(PROPERTIES, { ...all, query: "dabouq" })).toEqual(filterProperties(PROPERTIES, { ...all, query: "دابوق" }));
  });
  it("combines type, price and verification", () => {
    const found = filterProperties(PROPERTIES, { ...defaultFilters, beds: 0, type: "studio", maxPrice: 300, verifiedOnly: true });
    expect(found.map((p) => p.id)).toEqual(["s1"]);
  });
});
