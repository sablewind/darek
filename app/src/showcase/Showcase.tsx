import { useEffect, useState } from "react";
import { Plot } from "../components/icons";
import { CONTACT_EMAIL, CONTACT_PHONE, DEMO_URL } from "../config";
import { img } from "../format";
import { useI18n } from "../i18n";
import { AUDIENCES, COMPARISON, CROPS, EARNINGS, FEATURES, MORE, PAINS, PARTNERS, PATH, TRY, type Pair } from "./content";
import { Parcels } from "./parcels";
import { SidePanel } from "./SidePanel";
import { useApkUrl } from "./useApkUrl";

/** The running app in a phone or a cropped panel. */
function AppFrame({ route, title, preview, eager, verified }: { route: string; title: string; preview?: boolean; eager?: boolean; verified?: boolean }) {
  const { lang } = useI18n();
  const theme = new URLSearchParams(location.search).get("theme");
  const src = `${DEMO_URL}?lang=${lang}${theme ? `&theme=${encodeURIComponent(theme)}` : ""}${verified ? "&preview=1" : ""}#/${route}`;
  // A new language gets a new frame, so switching adds nothing to the page's history.
  return <iframe key={lang} title={title} src={src} loading={eager ? "eager" : "lazy"} tabIndex={preview ? -1 : undefined} />;
}

const Device = (props: Parameters<typeof AppFrame>[0]) => (
  <div className="device">
    <AppFrame {...props} />
  </div>
);

