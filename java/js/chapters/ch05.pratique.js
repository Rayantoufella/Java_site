/* ==========================================================================
   Chapitre 05 — pratique : « Trouve l'erreur », quiz par notion, cartes
   Exemples : slides du cours (Voiture, Point/Pointcol, Forme, Demarrable…)
   ou nouveaux (Instrument, Guitare, Piano, Flute, Animal, Livre, Lampe, Galerie).
   Chaque « Trouve l'erreur » a été vérifié avec javac 27.
   ========================================================================== */
JR.registerPractice('ch05', {

  cartes: [
    { k: '5.1', q: 'Que veut dire « polymorphisme » ?', a: 'Un même objet peut être vu sous <b>plusieurs types</b> : sa classe et toutes ses classes mères.' },
    { k: '5.1', q: '<code>B extends A</code> : qui est le sous-type de qui ?', a: '<code>B</code> est un <b>sous-type</b> de <code>A</code> : un objet <code>B</code> peut aller partout où on attend un <code>A</code>.' },
    { k: '5.2', q: 'Qu\'est-ce que le surclassement (upcasting) ?', a: 'Ranger un objet d\'une fille dans une variable du type de la mère : <code>Voiture v = new VoitureElectrique();</code>. Automatique.' },
    { k: '5.2', q: 'À la compilation, selon quel type un objet surclassé est-il vu ?', a: 'Selon le type de la <b>variable</b>. Les méthodes propres à la fille sont cachées.' },
    { k: '5.3', q: 'Liaison dynamique : quelle méthode s\'exécute ?', a: 'Celle de la <b>classe réelle de l\'objet</b>, choisie à l\'<b>exécution</b> (en remontant vers les mères si besoin).' },
    { k: '5.3', q: 'Compilateur contre JVM : qui regarde quoi ?', a: 'Le compilateur regarde le <b>type de la variable</b> (la méthode existe-t-elle ?). La JVM regarde l\'<b>objet réel</b> (quelle version exécuter ?).' },
    { k: '5.4', q: 'Le grand avantage du polymorphisme ?', a: 'Ajouter une nouvelle sous-classe <b>sans modifier</b> le code qui manipule la classe mère (ex. <code>Stockage</code>).' },
    { k: '5.5', q: 'À quoi sert le downcasting ?', a: 'À retrouver les méthodes cachées par le surclassement : <code>Rectangle r = (Rectangle) maForme;</code>' },
    { k: '5.5', q: 'Que se passe-t-il si on caste vers un type incompatible ?', a: 'Ça compile, mais l\'exécution lance une <code>ClassCastException</code>. On teste avant avec <code>instanceof</code>.' },
    { k: '5.6', q: 'La recette d\'<code>equals</code> ?', a: '<code>public boolean equals(Object o)</code> : <code>if (!(o instanceof X)) return false;</code>, cast, puis comparer les attributs.' },
    { k: '5.6', q: 'Pourquoi le paramètre d\'<code>equals</code> doit-il être <code>Object</code> ?', a: 'Pour <b>redéfinir</b> la méthode d\'<code>Object</code>. Avec un autre type, c\'est une surcharge et l\'ancienne version reste utilisée.' },
    { k: '5.7', q: 'Les 3 règles des classes abstraites ?', a: '1) Une méthode abstraite rend la classe abstraite. 2) Pas de <code>new</code>. 3) Les filles implémentent toutes les méthodes abstraites, ou restent abstraites.' },
    { k: '5.7', q: 'Écrire le corps d\'une méthode abstraite dans une fille : redéfinir ou implémenter ?', a: '<b>Implémenter</b> : la méthode n\'avait pas encore de corps.' },
    { k: '5.8', q: 'Qu\'est-ce qu\'une interface ?', a: 'Un modèle pur : des méthodes sans corps, aucun attribut d\'instance, seulement des constantes. Une classe l\'<code>implements</code>.' },
    { k: '5.8', q: 'Combien d\'interfaces une classe peut-elle implémenter ?', a: '<b>Plusieurs</b> (<code>implements I1, I2</code>), en plus d\'un seul <code>extends</code>.' },
    { k: '5.8', q: 'Que sont les attributs d\'une interface ?', a: 'Des <b>constantes</b> : automatiquement <code>public static final</code>.' },
    { k: '5.9', q: 'Classe, classe abstraite, interface : niveau d\'implémentation ?', a: 'Classe : complète. Abstraite : partielle (peut avoir un constructeur). Interface : aucune.' },
    { k: '5.10', q: 'Les 3 conditions de <code>clone()</code> ?', a: '<code>x.clone() != x</code>, <code>x.clone().getClass() == x.getClass()</code>, <code>x.clone().equals(x)</code>.' },
    { k: '5.10', q: 'Copie superficielle ou profonde ?', a: 'Superficielle : les attributs objets sont <b>partagés</b>. Profonde : ils sont <b>clonés</b> aussi.' },
    { k: '5.11', q: 'Quels <code>.class</code> pour <code>Voiture</code> avec une classe interne <code>Moteur</code> et une classe anonyme ?', a: '<code>Voiture.class</code>, <code>Voiture$Moteur.class</code>, <code>Voiture$1.class</code>.' },
    { k: '5.11', q: 'Qu\'est-ce qu\'une classe anonyme ?', a: 'Une classe <b>sans nom</b>, écrite au moment du <code>new</code>, qui implémente une interface ou une classe abstraite.' }
  ],

  notions: {

    'ch05-01': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          class Instrument { void jouer() { } }
          class Guitare extends Instrument { void gratter() { } }
          public class Test {
              public static void main(String[] args) {
                  Instrument a = new Guitare();
                  Guitare g = new Instrument();
                  a.jouer();
              }
          }
        `,
        lignes: [6],
        indice: 'Un instrument quelconque est-il forcément une guitare ?',
        expl: H`<i>incompatible types: Instrument cannot be converted to Guitare</i>. Une guitare est un instrument (ligne 5, OK), mais un instrument n'est pas forcément une guitare. Le polymorphisme va de la fille vers la mère.`
      },
      quiz: [
        { q: 'Le polymorphisme permet de…', opts: ['voir un objet sous plusieurs types', 'changer la classe d\'un objet', 'créer plusieurs objets d\'un coup'], a: 0, e: 'L\'objet ne change jamais de classe : on change seulement le type à travers lequel on le regarde.' },
        { q: '<code>class B extends A</code>. Laquelle compile ?', opts: ['<code>A x = new B();</code>', '<code>B x = new A();</code>', 'les deux'], a: 0, e: 'Un <code>B</code> est un <code>A</code>. L\'inverse est faux.' },
        { q: 'Une <code>VoitureElectrique</code> est aussi…', opts: ['une <code>Voiture</code> et un <code>Object</code>', 'seulement une <code>Voiture</code>', 'rien d\'autre'], a: 0, e: 'Toute classe hérite (directement ou non) de <code>Object</code>.' },
        { q: 'Après <code>Voiture v = new VoitureElectrique();</code>, l\'objet est…', opts: ['une <code>VoitureElectrique</code>', 'une <code>Voiture</code> sans batterie', 'converti en <code>Voiture</code>'], a: 0, e: 'Aucune conversion : c\'est toujours une voiture électrique, vue comme une voiture.' }
      ]
    },

    'ch05-02': {
      bug: {
        titre: 'Trouve la ligne refusée par le compilateur.',
        code: H`
          class Instrument { void jouer() { } }
          class Piano extends Instrument { void accorder() { } }
          public class Test {
              public static void main(String[] args) {
                  Instrument i = new Piano();
                  i.jouer();
                  i.accorder();
              }
          }
        `,
        lignes: [7],
        indice: 'Le compilateur regarde le type de la variable i.',
        expl: H`<i>cannot find symbol</i> : <code>i</code> est déclarée <code>Instrument</code>, et <code>accorder()</code> n'existe pas dans <code>Instrument</code>. L'objet est bien un piano, mais la méthode est cachée par le surclassement.`
      },
      quiz: [
        { q: 'Le surclassement (upcasting)…', opts: ['est automatique', 'demande un cast explicite', 'est interdit en Java'], a: 0, e: 'Aller vers la mère est sans risque : aucun cast nécessaire.' },
        { q: 'À la compilation, l\'objet surclassé est vu selon…', opts: ['le type de la variable', 'sa classe réelle', 'la classe <code>Object</code>'], a: 0, e: 'Le compilateur ne connaît que le type déclaré de la variable.' },
        { q: '<code>Voiture v = new VoitureElectrique(); v.getVoltage();</code>', opts: ['erreur de compilation', 'erreur à l\'exécution', 'affiche le voltage'], a: 0, e: '<code>getVoltage()</code> n\'existe pas dans <code>Voiture</code> : refusé dès la compilation.' },
        { q: 'Pourquoi le compilateur ne regarde-t-il pas l\'objet réel ?', code: H`
          Instrument i = new Piano();
          i = new Guitare();
        `, opts: ['la variable peut changer d\'objet pendant l\'exécution', 'il n\'a pas le droit', 'pour aller plus vite'], a: 0, e: 'Le contenu d\'une variable n\'est connu qu\'à l\'exécution.' }
      ]
    },

    'ch05-03': {
      bug: {
        titre: 'Le programme affiche « ... » au lieu de « Miaou ». Quelle ligne est responsable ?',
        aide: 'Il compile sans erreur. Cherche pourquoi la version du chat n\'est pas choisie.',
        code: H`
          class Animal {
              void crier() { System.out.println("..."); }
          }
          class Chat extends Animal {
              void Crier() { System.out.println("Miaou"); }
          }
          public class Test {
              public static void main(String[] args) {
                  Animal a = new Chat();
                  a.crier();
              }
          }
        `,
        lignes: [5],
        indice: 'Java fait la différence entre majuscules et minuscules.',
        expl: H`<code>Crier</code> n'est pas <code>crier</code> : c'est une <strong>nouvelle</strong> méthode, pas une redéfinition. La liaison dynamique ne trouve pas de <code>crier()</code> dans <code>Chat</code> et remonte à <code>Animal</code>. Avec <code>@Override</code> devant, le compilateur aurait signalé l'erreur.`
      },
      quiz: [
        { q: 'La liaison dynamique choisit la méthode…', opts: ['à l\'exécution, selon l\'objet réel', 'à la compilation, selon la variable', 'au hasard'], a: 0, e: 'C\'est pour ça qu\'on parle de liaison « tardive ».' },
        { q: 'Qu\'affiche ce code ?', code: H`
          Point p = new Pointcol(5, 5, (byte) 12);
          p.identifie();
        `, opts: ['Je suis un point colore', 'Je suis un point', 'erreur de compilation'], a: 0, e: 'La variable est un <code>Point</code>, mais l\'objet est un <code>Pointcol</code> qui a redéfini <code>identifie()</code>.' },
        { q: 'Dans <code>Point.affiche()</code>, <code>this.identifie()</code> appelé sur un <code>Pointcol</code> exécute…', opts: ['la version de <code>Pointcol</code>', 'la version de <code>Point</code>, car on est dans <code>Point</code>', 'les deux'], a: 0, e: '<code>this</code> désigne l\'objet réel, un <code>Pointcol</code>.' },
        { q: 'Une classe fille ne redéfinit pas <code>m()</code>. Pour un objet de cette fille, <code>x.m()</code> exécute…', opts: ['la version de la mère', 'rien', 'une erreur'], a: 0, e: 'La JVM remonte la hiérarchie jusqu\'à trouver la méthode.' }
      ]
    },

    'ch05-04': {
      bug: {
        titre: 'Ce programme plante avec une NullPointerException. Quelle ligne corriger ?',
        aide: 'Une seule forme a été ajoutée dans un tableau de 5 cases.',
        code: H`
          abstract class Forme { abstract void afficher(); }
          class Cercle extends Forme { void afficher() { System.out.println("cercle"); } }
          class Stockage {
              private Forme[] liste = new Forme[5];
              private int nb = 0;
              void ajouter(Forme f) { liste[nb] = f; nb++; }
              void afficherTout() {
                  for (int k = 0; k < liste.length; k++)
                      liste[k].afficher();
              }
          }
        `,
        lignes: [8],
        indice: 'Combien de cases contiennent vraiment une forme ?',
        expl: H`La boucle va jusqu'à <code>liste.length</code> (5), mais seule la case 0 est remplie : <code>liste[1]</code> vaut <code>null</code>, et <code>null.afficher()</code> lance l'exception. Il faut s'arrêter à <code>nb</code> : <code>k &lt; nb</code>.`
      },
      quiz: [
        { q: 'On ajoute <code>class Triangle extends Forme</code>. Que faut-il modifier dans <code>Stockage</code> ?', opts: ['rien', 'ajouter un <code>if</code> pour les triangles', 'créer un deuxième tableau'], a: 0, e: 'La liaison dynamique trouve <code>Triangle.afficher()</code> toute seule.' },
        { q: 'Un tableau <code>Forme[]</code> peut contenir…', opts: ['des cercles et des rectangles mélangés', 'seulement des objets <code>Forme</code> exactement', 'seulement une sorte de forme'], a: 0, e: 'Chaque case est une référence de type <code>Forme</code> : n\'importe quelle forme y entre.' },
        { q: 'Le polymorphisme est la 3ᵉ caractéristique de l\'objet, après…', opts: ['l\'encapsulation et l\'héritage', 'les tableaux et les boucles', 'les packages et les exceptions'], a: 0, e: 'Encapsulation, héritage, polymorphisme.' },
        { q: '<code>liste[k].afficher()</code> dans une boucle exécute…', opts: ['la méthode de chaque objet, case par case', 'toujours la méthode de <code>Forme</code>', 'la méthode du premier objet'], a: 0, e: 'Une ligne de code, plusieurs exécutions différentes.' }
      ]
    },

    'ch05-05': {
      bug: {
        titre: 'Ce programme compile mais s\'arrête avec une ClassCastException. Quelle ligne ?',
        code: H`
          abstract class Forme { }
          class Cercle extends Forme { }
          class Rectangle extends Forme { }
          public class Test {
              public static void main(String[] args) {
                  Forme f = new Rectangle();
                  Cercle c = (Cercle) f;
                  System.out.println("ok");
              }
          }
        `,
        lignes: [7],
        indice: 'Quel est le type réel de l\'objet désigné par f ?',
        expl: H`L'objet est un <code>Rectangle</code> : le cast vers <code>Cercle</code> est impossible. Le compilateur l'accepte (une <code>Forme</code> <em>pourrait</em> être un cercle), mais la JVM vérifie et lance <code>ClassCastException</code>. Il fallait tester <code>if (f instanceof Cercle)</code>.`
      },
      quiz: [
        { q: '<code>Forme f = new Rectangle(); Rectangle r = (Rectangle) f;</code>', opts: ['compile et marche', 'compile mais <code>ClassCastException</code>', 'ne compile pas'], a: 0, e: 'L\'objet réel est bien un <code>Rectangle</code>.' },
        { q: '<code>null instanceof Forme</code> vaut…', opts: ['<code>false</code>', '<code>true</code>', 'une <code>NullPointerException</code>'], a: 0, e: '<code>instanceof</code> ne plante jamais sur <code>null</code>.' },
        { q: 'Un <code>Pointcol</code> est-il <code>instanceof Point</code> ?', opts: ['oui', 'non', 'seulement s\'il est casté'], a: 0, e: '<code>instanceof</code> est vrai pour la classe et toutes ses mères.' },
        { q: 'Le cast <code>(Rectangle) f</code>…', opts: ['ne crée aucun objet, il change le point de vue', 'crée une copie de type <code>Rectangle</code>', 'transforme l\'objet en rectangle'], a: 0, e: 'Même objet, nouvelle référence de type <code>Rectangle</code>.' }
      ]
    },

    'ch05-06': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          public class Livre {
              private String titre;
              public boolean equals(Object o) {
                  if (!o instanceof Livre) return false;
                  Livre l = (Livre) o;
                  return titre.equals(l.titre);
              }
          }
        `,
        lignes: [4],
        indice: 'Sur quoi s\'applique le ! en premier ?',
        expl: H`<i>bad operand type Object for unary operator '!'</i>. Le <code>!</code> s'applique d'abord à <code>o</code>, qui n'est pas un booléen. Il faut entourer le test : <code>if (!(o instanceof Livre))</code>.`
      },
      quiz: [
        { q: 'Pour redéfinir <code>equals</code>, le paramètre doit être…', opts: ['<code>Object</code>', 'du type de la classe', 'peu importe'], a: 0, e: 'Sinon c\'est une surcharge, et l\'<code>equals</code> d\'<code>Object</code> reste appelé via une variable <code>Object</code>.' },
        { q: '<code>a == b</code> entre deux objets compare…', opts: ['les références', 'les attributs', 'les <code>toString()</code>'], a: 0, e: 'Vrai seulement si c\'est le même objet.' },
        { q: 'Dans <code>equals</code>, pour comparer deux attributs <code>String</code> on utilise…', opts: ['<code>equals</code>', '<code>==</code>', '<code>compareTo</code> seulement'], a: 0, e: '<code>==</code> comparerait les références des chaînes.' },
        { q: 'À quoi sert <code>@Override</code> devant <code>equals</code> ?', opts: ['le compilateur vérifie qu\'on redéfinit bien', 'il rend la méthode plus rapide', 'il est obligatoire'], a: 0, e: 'Avec <code>equals(Livre l)</code>, il signalerait l\'erreur.' }
      ]
    },

    'ch05-07': {
      bug: {
        titre: 'Trouve la ligne refusée par le compilateur.',
        code: H`
          abstract class Instrument {
              abstract void jouer();
          }
          class Flute extends Instrument {
              void jouer() { System.out.println("fiou"); }
          }
          public class Test {
              public static void main(String[] args) {
                  Instrument a = new Flute();
                  Instrument b = new Instrument();
              }
          }
        `,
        lignes: [10],
        indice: 'Une des classes ne peut pas être instanciée.',
        expl: H`<i>Instrument is abstract; cannot be instantiated</i>. La ligne 9 est correcte : une variable de type abstrait peut désigner un objet d'une classe concrète.`
      },
      quiz: [
        { q: 'Une classe avec une seule méthode abstraite est…', opts: ['abstraite', 'normale', 'une interface'], a: 0, e: 'Règle 1.' },
        { q: '<code>new VoitureDecapotable()</code> (classe abstraite)…', opts: ['ne compile pas', 'crée un objet sans toit', 'compile mais plante'], a: 0, e: 'Règle 2 : une classe abstraite n\'est pas instanciable.' },
        { q: 'Une fille n\'implémente pas toutes les méthodes abstraites de sa mère. Elle doit…', opts: ['être déclarée <code>abstract</code>', 'les laisser vides automatiquement', 'rien, ça compile'], a: 0, e: 'Règle 3.' },
        { q: 'Une classe abstraite peut avoir…', opts: ['des attributs, des méthodes complètes et un constructeur', 'seulement des méthodes abstraites', 'aucun attribut'], a: 0, e: 'Elle est <strong>partiellement</strong> implémentée.' }
      ]
    },

    'ch05-08': {
      bug: {
        titre: 'Trouve la ligne qui empêche la compilation.',
        code: H`
          interface Eclairable {
              void allumer();
          }
          public class Lampe implements Eclairable {
              private boolean allumee;
              void allumer() {
                  allumee = true;
              }
          }
        `,
        lignes: [6],
        indice: 'Dans une interface, une méthode est automatiquement public.',
        expl: H`<i>allumer() in Lampe cannot implement allumer() in Eclairable; attempting to assign weaker access privileges; was public</i>. Les méthodes d'une interface sont <code>public</code> : l'implémentation doit l'être aussi (<code>public void allumer()</code>).`
      },
      quiz: [
        { q: 'Une classe peut implémenter…', opts: ['plusieurs interfaces', 'une seule interface', 'aucune si elle a déjà une mère'], a: 0, e: '<code>class X extends Mere implements I1, I2</code> est correct.' },
        { q: '<code>Demarrable d = new Demarrable();</code>', opts: ['erreur : interface non instanciable', 'crée un objet démarrable', 'compile mais plante'], a: 0, e: 'On instancie une classe qui implémente l\'interface.' },
        { q: '<code>Demarrable d = new Voiture();</code> (Voiture implements Demarrable)', opts: ['compile', 'ne compile pas', 'demande un cast'], a: 0, e: 'Une interface est un type : surclassement vers l\'interface.' },
        { q: 'Un attribut déclaré dans une interface est…', opts: ['une constante <code>public static final</code>', 'un attribut privé de chaque objet', 'interdit'], a: 0, e: 'Il ne peut pas changer.' }
      ]
    },

    'ch05-09': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          class Instrument { }
          class Objet { }
          interface Accordable { void accorder(); }
          public class Guitare extends Instrument, Objet implements Accordable {
              public void accorder() { }
          }
        `,
        lignes: [4],
        indice: 'Combien de classes peut-on mettre après extends ?',
        expl: H`Une seule mère : pas d'héritage multiple de classes en Java (le compilateur attend une <code>{</code> après <code>Instrument</code>). Pour une 2ᵉ capacité, on utilise une <strong>interface</strong>.`
      },
      quiz: [
        { q: 'Laquelle peut avoir un constructeur ?', opts: ['une classe abstraite', 'une interface', 'aucune des deux'], a: 0, e: 'La classe abstraite : ses filles l\'appellent avec <code>super(...)</code>.' },
        { q: 'Des factures, des photos et des tickets doivent pouvoir s\'imprimer. On crée…', opts: ['une interface <code>Imprimable</code>', 'une classe mère <code>Imprimable</code>', 'trois méthodes <code>static</code>'], a: 0, e: 'Une capacité partagée par des classes sans lien.' },
        { q: 'Chats et chiens ont un nom, un âge et <code>manger()</code> commun. On crée…', opts: ['une classe abstraite <code>Animal</code>', 'une interface <code>Animal</code>', 'rien'], a: 0, e: 'Des attributs et du code communs : classe abstraite.' },
        { q: 'Interface : niveau d\'implémentation ?', opts: ['aucun', 'partiel', 'complet'], a: 0, e: 'Classe : complet ; abstraite : partiel ; interface : aucun.' }
      ]
    },

    'ch05-10': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          class Galerie implements Cloneable {
              int charge;
              public Object clone() { Galerie g = new Galerie(); g.charge = charge; return g; }
          }
          public class Test {
              public static void main(String[] args) {
                  Galerie a = new Galerie();
                  Galerie b = a.clone();
              }
          }
        `,
        lignes: [8],
        indice: 'Quel est le type de retour de clone() ?',
        expl: H`<i>incompatible types: Object cannot be converted to Galerie</i>. <code>clone()</code> renvoie un <code>Object</code> : il faut un downcasting, <code>(Galerie) a.clone()</code>.`
      },
      quiz: [
        { q: 'Pour un clone correct, <code>x.clone() == x</code> doit valoir…', opts: ['<code>false</code>', '<code>true</code>', 'peu importe'], a: 0, e: 'Le clone est un <strong>nouvel</strong> objet : <code>x.clone() != x</code>.' },
        { q: '<code>x.clone().equals(x)</code> vaut <code>true</code> seulement si…', opts: ['<code>equals</code> est redéfini', 'on a écrit <code>Cloneable</code>', 'toujours'], a: 0, e: 'Sans redéfinition, <code>equals</code> compare les références.' },
        { q: 'L\'interface <code>Cloneable</code> contient…', opts: ['aucune méthode (c\'est un marqueur)', 'la méthode <code>clone()</code>', 'la méthode <code>copy()</code>'], a: 0, e: '<code>clone()</code> vient d\'<code>Object</code>.' },
        { q: 'La copie partage la même galerie que l\'original. C\'est une copie…', opts: ['superficielle', 'profonde', 'impossible'], a: 0, e: 'Profonde = on clone aussi les attributs objets.' }
      ]
    },

    'ch05-11': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          interface Demarrable { void demarre(); }
          public class Test {
              public static void main(String[] args) {
                  Demarrable d1 = new Demarrable() {
                      public void demarre() { System.out.println("vroum"); }
                  };
                  Demarrable d2 = new Demarrable();
                  d1.demarre();
              }
          }
        `,
        lignes: [7],
        indice: 'Une des deux créations écrit le corps de la méthode, l\'autre non.',
        expl: H`<i>Demarrable is abstract; cannot be instantiated</i>. Ligne 4 : une classe anonyme qui implémente l'interface, c'est permis. Ligne 7 : on essaie d'instancier l'interface elle-même.`
      },
      quiz: [
        { q: 'Une classe <code>Moteur</code> dans <code>Voiture</code> donne le fichier…', opts: ['<code>Voiture$Moteur.class</code>', '<code>Moteur.class</code>', 'aucun fichier'], a: 0, e: '<code>Externe$Interne.class</code>.' },
        { q: 'La première classe anonyme de <code>Voiture</code> donne…', opts: ['<code>Voiture$1.class</code>', '<code>Anonyme.class</code>', '<code>Voiture.tmp</code>'], a: 0, e: 'Un numéro, dans l\'ordre d\'apparition.' },
        { q: 'Les fichiers <code>.class</code> avec un <code>$</code> sont…', opts: ['de vraies classes, à garder', 'des fichiers temporaires', 'des erreurs de compilation'], a: 0, e: 'Sans eux, le programme ne marche plus.' },
        { q: 'Une classe anonyme…', opts: ['implémente une interface ou une classe abstraite au moment du <code>new</code>', 'n\'a pas de méthodes', 'peut être réutilisée par son nom'], a: 0, e: 'Elle n\'a pas de nom : on ne peut l\'utiliser qu\'à cet endroit.' }
      ]
    }
  }
});
