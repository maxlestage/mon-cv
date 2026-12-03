# mon-cv · version Facile

Le même CV (FR / EN), réécrit en **Rythme** avec le framework web **Facile** :
les pages sont rendues par le serveur, avec le même balisage et la même feuille
de style que la version React, donc un rendu identique.

En ligne : https://cv-lestage-facile-655f1c8087f8.herokuapp.com/ (anglais : `/en`)

## Fichiers

| Fichier | Rôle |
| --- | --- |
| `donnees.ry` | **tout le contenu du CV** (chaque texte en `{fr: "..." en: "..."}`) : le seul fichier à modifier |
| `vues.ry` | la page, en Rythme |
| `app.ry` | les routes (`/` en français, `/en` en anglais), la PWA, la sécurité |
| `public/css/cv.css` | la feuille de style (celle de la version React) |
| `public/js/cv.js` | menu, lignes dépliables, section active, impression, choix de la langue |
| `tests/app_test.ry` | les tests |
| `deploy-heroku.sh` | le déploiement sur Heroku |

## Démarrer

```sh
curl -fsSL https://pub-557c67d3ac8344c8a14acaf22f106562.r2.dev/install.sh | sh   # Rythme
rythme install facile
facile dev facile      # http://localhost:3000, rechargé à chaque modification
facile check facile    # vérifie tout sans rien lancer
facile test facile     # les tests
```

## Déployer sur Heroku

```sh
HEROKU_API_KEY=... facile/deploy-heroku.sh            # app cv-lestage-facile
HEROKU_API_KEY=... facile/deploy-heroku.sh autre-app  # ou une autre app
```

Le script vérifie et teste l'application, crée l'app Heroku si besoin (région
`eu`, stack `heroku-24`), met le programme `facile` et l'application dans un
slug, l'envoie par la Platform API et le publie : rien n'est compilé sur
Heroku. Le dyno lance `bin/facile serve .`, qui lit `PORT`.
