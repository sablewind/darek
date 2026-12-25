import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { Icon } from "../components/icons";
import { Screen } from "../components/Screen";
import { HOODS } from "../data/places";
import { pricePerMetre, type Property } from "../data/seed";
import { img, num } from "../format";
import { useI18n } from "../i18n";
import { COMPARE_LIMIT } from "../saved";
import { allProperties, store } from "../state";

type Row = { label: string; value: (p: Property) => string; score?: (p: Property) => number };

/** The single best column for a row, or -1 when there is no clear winner. */
function bestIndex(list: Property[], score?: (p: Property) => number) {
  if (!score || list.length < 2) return -1;
  const scores = list.map(score);
  const top = Math.max(...scores);
  return scores.filter((s) => s === top).length === 1 ? scores.indexOf(top) : -1;
}

export function Compare() {
  const { t, tx } = useI18n();
  const state = store.use();
  const [params, setParams] = useSearchParams();
  const [refused, setRefused] = useState(false);
  const all = allProperties(state);
  const list = state.compare.flatMap((id) => all.find((p) => p.id === id) ?? []);

  function add(id: string) {
    const current = store.get().compare;
    if (current.includes(id)) return;
    if (current.length >= COMPARE_LIMIT) return setRefused(true);
    setRefused(false);
    store.update((s) => void s.compare.push(id));
  }

  // "Compare" on a property page arrives here with ?add=<id>.
  useEffect(() => {
    const id = params.get("add");
    if (!id) return;
    add(id);
    setParams({}, { replace: true });
  }, [params]);

  const sameDeal = list.every((p) => p.deal === list[0]?.deal);
  const yes = (v: boolean) => (v ? "✓" : "—");
  const rows: Row[] = [
    { label: list[0]?.deal === "sale" && sameDeal ? t("Price", "السعر") : sameDeal ? t("Rent", "الإيجار") : t("Rent or price", "الإيجار أو السعر"), value: (p) => num(p.price), score: sameDeal ? (p) => -p.price : undefined },
    { label: t("Area m²", "المساحة م²"), value: (p) => num(p.area), score: (p) => p.area },
    { label: t("JOD per m²", "دينار لكل م²"), value: pricePerMetre, score: sameDeal ? (p) => -p.price / p.area : undefined },
    { label: t("Bedrooms", "غرف النوم"), value: (p) => String(p.beds), score: (p) => p.beds },
    { label: t("Floor", "الطابق"), value: (p) => (p.type === "land" || p.type === "villa" ? "—" : String(p.floor)) },
    { label: t("Furnished", "مفروشة"), value: (p) => yes(p.furnished) },
    { label: t("Verified", "موثّق"), value: (p) => yes(p.verified) },
  ];

  const shortName = (p: Property, i: number) => {
    const name = tx(HOODS[p.hood].short);
    const before = list.slice(0, i).filter((x) => x.hood === p.hood).length;
    return before ? `${name} ${before + 1}` : name;
  };
  const cheapest = sameDeal ? bestIndex(list, (p) => -p.price / p.area) : -1;
  const largest = bestIndex(list, (p) => p.area);

  return (
    <Screen title={t("Compare", "المقارنة")} back="/saved">
      {refused && (
        <p className="error" role="alert">
          {t("You can compare up to 4", "يمكنك مقارنة 4 كحد أقصى")}
        </p>
      )}
      {list.length > 0 && (
        <div className="card" style={{ padding: "4px 10px" }}>
          <table className="compare">
            <thead>
              <tr>
                <td style={{ width: "28%" }} />
                {list.map((p, i) => (
                  <th key={p.id} scope="col">
                    <span className="relative block">
                      <img src={img(p.photos[0])} alt="" />
                      <button className="remove" aria-label={`${t("Remove", "إزالة")} ${tx(p.title)}`} onClick={() => (setRefused(false), store.update((s) => void (s.compare = s.compare.filter((x) => x !== p.id))))}>
                        ✕
                      </button>
                    </span>
                    {shortName(p, i)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const best = bestIndex(list, row.score);
                return (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    {list.map((p, i) => (
                      <td key={p.id} className={i === best ? "best" : ""}>
                        {row.value(p)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
      {list.length < 2 && <p>{t("Add at least 2 properties to compare them.", "أضف عقارين على الأقل للمقارنة.")}</p>}
      {cheapest >= 0 && (
        <div className="why">
          <Icon name="spark" size={18} />
          <span>
            {cheapest === largest
              ? t(`${tx(HOODS[list[cheapest].hood].name)} costs least per m² and has the most space.`, `${shortName(list[cheapest], cheapest)} الأقل سعراً للمتر والأوسع.`)
              : t(`${tx(HOODS[list[cheapest].hood].name)} costs least per m².`, `${shortName(list[cheapest], cheapest)} الأقل سعراً للمتر.`)}
          </span>
        </div>
      )}
      <label className="f">
        {t("Add a property", "أضف عقاراً")}
        <select value="" onChange={(e) => add(e.target.value)}>
          <option value="" disabled>
            {t("Choose…", "اختر…")}
          </option>
          {all
            .filter((p) => !state.compare.includes(p.id))
            .map((p) => (
              <option key={p.id} value={p.id}>
                {tx(p.title)} · {num(p.price)}
              </option>
            ))}
        </select>
      </label>
      <p className="muted">{t("Works without internet. Up to 4 properties.", "تعمل دون إنترنت. حتى 4 عقارات.")}</p>
    </Screen>
  );
}
