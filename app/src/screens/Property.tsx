import { useState } from "react";
import { Link, useParams } from "react-router";
import { Avatar } from "../components/Avatar";
import { Icon, Plot } from "../components/icons";
import { MapView } from "../components/MapView";
import { Price } from "../components/property";
import { SaveSheet } from "../components/SaveSheet";
import { Screen } from "../components/Screen";
import { details, img } from "../format";
import { useI18n } from "../i18n";
import { ownerById } from "../labels";
import { isSaved } from "../saved";
import { currentPerson, findProperty, gated, store } from "../state";
import { Missing } from "./Missing";

export function PropertyPage() {
  const { t, tx, lang } = useI18n();
  const { id } = useParams();
  const state = store.use();
  const [shot, setShot] = useState(0);
  const [saving, setSaving] = useState(false);
  const p = findProperty(state, id);
  if (!p) return <Missing />;
  const owner = ownerById(p.owner);
  const spot: [number, number] = [p.lat, p.lng];

  return (
    <Screen
      title={t("Property", "العقار")}
      back="/"
      overlay={saving && <SaveSheet id={p.id} onClose={() => setSaving(false)} />}
      cta={
        currentPerson(state).role === "owner" ? (
          <Link className="btn full" to="/account">
            {t("Switch to a home seeker to continue", "بدّل إلى باحث عن سكن للمتابعة")}
          </Link>
        ) : (
          <Link className="btn full" to={gated(state, p.deal === "rent" ? `/offer/${p.id}` : `/messages/${p.id}`)}>
            {p.deal === "rent" ? t("Pick dates and send an offer", "اختر التواريخ وأرسل عرضاً") : t("Message the owner", "راسِل المالك")}
          </Link>
        )
      }
    >
      <button className="photo" style={{ height: 270 }} onClick={() => setShot((shot + 1) % p.photos.length)} aria-label={t("Next photo", "الصورة التالية")}>
        <img src={img(p.photos[shot % p.photos.length])} alt={tx(p.title)} />
        <span className="tag" style={{ padding: "4px 10px" }}>
          {`${(shot % p.photos.length) + 1} / ${p.photos.length}`}
        </span>
        {p.featured && <span className="badge">{t("Featured", "مميّز")}</span>}
      </button>
      <div className="row between">
        <Price value={p.price} per={p.deal === "rent"} />
        <button className="round save" aria-label={t("Save", "حفظ")} aria-pressed={isSaved(state, p.id)} onClick={() => setSaving(true)}>
          <Icon name="heart" size={20} />
        </button>
      </div>
      <div>
        <h2 className="text-[22px]">{tx(p.title)}</h2>
        <div className="muted">{details(p, lang, true)}</div>
      </div>
      {p.verified ? (
        <div className="card row">
          <Plot no={p.plot} size={72} />
          <div>
            <div className="font-semibold">{t("Ownership checked", "الملكية موثّقة")}</div>
            <div className="muted">
              {t(`Basin ${p.basin}, plot ${p.plot}. Owner identity and title deed matched.`, `حوض ${p.basin}، قطعة ${p.plot}. طُوبقت هوية المالك مع سند التسجيل.`)}
            </div>
          </div>
        </div>
      ) : (
        <div className="card">
          <span className="unverified">{t("Not verified yet", "لم يتم التوثيق بعد")}</span>
          <p className="muted mt-2">{t("The title deed for this listing has not been checked.", "لم يُدقَّق سند التسجيل لهذا الإعلان بعد.")}</p>
        </div>
      )}
      <div className="card row">
        <Avatar photo={owner.photo} name={tx(owner.name)} />
        <div className="flex-1">
          <div className="font-semibold">{tx(owner.name)}</div>
          <div className="muted">{t(`${owner.rating} from ${owner.reviews} reviews`, `${owner.rating} من ${owner.reviews} تقييماً`)}</div>
        </div>
        {currentPerson(state).role !== "owner" && (
          <Link className="btn quiet" to={gated(state, `/messages/${p.id}`)}>
            {t("Message", "راسِل")}
          </Link>
        )}
      </div>
      <h3 className="text-[18px]">{t("From above", "من الأعلى")}</h3>
      <MapView label={t("Satellite view of the property", "صورة القمر الصناعي للعقار")} kind="sat" center={spot} zoom={17} height={180} pins={[{ id: p.id, lat: p.lat, lng: p.lng, text: "●", on: true }]} />
      <div className="row">
        <Link className="btn quiet flex-1" to={`/history/${p.id}`}>
          {t("History", "السجل")}
        </Link>
        <Link className="btn quiet flex-1" to={`/compare?add=${p.id}`}>
          {t("Compare", "قارن")}
        </Link>
      </div>
    </Screen>
  );
}
