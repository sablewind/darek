import type { Property } from "./data/seed";
import type { Lang } from "./i18n";

export const num = (n: number) => n.toLocaleString("en-US");

/** Arabic counting: one, two, few (3 to 10), many (11 and up). */
export function arCount(n: number, one: string, two: string, few: string, many = few) {
  if (n === 1) return one;
  if (n === 2) return two;
  return n >= 3 && n <= 10 ? `${n} ${few}` : `${n} ${many}`;
}
const FLOORS_EN = ["ground floor", "first floor", "second floor", "third floor", "fourth floor", "fifth floor"];
const FLOORS_AR = ["الطابق الأرضي", "الطابق الأول", "الطابق الثاني", "الطابق الثالث", "الطابق الرابع", "الطابق الخامس"];

/** "2 bed, 1 bath, 110 m²"; the property page adds floor and furnishing. */
export function details(p: Property, lang: Lang, full = false) {
  const en = lang === "en";
  const parts: string[] = [];
  if (p.type === "land") parts.push(en ? `Land, ${num(p.area)} m²` : `أرض، ${num(p.area)} م²`);
  else {
    if (p.type === "studio") parts.push(en ? "Studio" : "استوديو");
    else parts.push(en ? `${p.beds} bed` : arCount(p.beds, "غرفة", "غرفتان", "غرف"));
    parts.push(en ? `${p.baths} bath` : arCount(p.baths, "حمام", "حمامان", "حمامات"));
    parts.push(en ? `${num(p.area)} m²` : `${num(p.area)} م²`);
    if (full) {
      if (p.type !== "villa") parts.push((en ? FLOORS_EN : FLOORS_AR)[p.floor] ?? (en ? `floor ${p.floor}` : `الطابق ${p.floor}`));
      parts.push(p.furnished ? (en ? "furnished" : "مفروشة") : en ? "unfurnished" : "غير مفروشة");
    }
  }
  return parts.join(en ? ", " : "، ");
}

export const img = (key: string) => (key.startsWith("data:") ? key : `img/${key}.webp`);
