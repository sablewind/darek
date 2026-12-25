import { describe, expect, it } from "vitest";
import { answer } from "./assistant";
import { PROPERTIES } from "./data/seed";

const ids = (q: string) => answer(q, PROPERTIES)?.map((p) => p.id);

describe("answer", () => {
  it("reads type, furnishing and price in both languages", () => {
    expect(ids("furnished studio under 300")).toEqual(["s1", "s2"]);
    expect(ids("استوديو مفروش أقل من ٣٠٠")).toEqual(["s1", "s2"]);
  });
  it("reads area, deal and needs", () => {
    expect(ids("land for sale")).toContain("l1");
    expect(answer("flats in Abdoun", PROPERTIES)?.every((p) => p.hood === "abdoun")).toBe(true);
    expect(answer("شقة عائلية", PROPERTIES)?.every((p) => p.beds >= 3)).toBe(true);
    expect(answer("near my work", PROPERTIES)?.[0].workMin).toBeLessThanOrEqual(12);
  });
  it("returns nothing for a question it cannot match", () => {
    expect(answer("what is the weather", PROPERTIES)).toBeNull();
    expect(answer("ما هو الطقس", PROPERTIES)).toBeNull();
  });
});