export function Showcase() {
  const { t, lang, setLang } = useI18n();
  const [audience, setAudience] = useState(AUDIENCES[0].id);
  const apkUrl = useApkUrl();
  const p = (pair: Pair) => t(...pair);
  const demoLabel = t("Demo with sample data. Identity checks and payments are simulated.", "عرض تجريبي ببيانات نموذجية. التحقق من الهوية والدفع محاكاة.");

  useEffect(() => {
    document.title = t("Darek: homes straight from verified owners", "دارَك: بيوت من ملاك موثّقين مباشرة");
  }, [lang]);

  return (
    <>
      <header>
        <div className="wrap">
          <a className="brand" href="#top">
            <Plot no="✓" size={34} />
            {t("Darek", "دارَك")}
          </a>
          <nav className="links">
            <a href="#audiences">{t("Who it's for", "لمن")}</a>
            <a href="#features">{t("Features", "المزايا")}</a>
            <a href="#demo">{t("Live demo", "جرّب")}</a>
            <a href="#business">{t("Business", "نموذج العمل")}</a>
            <a href="#contact">{t("Partner with us", "شاركنا")}</a>
          </nav>
          <button className="lang" lang={lang === "en" ? "ar" : "en"} onClick={() => setLang(lang === "en" ? "ar" : "en")}>
            {t("العربية", "English")}
          </button>
        </div>
      </header>

      <SidePanel />

      <main>
        <section className="night hero" id="top">
          <Parcels />
          <div className="wrap cols wide">
            <div>
              <h1>{t("Your next home, straight from a verified owner", "بيتك القادم، مباشرة من مالك موثّق")}</h1>
              <p className="soft" style={{ marginTop: 20, fontSize: 20 }}>
                {t("Darek is a Jordanian real-estate app that stands between both sides, from the first search to the handover of keys.", "دارَك تطبيق عقاري أردني يقف بين الطرفين بثقة، من أول بحث حتى استلام المفاتيح.")}
              </p>
              <div className="actions">
                <a className="btn" href="#demo">
                  {t("Try the demo", "جرّب العرض")}
                </a>
                <a className="btn quiet" href="#contact">
                  {t("Invest or partner", "استثمر أو شاركنا")}
                </a>
              </div>
            </div>
            <div className="phonewrap">
              <Plot no="214" size={96} />
              <Device route="" title={t("Darek home screen", "الشاشة الرئيسية لدارَك")} preview eager verified />
            </div>
          </div>
        </section>

        <section id="problem">
          <div className="wrap cols" style={{ alignItems: "start", paddingTop: 40 }}>
            <div>
              <h2>{t("Looking for a home in Amman shouldn't be a gamble", "البحث عن بيت في عمّان لا يجب أن يكون مغامرة")}</h2>
              <ul className="pains">
                {PAINS.map(([title, body]) => (
                  <li key={title[0]}>
                    <h3>{p(title)}</h3>
                    <p>{p(body)}</p>
                  </li>
                ))}
              </ul>
            </div>
            <img className="shot" src={img("stone")} alt={t("A limestone house in Amman", "بيت من الحجر في عمّان")} />
          </div>
        </section>

        <section id="product" style={{ background: "var(--surface)" }}>
          <div className="wrap">
            <h2>{t("One app, one protected path from search to keys", "تطبيق واحد ومسار محمي من البحث حتى المفاتيح")}</h2>
            <p>{t("Darek verifies the people and the property, then keeps every step in one place.", "دارَك يوثّق الأشخاص والعقار، ثم يجمع كل خطوة في مكان واحد.")}</p>
            <div className="path">
              {PATH.map(([title, body]) => (
                <div key={title[0]}>
                  <h3>{p(title)}</h3>
                  <p>{p(body)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="audiences">
          <div className="wrap">
            <h2>{t("Built for people who live here, and people arriving", "لأهل البلد وللقادمين إليه")}</h2>
            <div className="tabs" role="tablist">
              {AUDIENCES.map((a) => (
                <button key={a.id} id={`tab-${a.id}`} role="tab" aria-selected={audience === a.id} aria-controls={a.id} onClick={() => setAudience(a.id)}>
                  {p(a.tab)}
                </button>
              ))}
            </div>
            {AUDIENCES.map((a) => (
              <div key={a.id} id={a.id} role="tabpanel" aria-labelledby={`tab-${a.id}`} className="cols" hidden={audience !== a.id}>
                <div>
                  <ul className="benefits">
                    {a.benefits.map((b) => (
                      <li key={b[0]}>
                        <Plot no="✓" size={40} />
                        <span>{p(b)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="chipsline">
                    {a.chips.map((c) => (
                      <span key={c[0]}>{p(c)}</span>
                    ))}
                  </div>
                </div>
                <img className="shot" src={img(a.photo)} alt={p(a.alt)} />
              </div>
            ))}
          </div>
        </section>

        <section id="features" style={{ background: "var(--surface)" }}>
          <div className="wrap">
            <h2>{t("What you can do in Darek", "ماذا تفعل في دارَك")}</h2>
            <div style={{ height: 32 }} />
            {FEATURES.map((f, i) => (
              <div key={f.route} className={i === 1 ? "cols feature alt" : "cols feature"}>
                <div>
                  <h3>{p(f.title)}</h3>
                  <p>{p(f.body)}</p>
                </div>
                <Device route={f.route} title={p(f.title)} />
              </div>
            ))}
            <div className="crops">
              {CROPS.map((c) => (
                <figure key={c.route}>
                  <div className="crop">
                    <AppFrame route={c.route} title={p(c.title)} preview />
                  </div>
                  <figcaption>
                    <h3>{p(c.title)}</h3>
                    <p>{p(c.body)}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <dl className="more">
              {MORE.map(([title, body]) => (
                <div key={title[0]}>
                  <dt>{p(title)}</dt>
                  <dd>{p(body)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="demo" className="night">
          <div className="wrap cols">
            <div>
              <h2>{t("Try it now, in your browser", "جرّبه الآن في متصفحك")}</h2>
              <p className="soft">{t("No account and nothing to install. Three things worth trying:", "بلا حساب ولا تثبيت. ثلاثة أشياء تستحق التجربة:")}</p>
              <ol className="try">
                {TRY.map((step) => (
                  <li key={step[0]}>{p(step)}</li>
                ))}
              </ol>
              <span className="demo-note">{demoLabel}</span>
            </div>
            <div>
              <Device route="" title={t("Darek live demo", "العرض الحي لدارَك")} />
              <a className="full-demo" href={`${DEMO_URL}?lang=${lang}`}>
                {t("Open the demo full screen", "افتح العرض بملء الشاشة")}
              </a>
            </div>
          </div>
        </section>

        <section id="business">
          <div className="wrap">
            <h2>{t("How Darek earns", "كيف يكسب دارَك")}</h2>
            <ol className="money">
              {EARNINGS.map(([stage, title, body]) => (
                <li key={title[0]}>
                  <span className="stage">{p(stage)}</span>
                  <Plot no="✓" size={36} />
                  <h3>{p(title)}</h3>
                  <p>{p(body)}</p>
                </li>
              ))}
            </ol>
            <h2>{t("What Darek adds", "ما الذي يضيفه دارَك")}</h2>
            <table>
              <thead>
                <tr>
                  <td />
                  <th scope="col">{t("Darek's design", "تصميم دارَك")}</th>
                  <th scope="col">{t("Sites we reviewed", "المواقع التي راجعناها")}</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map(([point, darek, others]) => (
                  <tr key={point[0]}>
                    <th scope="row">{p(point)}</th>
                    <td>{p(darek)}</td>
                    <td>{p(others)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="muted" style={{ marginTop: 12 }}>
              {t(
                "Our review of three Jordanian property and classifieds sites, August 2026. Darek's column describes the design shown in this demo, not a live service.",
                "مراجعتنا لثلاثة مواقع عقارية وإعلانية أردنية، آب 2026. عمود دارَك يصف التصميم المعروض في هذه النسخة التجريبية، وليس خدمة قائمة.",
              )}
            </p>
          </div>
        </section>

        <section id="download" style={{ background: "var(--surface)" }}>
          <div className="wrap">
            <h2>{t("Put it on your Android phone", "ثبّته على هاتفك الأندرويد")}</h2>
            <p>{t("Download the app file and open it. Android asks you to allow installing from this source.", "نزّل ملف التطبيق وافتحه. سيطلب أندرويد السماح بالتثبيت من هذا المصدر.")}</p>
            <div className="actions">
              <a className="btn" href={apkUrl}>
                {t("Download the APK", "نزّل التطبيق")}
              </a>
            </div>
            <p className="muted" style={{ marginTop: 12 }}>
              {demoLabel}
            </p>
          </div>
        </section>

        <section id="contact" className="night" style={{ position: "relative", overflow: "hidden" }}>
          <Parcels />
          <div className="wrap" style={{ position: "relative" }}>
            <Plot no="✓" size={72} />
            <h2>{t("We're looking for investors and partners", "نبحث عن مستثمرين وشركاء")}</h2>
            <p className="soft">
              {t("Appraisers, inspectors, photographers, legal firms, movers and anyone who wants property deals in Jordan to be trustworthy.", "مقيّمون وفاحصون ومصورون ومكاتب محاماة وشركات نقل، وكل من يريد صفقات عقارية موثوقة في الأردن.")}
            </p>
            <div className="partners">
              {PARTNERS.map(([title, body]) => (
                <div key={title[0]}>
                  <h3>{p(title)}</h3>
                  <p className="soft">{p(body)}</p>
                </div>
              ))}
            </div>
            <div className="actions">
              <a className="btn" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              {/* Digits stay left to right in Arabic. */}
              <a className="btn quiet" href={`tel:${CONTACT_PHONE}`} dir="ltr">
                {CONTACT_PHONE.replace(/^(\+962)(\d)(\d{4})(\d{4})$/, "$1 $2 $3 $4")}
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="night">
        <div className="wrap">Sablewind, 2026</div>
      </footer>
    </>
  );
}
