import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA, type ManifestOptions } from "vite-plugin-pwa";

// Le site est servi à la racine du domaine par défaut. Pour un sous-dossier
// (GitHub Pages) : BASE_PATH=/mon-cv/ bun run build
declare const process: { env: Record<string, string | undefined> };
const base = `/${process.env.BASE_PATH ?? ""}/`.replace(/\/+/g, "/");

const icon = (src: string, sizes: string, purpose: "any" | "maskable") => ({
  src,
  sizes,
  type: "image/png",
  purpose,
});

/** La fiche d'installation. Un seul « id » : c'est la même application dans les deux langues. */
function manifest(lang: "fr" | "en"): Partial<ManifestOptions> {
  const t = (fr: string, en: string) => (lang === "fr" ? fr : en);
  const query = lang === "fr" ? "" : "?lang=en";
  const shortcut = (name: string, hash: string) => ({
    name,
    url: `${base}${query}#${hash}`,
    icons: [{ src: "pwa-192.png", sizes: "192x192" }],
  });
  return {
    id: base,
    name: "Maxime Lestage — CV",
    short_name: "CV Lestage",
    description: t(
      "CV de Maxime Lestage — Ingénieur logiciel",
      "Maxime Lestage's CV — Software Engineer",
    ),
    lang,
    dir: "ltr",
    start_url: `${base}${query}`,
    scope: base,
    theme_color: "#1a1815",
    background_color: "#f7f4ec",
    display: "standalone",
    categories: ["business", "personalization"],
    icons: [
      icon("pwa-192.png", "192x192", "any"),
      icon("pwa-512.png", "512x512", "any"),
      icon("pwa-maskable-512.png", "512x512", "maskable"),
    ],
    screenshots: [
      {
        src: `screenshots/narrow-${lang}.webp`,
        sizes: "780x1688",
        type: "image/webp",
        form_factor: "narrow",
        label: t("Le CV sur téléphone", "The CV on a phone"),
      },
      {
        src: `screenshots/wide-${lang}.webp`,
        sizes: "1280x800",
        type: "image/webp",
        form_factor: "wide",
        label: t("Le CV sur ordinateur", "The CV on a computer"),
      },
    ],
    shortcuts: [
      shortcut(t("Expérience", "Experience"), "experience"),
      shortcut(t("Compétences", "Skills"), "competences"),
      shortcut("Contact", "contact"),
    ],
  };
}

/** La fiche anglaise, à côté de celle que produit vite-plugin-pwa. */
const englishManifest: Plugin = {
  name: "manifest-en",
  generateBundle() {
    this.emitFile({
      type: "asset",
      fileName: "manifest.en.webmanifest",
      source: JSON.stringify(manifest("en")),
    });
  },
};

export default defineConfig({
  base,
  plugins: [
    react(),
    englishManifest,
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.png", "apple-touch-icon.png"],
      manifest: manifest("fr"),
      workbox: {
        // Les sites de l'auteur partagent la même adresse, donc les mêmes caches :
        // les noms de celui-ci commencent tous par « mon-cv ».
        cacheId: "mon-cv",
        globPatterns: ["**/*.{js,css,html,png,jpg,svg,ico,woff2,webmanifest}"],
        // Pages : le réseau d'abord, la copie sans réseau (règles ci-dessous).
        navigateFallback: null,
        directoryIndex: null as unknown as string,
        runtimeCaching: [
          {
            urlPattern: ({ request, url }) => {
              const home = new URL("./", self.location.href).pathname;
              return request.mode === "navigate" && [home, `${home}index.html`].includes(url.pathname);
            },
            handler: "NetworkFirst",
            options: {
              cacheName: "mon-cv-pages",
              matchOptions: { ignoreSearch: true },
              precacheFallback: { fallbackURL: "index.html" },
            },
          },
          {
            urlPattern: ({ request }) => request.mode === "navigate",
            handler: "NetworkFirst",
            options: {
              cacheName: "mon-cv-pages",
              matchOptions: { ignoreSearch: true },
              precacheFallback: { fallbackURL: "offline.html" },
            },
          },
          {
            urlPattern: ({ url }) => url.origin === "https://fonts.googleapis.com",
            handler: "StaleWhileRevalidate",
            options: { cacheName: "mon-cv-fonts-styles" },
          },
          {
            urlPattern: ({ url }) => url.origin === "https://fonts.gstatic.com",
            handler: "CacheFirst",
            options: {
              cacheName: "mon-cv-fonts-files",
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  build: {
    chunkSizeWarningLimit: 1600,
    rollupOptions: {
      input: ["index.html", "mentions-legales.html", "offline.html"],
    },
  },
});
