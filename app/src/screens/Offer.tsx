import { useState } from "react";
import { Navigate, Link, useNavigate, useParams } from "react-router";
import { Icon } from "../components/icons";
import { Screen } from "../components/Screen";
import { addDays, dayMonth, endOfTerm, fromIso, monthsFrom, monthYear, today, toIso, type Term } from "../dates";
import { num } from "../format";
import { useI18n } from "../i18n";
import { monthsLabel } from "../labels";
import { bookedTerms, isTaken, sendOffer } from "../offers";
import { currentPerson, findProperty, gated, isVerified, store, type State } from "../state";
import { Missing } from "./Missing";

const PRESETS = [
  [3, "3 months", "3 أشهر"],
  [6, "6 months", "6 أشهر"],
  [12, "A year", "سنة"],
] as const;

/** Opens on a sensible term: the first free day from the 7th, three months ahead. */
function firstFreeDay(s: State, property: string) {
  let day = monthsFrom(new Date(), 3, 7);
  for (let i = 0; i < 366 && isTaken(s, property, { from: toIso(day), to: toIso(day) }); i++) day = addDays(day, 1);
  return toIso(day);
}

export function Offer() {
  const { t, lang } = useI18n();
  const { id } = useParams();
  const navigate = useNavigate();
  const state = store.use();
  const p = findProperty(state, id);
  const [preset, setPreset] = useState<number | null>(6);
  const [start, setStart] = useState(() => firstFreeDay(state, id ?? ""));
  const [end, setEnd] = useState<string | null>(() => endOfTerm(start, 6));
  const [month, setMonth] = useState(() => {
    const d = monthsFrom(new Date(), 3);
    return toIso(d);
  });
  const [sent, setSent] = useState<Term | null>(null);
  if (!p || p.deal !== "rent") return <Missing />;
  if (currentPerson(state).role === "owner") return <Navigate to={`/property/${p.id}`} replace />;

  const booked = bookedTerms(state, p.id);
  const first = fromIso(month);
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const term = end ? { from: start, to: end } : null;
  const taken = !sent && isTaken(state, p.id, term ?? { from: start, to: start });
  const move = (n: number) => setMonth(toIso(monthsFrom(first, n)));

  function pick(iso: string) {
    setSent(null);
    if (preset) {
      setStart(iso);
      setEnd(endOfTerm(iso, preset));
    } else if (end || iso <= start) {
      setStart(iso);
      setEnd(null);
    } else setEnd(iso);
  }

  function choosePreset(months: number | null) {
    setSent(null);
    setPreset(months);
    setEnd(months ? endOfTerm(start, months) : null);
  }

  function send() {
    if (!term) return;
    if (!isVerified(state)) return navigate(gated(state, `/offer/${p!.id}`));
    if (sendOffer(p!.id, term)) setSent(term);
  }

  const label = term
    ? t(`Send offer for ${dayMonth(lang, term.from)} to ${dayMonth(lang, term.to)}`, `أرسل العرض: ${dayMonth(lang, term.from)} – ${dayMonth(lang, term.to)}`)
    : t("Send offer: pick the last day", "أرسل العرض: اختر يوم النهاية");

  return (
    <Screen
      title={t("Choose your term", "اختر المدة")}
      back={`/property/${p.id}`}
      cta={
        sent ? (
          <Link className="btn full" to="/deals">
            {t("See your offers", "اعرض عروضك")}
          </Link>
        ) : (
          <button className="btn full font-normal!" disabled={!term || taken} onClick={send}>
            {label}
          </button>
        )
      }
    >
      {sent && (
        <div className="why" role="status">
          {t(
            `Offer sent: ${monthsLabel(lang, sent.from, sent.to)} from ${dayMonth(lang, sent.from)}. Waiting for the owner.`,
            `أُرسل العرض: ${monthsLabel(lang, sent.from, sent.to)} من ${dayMonth(lang, sent.from)}. بانتظار المالك.`,
          )}
        </div>
      )}
      <div className="seg">
        {PRESETS.map(([months, en, ar]) => (
          <button key={months} aria-pressed={preset === months} onClick={() => choosePreset(months)}>
            {t(en, ar)}
          </button>
        ))}
        <button aria-pressed={preset === null} onClick={() => choosePreset(null)}>
          {t("Custom", "مخصص")}
        </button>
      </div>
      {preset === null && !term && <p className="muted">{t("Tap the first day, then the last day.", "انقر يوم البداية ثم يوم النهاية.")}</p>}
      {taken && (
        <p className="error" role="alert">
          {t("These dates are taken", "هذه التواريخ محجوزة")}
        </p>
      )}
      <div className="card">
        <div className="row between">
          <div className="flex items-center gap-1">
            <button className="arrow" aria-label={t("Previous month", "الشهر السابق")} disabled={month.slice(0, 7) <= today().slice(0, 7)} onClick={() => move(-1)}>
              <span className="flip">
                <Icon name="back" size={20} />
              </span>
            </button>
            <h3 className="text-[18px]">{monthYear(lang, month)}</h3>
            <button className="arrow" aria-label={t("Next month", "الشهر التالي")} onClick={() => move(1)}>
              <span className="fwd">
                <Icon name="back" size={20} />
              </span>
            </button>
          </div>
          {term && <span className="muted">{t(`to ${dayMonth(lang, term.to)}`, `حتى ${dayMonth(lang, term.to)}`)}</span>}
        </div>
        <div className="month">
          {Array.from({ length: first.getDay() }, (_, i) => (
            <span key={`blank${i}`} />
          ))}
          {Array.from({ length: days }, (_, i) => {
            const iso = toIso(new Date(first.getFullYear(), first.getMonth(), i + 1));
            const full = booked.some((b) => iso >= b.from && iso <= b.to);
            const picked = iso === start || iso === end;
            const within = end !== null && iso > start && iso < end;
            return (
              <button
                key={iso}
                disabled={iso < today()}
                aria-pressed={picked}
                aria-label={`${dayMonth(lang, iso)}${full ? t(", booked", "، محجوز") : ""}`}
                className={[picked && "picked", within && "within", full && "full"].filter(Boolean).join(" ")}
                onClick={() => pick(iso)}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>
      <p className="muted">{t("Crossed-out days are already booked.", "الأيام المشطوبة محجوزة.")}</p>
      <div className="card">
        <div className="row between">
          <span>{t("Monthly rent", "الإيجار الشهري")}</span>
          <strong>{num(p.price)}</strong>
        </div>
        <div className="row between">
          <span>{t("Deposit", "التأمين")}</span>
          <strong>{num(p.price)}</strong>
        </div>
        <p className="muted">{t("Any service fee is shown before you confirm.", "أي رسوم خدمة تظهر قبل التأكيد.")}</p>
      </div>
    </Screen>
  );
}
