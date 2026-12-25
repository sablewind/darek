import type { ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { Icon } from "../components/icons";
import { PropertyRow } from "../components/property";
import { Screen } from "../components/Screen";
import { addDays, dayMonth, today, toIso } from "../dates";
import { completeStep, STEPS } from "../deals";
import { num } from "../format";
import { useI18n } from "../i18n";
import { ownerById, personById, shortTitle } from "../labels";
import { currentPerson, findProperty, gated, isVerified, store, type Deal } from "../state";
import { Missing } from "./Missing";

/** One deal: its four steps and log. `children` follow underneath (the seeker's other offers and deals). */
export function DealView({ deal, tabs, children }: { deal: Deal; tabs?: boolean; children?: ReactNode }) {
  const { t, tx, lang } = useI18n();
  const state = store.use();
  const navigate = useNavigate();
  const p = findProperty(state, deal.property);
  if (!p) return <Missing />;
  const owner = currentPerson(state).role === "owner";
  const withName = owner ? tx(personById(deal.seeker).name) : tx(ownerById(p.owner).name).split(" ")[0];
  const total = num(p.price * 2);

  const steps = [
    { title: t("Agreement", "الاتفاق"), done: t("Signed by both", "وقّعه الطرفان"), open: t("Both sides sign the lease", "يوقّع الطرفان عقد الإيجار"), action: t("Sign the agreement", "وقّع الاتفاق") },
    { title: t("Documents", "المستندات"), done: t("IDs and deed checked", "دُققت الهويات والسند"), open: t("IDs and title deed are checked", "تُدقَّق الهويات وسند التسجيل"), action: t("Confirm the documents", "أكّد المستندات") },
    {
      title: t("Escrow payment", "الدفع بالضمان"),
      done: t(`${total} JOD held until you get the keys`, `${total} د.أ محجوزة حتى تستلم المفاتيح`),
      open: t(`${total} JOD held until you get the keys`, `${total} د.أ محجوزة حتى تستلم المفاتيح`),
      action: t(`Pay ${total} JOD into escrow`, `ادفع ${total} د.أ إلى الضمان`),
    },
    { title: t("Handover", "التسليم"), done: dayMonth(lang, deal.from), open: dayMonth(lang, deal.from), action: t("Confirm the handover", "أكّد الاستلام") },
  ];

  const when = (at: string) => {
    const [date, time] = at.split("T");
    if (date === today()) return t(`Today ${time}`, `اليوم ${time}`);
    if (date === toIso(addDays(new Date(), -1))) return t(`Yesterday ${time}`, `أمس ${time}`);
    return `${dayMonth(lang, date)} ${time}`;
  };

  function advance() {
    if (!isVerified(state)) return navigate(gated(state, `/deal/${deal.id}`));
    completeStep(deal.id);
  }

  return (
    <Screen
      title={t("Your deal", "صفقتك")}
      back={tabs ? undefined : "/deals"}
      tabs={tabs}
      cta={
        deal.step < STEPS && (
          <button className="btn full" onClick={advance}>
            {steps[deal.step].action}
          </button>
        )
      }
    >
      <PropertyRow p={p} title={t(`${tx(shortTitle(p))} with ${withName}`, `${tx(shortTitle(p))} مع ${withName}`)} />
      {deal.step === STEPS && (
        <div className="why" role="status">
          <Icon name="check" size={18} />
          <span>{t("Deal complete. The keys are handed over.", "اكتملت الصفقة. تم تسليم المفاتيح.")}</span>
        </div>
      )}
      <ol className="steps" aria-label={t("Deal steps", "خطوات الصفقة")}>
        {steps.map((step, i) => {
          const done = i < deal.step;
          const current = i === deal.step;
          return (
            <li key={step.title} className={done ? "step done" : current ? "step now" : "step"} aria-current={current ? "step" : undefined}>
              <span className="dot">{done ? <Icon name="check" size={16} /> : i + 1}</span>
              <div>
                <div className="font-semibold">{step.title}</div>
                <div className="muted">{done ? step.done : step.open}</div>
                {current && i === 2 && (
                  <div className="muted">
                    {t(`Rent ${num(p.price)} + Deposit ${num(p.price)}. Any service fee is shown before you confirm.`, `الإيجار ${num(p.price)} + التأمين ${num(p.price)}. أي رسوم خدمة تظهر قبل التأكيد.`)}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="card">
        <div className="row between">
          <h3 className="text-[18px]">{t("Deal log", "سجل الصفقة")}</h3>
          <Link className="log-action" to={gated(state, `/messages/${p.id}${owner ? `?with=${deal.seeker}` : ""}`)}>
            {t("Message", "راسِل")}
          </Link>
        </div>
        <ul className="log muted" aria-label={t("Deal log", "سجل الصفقة")}>
          {deal.log.map((entry, i) => (
            <li key={i}>
              {when(entry.at)}
              {t(", ", "، ")}
              {tx(entry.text)}
            </li>
          ))}
        </ul>
      </div>
      <Link className="btn quiet" to={`/review/${deal.id}`}>
        {t("Review or report a problem", "قيّم أو أبلغ عن مشكلة")}
      </Link>
      {children}
    </Screen>
  );
}

export function DealPage() {
  const { id } = useParams();
  const deal = store.use().deals.find((d) => d.id === id);
  return deal ? <DealView deal={deal} /> : <Missing />;
}
