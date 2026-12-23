import { useId, type MouseEvent } from "react";
import { cvData } from "../cv-data";
import {
  footerStrings as t,
  INSTALL_STEPS,
  LEGAL,
  PROJECTS,
  RESOURCES,
  type FooterLink,
} from "../footer-data";
import { useI18n } from "../i18n";
import { useInstall } from "../install";
import { NAV_ITEMS } from "../nav-items";
import type { Locale, Localized } from "../types";

const LANGUAGES: { code: Locale; name: string }[] = [
  { code: "fr", name: "Français" },
  { code: "en", name: "English" },
];

// Les liens de contact que la page montre déjà (courriel, téléphone, profils).
const CONTACTS = cvData.contacts.filter((c) =>
  /^(mailto:|tel:|https:\/\/(github|www\.linkedin)\.com\/)/.test(c.href ?? ""),
);

function Column({ title, links }: { title: Localized; links: FooterLink[] }) {
  const { locale } = useI18n();
  const id = useId();
  return (
    <nav aria-labelledby={id}>
      <h2 id={id}>{title[locale]}</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>{l.label[locale]}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Pied de page. `home` : chemin de l'accueil, vide quand on y est déjà. */
export function Footer({ home = "" }: { home?: string }) {
  const { locale, setLocale } = useI18n();
  const install = useInstall();
  const sections = NAV_ITEMS.map((i) => ({
    label: i.label,
    href: `${home}#${i.id}`,
  }));
  const choose = (code: Locale) => (e: MouseEvent) => {
    e.preventDefault();
    setLocale(code);
  };

  return (
    <footer className="footer no-print">
      <div className="footer-brand">
        <p className="footer-name">{cvData.name}</p>
        <p>{t.pitch[locale]}</p>
        <ul className="footer-contacts">
          {CONTACTS.map((c) => (
            <li key={c.href}>
              <a href={c.href}>{c.label[locale]}</a>
            </li>
          ))}
        </ul>
      </div>

      <div className="footer-cols">
        <Column title={t.cv} links={sections} />
        <Column title={t.projects} links={PROJECTS} />
        <Column title={t.resources} links={RESOURCES} />
        <div>
          <Column title={t.legal} links={LEGAL} />
          <nav className="footer-langs" aria-label={t.languages[locale]}>
            {LANGUAGES.map((l) => (
              <a
                key={l.code}
                href={`?lang=${l.code}`}
                hrefLang={l.code}
                lang={l.code}
                aria-current={l.code === locale ? "true" : undefined}
                onClick={choose(l.code)}
              >
                {l.name}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="footer-install">
        <p>{t.installPitch[locale]}</p>
        {install && (
          <button type="button" className="cta cta-dark" onClick={install}>
            {t.installButton[locale]}
          </button>
        )}
        <details>
          <summary>{t.install[locale]}</summary>
          <dl>
            {INSTALL_STEPS.map((s) => (
              <div key={s.device.en}>
                <dt>{s.device[locale]}</dt>
                <dd>{s.how[locale]}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>

      <div className="footer-end">
        <p>{t.copyright[locale]}</p>
        <a className="footer-top" href="#top" aria-label={t.top[locale]}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              d="M12 19V5M5 12l7-7 7 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <p className="footer-notice">{t.trademarks[locale]}</p>
        <p className="footer-sign">{t.signature[locale]}</p>
      </div>
    </footer>
  );
}
