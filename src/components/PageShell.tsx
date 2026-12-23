import type { ReactNode } from "react";
import { cvData, uiStrings } from "../cv-data";
import { useI18n } from "../i18n";
import { NAV_ITEMS } from "../nav-items";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

const HOME = import.meta.env.BASE_URL;

/** Cadre des pages autres que l'accueil : même barre, même pied de page. */
export function PageShell({ children }: { children: ReactNode }) {
  const { locale } = useI18n();
  return (
    <>
      <a href="#content" className="skip-link">
        {uiStrings.skipToContent[locale]}
      </a>
      <Nav
        items={NAV_ITEMS}
        active=""
        home={HOME}
        locale={locale}
        brand={cvData.name}
        navLabel={uiStrings.nav[locale]}
        menuLabel={uiStrings.menu[locale]}
        closeLabel={uiStrings.menuClose[locale]}
      />
      <main className="cv page" id="content" tabIndex={-1}>
        {children}
      </main>
      <Footer home={HOME} />
    </>
  );
}
