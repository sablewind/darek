import { useParams } from "react-router";
import { Icon } from "../components/icons";
import { PropertyRow } from "../components/property";
import { Screen } from "../components/Screen";
import { seedHistory, type HistoryEvent } from "../data/history";
import { HOODS } from "../data/places";
import { monthYear } from "../dates";
import { arCount, num } from "../format";
import { useI18n } from "../i18n";
import { findProperty, store } from "../state";
import { Missing } from "./Missing";

export function History() {
  const { t, tx, lang } = useI18n();
  const { id } = useParams();
  const state = store.use();
  const p = findProperty(state, id);
  if (!p) return <Missing />;
  const events = [...seedHistory(new Date()), ...state.events].filter((e) => e.property === p.id).sort((a, b) => b.from.localeCompare(a.from));

  const title = (e: HistoryEvent) => {
    if (e.kind === "rent") return t(`Rented for ${e.months} months`, `أُجّرت ${arCount(e.months!, "شهراً", "شهرين", "أشهر", "شهراً")}`);
    if (e.kind === "sale") return t(`Sold for ${num(e.amount!)} JOD`, `بيعت بـ ${num(e.amount!)} د.أ`);
    return e.note ? tx(e.note) : "";
  };

  return (
    <Screen title={t("Property history", "سجل العقار")} back={`/property/${p.id}`}>
      <PropertyRow p={p} title={`${tx(HOODS[p.hood].name)}${t(", plot ", "، قطعة ")}${p.plot}`} />
      {events.length === 0 ? (
        <p>{t("Nothing recorded in Darek yet", "لا يوجد ما هو مسجّل في دارَك بعد")}</p>
      ) : (
        <ol className="steps" aria-label={t("History", "السجل")}>
          {events.map((e, i) => (
            <li key={i} className={e.kind === "dispute" ? "step now" : "step done"}>
              <span className="dot">{e.kind === "dispute" ? "!" : <Icon name="check" size={16} />}</span>
              <div>
                <div className="font-semibold">{title(e)}</div>
                <div className="muted">
                  <time dateTime={e.from}>{e.to ? t(`${monthYear(lang, e.from)} to ${monthYear(lang, e.to)}`, `${monthYear(lang, e.from)} إلى ${monthYear(lang, e.to)}`) : monthYear(lang, e.from)}</time>
                  {e.kind === "rent" && e.amount !== undefined && t(`, ${num(e.amount)} JOD a month`, `، ${num(e.amount)} د.أ`)}
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
      <p className="muted">{t("Only events recorded in Darek. Works without internet.", "الأحداث المسجلة في دارَك فقط. تعمل دون إنترنت.")}</p>
    </Screen>
  );
}
