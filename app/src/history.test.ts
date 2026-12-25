import { describe, expect, it } from "vitest";
import { seedHistory } from "./data/history";
import { pricePerMetre } from "./data/seed";
import { PROPERTIES } from "./data/seed";

describe("seed history", () => {
  const history = seedHistory(new Date(2026, 11, 25));
  it("covers at least six properties with dates before today", () => {
    expect(new Set(history.map((e) => e.property)).size).toBeGreaterThanOrEqual(6);
    expect(history.every((e) => e.from < "2026-12-25")).toBe(true);
  });
});

describe("pricePerMetre", () => {
  it("is the price over the area to two places", () => {
    expect(pricePerMetre(PROPERTIES[0])).toBe("4.09");
  });
});
