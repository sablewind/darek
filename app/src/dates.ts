import type { Lang } from "./i18n";

/** Dates are kept as local "YYYY-MM-DD" strings, which also sort correctly. */
export const toIso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const fromIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const today = () => toIso(new Date());
export const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** A day of the month that is `n` months away from the month of `d`. */
export const monthsFrom = (d: Date, n: number, day = 1) => new Date(d.getFullYear(), d.getMonth() + n, day);

const locale = (lang: Lang) => (lang === "ar" ? "ar-JO-u-nu-latn" : "en-GB");
const format = (lang: Lang, iso: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale(lang), options).format(fromIso(iso));

export const monthYear = (lang: Lang, iso: string) => format(lang, iso, { month: "long", year: "numeric" });
export const dayMonth = (lang: Lang, iso: string) => format(lang, iso, { day: "numeric", month: "long" });
export const dayMonthYear = (lang: Lang, iso: string) => format(lang, iso, { day: "numeric", month: "long", year: "numeric" });
export const weekdayDate = (lang: Lang, iso: string) => format(lang, iso, { weekday: "long", day: "numeric", month: "long" });

export type Term = { from: string; to: string };

/** Starting in the first week runs to a month's end; otherwise to the day before the same date. */
export function endOfTerm(from: string, months: number) {
  const d = fromIso(from);
  const day = d.getDate() <= 7 ? 0 : d.getDate() - 1;
  return toIso(new Date(d.getFullYear(), d.getMonth() + months, day));
}

export const overlaps = (a: Term, b: Term) => a.from <= b.to && b.from <= a.to;

export const termMonths = (from: string, to: string) => Math.round(((fromIso(to).getTime() - fromIso(from).getTime()) / 86_400_000 + 1) / 30.44);

/** The current local time as "YYYY-MM-DDTHH:mm". */
export function now() {
  const d = new Date();
  return `${toIso(d)}T${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
