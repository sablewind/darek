import { PEOPLE } from "./data/seed";
import { general, rank } from "./rank";
import { allProperties, currentPerson, isVerified, situationOf, type State } from "./state";

/**
 * The homes in the order the current person sees them. Verification is where the app learns about a person;
 * the showcase picture (?preview) shows the default one as verified.
 */
export function homeFeed(state: State) {
  const deal = state.homeDeal ?? "rent";
  const known = isVerified(state) || (currentPerson(state).id === PEOPLE[0].id && new URLSearchParams(location.search).has("preview"));
  return known
    ? rank(allProperties(state), situationOf(state), deal)
    : general(allProperties(state), deal).map((property) => ({ property, why: null }));
}
