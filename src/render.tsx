import { StrictMode, useEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { I18nProvider } from "./i18n";
import type { Localized } from "./types";
import "./styles.css";

/** La page est dessinée après son chargement : on va alors à la section de l'adresse (#contact). */
function ScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
  return null;
}

/** Affiche une page dans #root, avec son titre dans les deux langues. */
export function render(page: ReactNode, title: Localized) {
  const container = document.getElementById("root");
  if (!container) throw new Error("Root element #root not found");
  createRoot(container).render(
    <StrictMode>
      <I18nProvider title={title}>
        {page}
        <ScrollToHash />
      </I18nProvider>
    </StrictMode>,
  );
}
