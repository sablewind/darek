import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { Composer } from "../components/Composer";
import { Screen } from "../components/Screen";
import type { PersonId } from "../data/seed";
import { sendMessage } from "../deals";
import { useI18n } from "../i18n";
import { ownerById, personById } from "../labels";
import { currentPerson, findProperty, gated, isVerified, store } from "../state";
import { Missing } from "./Missing";

const FIRST_QUESTION = { en: "Is it still available?", ar: "هل ما زال متاحاً؟" };

export function Messages() {
  const { t, tx } = useI18n();
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const state = store.use();
  const [draft, setDraft] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const p = findProperty(state, id);
  const role = currentPerson(state).role;
  const seeker = role === "owner" ? ((params.get("with") ?? "lina") as PersonId) : state.person;
  const thread = state.messages[`${seeker}:${id}`] ?? [];

  useEffect(() => {
    // Braces matter: newer browsers return a promise here, which React would treat as a cleanup.
    end.current?.scrollIntoView({ block: "nearest" });
  }, [thread.length]);
  if (!p) return <Missing />;

  const other = role === "owner" ? tx(personById(seeker).name) : tx(ownerById(p.owner).name);

  function send(text: string) {
    if (!isVerified(state)) return navigate(gated(state, `/messages/${p!.id}`));
    sendMessage(seeker, p!.id, role === "owner" ? "owner" : "seeker", text);
  }

  return (
    <Screen title={other} back={`/property/${p.id}`} cta={<Composer label={t("Message", "الرسالة")} placeholder={t("Write a message…", "اكتب رسالة…")} value={draft} onChange={setDraft} onSend={send} />}>
      {thread.length === 0 && (
        <>
          <p className="muted">{t("No messages yet. A good first question:", "لا رسائل بعد. سؤال مناسب للبداية:")}</p>
          <div>
            <button className="chip" onClick={() => setDraft(tx(FIRST_QUESTION))}>
              {tx(FIRST_QUESTION)}
            </button>
          </div>
        </>
      )}
      <div className="turn" role="log">
        {thread.map((m, i) => (
          <div key={i} className={(m.from === "owner") === (role === "owner") ? "bubble me" : "bubble"} dir="auto">
            {typeof m.text === "string" ? m.text : tx(m.text)}
          </div>
        ))}
        <div ref={end} />
      </div>
    </Screen>
  );
}
