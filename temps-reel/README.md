# Programmation temps réel — schémas animés

Ouvre **`index.html`** dans un navigateur (double-clic). Tout fonctionne hors ligne.
Les polices viennent de Google Fonts ; sans connexion, des polices système les remplacent.
Les supports PDF des cinq chapitres sont dans `../Sources/Cours/TempsReel/`.

## Structure

```
temps-reel/
├── index.html          Accueil : chapitres, progression, mode d'emploi, fil rouge
├── chapitre1.html      Systèmes temps réel : contraintes, tâches, classes, embarqué
├── chapitre2.html      Processus, threads, concurrence, fork/pthread, data race
├── chapitre3.html      Mécanismes et outils de synchronisation
├── chapitre4.html      Interblocage : détection et prévention
├── chapitre5.html      Ordonnancement temps réel
├── assets/
│   ├── style.css       Design system (néo-brutaliste, clair / sombre)
│   └── engine.js       Moteur des schémas, quiz, cartes, sommaire
└── exemples_C/
    ├── Makefile        make → compile les chapitres 2, 3 et 4
    ├── chapitre2/      13 à 18 : fork, pthread, argument, threads multiples, data race
    ├── chapitre3/      01 à 06 : data race, mutex, interblocage, sémaphore, prod/cons, atomique
    └── chapitre4/      07 à 12 : interblocages (mutex, sémaphores, indirect), ordre global, trylock, timedlock
```

## Utiliser les schémas

Chaque schéma est un atelier en deux colonnes :
- **à gauche** : le schéma animé et les commandes (lecture, étape précédente / suivante, vitesse, plein écran) ;
- **à droite** : l'étape en cours puis les onglets **Code / Terminal / Tableau**. La ligne exécutée est surlignée et l'onglet suit l'exécution automatiquement (case « suivre »).

Raccourcis (souris sur un schéma) : `←` `→` étapes, `Espace` lecture / pause, `Début` retour au début.

## Contenu

| Chapitre | Notions et schémas |
|---|---|
| 01 — Systèmes temps réel | Contraintes temporelles, R = W + C, dur / ferme / souple, 8 caractéristiques, embarqué, contrôle moteur, 9 schémas + 1 labo |
| 02 — Processus et threads | Processus vs threads, concurrence vs parallélisme, tâches périodiques, `fork()`, `pthread`, data race, multicœur, applications, 10 schémas + 2 labos |
| 03 — Synchronisation | Data race, mutex, section critique, sémaphores, variables de condition, atomiques, 9 schémas + 2 labos |
| 04 — Interblocage | Deadlock, famine, livelock, conditions de Coffman, graphe d'allocation, ordre global, `trylock`, `timedlock`, 8 schémas + 3 labos |
| 05 — Ordonnancement | États d'un thread, préemption, FIFO / SJF / tourniquet, priorités, RM, DM, EDF, 17 schémas + 1 labo |

## Compiler les exemples

```bash
cd exemples_C && make          # compile chapitre2, chapitre3 et chapitre4
# ou : make -C chapitre2
./chapitre2/13_fork
./chapitre2/15_pthread_join
./chapitre2/18_race_condition
./chapitre4/07_interblocage_mutex
make clean
```

Les programmes qui se figent (03, 07, 08, 09 et 03 sans argument) sont surveillés par leur `main` :
au bout de quelques secondes, ils affichent le diagnostic et quittent.
