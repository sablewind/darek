import { useState } from "react";
import { Link } from "react-router";
import { Avatar } from "../components/Avatar";
import { Price } from "../components/property";
import { Screen } from "../components/Screen";
import { acceptOffer } from "../deals";
import type { Property } from "../data/seed";
import { arCount, img } from "../format";
import { useI18n } from "../i18n";
import { ownerById, personById, shortTitle, STATUS, termLabel } from "../labels";
import { decideOffer } from "../offers";
import { allProperties, findProperty, store, type Offer } from "../state";

const OWNER = "ahmad";

function OfferCard({ offer, locked }: { offer: Offer; locked?: boolean }) {
  const { t, tx, lang } = useI18n();
  const state = store.use();
  const [refused, setRefused] = useState(false);
  const deal = state.deals.find((d) => d.offerId === offer.id);
  const p = findProperty(state, offer.property);
  if (!p) return null;
  const who = personById(offer.by);
  const verified = state.verified.includes(who.id) || offer.status !== "waiting";
  const name = who.id === "lina" ? t("Lina Al-Khatib", "لينا الخطيب") : tx(who.name);

  return (
    <article className="card">
      <div className="row">
        <Avatar photo={who.photo} name={tx(who.name)} />
        <div className="flex-1">
          <div className="font-semibold">{name}</div>
          <div className="muted">
            {(verified || offer.id === "o1") && t("Verified. ", "موثّق. ")}
            {tx(shortTitle(p))}
            {t(", ", "، ")}
            {termLabel(lang, offer)}
          </div>
        </div>
      </div>
      {offer.status === "waiting" ? (
        <div className="row mt-3">
          <button className="btn flex-1 font-normal!" disabled={locked} onClick={() => setRefused(!acceptOffer(offer.id))}>
            {t("Accept offer", "قبول العرض")}
          </button>
          <button className="btn quiet flex-1 font-normal!" disabled={locked} onClick={() => decideOffer(offer.id, "rejected")}>
            {t("Reject", "رفض")}
          </button>
        </div>
      ) : (
        <div className="row between">
          <span className={`status ${offer.status}`}>{tx(STATUS[offer.status])}</span>
          {deal && (
            <Link className="link" to={`/deal/${deal.id}`}>
              {t("Open the deal", "افتح الصفقة")}
            </Link>
          )}
        </div>
      )}
      {refused && (
        <p className="error mt-2" role="alert">
          {t("These dates are taken", "هذه التواريخ محجوزة")}
        </p>
      )}
    </article>
  );
}

function ListingRow({ p, locked }: { p: Property; locked: boolean }) {
  const { t, tx, lang } = useI18n();
  const offers = store.use().offers.filter((o) => o.property === p.id).length;
  const count = lang === "en" ? `${offers} ${offers === 1 ? "offer" : "offers"}` : offers ? arCount(offers, "عرض واحد", "عرضان", "عروض", "عرضاً") : "لا عروض";
  return (
    <li className="card row relative">
      <Link to={`/property/${p.id}`} tabIndex={-1} aria-hidden="true">
        <img className="thumb" src={img(p.photos[0])} alt="" />
      </Link>
      <div className="flex-1">
        <Price value={p.price} per={p.deal === "rent"} />
        <Link className="block no-underline" to={`/property/${p.id}`}>
          {tx(shortTitle(p))}
        </Link>
        <div className="muted">
          {p.featured && `${t("Featured", "مميّز")}${t(", ", "، ")}`}
          {count}
        </div>
        {!p.featured && (
          <button className="btn quiet small" disabled={locked} onClick={() => store.update((s) => void (s.changes[p.id] = { ...s.changes[p.id], featured: true }))}>
            {t("Feature", "تمييز")}
          </button>
        )}
      </div>
      {!locked && (
        <Link className="link edit" to={`/edit/${p.id}`}>
          {t("Edit", "تعديل")}
        </Link>
      )}
    </li>
  );
}

/** The owner's side: offers to answer and properties to manage. */
export function Owner() {
  const { t, tx } = useI18n();
  const state = store.use();
  // New listings first, then the featured one, then land.
  const place = (p: Property) => (p.id.startsWith("u") ? 0 : p.featured ? 1 : p.type === "land" ? 2 : 3);
  const mine = allProperties(state)
    .filter((p) => p.owner === OWNER)
    .sort((a, b) => place(a) - place(b));
  const isMine = (o: Offer) => mine.some((p) => p.id === o.property);
  const waitingFirst = (a: Offer, b: Offer) => Number(b.status === "waiting") - Number(a.status === "waiting");
  const offers = state.offers.filter(isMine).sort(waitingFirst);
  // Offers the viewer sent to other owners, so the demo can show their answer too.
  const elsewhere = state.offers.filter((o) => !isMine(o) && o.status === "waiting");

  return (
    <Screen
      title={t("Your offers", "عروضك")}
      tabs
      cta={
        <Link className="btn full" to="/add">
          {t("Add a property", "أضف عقاراً")}
        </Link>
      }
    >
      {state.person !== OWNER && (
        <button className="why choice" onClick={() => store.update((s) => void (s.person = OWNER))}>
          {t("This is the owner's side. Switch to Ahmad to use it.", "هذه واجهة المالك. انتقل إلى حساب أحمد لاستخدامها.")}
        </button>
      )}
      {offers.length === 0 && <p>{t("No offers yet. They appear here when a seeker sends one.", "لا عروض بعد. تظهر هنا عندما يرسل باحث عرضاً.")}</p>}
      {offers.map((o) => (
        <OfferCard key={o.id} offer={o} locked={state.person !== OWNER} />
      ))}
      {state.person === OWNER && elsewhere.length > 0 && (
        <>
          <h3 className="text-[18px]">{t("Other owners (demo: answer for them)", "ملاك آخرون (للعرض: أجب عنهم)")}</h3>
          {elsewhere.map((o) => (
            <div key={o.id} className="flex flex-col gap-1">
              <span className="muted">{tx(ownerById(findProperty(state, o.property)?.owner ?? "").name)}</span>
              <OfferCard offer={o} />
            </div>
          ))}
        </>
      )}
      <h3 className="text-[18px]">{t("Your properties", "عقاراتك")}</h3>
      <ul className="list">
        {mine.map((p) => (
          <ListingRow key={p.id} p={p} locked={state.person !== OWNER} />
        ))}
      </ul>
    </Screen>
  );
}
