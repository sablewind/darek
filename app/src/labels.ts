import { HOODS } from "./data/places";
import { OWNERS, PEOPLE, type Property } from "./data/seed";
import { dayMonth, termMonths } from "./dates";
import { arCount } from "./format";
import type { Lang, Text } from "./i18n";
import type { Offer } from "./state";

/** "Abdoun flat", "Jubeiha studio", "Land in Dabouq". */
export function shortTitle(p: Property): Text {
  const { en, ar } = HOODS[p.hood].name;
  switch (p.type) {
    case "land":
      return { en: `Land in ${en}`, ar: `أرض ${ar}` };
    case "studio":
      return { en: `${en} studio`, ar: `استوديو ${ar}` };
    case "villa":
      return { en: `${en} villa`, ar: `فيلا ${ar}` };
    default:
      return { en: `${en} flat`, ar: `شقة ${ar}` };
  }
}

export function monthsLabel(lang: Lang, from: string, to: string) {
  const n = Math.max(1, termMonths(from, to));
  return lang === "en" ? `${n} ${n === 1 ? "month" : "months"}` : arCount(n, "شهر واحد", "شهران", "أشهر", "شهراً");
}

export const termLabel = (lang: Lang, o: Offer) =>
  lang === "en"
    ? `${monthsLabel(lang, o.from, o.to)} from ${dayMonth(lang, o.from)}`
    : `${monthsLabel(lang, o.from, o.to)} من ${dayMonth(lang, o.from)}`;

export const STATUS: Record<Offer["status"], Text> = {
  waiting: { en: "Waiting", ar: "بالانتظار" },
  accepted: { en: "Accepted", ar: "مقبول" },
  rejected: { en: "Rejected", ar: "مرفوض" },
};

export const personById = (id: string) => PEOPLE.find((p) => p.id === id) ?? PEOPLE[0];
export const ownerById = (id: string) => OWNERS.find((o) => o.id === id) ?? OWNERS[0];
