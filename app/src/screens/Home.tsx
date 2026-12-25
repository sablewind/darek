import { useState } from "react";
import { Link } from "react-router";
import { SaveSheet } from "../components/SaveSheet";
import { isSaved } from "../saved";
import { ListingCard } from "../components/property";
import { Screen } from "../components/Screen";
import { Icon } from "../components/icons";
import { details, img } from "../format";
import { PEOPLE } from "../data/seed";
import { useI18n } from "../i18n";
import { general, rank } from "../rank";
import { allProperties, currentPerson, isVerified, situationOf, store } from "../state";

export function Home() {
  const { t, tx, lang } = useI18n();
  const state = store.use();
  const me = currentPerson(state);
  const [saving, setSaving] = useState<string | null>(null);
  const deal = state.homeDeal ?? "rent";
  // Verification is where the app learns about a person. The showcase picture shows the default one as verified.
  const known = isVerified(state) || (me.id === PEOPLE[0].id && new URLSearchParams(location.search).has("preview"));
  const feed = known
    ? rank(allProperties(state), situationOf(state), deal)
    : general(allProperties(state), deal).map((property) => ({ property, why: null }));
  const choose = (next: "rent" | "sale") => store.update((s) => void (s.homeDeal = next));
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
      <div className="seg">
        <button aria-pressed={deal === "rent"} onClick={() => choose("rent")}>
          {t("Rent", "إيجار")}
        </button>
        <button aria-pressed={deal === "sale"} onClick={() => choose("sale")}>
          {t("Buy", "شراء")}
        </button>
      </div>
      {feed.map(({ property: p, why }, i) => (
        <ListingCard key={p.id} p={p} meta={details(p, lang)} why={why?.en ? tx(why) : undefined} height={i === 0 ? 230 : 200} saved={isSaved(state, p.id)} onSave={() => setSaving(p.id)} />
      ))}
    </Screen>
  );
}
