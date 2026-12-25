import { Link } from "react-router";
import { Screen } from "../components/Screen";
import { useI18n } from "../i18n";

export function Missing() {
  const { t } = useI18n();
  return (
    <Screen title={t("Not found", "غير موجود")} back="/" tabs>
      <p>{t("This page is not in the demo.", "هذه الصفحة غير موجودة في العرض.")}</p>
      <Link className="btn" to="/search">
        {t("Search properties", "ابحث في العقارات")}
      </Link>
    </Screen>
  );
}
