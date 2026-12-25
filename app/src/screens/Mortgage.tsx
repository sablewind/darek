import { useState } from "react";
import { Screen } from "../components/Screen";
import { west, useI18n } from "../i18n";
import { monthlyInstalment } from "../mortgage";

const read = (s: string) => (s.trim() === "" ? NaN : Number(west(s).replace(/,/g, "")));

export function Mortgage() {
  const { t } = useI18n();
  const [form, setForm] = useState({ price: "100000", down: "20000", rate: "7", years: "20" });
  const price = read(form.price);
  const down = read(form.down);
  const years = read(form.years);
  const monthly = monthlyInstalment(price, down, read(form.rate), years);
  const field = (key: keyof typeof form, label: string) => (
    <label className="f">
      {label}
      <input inputMode="decimal" value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  );

  return (
    <Screen title={t("Mortgage", "حاسبة القرض")} back="/services">
      <div className="card instalment">
        <div>{t("Monthly instalment", "القسط الشهري")}</div>
        <div className="figure" data-testid="instalment" aria-live="polite">
          {monthly === null ? "—" : monthly.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
        <div>{t(`JOD for ${years > 0 ? years : "—"} years`, `دينار لمدة ${years > 0 ? years : "—"} سنة`)}</div>
      </div>
      {field("price", t("Property price, JOD", "سعر العقار، د.أ"))}
      {field("down", t("Down payment, JOD", "الدفعة الأولى، د.أ"))}
      {down > price && (
        <p className="error" role="alert">
          {t("The down payment cannot be above the price.", "لا يمكن أن تزيد الدفعة الأولى على السعر.")}
        </p>
      )}
      <div className="grid grid-cols-2 gap-3">
        {field("rate", t("Yearly rate %", "الفائدة السنوية %"))}
        {field("years", t("Years", "السنوات"))}
      </div>
      {monthly === null && !(down > price) && <p className="error">{t("Fill every field with a number above zero.", "املأ كل الحقول بأرقام أكبر من صفر.")}</p>}
      <p className="muted">{t("An estimate, not an offer from a bank.", "تقدير وليس عرضاً من بنك.")}</p>
    </Screen>
  );
}
