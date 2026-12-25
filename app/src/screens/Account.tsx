import { Link } from "react-router";
import { Avatar } from "../components/Avatar";
import { Icon } from "../components/icons";
import { Screen } from "../components/Screen";
import { PEOPLE } from "../data/seed";
import { useI18n } from "../i18n";
import { currentPerson, store } from "../state";

export function Account() {
  const { t, tx, lang, setLang } = useI18n();
  const state = store.use();
  const me = currentPerson(state);

  return (
    <Screen title={t("Account", "حسابي")} tabs>
      <h3 className="text-[18px]">{t("Try Darek as", "جرّب دارَك بصفة")}</h3>
      {PEOPLE.map((p) => {
        const on = p.id === me.id;
        return (
          <button key={p.id} className={on ? "card row person on" : "card row person"} aria-pressed={on} onClick={() => store.update((s) => void (s.person = p.id))}>
            <Avatar photo={p.photo} name={tx(p.name)} />
            <span className="flex-1">
              <strong>{tx(p.name)}</strong>
              <br />
              <span className="muted">
                {tx(p.about)}
                {state.verified.includes(p.id) && ` · ${t("Verified", "موثّق")}`}
              </span>
            </span>
            {on && <Icon name="check" />}
          </button>
        );
      })}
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
