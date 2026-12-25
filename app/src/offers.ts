import type { PersonId } from "./data/seed";
import { addDays, endOfTerm, monthsFrom, overlaps, toIso, type Term } from "./dates";
import { store, type Offer, type State } from "./state";

export function seedOffers(now: Date): Offer[] {
  const start = (months: number, day: number) => toIso(monthsFrom(now, months, day));
  const offer = (id: string, property: string, by: PersonId, from: string, months: number, status: Offer["status"], sentDaysAgo: number): Offer => ({
    id,
    property,
    by,
    from,
    to: endOfTerm(from, months),
    status,
    sent: toIso(addDays(now, -sentDaysAgo)),
  });
  return [
    offer("o1", "p1", "samer", start(3, 7), 6, "waiting", 1),
    offer("o2", "s1", "daniel", start(1, 1), 6, "accepted", 6),
    offer("o3", "p3", "lina", start(2, 1), 3, "rejected", 12),
  ];
}

/** Leases already running that block the calendar. */
export function seedBooked(now: Date) {
  return [{ property: "p1", from: toIso(monthsFrom(now, -9, 5)), to: toIso(monthsFrom(now, 3, 4)) }];
}

export const bookedTerms = (s: State, property: string): Term[] => [
  ...s.booked.filter((b) => b.property === property),
  ...s.offers.filter((o) => o.property === property && o.status === "accepted"),
];

export const isTaken = (s: State, property: string, term: Term) => bookedTerms(s, property).some((b) => overlaps(term, b));

/** Sends an offer unless the dates are taken. */
export function sendOffer(property: string, term: Term) {
  if (isTaken(store.get(), property, term)) return false;
  store.update((s) => void s.offers.unshift({ id: `o${Date.now().toString(36)}`, property, by: s.person, ...term, status: "waiting", sent: toIso(new Date()) }));
  return true;
}

/** The owner's answer. Accepting dates that have since been taken is refused. */
export function decideOffer(id: string, status: "accepted" | "rejected") {
  const offer = store.get().offers.find((o) => o.id === id);
  if (!offer || offer.status !== "waiting") return false;
  if (status === "accepted" && isTaken(store.get(), offer.property, offer)) return false;
  store.update((s) => {
    s.offers.find((o) => o.id === id)!.status = status;
  });
  return true;
}
