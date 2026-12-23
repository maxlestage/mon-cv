// Vérifie le site construit (dist/) : pages, textes du pied de page dans les deux
// langues, fiches d'installation, service worker. Sans navigateur ni dépendance.
//   bun run build && bun run verifier
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const dist = resolve(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const read = (file) => readFileSync(resolve(dist, file), "utf8");
let failed = 0;
const ok = (condition, message) => {
  console.log(`${condition ? "ok" : "ÉCHEC"} : ${message}`);
  if (!condition) failed += 1;
};

const base = JSON.parse(read("manifest.webmanifest")).scope;
const inside = (path) => path.replace(base, "").split(/[?#]/)[0];

// Pages : chacune cite sa fiche d'installation et des fichiers qui existent.
for (const page of ["index.html", "mentions-legales.html", "offline.html"]) {
  const html = read(page);
  const files = [...html.matchAll(/(?:src|href)="([^":#]+)"/g)].map((m) => inside(m[1]));
  const absent = files.filter((f) => f && !existsSync(resolve(dist, f)));
  ok(html.includes('rel="manifest"') && html.includes("registerSW") && absent.length === 0, `${page} ${absent}`);
}

// Pied de page.
const code = readdirSync(resolve(dist, "assets"))
  .filter((f) => f.endsWith(".js"))
  .map((f) => read(`assets/${f}`))
  .join("\n");
for (const text of [
  "© 2026 Maxime Nathan Lestage. Tous droits réservés.",
  "© 2026 Maxime Nathan Lestage. All rights reserved.",
  "Ce site est un projet indépendant. Les noms et marques cités appartiennent à leurs propriétaires.",
  "This site is an independent project. The names and trademarks quoted belong to their owners.",
  "Conçu et développé par Maxime Nathan Lestage",
  "Designed and developed by Maxime Nathan Lestage",
]) {
  ok(code.includes(text), text);
}

// Fiches d'installation : même application (id), une par langue, images présentes et légères.
for (const [file, lang] of [["manifest.webmanifest", "fr"], ["manifest.en.webmanifest", "en"]]) {
  const m = JSON.parse(read(file));
  const images = [...m.icons, ...m.screenshots].map((i) => i.src);
  ok(m.id === base && m.lang === lang && m.start_url.startsWith(m.scope), `${file} : id, langue, adresse`);
  ok(images.every((f) => existsSync(resolve(dist, f)) && statSync(resolve(dist, f)).size < 300_000), `${file} : images`);
  ok(m.icons.some((i) => i.purpose === "maskable") && m.shortcuts.length === 3, `${file} : icône maskable, raccourcis`);
}

// Service worker : ses caches portent tous le nom du site.
const sw = read("sw.js");
const names = [...sw.matchAll(/cacheName:"([^"]+)"/g)].map((m) => m[1]);
ok(sw.includes('prefix:"mon-cv"') && names.length > 0 && names.every((n) => n.startsWith("mon-cv-")), `caches ${[...new Set(names)]}`);
ok(["offline.html", "mentions-legales.html", "profile.jpg"].every((f) => sw.includes(`url:"${f}"`)), "pages et photo gardées hors ligne");

process.exit(failed ? 1 : 0);
