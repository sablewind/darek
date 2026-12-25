import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Screen } from "../components/Screen";
import { dayMonthYear } from "../dates";
import { fileDispute, publishReview } from "../deals";
import { useI18n } from "../i18n";
import { ownerById, personById, shortTitle } from "../labels";
import { currentPerson, findProperty, gated, isVerified, store } from "../state";
import { Missing } from "./Missing";

export function Review() {
  const { t, tx, lang } = useI18n();
  const { id } = useParams();
  const state = store.use();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"review" | "report">("review");
  const [stars, setStars] = useState(0);
  const [text, setText] = useState("");
  const [tried, setTried] = useState(false);
  const deal = state.deals.find((d) => d.id === id);
  const p = deal && findProperty(state, deal.property);
  if (!deal || !p) return <Missing />;

  const other = currentPerson(state).role === "owner" ? tx(personById(deal.seeker).name) : tx(ownerById(p.owner).name).split(" ")[0];
  const review = mode === "review";
  const noStars = tried && review && stars === 0;
  const noText = tried && !text.trim();
  const mine = state.reviews.filter((r) => r.by === state.person);
  const disputes = state.disputes.filter((d) => d.by === state.person);

  function switchTo(next: typeof mode) {
    setMode(next);
    setText("");
    setTried(false);
  }

  function submit() {
    setTried(true);
    if ((review && !stars) || !text.trim()) return;
    if (!isVerified(state)) return navigate(gated(state, `/review/${deal!.id}`));
    if (review) publishReview(deal!.id, stars, text.trim());
    else fileDispute(deal!.id, deal!.property, text.trim());
    setStars(0);
    setText("");
    setTried(false);
  }

  return (
    <Screen
      title={t("After the deal", "بعد الصفقة")}
      back={`/deal/${deal.id}`}
      cta={
        <button className="btn full" onClick={submit}>
          {review ? t("Publish review", "انشر التقييم") : t("Send the report", "أرسل البلاغ")}
        </button>
      }
    >
      <div className="seg">
        <button aria-pressed={review} onClick={() => switchTo("review")}>
          {t("Review", "تقييم")}
        </button>
        <button aria-pressed={!review} onClick={() => switchTo("report")}>
          {t("Report a problem", "إبلاغ عن مشكلة")}
        </button>
      </div>
      <h2 className="text-[22px]">
        {review ? t(`How was renting from ${other}?`, `كيف كان الاستئجار من ${other}؟`) : t(`A problem with ${tx(shortTitle(p))}?`, `مشكلة في ${tx(shortTitle(p))}؟`)}
      </h2>
      {review && (
        <>
          <div className="row">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} className={n <= stars ? "round star on" : "round star"} aria-pressed={n === stars} aria-label={t(`${n} stars`, `${n} نجوم`)} onClick={() => setStars(n)}>
                ★
              </button>
            ))}
          </div>
          {noStars && <p className="error">{t("Choose a number of stars", "اختر عدد النجوم")}</p>}
        </>
      )}
      <label className="f">
        {review ? t("What should others know?", "ماذا يجب أن يعرف الآخرون؟") : t("What went wrong?", "ما الذي حدث؟")}
        <textarea rows={1} aria-invalid={noText} value={text} onChange={(e) => setText(e.target.value)} placeholder={review ? t("Repairs, punctuality, honesty…", "الصيانة، الالتزام بالمواعيد، الأمانة…") : t("Describe the problem…", "صف المشكلة…")} />
      </label>
      {noText && <p className="error">{t("Write a few words", "اكتب بضع كلمات")}</p>}
      {mine.length > 0 && (
        <div className="card">
          <div className="font-semibold">{t("Your reviews", "تقييماتك")}</div>
          <ul className="log" aria-label={t("Your reviews", "تقييماتك")}>
            {mine.map((r, i) => (
              <li key={i}>
                <span className="stars">{"★".repeat(r.stars)}</span> <span dir="auto">{r.text}</span>
                <div className="muted">
                  {t("Published", "منشور")} · {dayMonthYear(lang, r.at)}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="card">
        <div className="font-semibold">{t("Your disputes", "نزاعاتك")}</div>
        {disputes.length === 0 && <p className="muted">{t("No disputes.", "لا نزاعات.")}</p>}
        <ul className="log" aria-label={t("Your disputes", "نزاعاتك")}>
          {disputes.map((d) => (
            <li key={d.id} className="muted">
              <span dir="auto">{typeof d.text === "string" ? d.text : tx(d.text)}</span>
              {t(", ", "، ")}
              <strong>{d.status === "review" ? t("Under review", "قيد المراجعة") : t("Resolved", "تمت تسويته")}</strong>
            </li>
          ))}
        </ul>
      </div>
    </Screen>
  );
}
