import { describe, expect, it } from "vitest";
import { monthlyInstalment } from "./mortgage";

describe("monthlyInstalment", () => {
  it("amortises the loan monthly", () => {
    expect(monthlyInstalment(100000, 20000, 7, 20)?.toFixed(2)).toBe("620.24");
  });
  it("divides evenly at no interest", () => {
    expect(monthlyInstalment(12000, 0, 0, 10)).toBe(100);
  });
  it("refuses values that make no sense", () => {
    expect(monthlyInstalment(100000, 120000, 7, 20)).toBeNull();
    expect(monthlyInstalment(100000, 0, 7, 0)).toBeNull();
    expect(monthlyInstalment(0, 0, 7, 20)).toBeNull();
    expect(monthlyInstalment(100000, 0, -1, 20)).toBeNull();
  });
});
