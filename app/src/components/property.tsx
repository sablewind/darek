import type { ReactNode } from "react";
import { Link } from "react-router";
import type { Property } from "../data/seed";
import { img, num } from "../format";
import { useI18n } from "../i18n";
import { Icon, Plot } from "./icons";

export function Price({ value, per }: { value: number; per?: boolean }) {
  const { t } = useI18n();
  return (
    <div className="price">
      {num(value)}
      <small>{per ? t("JOD a month", "د.أ شهرياً") : t("JOD", "د.أ")}</small>
    </div>
  );
}

export function Verification({ p }: { p: Property }) {
  const { t } = useI18n();
  if (!p.verified) return <span className="unverified">{t("Not verified yet", "لم يتم التوثيق بعد")}</span>;
  return (
    <span className="verified">
      <Plot no={p.plot} size={34} />
      <span>{t("Verified owner", "مالك موثّق")}</span>
    </span>
  );
}

/** Large photo-led card for the feed. */
export function ListingCard({ p, why, height = 200, meta, onSave, saved }: { p: Property; why?: string; height?: number; meta: string; onSave?: () => void; saved?: boolean }) {
  const { t, tx } = useI18n();
  return (
    <article>
      <div className="photo" style={{ height }}>
        <Link to={`/property/${p.id}`}>
          <img src={img(p.photos[0])} alt={tx(p.title)} />
        </Link>
        <span className="tag">
          <Verification p={p} />
        </span>
        {p.featured && <span className="badge">{t("Featured", "مميّز")}</span>}
        {onSave && (
          <button className="round save" aria-pressed={saved} aria-label={`${t("Save", "حفظ")} ${tx(p.title)}`} onClick={onSave}>
            <Icon name="heart" size={20} />
          </button>
        )}
      </div>
      <Link to={`/property/${p.id}`} className="block no-underline" style={{ padding: "10px 2px 0" }}>
        <Price value={p.price} per={p.deal === "rent"} />
        <div>{tx(p.title)}</div>
        <div className="muted">{meta}</div>
      </Link>
      {why && (
        <div className="why mt-2">
          <Icon name="spark" size={18} />
          <span>{why}</span>
        </div>
      )}
    </article>
  );
}

/** Compact card with a thumbnail. */
export function PropertyRow({ p, title, children, to }: { p: Property; title?: string; children?: ReactNode; to?: string }) {
  const { tx } = useI18n();
  return (
    <Link className="card row no-underline" to={to ?? `/property/${p.id}`}>
      <img className="thumb" src={img(p.photos[0])} alt="" />
      <div>
        <Price value={p.price} per={p.deal === "rent"} />
        <div>{title ?? tx(p.title)}</div>
        {children}
      </div>
    </Link>
  );
}
