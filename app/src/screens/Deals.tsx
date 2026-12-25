import { Link } from "react-router";
import { Screen } from "../components/Screen";
import { STEPS } from "../deals";
import { useI18n } from "../i18n";
import { monthsLabel, shortTitle, STATUS, termLabel } from "../labels";
import { currentPerson, findProperty, store, type Deal } from "../state";
import { DealView } from "./Deal";
import { Owner } from "./Owner";

function OfferList() {
  const { t, tx, lang } = useI18n();
  const state = store.use();
  const offers = state.offers.filter((o) => o.by === state.person);
  return (
    <>
      <h3 className="text-[18px]">{t("Your offers", "عروضك")}</h3>
      {offers.length === 0 && <p>{t("No offers yet. Open a home and pick your dates.", "لا عروض بعد. افتح عقاراً واختر تواريخك.")}</p>}
      <ul className="list" aria-label={t("Your offers", "عروضك")}>
        {offers.map((o) => {
          const p = findProperty(state, o.property);
          if (!p) return null;
          const deal = state.deals.find((d) => d.offerId === o.id);
          return (
            <li key={o.id}>
              <Link className="card row between no-underline" to={deal ? `/deal/${deal.id}` : `/property/${p.id}`}>
                <span>
                  <strong>{tx(shortTitle(p))}</strong>
                  <br />
                  <span className="muted">{termLabel(lang, o)}</span>
                </span>
                <span className={`status ${o.status}`}>{tx(STATUS[o.status])}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function OtherDeals({ deals }: { deals: Deal[] }) {
  const { t, tx, lang } = useI18n();
  const state = store.use();
  if (!deals.length) return null;
  return (
    <>
      <h3 className="text-[18px]">{t("Other deals", "صفقات أخرى")}</h3>
      {deals.map((d) => {
        const p = findProperty(state, d.property);
        if (!p) return null;
        return (
          <Link key={d.id} className="card row between no-underline" to={`/deal/${d.id}`}>
            <span>
              <strong>{tx(shortTitle(p))}</strong>
              <br />
              <span className="muted">{monthsLabel(lang, d.from, d.to)}</span>
            </span>
            <span className={d.step === STEPS ? "status accepted" : "status"}>{d.step === STEPS ? t("Complete", "مكتملة") : t("In progress", "قيد التنفيذ")}</span>
          </Link>
        );
      })}
    </>
  );
}

export function Deals() {
  const { t } = useI18n();
  const state = store.use();
  if (currentPerson(state).role === "owner") return <Owner />;
  const mine = state.deals.filter((d) => d.seeker === state.person);
  // The deal that needs attention: the one furthest behind that is still open.
  const active = mine.find((d) => d.step < STEPS) ?? mine[0];

  if (!active)
    return (
      <Screen title={t("Your deal", "صفقتك")} tabs>
        <OfferList />
      </Screen>
    );
  return (
    <DealView deal={active} tabs>
      <OfferList />
      <OtherDeals deals={mine.filter((d) => d !== active)} />
    </DealView>
  );
}
