import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Icon } from "../components/icons";
import { Price, Verification } from "../components/property";
import { SaveSheet } from "../components/SaveSheet";
import { Back } from "../components/Screen";
import type { Property } from "../data/seed";
import { details, img } from "../format";
import { useI18n } from "../i18n";
import { homeFeed } from "../feed";
import { isSaved } from "../saved";
import { store } from "../state";

const SECONDS = 3.5;

const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One home: its photos drift and change while it is the one on screen. */
function Reel({ p, why, on, near, saved, onSave }: { p: Property; why?: string; on: boolean; near: boolean; saved: boolean; onSave: () => void }) {
  const { t, tx, lang } = useI18n();
  const [shot, setShot] = useState(0);
  const [paused, setPaused] = useState(false);
  const still = prefersStill();
  const count = p.photos.length;
  const running = on && !still && !paused;

  useEffect(() => {
    if (!on) {
      setShot(0);
      setPaused(false);
    }
  }, [on]);

  useEffect(() => {
    if (!running || count < 2) return;
    const timer = setTimeout(() => setShot((n) => (n + 1) % count), SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [running, shot, count]);

  const action = still ? t("Next photo", "الصورة التالية") : paused ? t("Play", "تشغيل") : t("Pause", "إيقاف مؤقت");
  return (
    <article className={running ? "reel running" : "reel"} data-testid="reel" data-id={p.id}>
      {near && <img key={shot} className={still ? "on" : shot % 2 ? "on drift-out" : "on drift-in"} src={img(p.photos[shot])} alt={tx(p.title)} />}
      <button className="reel-tap" aria-label={action} onClick={() => (still ? setShot((shot + 1) % count) : setPaused(!paused))}>
        {paused && <Icon name="play" size={44} />}
      </button>
      <div className="reel-bars" aria-hidden="true">
        {p.photos.map((photo, i) => (
          <i key={photo} className={i < shot ? "done" : i === shot ? "now" : ""} />
        ))}
      </div>
      <div className="reel-info">
        <span className="reel-tag">
          <Verification p={p} />
        </span>
        <Price value={p.price} per={p.deal === "rent"} />
        <h2>{tx(p.title)}</h2>
        <div>{details(p, lang)}</div>
        {why && (
          <div className="reel-why">
            <Icon name="spark" size={16} />
            <span>{why}</span>
          </div>
        )}
        <div className="row">
          <Link className="btn flex-1" to={`/property/${p.id}`}>
            {t("View home", "عرض العقار")}
          </Link>
          <button className="round save" aria-pressed={saved} aria-label={`${t("Save", "حفظ")} ${tx(p.title)}`} onClick={onSave}>
            <Icon name="heart" size={20} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function Reels() {
  const { t, tx } = useI18n();
  const state = store.use();
  const feed = homeFeed(state);
  const [params, setParams] = useSearchParams();
  const [at, setAt] = useState(() => Math.max(0, feed.findIndex((f) => f.property.id === params.get("at"))));
  const [saving, setSaving] = useState<string | null>(null);
  const start = useRef(at);

  // Open on the home the viewer left.
  const list = useCallback((node: HTMLDivElement | null) => {
    if (node) node.scrollTop = start.current * node.clientHeight;
  }, []);

  function scrolled(node: HTMLDivElement) {
    const next = Math.round(node.scrollTop / node.clientHeight);
    if (next === at || !feed[next]) return;
    setAt(next);
    setParams({ at: feed[next].property.id }, { replace: true });
  }

  return (
    <main className="phone reels">
      <header className="reels-top">
        <Back fallback="/" />
        <h1>{t("Reels", "ريلز")}</h1>
      </header>
      <div className="reels-list" ref={list} tabIndex={0} aria-label={t("Homes, one at a time", "البيوت واحداً تلو الآخر")} role="region" onScroll={(e) => scrolled(e.currentTarget)}>
        {feed.map(({ property: p, why }, i) => (
          <Reel key={p.id} p={p} why={why?.en ? tx(why) : undefined} on={i === at} near={Math.abs(i - at) <= 1} saved={isSaved(state, p.id)} onSave={() => setSaving(p.id)} />
        ))}
      </div>
      {saving && <SaveSheet id={saving} onClose={() => setSaving(null)} />}
    </main>
  );
}
