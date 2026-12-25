import { HashRouter, Route, Routes } from "react-router";
import { Screen } from "./components/Screen";
import { useI18n } from "./i18n";

function Placeholder({ en, ar }: { en: string; ar: string }) {
  const { t } = useI18n();
  return (
    <Screen title={t(en, ar)} tabs>
      <p className="muted">{t("Demo: sample data. Identity checks and payments are simulated.", "عرض تجريبي ببيانات نموذجية. التحقق والدفع محاكاة.")}</p>
    </Screen>
  );
}

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Placeholder en="Darek" ar="دارَك" />} />
        <Route path="/search" element={<Placeholder en="Search" ar="بحث" />} />
        <Route path="/saved" element={<Placeholder en="Saved" ar="المحفوظات" />} />
        <Route path="/deals" element={<Placeholder en="Deals" ar="الصفقات" />} />
        <Route path="/account" element={<Placeholder en="Account" ar="حسابي" />} />
      </Routes>
    </HashRouter>
  );
}
