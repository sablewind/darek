import { useState } from "react";
import { Link } from "react-router";
import { Icon } from "../components/icons";
import { PropertyRow } from "../components/property";
import { Screen } from "../components/Screen";
import { img } from "../format";
import { useI18n } from "../i18n";
import { COMPARE_LIMIT, groupName, saveInto, suggestGroup, unsave } from "../saved";
import { allProperties, store, type Group } from "../state";

function GroupCard({ group }: { group: Group }) {
  const { t, lang } = useI18n();
  const state = store.use();
  const [open, setOpen] = useState(false);
  const items = allProperties(state).filter((p) => group.ids.includes(p.id));
  const name = groupName(group, lang);

  return (
    <section className="card" aria-label={name}>
      <button className="cover" aria-expanded={open} aria-label={t(`Show ${name}`, `اعرض ${name}`)} onClick={() => setOpen(!open)}>
        {items.slice(0, 3).map((p) => (
          <img key={p.id} src={img(p.photos[0])} alt="" />
        ))}
      </button>
      <div className="row between mt-[10px]">
        <h3 className="text-[18px]">{name}</h3>
        <span className="muted">{items.length}</span>
      </div>
      {open && (
        <ul className="list mt-3">
          {items.map((p) => (
            <li key={p.id} className="flex flex-col gap-1">
              <PropertyRow p={p} />
              <button className="link" onClick={() => unsave(p.id)}>
                {t("Remove", "إزالة")}
              </button>
            </li>
          ))}
          {items.length === 0 && <li className="muted">{t("This group is empty.", "هذه المجموعة فارغة.")}</li>}
        </ul>
      )}
    </section>
  );
}

export function Saved() {
  const { t, tx, lang } = useI18n();
  const state = store.use();
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const properties = allProperties(state);
  const suggestion = suggestGroup(state, properties);
  const comparable = state.groups.find((g) => g.ids.length >= 2);
  const loose = properties.filter((p) => state.loose.includes(p.id));
  const count = comparable ? Math.min(comparable.ids.length, COMPARE_LIMIT) : 0;

  return (
    <Screen
      title={t("Saved", "المحفوظات")}
      tabs
      actions={
        <button className="btn quiet" aria-expanded={adding} onClick={() => setAdding(!adding)}>
          {t("New group", "مجموعة جديدة")}
        </button>
      }
      cta={
        comparable && (
          <Link className="btn full" to="/compare" onClick={() => store.update((s) => void (s.compare = comparable.ids.slice(0, COMPARE_LIMIT)))}>
            {t(`Compare ${count} from ${groupName(comparable, lang)}`, `قارن ${count} من ${groupName(comparable, lang)}`)}
          </Link>
        )
      }
    >
      {adding && (
        <form
          className="card row"
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim()) return;
            saveInto("", { name: name.trim() });
            setName("");
            setAdding(false);
          }}
        >
          <input className="field flex-1" autoFocus aria-label={t("Group name", "اسم المجموعة")} placeholder={t("Group name", "اسم المجموعة")} value={name} onChange={(e) => setName(e.target.value)} />
          <button className="btn" disabled={!name.trim()}>
            {t("Add", "إضافة")}
          </button>
        </form>
      )}
      {state.groups.length === 0 && loose.length === 0 && (
        <>
          <p>{t("Nothing saved yet. Tap the heart on a home to keep it here.", "لا محفوظات بعد. اضغط القلب على أي عقار ليظهر هنا.")}</p>
          <Link className="btn quiet" to="/search">
            {t("Search properties", "ابحث في العقارات")}
          </Link>
        </>
      )}
      {state.groups.map((g) => (
        <GroupCard key={g.id} group={g} />
      ))}
      {suggestion && (
        <div className="card suggested">
          <div className="row">
            <Icon name="spark" />
            <div className="flex-1">
              <div className="font-semibold">
                {t(`Group ${suggestion.ids.length} ${suggestion.hood.en} rentals?`, `تجميع ${suggestion.ids.length} إيجارات في ${suggestion.hood.ar}؟`)}
              </div>
              <div className="muted">{t("Suggested from what you saved", "اقتراح مما حفظته")}</div>
            </div>
            <button className="btn quiet" onClick={() => saveInto("", { name: suggestion.name }, suggestion.ids)} aria-label={t(`Create ${tx(suggestion.name)}`, `إنشاء ${tx(suggestion.name)}`)}>
              {t("Create", "إنشاء")}
            </button>
          </div>
        </div>
      )}
      {loose.length > 0 && (
        <details className="card">
          <summary>{t(`Not in a group yet (${loose.length})`, `خارج المجموعات (${loose.length})`)}</summary>
          <ul className="list mt-3">
            {loose.map((p) => (
              <li key={p.id}>
                <PropertyRow p={p} />
              </li>
            ))}
          </ul>
        </details>
      )}
    </Screen>
  );
}
