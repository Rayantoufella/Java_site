# CLAUDE.md — Contexte permanent du projet

> Ce fichier est lu automatiquement par Claude Code à chaque session.
> Il définit QUI je suis, CE QU'on construit, et SURTOUT le niveau de profondeur attendu.
> Ne jamais dévier de ces règles sans me le demander explicitement.

---

## 1. Qui je suis

Étudiant en **3ème année software engineering** (MI-I & IL, Semestre 5, Université Ibn Zohr).

Je connais déjà :
- Les principes généraux de la programmation (variables, boucles, fonctions, structures de données)
- Le C/C++ (compilation native, pointeurs, gestion mémoire manuelle)
- Les bases de la POO conceptuelle

⚠️ **Mise à jour (2026-11-20) : je suis débutant en Java.** Les explications doivent être
**simples** : phrases courtes, peu de mots nouveaux, et chaque mot nouveau expliqué en une ligne.
Je veux comprendre ce qui se passe (mémoire, flux d'exécution), mais sans détails avancés
(pas de bytecode `invokestatic`, constant pool, IEEE-754, JIT en détail…).

---

## 2. Ce qu'on construit

Un **site de référence statique** (HTML/CSS/JS pur, sans build, 100% offline) que je garde
ouvert dans un onglet pendant que je code en Java dans VSCode.

Ce n'est **pas** un blog, pas un cours linéaire à lire d'une traite : c'est une **référence
consultable** — j'arrive par le sommaire sur une notion précise, je comprends le mécanisme,
je vois le schéma, je fais l'exercice, je repars coder.

---

## 3. RÈGLE D'OR — niveau de profondeur

> **Mise à jour 2026-11-20 — prioritaire sur le reste de cette section :** rester simple
> (niveau débutant). Garder l'idée « mécanisme + pourquoi », mais en mots simples, sans
> jargon. Le **flux** doit être montré par un **flow animé** (voir §4.3).

> ⚠️ C'est la règle la plus importante du projet. Toute violation = le livrable est raté.

**Ne jamais** écrire une explication du type "voici la syntaxe d'un `if`, ça permet de tester
une condition". C'est du remplissage pour débutant, ça ne m'apprend rien.

**Toujours** expliquer :
- **Le mécanisme** : ce qui se passe réellement (mémoire pile/tas, bytecode, JVM, flux d'exécution)
- **La racine** : pourquoi cette notion existe, quel problème concret elle résout
- **Le choix de conception** : pourquoi Java fait comme ça, en comparaison avec C/C++ quand c'est pertinent

### Gabarit de référence n°1 — "Structure d'un programme Java"

Ce qui compte n'est pas `public static void main`, c'est le flux complet :

```
 Programme.java              (source)
        │  javac
        ▼
 Programme.class             (bytecode, indépendant de l'OS)
        │  java
        ▼
 ┌──────────────────────────────────────────┐
 │                  JVM                      │
 │  1. Class Loader   → charge le .class     │
 │  2. Bytecode Verifier → vérifie la sûreté │
 │  3. Execution Engine → interpréteur + JIT │
 │  4. Garbage Collector → libère le tas     │
 └──────────────────────────────────────────┘
        ▼
   Code natif exécuté par l'OS/CPU
```

Et le point clé à expliquer : pourquoi cette indirection existe (portabilité + sécurité du
bytecode vérifié) alors que C/C++ compile directement vers du natif non portable.
Et pourquoi `main` est `static` : la JVM doit pouvoir l'appeler avant qu'aucun objet n'existe.

### Gabarit de référence n°2 — "Types primitifs vs objets"

Ce qui compte n'est pas la liste des types, c'est **où ça vit en mémoire** :

```
┌─────────────────────────────┐   ┌─────────────────────────────────┐
│       LA PILE (Stack)        │   │          LE TAS (Heap)           │
│  (1 pile par thread)         │   │  (partagé par tous les threads)  │
│  - primitifs locaux          │   │  - tous les objets (new)         │
│  - références (adresses) ────┼──▶│  - tableaux                      │
│  détruite en fin de méthode  │   │  libéré par le Garbage Collector │
└─────────────────────────────┘   └─────────────────────────────────┘
```

Et la conséquence directe à démontrer par le code : `int b = a` copie la valeur,
`Point p2 = p1` copie **la référence** — donc `p2.setX(100)` modifie aussi `p1`.
C'est ce qui explique pourquoi `==` compare des valeurs sur les primitifs et des
adresses sur les objets.

**Chaque notion du site doit être traitée avec ce niveau de rigueur.**

---

## 4. Format obligatoire de CHAQUE notion

Chaque sous-tâche du site contient, dans cet ordre :

1. **Définition précise** — avec le vocabulaire exact du cours du professeur
2. **Racine du concept** — pourquoi ça existe, quel problème c'est résolu, quel mécanisme
3. **Flow animé** (prioritaire) — `TRACE(...)` (exécution pas à pas : code + pile + tas +
   console) ou `FLOW(...)` (étapes reliées par des flèches), définis dans `js/widgets.js`.
   À défaut : ASCII dans un `<pre>` ou SVG simple.
   ⚠️ **Obligatoire** dès qu'il y a une logique de flux, d'étapes, ou de relations entre
   éléments : mémoire, cycle de vie d'un objet, héritage, polymorphisme (compilation vs
   exécution), propagation d'exception, pile d'appels, sérialisation, relations UML.
   Ne jamais sauter cette étape.
4. **Exemple de code** minimal et commenté
5. **Dans le TP** — 1 à 3 lignes : quelle partie du TP pratique la notion et **quoi observer**.
   ⚠️ **Jamais le code du TP, jamais de solution, jamais d'exemple tiré du TP** : le TP sert
   à découvrir et appliquer soi-même.
6. **Exercice de vérification** — différent du TP, avec correction masquée
   (`<details><summary>Voir la correction</summary>…</details>`)
7. **Prérequis** — rappel bref si la notion s'appuie sur une notion vue avant

---

## 5. Sources

Les PDF du cours et des TP se trouvent dans : `./sources/`

- `Cours/Ch02 Bases du langage Java.pdf`
- `Cours/Ch03 Classes et Objets.pdf`
- `Cours/Ch04 Héritage.pdf`
- `Cours/Ch05 Héritage et Polymorphisme.pdf`
- `Cours/Ch06 Les package Javadoc et exception.pdf`
- `TP/TP1 Java.pdf` → Ch02
- `TP/TP2 Java.pdf` → Ch03
- `TP/TP3 Java.pdf` → Ch04 + Ch05
- `TP/TP4 Java.pdf` → Ch05 + Ch06

### Comment utiliser ces sources

⚠️ **Important** : le support PDF n'est **pas** le cours complet. C'est le support écrit
(résumé, schématique) que le prof projette pendant qu'il explique oralement en détail.

Donc :
- **Utiliser le PDF du cours pour** : la structure, l'ordre des notions, le vocabulaire du prof,
  et les exemples de code **des slides du cours** (`Voiture`, `Point`, `Forme`…).
- ⚠️ **Ne jamais reprendre les exemples des TP** dans le site (ni leurs classes, ni leurs
  solutions) : inventer des exemples nouveaux et simples si le cours n'en a pas.
- **Ne jamais se limiter à** paraphraser le PDF : le contenu pédagogique doit venir d'une
  connaissance complète de Java, comme si c'était le prof qui comble à l'oral ce que les
  slides ne font que résumer

Les TP sont des **exigences de pratique**, pas du cours : ils disent quoi me faire pratiquer.

> **Mise à jour 2026-11-25 — page « Le TP » par chapitre (seule exception autorisée) :**
> captures (images) de l'**énoncé** du TP, section par section, + **indices progressifs**
> (comment réfléchir). **Jamais la correction ni la solution du TP**, nulle part. Le reste du
> site (notions, exercices, ateliers) continue à ne jamais reprendre les exemples des TP.
> Ateliers type TP : énoncé complet → indices progressifs → résultat ; peuvent aussi
> utiliser des captures d'énoncés trouvés sur le web (autres universités), source citée.

---

## 6. Contraintes techniques du livrable

- **Pas de build** : `index.html` + `css/` + `js/` — je dois pouvoir double-cliquer sur
  `index.html` et que ça marche hors ligne
- **Pas de framework** (ni React, ni Vue, ni npm, ni webpack)
- Navigation latérale fixe (sommaire), contenu scrollable, une ancre par sous-tâche
- Recherche simple en JS (filtrage par titre de notion)
- Thème sombre / clair
- Coloration syntaxique du code (highlight.js en local, ou CSS simple si pas de CDN)
- **Checkboxes de progression** par sous-tâche, sauvegardées en `localStorage`
- Contenu structuré de façon maintenable (un fichier par chapitre, ou JSON de données)

---

## 7. Méthode de travail

- Avancer **chapitre par chapitre**, dans l'ordre de `ROADMAP.md`
- **Ne jamais passer au chapitre suivant** sans que je valide le précédent
- Mettre à jour la case de statut du chapitre dans `ROADMAP.md` une fois validé
- Si une notion du cours n'est pas claire dans le PDF : me le signaler plutôt que d'inventer
- Si le prof utilise une terminologie ou un ordre inhabituel par rapport au Java standard :
  me le signaler explicitement

## 8. À ne pas faire

- ❌ Explications longues, jargon non expliqué, détails avancés
- ❌ Exemples ou code tirés des TP
- ❌ Sauter le schéma sur une notion à logique de flux
- ❌ Inventer des exemples génériques alors que le prof en a un sur la même notion
- ❌ Omettre une sous-tâche de `ROADMAP.md` ("ça se devine") — l'objectif est de **ne rien oublier**
- ❌ Ajouter des notions hors programme sans me demander
