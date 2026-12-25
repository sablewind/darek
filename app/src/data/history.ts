import { monthsFrom, toIso } from "../dates";
import type { Text } from "../i18n";

export type HistoryEvent = {
  property: string;
  kind: "sale" | "rent" | "service" | "dispute" | "review";
  from: string;
  to?: string;
  months?: number;
  amount?: number;
  note?: Text;
};

const INSPECTION = { en: "Pre-purchase inspection", ar: "فحص قبل الشراء" };
const PHOTOS = { en: "Photography and reels", ar: "تصوير وفيديو" };
const LEGAL = { en: "Legal and conveyancing", ar: "خدمات قانونية ونقل ملكية" };
const VALUATION = { en: "Property valuation", ar: "تقييم العقار" };

/** Sample history, dated relative to the day the demo is opened. */
export function seedHistory(now: Date): HistoryEvent[] {
  const ago = (months: number, day = 1) => toIso(monthsFrom(now, -months, day));
  const rent = (property: string, start: number, amount: number, months = 12): HistoryEvent => ({ property, kind: "rent", from: ago(start), to: ago(start - months + 1), months, amount });
  const sale = (property: string, start: number, amount: number): HistoryEvent => ({ property, kind: "sale", from: ago(start), amount });
  const service = (property: string, start: number, note: Text): HistoryEvent => ({ property, kind: "service", from: ago(start), note });
  const dispute = (property: string, start: number): HistoryEvent => ({ property, kind: "dispute", from: ago(start), note: { en: "Dispute: deposit, resolved", ar: "نزاع: التأمين، تمت تسويته" } });

  return [
    rent("p1", 21, 430),
    service("p1", 23, INSPECTION),
    dispute("p1", 24),
    sale("p1", 42, 98000),
    sale("p2", 50, 82000),
    rent("p3", 15, 370),
    rent("p3", 30, 350),
    service("p3", 32, PHOTOS),
    rent("p7", 8, 850, 6),
    sale("p9", 36, 240000),
    service("p9", 37, LEGAL),
    rent("s1", 14, 250),
    service("s1", 16, PHOTOS),
    service("l1", 3, VALUATION),
    sale("l1", 60, 41000),
  ];
}
