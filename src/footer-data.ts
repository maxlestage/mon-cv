import type { Localized } from "./types";

/** Textes et liens du pied de page, communs à toutes les pages. */
const REPO = "https://github.com/maxlestage/mon-cv";
export const LEGAL_PAGE = `${import.meta.env.BASE_URL}mentions-legales.html`;

export interface FooterLink {
  label: Localized;
  href: string;
}

const same = (text: string): Localized => ({ fr: text, en: text });

export const RESOURCES: FooterLink[] = [
  { label: { fr: "Code source", en: "Source code" }, href: REPO },
  { label: { fr: "Signaler un problème", en: "Report an issue" }, href: `${REPO}/issues` },
  { label: { fr: "Nouveautés", en: "What's new" }, href: `${REPO}/commits/master` },
];

export const PROJECTS: FooterLink[] = ["Rythme", "Facile", "FERRO", "RYVEX", "VYRON", "HOSTRIX", "RUNIX"].map(
  (name) => ({ label: same(name), href: `https://maxlestage.github.io/${name}/` }),
);

export const LEGAL: FooterLink[] = [
  { label: { fr: "Mentions légales", en: "Legal notice" }, href: LEGAL_PAGE },
  { label: { fr: "Confidentialité", en: "Privacy" }, href: `${LEGAL_PAGE}#confidentialite` },
  { label: { fr: "Licence", en: "Licence" }, href: `${LEGAL_PAGE}#licence` },
];

export const INSTALL_STEPS: { device: Localized; how: Localized }[] = [
  {
    device: { fr: "iPhone et iPad", en: "iPhone and iPad" },
    how: {
      fr: "Dans Safari, touchez Partager, puis « Sur l'écran d'accueil ».",
      en: "In Safari, tap Share, then “Add to Home Screen”.",
    },
  },
  {
    device: same("Android"),
    how: {
      fr: "Dans Chrome, ouvrez le menu ⋮, puis « Installer l'application ».",
      en: "In Chrome, open the ⋮ menu, then “Install app”.",
    },
  },
  {
    device: { fr: "Ordinateur", en: "Computer" },
    how: {
      fr: "Dans Chrome ou Edge, cliquez sur l'icône d'installation, dans la barre d'adresse.",
      en: "In Chrome or Edge, click the install icon in the address bar.",
    },
  },
];

export const footerStrings = {
  pitch: {
    fr: "Le CV en ligne et le site personnel d'un ingénieur logiciel, à Bordeaux.",
    en: "The online CV and personal site of a software engineer in Bordeaux.",
  },
  cv: { fr: "Le CV", en: "The CV" },
  resources: { fr: "Ressources", en: "Resources" },
  projects: { fr: "Du même auteur", en: "By the same author" },
  legal: { fr: "Informations légales", en: "Legal" },
  languages: { fr: "Langues", en: "Languages" },
  installPitch: {
    fr: "Gardez ce CV sur votre écran d'accueil : il s'ouvre comme une application, même hors ligne.",
    en: "Keep this CV on your home screen: it opens like an app, even offline.",
  },
  installButton: { fr: "Installer sur cet appareil", en: "Install on this device" },
  install: { fr: "Installer l'application", en: "Install the app" },
  copyright: {
    fr: "© 2026 Maxime Nathan Lestage. Tous droits réservés.",
    en: "© 2026 Maxime Nathan Lestage. All rights reserved.",
  },
  trademarks: {
    fr: "Ce site est un projet indépendant. Les noms et marques cités appartiennent à leurs propriétaires.",
    en: "This site is an independent project. The names and trademarks quoted belong to their owners.",
  },
  signature: {
    fr: "Conçu et développé par Maxime Nathan Lestage",
    en: "Designed and developed by Maxime Nathan Lestage",
  },
  top: { fr: "Retour en haut de la page", en: "Back to top" },
} satisfies Record<string, Localized>;
