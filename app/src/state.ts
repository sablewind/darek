import { PEOPLE, PROPERTIES, type Person, type PersonId, type Property, type Situation } from "./data/seed";
import { defaultFilters, type Filters } from "./search";
import { createStore } from "./store";

export type State = {
  person: PersonId;
  filters: Filters;
  view: "list" | "map";
  verified: PersonId[];
  /** Changes the viewer made to a demo person's situation. */
  situations: Partial<Record<PersonId, Situation>>;
};

const seed = (): State => ({ person: "lina", filters: { ...defaultFilters }, view: "map", verified: ["ahmad"], situations: {} });

export const store = createStore<State>("darek-demo-v1", seed);

export const allProperties = (_s: State): Property[] => PROPERTIES;
export const findProperty = (s: State, id: string | undefined) => allProperties(s).find((p) => p.id === id);
export const currentPerson = (s: State) => PEOPLE.find((p) => p.id === s.person) ?? PEOPLE[0];
export const situationOf = (s: State, p: Person = currentPerson(s)) => s.situations[p.id] ?? p.situation;
export const isVerified = (s: State) => s.verified.includes(s.person);

/** The address for an action that only verified people may take. */
export const gated = (s: State, path: string) => (isVerified(s) ? path : `/verify?next=${encodeURIComponent(path)}`);
