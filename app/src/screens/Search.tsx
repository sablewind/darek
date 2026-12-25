import { useState } from "react";
import { Icon } from "../components/icons";
import { MapView } from "../components/MapView";
import { PropertyRow, Verification } from "../components/property";
import { Screen } from "../components/Screen";
import { HOODS } from "../data/places";
import { arCount, details, num } from "../format";
import { useI18n } from "../i18n";
import { filterProperties, type Filters } from "../search";
import { allProperties, store } from "../state";

const TYPES = [
  ["any", "Any type", "كل الأنواع"],
  ["apartment", "Apartment", "شقة"],
  ["villa", "Villa", "فيلا"],
  ["studio", "Studio", "استوديو"],
  ["land", "Land", "أرض"],
] as const;

export function Search() {
  const { t, tx, lang } = useI18n();
  const state = store.use();
  const { filters, view } = state;
  const [panel, setPanel] = useState(false);
  const [picked, setPicked] = useState("p1");
  const found = filterProperties(allProperties(state), filters);
  const selected = found.find((p) => p.id === picked) ?? found[0];
  const set = (change: Partial<Filters>) => store.update((s) => void Object.assign(s.filters, change));
  // Sale listings vary in size, so choosing Buy clears the rental bedroom filter.
  const chooseDeal = (deal: Filters["deal"]) => set(deal === "sale" ? { deal, beds: 0, type: "any", maxPrice: null } : { deal, maxPrice: null });
  const chip = (on: boolean, label: React.ReactNode, onClick: () => void) => (
    <button className="chip" aria-pressed={on} onClick={onClick}>
      {label}
    </button>
  );
  const count = t(
    `${found.length} ${found.length === 1 ? "property" : "properties"}`,
    arCount(found.length, "عقار واحد", "عقاران", "عقارات", "عقاراً"),
  );

  return (
    <Screen title={t("Search", "بحث")} tabs>
      <label className="f">
        <input
          aria-label={t("Search by area", "ابحث بالمنطقة")}
          value={filters.query}
          onChange={(e) => set({ query: e.target.value })}
          placeholder={t("Abdoun, Sweifieh, Jabal Amman…", "عبدون، الصويفية، جبل عمّان…")}
        />
      </label>
      <div className="seg">
        <button aria-pressed={filters.deal === "rent"} onClick={() => chooseDeal("rent")}>
          {t("Rent", "إيجار")}
        </button>
        <button aria-pressed={filters.deal === "sale"} onClick={() => chooseDeal("sale")}>
          {t("Buy", "شراء")}
        </button>
      </div>
      <div className="chips">
        {chip(filters.beds === 2, t("2 bedrooms", "غرفتان"), () => set({ beds: filters.beds === 2 ? 0 : 2 }))}
        {chip(filters.maxPrice !== null, filters.maxPrice === null ? t("Price", "السعر") : t(`Up to ${num(filters.maxPrice)}`, `حتى ${num(filters.maxPrice)}`), () => setPanel(!panel))}
        <button className="chip" aria-expanded={panel} onClick={() => setPanel(!panel)}>
          <Icon name="sliders" size={18} />
          {t("Filters", "تصفية")}
        </button>
      </div>
      {panel && (
        <div className="card flex flex-col gap-3">
          <label className="f">
            {t("Rent or sale", "إيجار أو بيع")}
            <select value={filters.deal} onChange={(e) => chooseDeal(e.target.value as Filters["deal"])}>
              <option value="any">{t("Both", "الاثنان")}</option>
              <option value="rent">{t("For rent", "للإيجار")}</option>
              <option value="sale">{t("For sale", "للبيع")}</option>
            </select>
          </label>
          <label className="f">
            {t("Type", "النوع")}
            <select value={filters.type} onChange={(e) => set({ type: e.target.value as Filters["type"] })}>
              {TYPES.map(([value, en, ar]) => (
                <option key={value} value={value}>
                  {t(en, ar)}
                </option>
              ))}
            </select>
          </label>
          <div className="row">
            <label className="f flex-1">
              {t("Bedrooms", "غرف النوم")}
              <select value={filters.beds} onChange={(e) => set({ beds: Number(e.target.value) })}>
                <option value={0}>{t("Any", "أي عدد")}</option>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
            <label className="f flex-1">
              {t("Highest price, JOD", "أعلى سعر، د.أ")}
              <input inputMode="numeric" value={filters.maxPrice ?? ""} onChange={(e) => set({ maxPrice: Number(e.target.value.replace(/\D/g, "")) || null })} />
            </label>
          </div>
          <label className="check">
            <input type="checkbox" checked={filters.furnishedOnly} onChange={(e) => set({ furnishedOnly: e.target.checked })} />
            {t("Furnished only", "المفروشة فقط")}
          </label>
          <label className="check">
            <input type="checkbox" checked={filters.verifiedOnly} onChange={(e) => set({ verifiedOnly: e.target.checked })} />
            {t("Verified owners only", "الملاك الموثّقون فقط")}
          </label>
        </div>
      )}
      <div className="row between">
        <span className="muted" data-testid="result-count" role="status">
          {count}
        </span>
        <div className="seg" style={{ width: 180 }}>
          <button aria-pressed={view === "list"} onClick={() => store.update((s) => void (s.view = "list"))}>
            {t("List", "قائمة")}
          </button>
          <button aria-pressed={view === "map"} onClick={() => store.update((s) => void (s.view = "map"))}>
            {t("Map", "خريطة")}
          </button>
        </div>
      </div>
      {found.length === 0 && <p>{t("No property matches. Remove a filter or try another area.", "لا يوجد عقار مطابق. أزل أحد الفلاتر أو جرّب منطقة أخرى.")}</p>}
      {view === "map" ? (
        <>
          <MapView
            fit
            label={t("Map of the results in Amman", "خريطة النتائج في عمّان")}
            kind="street"
            center={selected ? HOODS[selected.hood].at : HOODS.abdoun.at}
            zoom={14}
            height={380}
            pins={found.map((p) => ({ id: p.id, lat: p.lat, lng: p.lng, text: p.price >= 10000 ? `${Math.round(p.price / 1000)}k` : String(p.price), on: p.id === selected?.id }))}
            onPin={setPicked}
          />
          {selected && (
            <PropertyRow p={selected} title={`${tx(HOODS[selected.hood].name)}${t(", ", "، ")}${details(selected, lang).split(/[,،]/)[0]}`}>
              <Verification p={selected} />
            </PropertyRow>
          )}
        </>
      ) : (
        <ul className="list" aria-label={t("Results", "النتائج")}>
          {found.map((p) => (
            <li key={p.id}>
              <PropertyRow p={p}>
                <div className="muted">{details(p, lang)}</div>
                <Verification p={p} />
              </PropertyRow>
            </li>
          ))}
        </ul>
      )}
    </Screen>
  );
}
