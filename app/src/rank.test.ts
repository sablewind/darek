import { describe, expect, it } from "vitest";
import { PEOPLE, PROPERTIES } from "./data/seed";
import { rank } from "./rank";

const situationOf = (id: string) => PEOPLE.find((p) => p.id === id)!.situation;
const top = (id: string) => rank(PROPERTIES, situationOf(id)).slice(0, 2);

describe("rank", () => {
  it("orders the feed differently for each demo person", () => {
    expect(top("lina").map((r) => r.property.id)).toEqual(["p1", "p3"]);
    expect(top("daniel")[0].property.id).toBe("s1");
    expect(top("samer")[0].property.beds).toBeGreaterThanOrEqual(3);
    expect(top("emma")[0].property.tags).toContain("downtown");
  });
  it("gives every home a reason in both languages and ranks rentals only", () => {
    for (const r of rank(PROPERTIES, situationOf("emma"))) {
      expect(r.property.deal).toBe("rent");
      expect(r.why.en).toBeTruthy();
      expect(r.why.ar).toBeTruthy();
    }
  });
});
