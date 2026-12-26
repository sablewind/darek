import type { ReactNode } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useI18n } from "../i18n";
import { Icon, type IconName } from "./icons";

const TABS: [string, IconName, string, string][] = [
  ["/", "home", "Home", "الرئيسية"],
  ["/search", "search", "Search", "بحث"],
  ["/saved", "heart", "Saved", "المحفوظات"],
  ["/deals", "deal", "Deals", "الصفقات"],
  ["/account", "user", "Account", "حسابي"],
];

function TabBar() {
  const { t } = useI18n();
  return (
    <nav>
      {TABS.map(([to, icon, en, ar]) => (
        <NavLink key={to} to={to} end>
          <Icon name={icon} />
          <span>{t(en, ar)}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export function Back({ fallback }: { fallback: string }) {
  const { t } = useI18n();
  const navigate = useNavigate();
  return (
    <Link
      className="round"
      to={fallback}
      aria-label={t("Back", "رجوع")}
      onClick={(e) => {
        // history.state.idx is 0 on the first screen opened, so there is nothing to go back to.
        if (history.state?.idx > 0) {
          e.preventDefault();
          navigate(-1);
        }
      }}
    >
      <span className="flip">
        <Icon name="back" />
      </span>
    </Link>
  );
}

type Props = {
  title: string;
  /** Where the back button leads when there is no history. */
  back?: string;
  actions?: ReactNode;
  cta?: ReactNode;
  tabs?: boolean;
  overlay?: ReactNode;
  children: ReactNode;
};

export function Screen({ title, back, actions, cta, tabs, overlay, children }: Props) {
  return (
    <main className="phone">
      <header className="top">
        {back && <Back fallback={back} />}
        <h1>{title}</h1>
        {actions}
      </header>
      <div className="scroll">{children}</div>
      {cta && <div className="cta">{cta}</div>}
      {tabs && <TabBar />}
      {overlay}
    </main>
  );
}
