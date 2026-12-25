import { Screen } from "../components/Screen";
import { useI18n } from "../i18n";

export function Account() {
  const { t, lang, setLang } = useI18n();
  return (
    <Screen title={t("Account", "حسابي")} tabs>
      <div className="seg">
        <button aria-pressed={lang === "en"} onClick={() => setLang("en")} lang="en">
          English
        </button>
        <button aria-pressed={lang === "ar"} onClick={() => setLang("ar")} lang="ar">
          العربية
        </button>
      </div>
      <p className="muted">{t("Demo: sample data. Identity checks and payments are simulated.", "عرض تجريبي ببيانات نموذجية. التحقق والدفع محاكاة.")}</p>
    </Screen>
  );
}
