import type { ReactNode } from "react";
import { PageShell } from "./components/PageShell";
import { useI18n } from "./i18n";
import { render } from "./render";
import type { Locale } from "./types";

const ISSUES = "https://github.com/maxlestage/mon-cv/issues";
const GITHUB_PRIVACY: Record<Locale, string> = {
  fr: "https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement",
  en: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
};

interface Section {
  id: string;
  title: string;
  body: ReactNode;
}

const fr: Section[] = [
  {
    id: "editeur",
    title: "Éditeur",
    body: (
      <p>
        Maxime Nathan Lestage conçoit, développe et publie ce site. C'est son
        site personnel.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Une erreur sur le site ? Écrivez sur la{" "}
        <a href={ISSUES}>page des signalements</a>, sur GitHub. Ces messages
        sont publics. Pour un message privé, l'adresse électronique est dans le
        CV.
      </p>
    ),
  },
  {
    id: "hebergement",
    title: "Hébergement",
    body: (
      <p>
        À l'adresse maxlestage.github.io, ce site est hébergé par GitHub Pages :
        GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107,
        États-Unis.
      </p>
    ),
  },
  {
    id: "licence",
    title: "Licence",
    body: (
      <p>
        Tous droits réservés. Le code, les textes et la photo de ce site ne
        peuvent être ni copiés ni réutilisés sans l'autorisation écrite de
        l'auteur.
      </p>
    ),
  },
  {
    id: "confidentialite",
    title: "Confidentialité",
    body: (
      <ul>
        <li>
          <strong>Ni cookie, ni traceur, ni compte, ni formulaire.</strong> Le
          site ne mesure pas vos visites.
        </li>
        <li>
          <strong>Sur votre appareil</strong>, le navigateur garde la langue
          choisie et une copie du site, pour le lire hors ligne. Vous pouvez
          les effacer dans les réglages du navigateur.
        </li>
        <li>
          <strong>Google Fonts</strong> fournit la police du site : Google voit
          votre adresse IP quand votre navigateur la demande.
        </li>
        <li>
          <strong>L'hébergeur</strong> voit aussi votre adresse IP, comme pour
          tout site. GitHub l'explique dans sa{" "}
          <a href={GITHUB_PRIVACY.fr}>déclaration de confidentialité</a>.
        </li>
        <li>
          <strong>Les liens</strong> de courriel, de téléphone et vers d'autres
          sites ne s'ouvrent que si vous les touchez.
        </li>
      </ul>
    ),
  },
];

const en: Section[] = [
  {
    id: "editeur",
    title: "Publisher",
    body: (
      <p>
        Maxime Nathan Lestage designs, develops and publishes this site. It is
        his personal site.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    body: (
      <p>
        Found a mistake on the site? Write on the{" "}
        <a href={ISSUES}>issues page</a>, on GitHub. These messages are public.
        For a private message, the e-mail address is in the CV.
      </p>
    ),
  },
  {
    id: "hebergement",
    title: "Hosting",
    body: (
      <p>
        At the address maxlestage.github.io, this site is hosted by GitHub
        Pages: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA
        94107, USA.
      </p>
    ),
  },
  {
    id: "licence",
    title: "Licence",
    body: (
      <p>
        All rights reserved. The code, texts and photo of this site may not be
        copied or reused without the author's written permission.
      </p>
    ),
  },
  {
    id: "confidentialite",
    title: "Privacy",
    body: (
      <ul>
        <li>
          <strong>No cookies, no trackers, no account, no form.</strong> The
          site does not measure your visits.
        </li>
        <li>
          <strong>On your device</strong>, the browser keeps the language you
          chose and a copy of the site, to read it offline. You can erase them
          in the browser settings.
        </li>
        <li>
          <strong>Google Fonts</strong> provides the font of the site: Google
          sees your IP address when your browser asks for it.
        </li>
        <li>
          <strong>The host</strong> also sees your IP address, as for any site.
          GitHub explains this in its{" "}
          <a href={GITHUB_PRIVACY.en}>privacy statement</a>.
        </li>
        <li>
          <strong>Links</strong> to e-mail, phone and other sites only open if
          you tap them.
        </li>
      </ul>
    ),
  },
];

const SECTIONS: Record<Locale, Section[]> = { fr, en };
const TITLE = {
  fr: "Mentions légales et confidentialité",
  en: "Legal notice and privacy",
};

function Legal() {
  const { locale } = useI18n();
  return (
    <PageShell>
      <h1>{TITLE[locale]}</h1>
      {SECTIONS[locale].map((s) => (
        <section className="section" id={s.id} key={s.id}>
          <h2>{s.title}</h2>
          {s.body}
        </section>
      ))}
    </PageShell>
  );
}

render(<Legal />, {
  fr: `${TITLE.fr} — CV de Maxime Lestage`,
  en: `${TITLE.en} — Maxime Lestage's CV`,
});
