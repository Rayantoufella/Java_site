# Java · POO — schémas animés

Site de référence statique pour réviser le cours de Java du S5 (MI-I & IL) : notions expliquées pas à pas, schémas animés, exercices, quiz, ateliers type TP et captures d'énoncés de TP avec indices progressifs.

Aucun build, aucun framework : tout fonctionne hors ligne en ouvrant `index.html`.

## Utilisation

Double-cliquer sur `index.html`, ou servir le dossier :

```bash
python3 -m http.server 8000
```

puis ouvrir <http://localhost:8000>.

## Modules

La page d'accueil (`index.html`) liste les modules. Pour en ajouter un : créer son dossier
(ex. `temps-reel/index.html`) puis passer `pret: true` et remplir `url` dans le tableau
`MODULES` de `index.html`.

## Contenu — module Java

| Chapitre | TP | Statut |
|---|---|---|
| Ch02 — Bases du langage | TP1 | Validé |
| Ch03 — Classes et Objets | TP2 | Validé |
| Ch04 — Héritage | TP3 | En attente de validation |
| Ch05 — Héritage et Polymorphisme | TP3 + TP4 | En attente de validation |
| Ch06 — Packages, Javadoc, Exceptions, Sérialisation | TP4 | À faire |
| Ch07 — Collections | — | Support non fourni |

## Contenu — module Web dynamique · Laravel

Références : Laravel 13 (PHP 8.3 ou plus) pour l'API, React 19 pour l'interface. Neuf chapitres (54 notions) : introduction, routage, API et React, contrôleurs et middlewares, validation (Laravel seul, sans React), Eloquent, relations, projet complet, entraînement.

Chaque notion : définition, pourquoi, schéma animé, code, « À vous d'écrire », erreurs, examen. Le bouton **Vérifier** (`web-dynamique/js/verif.js`) cherche les éléments attendus dans le code, sans l'exécuter. Pour ajouter un chapitre : créer `js/chapters/chXX.js` (formats décrits dans `js/core.js`, `js/widgets.js` et `js/verif.js`), l'annoncer dans `js/plan.js`, puis le charger dans `web-dynamique/index.html`.

## Fonctionnalités

Flows animés pile/tas, recherche `Ctrl+K`, thèmes clair/sombre, quiz, cartes de révision, progression sauvegardée en `localStorage` (export/import JSON), brouillon mémoire dessinable.

## Structure

```text
index.html          page d'accueil : choix du module à réviser
java/index.html     module Java (coquille + chargement des scripts)
java/css/           design system et coloration
java/js/            noyau, widgets, routeur, chapitres
java/img/           captures des TP et énoncés externes
temps-reel/         module Programmation temps réel (5 chapitres : temps réel, processus/threads, synchronisation, interblocage, ordonnancement)
web-dynamique/      module Web dynamique · Laravel (moteur adapté du module Java, progression « wd-… »)
Sources/            PDF du cours et des TP (usage personnel)
```

## Sources

Les PDF de `Sources/` proviennent du cours et des TP du professeur. Ceux du module temps réel sont dans `Sources/Cours/TempsReel/` (chapitres 1 à 5), ceux du module Web dynamique dans `Sources/Cours/WebDyn/`. Les énoncés externes utilisés dans les ateliers sont cités avec leur source dans les pages concernées.

## Hébergement

Le site est prévu pour GitHub Pages : **Settings → Pages → Deploy from a branch → `main` → `/ (root)`**. URL : <https://rayantoufella.github.io/Java_site/>.
