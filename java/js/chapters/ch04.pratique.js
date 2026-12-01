/* ==========================================================================
   Chapitre 04 — pratique : « Trouve l'erreur », quiz par notion, cartes
   Exemples : slides du cours (Voiture, VehiculePrioritaire, VoitureElectrique,
   Ambulance, A/B/C) ou nouveaux (Lampe, Livre, Compteur, Instrument, Animal).
   Jamais Compte / CompteEpargne / ComptePayant / Employe (TP3).
   ========================================================================== */
JR.registerPractice('ch04', {

  cartes: [
    { k: '4.1', q: 'Les trois intérêts de l\'héritage ?', a: '<b>Spécialiser</b> (ajouter), <b>redéfinir</b> (changer un comportement), <b>réutiliser</b> (ne pas réécrire le code).' },
    { k: '4.2', q: 'Classe mère = … ? Classe fille = … ?', a: 'Mère = <b>super-classe</b>. Fille = <b>sous-classe</b>.' },
    { k: '4.2', q: 'Un objet <code>Voiture</code> est-il forcément un <code>VehiculePrioritaire</code> ?', a: '<b>Non.</b> C\'est l\'inverse : un <code>VehiculePrioritaire</code> <b>est une</b> <code>Voiture</code>.' },
    { k: '4.3', q: 'Combien de classes après <code>extends</code> ?', a: '<b>Une seule.</b> Java refuse l\'héritage multiple de classes (C++ l\'accepte).' },
    { k: '4.3', q: 'Les constructeurs s\'héritent-ils ?', a: '<b>Non.</b> La fille écrit les siens et appelle ceux de la mère avec <code>super(...)</code>.' },
    { k: '4.4', q: 'Où Java cherche-t-il <code>am.demarre()</code> pour une <code>Ambulance</code> ?', a: 'Dans <code>Ambulance</code>, puis on <b>remonte</b> : <code>VehiculePrioritaire</code>, <code>Voiture</code>. La première trouvée gagne.' },
    { k: '4.5', q: 'Surcharge ou redéfinition : <code>demarre(int code)</code> dans la fille, <code>demarre()</code> dans la mère ?', a: '<b>Surcharge</b> : paramètres différents, les deux méthodes existent.' },
    { k: '4.5', q: 'À quoi sert <code>@Override</code> ?', a: 'Le compilateur <b>vérifie</b> que tu redéfinis bien une méthode de la mère (pas de faute de nom ou de paramètres).' },
    { k: '4.6', q: 'Que fait <code>super.demarre()</code> ?', a: 'Il exécute la version de la <b>mère</b>, sur le <b>même objet</b>, même si la fille a redéfini <code>demarre()</code>.' },
    { k: '4.7', q: 'Où doit être <code>super(...)</code> dans un constructeur ?', a: 'En <b>première instruction</b>. Depuis Java 25, seules des instructions qui n\'utilisent pas l\'objet sont tolérées avant.' },
    { k: '4.7', q: 'Avec <code>C extends B extends A</code>, dans quel ordre s\'affichent les constructeurs ?', a: '<b>A, puis B, puis C</b> : la mère se construit toujours en premier.' },
    { k: '4.8', q: 'La mère n\'a que <code>Livre(String t)</code>. La fille n\'écrit pas <code>super(...)</code>. Résultat ?', a: 'Erreur : Java insère <code>super()</code>, mais <code>Livre()</code> n\'existe pas.' },
    { k: '4.9', q: 'Que renvoie le <code>toString()</code> hérité de <code>Object</code> ?', a: 'Le <b>nom de la classe</b> + <code>@</code> + un numéro, par ex. <code>Voiture@1b6d3586</code>.' },
    { k: '4.10', q: 'Qui peut utiliser un membre <code>protected</code> ?', a: 'La classe, ses <b>sous-classes</b>, et les classes du <b>même paquet</b>.' },
    { k: '4.11', q: '<code>final</code> sur une méthode ? sur une classe ?', a: 'Méthode : <b>pas de redéfinition</b>. Classe : <b>pas d\'héritage</b> (ex. <code>String</code>). On peut toujours faire <code>new</code>.' }
  ],

  notions: {

    'ch04-01': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          public class Lampe {
              public void allumer() { }
          }
          public class LampeConnectee extends Lampe {
              public void connecter() { }
          }
          public class Test {
              public static void main(String[] args) {
                  Lampe l = new Lampe();
                  l.allumer();
                  l.connecter();
              }
          }
        `,
        lignes: [11],
        indice: 'Qui hérite de qui ? Dans quel sens vont les méthodes ?',
        expl: H`L'héritage va de la mère vers la fille, pas l'inverse. Une simple <code>Lampe</code> ne possède pas <code>connecter()</code> : seule <code>LampeConnectee</code> l'a ajoutée.`
      },
      quiz: [
        { q: 'Hériter d\'une classe, c\'est…', opts: ['copier son code dans un nouveau fichier', 'réutiliser ses attributs et méthodes, puis en ajouter', 'créer un objet de cette classe'], a: 1, e: 'La fille réutilise le code de la mère sans le recopier.' },
        { q: 'Une fille qui ajoute un attribut et une méthode fait…', opts: ['une redéfinition', 'une spécialisation', 'une généralisation'], a: 1, e: 'Ajouter = spécialiser (enrichir).' },
        { q: 'On peut hériter d\'une classe dont on n\'a pas le code source…', opts: ['oui, le .class suffit', 'non, jamais', 'seulement si elle est final'], a: 0, e: 'Java lit les méthodes dans le <code>.class</code> : c\'est la réutilisation.' },
        { q: 'Un <code>VehiculePrioritaire</code> possède <code>demarre()</code> de <code>Voiture</code>…', opts: ['seulement s\'il la réécrit', 'oui, il en hérite', 'non, les méthodes ne s\'héritent pas'], a: 1, e: 'Les méthodes accessibles de la mère sont disponibles dans la fille.' }
      ]
    },

    'ch04-02': {
      bug: {
        titre: 'Trouve la ligne où la relation « est-un » est fausse.',
        aide: 'Ça compile, mais la conception est absurde.',
        code: H`
          public class Moteur {
              private int puissance;
          }
          public class Voiture extends Moteur {
              private String marque;
          }
        `,
        lignes: [4],
        indice: 'Une voiture est-elle un moteur ?',
        expl: H`Une voiture <strong>n'est pas</strong> un moteur : elle <strong>contient</strong> un moteur. C'est une composition (attribut <code>private Moteur moteur;</code>), pas un héritage.`
      },
      quiz: [
        { q: 'Dans <code>Ambulance extends VehiculePrioritaire</code>, la super-classe est…', opts: ['<code>Ambulance</code>', '<code>VehiculePrioritaire</code>', '<code>Object</code> seulement'], a: 1, e: 'La classe après <code>extends</code> est la mère, la super-classe.' },
        { q: 'Généraliser, c\'est aller…', opts: ['de la fille vers la mère', 'de la mère vers la fille', 'd\'un objet vers sa classe'], a: 0, e: 'On remonte vers ce qui est commun (abstraction).' },
        { q: 'Quelle phrase est vraie ?', opts: ['toute voiture est un véhicule prioritaire', 'tout véhicule prioritaire est une voiture', 'aucune des deux'], a: 1, e: 'La fille est une mère ; l\'inverse est faux.' },
        { q: '« Une bibliothèque contient des livres. » Héritage ?', opts: ['oui, Livre extends Bibliotheque', 'non, c\'est une association / agrégation', 'oui, Bibliotheque extends Livre'], a: 1, e: '« contient » n\'est pas « est un ».' }
      ]
    },

    'ch04-03': {
      bug: {
        titre: 'Trouve la ligne refusée par le compilateur.',
        code: H`
          public class Instrument {
              public void jouer() { }
          }
          public class Electrique {
              public void brancher() { }
          }
          public class Guitare extends Instrument, Electrique {
              private int nbCordes;
          }
        `,
        lignes: [7],
        indice: 'Combien de classes peut-on mettre après extends ?',
        expl: H`Java n'accepte qu'<strong>une seule</strong> classe mère. Pour plusieurs « capacités », on utilisera des <strong>interfaces</strong> (chapitre 5).`
      },
      quiz: [
        { q: 'Combien de super-classes directes a une classe Java ?', opts: ['autant qu\'on veut', 'exactement une (Object si rien n\'est écrit)', 'zéro ou deux'], a: 1, e: 'Héritage simple ; sans <code>extends</code>, c\'est <code>Object</code>.' },
        { q: 'Pourquoi Java refuse l\'héritage multiple ?', opts: ['pour aller plus vite', 'pour éviter l\'ambiguïté si deux mères ont la même méthode', 'parce que la JVM n\'a qu\'une pile'], a: 1, e: 'Laquelle des deux <code>demarre()</code> choisir ? Java évite la question.' },
        { q: 'La fille hérite-t-elle des constructeurs de la mère ?', opts: ['oui, tous', 'non, aucun', 'seulement le constructeur sans paramètre'], a: 1, e: 'Elle les <b>appelle</b> avec <code>super(...)</code>, elle ne les hérite pas.' },
        { q: 'Une classe peut-elle avoir plusieurs filles ?', opts: ['non, une seule', 'oui, autant qu\'on veut', 'deux au maximum'], a: 1, e: 'Une seule mère, mais autant de filles qu\'on veut (comme un arbre).' }
      ]
    },

    'ch04-04': {
      bug: {
        titre: 'Trouve l\'appel qui ne compile pas.',
        code: H`
          public class Voiture {
              public void demarre() { }
          }
          public class VehiculePrioritaire extends Voiture {
              public void allumeGyrophare() { }
          }
          public class Ambulance extends VehiculePrioritaire {
              public void chercher(String nom) { }
          }
          // dans main :
          VehiculePrioritaire vp = new VehiculePrioritaire();
          vp.demarre();
          vp.allumeGyrophare();
          vp.chercher("Ali");
        `,
        lignes: [14],
        indice: 'chercher est déclarée à quel niveau ?',
        expl: H`<code>chercher</code> est déclarée dans <code>Ambulance</code>, <strong>en dessous</strong> de <code>VehiculePrioritaire</code>. Les méthodes descendent vers les filles, jamais vers les mères.`
      },
      quiz: [
        { q: 'Un objet <code>Ambulance</code> peut appeler…', opts: ['seulement <code>chercher</code>', '<code>chercher</code>, <code>allumeGyrophare</code> et <code>demarre</code>', '<code>chercher</code> et <code>demarre</code>'], a: 1, e: 'Il possède les membres des trois niveaux.' },
        { q: 'Une méthode utile à toutes les voitures se place…', opts: ['dans la classe la plus basse', 'dans la classe la plus haute (<code>Voiture</code>)', 'dans chaque classe'], a: 1, e: 'Écrite une fois en haut, elle descend partout.' },
        { q: 'Pour trouver la méthode appelée, Java…', opts: ['part de la classe de l\'objet et remonte', 'part de Object et descend', 'choisit au hasard'], a: 0, e: 'La première définition trouvée en remontant gagne.' },
        { q: '<code>Ambulance</code> est-elle une <code>Voiture</code> ?', opts: ['non, seulement un VehiculePrioritaire', 'oui, par transitivité', 'seulement si elle écrit extends Voiture'], a: 1, e: 'Ambulance est un VehiculePrioritaire, qui est une Voiture.' }
      ]
    },

    'ch04-05': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          public class Animal {
              public String cri() {
                  return "...";
              }
          }
          public class Chat extends Animal {
              @Override
              public String cri(int fois) {
                  return "Miaou x" + fois;
              }
          }
        `,
        lignes: [7, 8],
        indice: 'Les paramètres sont-ils les mêmes que dans la mère ?',
        expl: H`<code>cri(int)</code> n'a pas les mêmes paramètres que <code>cri()</code> : c'est une <strong>surcharge</strong>, pas une redéfinition. <code>@Override</code> le détecte : <em>cri(int) in Chat does not override or implement a method from a supertype</em>.`
      },
      quiz: [
        { q: 'Redéfinir une méthode, c\'est garder…', opts: ['le nom seulement', 'le nom, les paramètres et le type de retour', 'les paramètres seulement'], a: 1, e: 'Signature identique ; seul le corps change.' },
        { q: 'Mère : <code>void jouer()</code>. Fille : <code>void jouer(int volume)</code>. C\'est…', opts: ['une redéfinition', 'une surcharge', 'une erreur'], a: 1, e: 'Paramètres différents → méthode ajoutée.' },
        { q: '<code>void calculer()</code> et <code>int calculer()</code> dans la même classe…', opts: ['compile : retours différents', 'ne compile pas : même signature', 'compile si l\'une est static'], a: 1, e: 'Le type de retour ne fait pas partie de la signature.' },
        { q: 'Après une redéfinition, pour un objet de la fille, <code>demarre()</code> exécute…', opts: ['la version de la mère', 'la version de la fille', 'les deux automatiquement'], a: 1, e: 'La version de la mère est masquée (sauf <code>super</code>).' }
      ]
    },

    'ch04-06': {
      bug: {
        titre: 'Trouve la ligne qui provoque une boucle sans fin.',
        aide: 'Ça compile, mais l\'exécution finit par StackOverflowError.',
        code: H`
          public class Voiture {
              public void demarre() {
                  System.out.println("Moteur en marche");
              }
          }
          public class VoitureElectrique extends Voiture {
              @Override
              public void demarre() {
                  System.out.println("Disjoncteur activé");
                  demarre();
              }
          }
        `,
        lignes: [10],
        indice: 'Quelle version de demarre() est appelée sans préfixe ?',
        expl: H`Sans préfixe, <code>demarre()</code> veut dire <code>this.demarre()</code> : la méthode s'appelle elle-même, sans fin. Il fallait <code>super.demarre();</code> pour exécuter la version de <code>Voiture</code>.`
      },
      quiz: [
        { q: '<code>super.demarre()</code> exécute…', opts: ['la version de la classe mère', 'la version de la classe fille', 'la version de Object'], a: 0, e: '<code>super</code> = « la version juste au-dessus ».' },
        { q: '<code>super</code> crée-t-il un nouvel objet ?', opts: ['oui, un objet mère', 'non, c\'est le même objet', 'oui, s\'il y a un constructeur'], a: 1, e: 'Un seul objet en mémoire ; <code>super</code> choisit la version de la méthode.' },
        { q: 'Si la fille redéfinit <code>demarre()</code> sans appeler <code>super.demarre()</code>…', opts: ['la mère s\'exécute quand même', 'le code de la mère ne s\'exécute pas', 'erreur de compilation'], a: 1, e: 'La version mère est masquée, pas appelée automatiquement.' },
        { q: 'Peut-on écrire <code>super.demarre()</code> dans <code>main</code> ?', opts: ['oui', 'non, seulement dans une méthode d\'instance de la fille', 'oui si main est dans la mère'], a: 1, e: '<code>super</code>, comme <code>this</code>, n\'existe que dans un objet.' }
      ]
    },

    'ch04-07': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          public class Livre {
              private String titre;
              public Livre(String titre) {
                  this.titre = titre;
              }
          }
          public class LivreAudio extends Livre {
              private int duree;
              public LivreAudio(String titre, int duree) {
                  System.out.println("Création de " + this);
                  super(titre);
                  this.duree = duree;
              }
          }
        `,
        lignes: [10],
        indice: 'Avant super(...), la partie mère existe-t-elle déjà ?',
        expl: H`Avant <code>super(titre)</code>, l'objet n'est pas encore construit : on ne peut pas l'utiliser (<code>this</code>). Règle : <code>super(...)</code> en <strong>première instruction</strong>. Il faut placer l'affichage après.`
      },
      quiz: [
        { q: 'Que s\'affiche-t-il ?', code: H`
          class A { A() { System.out.print("A"); } }
          class B extends A { B() { System.out.print("B"); } }
          class C extends B { C() { System.out.print("C"); } }
          new C();
        `, opts: ['<code>CBA</code>', '<code>ABC</code>', '<code>C</code>'], a: 1, e: 'Chaque constructeur appelle d\'abord celui de sa mère : A, B, puis C.' },
        { q: 'Si un constructeur fils n\'écrit ni <code>super(...)</code> ni <code>this(...)</code>…', opts: ['la mère n\'est pas construite', 'Java insère <code>super()</code>', 'erreur de compilation à coup sûr'], a: 1, e: 'Appel implicite au constructeur sans paramètre de la mère.' },
        { q: 'Combien d\'objets crée <code>new C()</code> si <code>C extends B extends A</code> ?', opts: ['3', '1', '2'], a: 1, e: 'Un seul objet, construit niveau par niveau.' },
        { q: 'Peut-on écrire <code>this(...)</code> et <code>super(...)</code> dans le même constructeur ?', opts: ['oui, dans cet ordre', 'non, les deux veulent être en première ligne', 'oui, dans n\'importe quel ordre'], a: 1, e: 'Un seul des deux, en première instruction.' }
      ]
    },

    'ch04-08': {
      bug: {
        titre: 'Trouve la ligne qui fait échouer la compilation.',
        code: H`
          public class Lampe {
              private int watts;
              public Lampe(int watts) {
                  this.watts = watts;
              }
          }
          public class LampeLED extends Lampe {
              private String couleur;
              public LampeLED(String couleur) {
                  this.couleur = couleur;
              }
          }
        `,
        lignes: [9],
        indice: 'Que Java insère-t-il au début de ce constructeur ?',
        expl: H`Java insère <code>super();</code> au début de <code>LampeLED(String)</code>. Mais <code>Lampe</code> a un constructeur écrit, donc plus de <code>Lampe()</code> par défaut. Il faut <code>super(5);</code> par exemple (ou ajouter <code>Lampe()</code>).`
      },
      quiz: [
        { q: 'Le constructeur par défaut existe…', opts: ['toujours', 'seulement si la classe n\'écrit aucun constructeur', 'seulement si la classe est final'], a: 1, e: 'Il disparaît dès qu\'un constructeur est écrit.' },
        { q: 'Le constructeur par défaut…', opts: ['ne fait rien du tout', 'appelle <code>super()</code> et laisse les valeurs par défaut', 'met tous les attributs à 1'], a: 1, e: 'Attributs à 0 / false / null, et appel de la mère.' },
        { q: 'Mère avec seulement <code>Mere(int x)</code>, fille sans constructeur. Résultat ?', opts: ['compile', 'erreur : la fille a un constructeur par défaut qui appelle <code>super()</code>', 'erreur à l\'exécution'], a: 1, e: 'Le constructeur par défaut de la fille appelle <code>super()</code>, qui n\'existe pas.' },
        { q: 'Comment réparer ?', opts: ['écrire <code>super(valeur)</code> dans la fille', 'mettre la mère en final', 'supprimer extends'], a: 0, e: 'Ou ajouter un constructeur sans paramètre dans la mère.' }
      ]
    },

    'ch04-09': {
      bug: {
        titre: 'Trouve la ligne refusée par le compilateur.',
        code: H`
          public class Livre {
              private String titre;
              public Livre(String titre) {
                  this.titre = titre;
              }
              @Override
              public String tostring() {
                  return "Livre : " + titre;
              }
          }
        `,
        lignes: [6, 7],
        indice: 'Compare l\'orthographe avec la méthode de Object.',
        expl: H`La méthode de <code>Object</code> s'appelle <code>toString</code> (S majuscule). <code>tostring</code> ne redéfinit rien, et <code>@Override</code> le signale. Sans l'annotation, <code>println(livre)</code> afficherait encore <code>Livre@…</code>.`
      },
      quiz: [
        { q: 'Une classe sans <code>extends</code> hérite de…', opts: ['rien', '<code>Object</code>', '<code>String</code>'], a: 1, e: '<code>extends Object</code> est implicite.' },
        { q: '<code>System.out.println(v)</code> sur un objet appelle…', opts: ['<code>v.toString()</code>', '<code>v.print()</code>', '<code>v.hashCode()</code> seulement'], a: 0, e: 'println demande une chaîne à l\'objet.' },
        { q: 'Sans redéfinition, <code>toString()</code> renvoie…', opts: ['les valeurs des attributs', 'nom de la classe + @ + numéro', 'une chaîne vide'], a: 1, e: 'Exemple : <code>Voiture@1b6d3586</code>.' },
        { q: 'Quel en-tête redéfinit correctement toString ?', opts: ['<code>public String toString()</code>', '<code>public void toString()</code>', '<code>String toString(Object o)</code>'], a: 0, e: 'Même nom, aucun paramètre, retour String, public.' }
      ]
    },

    'ch04-10': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas dans la fille.',
        code: H`
          public class Voiture {
              private boolean estDemarree;
              protected void demarre() {
                  estDemarree = true;
              }
          }
          public class VehiculePrioritaire extends Voiture {
              public void urgence() {
                  demarre();
                  estDemarree = true;
              }
          }
        `,
        lignes: [10],
        indice: 'Quel est le niveau d\'accès de chaque membre de Voiture ?',
        expl: H`<code>demarre()</code> est <code>protected</code> : la fille peut l'appeler. Mais <code>estDemarree</code> est <code>private</code> : même la fille ne peut pas l'écrire directement (<em>estDemarree has private access in Voiture</em>).`
      },
      quiz: [
        { q: '<code>protected</code> est accessible…', opts: ['partout', 'dans la classe, les sous-classes et le même paquet', 'seulement dans la classe'], a: 1, e: 'Entre private et public.' },
        { q: 'Une fille peut-elle lire un attribut <code>private</code> de la mère par son nom ?', opts: ['oui', 'non', 'seulement avec this'], a: 1, e: 'Il existe dans l\'objet, mais seule la mère y accède directement.' },
        { q: 'Pourquoi le cours rend <code>demarre()</code> protected ?', opts: ['pour l\'accélérer', 'pour obliger à passer par <code>demarre(int code)</code>', 'pour qu\'on ne puisse pas la redéfinir'], a: 1, e: 'L\'extérieur ne peut plus démarrer sans code.' },
        { q: 'Tous les fichiers sont dans le même dossier. <code>pompier.demarre()</code> (protected) depuis <code>main</code>…', opts: ['ne compile pas', 'compile : même paquet', 'compile seulement si main est static'], a: 1, e: 'Même paquet = accès autorisé.' }
      ]
    },

    'ch04-11': {
      bug: {
        titre: 'Trouve la ligne refusée par le compilateur.',
        code: H`
          public class Compteur {
              private int valeur;
              public final void incrementer() {
                  valeur++;
              }
          }
          public class CompteurDouble extends Compteur {
              public void incrementer() {
                  super.incrementer();
                  super.incrementer();
              }
          }
        `,
        lignes: [8],
        indice: 'Que signifie final devant une méthode ?',
        expl: H`<code>incrementer()</code> est <code>final</code> dans <code>Compteur</code> : aucune fille ne peut la <strong>redéfinir</strong> (<em>incrementer() in CompteurDouble cannot override incrementer() in Compteur — overridden method is final</em>). Une méthode avec un autre nom ou d'autres paramètres serait permise.`
      },
      quiz: [
        { q: '<code>final</code> devant une classe interdit…', opts: ['de créer des objets', 'd\'en hériter', 'de l\'importer'], a: 1, e: 'On peut toujours faire <code>new</code>.' },
        { q: '<code>final</code> devant une méthode interdit…', opts: ['de l\'appeler', 'de la redéfinir', 'de la surcharger'], a: 1, e: 'La surcharge (autres paramètres) reste permise.' },
        { q: 'Quelle classe Java est <code>final</code> ?', opts: ['<code>Object</code>', '<code>String</code>', '<code>Voiture</code> du cours'], a: 1, e: 'On ne peut pas créer de sous-classe de <code>String</code>.' },
        { q: 'L\'erreur due à <code>final</code> arrive…', opts: ['à la compilation', 'à l\'exécution', 'jamais, c\'est un conseil'], a: 0, e: 'Le compilateur refuse avant toute exécution.' }
      ]
    }
  }
});
