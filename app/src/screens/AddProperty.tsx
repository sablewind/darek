import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { MapView } from "../components/MapView";
import { Screen } from "../components/Screen";
import { HOODS, nearestHood } from "../data/places";
import { img } from "../format";
import { useI18n } from "../i18n";
import { draftOf, missingFields, publish, readPhoto, type Draft, type Missing } from "../listings";
import { findProperty, store } from "../state";
import { Missing as NotFound } from "./Missing";

export function AddProperty() {
  const { t, tx } = useI18n();
  const { id } = useParams();
  const state = store.use();
  const navigate = useNavigate();
  const existing = id ? findProperty(state, id) : undefined;
  const [draft, setDraft] = useState<Draft>(() => draftOf(existing));
  const [errors, setErrors] = useState<Missing>({});
  const [failed, setFailed] = useState(false);
  const [center] = useState<[number, number]>(() => draft.pin ?? HOODS.dabouq.at);
  if (id && !existing) return <NotFound />;

  const owner = state.person === "ahmad";
  const set = (change: Partial<Draft>) => {
    const next = { ...draft, ...change };
    setDraft(next);
    // Once a publish has failed, each fix clears its own message.
    setErrors((shown) => {
      const still = missingFields(next);
      return Object.fromEntries(Object.keys(shown).filter((k) => k in still).map((k) => [k, true]));
    });
  };

  async function addPhotos(files: FileList | null) {
    if (!files?.length) return;
    try {
      const added = await Promise.all([...files].slice(0, 4).map((f) => readPhoto(f)));
      setFailed(false);
      set({ photos: [...draft.photos, ...added].slice(0, 8) });
    } catch {
      setFailed(true);
    }
  }

  function submit() {
    const missing = missingFields(draft);
    setErrors(missing);
    if (Object.keys(missing).length) {
      requestAnimationFrame(() => document.querySelector(".error")?.scrollIntoView({ block: "center" }));
      return;
    }
    navigate(`/property/${publish(draft, existing)}`, { replace: true });
  }

  const land = draft.kind === "land";
  return (
    <Screen
      title={existing ? t("Edit property", "تعديل العقار") : t("Add a property", "أضف عقاراً")}
      back="/deals"
      cta={
        <button className="btn full" disabled={!owner} onClick={submit}>
          {existing ? t("Save changes", "احفظ التغييرات") : t("Publish property", "انشر العقار")}
        </button>
      }
    >
      {!owner && (
        <button className="why choice" onClick={() => store.update((s) => void (s.person = "ahmad"))}>
          {t("Only owners publish. Switch to Ahmad to continue.", "النشر للملاك فقط. انتقل إلى حساب أحمد للمتابعة.")}
        </button>
      )}
      <div className="seg">
        <button aria-pressed={!land} onClick={() => set({ kind: "home" })}>
          {t("Home", "منزل")}
        </button>
        <button aria-pressed={land} onClick={() => set({ kind: "land" })}>
          {t("Land", "أرض")}
        </button>
      </div>
      {!land && (
        <>
          <div className="row">
            <label className="f flex-1">
              {t("Offered", "معروض")}
              <select value={draft.deal} onChange={(e) => set({ deal: e.target.value as Draft["deal"] })}>
                <option value="rent">{t("For rent", "للإيجار")}</option>
                <option value="sale">{t("For sale", "للبيع")}</option>
              </select>
            </label>
            <label className="f flex-1">
              {t("Bedrooms", "غرف النوم")}
              <select value={draft.beds} onChange={(e) => set({ beds: Number(e.target.value) })}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="check">
            <input type="checkbox" checked={draft.furnished} onChange={(e) => set({ furnished: e.target.checked })} />
            {t("Furnished", "مفروشة")}
          </label>
        </>
      )}
      <div className="row items-start!">
        <div className="flex-1">
          <label className="f">
            {t("Area m²", "المساحة م²")}
            <input inputMode="numeric" placeholder="750" aria-invalid={errors.area} value={draft.area} onChange={(e) => set({ area: e.target.value })} />
          </label>
          {errors.area && <p className="error">{t("Enter the area", "أدخل المساحة")}</p>}
        </div>
        <div className="flex-1">
          <label className="f">
            {t("Price, JOD", "السعر، د.أ")}
            <input inputMode="numeric" placeholder="64000" aria-invalid={errors.price} value={draft.price} onChange={(e) => set({ price: e.target.value })} />
          </label>
          {errors.price && <p className="error">{t("Enter the price", "أدخل السعر")}</p>}
        </div>
      </div>
      <div className="flex items-center gap-3 flex-wrap">
        {draft.photos.map((photo, i) => (
          <button key={i} className="thumb-button" aria-label={t(`Remove photo ${i + 1}`, `أزل الصورة ${i + 1}`)} onClick={() => set({ photos: draft.photos.filter((_, x) => x !== i) })}>
            <img className="thumb" src={img(photo)} alt={t(`Photo ${i + 1}`, `صورة ${i + 1}`)} />
            <span aria-hidden="true">✕</span>
          </button>
        ))}
        <label className="btn quiet file">
          {t("Add photos", "أضف صوراً")}
          <input className="sr-only" type="file" accept="image/*" multiple onChange={(e) => (void addPhotos(e.target.files), (e.target.value = ""))} />
        </label>
      </div>
      {errors.photos && <p className="error">{t("Add at least one photo", "أضف صورة واحدة على الأقل")}</p>}
      {failed && <p className="error">{t("That file could not be read. Choose another photo.", "تعذّرت قراءة الملف. اختر صورة أخرى.")}</p>}
      <div className="muted">{t(`Tap the map to pin your ${land ? "land" : "home"}`, `انقر الخريطة لتثبيت ${land ? "أرضك" : "منزلك"}`)}</div>
      <MapView
        label={t("Satellite map. Tap to pin your property.", "خريطة القمر الصناعي. انقر لتثبيت عقارك.")}
        kind="sat"
        center={center}
        zoom={17}
        height={260}
        pins={draft.pin ? [{ id: "pin", lat: draft.pin[0], lng: draft.pin[1], text: "✓", on: true }] : []}
        onPick={(lat, lng) => set({ pin: [lat, lng] })}
      />
      {draft.pin && <div className="muted">{t(`Pinned: ${tx(HOODS[nearestHood(...draft.pin)].name)}`, `مثبّت: ${tx(HOODS[nearestHood(...draft.pin)].name)}`)}</div>}
      {errors.pin && (
        <p className="error" role="alert">
          {t("Place the property on the map", "ضع العقار على الخريطة")}
        </p>
      )}
    </Screen>
  );
}
