import { HOODS, nearestHood } from "./data/places";
import type { Property } from "./data/seed";
import { store } from "./state";

export type Draft = {
  kind: "home" | "land";
  deal: "rent" | "sale";
  beds: number;
  furnished: boolean;
  area: string;
  price: string;
  photos: string[];
  pin: [number, number] | null;
};
export type Missing = Partial<Record<"area" | "price" | "photos" | "pin", true>>;

export const draftOf = (p?: Property): Draft => ({
  kind: !p || p.type !== "land" ? "home" : "land",
  deal: p?.deal ?? "rent",
  beds: p?.beds || 2,
  furnished: p?.furnished ?? false,
  area: p ? String(p.area) : "",
  price: p ? String(p.price) : "",
  photos: p?.photos ?? [],
  pin: p ? [p.lat, p.lng] : null,
});

const amount = (s: string) => Number(s.replace(/[,\s]/g, ""));

export function missingFields(d: Draft): Missing {
  const missing: Missing = {};
  if (!(amount(d.area) > 0)) missing.area = true;
  if (!(amount(d.price) > 0)) missing.price = true;
  if (d.photos.length === 0) missing.photos = true;
  if (!d.pin) missing.pin = true;
  return missing;
}

/** Publishes a new listing, or saves changes to an existing one. Returns its id. */
export function publish(d: Draft, existing?: Property) {
  const [lat, lng] = d.pin!;
  const land = d.kind === "land";
  const hood = nearestHood(lat, lng);
  const place = HOODS[hood].name;
  const type: Property["type"] = land ? "land" : existing && existing.type !== "land" ? existing.type : "apartment";
  const fields = {
    type,
    deal: land ? ("sale" as const) : d.deal,
    beds: land || type === "studio" ? 0 : d.beds,
    furnished: !land && d.furnished,
    area: amount(d.area),
    price: amount(d.price),
    photos: d.photos,
    lat,
    lng,
    hood,
  };
  if (existing) {
    store.update((s) => void (s.changes[existing.id] = { ...s.changes[existing.id], ...fields }));
    return existing.id;
  }
  const id = `u${Date.now().toString(36)}`;
  const title = land ? { en: `Land in ${place.en}`, ar: `أرض في ${place.ar}` } : { en: `Home in ${place.en}`, ar: `منزل في ${place.ar}` };
  store.update(
    (s) =>
      void s.listings.unshift({
        ...fields,
        id,
        title,
        baths: land ? 0 : 1,
        floor: 0,
        owner: "ahmad",
        // The title deed has not been checked yet.
        verified: false,
        plot: String(100 + (Date.now() % 800)),
        basin: 7,
        tags: [],
        workMin: 25,
      }),
  );
  return id;
}

/** Scales a chosen photo down so it fits in on-device storage. */
export async function readPhoto(file: File, max = 800) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas.toDataURL("image/webp", 0.72);
}
