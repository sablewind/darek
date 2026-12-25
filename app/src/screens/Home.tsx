import { Link } from "react-router";
import { ListingCard } from "../components/property";
import { Screen } from "../components/Screen";
import { Icon } from "../components/icons";
import { details, img } from "../format";
import { useI18n } from "../i18n";
import { allProperties, currentPerson, store } from "../state";

export function Home() {
  const { t, lang } = useI18n();
  const state = store.use();
  const me = currentPerson(state);
  const feed = allProperties(state).filter((p) => p.deal === "rent");
  return (
    <Screen
      title={t("Darek", "دارَك")}
      tabs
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
      {feed.map((p, i) => (
        <ListingCard key={p.id} p={p} meta={details(p, lang)} height={i === 0 ? 230 : 200} />
      ))}
    </Screen>
  );
}
