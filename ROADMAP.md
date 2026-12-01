# ROADMAP.md — Structure complète du site

> Sommaire figé du site de référence Java. Chaque entrée = une section du site avec son
> ancre. Le format de chaque notion est défini dans `CLAUDE.md` (§4) : définition → racine →
> schéma → code → lien TP → exercice → prérequis.
>
> **Ch01 Introduction est volontairement exclu** (déjà acquis).

## Statut d'avancement

| Chapitre | TP lié | Statut |
|---|---|---|
| Ch02 — Bases du langage | TP1 | ✅ Validé |
| Ch03 — Classes et Objets | TP2 | ✅ Validé |
| Ch04 — Héritage | TP3 (ex.1 et 2) | 🟡 Complet (notions + pratique + 3 ateliers + page TP3) — revérifié le 2026-12-01 (code compilé avec JDK 27), en attente de validation |
| Ch05 — Héritage et Polymorphisme | TP3 ex.2 + TP4 | 🟡 Rédigé — en attente de validation |
| Ch06 — Packages, Javadoc, Exceptions, Sérialisation | TP4 | ⬜ À faire |
| Ch07 — Les collections | — | 🔒 Support non encore fourni |

---

## Chapitre 02 — Bases du langage Java
**TP associé : TP1** (installation JDK, compilation/exécution en ligne de commande, Scanner,
fonctions static, surcharge, varargs, wrappers, exercice de synthèse : classe `Pile`)

1. **Structure d'une classe Java + flux compilation/exécution**
   `javac` → bytecode `.class` → JVM (ClassLoader, Bytecode Verifier, Execution Engine
   interpréteur+JIT, GC). Pourquoi `main` est `static`. Nom de fichier = nom de classe.
   *Schéma : flux complet source → bytecode → JVM → natif (gabarit n°1 de CLAUDE.md)*
2. **Types primitifs vs objets — Pile vs Tas**
   byte/short/int/long, float/double (IEEE-754), boolean, char (Unicode 16 bits).
   Alter-ego objet (wrappers), autoboxing depuis Java 5.
   *Schéma : mémoire pile/tas (gabarit n°2 de CLAUDE.md)*
3. **Variables : déclaration, initialisation, constantes `final`**
   Erreur de compilation si variable non initialisée. Pourquoi Java impose ça (vs C).
