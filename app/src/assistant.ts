import { HOODS, type HoodId } from "./data/places";
import type { Property, PropertyType } from "./data/seed";
import { west, type Text } from "./i18n";

export const SUGGESTIONS: Text[] = [
  { en: "Furnished studio under 300", ar: "استوديو مفروش أقل من 300" },
  { en: "Land for sale", ar: "أراضٍ للبيع" },
  { en: "Family flat", ar: "شقة عائلية" },
];

const TYPES: [PropertyType, RegExp][] = [
  ["studio", /studio|استوديو|ستوديو/],
  ["villa", /villa|فيلا|فلل/],
  ["land", /\bland\b|\bplot\b|أرض|أراض/],
  ["apartment", /\bflats?\b|apartment|شقة|شقق/],
];

type Test = (p: Property) => boolean;

/** Scripted matching: returns null when nothing in the question is understood. */
export function answer(question: string, list: Property[]): Property[] | null {
  const q = west(question).toLowerCase().replace(/,/g, "");
  const tests: Test[] = [];

  const type = TYPES.find(([, words]) => words.test(q))?.[0];
  if (type) tests.push((p) => p.type === type);

  const limit = q.match(/(?:under|below|less than|up to|max|أقل من|تحت|حتى)\s*(\d+)/);
  if (limit) tests.push((p) => p.price < Number(limit[1]));

  if (/furnished|مفروش/.test(q) && !/unfurnished|غير مفروش/.test(q)) tests.push((p) => p.furnished);

  const hoods = (Object.keys(HOODS) as HoodId[]).filter((id) => q.includes(HOODS[id].name.en.toLowerCase()) || q.includes(HOODS[id].name.ar));
  if (hoods.length) tests.push((p) => hoods.includes(p.hood));

  if (/famil|عائل/.test(q)) tests.push((p) => p.beds >= 3);
  if (/universit|student|جامعة|طالب/.test(q)) tests.push((p) => p.tags.includes("university"));
  const nearWork = /(near|close to).*work|عملي|العمل/.test(q);
  if (nearWork) tests.push((p) => p.workMin <= 15);

  const beds = q.match(/(\d)\s*(?:bed|غرف)/)?.[1] ?? (/two.?bed|غرفتين|غرفتان/.test(q) ? "2" : undefined);
  if (beds) tests.push((p) => p.beds === Number(beds));

  const sale = /for sale|\bbuy|للبيع|شراء|أشتري/.test(q);
  const rent = /\brent|للإيجار|إيجار|استئجار/.test(q);
  if (sale) tests.push((p) => p.deal === "sale");
  if (rent) tests.push((p) => p.deal === "rent");

  if (tests.length === 0) return null;
  // A home asked about without saying otherwise means a rental.
  if (!sale && !rent && type !== "land") tests.push((p) => p.deal === "rent");

  return list
    .filter((p) => tests.every((test) => test(p)))
    .sort((a, b) => (nearWork ? a.workMin - b.workMin : Number(b.verified) - Number(a.verified) || a.price - b.price));
}
