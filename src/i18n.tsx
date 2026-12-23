import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { Locale, Localized } from "./types";

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggle: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = "cv-locale";

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "fr";
  // Lien direct vers une langue : ?lang=en
  const asked = new URLSearchParams(window.location.search).get("lang");
  if (asked === "fr" || asked === "en") return asked;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "fr" || stored === "en") return stored;
  return navigator.language.startsWith("en") ? "en" : "fr";
}

interface I18nProviderProps {
  children: ReactNode;
  /** Titre de la page dans les deux langues. */
  title: Localized;
}

export function I18nProvider({ children, title }: I18nProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    // L'adresse ne doit pas dire une autre langue que la page.
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next);
      window.history.replaceState(null, "", url);
    }
  }, []);

  // La page entière suit la langue : attribut lang, titre, fiche d'installation.
  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = title[locale];
    document
      .querySelector<HTMLLinkElement>('link[rel="manifest"]')
      ?.setAttribute(
        "href",
        `${import.meta.env.BASE_URL}manifest${locale === "en" ? ".en" : ""}.webmanifest`,
      );
  }, [locale, title]);

  const toggle = useCallback(() => {
    setLocale(locale === "fr" ? "en" : "fr");
  }, [locale, setLocale]);

  return (
    <I18nContext.Provider value={{ locale, setLocale, toggle }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within an I18nProvider");
  return ctx;
}
