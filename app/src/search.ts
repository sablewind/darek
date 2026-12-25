import { HOODS } from "./data/places";
import type { Property, PropertyType } from "./data/seed";

export type Filters = {
  query: string;
  deal: "any" | "rent" | "sale";
  type: "any" | PropertyType;
  /** 0 means any number. */
  beds: number;
  maxPrice: number | null;
  furnishedOnly: boolean;
  verifiedOnly: boolean;
};

export const defaultFilters: Filters = { query: "", deal: "rent", type: "any", beds: 2, maxPrice: null, furnishedOnly: false, verifiedOnly: false };

const matchesText = (p: Property, query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [HOODS[p.hood].name, p.title].some((v) => v.en.toLowerCase().includes(q) || v.ar.includes(q));
};

export const filterProperties = (list: Property[], f: Filters) =>
  list.filter(
    (p) =>
      matchesText(p, f.query) &&
      (f.deal === "any" || p.deal === f.deal) &&
      (f.type === "any" || p.type === f.type) &&
      (f.beds === 0 || p.beds === f.beds) &&
      (f.maxPrice === null || p.price <= f.maxPrice) &&
      (!f.furnishedOnly || p.furnished) &&
      (!f.verifiedOnly || p.verified),
  );