4. **Structures de contrôle**
   `if/else`, `for`, for-each (Java 5), `while`, `do...while`, `switch` + rôle de `break`
   (effet de cascade si oublié — reprendre l'exemple du cours avec n = 0, 1, 6)
5. **Opérateurs** — arithmétiques, comparaison, logiques (`&&` vs `&`), cast explicite
6. **Affectation, recopie et comparaison des primitifs** — `a = b` copie la valeur, `==`
   compare les valeurs (à mettre en opposition avec le cas des objets au Ch03)
7. **Tableaux** — les 3 étapes : déclaration / dimensionnement (`new`, taille fixe) /
   initialisation. `.length`, indices à partir de 0, vérification automatique (exception).
   Tableaux multidimensionnels rectangulaires et non-rectangulaires.
   *Schéma : tableau de références vs tableau de primitifs, cas non-rectangulaire*
8. **Entrées/sorties** — `System.out.println` vs `print`, sortie `out` vs `err`,
   concaténation avec `+`, `format()`/`printf()`. Classe `Scanner` (`nextInt`, `nextDouble`,
   `nextLine`, `next`, pas de `nextChar` → `charAt(0)`)
9. **Méthodes `static` vs méthodes d'instance** — méthode de classe vs méthode d'instance,
   quand l'une suffit (cf. TP1 §4 versions 1 à 4 avec `Celc.c2f()` vs `obj.c2f()`)
10. **Surcharge (overload) + varargs** — distinction par la signature (nombre, type, ordre),
    le type de retour ne distingue pas. `int...` et son équivalence avec un tableau.
11. **Classes Wrapper** — `Integer`, `Float`, `Double`… `valueOf()`, `parseInt()`,
    `intValue()`, `toString()`. Autoboxing / auto-unboxing. Constructeur `Integer(int)`
    déprécié depuis Java 9.
12. **Identificateurs, mots-clés réservés, commentaires et mise en forme**
    Conventions de nommage (`CeciEstUneClasse`, `celaEstUneMethode`, `jeSuisUneVariable`,
    `JE_SUIS_UNE_CONSTANTE`), indentation, `//` vs `/* */` vs `/** */`

---

## Chapitre 03 — Classes et Objets
**TP associé : TP2** (classe `Point` avec encapsulation, constructeurs, `equals`, `toString`,
puis `Rectangle` en association, puis `Voiture`/`Moteur`/`Roue` en composition/agrégation)

1. **Classe = attributs + méthodes** — modèle de définition, notation UML (visibilité `+`/`-`,
   sélecteurs vs modificateurs), convention « un fichier par classe »
2. **Attribut vs variable locale** — portée classe (visible dans toutes les méthodes) vs
   portée du bloc qui la définit
3. **Objet = instance** — état (valeurs des attributs), identité, manipulation **par référence**
   (pointeur caché, plus accessible qu'en C++)
   *Schéma : une classe `Voiture` → plusieurs instances avec états différents*
4. **Cycle de vie d'un objet** 🔺 *schéma obligatoire*
   Déclaration (référence = `null`) → Création/allocation (`new` + constructeur, mémoire
   réservée sur le tas, attributs initialisés) → Utilisation → Destruction (plus aucune
   référence → Garbage Collector). `NullPointerException` si usage d'un objet non construit.
   Pseudo-destructeur `protected void finalize()`, `System.gc()` (et pourquoi on ne sait
   jamais quand ça s'exécute vraiment)
5. **Affectation et comparaison d'objets** 🔺 *schéma obligatoire*
   `a = b` fait pointer `a` sur le même objet que `b` → toute modification via `a` est
   visible via `b`. `a == b` compare **les références, pas les attributs** (cas du cours :
   `maClio` et `saClio` ont le même état mais `maClio != saClio`)
6. **`clone()` pour recopier vs `equals(Object o)` pour comparer le contenu**
   *Schéma : recopie (2 objets distincts) vs affectation (1 objet, 2 références)*
7. **Constructeurs** — rôle (initialiser), même nom que la classe, pas de valeur de retour.
   Constructeur par défaut (existe seulement si aucun autre n'est défini → le définir
   explicitement devient obligatoire dès qu'on crée un constructeur paramétré).
   Constructeurs multiples (surcharge). `this(...)` pour chaîner — obligatoirement en
   première instruction, et seul cas où un constructeur s'appelle explicitement.
8. **Accès aux attributs et envoi de messages** — notation pointée `objet.attribut`,
   appel de méthode = référence + nom + paramètres. Pourquoi l'accès direct aux attributs
   est déconseillé (→ encapsulation, §12)
9. **Passage de paramètres** 🔺 *schéma obligatoire*
   En Java **tout est passé par valeur** — mais pour un objet, c'est la **référence** qui est
   copiée. Donc : modifier l'objet pointé affecte l'original ; réaffecter la référence locale
   non. Distinguer clairement ces deux cas par le code.
10. **Le mot-clé `this`** — l'objet courant (`self`/`current` ailleurs). Lever l'ambiguïté
    attribut/paramètre de même nom, se passer soi-même en paramètre. Ne jamais réaffecter `this`.
11. **Relations entre classes (retour d'UML)** 🔺 *schéma obligatoire*
    - **Association** : objets sémantiquement liés (Voiture ↔ Conducteur), binaire et n-aire
    - **Agrégation** ◇ : cycles de vie **indépendants** (Voiture ◇ Galerie)
    - **Composition** ◆ : cycles de vie **identiques** (Voiture ◆ Moteur, Voiture ◆ Roue)
    Codage de chaque cas : attribut de type référence, création dans le constructeur
    (composition) vs passage en paramètre (agrégation), navigation bidirectionnelle
    (passer `this` au constructeur de l'objet contenu)
12. **Encapsulation** — `private` / `public` / `protected` sur attribut, méthode, constructeur,
    classe. Tableau de visibilité. Pourquoi protéger les données et exposer des sélecteurs.
13. **Les chaînes de caractères**
    - `String` : objet traité comme un type simple, **immuable**, `length()`, `equals()` vs `==`
      (piège classique), concaténation `+` et `concat()`
    - `StringBuffer` : modifiable, `append()`, `insert()`, `toString()` — et pourquoi
      concaténer des `String` en boucle est coûteux
    - `StringTokenizer` : décomposition par délimiteur, `hasMoreElements()`, `nextElement()`
14. **Attributs de classe (`static`) et constantes de classe (`static final`)** 🔺 *schéma*
    Un seul exemplaire partagé, existe même sans instance, accès par **le nom de la classe**
    (`Voiture.nbVoitureCreees`). Constantes en MAJUSCULES. Danger de les laisser `public`.
    *Schéma : 1 zone statique partagée vs N zones d'instance sur le tas*
15. **Méthodes de classe (`static`)** — accès par le nom de la classe.
    ⚠️ Erreur classique à illustrer : **impossible d'utiliser un attribut d'instance dans une
    méthode statique** (la méthode existe sans qu'aucun objet n'existe)
16. **Tableaux d'objets** — `Voiture[] monTab = new Voiture[3]` : le tableau contient des
    **références `null`**, chaque case doit ensuite être instanciée. Varargs côté objets.

---

## Chapitre 04 — Héritage
**TP associé : TP3** (ex.1 comptes bancaires : `Compte`/`CompteEpargne`/`ComptePayant` ;
ex.2 salaires PME : `Employe` et ses sous-types)

1. **Définition et intérêts** — spécialisation/enrichissement, redéfinition, réutilisation
   (y compris quand on n'a pas les sources de la classe mère)
2. **Vocabulaire** — classe mère/fille, super-classe/sous-classe, relation « est-un »,
   généralisation (abstraction) vs spécialisation (raffinement).
   ⚠️ Un `VehiculePrioritaire` est forcément une `Voiture`, l'inverse est faux
3. **`extends` et héritage simple** — pourquoi Java refuse l'héritage multiple (contrairement
   à C++) et ce que ça implique (→ interfaces au Ch05)
4. **Héritage à plusieurs niveaux** — `Voiture` → `VehiculePrioritaire` → `Ambulance`
   *Schéma : chaîne d'héritage et méthodes disponibles à chaque niveau*
5. **Surcharge vs redéfinition** 🔺 *tableau comparatif obligatoire*
   Surcharge = ajouter une méthode (arguments différents) ; redéfinition = spécialiser une
   méthode existante (nom + paramètres + type de retour identiques)
6. **`super`** — réutiliser le code de la méthode mère masquée par la redéfinition
   (`super.demarre()`), accéder aux membres de la classe mère
7. **Constructeurs et héritage** 🔺 *schéma obligatoire*
   `super(...)` obligatoirement en **première instruction**. Appel implicite `super()` inséré
   par Java si omis. Chaînage dans une hiérarchie — reprendre l'exemple A → B → C du cours
   et tracer l'ordre exact d'exécution et des affichages
8. **Constructeur par défaut** — existe si aucun n'est défini ; désactivé dès qu'un
   constructeur explicite est écrit → erreur si la fille appelle implicitement `super()`
9. **La classe `Object`** — racine de toute hiérarchie, `extends Object` implicite.
   `toString()` par défaut (`getClass().getName() + "@" + hashCode()`) et sa redéfinition
10. **`protected`** — accessible dans la classe et toutes ses sous-classes.
    Cas du cours : protéger `demarre()` pour forcer le passage par `demarre(int code)`
11. **`final`** — sur une méthode (interdit la redéfinition), sur une classe (interdit
    l'héritage — ex. `String`). Pourquoi c'est utile (sécurité, optimisation JIT)

---

## Chapitre 05 — Héritage et Polymorphisme
**TP associé : TP3 ex.2 + TP4** (parc auto : `Vehicule`/`Voiture`/`Camion`/`Autocar`,
interfaces `Motorisation` et `Decapotable`, énumération `Carburant`)

1. **Définition du polymorphisme** — percevoir un objet comme instance de classes variées ;
   une classe B qui hérite de A est un **sous-type** de A
2. **Surclassement (upcasting)** — à la **compilation**, l'objet est vu selon le type de la
   **référence** ; ses fonctionnalités sont restreintes à celles de ce type
   (`Voiture v = new VoitureElectrique(...)` → `v.getVoltage()` refusé)
3. **Liaison dynamique (dynamic binding / late binding)** 🔺 *schéma obligatoire*
   À l'**exécution**, c'est la méthode du **type réel** de l'objet qui s'exécute.
   *Schéma en 2 colonnes : ce que voit le compilateur (type de la référence) vs ce qui
   s'exécute (type réel de l'objet)*. Reprendre l'exemple `Point`/`Pointcol` avec
   `affiche()` et `identifie()` et tracer précisément les sorties
4. **Pourquoi le polymorphisme** — plus besoin de distinguer les cas par classe ; ajouter un
   nouveau type sans modifier le code existant (exemple `Forme[]` du cours avec
   `Stockage.afficherForme()` qui ne change pas quand on ajoute une nouvelle `Forme`)
5. **Downcasting + `instanceof`** — libérer les fonctionnalités masquées par le surclassement.
   Tester la compatibilité avant de caster, sinon `ClassCastException`
6. **Redéfinir `equals(Object o)`** — `instanceof` + cast + comparaison des attributs.
   ⚠️ `==` compare les références, pas les attributs
7. **Classes abstraites (`abstract`)** — on ne connaît pas le comportement par défaut
   (ex. `replieLeToit()` d'une décapotable). **3 règles** : une méthode abstraite rend la
   classe abstraite / une classe abstraite n'est pas instanciable / les filles doivent
   implémenter toutes les méthodes abstraites ou rester abstraites.
   ⚠️ Implémenter ≠ redéfinir
8. **Interfaces** — modèle pur (toutes méthodes abstraites, aucun attribut d'instance).
   `implements` (plusieurs possibles), combinable avec `extends`. Constantes
   `public static final`. Pas de mot-clé `abstract`, non instanciable. Une interface peut
   hériter d'une autre. Exemple `Demarrable` : une `Voiture` et un `Ordinateur` sont
   `Demarrable`, et une `Personne` peut les démarrer sans connaître leur nature exacte
9. **Classes abstraites VS interfaces** 🔺 *tableau comparatif obligatoire*
   Classe (complètement implémentée) / abstraite (partiellement, peut avoir un constructeur) /
   interface (pas implémentée du tout)
10. **`Cloneable` et `clone()`** — les 3 conditions : `x.clone() != x`,
    `x.clone().getClass() == x.getClass()`, `x.clone().equals(x)`
11. **Classes internes et classes anonymes** — classe définie dans une classe
    (`Voiture.Moteur`), classe anonyme implémentant une interface à la volée.
    Byte-code généré : `Voiture.class`, `Voiture$1.class`, `Voiture$Moteur.class`

---

## Chapitre 06 — Packages, Javadoc, Exceptions, Sérialisation
**TP associé : TP4** (parc auto sérialisé dans `parc.txt`, `writeObjects`/`readObjects`,
exception `IOException` personnalisée « Le fichier est vide »)

1. **Packages** — groupe de classes liées à une fonctionnalité (`java.lang`, `java.util`,
   `java.io`). Nom complet d'une classe. `import` (classe ou `*`) vs nom qualifié complet.
   Mot-clé `package` en **première instruction**. Nom en minuscules.
   *Schéma : hiérarchie de packages ↔ hiérarchie de répertoires*
   ⚠️ `import pkg.*` ne concerne **pas** les sous-packages. Compilation/exécution avec chemins.
2. **Javadoc** — commentaires de traitement vs de documentation. Syntaxe `/** … */`, tags
   (`@author`, `@version`, `@return`, `@see`, `@since`), génération HTML. « Expliquer n'est
   pas traduire »
3. **Exceptions : définition** — signal d'une situation exceptionnelle qui **interrompt le
   flux normal**. Vocabulaire : lancer/déclencher (`throw`), capturer/attraper (`catch`)
4. **Deux origines** — déclenchée par la JVM (`ArithmeticException`, `NullPointerException`,
   `IndexOutOfBoundsException`, `ClassCastException`) vs déclenchée par l'application (`throw`)
5. **Créer ses propres exceptions** — `extends Exception`, constructeur avec message
   (`super(s)`). Pourquoi c'est préférable à une `Exception` générique avec un message
6. **`throw` vs `throws`** — lancer une exception vs déclarer qu'une méthode peut en lancer.
   Toute méthode susceptible d'en lever doit **soit** l'attraper, **soit** la déclarer
7. **`try` / `catch` / `finally`** 🔺 *schéma obligatoire du flux*
   Blocs surveillés, capture multiple (plusieurs `catch`), `finally` exécuté quoi qu'il arrive
   (factorisation du code de nettoyage).
   *Schéma : propagation d'une exception non attrapée qui remonte la pile d'appels jusqu'à
   stopper l'application*
8. **Modélisation** — hiérarchie `java.lang.Throwable`. Les exceptions sont des objets :
   on peut leur ajouter attributs et méthodes. `getMessage()`, `printStackTrace()`.
   Transmission d'information (ex. `ErrConst` qui transporte les coordonnées fautives)
9. **Pour ou contre** — comparer la gestion d'erreurs par codes de retour imbriqués (exemple
   `lireFichier()` du cours, illisible) vs la version avec exceptions (concision, lisibilité,
   regroupement du traitement d'erreur)
10. **Exceptions explicites vs implicites** — mentionnées ou non par `throws`
11. **Sérialisation / désérialisation** 🔺 *schéma obligatoire du flux*
    Pourquoi : persistance (recréer un objet lors d'une autre exécution) et transmission
    (réseau, autre JVM). Interface `Serializable` (interface **vide**, marqueur).
    Les attributs objets doivent aussi être sérialisables. Classes non sérialisables
    (`Thread`, `Socket`, `Image`…). Graphe d'objets et préservation de la structure.
    `ObjectOutputStream.writeObject()` / `ObjectInputStream.readObject()` (+ cast).
    Mot-clé `transient` (champ non sauvegardé → `null` à la désérialisation, attention aux
    `NullPointerException`). Formats possibles (binaire, XML, JSON, YAML).
    *Schéma : objet en mémoire → flux d'octets → fichier → objet reconstruit*

---

## Chapitre 07 — Les collections
🔒 **Annoncé dans le plan du cours mais support non encore fourni.**
Afficher l'entrée dans le sommaire, grisée/désactivée, pour ne pas l'oublier.
