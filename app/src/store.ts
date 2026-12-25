import { useSyncExternalStore } from "react";

/** Everything the viewer changes, kept on the device. */
export function createStore<S>(key: string, seed: () => S) {
  let state: S;
  const load = (): S => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return { ...seed(), ...(JSON.parse(raw) as S) };
    } catch {
      /* a damaged or blocked store falls back to the sample data */
    }
    return seed();
  };
  const listeners = new Set<() => void>();
  const get = () => (state ??= load());
  const set = (next: S) => {
    state = next;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* storage full or blocked: the change lasts until reload */
    }
    listeners.forEach((l) => l());
  };
  const update = (change: (draft: S) => void) => {
    const draft = structuredClone(get());
    change(draft);
    set(draft);
  };
  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => void listeners.delete(l);
  };
  const use = () => useSyncExternalStore(subscribe, get);
  return { get, update, use, reset: () => set(seed()) };
}
