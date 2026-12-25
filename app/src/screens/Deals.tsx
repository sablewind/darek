import { Link } from "react-router";
import { Screen } from "../components/Screen";
import { useI18n } from "../i18n";
import { shortTitle, STATUS, termLabel } from "../labels";
import { currentPerson, findProperty, store } from "../state";
import { Owner } from "./Owner";

export function Deals() {
  const { t, tx, lang } = useI18n();
  const state = store.use();
  if (currentPerson(state).role === "owner") return <Owner />;
  const offers = state.offers.filter((o) => o.by === state.person);

  return (
    <Screen title={t("Your deal", "صفقتك")} tabs>
      <h3 className="text-[18px]">{t("Your offers", "عروضك")}</h3>
      {offers.length === 0 && <p>{t("No offers yet. Open a home and pick your dates.", "لا عروض بعد. افتح عقاراً واختر تواريخك.")}</p>}
      <ul className="list" aria-label={t("Your offers", "عروضك")}>
        {offers.map((o) => {
          const p = findProperty(state, o.property);
          if (!p) return null;
          return (
            <li key={o.id}>
              <Link className="card row between no-underline" to={`/property/${p.id}`}>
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
    </Screen>
  );
}
