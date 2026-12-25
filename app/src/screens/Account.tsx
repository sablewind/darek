import { Link } from "react-router";
import { Icon } from "../components/icons";
import { Screen } from "../components/Screen";
import { PEOPLE, type Situation } from "../data/seed";
import { img } from "../format";
import { useI18n } from "../i18n";
import { describe, FLAGS } from "../situation";
import { currentPerson, situationOf, store } from "../state";

export function Account() {
  const { t, tx, lang, setLang } = useI18n();
  const state = store.use();
  const me = currentPerson(state);
  const situation = situationOf(state);
  const change = (next: Partial<Situation>) => store.update((s) => void (s.situations[s.person] = { ...situationOf(s), ...next }));

  return (
    <Screen title={t("Account", "حسابي")} tabs>
      <h3 className="text-[18px]">{t("Try Darek as", "جرّب دارَك بصفة")}</h3>
      {PEOPLE.map((p) => {
        const on = p.id === me.id;
        const about = state.situations[p.id] ? describe(state.situations[p.id]!) : p.about;
        return (
          <button key={p.id} className={on ? "card row person on" : "card row person"} aria-pressed={on} onClick={() => store.update((s) => void (s.person = p.id))}>
            {p.photo ? <img className="round" src={img(p.photo)} alt="" /> : <span className="round">{tx(p.name)[0]}</span>}
            <span className="flex-1">
              <strong>{tx(p.name)}</strong>
              <br />
              <span className="muted">
                {tx(about)}
                {state.verified.includes(p.id) && ` · ${t("Verified", "موثّق")}`}
              </span>
            </span>
            {on && <Icon name="check" />}
          </button>
        );
      })}
      <details className="card">
        <summary>{t("Change your situation", "غيّر وضعك")}</summary>
        <div className="seg mt-3">
          <button aria-pressed={situation.origin === "local"} onClick={() => change({ origin: "local" })}>
            {t("Local", "مقيم")}
          </button>
          <button aria-pressed={situation.origin === "foreign"} onClick={() => change({ origin: "foreign" })}>
            {t("Foreigner", "أجنبي")}
          </button>
        </div>
        <div className="grid grid-cols-2 mt-2">
          {FLAGS.map(([key, en, ar]) => (
            <label key={key} className="check">
              <input type="checkbox" checked={situation[key]} onChange={(e) => change({ [key]: e.target.checked })} />
              {t(en, ar)}
            </label>
          ))}
        </div>
        <p className="muted">{t("The home feed is ranked for this situation.", "تُرتَّب الصفحة الرئيسية حسب هذا الوضع.")}</p>
      </details>
      <div className="seg">
        <button aria-pressed={lang === "en"} onClick={() => setLang("en")} lang="en">
          English
        </button>
        <button aria-pressed={lang === "ar"} onClick={() => setLang("ar")} lang="ar">
          العربية
        </button>
      </div>
      <Link className="btn quiet" to="/services">
        {t("Book a service", "احجز خدمة")}
      </Link>
      <p className="muted">{t("Demo: sample data. Identity checks and payments are simulated.", "عرض تجريبي ببيانات نموذجية. التحقق والدفع محاكاة.")}</p>
      <button className="link" onClick={store.reset}>
        {t("Reset the sample data", "أعد البيانات النموذجية")}
      </button>
    </Screen>
  );
}
