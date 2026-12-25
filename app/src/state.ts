import { PEOPLE, PROPERTIES, type PersonId, type Property } from "./data/seed";
import { defaultFilters, type Filters } from "./search";
import { createStore } from "./store";

export type State = {
  person: PersonId;
  filters: Filters;
  view: "list" | "map";
};

const seed = (): State => ({ person: "lina", filters: { ...defaultFilters }, view: "map" });

export const store = createStore<State>("darek-demo-v1", seed);

export const allProperties = (_s: State): Property[] => PROPERTIES;
export const findProperty = (s: State, id: string | undefined) => allProperties(s).find((p) => p.id === id);
export const currentPerson = (s: State) => PEOPLE.find((p) => p.id === s.person) ?? PEOPLE[0];
