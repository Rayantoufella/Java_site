/* ==========================================================================
   Chapitre 03 — Classes et Objets          (TP associé : TP2)
   Niveau : débutant. Exemples : slides du cours (Voiture, Moteur, Galerie,
   Conducteur, maClio/saClio) ou exemples NOUVEAUX (Livre, Lampe, Thermostat…).
   Jamais Point / Rectangle / Roue (classes du TP2).
   ========================================================================== */
JR.registerChapter({
  id: 'ch03',
  workflow: [
    { t: "Décrire un modèle", d: "Une classe regroupe des attributs et des méthodes. Attributs et variables locales ne vivent pas au même endroit.", n: ["ch03-01", "ch03-02"] },
    { t: "Créer des objets", d: "<code>new</code> réserve la mémoire, le constructeur initialise, le Garbage Collector libère.", n: ["ch03-03", "ch03-04", "ch03-07"] },
    { t: "Copier et comparer", d: "<code>=</code> et <code>==</code> travaillent sur les références ; <code>equals</code> et la copie sur le contenu.", n: ["ch03-05", "ch03-06"] },
    { t: "Parler aux objets", d: "Envoyer des messages, passer des objets en paramètre, désigner l'objet courant avec <code>this</code>.", n: ["ch03-08", "ch03-09", "ch03-10"] },
    { t: "Relier les classes", d: "Association, agrégation ◇ et composition ◆ : qui crée l'objet lié, et combien de temps il vit.", n: ["ch03-11", "ch03-16"] },
    { t: "Protéger et partager", d: "<code>private</code> pour protéger, <code>static</code> pour partager, <code>String</code> pour le texte.", n: ["ch03-12", "ch03-13", "ch03-14", "ch03-15"] }
  ],

  intro: H`
    <p>Dans ce chapitre : écrire une <strong>classe</strong>, créer des <strong>objets</strong>, comprendre ce qui se passe
    en mémoire quand on les copie, les compare, les passe à une méthode, puis relier des classes entre elles.</p>
    <p>Fil rouge : la classe <code>Voiture</code> du cours. Lance les flows animés : c'est là qu'on voit vraiment ce que fait <code>new</code>.</p>
  `,

  notions: [

  /* ======================================================================
     3.1 — Classe = attributs + méthodes
     ====================================================================== */
  {
    id: 'ch03-01',
    court: "Classe = attributs + méthodes",
    resume: "Une classe est un modèle : des attributs (les données) et des méthodes (les actions).",
    essentiel: [
      "Une <strong>classe</strong> est un modèle. <strong>Attributs</strong> = ses données, <strong>méthodes</strong> = ses actions.",
      "À partir d'une classe, on crée autant d'<strong>objets</strong> qu'on veut : c'est l'<strong>instanciation</strong>.",
      "Un fichier par classe : la classe <code>Voiture</code> va dans <code>Voiture.java</code>."
    ],
    titre: 'Classe = attributs + méthodes (et notation UML)',
    motsCles: 'classe attribut methode modele uml selecteur modificateur getter setter instancier fichier',

    definition: H`
      <p>Une classe regroupe :</p>
      <ul>
        <li>des <strong>attributs</strong> : les données (ex. la puissance d'une voiture) ;</li>
        <li>des <strong>méthodes</strong> : les actions (ex. démarrer, accélérer).</li>
      </ul>
      <p>Elle sert de <strong>modèle</strong> : tous les objets créés à partir d'elle ont les mêmes attributs et les mêmes méthodes.</p>
      ${J`
        public class Voiture {                 // exemple du cours
            private int puissance;             // attributs
            private boolean estDemarree;
            private double vitesse;

            public int deQuellePuissance() {   // sélecteur : LIT un attribut
                return puissance;
            }
            public void demarre() {            // modificateur : CHANGE un attribut
                estDemarree = true;
            }
            public void accelere(double v) {   // modificateur
                if (estDemarree) {
                    vitesse = vitesse + v;
                }
            }
        }
      `}
      <p><strong>Deux mots du cours :</strong> un <strong>sélecteur</strong> lit un attribut (on dit aussi <em>getter</em>) ;
      un <strong>modificateur</strong> change un attribut (<em>setter</em>).</p>
      <p><strong>En UML</strong> (le dessin des classes), <code>-</code> veut dire <code>private</code> et <code>+</code> veut dire <code>public</code> :</p>
      <div class="uml">
        <div class="uml-name">Voiture</div>
        <div class="uml-sec">- puissance : int<br>- estDemarree : boolean<br>- vitesse : double</div>
        <div class="uml-sec">+ deQuellePuissance() : int<br>+ demarre()<br>+ accelere(v : double)</div>
      </div>
    `,

    racine: H`
      <h4>Pourquoi des classes ?</h4>
      <p>En C, tu as une <code>struct</code> pour les données et des fonctions à part. N'importe quelle fonction peut modifier
      la <code>struct</code>. Une classe met <strong>ensemble</strong> les données et les actions qui les utilisent :
      c'est la voiture elle-même qui sait comment accélérer.</p>
      <h4>Pourquoi un fichier par classe ?</h4>
      <p>Pour que Java retrouve la classe <code>Voiture</code> en cherchant simplement le fichier <code>Voiture.java</code> (2.1).</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Une classe, deux objets',
        code: H`
          Voiture v1 = new Voiture();
          Voiture v2 = new Voiture();
          v1.demarre();
          v1.accelere(50);
        `,
        steps: [
          { l: 1, pile: { main: [['v1', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '0'], ['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`<code>new Voiture()</code> crée un objet en suivant le modèle : il a les 3 attributs de la classe.` },
          { l: 2, pile: { main: [['v1', '@1'], ['v2', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '0'], ['estDemarree', 'false'], ['vitesse', '0.0']] }, { id: '2', type: 'Voiture', champs: [['puissance', '0'], ['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`Un deuxième objet, créé avec le <strong>même modèle</strong>. Il a ses propres attributs.` },
          { l: 3, pile: { main: [['v1', '@1'], ['v2', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '0'], ['estDemarree', 'true'], ['vitesse', '0.0']] }, { id: '2', type: 'Voiture', champs: [['puissance', '0'], ['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`On démarre <code>v1</code> seulement. <code>v2</code> ne bouge pas.` },
          { l: 4, pile: { main: [['v1', '@1'], ['v2', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '0'], ['estDemarree', 'true'], ['vitesse', '50.0']] }, { id: '2', type: 'Voiture', champs: [['puissance', '0'], ['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`<code>v1</code> accélère. Chaque objet garde ses propres valeurs.` }
        ]
      })}
    `,

    code: H`
      ${J`
        // Fichier Voiture.java : la classe (voir Définition)

        // Fichier TestMaVoiture.java : une autre classe, avec main, pour utiliser Voiture
        public class TestMaVoiture {
            public static void main(String[] argv) {
                Voiture maVoiture = new Voiture();
                maVoiture.demarre();
                maVoiture.accelere(30);
                System.out.println(maVoiture.deQuellePuissance());
            }
        }
      `}
      ${O`
        $ javac Voiture.java TestMaVoiture.java
        $ java TestMaVoiture
      `}
    `,

    tp: H`
      <p><strong>TP2 §I.1</strong> : tu écriras ta première classe (attributs + méthodes get/set) dans son propre fichier,
      puis une classe de test avec <code>main</code>.</p>
      <p><strong>À observer :</strong> les deux fichiers <code>.class</code> créés par <code>javac</code>.</p>
    `,

    exercice: H`
      ${EX(H`<p>Dans cette classe, quels sont les attributs ? Quelle méthode est un sélecteur ? Laquelle est un modificateur ?</p>${J`
          public class Lampe {
              private boolean allumee;
              private int puissanceWatts;
              public void allumer() { allumee = true; }
              public boolean estAllumee() { return allumee; }
          }
        `}`,
        H`<p>Attributs : <code>allumee</code>, <code>puissanceWatts</code>. Sélecteur : <code>estAllumee()</code> (lit). Modificateur : <code>allumer()</code> (change).</p>`)}
      ${EX(H`<p>Écris une classe <code>Livre</code> avec deux attributs privés <code>titre</code> (String) et <code>nbPages</code> (int),
        et un sélecteur <code>getNbPages()</code>. Dans quel fichier la mets-tu ?</p>`,
        H`${J`
          // Fichier Livre.java
          public class Livre {
              private String titre;
              private int nbPages;

              public int getNbPages() {
                  return nbPages;
              }
          }
        `}`)}
    `,

    prerequis: H`<p><a href="#ch02-09">2.9</a> — méthode d'instance ; <a href="#ch02-02">2.2</a> — objet dans le tas.</p>`
  },

  /* ======================================================================
     3.2 — Attribut vs variable locale
     ====================================================================== */
  {
    id: 'ch03-02',
    court: "Attribut vs variable locale",
    resume: "Un attribut vit dans l'objet et sert à toutes les méthodes ; une variable locale n'existe que dans son bloc.",
    essentiel: [
      "<strong>Attribut</strong> : déclaré dans la classe, visible dans <strong>toutes</strong> ses méthodes, vit aussi longtemps que l'objet.",
      "<strong>Variable locale</strong> : déclarée dans une méthode, n'existe que dans son bloc <code>{ }</code>.",
      "Un attribut a une valeur par défaut (<code>0</code>, <code>false</code>, <code>null</code>) ; une variable locale non."
    ],
    titre: 'Attribut vs variable locale',
    motsCles: 'attribut variable locale portee bloc visible valeur par defaut',

    definition: H`
      <div class="table-wrap"><table>
        <tr><th></th><th>Attribut</th><th>Variable locale</th></tr>
        <tr><td>Déclaré où ?</td><td>dans la classe, hors des méthodes</td><td>dans une méthode ou un bloc</td></tr>
        <tr><td>Visible où ?</td><td>dans toutes les méthodes de la classe</td><td>seulement dans son bloc <code>{ }</code></td></tr>
        <tr><td>Rangé où ?</td><td>dans l'objet (tas)</td><td>dans la pile</td></tr>
        <tr><td>Dure combien de temps ?</td><td>autant que l'objet</td><td>jusqu'à la fin du bloc</td></tr>
        <tr><td>Valeur au départ</td><td>0, false ou null automatiquement</td><td>aucune : il faut l'initialiser</td></tr>
      </table></div>
    `,

    racine: H`
      <h4>Pourquoi deux sortes de variables ?</h4>
      <p>Un <strong>attribut</strong> décrit l'objet : la vitesse d'une voiture doit être retenue entre deux appels de méthode.
      Une <strong>variable locale</strong> est un brouillon : elle sert pendant un calcul, puis on n'en a plus besoin.</p>
      <p>Le cours dit que les attributs sont comme des « variables globales de la classe » : toutes les méthodes de la classe les voient.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Une variable locale disparaît, l\'attribut reste (exemple du cours)',
        code: H`
          // dans la classe Voiture :
          public void accelere(double v) {
              if (estDemarree) {
                  double avecTolerance;
                  avecTolerance = v + 25;
                  vitesse = vitesse + avecTolerance;
              }
          }
          // dans main :
          Voiture maVoiture = new Voiture();
          maVoiture.demarre();
          maVoiture.accelere(10);
        `,
        steps: [
          { l: 10, pile: { main: [['maVoiture', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`L'objet est créé avec ses attributs, rangés <strong>dans l'objet</strong>.` },
          { l: 11, pile: { main: [['maVoiture', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '0.0']] }],
            note: H`<code>demarre()</code> change l'attribut <code>estDemarree</code>.` },
          { l: [12, 2], pile: { main: [['maVoiture', '@1']], accelere: [['this', '@1'], ['v', '10.0']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '0.0']] }],
            note: H`Appel de <code>accelere(10)</code> : une zone s'ouvre dans la pile avec le paramètre <code>v</code>.` },
          { l: 4, pile: { main: [['maVoiture', '@1']], accelere: [['this', '@1'], ['v', '10.0'], ['avecTolerance', '?']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '0.0']] }],
            note: H`<code>avecTolerance</code> est une <strong>variable locale</strong> : elle est dans la pile, pas dans l'objet.` },
          { l: 5, pile: { main: [['maVoiture', '@1']], accelere: [['this', '@1'], ['v', '10.0'], ['avecTolerance', '35.0']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '0.0']] }],
            note: H`avecTolerance = 10 + 25 = 35.` },
          { l: 6, pile: { main: [['maVoiture', '@1']], accelere: [['this', '@1'], ['v', '10.0'], ['avecTolerance', '35.0']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '35.0']] }],
            note: H`L'<strong>attribut</strong> <code>vitesse</code> change, dans l'objet.` },
          { l: 12, pile: { main: [['maVoiture', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '35.0']] }],
            note: H`Fin de la méthode : <code>v</code> et <code>avecTolerance</code> ont disparu. L'attribut <code>vitesse</code>, lui, est resté dans l'objet.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Voiture {
            private double vitesse;              // attribut : visible partout dans la classe

            public void accelere(double v) {
                double avecTolerance = v + 25;   // variable locale
                vitesse = vitesse + avecTolerance;
            }
            public void freine() {
                vitesse = 0;                     // OK : attribut
                avecTolerance = 0;               // ✗ erreur : cannot find symbol (variable d'une autre méthode)
            }
        }
      `}
    `,

    tp: H`
      <p><strong>TP2 §I.2</strong> : tu ajouteras des méthodes qui travaillent sur les attributs.</p>
      <p><strong>À observer :</strong> dans chaque méthode, ce qui est un attribut et ce qui est une variable locale.</p>
    `,

    exercice: H`
      ${EX(H`<p>Ce code compile-t-il ? Pourquoi ?</p>${J`
          public class Compteur {
              private int total;
              public void ajouter(int n) {
                  int ancien = total;
                  total = ancien + n;
              }
              public int precedent() {
                  return ancien;
              }
          }
        `}`,
        H`<p>Non. <code>ancien</code> est une variable locale de <code>ajouter</code> : elle n'existe pas dans <code>precedent()</code>.
          Si on veut la garder, il faut en faire un <strong>attribut</strong>.</p>`)}
      ${EX(H`<p>Dans la classe <code>Compteur</code>, l'attribut <code>total</code> n'est jamais initialisé. Quelle est sa valeur au départ ?</p>`,
        H`<p><code>0</code>. Un attribut reçoit automatiquement une valeur par défaut (0, false ou null).</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-03">2.3</a> — variables et portée ; <a href="#ch03-01">3.1</a> — la classe.</p>`
  },

  /* ======================================================================
     3.3 — Objet = instance
     ====================================================================== */
  {
    id: 'ch03-03',
    court: "Objet = instance",
    resume: "Un objet a un état (ses valeurs), et on le manipule par sa référence.",
    essentiel: [
      "Un objet est une <strong>instance</strong> d'une seule classe.",
      "L'<strong>état</strong> d'un objet = les valeurs de ses attributs. Chaque objet a son propre état.",
      "On manipule toujours un objet par sa <strong>référence</strong> (un pointeur caché)."
    ],
    titre: 'Objet = instance (état, identité, référence)',
    motsCles: 'objet instance etat reference identite getclass instanceof partie statique dynamique',

    definition: H`
      <ul>
        <li><strong>Instance</strong> : un objet créé à partir d'une classe. On dit indifféremment instance, objet ou référence.</li>
        <li><strong>État</strong> : les valeurs de ses attributs à un moment donné.</li>
        <li><strong>Référence</strong> : l'adresse de l'objet. C'est ce que contient la variable.</li>
      </ul>
      <p>Le cours sépare deux parties dans un objet :</p>
      <ul>
        <li><strong>partie « statique »</strong> : les méthodes. Elles sont les mêmes pour tous les objets de la classe ;</li>
        <li><strong>partie « dynamique »</strong> : les attributs. Chaque objet a son propre exemplaire, qui change pendant sa vie.</li>
      </ul>
    `,

    racine: H`
      <h4>Pourquoi passer par une référence ?</h4>
      <p>Les objets sont dans le tas (2.2). La variable ne contient que leur adresse. C'est comme un pointeur en C, mais
      <strong>caché</strong> : pas de <code>*</code>, pas de <code>&amp;</code>, pas de calcul d'adresse. On ne peut donc pas
      pointer n'importe où par erreur.</p>
      <h4>Pourquoi les méthodes ne sont pas copiées dans chaque objet</h4>
      <p>Le code de <code>demarre()</code> est le même pour toutes les voitures : il est rangé une seule fois, avec la classe.
      Chaque objet ne stocke que ses valeurs.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Deux instances, deux états',
        code: H`
          Voiture maClio = new Voiture();
          Voiture taClio = new Voiture();
          maClio.demarre();
          maClio.accelere(30);
          System.out.println(maClio);
          System.out.println(maClio instanceof Voiture);
        `,
        steps: [
          { l: 1, pile: { main: [['maClio', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`<code>maClio</code> est une instance de <code>Voiture</code>.` },
          { l: 2, pile: { main: [['maClio', '@1'], ['taClio', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`Une autre instance. Pour l'instant, les deux ont le même état.` },
          { l: [3, 4], pile: { main: [['maClio', '@1'], ['taClio', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '30.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`L'état de <code>maClio</code> change. Celui de <code>taClio</code> reste le même.` },
          { l: 5, pile: { main: [['maClio', '@1'], ['taClio', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '30.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }], out: 'Voiture@1b6d3586',
            note: H`Afficher un objet affiche son <strong>type</strong> et un code lié à sa place en mémoire (le nombre change à chaque exécution).` },
          { l: 6, pile: { main: [['maClio', '@1'], ['taClio', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '30.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }], out: 'true',
            note: H`<code>instanceof</code> teste si un objet est d'un certain type.` }
        ]
      })}
    `,

    code: H`
      ${J`
        Voiture maVoiture = new Voiture();

        System.out.println(maVoiture);                   // Voiture@119c082 (type@code)
        Class c = maVoiture.getClass();                  // récupère la classe de l'objet
        System.out.println(c.getName());                 // Voiture

        if (maVoiture instanceof Voiture) { … }          // vrai
        if (maVoiture.getClass() == Voiture.class) { … } // vrai aussi
      `}
    `,

    tp: H`
      <p><strong>TP2 §I.1</strong> : tu créeras un objet, tu lui donneras des valeurs, puis tu les afficheras.</p>
      <p><strong>À essayer :</strong> affiche directement l'objet avec <code>println</code> et regarde ce qui s'affiche (on verra au §III du TP comment changer ça).</p>
    `,

    exercice: H`
      ${EX(H`<p>Combien d'objets <code>Voiture</code> existent après ce code ?</p>${J`
          Voiture a = new Voiture();
          Voiture b = new Voiture();
          Voiture c = a;
        `}`,
        H`<p><strong>2</strong>. Il y a 3 variables, mais seulement 2 <code>new</code>. <code>c</code> pointe vers le même objet que <code>a</code>.</p>`)}
      ${EX(H`<p>Vrai ou faux : chaque objet <code>Voiture</code> contient une copie du code de la méthode <code>demarre()</code>.</p>`,
        H`<p><strong>Faux.</strong> Le code des méthodes est rangé une seule fois, avec la classe. Chaque objet ne contient que ses attributs.</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-02">2.2</a> — pile, tas, référence ; <a href="#ch03-01">3.1</a> — la classe.</p>`
  },

  /* ======================================================================
     3.4 — Cycle de vie d'un objet
     ====================================================================== */
  {
    id: 'ch03-04',
    court: "Cycle de vie d'un objet",
    resume: "Déclaration (null) → création (new) → utilisation → destruction (Garbage Collector).",
    essentiel: [
      "Déclarer une variable ne crée <strong>pas</strong> d'objet. Utiliser une variable qui vaut <code>null</code> → <code>NullPointerException</code>.",
      "<code>new</code> réserve la mémoire, initialise les attributs, appelle le constructeur, puis renvoie la référence.",
      "Quand plus aucune variable ne pointe vers l'objet, le <strong>Garbage Collector</strong> le supprime (on ne sait pas quand)."
    ],
    titre: 'Cycle de vie d\'un objet',
    motsCles: 'cycle de vie null new creation destruction garbage collector ramasse-miettes nullpointerexception finalize system.gc',

    definition: H`
      <p>La vie d'un objet a 4 étapes (cours) :</p>
      <ol>
        <li><strong>Déclaration</strong> : <code>Voiture maVoiture;</code> — juste une variable, pas encore d'objet.</li>
        <li><strong>Création</strong> : <code>maVoiture = new Voiture();</code> — l'objet est créé dans le tas.</li>
        <li><strong>Utilisation</strong> : on appelle ses méthodes, on change son état.</li>
        <li><strong>Destruction</strong> : quand plus personne ne pointe vers lui, la mémoire est récupérée.</li>
      </ol>
      <p><code>null</code> est un mot réservé qui veut dire « aucun objet ».</p>
    `,

    racine: H`
      <h4>Pourquoi Java détruit les objets tout seul</h4>
      <p>En C, oublier un <code>free</code> fait perdre de la mémoire, et faire <code>free</code> deux fois fait planter le
      programme. En Java, c'est le <strong>Garbage Collector</strong> (ramasse-miettes) qui s'en occupe : il supprime les
      objets que plus aucune variable ne désigne.</p>
      <h4>Quand un objet devient « ramassable »</h4>
      <ul>
        <li>quand plus aucune variable ne le référence ;</li>
        <li>quand le bloc où était sa seule variable se termine ;</li>
        <li>quand sa variable reçoit <code>null</code>.</li>
      </ul>
      <p>Le ramasse-miettes passe <strong>quand il veut</strong>. <code>System.gc()</code> lui demande de passer, sans garantie.</p>
      ${CALL('warn', 'finalize()', H`<p>Le cours présente <code>protected void finalize()</code>, appelée juste avant la suppression.
        Elle est <strong>dépréciée</strong> : on ne sait pas quand (ni si) elle sera appelée. Comme le conseille le cours,
        préfère écrire ta propre méthode (ex. <code>detruit()</code>) et l'appeler toi-même.</p>`)}
    `,

    schema: H`
      ${FLOW({
        titre: 'Les 4 étapes de la vie d\'un objet',
        sens: 'h',
        noeuds: [
          { t: 'Déclaration', s: 'Voiture v = null;', note: H`Une variable existe, mais aucun objet.` },
          { t: 'Création', s: 'v = new Voiture();', via: 'new', note: H`L'objet est créé dans le tas, ses attributs sont initialisés.` },
          { t: 'Utilisation', s: 'v.demarre();', via: 'messages', note: H`On appelle ses méthodes, son état change.` },
          { t: 'Destruction', s: 'plus aucune référence', via: 'v = null', kind: 'out', note: H`Plus personne ne pointe vers lui : le Garbage Collector récupère la mémoire.` }
        ]
      })}
      ${TRACE({
        titre: 'De la déclaration au NullPointerException',
        code: H`
          Voiture maVoiture = null;
          maVoiture = new Voiture();
          maVoiture.demarre();
          maVoiture = null;
          System.gc();
          maVoiture.demarre();
        `,
        steps: [
          { l: 1, pile: { main: [['maVoiture', 'null']] }, note: H`<strong>Déclaration</strong> : la variable vaut <code>null</code>. Aucun objet n'existe.` },
          { l: 2, pile: { main: [['maVoiture', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`<strong>Création</strong> : <code>new</code> réserve la mémoire, initialise les attributs, puis renvoie la référence.` },
          { l: 3, pile: { main: [['maVoiture', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '0.0']] }],
            note: H`<strong>Utilisation</strong> : on envoie un message à l'objet.` },
          { l: 4, pile: { main: [['maVoiture', 'null']] }, tas: [{ id: '1', type: 'Voiture', gc: true, champs: [['estDemarree', 'true'], ['vitesse', '0.0']] }],
            note: H`Plus aucune flèche vers l'objet : il est perdu pour le programme. Le Garbage Collector pourra le supprimer.` },
          { l: 5, pile: { main: [['maVoiture', 'null']] },
            note: H`<code>System.gc()</code> <em>demande</em> au ramasse-miettes de passer. Ici, l'objet est supprimé.` },
          { l: 6, pile: { main: [['maVoiture', 'null']] }, out: 'Exception in thread "main" java.lang.NullPointerException',
            note: H`On appelle une méthode sur <code>null</code> : il n'y a aucun objet à qui envoyer le message. Le programme s'arrête.` }
        ]
      })}
    `,

    code: H`
      ${J`
        Voiture maVoiture = new Voiture();
        maVoiture.demarre();

        maVoiture = null;                  // l'objet n'est plus référencé

        if (maVoiture != null) {           // toujours tester avant d'utiliser
            maVoiture.demarre();
        }
      `}
    `,

    tp: H`
      <p><strong>TP2 §I.1 question 2</strong> : tu essaieras d'appeler une méthode sur un objet avant de l'avoir créé avec <code>new</code>.</p>
      <p><strong>À observer :</strong> est-ce une erreur de compilation ou une erreur à l'exécution ? Que dit le message ?</p>
    `,

    exercice: H`
      ${EX(H`<p>Que se passe-t-il ?</p>${J`
          Voiture v = null;
          v.accelere(10);
        `}`,
        H`<p>Le programme compile, mais s'arrête à l'exécution avec <code>NullPointerException</code> : <code>v</code> ne désigne aucun objet.</p>`)}
      ${EX(H`<p>Après ces lignes, quel objet peut être supprimé par le Garbage Collector ?</p>${J`
          Voiture a = new Voiture();   // objet A
          Voiture b = new Voiture();   // objet B
          a = b;
        `}`,
        H`<p>L'objet <strong>A</strong> : plus aucune variable ne pointe vers lui (<code>a</code> et <code>b</code> pointent toutes les deux vers B).</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-02">2.2</a> — le tas ; <a href="#ch03-03">3.3</a> — référence.</p>`
  },

  /* ======================================================================
     3.5 — Affectation et comparaison d'objets
     ====================================================================== */
  {
    id: 'ch03-05',
    court: "Affecter et comparer des objets",
    resume: "a = b : deux noms pour le même objet. a == b : est-ce le même objet ?",
    essentiel: [
      "<code>a = b</code> copie la <strong>référence</strong> : une modification faite via <code>a</code> se voit via <code>b</code>.",
      "<code>a == b</code> compare les <strong>références</strong>, pas les attributs.",
      "Deux objets avec les mêmes valeurs restent différents pour <code>==</code> (<code>maClio != saClio</code>)."
    ],
    titre: 'Affectation et comparaison d\'objets',
    motsCles: 'affectation comparaison == reference objet maclio saclio identique',

    definition: H`
      <ul>
        <li><strong>Affecter</strong> : <code>a = b</code> → <code>a</code> désigne maintenant <strong>le même objet</strong> que <code>b</code>.</li>
        <li><strong>Comparer</strong> : <code>a == b</code> est vrai seulement si <code>a</code> et <code>b</code> désignent <strong>le même objet</strong>.</li>
      </ul>
      <div class="table-wrap"><table>
        <tr><th></th><th>Primitif (<code>int</code>)</th><th>Objet (<code>Voiture</code>)</th></tr>
        <tr><td><code>a = b</code></td><td>copie la valeur</td><td>copie la référence (même objet)</td></tr>
        <tr><td><code>a == b</code></td><td>mêmes valeurs ?</td><td>même objet ?</td></tr>
      </table></div>
    `,

    racine: H`
      <h4>Pourquoi ce comportement ?</h4>
      <p>La variable ne contient qu'une référence (3.3). <code>=</code> et <code>==</code> travaillent sur ce que contient la
      variable : donc sur la référence. C'est la même règle qu'avec les <code>int</code> (2.6), mais appliquée à des adresses.</p>
      <p>Le cours insiste : <code>==</code> et <code>!=</code> entre objets « ne concernent que les références et non les attributs ».
      Pour comparer les attributs, il faut <code>equals</code> (3.6).</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'maClio, saClio et une copie de référence',
        code: H`
          Voiture maClio = new Voiture();
          Voiture saClio = new Voiture();
          System.out.println(maClio == saClio);
          Voiture memeClio = maClio;
          System.out.println(maClio == memeClio);
          memeClio.demarre();
        `,
        steps: [
          { l: 1, pile: { main: [['maClio', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }], note: H`Premier objet.` },
          { l: 2, pile: { main: [['maClio', '@1'], ['saClio', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`Deuxième objet, avec <strong>exactement le même état</strong>.` },
          { l: 3, pile: { main: [['maClio', '@1'], ['saClio', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }], out: 'false',
            note: H`<code>==</code> compare les flèches : elles vont vers deux objets différents → <code>false</code>, même si les valeurs sont identiques.` },
          { l: 4, pile: { main: [['maClio', '@1'], ['saClio', '@2'], ['memeClio', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`<code>memeClio = maClio</code> copie la référence. Aucun nouvel objet.` },
          { l: 5, pile: { main: [['maClio', '@1'], ['saClio', '@2'], ['memeClio', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }], out: 'true',
            note: H`Même objet → <code>true</code>.` },
          { l: 6, pile: { main: [['maClio', '@1'], ['saClio', '@2'], ['memeClio', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '0.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`On démarre via <code>memeClio</code>… et <code>maClio</code> est démarrée aussi : c'est le même objet.` }
        ]
      })}
    `,

    code: H`
      ${J`
        // Exemple du cours (slide 9)
        Voiture maVoiture = new Voiture();
        Voiture maVoitureCopie = null;

        if (maVoitureCopie == null) {        // test sur la référence
            maVoitureCopie = maVoiture;      // même référence que maVoiture
        }
        maVoitureCopie.demarre();            // maVoiture est démarrée aussi
      `}
    `,

    tp: H`
      <p><strong>TP2 §I.3</strong> : tu compareras deux objets qui ont les mêmes valeurs, puis deux variables qui désignent le même objet.</p>
      <p><strong>À faire :</strong> avant de lancer, prédis chaque résultat avec ce flow.</p>
    `,

    exercice: H`
      ${EX(H`<p>Qu'affiche ce code ?</p>${J`
          Voiture a = new Voiture();
          Voiture b = new Voiture();
          Voiture c = b;
          System.out.println(a == b);
          System.out.println(b == c);
        `}`,
        H`<p><code>false</code> (deux objets) puis <code>true</code> (même objet).</p>`)}
      ${EX(H`<p>Après <code>Voiture x = new Voiture(); Voiture y = x; y.accelere(40);</code> (voiture démarrée), quelle est la vitesse de <code>x</code> ?</p>`,
        H`<p>40 (s'il était démarré). <code>x</code> et <code>y</code> désignent le même objet.</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-06">2.6</a> — affectation et comparaison des primitifs ; <a href="#ch03-03">3.3</a> — référence.</p>`
  },

  /* ======================================================================
     3.6 — clone() et equals()
     ====================================================================== */
  {
    id: 'ch03-06',
    court: "clone() et equals()",
    resume: "Faire une vraie copie d'un objet, et comparer son contenu avec equals.",
    essentiel: [
      "Pour avoir <strong>deux objets distincts</strong> avec les mêmes valeurs, il faut une vraie copie (<code>clone()</code> ou une méthode de copie).",
      "<code>equals</code> compare le <strong>contenu</strong>… à condition que la classe l'ait écrit. Sinon il fait comme <code>==</code>.",
      "Pour comparer deux <code>String</code> : toujours <code>equals</code>."
    ],
    titre: 'Recopier avec clone() et comparer avec equals()',
    motsCles: 'clone copie equals comparer contenu attributs object',

    definition: H`
      <ul>
        <li><strong>Recopier</strong> (cours : <code>clone()</code>) : créer un <strong>nouvel objet</strong> avec les mêmes valeurs.
            Modifier l'un ne modifie pas l'autre.</li>
        <li><strong>Comparer le contenu</strong> : <code>a.equals(b)</code> renvoie <code>true</code> si <code>a</code> et <code>b</code>
            peuvent être considérés comme identiques au vu de leurs attributs.</li>
      </ul>
    `,

    racine: H`
      <h4>Pourquoi ne pas utiliser <code>=</code> et <code>==</code> ?</h4>
      <p>Parce qu'ils travaillent sur les références (3.5). <code>=</code> ne crée pas d'objet, <code>==</code> ne regarde pas les attributs.</p>
      <h4>Pourquoi <code>equals</code> doit être écrit par toi</h4>
      <p>Toute classe a déjà une méthode <code>equals</code> (elle vient de la classe <code>Object</code>, chapitre 4). Mais par défaut,
      elle fait la même chose que <code>==</code> : Java ne peut pas deviner quels attributs comptent pour dire que deux objets
      sont « égaux ». C'est à toi de l'écrire (on dit <strong>redéfinir</strong>).</p>
      <h4>Et <code>clone()</code> ?</h4>
      <p>Pour utiliser <code>clone()</code>, la classe doit respecter des règles qu'on verra au chapitre 5 (interface <code>Cloneable</code>).
      En attendant, le plus simple est d'écrire une méthode qui crée une copie.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Partager, copier, comparer',
        code: H`
          Livre a = new Livre("Java", 300);
          Livre b = a;
          Livre c = a.copie();
          System.out.println(a == c);
          System.out.println(a.equals(c));
          c.setPages(500);
          System.out.println(a.getPages());
        `,
        steps: [
          { l: 1, pile: { main: [['a', '@1']] }, tas: [{ id: '1', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '300']] }], note: H`Un livre.` },
          { l: 2, pile: { main: [['a', '@1'], ['b', '@1']] }, tas: [{ id: '1', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '300']] }],
            note: H`<code>b = a</code> : <strong>pas</strong> de copie, juste une deuxième flèche.` },
          { l: 3, pile: { main: [['a', '@1'], ['b', '@1'], ['c', '@2']] }, tas: [{ id: '1', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '300']] }, { id: '2', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '300']] }],
            note: H`<code>copie()</code> crée un <strong>nouvel objet</strong> avec les mêmes valeurs.` },
          { l: 4, pile: { main: [['a', '@1'], ['b', '@1'], ['c', '@2']] }, tas: [{ id: '1', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '300']] }, { id: '2', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '300']] }], out: 'false',
            note: H`<code>a == c</code> : deux objets différents → <code>false</code>.` },
          { l: 5, pile: { main: [['a', '@1'], ['b', '@1'], ['c', '@2']] }, tas: [{ id: '1', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '300']] }, { id: '2', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '300']] }], out: 'true',
            note: H`<code>equals</code> (écrit dans <code>Livre</code>) compare titre et pages → <code>true</code>.` },
          { l: 6, pile: { main: [['a', '@1'], ['b', '@1'], ['c', '@2']] }, tas: [{ id: '1', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '300']] }, { id: '2', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '500']] }],
            note: H`On modifie la copie…` },
          { l: 7, pile: { main: [['a', '@1'], ['b', '@1'], ['c', '@2']] }, tas: [{ id: '1', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '300']] }, { id: '2', type: 'Livre', champs: [['titre', '"Java"'], ['pages', '500']] }], out: '300',
            note: H`…l'original n'a pas changé : ce sont deux objets distincts.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Livre {
            private String titre;
            private int pages;

            public Livre(String titre, int pages) { this.titre = titre; this.pages = pages; }
            public int getPages() { return pages; }
            public void setPages(int p) { pages = p; }

            public Livre copie() {                    // vraie copie : un NOUVEL objet
                return new Livre(titre, pages);
            }

            public boolean equals(Object o) {         // comparer le CONTENU
                if (!(o instanceof Livre)) return false;
                Livre autre = (Livre) o;              // « o est un Livre » (détails au chapitre 5)
                return titre.equals(autre.titre) && pages == autre.pages;
            }
        }
      `}
    `,

    tp: H`
      <p><strong>TP2 §I.3</strong> : tu testeras <code>equals</code> avant et après l'avoir écrite toi-même dans ta classe.</p>
      <p><strong>À observer :</strong> le résultat change-t-il ? Pourquoi ?</p>
    `,

    exercice: H`
      ${EX(H`<p>La classe <code>Lampe</code> n'a pas de méthode <code>equals</code> écrite. Qu'affiche ce code ?</p>${J`
          Lampe l1 = new Lampe();
          Lampe l2 = new Lampe();
          System.out.println(l1.equals(l2));
        `}`,
        H`<p><code>false</code>. Sans <code>equals</code> écrite dans <code>Lampe</code>, c'est celle par défaut qui est utilisée : elle compare les références, comme <code>==</code>.</p>`)}
      ${EX(H`<p>Écris une méthode <code>copie()</code> pour une classe <code>Etudiant</code> qui a un attribut <code>nom</code> (String) et <code>note</code> (double), avec un constructeur <code>Etudiant(String nom, double note)</code>.</p>`,
        H`${J`
          public Etudiant copie() {
              return new Etudiant(nom, note);
          }
        `}`)}
    `,

    prerequis: H`<p><a href="#ch03-05">3.5</a> — <code>=</code> et <code>==</code> sur les objets.</p>`
  },

  /* ======================================================================
     3.7 — Constructeurs
     ====================================================================== */
  {
    id: 'ch03-07',
    court: "Constructeurs",
    resume: "Le constructeur initialise l'objet au moment du new.",
    essentiel: [
      "Un constructeur a <strong>le même nom que la classe</strong> et <strong>pas de type de retour</strong> (même pas <code>void</code>).",
      "Sans constructeur écrit, Java en fournit un sans paramètre. <strong>Dès que tu en écris un, il disparaît.</strong>",
      "<code>this(...)</code> appelle un autre constructeur de la même classe, en <strong>toute première ligne</strong>."
    ],
    titre: 'Constructeurs (par défaut, avec paramètres, multiples, this(...))',
    motsCles: 'constructeur new par defaut parametre surcharge this() initialiser',

    definition: H`
      <p>Un <strong>constructeur</strong> est une méthode spéciale appelée par <code>new</code>. Son rôle : donner leurs premières valeurs aux attributs.</p>
      ${J`
        public class Voiture {
            private int puissance;
            private boolean estDemarree;
            private double vitesse;

            public Voiture() {              // constructeur sans paramètre
                puissance = 4;
                estDemarree = false;
                vitesse = 0;
            }
            public Voiture(int p) {         // constructeur avec un paramètre
                puissance = p;
                estDemarree = false;
                vitesse = 0;
            }
        }
        Voiture a = new Voiture();          // appelle Voiture()
        Voiture b = new Voiture(7);         // appelle Voiture(int) : une voiture de 7 CV
      `}
      <p>Plusieurs constructeurs avec des paramètres différents = <strong>surcharge</strong> (2.10).</p>
    `,

    racine: H`
      <h4>Pourquoi un constructeur ?</h4>
      <p>Pour qu'un objet soit <strong>prêt à l'emploi</strong> dès sa création : une voiture doit avoir une puissance dès le départ,
      pas « plus tard, si on y pense ».</p>
      <h4>Le constructeur par défaut</h4>
      <p>Si la classe n'a <strong>aucun</strong> constructeur, Java en ajoute un, sans paramètre, qui ne fait rien de spécial.
      Mais si tu écris <code>Voiture(int p)</code>, Java considère que tu veux contrôler la création : il n'ajoute plus rien.
      <code>new Voiture()</code> devient alors une erreur, sauf si tu écris aussi <code>Voiture()</code>.</p>
      <h4><code>this(...)</code> : éviter de répéter le code</h4>
      <p>Un constructeur peut en appeler un autre de la même classe avec <code>this(...)</code>. Règle : c'est obligatoirement
      la <strong>première instruction</strong>. C'est le seul cas où on appelle un constructeur soi-même.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Ce que fait new Voiture(7)',
        sens: 'v',
        noeuds: [
          { t: 'new Voiture(7)', s: 'dans ton code', note: H`Tu demandes un nouvel objet <code>Voiture</code>.` },
          { t: '1. Réserver la mémoire', s: 'dans le tas', kind: 'jvm', note: H`La JVM réserve la place pour les attributs de l'objet.` },
          { t: '2. Valeurs par défaut', s: 'puissance = 0, estDemarree = false, vitesse = 0.0', kind: 'jvm', note: H`Tous les attributs reçoivent 0, false ou null.` },
          { t: '3. Exécuter le constructeur', s: 'Voiture(int p) avec p = 7', kind: 'tool', note: H`Le constructeur choisi selon les paramètres s'exécute : puissance = 7.` },
          { t: '4. Renvoyer la référence', s: 'maVoiture = réf', kind: 'out', note: H`<code>new</code> renvoie l'adresse de l'objet, rangée dans la variable.` }
        ]
      })}
      ${TRACE({
        titre: 'Un constructeur qui en appelle un autre avec this(...)',
        code: H`
          public Voiture() {
              this(4);
          }
          public Voiture(int p) {
              puissance = p;
              estDemarree = false;
              vitesse = 0;
          }
          // dans main :
          Voiture v = new Voiture();
        `,
        steps: [
          { l: 10, pile: { main: [] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '0'], ['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`<code>new</code> réserve l'objet : attributs à leurs valeurs par défaut.` },
          { l: [10, 1], pile: { main: [], 'Voiture': [['this', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '0'], ['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`Pas de paramètre → c'est le constructeur <code>Voiture()</code> qui s'exécute.` },
          { l: [2, 4], pile: { main: [], 'Voiture': [['this', '@1']], 'Voiture(int)': [['this', '@1'], ['p', '4']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '0'], ['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`<code>this(4)</code> appelle l'autre constructeur avec <code>p = 4</code>. Même objet.` },
          { l: [5, 6, 7], pile: { main: [], 'Voiture': [['this', '@1']], 'Voiture(int)': [['this', '@1'], ['p', '4']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '4'], ['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`<code>puissance</code> reçoit 4.` },
          { l: 10, pile: { main: [['v', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '4'], ['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`Les constructeurs sont terminés. <code>new</code> renvoie la référence, rangée dans <code>v</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        // Si Voiture n'a QUE ce constructeur :
        public Voiture(int p) { puissance = p; }

        Voiture maVoiture = new Voiture(7);     // OK
        Voiture maSecVoiture = new Voiture();   // ✗ erreur : il n'existe plus de Voiture() (slide 11)

        // Trois constructeurs, du plus simple au plus complet (slide 22)
        public Voiture()                  { this(7, new Galerie()); }
        public Voiture(int p)             { this(p, new Galerie()); }
        public Voiture(int p, Galerie g)  { puissance = p; galerie = g; }
      `}
      ${CALL('warn', 'Pas de type de retour', H`<p><code>public void Voiture(int p)</code> n'est <strong>pas</strong> un constructeur : avec <code>void</code>,
        c'est une méthode normale qui porte le nom de la classe. <code>new Voiture(7)</code> ne la trouvera pas.</p>`)}
    `,

    tp: H`
      <p><strong>TP2 §II</strong> : tu ajouteras des constructeurs, tu supprimeras celui sans paramètre pour voir ce qui se passe, puis tu utiliseras <code>this(...)</code>.</p>
      <p><strong>À observer :</strong> le message d'erreur quand le constructeur sans paramètre manque.</p>
    `,

    exercice: H`
      ${EX(H`<p>Ce code compile-t-il ?</p>${J`
          public class Livre {
              private String titre;
              public Livre(String t) { titre = t; }
          }
          // ailleurs :
          Livre l = new Livre();
        `}`,
        H`<p>Non. La classe a un constructeur avec paramètre, donc Java n'ajoute plus le constructeur sans paramètre.
          Il faut écrire <code>new Livre("…")</code> ou ajouter <code>public Livre() { … }</code>.</p>`)}
      ${EX(H`<p>Écris pour <code>Livre</code> (attributs <code>titre</code>, <code>pages</code>) un constructeur complet <code>Livre(String t, int p)</code>,
        puis un constructeur <code>Livre(String t)</code> qui met 100 pages en utilisant <code>this(...)</code>.</p>`,
        H`${J`
          public Livre(String t, int p) {
              titre = t;
              pages = p;
          }
          public Livre(String t) {
              this(t, 100);      // première instruction
          }
        `}`)}
    `,

    prerequis: H`<p><a href="#ch02-10">2.10</a> — surcharge ; <a href="#ch03-04">3.4</a> — ce que fait <code>new</code>.</p>`
  },

  /* ======================================================================
     3.8 — Accès aux attributs et envoi de messages
     ====================================================================== */
  {
    id: 'ch03-08',
    court: "Envoi de messages",
    resume: "objet.methode(...) : on « envoie un message » à l'objet.",
    essentiel: [
      "On écrit <code>objet.methode(paramètres)</code> : c'est <strong>envoyer un message</strong> à l'objet.",
      "Toujours des <strong>parenthèses</strong>, même sans paramètre : <code>maVoiture.demarre()</code>.",
      "<code>objet.attribut</code> est possible, mais <strong>déconseillé</strong> : on passe par des méthodes (3.12)."
    ],
    titre: 'Accès aux attributs et envoi de messages',
    motsCles: 'message notation pointee appel methode acces attribut parentheses',

    definition: H`
      <p>Un <strong>message</strong> a trois parties :</p>
      <ol>
        <li>une <strong>référence</strong> : à quel objet on parle (<code>maVoiture</code>) ;</li>
        <li>le <strong>nom de la méthode</strong> (<code>accelere</code>) ;</li>
        <li>les <strong>paramètres</strong> éventuels (<code>123.5</code>).</li>
      </ol>
      <p>Résultat : <code>maVoiture.accelere(123.5);</code>. Le code de la méthode s'exécute sur cet objet, puis le programme continue après l'appel.</p>
    `,

    racine: H`
      <h4>Pourquoi parler de « message » ?</h4>
      <p>On ne touche pas l'objet directement : on lui <strong>demande</strong> de faire quelque chose. C'est l'objet qui décide
      comment réagir (par exemple, <code>accelere</code> ne fait rien si la voiture n'est pas démarrée).</p>
      <h4>Pourquoi éviter <code>objet.attribut</code> ?</h4>
      <p>Si tout le monde peut écrire <code>v.vitesse = -50;</code>, l'objet ne peut plus garantir que ses valeurs sont correctes.
      C'est le principe d'<strong>encapsulation</strong> (3.12).</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Anatomie d\'un message',
        sens: 'h',
        noeuds: [
          { t: 'maVoiture', s: 'à qui ?', note: H`La référence désigne l'objet qui reçoit le message.` },
          { t: '.accelere', s: 'quoi ?', via: 'point', note: H`Le nom de la méthode à exécuter.` },
          { t: '(123.5)', s: 'avec quoi ?', note: H`Les paramètres. Les parenthèses sont obligatoires, même vides.` },
          { t: 'code exécuté', s: 'sur CET objet', kind: 'tool', via: 'appel', note: H`Le code de <code>accelere</code> s'exécute, avec <code>this</code> = <code>maVoiture</code>.` },
          { t: 'retour', s: 'ligne suivante', kind: 'out', via: 'fin', note: H`La méthode se termine : le programme reprend après l'appel.` }
        ]
      })}
      ${TRACE({
        titre: 'Envoyer des messages à maVoiture (exemple du cours)',
        code: H`
          Voiture maVoiture = new Voiture();
          maVoiture.demarre();
          if (maVoiture.deQuellePuissance() == 4) {
              System.out.println("Pas très Rapide…");
          }
          maVoiture.accelere(123.5);
        `,
        steps: [
          { l: 1, pile: { main: [['maVoiture', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '4'], ['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`Création (le constructeur sans paramètre met la puissance à 4).` },
          { l: 2, pile: { main: [['maVoiture', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '4'], ['estDemarree', 'true'], ['vitesse', '0.0']] }],
            note: H`Message <code>demarre()</code> : un <strong>modificateur</strong>, il change l'état.` },
          { l: [3, 4], pile: { main: [['maVoiture', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '4'], ['estDemarree', 'true'], ['vitesse', '0.0']] }], out: 'Pas très Rapide…',
            note: H`Message <code>deQuellePuissance()</code> : un <strong>sélecteur</strong>, il renvoie 4 sans rien changer.` },
          { l: 6, pile: { main: [['maVoiture', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '4'], ['estDemarree', 'true'], ['vitesse', '123.5']] }],
            note: H`Message avec un paramètre : la vitesse augmente.` }
        ]
      })}
    `,

    code: H`
      ${J`
        Voiture v1 = new Voiture();
        v1.puissance = 110;                  // accès direct à un attribut : possible s'il est public,
        System.out.println(v1.puissance);    // mais déconseillé (et refusé ici car puissance est private)

        v1.demarre();                        // ✓ message
        v1.demarre;                          // ✗ erreur : il manque les parenthèses
      `}
    `,

    tp: H`
      <p><strong>TP2 §I.1 questions 4 et 5</strong> : tu essaieras d'accéder directement aux attributs depuis <code>main</code>.</p>
      <p><strong>À observer :</strong> lis bien le message d'erreur, puis tire la conclusion demandée.</p>
    `,

    exercice: H`
      ${EX(H`<p>Dans <code>maLampe.regler(60);</code>, quelles sont les trois parties du message ?</p>`,
        H`<p>Référence : <code>maLampe</code>. Méthode : <code>regler</code>. Paramètre : <code>60</code>.</p>`)}
      ${EX(H`<p>Trouve l'erreur : <code>int p = maVoiture.deQuellePuissance;</code></p>`,
        H`<p>Il manque les parenthèses : <code>maVoiture.deQuellePuissance()</code>. Sans elles, Java cherche un attribut de ce nom.</p>`)}
    `,

    prerequis: H`<p><a href="#ch03-01">3.1</a> — sélecteurs et modificateurs ; <a href="#ch02-09">2.9</a> — méthode d'instance.</p>`
  },

  /* ======================================================================
     3.9 — Passage de paramètres
     ====================================================================== */
  {
    id: 'ch03-09',
    court: "Passage de paramètres",
    resume: "Java passe toujours une copie. Pour un objet, c'est une copie de la référence.",
    essentiel: [
      "Un <strong>primitif</strong> passé en paramètre : copie de la valeur → l'original ne change pas.",
      "Un <strong>objet</strong> passé en paramètre : copie de la référence → la méthode <strong>peut modifier l'objet</strong> original.",
      "Mais si la méthode fait <code>param = new …</code>, la variable de l'appelant n'est pas touchée."
    ],
    titre: 'Passage de paramètres (tout est passé par valeur)',
    motsCles: 'passage parametre valeur reference copie methode objet modifier',

    definition: H`
      <p>Le cours le dit en une phrase : <strong>en Java, tout est passé par valeur</strong> (par copie).</p>
      <ul>
        <li>Type simple : la valeur est recopiée. La modifier dans la méthode ne change pas l'original.</li>
        <li>Objet : c'est la <strong>référence</strong> qui est recopiée, pas les attributs. La méthode et l'appelant
            pointent donc vers <strong>le même objet</strong>.</li>
      </ul>
    `,

    racine: H`
      <h4>Une seule règle, deux effets</h4>
      <p>La règle est toujours la même : le paramètre reçoit une copie de ce que contient la variable (2.6).
      Pour un objet, la variable contient une flèche : la copie est une deuxième flèche vers le <strong>même</strong> objet.
      Si la méthode modifie l'objet au bout de la flèche, l'appelant le voit.</p>
      <p>En revanche, si la méthode redirige <strong>sa</strong> flèche vers un nouvel objet, la flèche de l'appelant ne bouge pas.
      Le flow montre les deux cas.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Modifier l\'objet ≠ changer la référence',
        code: H`
          static void modifier(Lampe l) {
              l.allumer();
              l = new Lampe();
              l.allumer();
          }
          // dans main :
          Lampe maLampe = new Lampe();
          modifier(maLampe);
        `,
        steps: [
          { l: 7, pile: { main: [['maLampe', '@1']] }, tas: [{ id: '1', type: 'Lampe', champs: [['allumee', 'false']] }], note: H`Une lampe éteinte.` },
          { l: [8, 1], pile: { main: [['maLampe', '@1']], modifier: [['l', '@1']] }, tas: [{ id: '1', type: 'Lampe', champs: [['allumee', 'false']] }],
            note: H`Appel : <code>l</code> reçoit une <strong>copie de la référence</strong>. Deux flèches vers la même lampe.` },
          { l: 2, pile: { main: [['maLampe', '@1']], modifier: [['l', '@1']] }, tas: [{ id: '1', type: 'Lampe', champs: [['allumee', 'true']] }],
            note: H`La méthode allume la lampe <strong>au bout de la flèche</strong> : c'est la lampe de <code>main</code>.` },
          { l: 3, pile: { main: [['maLampe', '@1']], modifier: [['l', '@2']] }, tas: [{ id: '1', type: 'Lampe', champs: [['allumee', 'true']] }, { id: '2', type: 'Lampe', champs: [['allumee', 'false']] }],
            note: H`<code>l = new Lampe()</code> : seule la flèche <code>l</code> change. <code>maLampe</code> pointe toujours vers la première.` },
          { l: 4, pile: { main: [['maLampe', '@1']], modifier: [['l', '@2']] }, tas: [{ id: '1', type: 'Lampe', champs: [['allumee', 'true']] }, { id: '2', type: 'Lampe', champs: [['allumee', 'true']] }],
            note: H`On allume la <strong>nouvelle</strong> lampe. Celle de <code>main</code> n'est pas concernée.` },
          { l: 8, pile: { main: [['maLampe', '@1']] }, tas: [{ id: '1', type: 'Lampe', champs: [['allumee', 'true']] }, { id: '2', type: 'Lampe', gc: true, champs: [['allumee', 'true']] }],
            note: H`Fin de la méthode. La lampe de <code>main</code> est allumée (1ᵉʳ cas). La nouvelle lampe n'est plus référencée.` }
        ]
      })}
    `,

    code: H`
      ${J`
        // Exemple du cours (slide 14) : un objet en paramètre
        Voiture maVoiture = new Voiture();
        Voiture maSecondeVoiture = new Voiture();
        int p = maVoiture.compare(maSecondeVoiture);   // compare reçoit une copie de la référence
        System.out.println("Nbre différence :" + p);

        // Dans la classe Voiture :
        public int compare(Voiture autre) {
            int diff = 0;
            if (puissance != autre.puissance) diff++;  // on peut lire l'autre objet
            if (vitesse != autre.vitesse) diff++;
            return diff;
        }
      `}
    `,

    tp: H`
      <p><strong>TP2 §I.2</strong> : tu écriras une méthode qui reçoit un autre objet de la même classe en paramètre.</p>
      <p><strong>À observer :</strong> la méthode peut lire les attributs de l'objet reçu.</p>
    `,

    exercice: H`
      ${EX(H`<p>Qu'affiche ce code ? (<code>Livre</code> a <code>setPages</code> et <code>getPages</code>)</p>${J`
          static void agrandir(Livre l) { l.setPages(l.getPages() + 100); }

          Livre a = new Livre("Java", 300);
          agrandir(a);
          System.out.println(a.getPages());
        `}`,
        H`<p><code>400</code>. La méthode a reçu une copie de la référence et a modifié l'objet original.</p>`)}
      ${EX(H`<p>Et celui-ci ?</p>${J`
          static void remplacer(Livre l) { l = new Livre("C", 50); }

          Livre a = new Livre("Java", 300);
          remplacer(a);
          System.out.println(a.getPages());
        `}`,
        H`<p><code>300</code>. Seule la copie <code>l</code> a été redirigée vers un nouvel objet. <code>a</code> n'a pas bougé.</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-06">2.6</a> — une méthode reçoit des copies ; <a href="#ch03-05">3.5</a> — affectation d'objets.</p>`
  },

  /* ======================================================================
     3.10 — this
     ====================================================================== */
  {
    id: 'ch03-10',
    court: "Le mot-clé this",
    resume: "this = l'objet sur lequel la méthode est en train de travailler.",
    essentiel: [
      "<code>this</code> désigne l'<strong>objet courant</strong> : celui qui a reçu le message.",
      "Utile quand un paramètre a le même nom qu'un attribut : <code>this.vitesse = vitesse;</code>",
      "On peut passer <code>this</code> en paramètre, mais on ne peut <strong>jamais</strong> écrire <code>this = …</code>."
    ],
    titre: 'Le mot-clé this (l\'objet courant)',
    motsCles: 'this objet courant self attribut parametre meme nom',

    definition: H`
      <p><code>this</code> est une référence vers <strong>l'objet dans lequel on se trouve</strong> (dans d'autres langages : <code>self</code> ou <code>current</code>).</p>
      <p>Deux usages (cours) :</p>
      <ul>
        <li>rendre explicite l'accès aux attributs et méthodes de l'objet : <code>this.vitesse</code> ;</li>
        <li>passer l'objet courant en paramètre à une autre méthode : <code>new Moteur(p, this)</code> (3.11).</li>
      </ul>
    `,

    racine: H`
      <h4>D'où vient <code>this</code> ?</h4>
      <p>On l'a vu en 2.9 : quand tu écris <code>v1.accelere(20)</code>, Java donne l'objet <code>v1</code> à la méthode, en cachette.
      Dans la méthode, cet objet s'appelle <code>this</code>.</p>
      <h4>Quand est-il obligatoire ?</h4>
      <p>Quand un paramètre porte le même nom qu'un attribut. Dans <code>accelere(double vitesse)</code>, le mot <code>vitesse</code>
      seul désigne le <strong>paramètre</strong> (le plus proche). Pour parler de l'attribut, il faut <code>this.vitesse</code>.
      Sinon, <code>this</code> n'est pas nécessaire.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'this.vitesse (attribut) et vitesse (paramètre) — exemple du cours',
        code: H`
          public void accelere(double vitesse) {
              if (estDemarree) {
                  this.vitesse = this.vitesse + vitesse;
              }
          }
          // dans main :
          Voiture v1 = new Voiture();
          Voiture v2 = new Voiture();
          v1.demarre();
          v1.accelere(20);
        `,
        steps: [
          { l: [7, 8], pile: { main: [['v1', '@1'], ['v2', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`Deux voitures.` },
          { l: 9, pile: { main: [['v1', '@1'], ['v2', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '0.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`On démarre <code>v1</code>.` },
          { l: [10, 1], pile: { main: [['v1', '@1'], ['v2', '@2']], accelere: [['this', '@1'], ['vitesse', '20.0']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '0.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`Appel sur <code>v1</code> : <code>this</code> pointe vers <code>v1</code>. Le <strong>paramètre</strong> <code>vitesse</code> vaut 20.` },
          { l: 3, pile: { main: [['v1', '@1'], ['v2', '@2']], accelere: [['this', '@1'], ['vitesse', '20.0']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '20.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`<code>this.vitesse</code> = l'<strong>attribut</strong> de l'objet pointé par this. <code>vitesse</code> seul = le paramètre. Résultat : 0 + 20.` },
          { l: 10, pile: { main: [['v1', '@1'], ['v2', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['estDemarree', 'true'], ['vitesse', '20.0']] }, { id: '2', type: 'Voiture', champs: [['estDemarree', 'false'], ['vitesse', '0.0']] }],
            note: H`Seule <code>v1</code> a changé : <code>this</code> désignait <code>v1</code>, pas <code>v2</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Livre {
            private String titre;
            private int pages;

            public Livre(String titre, int pages) {
                this.titre = titre;      // attribut = paramètre
                this.pages = pages;
            }
        }
        // this = new Livre("x", 1);   ✗ interdit : on ne réaffecte jamais this
      `}
      ${CALL('warn', 'Le bug classique', H`<p>Sans <code>this</code>, <code>titre = titre;</code> copie le paramètre dans… lui-même.
        L'attribut reste à <code>null</code>, et le compilateur ne dit rien.</p>`)}
    `,

    tp: H`
      <p><strong>TP2 §I.1 question 3</strong> : tu remarqueras qu'on peut écrire <code>this.attribut</code> au lieu de <code>attribut</code> dans les méthodes.</p>
      <p><strong>À essayer :</strong> nomme un paramètre comme un attribut, sans <code>this</code>, et regarde le résultat.</p>
    `,

    exercice: H`
      ${EX(H`<p>Qu'affiche ce code ?</p>${J`
          public class Etudiant {
              private String nom;
              public Etudiant(String nom) { nom = nom; }
              public String getNom() { return nom; }
          }
          System.out.println(new Etudiant("Sara").getNom());
        `}`,
        H`<p><code>null</code>. <code>nom = nom</code> affecte le paramètre à lui-même. Il faut <code>this.nom = nom;</code>.</p>`)}
      ${EX(H`<p>Dans <code>v2.accelere(5)</code>, vers quel objet pointe <code>this</code> ?</p>`,
        H`<p>Vers l'objet désigné par <code>v2</code> : celui qui reçoit le message.</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-09">2.9</a> — le paramètre caché <code>this</code> ; <a href="#ch03-07">3.7</a> — constructeurs.</p>`
  },

  /* ======================================================================
     3.11 — Relations entre classes
     ====================================================================== */
  {
    id: 'ch03-11',
    court: "Association, agrégation, composition",
    resume: "Association, agrégation, composition : comment des objets se connaissent.",
    essentiel: [
      "<strong>Association</strong> : deux objets sont liés (une <code>Voiture</code> est conduite par un <code>Conducteur</code>).",
      "<strong>Agrégation</strong> ◇ : l'objet contenu vit <strong>indépendamment</strong> (Voiture ◇ Galerie) → on le <strong>reçoit en paramètre</strong>.",
      "<strong>Composition</strong> ◆ : l'objet contenu <strong>naît et meurt avec</strong> le conteneur (Voiture ◆ Moteur) → on le <strong>crée dans le constructeur</strong>."
    ],
    titre: 'Relations entre classes : association, agrégation, composition',
    motsCles: 'association agregation composition uml losange relation moteur galerie conducteur cycle de vie',

    definition: H`
      ${D`
        Voiture ───────────── Conducteur     association : les objets sont liés
        Voiture ◇──────────── Galerie        agrégation  : cycles de vie indépendants
        Voiture ◆──────────── Moteur         composition : même cycle de vie

        Le losange est du côté de la classe qui CONTIENT.
        ◇ vide = agrégation        ◆ plein = composition
      `}
      <p>En code, dans les trois cas, le lien est un <strong>attribut qui contient une référence</strong> vers l'autre objet.
      La différence est : <strong>qui crée l'objet lié</strong>.</p>
      <div class="table-wrap"><table>
        <tr><th>Relation</th><th>Exemple du cours</th><th>En code</th></tr>
        <tr><td>Composition ◆</td><td>Voiture / Moteur</td><td>la Voiture crée son Moteur : <code>leMoteur = new Moteur(p);</code></td></tr>
        <tr><td>Agrégation ◇</td><td>Voiture / Galerie</td><td>la Galerie est reçue en paramètre : <code>laGalerie = g;</code></td></tr>
        <tr><td>Association</td><td>Voiture / Conducteur</td><td>chacun peut garder une référence vers l'autre</td></tr>
      </table></div>
      <p>Multiplicités (sur le trait UML) : <code>1</code> = exactement un, <code>0..1</code> = zéro ou un, <code>1..*</code> = au moins un.</p>
    `,

    racine: H`
      <h4>Pourquoi distinguer agrégation et composition ?</h4>
      <p>Parce que ça décide de la <strong>durée de vie</strong> des objets. Un moteur n'a pas de sens sans sa voiture :
      quand la voiture disparaît, son moteur aussi. Une galerie de toit, elle, peut être retirée et montée sur une autre voiture :
      elle existe avant et après.</p>
      <h4>Navigation dans les deux sens</h4>
      <p>Parfois le moteur doit aussi « connaître » sa voiture. La voiture se passe elle-même au moteur avec <code>this</code> :
      <code>leMoteur = new Moteur(p, this);</code>.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Composition (Moteur) et agrégation (Galerie) en mémoire',
        code: H`
          public Voiture(int p, Galerie g) {
              leMoteur = new Moteur(p);
              laGalerie = g;
          }
          // dans main :
          Galerie g = new Galerie();
          Voiture v = new Voiture(7, g);
          v = null;
        `,
        steps: [
          { l: 6, pile: { main: [['g', '@g']] }, tas: [{ id: 'g', type: 'Galerie', champs: [['masse', '0']] }],
            note: H`La galerie est créée <strong>avant</strong> la voiture, dans <code>main</code>.` },
          { l: [7, 1], pile: { main: [['g', '@g']], 'Voiture(int,Galerie)': [['this', '@v'], ['p', '7'], ['g', '@g']] }, tas: [{ id: 'g', type: 'Galerie', champs: [['masse', '0']] }, { id: 'v', type: 'Voiture', champs: [['leMoteur', 'null'], ['laGalerie', 'null']] }],
            note: H`<code>new Voiture(7, g)</code> : l'objet est créé, ses attributs-références valent <code>null</code>. Le constructeur reçoit la galerie en paramètre.` },
          { l: 2, pile: { main: [['g', '@g']], 'Voiture(int,Galerie)': [['this', '@v'], ['p', '7'], ['g', '@g']] }, tas: [{ id: 'g', type: 'Galerie', champs: [['masse', '0']] }, { id: 'v', type: 'Voiture', champs: [['leMoteur', '@m'], ['laGalerie', 'null']] }, { id: 'm', type: 'Moteur', champs: [['puissance', '7']] }],
            note: H`<strong>Composition</strong> : la voiture <strong>crée</strong> son moteur. Personne d'autre n'a de flèche vers lui.` },
          { l: 3, pile: { main: [['g', '@g']], 'Voiture(int,Galerie)': [['this', '@v'], ['p', '7'], ['g', '@g']] }, tas: [{ id: 'g', type: 'Galerie', champs: [['masse', '0']] }, { id: 'v', type: 'Voiture', champs: [['leMoteur', '@m'], ['laGalerie', '@g']] }, { id: 'm', type: 'Moteur', champs: [['puissance', '7']] }],
            note: H`<strong>Agrégation</strong> : la voiture garde une référence vers la galerie <strong>reçue</strong>. <code>main</code> la référence aussi.` },
          { l: 7, pile: { main: [['g', '@g'], ['v', '@v']] }, tas: [{ id: 'g', type: 'Galerie', champs: [['masse', '0']] }, { id: 'v', type: 'Voiture', champs: [['leMoteur', '@m'], ['laGalerie', '@g']] }, { id: 'm', type: 'Moteur', champs: [['puissance', '7']] }],
            note: H`La voiture est construite.` },
          { l: 8, pile: { main: [['g', '@g'], ['v', 'null']] }, tas: [{ id: 'g', type: 'Galerie', champs: [['masse', '0']] }, { id: 'v', type: 'Voiture', gc: true, champs: [['leMoteur', '@m'], ['laGalerie', '@g']] }, { id: 'm', type: 'Moteur', gc: true, champs: [['puissance', '7']] }],
            note: H`La voiture disparaît → son <strong>moteur disparaît avec elle</strong> (composition). La <strong>galerie survit</strong> : <code>g</code> pointe encore vers elle (agrégation).` }
        ]
      })}
    `,

    code: H`
      ${J`
        // Composition (slide 16) : la Voiture crée son Moteur
        public class Voiture {
            private Moteur leMoteur;
            public Voiture(int p) {
                leMoteur = new Moteur(p);
            }
        }
        public class Moteur {
            private int puissance;
            public Moteur(int p) { puissance = p; }
        }

        // Composition dans les deux sens (slide 17) : le Moteur connaît sa Voiture
        //   dans Voiture :  leMoteur = new Moteur(p, this);
        //   dans Moteur  :  public Moteur(int p, Voiture v) { puissance = p; laVoiture = v; }

        // Agrégation (slide 18) : la Galerie vient de l'extérieur
        public class Voiture {
            private Galerie laGalerie;
            public Voiture(Galerie g) {
                laGalerie = g;
            }
        }
      `}
    `,

    tp: H`
      <p><strong>TP2 §IV</strong> : tu coderas une association simple, puis une composition et une agrégation à partir de diagrammes UML.</p>
      <p><strong>Pour chaque lien, demande-toi :</strong> qui crée l'objet lié (le constructeur → composition) ou est-ce qu'on le reçoit en paramètre (→ agrégation) ?</p>
    `,

    exercice: H`
      ${EX(H`<p>Composition, agrégation ou association ? (a) Maison / Pièce (b) Classe / Étudiant (c) Client / Banque</p>`,
        H`<p>(a) <strong>composition</strong> : une pièce n'existe pas sans sa maison.
          (b) <strong>agrégation</strong> : l'étudiant existe sans la classe et peut changer de classe.
          (c) <strong>association</strong> : deux objets liés, aucun ne contient l'autre.</p>`)}
      ${EX(H`<p>Écris le constructeur d'une classe <code>Maison</code> qui a un attribut <code>private Piece salon;</code> en composition.</p>`,
        H`${J`
          public Maison() {
              salon = new Piece();   // la maison crée sa pièce
          }
        `}`)}
    `,

    prerequis: H`<p><a href="#ch03-07">3.7</a> — constructeurs ; <a href="#ch03-04">3.4</a> — cycle de vie et Garbage Collector ; <a href="#ch03-10">3.10</a> — <code>this</code>.</p>`
  },

  /* ======================================================================
     3.12 — Encapsulation
     ====================================================================== */
  {
    id: 'ch03-12',
    court: "Encapsulation",
    resume: "Cacher les attributs (private) et donner accès par des méthodes (public).",
    essentiel: [
      "<code>private</code> : visible seulement <strong>dans la classe</strong>. <code>public</code> : visible <strong>partout</strong>.",
      "Règle : attributs <code>private</code>, accès par des <strong>sélecteurs</strong> (get) et <strong>modificateurs</strong> (set).",
      "Avantage : la classe <strong>contrôle</strong> ses valeurs (ex. refuser une valeur impossible)."
    ],
    titre: 'Encapsulation (private / public / protected)',
    motsCles: 'encapsulation private public protected visibilite getter setter selecteur modificateur',

    definition: H`
      <p>L'<strong>encapsulation</strong> : protéger les données d'un objet et ne les rendre accessibles que par ses méthodes.</p>
      <div class="table-wrap"><table>
        <tr><th></th><th><code>public</code> (UML <code>+</code>)</th><th><code>private</code> (UML <code>-</code>)</th></tr>
        <tr><td>Attribut</td><td>accessible partout (déconseillé)</td><td>accessible seulement dans sa classe</td></tr>
        <tr><td>Méthode</td><td>accessible partout</td><td>utilisable seulement dans sa classe</td></tr>
        <tr><td>Classe</td><td>utilisable par toutes les classes</td><td>seulement pour une classe définie dans une autre classe</td></tr>
      </table></div>
      <p><code>protected</code> existe aussi : il sera expliqué avec l'héritage (chapitre 4).</p>
    `,

    racine: H`
      <h4>Pourquoi cacher les attributs ?</h4>
      <ul>
        <li><strong>Protéger</strong> : si l'attribut est <code>public</code>, n'importe qui peut écrire une valeur absurde
            (une vitesse de -50). Avec une méthode, la classe peut vérifier.</li>
        <li><strong>Pouvoir changer</strong> : tant que les autres classes passent par les méthodes, tu peux modifier
            l'intérieur de ta classe sans casser leur code.</li>
      </ul>
      <p>Une méthode <code>private</code> sert d'outil interne (ex. <code>makeCombustion()</code> dans le cours) : elle n'a pas
      à être appelée de l'extérieur.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'La classe refuse une valeur impossible',
        code: H`
          class Thermostat {
              private int temperature = 20;
              public void regler(int t) {
                  if (t >= 5 && t <= 30) temperature = t;
              }
              public int getTemperature() { return temperature; }
          }
          // dans main :
          Thermostat th = new Thermostat();
          th.regler(25);
          th.regler(99);
          System.out.println(th.getTemperature());
        `,
        steps: [
          { l: 10, pile: { main: [['th', '@1']] }, tas: [{ id: '1', type: 'Thermostat', champs: [['temperature (private)', '20']] }],
            note: H`L'attribut est <code>private</code> : <code>th.temperature = 99;</code> serait refusé par le compilateur.` },
          { l: [11, 4], pile: { main: [['th', '@1']] }, tas: [{ id: '1', type: 'Thermostat', champs: [['temperature (private)', '25']] }],
            note: H`On passe par la méthode publique <code>regler</code>. 25 est dans les limites : accepté.` },
          { l: [12, 4], pile: { main: [['th', '@1']] }, tas: [{ id: '1', type: 'Thermostat', champs: [['temperature (private)', '25']] }],
            note: H`99 est hors limites : la méthode <strong>refuse</strong>. L'objet reste dans un état correct.` },
          { l: 13, pile: { main: [['th', '@1']] }, tas: [{ id: '1', type: 'Thermostat', champs: [['temperature (private)', '25']] }], out: '25',
            note: H`On lit la valeur avec le sélecteur <code>getTemperature()</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        // Exemple du cours (slide 24)
        public class Voiture {
            private int puissance;
            public void demarre() { … }
            private void makeCombustion() { … }   // outil interne
        }

        Voiture maVoiture = new Voiture();
        maVoiture.demarre();                     // ✓ public
        maVoiture.makeCombustion();              // ✗ erreur : makeCombustion() has private access
      `}
    `,

    tp: H`
      <p><strong>TP2 §I.1 questions 4 et 5</strong> : tu essaieras d'accéder aux attributs depuis <code>main</code>, une fois en <code>private</code>, une fois en <code>public</code>.</p>
      <p><strong>À faire :</strong> écris toi-même la conclusion demandée, puis remets les attributs en <code>private</code>.</p>
    `,

    exercice: H`
      ${EX(H`<p>Ce code compile-t-il ?</p>${J`
          public class Lampe {
              private boolean allumee;
          }
          // dans main :
          Lampe l = new Lampe();
          l.allumee = true;
        `}`,
        H`<p>Non : <code>allumee</code> est <code>private</code>, on ne peut pas y accéder depuis une autre classe. Il faut une méthode publique, par exemple <code>allumer()</code>.</p>`)}
      ${EX(H`<p>Écris un modificateur <code>setPages(int p)</code> pour <code>Livre</code> qui refuse un nombre de pages négatif.</p>`,
        H`${J`
          public void setPages(int p) {
              if (p > 0) {
                  pages = p;
              }
          }
        `}`)}
    `,

    prerequis: H`<p><a href="#ch03-08">3.8</a> — accès aux attributs et messages.</p>`
  },

  /* ======================================================================
     3.13 — Les chaînes de caractères
     ====================================================================== */
  {
    id: 'ch03-13',
    court: "String, StringBuffer, StringTokenizer",
    resume: "String (non modifiable), StringBuffer (modifiable) et StringTokenizer (découper un texte).",
    essentiel: [
      "<code>String</code> est un objet : on le compare avec <code>equals</code>, <strong>jamais</strong> avec <code>==</code>.",
      "Une <code>String</code> ne change <strong>jamais</strong> : chaque « modification » crée une nouvelle <code>String</code>.",
      "<code>StringBuffer</code> se modifie sur place (<code>append</code>, <code>insert</code>) : pratique pour construire un texte morceau par morceau."
    ],
    titre: 'Les chaînes : String, StringBuffer, StringTokenizer',
    motsCles: 'string chaine equals length concat immuable stringbuffer append insert tostring stringtokenizer hasmoreelements nextelement',

    definition: H`
      <div class="table-wrap"><table>
        <tr><th>Classe</th><th>Rôle</th><th>Méthodes du cours</th></tr>
        <tr><td><code>String</code></td><td>texte <strong>non modifiable</strong></td><td><code>length()</code>, <code>equals(…)</code>, <code>concat(…)</code>, <code>+</code></td></tr>
        <tr><td><code>StringBuffer</code></td><td>texte <strong>modifiable</strong></td><td><code>append(…)</code>, <code>insert(pos, …)</code>, <code>toString()</code></td></tr>
        <tr><td><code>StringTokenizer</code></td><td>découper un texte en morceaux</td><td><code>hasMoreElements()</code>, <code>nextElement()</code></td></tr>
      </table></div>
      <p><code>String maChaine = "Bonjour!";</code> ressemble à un type simple, mais c'est bien un <strong>objet</strong>.
      <code>length()</code> a des parenthèses : c'est une méthode (alors que <code>length</code> d'un tableau n'en a pas).</p>
    `,

    racine: H`
      <h4>Pourquoi <code>equals</code> et pas <code>==</code> ?</h4>
      <p>Comme pour tout objet (3.5), <code>==</code> compare les références. Deux textes identiques peuvent être deux objets
      différents (par exemple un texte tapé au clavier). Le cours prévient : <code>maChaine == "toto"</code> compare des références.</p>
      <h4>Pourquoi une <code>String</code> ne change jamais ?</h4>
      <p>Pour pouvoir la partager sans risque : si deux variables pointent vers le même texte, aucune ne peut le modifier
      dans le dos de l'autre. Contrepartie : <code>s = s + "x"</code> fabrique une <strong>nouvelle</strong> chaîne. Dans une grande
      boucle, ça crée beaucoup d'objets : <code>StringBuffer</code> évite ça en modifiant le même objet.</p>
      ${CALL('info', 'À savoir', H`<p>Aujourd'hui, on utilise souvent <code>StringBuilder</code> (mêmes méthodes que <code>StringBuffer</code>, un peu plus rapide)
        et <code>texte.split(",")</code> à la place de <code>StringTokenizer</code>. Le cours utilise les anciennes classes : elles marchent toujours.</p>`)}
    `,

    schema: H`
      ${TRACE({
        titre: 'String ne change jamais, StringBuffer si',
        code: H`
          String s = "Bon";
          String t = s;
          s = s + "jour";
          System.out.println(t);
          StringBuffer sb = new StringBuffer("Bon");
          sb.append("jour");
        `,
        steps: [
          { l: 1, pile: { main: [['s', '@1']] }, tas: [{ id: '1', type: 'String', champs: [['texte', '"Bon"']] }], note: H`Un objet <code>String</code> "Bon".` },
          { l: 2, pile: { main: [['s', '@1'], ['t', '@1']] }, tas: [{ id: '1', type: 'String', champs: [['texte', '"Bon"']] }], note: H`<code>t</code> pointe vers le même texte.` },
          { l: 3, pile: { main: [['s', '@2'], ['t', '@1']] }, tas: [{ id: '1', type: 'String', champs: [['texte', '"Bon"']] }, { id: '2', type: 'String', champs: [['texte', '"Bonjour"']] }],
            note: H`<code>s + "jour"</code> ne modifie pas "Bon" : un <strong>nouvel objet</strong> "Bonjour" est créé, et <code>s</code> pointe dessus.` },
          { l: 4, pile: { main: [['s', '@2'], ['t', '@1']] }, tas: [{ id: '1', type: 'String', champs: [['texte', '"Bon"']] }, { id: '2', type: 'String', champs: [['texte', '"Bonjour"']] }], out: 'Bon',
            note: H`<code>t</code> voit toujours "Bon" : une <code>String</code> ne change jamais.` },
          { l: 5, pile: { main: [['s', '@2'], ['t', '@1'], ['sb', '@3']] }, tas: [{ id: '1', type: 'String', champs: [['texte', '"Bon"']] }, { id: '2', type: 'String', champs: [['texte', '"Bonjour"']] }, { id: '3', type: 'StringBuffer', champs: [['texte', '"Bon"']] }],
            note: H`Un <code>StringBuffer</code>.` },
          { l: 6, pile: { main: [['s', '@2'], ['t', '@1'], ['sb', '@3']] }, tas: [{ id: '1', type: 'String', champs: [['texte', '"Bon"']] }, { id: '2', type: 'String', champs: [['texte', '"Bonjour"']] }, { id: '3', type: 'StringBuffer', champs: [['texte', '"Bonjour"']] }],
            note: H`<code>append</code> modifie le <strong>même objet</strong>. Aucun nouvel objet créé.` }
        ]
      })}
      ${FLOW({
        titre: 'StringTokenizer découpe "Bonjour, le monde|de|Java" (exemple du cours)',
        sens: 'h',
        noeuds: [
          { t: '"Bonjour, le monde|de|Java"', s: 'délimiteurs : virgule, espace, |', note: H`On découpe le texte à chaque <code>,</code>, espace ou <code>|</code>.` },
          { t: 'Bonjour', s: 'élément 1', via: 'nextElement', note: H`<code>hasMoreElements()</code> est vrai → <code>nextElement()</code> donne "Bonjour".` },
          { t: 'le', s: 'élément 2', via: 'nextElement', note: H`Élément suivant : "le".` },
          { t: 'monde', s: 'élément 3', via: 'nextElement', note: H`"monde".` },
          { t: 'de', s: 'élément 4', via: 'nextElement', note: H`"de".` },
          { t: 'Java', s: 'élément 5', via: 'nextElement', note: H`"Java". Ensuite <code>hasMoreElements()</code> est faux : la boucle s'arrête.` }
        ]
      })}
    `,

    code: H`
      ${J`
        String maChaine = "Bonjour!";
        System.out.println(maChaine.length());         // 8
        System.out.println(maChaine.equals("Bonjour!")); // true
        String essai = "ess".concat("ai");             // "essai" (comme "ess" + "ai")

        StringBuffer mCM = new StringBuffer("Java");
        mCM.append(" ").append(21);                    // "Java 21"
        mCM.insert(0, "Vive ");                        // "Vive Java 21"
        String resultat = mCM.toString();              // retour à une String

        java.util.StringTokenizer st =
            new java.util.StringTokenizer("Bonjour, le monde|de|Java", ", |");
        while (st.hasMoreElements()) {
            System.out.println("Element : " + st.nextElement());
        }
      `}
    `,

    tp: H`
      <p><strong>TP2 §III</strong> : tu écriras une méthode <code>toString()</code> qui transforme un objet en texte affichable.</p>
      <p><strong>À observer :</strong> ce que devient <code>println(objet)</code> avant et après.</p>
    `,

    exercice: H`
      ${EX(H`<p>Comment tester qu'un mot tapé au clavier, rangé dans <code>String rep</code>, vaut "oui" ?</p>`,
        H`<p><code>if (rep.equals("oui"))</code>. Avec <code>==</code>, on comparerait les références : le test pourrait être faux même si l'utilisateur a tapé "oui".</p>`)}
      ${EX(H`<p>Qu'affiche ce code ?</p>${J`
          String a = "Ja";
          String b = a;
          a = a.concat("va");
          System.out.println(a + " " + b);
        `}`,
        H`<p><code>Java Ja</code>. <code>concat</code> crée une nouvelle chaîne ; <code>b</code> pointe toujours vers "Ja".</p>`)}
      ${EX(H`<p>Combien d'éléments donne <code>new StringTokenizer("a;b;;c", ";")</code> ?</p>`,
        H`<p><strong>3</strong> : "a", "b", "c". Deux délimiteurs qui se suivent ne produisent pas d'élément vide.</p>`)}
    `,

    prerequis: H`<p><a href="#ch03-05">3.5</a> — <code>==</code> entre objets ; <a href="#ch02-08">2.8</a> — concaténation avec <code>+</code>.</p>`
  },

  /* ======================================================================
     3.14 — Attributs et constantes de classe
     ====================================================================== */
  {
    id: 'ch03-14',
    court: "Attributs et constantes static",
    resume: "static : un seul exemplaire de l'attribut, partagé par tous les objets.",
    essentiel: [
      "Un attribut <code>static</code> existe en <strong>un seul exemplaire</strong> pour toute la classe, même s'il n'y a aucun objet.",
      "On y accède par le <strong>nom de la classe</strong> : <code>Voiture.nbVoitureCreees</code>.",
      "Une <strong>constante de classe</strong> est <code>static final</code>, en MAJUSCULES : <code>Voiture.PTAC_MAX</code>."
    ],
    titre: 'Attributs de classe (static) et constantes de classe (static final)',
    motsCles: 'static attribut de classe constante static final majuscules partage nbvoiturecreees ptac_max',

    definition: H`
      <ul>
        <li><strong>Attribut d'instance</strong> (normal) : chaque objet a le sien.</li>
        <li><strong>Attribut de classe</strong> (<code>static</code>) : un seul pour toute la classe. Exemple : le nombre de voitures créées.</li>
        <li><strong>Constante de classe</strong> (<code>static final</code>) : une valeur fixe liée à la classe. Exemple : <code>Galerie.MASSE_MAX</code>.</li>
      </ul>
    `,

    racine: H`
      <h4>Pourquoi des attributs de classe ?</h4>
      <p>Certaines informations ne concernent aucune voiture en particulier, mais la classe entière : « combien de voitures
      ont été créées ? ». Si chaque voiture avait son propre compteur, aucun ne connaîtrait le total.</p>
      <h4>Pourquoi passer par le nom de la classe ?</h4>
      <p>Parce que l'attribut appartient à la classe, pas à un objet. <code>maVoiture.nbVoitureCreees</code> marche aussi,
      mais c'est trompeur (on croit que c'est propre à <code>maVoiture</code>) : le cours le déconseille fortement.</p>
      ${CALL('warn', 'Attention à l\'encapsulation', H`<p>Un attribut de classe <code>public</code> peut être modifié par n'importe qui
        (<code>Voiture.nbVoitureCreees = 3;</code>). Mets-le <code>private</code> et donne une méthode pour le lire (3.15).
        Une <strong>constante</strong>, elle, peut rester <code>public</code> : elle ne peut pas être modifiée.</p>`)}
    `,

    schema: H`
      ${TRACE({
        titre: 'Un compteur partagé par toutes les voitures',
        code: H`
          public class Voiture {
              public static final int PTAC_MAX = 3500;
              private static int nbVoitureCreees = 0;
              private int poids;
              public Voiture(int poids) {
                  this.poids = poids;
                  nbVoitureCreees++;
              }
          }
          // dans main :
          Voiture a = new Voiture(1200);
          Voiture b = new Voiture(2500);
        `,
        steps: [
          { l: [2, 3], statiques: { Voiture: [['PTAC_MAX', '3500'], ['nbVoitureCreees', '0']] }, pile: { main: [] },
            note: H`Les attributs <code>static</code> existent <strong>dès que la classe est chargée</strong>, avant tout objet. Ils sont rangés avec la classe, pas dans un objet.` },
          { l: [11, 6], statiques: { Voiture: [['PTAC_MAX', '3500'], ['nbVoitureCreees', '0']] }, pile: { main: [] }, tas: [{ id: '1', type: 'Voiture', champs: [['poids', '1200']] }],
            note: H`Premier objet : il contient <strong>seulement</strong> <code>poids</code> (attribut d'instance).` },
          { l: [11, 7], statiques: { Voiture: [['PTAC_MAX', '3500'], ['nbVoitureCreees', '1']] }, pile: { main: [['a', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['poids', '1200']] }],
            note: H`Le compteur <strong>partagé</strong> passe à 1.` },
          { l: [12, 6, 7], statiques: { Voiture: [['PTAC_MAX', '3500'], ['nbVoitureCreees', '2']] }, pile: { main: [['a', '@1'], ['b', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['poids', '1200']] }, { id: '2', type: 'Voiture', champs: [['poids', '2500']] }],
            note: H`Deuxième objet, avec son propre <code>poids</code>. Le compteur, lui, est le même pour tous : 2.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Galerie {
            public static final int MASSE_MAX = 150;     // constante de classe (slide 27)
        }

        if (maVoiture.getWeightLimite() <= Galerie.MASSE_MAX) { … }   // par le nom de la classe

        System.out.println("Poids maxi : " + Voiture.PTAC_MAX);
        Voiture.PTAC_MAX = 4000;                         // ✗ erreur : final
      `}
    `,

    tp: H`
      <p><strong>TP2</strong> : pour chaque classe que tu écris, demande-toi quelles données sont <strong>propres à chaque objet</strong>
      et lesquelles sont <strong>communes</strong> à toute la classe.</p>
    `,

    exercice: H`
      ${EX(H`<p>Après <code>new Voiture(1000); new Voiture(1500); new Voiture(900);</code>, combien d'exemplaires de <code>poids</code> et de <code>nbVoitureCreees</code> existent ? Que vaut <code>nbVoitureCreees</code> ?</p>`,
        H`<p>3 exemplaires de <code>poids</code> (un par objet), 1 seul de <code>nbVoitureCreees</code>, qui vaut <strong>3</strong>.</p>`)}
      ${EX(H`<p>Déclare une constante de classe pour le nombre maximum de pages d'un <code>Livre</code> (1000), et écris comment l'utiliser depuis <code>main</code>.</p>`,
        H`${J`
          public class Livre {
              public static final int PAGES_MAX = 1000;
          }
          // dans main :
          System.out.println(Livre.PAGES_MAX);
        `}`)}
    `,

    prerequis: H`<p><a href="#ch03-01">3.1</a> — attributs ; <a href="#ch02-03">2.3</a> — <code>final</code>.</p>`
  },

  /* ======================================================================
     3.15 — Méthodes de classe
     ====================================================================== */
  {
    id: 'ch03-15',
    court: "Méthodes de classe",
    resume: "Méthode static : appelée par le nom de la classe ; elle ne peut pas utiliser les attributs d'un objet.",
    essentiel: [
      "Une méthode <code>static</code> ne concerne <strong>aucun objet</strong> : on l'appelle par le nom de la classe.",
      "Utile pour lire un attribut <code>static</code> privé ou faire un calcul.",
      "Erreur classique : utiliser un <strong>attribut d'instance</strong> dans une méthode <code>static</code>."
    ],
    titre: 'Méthodes de classe (static) et l\'erreur classique',
    motsCles: 'methode de classe static nom de la classe attribut instance erreur non-static',

    definition: H`
      ${J`
        public class Voiture {
            private static int nbVoitureCreees;          // attribut de classe privé

            public static int getNbVoitureCreees() {     // méthode de classe pour le lire
                return Voiture.nbVoitureCreees;
            }
        }
        System.out.println("Nbre Instance : " + Voiture.getNbVoitureCreees());
      `}
      <p>Le cours donne trois usages : des méthodes qui ne s'intéressent à aucun objet, des calculs internes, et la lecture
      d'un attribut de classe <code>private</code>.</p>
    `,

    racine: H`
      <h4>Pourquoi l'erreur « non-static variable cannot be referenced from a static context » ?</h4>
      <p>Une méthode <code>static</code> est appelée par la classe : <code>Voiture.isGalerieInstall()</code>. Aucun objet n'est donné
      à la méthode (pas de <code>this</code>, 2.9). Si elle parle de <code>laGalerie</code>, la question est :
      « la galerie de <strong>quelle</strong> voiture ? ». Il peut y en avoir zéro, une ou cent. Java refuse de compiler.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Pourquoi une méthode static ne voit pas les attributs d\'instance (exemple du cours)',
        sens: 'v',
        noeuds: [
          { t: 'Voiture.isGalerieInstall()', s: 'appel par le nom de la classe', note: H`On appelle la méthode sur la classe, pas sur une voiture.` },
          { t: 'Méthode static', s: 'aucun objet reçu (pas de this)', kind: 'tool', note: H`La méthode ne reçoit aucun objet.` },
          { t: 'return (laGalerie != null)', s: 'laGalerie est un attribut d\'instance', kind: 'tool', note: H`Elle veut lire <code>laGalerie</code>, qui existe une fois <strong>par voiture</strong>.` },
          { t: 'La galerie de quelle voiture ?', s: '0, 1 ou 100 voitures possibles', kind: 'jvm', note: H`Impossible de savoir de quelle voiture on parle.` },
          { t: 'Erreur de compilation', s: 'non-static variable laGalerie cannot be referenced from a static context', kind: 'out', note: H`Solution : enlever <code>static</code> (méthode d'instance), ou passer la voiture en paramètre.` }
        ]
      })}
      ${TRACE({
        titre: 'Une méthode static lit un attribut static',
        code: H`
          public static int getNbVoitureCreees() {
              return nbVoitureCreees;
          }
          // dans main :
          int n = Voiture.getNbVoitureCreees();
        `,
        steps: [
          { l: 5, statiques: { Voiture: [['nbVoitureCreees', '2']] }, pile: { main: [] }, note: H`Deux voitures ont déjà été créées : le compteur partagé vaut 2.` },
          { l: [5, 1], statiques: { Voiture: [['nbVoitureCreees', '2']] }, pile: { main: [], getNbVoitureCreees: [] },
            note: H`Appel par le nom de la classe : la méthode n'a <strong>pas de this</strong>, et n'en a pas besoin.` },
          { l: 2, statiques: { Voiture: [['nbVoitureCreees', '2']] }, pile: { main: [], getNbVoitureCreees: [] },
            note: H`Elle lit un attribut <code>static</code> : il n'en existe qu'un, il n'y a pas d'ambiguïté.` },
          { l: 5, statiques: { Voiture: [['nbVoitureCreees', '2']] }, pile: { main: [['n', '2']] }, note: H`Résultat : 2.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Voiture {
            private static double vitesseMaxAutorisee = 130;
            private Galerie laGalerie;

            public static double vitesseMaxToleree() {    // ✓ utilise un attribut static
                return vitesseMaxAutorisee * 1.10;
            }
            public static boolean isGalerieInstall() {
                return (laGalerie != null);               // ✗ erreur : laGalerie n'est pas static
            }
            public boolean aUneGalerie() {                // ✓ version correcte : méthode d'instance
                return (laGalerie != null);
            }
        }
        double v = Voiture.vitesseMaxToleree();           // 143.0
      `}
    `,

    tp: H`
      <p><strong>TP2 §I.2 question 3</strong> : tu écriras une même méthode en version instance, puis en version <code>static</code>.</p>
      <p><strong>À comparer :</strong> comment on les appelle, et laquelle te paraît la plus naturelle.</p>
    `,

    exercice: H`
      ${EX(H`<p>Ces méthodes de la classe <code>Livre</code> compilent-elles ?</p>${J`
          private String titre;
          private static int nbLivres;

          public static int getNbLivres() { return nbLivres; }      // (a)
          public static String getTitre() { return titre; }         // (b)
          public String resume() { return titre + " / " + nbLivres; } // (c)
        `}`,
        H`<p>(a) oui. (b) <strong>non</strong> : <code>titre</code> est un attribut d'instance, inutilisable dans une méthode static.
          (c) oui : une méthode d'instance peut utiliser les deux.</p>`)}
      ${EX(H`<p>Comment appelle-t-on <code>getNbLivres()</code> depuis <code>main</code> ?</p>`,
        H`<p><code>Livre.getNbLivres()</code> : par le nom de la classe.</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-09">2.9</a> — static vs instance ; <a href="#ch03-14">3.14</a> — attributs de classe.</p>`
  },

  /* ======================================================================
     3.16 — Tableaux d'objets
     ====================================================================== */
  {
    id: 'ch03-16',
    court: "Tableaux d'objets",
    resume: "Un tableau d'objets contient des références : il faut créer chaque objet.",
    essentiel: [
      "<code>new Voiture[3]</code> crée 3 cases qui valent <code>null</code> : <strong>aucune voiture n'est créée</strong>.",
      "Chaque case doit recevoir un objet : <code>monTab[0] = new Voiture(5);</code>",
      "Varargs avec des objets : <code>ajouterPassager(String... noms)</code> se manipule comme un tableau."
    ],
    titre: 'Tableaux d\'objets (et varargs avec des objets)',
    motsCles: 'tableau objets null reference new varargs passagers nullpointerexception',

    definition: H`
      <p>Mêmes 3 étapes que pour un tableau de nombres (2.7) :</p>
      ${J`
        Voiture[] monTableau;                 // 1. déclaration
        monTableau = new Voiture[3];          // 2. dimensionnement : 3 cases à null
        monTableau[0] = new Voiture(5);       // 3. initialisation : un objet par case
        monTableau[1] = new Voiture(7);
        monTableau[2] = new Voiture(8);

        // ou en une fois :
        Voiture[] monTab = { new Voiture(5), new Voiture(7), new Voiture(8) };
      `}
    `,

    racine: H`
      <h4>Pourquoi les cases valent <code>null</code> ?</h4>
      <p>Un tableau d'objets contient des <strong>références</strong>, pas des objets. <code>new Voiture[3]</code> crée le tableau
      (3 flèches vides), mais Java ne sait pas comment construire les voitures (quelle puissance ?). C'est à toi de faire un
      <code>new</code> par case. Oublier une case → <code>NullPointerException</code> quand on l'utilise.</p>
      <h4>Varargs avec des objets</h4>
      <p>Comme en 2.10 : <code>String... tab</code> est un tableau. On peut appeler la méthode avec plusieurs valeurs ou avec un tableau.
      Le varargs doit être en <strong>dernier</strong>, et une méthode varargs a la <strong>priorité la plus faible</strong> en cas de surcharge.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Un tableau de références, rempli case par case',
        code: H`
          Voiture[] monTab = new Voiture[3];
          monTab[0] = new Voiture(5);
          monTab[1] = new Voiture(7);
          monTab[0].demarre();
          monTab[2].demarre();
        `,
        steps: [
          { l: 1, pile: { main: [['monTab', '@t']] }, tas: [{ id: 't', type: 'Voiture[]', cases: ['null', 'null', 'null'] }],
            note: H`Le tableau existe, mais ses 3 cases valent <code>null</code> : <strong>aucune voiture</strong> n'est créée.` },
          { l: 2, pile: { main: [['monTab', '@t']] }, tas: [{ id: 't', type: 'Voiture[]', cases: ['@a', 'null', 'null'] }, { id: 'a', type: 'Voiture', champs: [['puissance', '5'], ['estDemarree', 'false']] }],
            note: H`Une voiture est créée, et sa référence est rangée dans la case 0.` },
          { l: 3, pile: { main: [['monTab', '@t']] }, tas: [{ id: 't', type: 'Voiture[]', cases: ['@a', '@b', 'null'] }, { id: 'a', type: 'Voiture', champs: [['puissance', '5'], ['estDemarree', 'false']] }, { id: 'b', type: 'Voiture', champs: [['puissance', '7'], ['estDemarree', 'false']] }],
            note: H`Case 1 remplie. La case 2 a été oubliée.` },
          { l: 4, pile: { main: [['monTab', '@t']] }, tas: [{ id: 't', type: 'Voiture[]', cases: ['@a', '@b', 'null'] }, { id: 'a', type: 'Voiture', champs: [['puissance', '5'], ['estDemarree', 'true']] }, { id: 'b', type: 'Voiture', champs: [['puissance', '7'], ['estDemarree', 'false']] }],
            note: H`On suit la flèche de la case 0 et on démarre cette voiture.` },
          { l: 5, pile: { main: [['monTab', '@t']] }, tas: [{ id: 't', type: 'Voiture[]', cases: ['@a', '@b', 'null'] }, { id: 'a', type: 'Voiture', champs: [['puissance', '5'], ['estDemarree', 'true']] }, { id: 'b', type: 'Voiture', champs: [['puissance', '7'], ['estDemarree', 'false']] }],
            out: 'Exception in thread "main" java.lang.NullPointerException',
            note: H`La case 2 vaut <code>null</code> : pas d'objet à qui envoyer le message.` }
        ]
      })}
    `,

    code: H`
      ${J`
        for (int i = 0; i < monTableau.length; i++) {
            monTableau[i].demarre();          // (le cours écrit println(… .demarre()) : erreur, demarre est void)
        }

        // Varargs avec des objets (slides 30-31)
        public void ajouterPassager(String... tab) {
            for (String current : tab) {
                System.out.println(current);
            }
        }
        maVoiture.ajouterPassager("Ali", "Khalid", "Jamal");   // plusieurs valeurs
        String[] passagers = {"Ali", "Khalid", "Jamal"};
        maVoiture.ajouterPassager(passagers);                   // ou un tableau
        maVoiture.ajouterPassager();                            // ou rien du tout (tableau vide)
      `}
    `,

    tp: H`
      <p><strong>TP2 §IV.2</strong> : une de tes classes devra contenir plusieurs objets du même type.</p>
      <p><strong>À vérifier :</strong> as-tu bien créé <strong>chaque objet</strong>, et pas seulement le tableau ?</p>
    `,

    exercice: H`
      ${EX(H`<p>Que contient <code>lv</code> après <code>Livre[] lv = new Livre[2];</code> ? Combien d'objets <code>Livre</code> existent ?</p>`,
        H`<p>Deux cases qui valent <code>null</code>. <strong>Zéro</strong> objet <code>Livre</code>.</p>`)}
      ${EX(H`<p>Écris une boucle qui crée 3 lampes dans <code>Lampe[] lampes = new Lampe[3];</code> puis les allume toutes.</p>`,
        H`${J`
          for (int i = 0; i < lampes.length; i++) {
              lampes[i] = new Lampe();   // créer chaque objet
          }
          for (Lampe l : lampes) {
              l.allumer();
          }
        `}`)}
    `,

    prerequis: H`<p><a href="#ch02-07">2.7</a> — tableaux ; <a href="#ch03-04">3.4</a> — <code>null</code> et <code>NullPointerException</code> ; <a href="#ch02-10">2.10</a> — varargs.</p>`
  }
  ]
});
