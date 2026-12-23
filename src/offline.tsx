import { PageShell } from "./components/PageShell";
import { useI18n } from "./i18n";
import { render } from "./render";

const text = {
  title: { fr: "Hors ligne", en: "Offline" },
  body: {
    fr: "Cette page n'est pas encore sur votre appareil. Reconnectez-vous pour l'ouvrir. Le CV, lui, reste lisible sans réseau.",
    en: "This page is not on your device yet. Reconnect to open it. The CV itself stays readable without a network.",
  },
  home: { fr: "Ouvrir le CV", en: "Open the CV" },
};

function Offline() {
  const { locale } = useI18n();
  return (
    <PageShell>
      <h1>{text.title[locale]}</h1>
      <p className="page-lead">{text.body[locale]}</p>
      <p>
        <a className="cta cta-dark" href={import.meta.env.BASE_URL}>
          {text.home[locale]}
        </a>
      </p>
    </PageShell>
  );
}

render(<Offline />, { fr: "Hors ligne — CV de Maxime Lestage", en: "Offline — Maxime Lestage's CV" });
