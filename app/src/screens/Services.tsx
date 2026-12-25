import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Icon, type IconName } from "../components/icons";
import { Screen } from "../components/Screen";
import { addDays, today, toIso, weekdayDate } from "../dates";
import { useI18n, type Text } from "../i18n";
import { gated, isVerified, store } from "../state";

type Service = { id: string; name: Text; about: Text; action: Text; icon: IconName };

const service = (id: string, icon: IconName, name: [string, string], about: [string, string], action: [string, string]): Service => ({
  id,
  icon,
  name: { en: name[0], ar: name[1] },
  about: { en: about[0], ar: about[1] },
  action: { en: action[0], ar: action[1] },
});

const SERVICES = [
  service("valuation", "deal", ["Property valuation", "تقييم العقار"], ["A licensed appraiser estimates the price", "مقيّم مرخص يقدّر السعر"], ["Book valuation", "احجز التقييم"]),
  service("inspection", "search", ["Pre-purchase inspection", "فحص قبل الشراء"], ["Structure, water and wiring checked", "فحص البناء والمياه والكهرباء"], ["Book inspection", "احجز الفحص"]),
  service("photography", "spark", ["Photography and reels", "تصوير وفيديو"], ["Listing photos and a short video", "صور للإعلان وفيديو قصير"], ["Book photography", "احجز التصوير"]),
  service("legal", "check", ["Legal and conveyancing", "خدمات قانونية ونقل ملكية"], ["Contract review and title transfer", "مراجعة العقد ونقل الملكية"], ["Book legal help", "احجز الخدمة القانونية"]),
  service("moving", "home", ["Moving and relocation", "نقل وانتقال"], ["Packing and transport", "تغليف ونقل"], ["Book moving", "احجز النقل"]),
];

/** The Tuesday after today. */
function nextTuesday() {
  const now = new Date();
  return toIso(addDays(now, ((2 - now.getDay() + 6) % 7) + 1));
}

export function Services() {
  const { t, tx, lang } = useI18n();
  const state = store.use();
  const navigate = useNavigate();
  const [picked, setPicked] = useState(SERVICES[0]);
  const [date, setDate] = useState(nextTuesday);
  const [booked, setBooked] = useState(false);
  const badDate = !date || date < today();
  const mine = state.bookings.filter((b) => b.by === state.person);
  const nameOf = (id: string) => tx(SERVICES.find((s) => s.id === id)!.name);

  function book() {
    if (badDate) return;
    if (!isVerified(state)) return navigate(gated(state, "/services"));
    store.update((s) => void s.bookings.unshift({ service: picked.id, date, by: s.person }));
    setBooked(true);
  }

  return (
    <Screen
      title={t("Services", "الخدمات")}
      back="/account"
      cta={
        <button className="btn full" disabled={badDate} onClick={book}>
          {tx(picked.action)}
        </button>
      }
    >
      {booked && mine[0] && (
        <div className="why" role="status">
          <Icon name="check" size={18} />
          <span>
            {t(
              `${nameOf(mine[0].service)} requested for ${weekdayDate(lang, mine[0].date)}. The provider will confirm the hour.`,
              `طُلبت خدمة ${nameOf(mine[0].service)} يوم ${weekdayDate(lang, mine[0].date)}. سيؤكد مزوّد الخدمة الساعة.`,
            )}
          </span>
        </div>
      )}
      {SERVICES.map((s) => {
        const on = s.id === picked.id;
        return (
          <button key={s.id} className={on ? "card row between service on" : "card row between service"} aria-pressed={on} onClick={() => (setPicked(s), setBooked(false))}>
            <span className="row">
              <Icon name={s.icon} />
              <span>
                <strong>{tx(s.name)}</strong>
                <br />
                <span className="muted">{tx(s.about)}</span>
              </span>
            </span>
            {on && <Icon name="check" />}
          </button>
        );
      })}
      <label className="f">
        {t("Visit date", "تاريخ الزيارة")}
        {/* The date reads in the app's language; the phone's own picker sits invisibly on top. */}
        <span className="date-field">
          <span aria-hidden="true">{date ? weekdayDate(lang, date) : t("Choose a date", "اختر تاريخاً")}</span>
          <input type="date" min={today()} value={date} onClick={(e) => e.currentTarget.showPicker?.()} onChange={(e) => (setDate(e.target.value), setBooked(false))} />
        </span>
      </label>
      {badDate && <p className="error">{t("Choose a date from today on.", "اختر تاريخاً من اليوم فصاعداً.")}</p>}
      <Link to="/mortgage" className="font-semibold" style={{ color: "var(--primary)" }}>
        {t("Open the mortgage calculator", "افتح حاسبة القرض")}
      </Link>
      {mine.length > 0 && (
        <div className="card">
          <div className="font-semibold">{t("Your requests", "طلباتك")}</div>
          <ul className="log muted" aria-label={t("Your requests", "طلباتك")}>
            {mine.map((b, i) => (
              <li key={i}>
                {nameOf(b.service)}
                {t(", ", "، ")}
                {weekdayDate(lang, b.date)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Screen>
  );
}
