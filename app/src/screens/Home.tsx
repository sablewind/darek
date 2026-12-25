import { useState } from "react";
import { Link } from "react-router";
import { SaveSheet } from "../components/SaveSheet";
import { isSaved } from "../saved";
import { ListingCard } from "../components/property";
import { Screen } from "../components/Screen";
import { Icon } from "../components/icons";
import { details, img } from "../format";
import { useI18n } from "../i18n";
import { rank } from "../rank";
import { describe } from "../situation";
import { allProperties, currentPerson, situationOf, store } from "../state";

export function Home() {
  const { t, tx, lang } = useI18n();
  const state = store.use();
  const me = currentPerson(state);
  const [saving, setSaving] = useState<string | null>(null);
  const feed = rank(allProperties(state), situationOf(state));
  const about = state.situations[me.id] ? describe(situationOf(state)) : me.about;
  return (
    <Screen
      title={t("Darek", "دارَك")}
      tabs
      overlay={saving && <SaveSheet id={saving} onClose={() => setSaving(null)} />}
      actions={
        <>
          <Link className="round" to="/assistant" aria-label={t("Assistant", "المساعد")}>
            <Icon name="spark" />
          </Link>
          <Link className="round" to="/account" aria-label={t("Account", "حسابي") + ": " + t(me.name.en, me.name.ar)}>
            {me.photo ? <img src={img(me.photo)} alt="" /> : t(me.name.en, me.name.ar)[0]}
          </Link>
        </>
      }
    >
      <div className="why items-center justify-between">
        <span>
          {t(`For ${me.name.en}: ${about.en.toLowerCase()}`, `ل${me.name.ar}: ${about.ar}`)}
        </span>
        <Link to="/account" className="font-semibold" style={{ color: "var(--primary)" }}>
          {t("Change", "تغيير")}
        </Link>
      </div>
      {feed.map(({ property: p, why }, i) => (
        <ListingCard key={p.id} p={p} meta={details(p, lang)} why={tx(why)} height={i === 0 ? 230 : 200} saved={isSaved(state, p.id)} onSave={() => setSaving(p.id)} />
      ))}
    </Screen>
  );
}
