import { describe, expect, it } from "vitest";
import { endOfTerm, overlaps, termMonths } from "./dates";

describe("lease terms", () => {
  it("runs to the end of the month when it starts in the first week", () => {
    expect(endOfTerm("2027-03-01", 6)).toBe("2027-08-31");
    expect(endOfTerm("2027-03-07", 6)).toBe("2027-08-31");
  });
  it("otherwise ends the day before the same date", () => {
    expect(endOfTerm("2027-03-28", 3)).toBe("2027-06-27");
  });
  it("counts whole months", () => {
    expect(termMonths("2027-03-01", "2027-08-31")).toBe(6);
    expect(termMonths("2027-03-07", "2027-08-31")).toBe(6);
  });
  it("treats one shared day as an overlap", () => {
    const booked = { from: "2027-01-01", to: "2027-03-04" };
    expect(overlaps({ from: "2027-03-04", to: "2027-09-30" }, booked)).toBe(true);
    expect(overlaps({ from: "2027-03-05", to: "2027-09-30" }, booked)).toBe(false);
  });
});
