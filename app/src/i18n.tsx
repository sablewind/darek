import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "ar";
const STORED = "darek-lang";
const asLang = (v: string | null): Lang | null => (v === "ar" || v === "en" ? v : null);

/** ?lang= first, then the stored choice, then the phone's language. */
export function resolveLang(param: string | null, stored: string | null, phone: string): Lang {
  return asLang(param) ?? asLang(stored) ?? (phone.toLowerCase().startsWith("ar") ? "ar" : "en");
}

/** Arabic text keeps Western digits and separators. */
export const west = (s: string) =>
  s
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/٫/g, ".")
    .replace(/٬/g, ",")
    .replace(/٪/g, "%");

export type Text = { en: string; ar: string };
type I18n = { lang: Lang; t: (en: string, ar: string) => string; tx: (v: Text) => string; setLang: (l: Lang) => void };

const Ctx = createContext<I18n | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, set] = useState<Lang>(() =>
    resolveLang(new URLSearchParams(location.search).get("lang"), localStorage.getItem(STORED), navigator.language),
  );
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (l: Lang) => {
    localStorage.setItem(STORED, l);
    // A manual choice wins over the address that opened the page.
    const url = new URL(location.href);
    url.searchParams.delete("lang");
    history.replaceState(history.state, "", url);
    set(l);
  };
  const t = (en: string, ar: string) => (lang === "ar" ? west(ar) : en);
  return <Ctx.Provider value={{ lang, t, tx: (v) => t(v.en, v.ar), setLang }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useI18n needs LangProvider");
  return v;
}
