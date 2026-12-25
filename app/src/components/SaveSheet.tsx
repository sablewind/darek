import { useState } from "react";
import { useI18n } from "../i18n";
import { groupName, isSaved, saveInto, suggestedName, unsave } from "../saved";
import { findProperty, store } from "../state";
import { Icon } from "./icons";

/** Bottom sheet: put a property into an existing, suggested or new group. */
export function SaveSheet({ id, onClose }: { id: string; onClose: () => void }) {
  const { t, tx, lang } = useI18n();
  const state = store.use();
  const [name, setName] = useState("");
  const p = findProperty(state, id);
  if (!p) return null;
  const suggestion = suggestedName(p);
  const suggestionTaken = state.groups.some((g) => groupName(g, lang) === tx(suggestion));
  const put = (group: Parameters<typeof saveInto>[1]) => {
    saveInto(id, group);
    onClose();
  };

  return (
    <div className="scrim" onClick={onClose}>
      <div className="sheet" role="dialog" aria-label={t("Save to a group", "احفظ في مجموعة")} onClick={(e) => e.stopPropagation()}>
        <div className="row between">
          <h2 className="text-[18px]">{t("Save to a group", "احفظ في مجموعة")}</h2>
          <button className="round" aria-label={t("Close", "إغلاق")} onClick={onClose}>
            ✕
          </button>
        </div>
        {!suggestionTaken && (
          <button className="card row choice suggested" onClick={() => put({ name: suggestion })}>
            <Icon name="spark" />
            <span className="flex-1">
              <strong>{tx(suggestion)}</strong>
              <br />
              <span className="muted">{t("Suggested group", "مجموعة مقترحة")}</span>
            </span>
          </button>
        )}
        {state.groups.map((g) => (
          <button key={g.id} className="card row between choice" aria-pressed={g.ids.includes(id)} onClick={() => put({ id: g.id })}>
            <strong>{groupName(g, lang)}</strong>
            {g.ids.includes(id) ? <Icon name="check" /> : <span className="muted">{g.ids.length}</span>}
          </button>
        ))}
        <form
          className="row"
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim()) put({ name: name.trim() });
          }}
        >
          <input className="field flex-1" aria-label={t("New group name", "اسم المجموعة الجديدة")} placeholder={t("New group name", "اسم المجموعة الجديدة")} value={name} onChange={(e) => setName(e.target.value)} />
          <button className="btn quiet" disabled={!name.trim()}>
            {t("Create and save", "أنشئ واحفظ")}
          </button>
        </form>
        {isSaved(state, id) && (
          <button
            className="link"
            onClick={() => {
              unsave(id);
              onClose();
            }}
          >
            {t("Remove from saved", "أزله من المحفوظات")}
          </button>
        )}
      </div>
    </div>
  );
}
