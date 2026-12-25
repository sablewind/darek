import { useEffect, useRef, useState } from "react";
import { answer, SUGGESTIONS } from "../assistant";
import { Composer } from "../components/Composer";
import { PropertyRow, Verification } from "../components/property";
import { Screen } from "../components/Screen";
import { useI18n } from "../i18n";
import { allProperties, store } from "../state";

const CHIPS = [{ en: "Near my work", ar: "قرب عملي" }, SUGGESTIONS[1], SUGGESTIONS[2]];

export function Assistant() {
  const { t, tx } = useI18n();
  const state = store.use();
  const last = useRef<HTMLDivElement>(null);
  const opened = useRef(state.chat.length);
  const [draft, setDraft] = useState("");
  const ask = (q: string) => store.update((s) => void s.chat.push(q));

  useEffect(() => {
    if (state.chat.length > opened.current) last.current?.scrollIntoView({ block: "start" });
  }, [state.chat.length]);

  return (
    <Screen title={t("Assistant", "المساعد")} back="/" cta={<Composer label={t("Ask", "اسأل")} placeholder={t("Ask about a home…", "اسأل عن بيت…")} value={draft} onChange={setDraft} onSend={ask} />}>
      <div className="bubble">{t("Tell me what you're looking for.", "أخبرني عمّا تبحث.")}</div>
      {state.chat.map((question, i) => {
        const q = typeof question === "string" ? question : tx(question);
        const found = answer(q, allProperties(state));
        const closest = found?.[0]?.tags.includes("university");
        return (
          <div key={i} className="turn" data-testid="turn" ref={i === state.chat.length - 1 ? last : undefined}>
            <div className="bubble me" dir="auto">
              {q}
            </div>
            {found?.length ? (
              <>
                <div className="bubble">
                  {t(`I found ${found.length}.`, `وجدت ${found.length === 2 ? "اثنين" : found.length}.`)}
                  {closest && ` ${t("This one is closest to the university.", "هذا الأقرب إلى الجامعة.")}`}
                </div>
                {found.slice(0, 3).map((p) => (
                  <PropertyRow key={p.id} p={p} title={tx(p.title)}>
                    <Verification p={p} />
                  </PropertyRow>
                ))}
              </>
            ) : (
              <>
                <div className="bubble">
                  {found
                    ? t("Nothing matches that yet. Try one of these:", "لا يوجد ما يطابق ذلك حالياً. جرّب أحد هذه:")
                    : t("I can help you find property. Try one of these:", "يمكنني مساعدتك في إيجاد عقار. جرّب أحد هذه:")}
                </div>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button key={s.en} className="chip" onClick={() => ask(tx(s))}>
                      {tx(s)}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        );
      })}
      <div className="chips">
        {CHIPS.map((c) => (
          <button key={c.en} className="chip" onClick={() => ask(tx(c))}>
            {tx(c)}
          </button>
        ))}
      </div>
    </Screen>
  );
}
