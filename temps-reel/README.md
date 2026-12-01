# Programmation temps réel — schémas animés

Ouvre **`index.html`** dans un navigateur (double-clic). Tout fonctionne hors ligne.
Les polices viennent de Google Fonts ; sans connexion, des polices système les remplacent.
Les supports PDF des chapitres 3 et 4 sont dans `../Sources/Cours/TempsReel/`.

## Structure

```
temps-reel/
├── index.html          Accueil : chapitres, progression, mode d'emploi
├── chapitre3.html      Mécanismes et outils de synchronisation
├── chapitre4.html      Interblocage : détection et prévention
├── assets/
│   ├── style.css       Design system (néo-brutaliste, clair / sombre)
│   └── engine.js       Moteur des schémas, quiz, cartes, sommaire
└── exemples_C/
    ├── Makefile        make  → compile les deux chapitres
    ├── chapitre3/      01 à 06 : data race, mutex, interblocage, sémaphore, prod/cons, atomique
    └── chapitre4/      07 à 12 : interblocages (mutex, sémaphores, indirect), ordre global, trylock, timedlock
```

## Utiliser les schémas

Chaque schéma est un atelier en deux colonnes :
- **à gauche** : le schéma animé et les commandes (lecture, étape précédente / suivante, vitesse, plein écran) ;
- **à droite** : l'étape en cours puis les onglets **Code / Terminal / Tableau**. La ligne exécutée est surlignée et l'onglet suit l'exécution automatiquement (case « suivre »).

Raccourcis (souris sur un schéma) : `←` `→` étapes, `Espace` lecture / pause, `Début` retour au début.

## Contenu

| Chapitre 3 | Chapitre 4 |
|---|---|
| Workflow du chapitre | Interblocage, famine, livelock (animations comparées) |
| Data race sur `compteur++`, puis avec mutex | Simulateur des 4 conditions de Coffman |
| Cycle de vie d'un mutex, section critique courte / longue | Attente circulaire à 3 threads |
| Interblocage, inversion de priorité (avec / sans héritage) | Exemple 1 (mutex) : 2 scénarios + terminal + tableau d'étapes |
| Sémaphore (parking à 3 places) | Exemple 2 (sémaphores) · interblocage indirect (piles d'appels) |
| Producteur / consommateur, `while` contre `if`, signal / broadcast | Labo de détection de cycle dans le graphe d'allocation |
| Opérations atomiques · assistant « quel outil ? » | Ordre global (+ validateur), `trylock`, `timedlock` (compte à rebours) |
| Cartes de révision + quiz (8 questions) | Synthèse, cartes de révision + quiz (12 questions) |

## Compiler les exemples

```bash
cd exemples_C && make          # ou : make -C chapitre3 / make -C chapitre4
./chapitre4/07_interblocage_mutex
make clean
```

Les programmes qui se figent (07, 08, 09, et 03 sans argument) sont surveillés par leur `main` :
au bout de quelques secondes, ils affichent le diagnostic et quittent.
