import { useI18n } from "../i18n";
import { Icon } from "./icons";

type Props = { label: string; placeholder: string; value: string; onChange: (v: string) => void; onSend: (text: string) => void };

/** Text box and send button for the assistant and messages. */
export function Composer({ label, placeholder, value, onChange, onSend }: Props) {
  const { t } = useI18n();
  return (
    <form
      className="contents"
      onSubmit={(e) => {
        e.preventDefault();
        if (!value.trim()) return;
        onSend(value.trim());
        onChange("");
      }}
    >
      <input aria-label={label} className="field composer" placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
      <button className="btn" aria-label={t("Send", "إرسال")}>
        <span className="flip">
          <Icon name="send" />
        </span>
      </button>
    </form>
  );
}
