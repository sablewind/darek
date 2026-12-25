import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Plot } from "../components/icons";
import { Screen } from "../components/Screen";
import { useI18n } from "../i18n";
import { isVerified, situationOf, store } from "../state";

export function Verify() {
  const { t } = useI18n();
  const state = store.use();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [local, setLocal] = useState(() => situationOf(state).origin === "local");
  // Only addresses inside the app are followed.
  const next = params.get("next")?.startsWith("/") ? params.get("next")! : "/account";
  const done = isVerified(state);

  function confirm() {
    store.update((s) => {
      if (!s.verified.includes(s.person)) s.verified.push(s.person);
    });
    navigate(next, { replace: true });
  }

  const action = local ? t("Continue with Sanad", "المتابعة عبر سند") : t("Continue with passport", "المتابعة بجواز السفر");
  return (
    <Screen
      title={t("Verification", "التوثيق")}
      back="/"
      cta={
        <button className="btn full font-normal!" onClick={confirm}>
          {action}
        </button>
      }
    >
      <div className="grid place-items-center" style={{ padding: "24px 0 8px" }}>
        <Plot no="ID" size={128} />
      </div>
      <h2 className="text-[28px]">{t("Verify once, then deal directly", "وثّق مرة، ثم تعامل مباشرة")}</h2>
      <p>{t("Owners only receive offers from verified people. This demo simulates the check.", "لا تصل العروض للملاك إلا من أشخاص موثّقين. هذا العرض التجريبي يحاكي التحقق.")}</p>
      <div className="seg">
        <button aria-pressed={local} onClick={() => setLocal(true)}>
          {t("I'm Jordanian", "أنا أردني")}
        </button>
        <button aria-pressed={!local} onClick={() => setLocal(false)}>
          {t("I'm visiting", "أنا زائر")}
        </button>
      </div>
      <label className="f">
        {local ? t("National number", "الرقم الوطني") : t("Passport number", "رقم جواز السفر")}
        <input value={local ? "Demo: 200X XXX XXX" : "Demo: P 000 0000"} readOnly dir="ltr" />
      </label>
      {done && <p className="muted">{t("This account is already verified.", "هذا الحساب موثّق بالفعل.")}</p>}
    </Screen>
  );
}
