# Java · POO — schémas animés

Site de référence statique pour réviser le cours de Java du S5 (MI-I & IL) : notions expliquées pas à pas, schémas animés, exercices, quiz, ateliers type TP et captures d'énoncés de TP avec indices progressifs.

Aucun build, aucun framework : tout fonctionne hors ligne en ouvrant `index.html`.

## Utilisation

Double-cliquer sur `index.html`, ou servir le dossier :

```bash
python3 -m http.server 8000
```

puis ouvrir <http://localhost:8000>.

## Contenu

| Chapitre | TP | Statut |
|---|---|---|
| Ch02 — Bases du langage | TP1 | Validé |
| Ch03 — Classes et Objets | TP2 | Validé |
| Ch04 — Héritage | TP3 | En attente de validation |
| Ch05 — Héritage et Polymorphisme | TP3 + TP4 | En attente de validation |
| Ch06 — Packages, Javadoc, Exceptions, Sérialisation | TP4 | À faire |
| Ch07 — Collections | — | Support non fourni |

Fonctionnalités : flows animés pile/tas, recherche `Ctrl+K`, thèmes clair/sombre, quiz, cartes de révision, progression sauvegardée en `localStorage` (export/import JSON), brouillon mémoire dessinable.

## Structure

```text
index.html          coquille + chargement des scripts
css/                design system et coloration
js/                 noyau, widgets, routeur, chapitres
img/                captures des TP et énoncés externes
Sources/            PDF du cours et des TP (usage personnel)
```

## Sources

Les PDF de `Sources/` proviennent du cours et des TP du professeur. Les énoncés externes utilisés dans les ateliers sont cités avec leur source dans les pages concernées.

## Hébergement

Le site est prévu pour GitHub Pages : **Settings → Pages → Deploy from a branch → `main` → `/ (root)`**. URL : <https://rayantoufella.github.io/Java_site/>.
