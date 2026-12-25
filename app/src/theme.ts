// Dark theme follows the system; ?theme=light|dark overrides it.
export function applyTheme() {
  const forced = new URLSearchParams(location.search).get("theme");
  const system = matchMedia("(prefers-color-scheme: dark)");
  const set = () => {
    document.documentElement.dataset.theme = forced ?? (system.matches ? "dark" : "light");
  };
  set();
  system.addEventListener("change", set);
}
