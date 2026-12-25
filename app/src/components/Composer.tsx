import { useState } from "react";
import { useI18n } from "../i18n";
import { Icon } from "./icons";

/** Text box and send button for the assistant and messages. */
export function Composer({ label, placeholder, onSend }: { label: string; placeholder: string; onSend: (text: string) => void }) {
  const { t } = useI18n();
  const [text, setText] = useState("");
  return (
    <form
      className="contents"
      onSubmit={(e) => {
        e.preventDefault();
        if (!text.trim()) return;
        onSend(text.trim());
        setText("");
      }}
    >
      <input aria-label={label} className="field composer" placeholder={placeholder} value={text} onChange={(e) => setText(e.target.value)} />
      <button className="btn" aria-label={t("Send", "إرسال")}>
        <span className="flip">
          <Icon name="send" />
        </span>
      </button>
    </form>
  );
}
