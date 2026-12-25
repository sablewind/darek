import { PEOPLE, PROPERTIES, type Person, type PersonId, type Property, type Situation } from "./data/seed";
import { SUGGESTIONS } from "./assistant";
import type { HistoryEvent } from "./data/history";
import type { Text } from "./i18n";
import { seedDeals, seedDisputes, seedMessages } from "./deals";
import { seedBooked, seedOffers } from "./offers";
import { defaultFilters, type Filters } from "./search";
import { createStore } from "./store";

export type Group = { id: string; name: Text | string; ids: string[] };

export type Offer = { id: string; property: string; by: PersonId; from: string; to: string; status: "waiting" | "accepted" | "rejected"; sent: string };

export type Deal = { id: string; property: string; seeker: PersonId; offerId?: string; from: string; to: string; step: number; log: { at: string; text: Text }[] };
export type Message = { from: "seeker" | "owner"; at: string; text: Text | string };
export type Review = { deal: string; by: PersonId; stars: number; text: string; at: string };
export type Dispute = { id: string; property: string; by: PersonId; at: string; status: "review" | "resolved"; text: Text | string };

export type State = {
  person: PersonId;
  filters: Filters;
  view: "list" | "map";
  /** Questions asked; answers are worked out again when shown. */
  chat: (string | Text)[];
  groups: Group[];
  /** Saved but not in a group. */
  loose: string[];
  compare: string[];
  /** History written by what the viewer does in the app. */
  events: HistoryEvent[];
  offers: Offer[];
  booked: { property: string; from: string; to: string }[];
  deals: Deal[];
  /** Properties the viewer published, and edits to any property. */
  listings: Property[];
  bookings: { service: string; date: string; by: PersonId }[];
  changes: Record<string, Partial<Property>>;
  messages: Record<string, Message[]>;
  reviews: Review[];
  disputes: Dispute[];
  verified: PersonId[];
  /** Changes the viewer made to a demo person's situation. */
  situations: Partial<Record<PersonId, Situation>>;
};

const seed = (): State => ({ person: "lina", filters: { ...defaultFilters }, view: "map", verified: ["ahmad"], situations: {}, chat: [SUGGESTIONS[0]],
  groups: [
    { id: "near-work", name: { en: "Near work", ar: "قرب العمل" }, ids: ["p1", "p3", "p4"] },
    { id: "parents", name: { en: "For my parents", ar: "لأهلي" }, ids: ["p9", "p10", "p11", "p12"] },
  ],
  loose: ["p5", "p6"],
  compare: ["p1", "p3", "p4"],
  events: [],
  offers: seedOffers(new Date()),
  booked: seedBooked(new Date()),
  deals: seedDeals(new Date()),
  listings: [],
  bookings: [],
  changes: {},
  messages: seedMessages(new Date()),
  reviews: [],
  disputes: seedDisputes(new Date()),
});

export const store = createStore<State>("darek-demo-v1", seed);

export const allProperties = (s: State): Property[] => [...s.listings, ...PROPERTIES].map((p) => ({ ...p, ...s.changes[p.id] }));
export const findProperty = (s: State, id: string | undefined) => allProperties(s).find((p) => p.id === id);
export const currentPerson = (s: State) => PEOPLE.find((p) => p.id === s.person) ?? PEOPLE[0];
export const situationOf = (s: State, p: Person = currentPerson(s)) => s.situations[p.id] ?? p.situation;
export const isVerified = (s: State) => s.verified.includes(s.person);

/** The address for an action that only verified people may take. */
export const gated = (s: State, path: string) => (isVerified(s) ? path : `/verify?next=${encodeURIComponent(path)}`);
