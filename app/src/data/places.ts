import type { Text } from "../i18n";

export type HoodId = "abdoun" | "sweifieh" | "jabalAmman" | "weibdeh" | "jubeiha" | "sweileh" | "deirGhbar" | "dabouq" | "khalda" | "shmeisani";
type Hood = { name: Text; short: Text; at: [number, number] };

const hood = (en: string, ar: string, lat: number, lng: number, shortEn = en): Hood => ({
  name: { en, ar },
  short: { en: shortEn, ar },
  at: [lat, lng],
});

export const HOODS: Record<HoodId, Hood> = {
  abdoun: hood("Abdoun", "عبدون", 31.9465, 35.8855),
  sweifieh: hood("Sweifieh", "الصويفية", 31.956, 35.862),
  jabalAmman: hood("Jabal Amman", "جبل عمّان", 31.951, 35.922, "J. Amman"),
  weibdeh: hood("Weibdeh", "اللويبدة", 31.958, 35.923),
  jubeiha: hood("Jubeiha", "الجبيهة", 32.022, 35.87),
  sweileh: hood("Sweileh", "صويلح", 32.023, 35.842),
  deirGhbar: hood("Deir Ghbar", "دير غبار", 31.937, 35.862),
  dabouq: hood("Dabouq", "دابوق", 31.999, 35.817),
  khalda: hood("Khalda", "خلدا", 31.996, 35.845),
  shmeisani: hood("Shmeisani", "الشميساني", 31.972, 35.9),
};

export function nearestHood(lat: number, lng: number): HoodId {
  const distance = (id: HoodId) => Math.hypot(HOODS[id].at[0] - lat, HOODS[id].at[1] - lng);
  return (Object.keys(HOODS) as HoodId[]).reduce((best, id) => (distance(id) < distance(best) ? id : best));
}
