import { HOODS } from "./data/places";
import type { Property } from "./data/seed";
import type { Lang, Text } from "./i18n";
import { store, type Group, type State } from "./state";

export const COMPARE_LIMIT = 4;

export const groupName = (g: Group, lang: Lang) => (typeof g.name === "string" ? g.name : g.name[lang]);

export function suggestedName(p: Property): Text {
  const hood = HOODS[p.hood].name;
  return p.deal === "rent" ? { en: `${hood.en} rentals`, ar: `إيجارات ${hood.ar}` } : { en: `${hood.en} for sale`, ar: `للبيع في ${hood.ar}` };
}

export const savedIds = (s: State) => [...new Set([...s.groups.flatMap((g) => g.ids), ...s.loose])];
export const isSaved = (s: State, id: string) => savedIds(s).includes(id);

let counter = 0;
const newId = () => `g${Date.now().toString(36)}${counter++}`;

/** Adds to an existing group (by id) or to a new one (by name). */
export function saveInto(propertyId: string, target: { id: string } | { name: Text | string }, others: string[] = []) {
  store.update((s) => {
    let group = "id" in target ? s.groups.find((g) => g.id === target.id) : undefined;
    if (!group && "name" in target) s.groups.push((group = { id: newId(), name: target.name, ids: [] }));
    if (!group) return;
    group.ids = [...new Set([...group.ids, ...(propertyId ? [propertyId] : []), ...others])];
    s.loose = s.loose.filter((id) => !group.ids.includes(id));
  });
}

export function unsave(id: string) {
  store.update((s) => {
    s.loose = s.loose.filter((x) => x !== id);
    for (const g of s.groups) g.ids = g.ids.filter((x) => x !== id);
  });
}

/** Saved rentals that share an area, offered as a group once there are three. */
export function suggestGroup(s: State, properties: Property[]) {
  const rentals = properties.filter((p) => p.deal === "rent" && isSaved(s, p.id));
  for (const p of rentals) {
    const same = rentals.filter((x) => x.hood === p.hood);
    const name = suggestedName(p);
    const taken = s.groups.some((g) => typeof g.name !== "string" && g.name.en === name.en);
    if (same.length >= 3 && !taken) return { name, hood: HOODS[p.hood].name, ids: same.map((x) => x.id) };
  }
  return null;
}
