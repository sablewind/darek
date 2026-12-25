import { HashRouter, Route, Routes } from "react-router";
import { Screen } from "./components/Screen";
import { useI18n } from "./i18n";
import { Account } from "./screens/Account";
import { Assistant } from "./screens/Assistant";
import { Compare } from "./screens/Compare";
import { History } from "./screens/History";
import { Saved } from "./screens/Saved";
import { Home } from "./screens/Home";
import { Missing } from "./screens/Missing";
import { PropertyPage } from "./screens/Property";
import { Search } from "./screens/Search";
import { Verify } from "./screens/Verify";

function Placeholder({ en, ar }: { en: string; ar: string }) {
  const { t } = useI18n();
  return (
    <Screen title={t(en, ar)} tabs>
      <p className="muted">{t("Coming next.", "قريباً.")}</p>
    </Screen>
  );
}

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/property/:id" element={<PropertyPage />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/compare" element={<Compare />} />
        <Route path="/history/:id" element={<History />} />
        <Route path="/deals" element={<Placeholder en="Deals" ar="الصفقات" />} />
        <Route path="/account" element={<Account />} />
        <Route path="/verify" element={<Verify />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/offer/:id" element={<Placeholder en="Choose your term" ar="اختر المدة" />} />
        <Route path="/messages/:id" element={<Placeholder en="Messages" ar="الرسائل" />} />
        <Route path="*" element={<Missing />} />
      </Routes>
    </HashRouter>
  );
}
