import { useEffect, useState } from "react";
import { useI18n } from "../i18n";
import { AUDIENCES, FEATURE_LIST, type Pair } from "./content";

/** A folding panel with the benefits per audience and the feature list, one tap from anywhere on the page. */
export function SidePanel() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const p = (pair: Pair) => t(...pair);
  const name = t("Benefits and features", "المزايا والفوائد");

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", close);
    return () => removeEventListener("keydown", close);
  }, [open]);

  return (
    <>
      <button className="panel-tab" aria-expanded={open} aria-controls="side-panel" onClick={() => setOpen(!open)}>
        {name}
      </button>
      <aside id="side-panel" className={open ? "side open" : "side"} aria-label={name} inert={!open}>
        <div className="side-top">
          <strong>{name}</strong>
          <button className="side-close" onClick={() => setOpen(false)}>
            {t("Close", "إغلاق")}
          </button>
        </div>
        {AUDIENCES.map((audience) => (
          <section key={audience.id}>
            <h2>{p(audience.tab)}</h2>
            <ul>
              {audience.benefits.map((benefit) => (
                <li key={benefit[0]}>{p(benefit)}</li>
              ))}
            </ul>
          </section>
        ))}
        <section>
          <h2>{t("Features", "الميزات")}</h2>
          <ul>
            {FEATURE_LIST.map((feature) => (
              <li key={feature[0]}>{p(feature)}</li>
            ))}
          </ul>
        </section>
      </aside>
    </>
  );
}
