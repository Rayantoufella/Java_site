/* ==========================================================================
   Chapitre 05 — Héritage et Polymorphisme      (TP associés : TP3 ex.2 + TP4)
   Niveau : débutant. Exemples : slides du cours (Voiture, VoitureElectrique,
   Point / Pointcol, Forme / Cercle / Rectangle / Stockage, VoitureDecapotable,
   DeuxChevaux, C3Pluriel, Demarrable / Ordinateur / Personne, Galerie, Moteur)
   ou exemples NOUVEAUX (Instrument, Guitare, Piano, Animal…).
   Jamais Employe / Vehicule du parc / Camion / Autocar / Motorisation /
   Decapotable / Carburant / Parc (TP3, TP4).
   ========================================================================== */
JR.registerChapter({
  id: 'ch05',
  workflow: [
    { t: "Voir un objet sous plusieurs types", d: "Une fille <strong>est une</strong> mère : on peut la ranger dans une variable du type de la mère.", n: ["ch05-01", "ch05-02"] },
    { t: "Compilation contre exécution", d: "Le compilateur regarde le type de la <strong>variable</strong> ; la JVM exécute la méthode de l'<strong>objet réel</strong>.", n: ["ch05-03", "ch05-04"] },
    { t: "Revenir au type réel", d: "<code>instanceof</code> pour tester, le cast pour récupérer les méthodes cachées, <code>equals</code> pour comparer.", n: ["ch05-05", "ch05-06"] },
    { t: "Des classes incomplètes", d: "Une méthode <code>abstract</code> n'a pas de corps : chaque fille doit l'écrire.", n: ["ch05-07"] },
    { t: "Des contrats", d: "Une <code>interface</code> liste des méthodes à fournir. Une classe peut en implémenter plusieurs.", n: ["ch05-08", "ch05-09"] },
    { t: "Copier et imbriquer", d: "<code>Cloneable</code> pour dupliquer un objet ; classes internes et anonymes.", n: ["ch05-10", "ch05-11"] }
  ],

  intro: H`
    <p>Dans ce chapitre, un même objet peut être <strong>vu sous plusieurs types</strong>. Une
    <code>VoitureElectrique</code> est une <code>VoitureElectrique</code>, mais aussi une <code>Voiture</code>,
    et aussi un <code>Object</code>. C'est le <strong>polymorphisme</strong> (« plusieurs formes »).</p>
    <p>La phrase à retenir pour tout le chapitre : <strong>le compilateur regarde le type de la variable,
    la JVM exécute la méthode de l'objet réel</strong>.</p>
    ${CALL('info', 'Pour le TP4 : les énumérations', H`<p>Le TP4 utilise une <strong>énumération</strong>
      (<code>enum</code>). En deux lignes : un <code>enum</code> est
      un type qui n'a qu'une <strong>liste fixe de valeurs</strong>, par exemple
      <code>enum Saison { HIVER, PRINTEMPS, ETE, AUTOMNE }</code>. On l'utilise comme un type :
      <code>Saison s = Saison.ETE;</code> et on peut le tester dans un <code>switch</code>.</p>`)}
  `,

  notions: [

  /* ======================================================================
     5.1 — Définition du polymorphisme
     ====================================================================== */
  {
    id: 'ch05-01',
    court: "Définition du polymorphisme",
    resume: "Un objet peut être vu comme une instance de sa classe, mais aussi de toutes ses classes mères.",
    essentiel: [
      "<strong>Polymorphisme</strong> : un même objet peut être perçu sous <strong>plusieurs types</strong>.",
      "Si <code>B extends A</code>, alors <code>B</code> est un <strong>sous-type</strong> de <code>A</code> : un objet <code>B</code> est aussi un <code>A</code>.",
      "Un objet ne change jamais de classe. Ce qui change, c'est le <strong>point de vue</strong> (le type de la variable)."
    ],
    titre: 'Le polymorphisme : un objet, plusieurs types',
    motsCles: 'polymorphisme definition sous-type type voitureelectrique voiture object plusieurs formes',

    definition: H`
      <p>Un langage objet est <strong>polymorphe</strong> s'il permet de voir un objet comme une instance de
      classes différentes, selon les besoins.</p>
      <p>Si la classe <code>B</code> hérite de la classe <code>A</code>, alors <code>B</code> est un
      <strong>sous-type</strong> de <code>A</code> : partout où on attend un <code>A</code>, on peut donner un
      <code>B</code>.</p>
      ${J`
        public class VoitureElectrique extends Voiture { ... }   // exemple du cours

        VoitureElectrique voitureLarochelle = new VoitureElectrique(...);
        // voitureLarochelle est une VoitureElectrique
        // ... mais aussi une Voiture
        // ... et aussi un Object (toute classe hérite de Object)
      `}
      <p><strong>Sous-type</strong> = un type plus précis, qui peut remplacer le type plus général.</p>
    `,

    racine: H`
      <h4>Le problème</h4>
      <p>Une flotte contient des voitures normales et des voitures électriques. Sans polymorphisme, il faudrait un
      tableau pour chaque sorte, et une boucle pour chaque tableau. Avec le polymorphisme, un seul tableau de
      <code>Voiture</code> suffit : une voiture électrique <strong>est</strong> une voiture.</p>
      <h4>Ce qui se passe en mémoire</h4>
      <p>L'objet créé par <code>new VoitureElectrique(...)</code> contient <strong>tous</strong> les attributs :
      ceux de <code>Voiture</code> et ceux ajoutés par <code>VoitureElectrique</code>. Il peut donc rendre tous
      les services d'une voiture. C'est pour ça que Java accepte de le ranger dans une variable <code>Voiture</code>.</p>
      <h4>Le sens est important</h4>
      <p>Une <code>VoitureElectrique</code> est une <code>Voiture</code>. Mais une <code>Voiture</code> n'est pas
      forcément électrique : elle n'a peut-être pas de batterie. Le polymorphisme va toujours de la fille
      vers la mère.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Un seul objet, trois points de vue',
        sous: 'L\'objet ne change pas. Seul le type à travers lequel on le regarde change.',
        sens: 'h',
        noeuds: [
          { t: 'new VoitureElectrique(...)', s: 'un seul objet dans le tas', kind: 'jvm', note: H`L'objet contient les attributs de <code>Voiture</code> <strong>et</strong> ceux de <code>VoitureElectrique</code>.` },
          { t: 'vu comme VoitureElectrique', s: 'toutes ses méthodes', via: 'est une', kind: 'file', note: H`Avec une variable <code>VoitureElectrique</code>, on voit tout, y compris <code>getVoltage()</code>.` },
          { t: 'vu comme Voiture', s: 'méthodes de Voiture', via: 'est une', kind: 'file', note: H`Avec une variable <code>Voiture</code>, on ne voit que les méthodes de <code>Voiture</code>. L'objet, lui, n'a pas changé.` },
          { t: 'vu comme Object', s: 'toString, equals…', via: 'est un', kind: 'out', note: H`Toute classe hérite de <code>Object</code> : on peut ranger n'importe quel objet dans une variable <code>Object</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        VoitureElectrique ve = new VoitureElectrique();
        Voiture v = ve;          // OK : une VoitureElectrique est une Voiture
        Object o = ve;           // OK : tout objet est un Object

        Voiture v2 = new Voiture();
        VoitureElectrique ve2 = v2;   // ERREUR de compilation :
                                      // une Voiture n'est pas forcément électrique
      `}
      <p><code>ve</code>, <code>v</code> et <code>o</code> désignent <strong>le même objet</strong> : trois flèches
      vers une seule case du tas.</p>
    `,

    tp: H`
      <p><strong>TP3 ex.2 §3</strong> : un seul tableau doit accueillir plusieurs sortes d'objets d'une même
      famille.</p>
      <p><strong>À observer :</strong> quel type tu donnes aux cases du tableau pour que toutes les sortes y entrent.</p>
    `,

    exercice: H`
      ${EX(H`<p><code>class Guitare extends Instrument</code>. Lesquelles de ces lignes compilent ?</p>
        ${J`
          Instrument a = new Guitare();
          Guitare b = new Instrument();
          Object c = new Guitare();
        `}`,
        H`<p>La 1 et la 3. Une guitare est un instrument, et tout objet est un <code>Object</code>. La 2 est refusée :
        un instrument quelconque n'est pas forcément une guitare.</p>`)}
      ${EX(H`<p>Après <code>Instrument a = new Guitare();</code>, l'objet créé est-il une <code>Guitare</code> ou un
        <code>Instrument</code> ?</p>`,
        H`<p>C'est une <code>Guitare</code>, et il le reste toujours. Il est <strong>aussi</strong> un
        <code>Instrument</code>. La variable <code>a</code> le regarde seulement « comme un instrument ».</p>`)}
    `,

    prerequis: H`<p><a href="#ch04-01">4.1</a> — héritage ; <a href="#ch04-02">4.2</a> — la relation « est un » ;
      <a href="#ch04-09">4.9</a> — la classe <code>Object</code>.</p>`
  },

  /* ======================================================================
     5.2 — Surclassement
     ====================================================================== */
  {
    id: 'ch05-02',
    court: "Surclassement (upcasting)",
    resume: "Ranger un objet fille dans une variable du type mère : le compilateur ne voit plus que les méthodes de la mère.",
    essentiel: [
      "<strong>Surclassement</strong> (upcasting) : affecter un objet d'une sous-classe à une variable d'une super-classe. C'est automatique.",
      "À la <strong>compilation</strong>, l'objet est vu selon le <strong>type de la variable</strong>.",
      "Les méthodes propres à la fille sont <strong>cachées</strong> : <code>v.getVoltage()</code> est refusé si <code>v</code> est une <code>Voiture</code>."
    ],
    titre: 'Le surclassement (upcasting)',
    motsCles: 'surclassement upcasting compilation type de la reference getvoltage voiture voitureelectrique restreint',

    definition: H`
      <p>Le <strong>surclassement</strong> (en anglais <i>upcasting</i>) consiste à affecter à une variable d'un type
      <code>A</code> un objet dont la classe est une sous-classe (directe ou indirecte) de <code>A</code>.</p>
      ${J`
        Voiture voitureLarochelle = new VoitureElectrique(...);   // surclassement
      `}
      <p>À la <strong>compilation</strong>, cet objet est vu comme un objet du <strong>type de la variable</strong>
      (<code>Voiture</code>). Ses fonctionnalités sont <strong>restreintes</strong> à celles de <code>Voiture</code>.</p>
    `,

    racine: H`
      <h4>Pourquoi c'est automatique</h4>
      <p>Aller vers le type plus général ne risque rien : l'objet possède forcément toutes les méthodes de la mère.
      Java n'a donc pas besoin qu'on écrive un cast.</p>
      <h4>Pourquoi le compilateur cache des méthodes</h4>
      <p>Le compilateur ne lit que la ligne qu'il compile. Pour lui, <code>voitureLarochelle</code> est une
      <code>Voiture</code>. Plus loin, la variable pourrait contenir une voiture <strong>non</strong> électrique.
      Il refuse donc <code>getVoltage()</code> : il ne peut pas garantir que la méthode existera.</p>
      <h4>Comparaison avec le C++</h4>
      <p>C'est la même idée qu'un pointeur <code>Voiture*</code> qui désigne un objet <code>VoitureElectrique</code>
      en C++. En Java, il n'y a pas de pointeur visible : c'est toujours une référence.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Voiture v = new VoitureElectrique()',
        sous: 'La variable est de type Voiture, l\'objet est une VoitureElectrique. Le compilateur ne regarde que la variable.',
        code: H`
          public class Voiture {
              protected boolean estDemarree;
              public void demarre() { estDemarree = true; }
          }

          public class VoitureElectrique extends Voiture {
              private int voltage = 400;
              public int getVoltage() { return voltage; }
          }

          public class Test {
              public static void main(String[] argv) {
                  Voiture voitureLarochelle = new VoitureElectrique();
                  voitureLarochelle.demarre();
                  // voitureLarochelle.getVoltage();   ERREUR de compilation
              }
          }
        `,
        steps: [
          { l: 13, pile: { main: [['voitureLarochelle', '@1']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [['estDemarree', 'false'], ['voltage', '400']] }], note: H`L'objet créé est une <strong>VoitureElectrique</strong> : il a les deux attributs. La variable, elle, est déclarée <code>Voiture</code>.` },
          { l: 14, pile: { main: [['voitureLarochelle', '@1']], 'demarre()': [['this', '@1']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [['estDemarree', 'true'], ['voltage', '400']] }], note: H`<code>demarre()</code> existe dans <code>Voiture</code> : le compilateur accepte. La méthode met <code>estDemarree</code> à <code>true</code>.` },
          { l: 15, pile: { main: [['voitureLarochelle', '@1']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [['estDemarree', 'true'], ['voltage', '400']] }], note: H`<code>getVoltage()</code> n'existe pas dans <code>Voiture</code>. Le compilateur refuse : <i>cannot find symbol</i>. Pourtant l'objet a bien un voltage ! Il est seulement <strong>caché</strong> par le type de la variable.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Test {
            public static void main(String[] argv) {
                Voiture voitureLarochelle = new VoitureElectrique(...);
                voitureLarochelle.demarre();                         // OK : existe dans Voiture
                System.out.println(voitureLarochelle.getVoltage());  // ERREUR : pas dans Voiture
            }
        }
      `}
      ${O`
        Test.java:5: error: cannot find symbol
                System.out.println(voitureLarochelle.getVoltage());
                                                    ^
          symbol:   method getVoltage()
          location: variable voitureLarochelle of type Voiture
      `}
      <p>Le message le dit clairement : <i>variable voitureLarochelle of type Voiture</i>. Le compilateur raisonne
      avec le type de la variable.</p>
    `,

    tp: H`
      <p><strong>TP3 ex.2 §3</strong> : les objets rangés dans le tableau sont surclassés vers la classe de base.</p>
      <p><strong>À observer :</strong> quelles méthodes le compilateur accepte quand tu parcours ce tableau, et
      lesquelles il refuse.</p>
    `,

    exercice: H`
      ${EX(H`<p><code>Piano extends Instrument</code>. <code>Instrument</code> a <code>jouer()</code>, <code>Piano</code>
        ajoute <code>accorder()</code>. Après <code>Instrument i = new Piano();</code>, quels appels compilent :
        <code>i.jouer()</code>, <code>i.accorder()</code>, <code>i.toString()</code> ?</p>`,
        H`<p><code>i.jouer()</code> et <code>i.toString()</code> (hérité de <code>Object</code>). <code>i.accorder()</code>
        est refusé : <code>accorder</code> n'existe pas dans <code>Instrument</code>.</p>`)}
      ${EX(H`<p>Pourquoi le compilateur ne « devine » pas que <code>i</code> contient un <code>Piano</code> ?</p>`,
        H`<p>Parce que la valeur d'une variable peut changer pendant l'exécution (<code>i = new Guitare();</code>). Le
        compilateur ne connaît que le <strong>type déclaré</strong>, qui lui garantit seulement les méthodes
        d'<code>Instrument</code>.</p>`)}
    `,

    prerequis: H`<p><a href="#ch05-01">5.1</a> — sous-type ; <a href="#ch03-05">3.5</a> — une variable objet contient une référence.</p>`
  },

  /* ======================================================================
     5.3 — Liaison dynamique
     ====================================================================== */
  {
    id: 'ch05-03',
    court: "Liaison dynamique",
    resume: "À l'exécution, c'est la méthode de la classe réelle de l'objet qui est exécutée, pas celle du type de la variable.",
    essentiel: [
      "<strong>Liaison dynamique</strong> (lien dynamique, <i>late binding</i>) : la méthode à exécuter est choisie <strong>à l'exécution</strong>.",
      "Elle est cherchée dans la <strong>classe réelle de l'objet</strong>, puis en remontant vers les mères.",
      "Même dans le code de la mère, <code>this.identifie()</code> appelle la version de la fille si l'objet est une fille."
    ],
    titre: 'La liaison dynamique : compilation contre exécution',
    motsCles: 'liaison dynamique lien dynamique late binding dynamic binding execution point pointcol affiche identifie redefinition',

    definition: H`
      <p>Quand une méthode est appelée à travers une variable surclassée, c'est la méthode définie dans la
      <strong>classe effective</strong> (réelle) de l'objet qui est exécutée.</p>
      <p>La méthode à exécuter est déterminée <strong>à l'exécution</strong>, et non à la compilation. On parle de
      <strong>liaison tardive</strong>, <strong>lien dynamique</strong>, <i>dynamic binding</i> ou <i>late binding</i>.</p>
      <div class="table-wrap"><table>
        <thead><tr><th></th><th>À la compilation</th><th>À l'exécution</th></tr></thead>
        <tbody>
          <tr><td>Qui décide ?</td><td><code>javac</code></td><td>la JVM</td></tr>
          <tr><td>Que regarde-t-il ?</td><td>le <strong>type de la variable</strong></td><td>la <strong>classe réelle de l'objet</strong></td></tr>
          <tr><td>Question posée</td><td>« cette méthode existe-t-elle pour ce type ? »</td><td>« quelle version exécuter ? »</td></tr>
        </tbody>
      </table></div>
    `,

    racine: H`
      <h4>Le mécanisme</h4>
      <p>Chaque objet sait de quelle classe il est (c'est stocké avec lui dans le tas). Au moment de l'appel,
      la JVM part de cette classe et cherche la méthode. Si la classe ne l'a pas redéfinie, elle remonte à la mère,
      puis à la grand-mère… La première version trouvée est exécutée.</p>
      <h4>Pourquoi attendre l'exécution ?</h4>
      <p>Parce que le contenu d'une variable n'est connu qu'à l'exécution. Une même ligne <code>p.affiche()</code>,
      dans une boucle, peut désigner un <code>Point</code> au premier tour et un <code>Pointcol</code> au suivant.</p>
      <h4>Comparaison avec le C++</h4>
      <p>En C++, il faut écrire <code>virtual</code> pour obtenir ce comportement. En Java, c'est le
      <strong>comportement par défaut</strong> de toutes les méthodes d'instance (sauf <code>private</code>,
      <code>static</code> et <code>final</code>).</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Point et Pointcol : affiche() et identifie()',
        sous: 'L\'exemple du cours. Suis la variable p : la même ligne p.affiche() n\'exécute pas le même code.',
        code: H`
          public class Point {
              private int x, y;
              public Point(int x, int y) { this.x = x; this.y = y; }
              public void affiche() {
                  this.identifie();
                  System.out.println("Je suis en " + x + " " + y);
              }
              public void identifie() { System.out.println("Je suis un point"); }
          }

          public class Pointcol extends Point {
              private byte couleur;
              public Pointcol(int x, int y, byte couleur) { super(x, y); this.couleur = couleur; }
              public void affiche() {
                  super.affiche();
                  System.out.println("et ma couleur est : " + couleur);
              }
              public void identifie() { System.out.println("Je suis un point colore"); }
          }

          public class Test {
              public static void main(String[] argv) {
                  Point p = new Point(23, 45);
                  p.affiche();
                  Pointcol pc = new Pointcol(5, 5, (byte) 12);
                  p = pc;
                  p.affiche();
                  p = new Point(12, 45);
                  p.affiche();
              }
          }
        `,
        steps: [
          { l: 23, pile: { main: [['p', '@1']] }, tas: [{ id: '1', type: 'Point', champs: [['x', '23'], ['y', '45']] }], note: H`Un objet <code>Point</code>. Variable <code>Point</code>, objet <code>Point</code> : aucune surprise.` },
          { l: 5, pile: { main: [['p', '@1']], 'affiche() de Point': [['this', '@1']] }, tas: [{ id: '1', type: 'Point', champs: [['x', '23'], ['y', '45']] }], note: H`L'objet est un <code>Point</code> : la JVM exécute <code>Point.affiche()</code>. Elle appelle <code>this.identifie()</code>, et <code>this</code> est un <code>Point</code>.` },
          { l: 8, pile: { main: [['p', '@1']], 'affiche() de Point': [['this', '@1']], 'identifie() de Point': [['this', '@1']] }, tas: [{ id: '1', type: 'Point', champs: [['x', '23'], ['y', '45']] }], out: 'Je suis un point', note: H`Version de <code>Point</code>.` },
          { l: 6, pile: { main: [['p', '@1']], 'affiche() de Point': [['this', '@1']] }, tas: [{ id: '1', type: 'Point', champs: [['x', '23'], ['y', '45']] }], out: 'Je suis en 23 45', note: H`Fin du premier appel.` },
          { l: 25, pile: { main: [['p', '@1'], ['pc', '@2']] }, tas: [{ id: '1', type: 'Point', champs: [['x', '23'], ['y', '45']] }, { id: '2', type: 'Pointcol', champs: [['x', '5'], ['y', '5'], ['couleur', '12']] }], note: H`Un objet <code>Pointcol</code> : il a <code>x</code>, <code>y</code> (hérités) et <code>couleur</code>.` },
          { l: 26, pile: { main: [['p', '@2'], ['pc', '@2']] }, tas: [{ id: '1', type: 'Point', champs: [['x', '23'], ['y', '45']], gc: true }, { id: '2', type: 'Pointcol', champs: [['x', '5'], ['y', '5'], ['couleur', '12']] }], note: H`<strong>Surclassement</strong> : <code>p</code> (type <code>Point</code>) désigne maintenant le <code>Pointcol</code>. L'ancien <code>Point</code> n'est plus référencé : le GC pourra le libérer.` },
          { l: 15, pile: { main: [['p', '@2'], ['pc', '@2']], 'affiche() de Pointcol': [['this', '@2']] }, tas: [{ id: '2', type: 'Pointcol', champs: [['x', '5'], ['y', '5'], ['couleur', '12']] }], note: H`<strong>Liaison dynamique</strong> : le compilateur a vérifié que <code>Point</code> a <code>affiche()</code>, mais la JVM regarde l'objet : c'est un <code>Pointcol</code>. Elle exécute <code>Pointcol.affiche()</code>, qui commence par <code>super.affiche()</code>.` },
          { l: 5, pile: { main: [['p', '@2'], ['pc', '@2']], 'affiche() de Pointcol': [['this', '@2']], 'affiche() de Point': [['this', '@2']] }, tas: [{ id: '2', type: 'Pointcol', champs: [['x', '5'], ['y', '5'], ['couleur', '12']] }], note: H`On est dans le code de <code>Point</code>… mais <code>this</code> désigne toujours le <code>Pointcol</code>. <code>this.identifie()</code> est donc aussi choisi à l'exécution.` },
          { l: 18, pile: { main: [['p', '@2'], ['pc', '@2']], 'affiche() de Pointcol': [['this', '@2']], 'affiche() de Point': [['this', '@2']], 'identifie() de Pointcol': [['this', '@2']] }, tas: [{ id: '2', type: 'Pointcol', champs: [['x', '5'], ['y', '5'], ['couleur', '12']] }], out: 'Je suis un point colore', note: H`C'est la version de <strong>Pointcol</strong> qui s'exécute, même si l'appel vient du code de <code>Point</code>. Point clé du chapitre !` },
          { l: 6, pile: { main: [['p', '@2'], ['pc', '@2']], 'affiche() de Pointcol': [['this', '@2']], 'affiche() de Point': [['this', '@2']] }, tas: [{ id: '2', type: 'Pointcol', champs: [['x', '5'], ['y', '5'], ['couleur', '12']] }], out: 'Je suis en 5 5', note: H`Retour dans <code>Point.affiche()</code>, qui affiche les coordonnées.` },
          { l: 16, pile: { main: [['p', '@2'], ['pc', '@2']], 'affiche() de Pointcol': [['this', '@2']] }, tas: [{ id: '2', type: 'Pointcol', champs: [['x', '5'], ['y', '5'], ['couleur', '12']] }], out: 'et ma couleur est : 12', note: H`Retour dans <code>Pointcol.affiche()</code>, qui ajoute la couleur.` },
          { l: 28, pile: { main: [['p', '@3'], ['pc', '@2']] }, tas: [{ id: '2', type: 'Pointcol', champs: [['x', '5'], ['y', '5'], ['couleur', '12']] }, { id: '3', type: 'Point', champs: [['x', '12'], ['y', '45']] }], note: H`<code>p</code> désigne à nouveau un vrai <code>Point</code>.` },
          { l: 29, pile: { main: [['p', '@3'], ['pc', '@2']] }, tas: [{ id: '2', type: 'Pointcol', champs: [['x', '5'], ['y', '5'], ['couleur', '12']] }, { id: '3', type: 'Point', champs: [['x', '12'], ['y', '45']] }], out: 'Je suis un point\nJe suis en 12 45', note: H`Même ligne de code que plus haut, mais l'objet est un <code>Point</code> : versions de <code>Point</code>. La ligne <code>p.affiche()</code> a exécuté deux codes différents.` }
        ]
      })}
    `,

    code: H`
      ${O`
        Je suis un point
        Je suis en 23 45
        Je suis un point colore
        Je suis en 5 5
        et ma couleur est : 12
        Je suis un point
        Je suis en 12 45
      `}
      <p>C'est la sortie complète du programme du cours (vérifiée avec <code>javac</code>). À retenir : la 3ᵉ ligne
      vient de <code>Pointcol.identifie()</code>, appelée depuis le code de <code>Point</code>.</p>
    `,

    tp: H`
      <p><strong>TP3 ex.2 §3</strong> : dans la boucle d'affichage, une même ligne d'appel calcule des salaires
      différents.</p>
      <p><strong>À observer :</strong> quelle version de la méthode s'exécute pour chaque case du tableau. Ajoute un
      <code>println</code> dans chaque version pour le voir.</p>
    `,

    exercice: H`
      ${EX(H`<p>Qu'affiche ce code ?</p>${J`
          class Animal { void crier() { System.out.println("..."); } }
          class Chat extends Animal { void crier() { System.out.println("Miaou"); } }
          class Chien extends Animal { }

          Animal[] t = { new Chat(), new Chien(), new Animal() };
          for (Animal a : t) a.crier();
        `}`,
        H`${O`
          Miaou
          ...
          ...
        `}<p><code>Chat</code> a redéfini <code>crier()</code>. <code>Chien</code> ne l'a pas fait : la JVM remonte et
        trouve la version d'<code>Animal</code>.</p>`)}
      ${EX(H`<p>Dans <code>Point</code>, on remplace <code>this.identifie();</code> par <code>identifie();</code>. La 3ᵉ ligne
        de sortie change-t-elle ?</p>`,
        H`<p>Non. <code>identifie()</code> tout seul veut dire <code>this.identifie()</code>. La liaison reste dynamique.</p>`)}
      ${EX(H`<p>Et si <code>identifie()</code> était déclarée <code>private</code> dans <code>Point</code> ?</p>`,
        H`<p>Alors <code>Point.affiche()</code> appellerait toujours la version de <code>Point</code> : une méthode
        <code>private</code> n'est pas redéfinissable, il n'y a pas de liaison dynamique. On obtiendrait
        <code>Je suis un point</code> même pour un <code>Pointcol</code>.</p>`)}
    `,

    prerequis: H`<p><a href="#ch04-05">4.5</a> — redéfinition ; <a href="#ch04-06">4.6</a> — <code>super</code> ;
      <a href="#ch05-02">5.2</a> — surclassement.</p>`
  },

  /* ======================================================================
     5.4 — Pourquoi le polymorphisme
     ====================================================================== */
  {
    id: 'ch05-04',
    court: "Pourquoi le polymorphisme",
    resume: "Un seul code traite toutes les sortes d'objets d'une famille, et on peut ajouter une nouvelle sorte sans le modifier.",
    essentiel: [
      "Plus besoin de tester la classe de chaque objet : on appelle la méthode, l'objet <strong>sait</strong> quoi faire.",
      "Ajouter une nouvelle sous-classe ne demande <strong>pas</strong> de modifier le code qui manipule la classe mère.",
      "C'est la 3ᵉ grande idée de l'objet, après l'<strong>encapsulation</strong> et l'<strong>héritage</strong>."
    ],
    titre: 'Pourquoi le polymorphisme ? L\'exemple des formes',
    motsCles: 'pourquoi polymorphisme avantages forme cercle rectangle stockage afficherforme extensible evolution maintenance',

    definition: H`
      <p>Le polymorphisme permet d'écrire un code qui manipule la <strong>classe de base</strong>, et qui marche
      pour toutes ses sous-classes, même celles écrites plus tard.</p>
      <p>Exemple du cours : une classe <code>Stockage</code> range des objets <code>Forme</code> (des
      <code>Cercle</code> et des <code>Rectangle</code>) dans un tableau, puis les affiche.</p>
      ${J`
        public class Stockage {
            private Forme[] liste;
            private int i = 0;                     // nombre de formes rangées
            public Stockage(int taille) { liste = new Forme[taille]; }
            public void ajouter(Forme f) {
                if (i < liste.length) { liste[i] = f; i++; }
            }
            public void afficherForme() {
                for (int k = 0; k < i; k++)        // jusqu'à i : seulement les cases remplies
                    liste[k].afficher();           // liaison dynamique
            }
        }
      `}
    `,

    racine: H`
      <h4>Sans polymorphisme</h4>
      <p>Il faudrait demander à chaque objet sa classe : « si c'est un cercle, affiche comme ça ; si c'est un
      rectangle, affiche comme ça ». Ajouter un triangle obligerait à modifier ce code partout où il apparaît.</p>
      <h4>Avec polymorphisme</h4>
      <p><code>liste[k].afficher()</code> laisse chaque objet répondre à sa façon. Pour ajouter un
      <code>Triangle</code>, on écrit seulement la classe <code>Triangle extends Forme</code> avec sa méthode
      <code>afficher()</code>. <code>Stockage</code> ne change pas d'une ligne.</p>
      <h4>Les avantages cités par le cours</h4>
      <p>Code plus simple et mieux organisé, programmes plus faciles à étendre, maintenance plus facile,
      développement plus rapide.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'afficherForme() sur un tableau de formes',
        sous: 'Un seul appel liste[k].afficher(), trois exécutions différentes.',
        code: H`
          public class Test {
              public static void main(String[] argv) {
                  Stockage monStock = new Stockage(10);
                  monStock.ajouter(new Cercle(2));
                  monStock.ajouter(new Rectangle(3, 4));
                  monStock.ajouter(new Cercle(5));
                  monStock.afficherForme();
              }
          }
        `,
        steps: [
          { l: 3, pile: { main: [['monStock', '@s']] }, tas: [{ id: 's', type: 'Stockage', champs: [['liste', '@t'], ['i', '0']] }, { id: 't', type: 'Forme[]', cases: ['null', 'null', 'null', '…'] }], note: H`Un tableau de 10 cases de type <code>Forme</code>, toutes à <code>null</code>.` },
          { l: 4, pile: { main: [['monStock', '@s']] }, tas: [{ id: 's', type: 'Stockage', champs: [['liste', '@t'], ['i', '1']] }, { id: 't', type: 'Forme[]', cases: ['@c1', 'null', 'null', '…'] }, { id: 'c1', type: 'Cercle', champs: [['rayon', '2']] }], note: H`Un <code>Cercle</code> entre dans une case <code>Forme</code> : surclassement automatique.` },
          { l: 6, pile: { main: [['monStock', '@s']] }, tas: [{ id: 's', type: 'Stockage', champs: [['liste', '@t'], ['i', '3']] }, { id: 't', type: 'Forme[]', cases: ['@c1', '@r', '@c2', '…'] }, { id: 'c1', type: 'Cercle', champs: [['rayon', '2']] }, { id: 'r', type: 'Rectangle', champs: [['l', '3'], ['h', '4']] }, { id: 'c2', type: 'Cercle', champs: [['rayon', '5']] }], note: H`Trois formes de deux classes différentes dans le même tableau.` },
          { l: 7, pile: { main: [['monStock', '@s']], 'afficherForme()': [['this', '@s'], ['k', '0']] }, tas: [{ id: 's', type: 'Stockage', champs: [['liste', '@t'], ['i', '3']] }, { id: 't', type: 'Forme[]', cases: ['@c1', '@r', '@c2', '…'] }, { id: 'c1', type: 'Cercle', champs: [['rayon', '2']] }, { id: 'r', type: 'Rectangle', champs: [['l', '3'], ['h', '4']] }, { id: 'c2', type: 'Cercle', champs: [['rayon', '5']] }], out: 'Cercle de rayon 2.0', note: H`<code>k = 0</code> : la case contient un <code>Cercle</code> → <code>Cercle.afficher()</code>.` },
          { l: 7, pile: { main: [['monStock', '@s']], 'afficherForme()': [['this', '@s'], ['k', '1']] }, tas: [{ id: 's', type: 'Stockage', champs: [['liste', '@t'], ['i', '3']] }, { id: 't', type: 'Forme[]', cases: ['@c1', '@r', '@c2', '…'] }, { id: 'c1', type: 'Cercle', champs: [['rayon', '2']] }, { id: 'r', type: 'Rectangle', champs: [['l', '3'], ['h', '4']] }, { id: 'c2', type: 'Cercle', champs: [['rayon', '5']] }], out: 'Rectangle 3.0 x 4.0', note: H`<code>k = 1</code> : même ligne de code, mais c'est un <code>Rectangle</code> → <code>Rectangle.afficher()</code>.` },
          { l: 7, pile: { main: [['monStock', '@s']], 'afficherForme()': [['this', '@s'], ['k', '2']] }, tas: [{ id: 's', type: 'Stockage', champs: [['liste', '@t'], ['i', '3']] }, { id: 't', type: 'Forme[]', cases: ['@c1', '@r', '@c2', '…'] }, { id: 'c1', type: 'Cercle', champs: [['rayon', '2']] }, { id: 'r', type: 'Rectangle', champs: [['l', '3'], ['h', '4']] }, { id: 'c2', type: 'Cercle', champs: [['rayon', '5']] }], out: 'Cercle de rayon 5.0', note: H`<code>k = 2</code>, puis la boucle s'arrête à <code>i = 3</code> : on ne touche jamais aux cases <code>null</code>.` }
        ]
      })}
      ${FLOW({
        titre: 'Ajouter un Triangle : ce qui change, ce qui ne change pas',
        sens: 'h',
        noeuds: [
          { t: 'Triangle extends Forme', s: 'nouveau fichier', kind: 'file', note: H`On écrit seulement la nouvelle classe et sa méthode <code>afficher()</code>.` },
          { t: 'monStock.ajouter(new Triangle())', s: 'surclassé en Forme', via: 'est une', kind: 'tool', note: H`<code>ajouter(Forme f)</code> accepte n'importe quelle forme.` },
          { t: 'Stockage', s: 'aucune ligne modifiée', via: 'liste[k].afficher()', kind: 'jvm', note: H`La liaison dynamique trouve <code>Triangle.afficher()</code> toute seule.` },
          { t: 'Le triangle s\'affiche', s: 'code existant intact', via: 'exécute', kind: 'out', note: H`C'est l'extensibilité promise par le cours.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public abstract class Forme {             // (abstract : notion 5.7)
            public abstract void afficher();
        }
        public class Cercle extends Forme {
            private double rayon;
            public Cercle(double r) { rayon = r; }
            public void afficher() { System.out.println("Cercle de rayon " + rayon); }
        }
        public class Rectangle extends Forme {
            private double l, h;
            public Rectangle(double l, double h) { this.l = l; this.h = h; }
            public void afficher() { System.out.println("Rectangle " + l + " x " + h); }
        }
      `}
      <p>Les dimensions sont des <code>double</code> : Java affiche <code>2.0</code>, <code>3.0 x 4.0</code>.</p>
    `,

    tp: H`
      <p><strong>TP3 ex.2 §3</strong> : calcul de la masse salariale sur un tableau qui mélange plusieurs sortes.</p>
      <p><strong>À observer :</strong> ta boucle n'a besoin d'aucun <code>if</code> sur la sorte d'objet. Imagine
      qu'on ajoute une 4ᵉ sorte : quelle partie de ton code faudrait-il modifier ?</p>
    `,

    exercice: H`
      ${EX(H`<p>On ajoute <code>class Carre extends Forme</code> avec sa méthode <code>afficher()</code>. Quelles classes
        faut-il modifier pour que <code>afficherForme()</code> affiche aussi les carrés ?</p>`,
        H`<p>Aucune. Seule la nouvelle classe <code>Carre</code> est écrite. <code>Stockage</code> ne change pas.</p>`)}
      ${EX(H`<p>Réécris <code>afficherForme()</code> <strong>sans</strong> polymorphisme (avec des tests sur la classe).
        Pourquoi est-ce pire ?</p>`,
        H`${J`
          if (liste[k] instanceof Cercle) { ... }
          else if (liste[k] instanceof Rectangle) { ... }
        `}<p>Chaque nouvelle forme oblige à ajouter un <code>else if</code> ici, et partout où ce genre de test existe.
        On oublie facilement un endroit : c'est une source de bugs.</p>`)}
    `,

    prerequis: H`<p><a href="#ch05-03">5.3</a> — liaison dynamique ; <a href="#ch03-16">3.16</a> — tableaux d'objets.</p>`
  },

  /* ======================================================================
     5.5 — Downcasting + instanceof
     ====================================================================== */
  {
    id: 'ch05-05',
    court: "Downcasting et instanceof",
    resume: "Le cast vers une sous-classe libère les méthodes cachées, mais il faut d'abord tester le type réel avec instanceof.",
    essentiel: [
      "<strong>Downcasting</strong> : conversion explicite vers une sous-classe, <code>(Rectangle) maForme</code>, pour retrouver ses méthodes.",
      "<code>objet instanceof Classe</code> renvoie <code>true</code> si l'objet <strong>est</strong> de cette classe (ou d'une de ses filles).",
      "Un cast impossible compile, mais lance une <code>ClassCastException</code> à l'exécution."
    ],
    titre: 'Le downcasting et instanceof',
    motsCles: 'downcasting cast conversion explicite instanceof classcastexception forme rectangle methodes cachees',

    definition: H`
      <p>Le <strong>downcasting</strong> force un objet surclassé à « libérer » les fonctionnalités cachées par le
      surclassement. C'est une <strong>conversion de type explicite</strong> (un cast), comme pour les primitifs.</p>
      ${J`
        ClasseA monObj = ...;
        ClasseB b = (ClasseB) monObj;     // ClasseB est une sous-classe de ClasseA
      `}
      <p>Pour que le cast marche, il faut qu'à l'exécution le <strong>type réel</strong> de <code>monObj</code> soit
      compatible avec <code>ClasseB</code>. On le teste avec <code>instanceof</code>, qui renvoie <code>true</code>
      ou <code>false</code>.</p>
    `,

    racine: H`
      <h4>Pourquoi un cast explicite ?</h4>
      <p>Aller vers la fille est <strong>risqué</strong> : une <code>Forme</code> n'est pas forcément un
      <code>Rectangle</code>. En écrivant le cast, tu dis au compilateur : « fais-moi confiance ». Il accepte, mais
      la JVM <strong>vérifie</strong> quand même à l'exécution.</p>
      <h4>Que vérifie la JVM ?</h4>
      <p>Elle regarde la classe réelle de l'objet. Si l'objet n'est pas un <code>Rectangle</code> (ni une fille de
      <code>Rectangle</code>), elle lance une <code>ClassCastException</code>. Le cast ne transforme jamais
      un objet : il change seulement le point de vue.</p>
      <h4>Comparaison avec le C</h4>
      <p>En C, un cast de pointeur ne vérifie rien : on lit la mémoire de travers sans erreur. Java vérifie
      toujours, d'où l'exception.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'instanceof, puis cast : réussi et raté',
        sous: 'Le cast ne change pas l\'objet. Il réussit seulement si l\'objet réel est compatible.',
        code: H`
          public class Test {
              public static void main(String[] argv) {
                  Forme maForme = new Rectangle(3, 4);
                  Rectangle monRectangle;
                  if (maForme instanceof Rectangle) {
                      monRectangle = (Rectangle) maForme;
                      System.out.println(monRectangle.getLargeur());
                  }
                  Forme autre = new Cercle(2);
                  Rectangle r = (Rectangle) autre;
              }
          }
        `,
        steps: [
          { l: 3, pile: { main: [['maForme', '@1']] }, tas: [{ id: '1', type: 'Rectangle', champs: [['l', '3'], ['h', '4']] }], note: H`Surclassement : la variable est une <code>Forme</code>, l'objet est un <code>Rectangle</code>. <code>maForme.getLargeur()</code> serait refusé.` },
          { l: 5, pile: { main: [['maForme', '@1'], ['monRectangle', '?']] }, tas: [{ id: '1', type: 'Rectangle', champs: [['l', '3'], ['h', '4']] }], note: H`<code>maForme instanceof Rectangle</code> : la JVM regarde l'objet réel → <code>true</code>.` },
          { l: 6, pile: { main: [['maForme', '@1'], ['monRectangle', '@1']] }, tas: [{ id: '1', type: 'Rectangle', champs: [['l', '3'], ['h', '4']] }], note: H`Le cast réussit. Aucun nouvel objet : <code>monRectangle</code> est une 2ᵉ flèche vers le <strong>même</strong> objet, mais de type <code>Rectangle</code>.` },
          { l: 7, pile: { main: [['maForme', '@1'], ['monRectangle', '@1']] }, tas: [{ id: '1', type: 'Rectangle', champs: [['l', '3'], ['h', '4']] }], out: '3.0', note: H`Les méthodes de <code>Rectangle</code> sont maintenant utilisables.` },
          { l: 9, pile: { main: [['maForme', '@1'], ['monRectangle', '@1'], ['autre', '@2']] }, tas: [{ id: '1', type: 'Rectangle', champs: [['l', '3'], ['h', '4']] }, { id: '2', type: 'Cercle', champs: [['rayon', '2']] }], note: H`Une autre forme, qui est un <code>Cercle</code>.` },
          { l: 10, pile: { main: [['maForme', '@1'], ['monRectangle', '@1'], ['autre', '@2']] }, tas: [{ id: '1', type: 'Rectangle', champs: [['l', '3'], ['h', '4']] }, { id: '2', type: 'Cercle', champs: [['rayon', '2']] }], out: 'Exception in thread "main" java.lang.ClassCastException: class Cercle cannot be cast to class Rectangle', note: H`Le compilateur a accepté (une <code>Forme</code> <em>pourrait</em> être un <code>Rectangle</code>). Mais à l'exécution, l'objet est un <code>Cercle</code> : <code>ClassCastException</code>, le programme s'arrête. C'est pour ça qu'on teste avec <code>instanceof</code> avant.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Test {                                  // exemple du cours
            public static void main(String[] argv) {
                Forme maForme = new Rectangle();
                // maForme ne donne accès qu'aux méthodes de Forme
                Rectangle monRectangle;
                if (maForme instanceof Rectangle) {
                    monRectangle = (Rectangle) maForme;
                    // méthodes spécifiques de Rectangle utilisables ici
                }
            }
        }
      `}
      ${CALL('info', 'instanceof et les classes filles', H`<p><code>x instanceof A</code> est vrai si l'objet est un
        <code>A</code> <strong>ou une fille de</strong> <code>A</code>. Un <code>Pointcol</code> est
        <code>instanceof Point</code>. Et <code>null instanceof A</code> vaut toujours <code>false</code>.</p>`)}
      ${CALL('warn', 'Cast entre classes sans lien', H`<p><code>(String) maForme</code> ne compile même pas :
        <code>Forme</code> et <code>String</code> n'ont aucun lien d'héritage, le compilateur sait que c'est
        impossible.</p>`)}
    `,

    tp: H`
      <p><strong>TP3 ex.1 g)</strong> : afficher séparément les éléments d'une seule sorte, à partir d'une liste
      qui mélange les sortes.</p>
      <p><strong>À observer :</strong> comment tu choisis les bons objets dans la liste, et ce qui se passe si tu
      castes sans tester.</p>
    `,

    exercice: H`
      ${EX(H`<p><code>Object o = "Bonjour";</code> Quelles lignes compilent ? Lesquelles plantent à l'exécution ?</p>${J`
          String s = (String) o;      // 1
          Integer i = (Integer) o;    // 2
          int n = o.length();         // 3
        `}`,
        H`<p>1 compile et marche. 2 compile mais lance <code>ClassCastException</code> (l'objet est une
        <code>String</code>). 3 ne compile pas : <code>length()</code> n'existe pas dans <code>Object</code>.</p>`)}
      ${EX(H`<p>Écris une méthode <code>static int compterCercles(Forme[] t)</code> qui compte les cercles d'un tableau
        (qui peut contenir des cases <code>null</code>).</p>`,
        H`${J`
          static int compterCercles(Forme[] t) {
              int n = 0;
              for (Forme f : t)
                  if (f instanceof Cercle) n++;    // false pour null : pas de test en plus
              return n;
          }
        `}`)}
    `,

    prerequis: H`<p><a href="#ch05-02">5.2</a> — surclassement ; <a href="#ch02-05">2.5</a> — cast des primitifs.</p>`
  },

  /* ======================================================================
     5.6 — Redéfinir equals(Object o)
     ====================================================================== */
  {
    id: 'ch05-06',
    court: "Redéfinir equals(Object)",
    resume: "Pour comparer le contenu de deux objets, on redéfinit equals(Object) : instanceof, cast, puis comparaison des attributs.",
    essentiel: [
      "<code>==</code> compare les <strong>références</strong> ; <code>equals</code> doit comparer les <strong>attributs</strong>.",
      "Signature exacte : <code>public boolean equals(Object o)</code>. Avec un autre paramètre, c'est une <strong>surcharge</strong>, pas une redéfinition.",
      "Recette : <code>if (!(o instanceof X)) return false;</code> puis cast, puis comparaison des attributs."
    ],
    titre: 'Redéfinir la méthode equals(Object o)',
    motsCles: 'equals redefinition object instanceof cast comparer attributs voiture == reference compatibilite',

    definition: H`
      <p>Deux façons de comparer deux objets d'une classe :</p>
      <ul>
        <li>une méthode à soi, par ex. <code>boolean comparer(Voiture v)</code> ;</li>
        <li><strong>redéfinir</strong> <code>boolean equals(Object o)</code> héritée de <code>Object</code>, pour rester
        compatible avec le reste de Java (les bibliothèques appellent <code>equals</code>).</li>
      </ul>
      ${J`
        public class Voiture {                                  // exemple du cours
            private int puissance;
            private boolean estDemarree;
            private double vitesse;

            public boolean equals(Object o) {
                if (!(o instanceof Voiture)) {                  // parenthèses obligatoires
                    return false;
                }
                Voiture maVoit = (Voiture) o;                   // downcasting
                return this.puissance == maVoit.puissance
                    && this.estDemarree == maVoit.estDemarree
                    && this.vitesse == maVoit.vitesse;
            }
        }
      `}
    `,

    racine: H`
      <h4>Pourquoi le paramètre est Object</h4>
      <p>C'est la signature de la méthode dans <code>Object</code>. Pour <strong>redéfinir</strong> (remplacer), il
      faut exactement la même signature. Avec <code>equals(Voiture v)</code>, on crée une
      <strong>deuxième</strong> méthode (surcharge), et une variable de type <code>Object</code> appellerait encore
      l'ancienne.</p>
      <h4>Pourquoi instanceof puis cast</h4>
      <p>On peut recevoir n'importe quel objet (une <code>String</code>, <code>null</code>…). <code>instanceof</code>
      élimine les cas impossibles sans exception. Le cast donne ensuite accès aux attributs de <code>Voiture</code>.</p>
      <h4>Et avec une fille ?</h4>
      <p>Une <code>VoitureElectrique</code> est <code>instanceof Voiture</code> : l'exemple du cours compare donc une voiture
      et une voiture électrique, et obtient <code>true</code> si les trois attributs communs sont égaux.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'maVoit.equals(o) : les étapes',
        sens: 'v',
        noeuds: [
          { t: 'equals(Object o)', s: 'o peut être n\'importe quoi', kind: 'file', note: H`Une <code>Voiture</code>, une <code>String</code>, <code>null</code>…` },
          { t: 'o instanceof Voiture ?', s: 'non → return false', via: 'tester', kind: 'tool', note: H`Élimine aussi <code>null</code> (<code>null instanceof</code> vaut <code>false</code>). Pas d'exception possible.` },
          { t: 'Voiture v = (Voiture) o', s: 'cast sûr', via: 'oui', kind: 'jvm', note: H`Le test vient de garantir que le cast réussira.` },
          { t: 'comparer les attributs', s: '==  pour les primitifs, equals pour les objets', via: 'puis', kind: 'out', note: H`Pour un attribut <code>String</code>, on utilise <code>equals</code>, jamais <code>==</code>.` }
        ]
      })}
      ${TRACE({
        titre: '== contre equals',
        sous: 'Deux voitures identiques, deux objets.',
        code: H`
          Voiture a = new Voiture(90);
          Voiture b = new Voiture(90);
          System.out.println(a == b);
          System.out.println(a.equals(b));
          Voiture c = a;
          System.out.println(a == c);
        `,
        steps: [
          { l: 2, pile: { main: [['a', '@1'], ['b', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '90']] }, { id: '2', type: 'Voiture', champs: [['puissance', '90']] }], note: H`Deux <code>new</code> : deux objets, avec le même contenu.` },
          { l: 3, pile: { main: [['a', '@1'], ['b', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '90']] }, { id: '2', type: 'Voiture', champs: [['puissance', '90']] }], out: 'false', note: H`<code>==</code> compare les flèches : elles n'arrivent pas au même objet.` },
          { l: 4, pile: { main: [['a', '@1'], ['b', '@2']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '90']] }, { id: '2', type: 'Voiture', champs: [['puissance', '90']] }], out: 'true', note: H`<code>equals</code> redéfinie compare les attributs : 90 = 90.` },
          { l: 6, pile: { main: [['a', '@1'], ['b', '@2'], ['c', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '90']] }, { id: '2', type: 'Voiture', champs: [['puissance', '90']] }], out: 'true', note: H`<code>c = a</code> copie la référence : même objet, <code>==</code> vaut <code>true</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Livre {
            private String titre;
            private int pages;
            public Livre(String t, int p) { titre = t; pages = p; }

            @Override                                   // vérifie la redéfinition
            public boolean equals(Object o) {
                if (!(o instanceof Livre)) return false;
                Livre l = (Livre) o;
                return pages == l.pages && titre.equals(l.titre);   // String : equals
            }
        }
      `}
      <p>Avec <code>@Override</code>, si tu te trompes de paramètre (<code>equals(Livre l)</code>), le compilateur
      t'avertit : <i>equals(Livre) in Livre does not override or implement a method from a supertype</i>.</p>
    `,

    tp: H`
      <p><strong>TP2 §1.3</strong> (déjà fait) : tu y as vu la différence entre <code>equals(Point)</code> et
      <code>equals(Object)</code>.</p>
      <p><strong>À observer maintenant :</strong> relis ta version avec le cast : que se passerait-il si on la
      comparait à une <code>String</code> ? Ajoute le test <code>instanceof</code>.</p>
    `,

    exercice: H`
      ${EX(H`<p>Trouve les deux erreurs :</p>${J`
          public boolean equals(Livre o) {
              Livre l = (Livre) o;
              return titre == l.titre && pages == l.pages;
          }
        `}`,
        H`<p>1) Le paramètre doit être <code>Object</code> (sinon c'est une surcharge). 2) <code>titre == l.titre</code>
        compare des références de <code>String</code> : il faut <code>titre.equals(l.titre)</code>. Et il manque le
        test <code>instanceof</code> avant le cast.</p>`)}
      ${EX(H`<p>Avec l'<code>equals</code> de <code>Voiture</code> du cours, que donne <code>maVoit.equals(null)</code> ?</p>`,
        H`<p><code>false</code>, sans exception : <code>null instanceof Voiture</code> vaut <code>false</code>.</p>`)}
    `,

    prerequis: H`<p><a href="#ch03-05">3.5</a> — <code>==</code> sur des objets ; <a href="#ch03-06">3.6</a> — <code>equals</code> ;
      <a href="#ch05-05">5.5</a> — <code>instanceof</code> et cast.</p>`
  },

  /* ======================================================================
     5.7 — Classes abstraites
     ====================================================================== */
  {
    id: 'ch05-07',
    court: "Classes abstraites",
    resume: "Une méthode abstract n'a pas de corps : la classe devient abstraite, non instanciable, et ses filles doivent l'implémenter.",
    essentiel: [
      "Méthode <code>abstract</code> = signature sans corps. On ne sait pas encore <strong>comment</strong> la faire.",
      "<strong>3 règles</strong> : une méthode abstraite rend la classe abstraite ; une classe abstraite n'est <strong>pas instanciable</strong> ; une fille doit implémenter toutes les méthodes abstraites, sinon elle est abstraite aussi.",
      "Écrire le corps d'une méthode abstraite, c'est l'<strong>implémenter</strong>, pas la redéfinir."
    ],
    titre: 'Les classes abstraites',
    motsCles: 'abstract classe abstraite methode abstraite instancier implementer voituredecapotable deuxchevaux c3pluriel replieletoit forme surface perimetre',

    definition: H`
      <p>Une <strong>méthode abstraite</strong> est déclarée avec sa signature, <strong>sans corps</strong>, et le mot
      <code>abstract</code>. Une classe qui contient une méthode abstraite est une <strong>classe abstraite</strong>.</p>
      ${J`
        public abstract class VoitureDecapotable extends Voiture {    // exemple du cours
            protected boolean toitReplie;
            public abstract void replieLeToit();      // pas de corps : ; à la place de { }
        }

        public class DeuxChevaux extends VoitureDecapotable {
            private boolean capoteAttachee;
            public void replieLeToit() {              // implémentation
                this.toitReplie = true;
                this.capoteAttachee = true;
            }
        }

        public class C3Pluriel extends VoitureDecapotable {
            private boolean arceauxRetires;
            public void replieLeToit() {              // autre implémentation
                this.toitReplie = true;
                this.arceauxRetires = true;
            }
        }
      `}
      <p><strong>Les 3 règles du cours</strong> :</p>
      <ol>
        <li>Si une seule méthode est abstraite, la classe devient abstraite.</li>
        <li>On ne peut pas instancier une classe abstraite (<code>new VoitureDecapotable()</code> est refusé).</li>
        <li>Une classe fille doit implémenter <strong>toutes</strong> les méthodes abstraites, sinon elle est aussi abstraite.</li>
      </ol>
    `,

    racine: H`
      <h4>Le problème</h4>
      <p>Toutes les décapotables savent replier leur toit, mais le mécanisme diffère : capote pour la 2CV, arceaux
      pour la C3 Pluriel. Dans la classe mère, on ne peut pas écrire un comportement par défaut qui ait du sens.</p>
      <h4>Pourquoi ne pas mettre un corps vide ?</h4>
      <p>Une fille pourrait oublier de la redéfinir, et le toit ne se replierait jamais, sans aucune erreur. Avec
      <code>abstract</code>, c'est le <strong>compilateur</strong> qui oblige chaque fille à fournir son code.</p>
      <h4>Pourquoi pas de new ?</h4>
      <p>Un objet <code>VoitureDecapotable</code> « pur » aurait une méthode sans code : que ferait
      <code>replieLeToit()</code> ? Java l'interdit donc. Mais on peut déclarer des <strong>variables</strong> de ce
      type et y ranger des filles : le polymorphisme marche.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Les 3 règles en action',
        sens: 'h',
        noeuds: [
          { t: 'VoitureDecapotable', s: 'abstract replieLeToit();', kind: 'file', note: H`Une méthode abstraite → la classe est <code>abstract</code> (règle 1).` },
          { t: 'new VoitureDecapotable()', s: 'refusé', via: 'règle 2', kind: 'tool', note: H`Erreur : <i>VoitureDecapotable is abstract; cannot be instantiated</i>.` },
          { t: 'DeuxChevaux / C3Pluriel', s: 'implémentent replieLeToit()', via: 'règle 3', kind: 'jvm', note: H`Classes concrètes : on peut faire <code>new</code>. Si une fille n'écrivait pas la méthode, elle devrait être déclarée <code>abstract</code>.` },
          { t: 'VoitureDecapotable v = new DeuxChevaux()', s: 'polymorphisme', via: 'surclassement', kind: 'out', note: H`La variable est du type abstrait, l'objet est concret. <code>v.replieLeToit()</code> exécute la version de <code>DeuxChevaux</code>.` }
        ]
      })}
      ${TRACE({
        titre: 'Deux décapotables, deux toits',
        code: H`
          public class Test {
              public static void main(String[] argv) {
                  VoitureDecapotable voitureAncienne = new DeuxChevaux();
                  voitureAncienne.replieLeToit();
                  VoitureDecapotable voitureRecente = new C3Pluriel();
                  voitureRecente.replieLeToit();
              }
          }
        `,
        steps: [
          { l: 3, pile: { main: [['voitureAncienne', '@1']] }, tas: [{ id: '1', type: 'DeuxChevaux', champs: [['toitReplie', 'false'], ['capoteAttachee', 'false']] }], note: H`Variable de type abstrait, objet concret <code>DeuxChevaux</code>.` },
          { l: 4, pile: { main: [['voitureAncienne', '@1']] }, tas: [{ id: '1', type: 'DeuxChevaux', champs: [['toitReplie', 'true'], ['capoteAttachee', 'true']] }], note: H`Liaison dynamique : la version de <code>DeuxChevaux</code> s'exécute (capote attachée).` },
          { l: 6, pile: { main: [['voitureAncienne', '@1'], ['voitureRecente', '@2']] }, tas: [{ id: '1', type: 'DeuxChevaux', champs: [['toitReplie', 'true'], ['capoteAttachee', 'true']] }, { id: '2', type: 'C3Pluriel', champs: [['toitReplie', 'true'], ['arceauxRetires', 'true']] }], note: H`Même appel, autre classe : arceaux retirés. Les deux objets ont <code>toitReplie</code>, attribut <code>protected</code> hérité de la classe abstraite.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public abstract class Forme {                // exemple du cours
            private double x, y;                     // position
            public void deplacer(double dx, double dy) { x += dx; y += dy; }   // méthode normale
            public abstract double perimetre();      // pas de sens sans savoir quelle forme
            public abstract double surface();
        }
      `}
      <p>Une classe abstraite peut avoir des <strong>attributs</strong>, des <strong>méthodes complètes</strong>
      (<code>deplacer</code>) et un <strong>constructeur</strong> (appelé par <code>super(...)</code> depuis les filles).
      Seules les méthodes abstraites sont incomplètes.</p>
      ${O`
        Test.java:9: error: VoitureDecapotable is abstract; cannot be instantiated
      `}
    `,

    tp: H`
      <p><strong>TP4 §I</strong> : la classe de base du parc est marquée <code>&lt;&lt;abstract&gt;&gt;</code> dans le
      diagramme.</p>
      <p><strong>À observer :</strong> essaie de faire <code>new</code> sur cette classe et lis l'erreur. Puis demande-toi
      quelles méthodes n'ont pas de sens au niveau de la classe de base.</p>
    `,

    exercice: H`
      ${EX(H`<p>Cette classe compile-t-elle ?</p>${J`
          public class Instrument {
              public abstract void jouer();
          }
        `}`,
        H`<p>Non : <i>Instrument is not abstract and does not override abstract method jouer()</i>. Règle 1 : il faut
        <code>public abstract class Instrument</code>.</p>`)}
      ${EX(H`<p><code>abstract class Animal { abstract void crier(); abstract void manger(); }</code>.
        <code>class Chat extends Animal</code> n'implémente que <code>crier()</code>. Que se passe-t-il ?</p>`,
        H`<p>Erreur de compilation (règle 3). Il faut implémenter <code>manger()</code> aussi, ou déclarer
        <code>abstract class Chat</code> (mais alors on ne pourra plus faire <code>new Chat()</code>).</p>`)}
      ${EX(H`<p>Une classe abstraite peut-elle avoir un constructeur, alors qu'on ne peut pas l'instancier ?</p>`,
        H`<p>Oui. Il initialise les attributs communs, et les filles l'appellent avec <code>super(...)</code> au moment
        de leur propre construction.</p>`)}
    `,

    prerequis: H`<p><a href="#ch04-05">4.5</a> — redéfinition ; <a href="#ch04-10">4.10</a> — <code>protected</code> ;
      <a href="#ch05-03">5.3</a> — liaison dynamique.</p>`
  },

  /* ======================================================================
     5.8 — Interfaces
     ====================================================================== */
  {
    id: 'ch05-08',
    court: "Interfaces",
    resume: "Une interface est un contrat : une liste de méthodes sans corps que les classes qui l'implémentent doivent fournir.",
    essentiel: [
      "<code>interface</code> = modèle pur : méthodes abstraites, aucun attribut d'instance, seulement des constantes.",
      "Une classe peut <code>implements</code> <strong>plusieurs</strong> interfaces, en plus d'un seul <code>extends</code>.",
      "Une interface est un <strong>type</strong> : <code>Demarrable d = new Voiture();</code>. Mais <code>new Demarrable()</code> est interdit."
    ],
    titre: 'Les interfaces',
    motsCles: 'interface implements demarrable voiture ordinateur personne contrat constante public static final heritage multiple extends',

    definition: H`
      <p>Quand toutes les méthodes d'une classe sont abstraites et qu'il n'y a aucun attribut, on obtient une
      <strong>interface</strong> : un <strong>modèle</strong> qui liste les méthodes que les classes doivent
      fournir.</p>
      ${J`
        public interface Demarrable {               // exemple du cours
            public void demarre();                  // pas de corps, pas de mot abstract
        }

        public class Voiture implements Demarrable {
            private boolean moteurAllume;
            public void demarre() { moteurAllume = true; }
        }

        public class Ordinateur implements Demarrable {
            private boolean estDemarre;
            public void demarre() { estDemarre = true; }
        }
      `}
      <ul>
        <li><code>implements</code> : la classe s'engage à écrire <strong>toutes</strong> les méthodes de l'interface.</li>
        <li>Plusieurs interfaces : <code>class X implements I1, I2</code> ; avec héritage :
        <code>class X extends Mere implements I1, I2</code>.</li>
        <li>Attributs : seulement des constantes (<code>public static final int CONST = 2;</code>).</li>
        <li>Une interface peut hériter d'une autre : <code>interface I2 extends I1</code>.</li>
        <li>Une interface n'est pas instanciable.</li>
      </ul>
    `,

    racine: H`
      <h4>Le problème</h4>
      <p>Une voiture et un ordinateur n'ont rien de commun dans une hiérarchie de classes. Pourtant, une personne
      veut pouvoir « démarrer » l'un ou l'autre. On ne peut pas les faire hériter d'une même mère juste pour ça,
      et Java interdit l'héritage multiple de classes.</p>
      <h4>La solution</h4>
      <p>Une interface décrit une <strong>capacité</strong> (« sait démarrer ») indépendamment de la famille. Une
      classe peut avoir <strong>une</strong> mère et <strong>plusieurs</strong> capacités. C'est la réponse de Java à
      l'héritage multiple du C++, sans ses problèmes (deux mères avec le même attribut).</p>
      <h4>Le gain</h4>
      <p><code>Personne</code> ne connaît que <code>Demarrable</code>. Elle peut démarrer une voiture, un ordinateur,
      et tout objet futur qui implémentera <code>Demarrable</code>, sans être modifiée.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Une personne démarre un objet sans connaître sa classe',
        sous: 'L\'exemple du cours : Personne ne connaît que l\'interface Demarrable.',
        code: H`
          public class Personne {
              private Demarrable objetDemarrable;
              public Personne(Demarrable dem) { objetDemarrable = dem; }
              public void mettreEnRoute() { objetDemarrable.demarre(); }
          }

          public class Test {
              public static void main(String[] argv) {
                  Demarrable dem1 = new Voiture();
                  Personne pers1 = new Personne(dem1);
                  pers1.mettreEnRoute();
                  Demarrable dem2 = new Ordinateur();
                  Personne pers2 = new Personne(dem2);
                  pers2.mettreEnRoute();
              }
          }
        `,
        steps: [
          { l: 9, pile: { main: [['dem1', '@v']] }, tas: [{ id: 'v', type: 'Voiture', champs: [['moteurAllume', 'false']] }], note: H`Variable de type <strong>interface</strong>, objet <code>Voiture</code>. C'est un surclassement vers l'interface.` },
          { l: 10, pile: { main: [['dem1', '@v'], ['pers1', '@p1']] }, tas: [{ id: 'v', type: 'Voiture', champs: [['moteurAllume', 'false']] }, { id: 'p1', type: 'Personne', champs: [['objetDemarrable', '@v']] }], note: H`La personne garde une référence de type <code>Demarrable</code> vers la voiture.` },
          { l: 4, pile: { main: [['dem1', '@v'], ['pers1', '@p1']], 'mettreEnRoute()': [['this', '@p1']] }, tas: [{ id: 'v', type: 'Voiture', champs: [['moteurAllume', 'true']] }, { id: 'p1', type: 'Personne', champs: [['objetDemarrable', '@v']] }], note: H`<code>objetDemarrable.demarre()</code> : liaison dynamique vers <code>Voiture.demarre()</code>.` },
          { l: 13, pile: { main: [['dem1', '@v'], ['pers1', '@p1'], ['dem2', '@o'], ['pers2', '@p2']] }, tas: [{ id: 'v', type: 'Voiture', champs: [['moteurAllume', 'true']] }, { id: 'p1', type: 'Personne', champs: [['objetDemarrable', '@v']] }, { id: 'o', type: 'Ordinateur', champs: [['estDemarre', 'false']] }, { id: 'p2', type: 'Personne', champs: [['objetDemarrable', '@o']] }], note: H`Une autre personne, avec un <code>Ordinateur</code>. La classe <code>Personne</code> est la même.` },
          { l: 4, pile: { main: [['dem1', '@v'], ['pers1', '@p1'], ['dem2', '@o'], ['pers2', '@p2']], 'mettreEnRoute()': [['this', '@p2']] }, tas: [{ id: 'v', type: 'Voiture', champs: [['moteurAllume', 'true']] }, { id: 'p1', type: 'Personne', champs: [['objetDemarrable', '@v']] }, { id: 'o', type: 'Ordinateur', champs: [['estDemarre', 'true']] }, { id: 'p2', type: 'Personne', champs: [['objetDemarrable', '@o']] }], note: H`Même ligne 4, mais cette fois <code>Ordinateur.demarre()</code>. La personne n'a jamais su ce qu'elle démarrait.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public interface Eclairable {
            int PUISSANCE_MAX = 100;           // = public static final, automatiquement
            void allumer();                    // = public abstract, automatiquement
            void eteindre();
        }
        public interface Reglable extends Eclairable {   // une interface hérite d'une autre
            void regler(int niveau);
        }
        public class Lampadaire extends Mobilier implements Reglable {
            private int niveau;
            public void allumer()  { niveau = PUISSANCE_MAX; }
            public void eteindre() { niveau = 0; }
            public void regler(int n) { niveau = n; }    // les 3 méthodes sont obligatoires
        }
      `}
      <p><code>Lampadaire</code> implémente <code>Reglable</code>, donc aussi <code>Eclairable</code> (héritée) : il doit
      écrire les <strong>trois</strong> méthodes. Il est à la fois un <code>Mobilier</code>, un <code>Reglable</code>
      et un <code>Eclairable</code>.</p>
    `,

    tp: H`
      <p><strong>TP4 §I</strong> : la classe de base implémente une interface, et une seule des filles en implémente
      une deuxième.</p>
      <p><strong>À observer :</strong> où les méthodes de chaque interface doivent être écrites, et ce que dit le
      compilateur si une classe en oublie une.</p>
    `,

    exercice: H`
      ${EX(H`<p>Lesquelles de ces lignes compilent ?</p>${J`
          Demarrable d1 = new Ordinateur();   // 1
          Demarrable d2 = new Demarrable();   // 2
          Ordinateur o = d1;                  // 3
          Ordinateur o2 = (Ordinateur) d1;    // 4
        `}`,
        H`<p>1 oui (surclassement). 2 non : une interface n'est pas instanciable. 3 non : il faut un cast (downcasting).
        4 oui, et marche à l'exécution car l'objet est bien un <code>Ordinateur</code>.</p>`)}
      ${EX(H`<p>Dans une interface, on écrit <code>int MAX = 10;</code>. Peut-on faire <code>MAX = 20;</code> dans une classe
        qui l'implémente ?</p>`,
        H`<p>Non : un attribut d'interface est automatiquement <code>public static final</code>. C'est une constante.</p>`)}
    `,

    prerequis: H`<p><a href="#ch05-07">5.7</a> — méthodes abstraites ; <a href="#ch04-03">4.3</a> — pas d'héritage multiple de classes.</p>`
  },

  /* ======================================================================
     5.9 — Classes abstraites VS interfaces
     ====================================================================== */
  {
    id: 'ch05-09',
    court: "Classe abstraite ou interface ?",
    resume: "Classe : tout est implémenté. Classe abstraite : partiellement. Interface : rien, c'est un contrat.",
    essentiel: [
      "<strong>Classe</strong> : complètement implémentée. <strong>Abstraite</strong> : partiellement. <strong>Interface</strong> : pas du tout.",
      "Une classe n'a qu'<strong>une</strong> mère (abstraite ou non), mais peut implémenter <strong>plusieurs</strong> interfaces.",
      "Code et attributs communs à une famille → classe abstraite. Capacité partagée par des classes sans lien → interface."
    ],
    titre: 'Classes abstraites VS interfaces',
    motsCles: 'comparaison classe abstraite interface choisir difference implementation partielle constructeur extends implements',

    definition: H`
      <div class="table-wrap"><table>
        <thead><tr><th></th><th>Classe</th><th>Classe abstraite</th><th>Interface</th></tr></thead>
        <tbody>
          <tr><td>Implémentation</td><td>complète</td><td>partielle</td><td>aucune</td></tr>
          <tr><td>Mot-clé</td><td><code>class</code></td><td><code>abstract class</code></td><td><code>interface</code></td></tr>
          <tr><td><code>new</code> possible ?</td><td>oui</td><td>non</td><td>non</td></tr>
          <tr><td>Attributs d'instance</td><td>oui</td><td>oui</td><td>non (constantes seulement)</td></tr>
          <tr><td>Constructeur</td><td>oui</td><td>oui (appelé par les filles)</td><td>non</td></tr>
          <tr><td>Pour l'utiliser</td><td><code>extends</code> (une seule)</td><td><code>extends</code> (une seule)</td><td><code>implements</code> (plusieurs)</td></tr>
          <tr><td>Une fille non abstraite doit…</td><td>rien</td><td>implémenter les méthodes abstraites</td><td>implémenter toutes les méthodes</td></tr>
        </tbody>
      </table></div>
      <p>Une classe abstraite peut hériter d'une autre classe abstraite <strong>sans</strong> implémenter toutes ses
      méthodes abstraites (elle reste abstraite).</p>
    `,

    racine: H`
      <h4>Deux outils, deux questions</h4>
      <p>Une classe abstraite répond à « <strong>qu'est-ce que c'est</strong> ? » : une famille d'objets qui partagent
      du code et des données (toutes les formes ont une position). Une interface répond à « <strong>que sait-il
      faire</strong> ? » : une capacité (démarrer, se comparer, être copié).</p>
      <h4>Pourquoi les deux existent</h4>
      <p>Une seule mère par classe (pas d'héritage multiple), mais autant d'interfaces qu'on veut. On combine donc
      souvent les deux : <code>class Voiture extends Vehicule implements Demarrable, Cloneable</code>.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Comment choisir',
        sous: 'Pose-toi les questions dans l\'ordre.',
        sens: 'v',
        noeuds: [
          { t: 'Tout est connu ?', s: 'oui → classe normale', kind: 'file', note: H`Toutes les méthodes ont un corps sensé : pas besoin d'<code>abstract</code>.` },
          { t: 'Du code ou des attributs communs ?', s: 'oui → classe abstraite', via: 'non', kind: 'tool', note: H`Une famille qui partage de vrais attributs et quelques méthodes complètes, avec des méthodes à compléter dans chaque fille.` },
          { t: 'Juste une capacité ?', s: '→ interface', via: 'non', kind: 'jvm', note: H`Des classes sans lien de parenté doivent offrir les mêmes méthodes.` },
          { t: 'Les deux à la fois', s: 'extends + implements', via: 'souvent', kind: 'out', note: H`Une mère abstraite pour la famille, des interfaces pour les capacités.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public abstract class Instrument {               // une famille : code commun
            private String nom;
            public Instrument(String nom) { this.nom = nom; }
            public String getNom() { return nom; }
            public abstract void jouer();               // chaque instrument joue à sa façon
        }

        public interface Accordable {                    // une capacité
            void accorder();
        }

        public class Guitare extends Instrument implements Accordable {
            public Guitare() { super("Guitare"); }
            public void jouer()   { System.out.println("gratte les cordes"); }
            public void accorder(){ System.out.println("tourne les mécaniques"); }
        }

        public class Tambour extends Instrument {         // pas Accordable
            public Tambour() { super("Tambour"); }
            public void jouer() { System.out.println("frappe la peau"); }
        }
      `}
    `,

    tp: H`
      <p><strong>TP4 §I</strong> : le diagramme combine une classe abstraite et deux interfaces.</p>
      <p><strong>À observer :</strong> pour chacune, pourquoi le concepteur a choisi ce type (famille ou capacité ?).</p>
    `,

    exercice: H`
      ${EX(H`<p>Classe abstraite ou interface ? a) <code>Animal</code> (nom, âge, <code>manger()</code> commun, <code>crier()</code>
        différent). b) <code>Comparable</code> (savoir se comparer à un autre objet). c) <code>Imprimable</code> (des
        factures, des photos et des tickets doivent pouvoir s'imprimer).</p>`,
        H`<p>a) Classe abstraite : attributs et code communs. b) Interface : une capacité. c) Interface : des classes
        sans lien partagent une capacité.</p>`)}
      ${EX(H`<p>Peut-on écrire <code>class X extends A, B</code> ? Et <code>class X implements I, J</code> ?</p>`,
        H`<p>Non pour le premier (une seule mère). Oui pour le second (plusieurs interfaces).</p>`)}
    `,

    prerequis: H`<p><a href="#ch05-07">5.7</a> — classes abstraites ; <a href="#ch05-08">5.8</a> — interfaces.</p>`
  },

  /* ======================================================================
     5.10 — Cloneable et clone()
     ====================================================================== */
  {
    id: 'ch05-10',
    court: "Cloneable et clone()",
    resume: "Pour dupliquer un objet de façon standard : implémenter Cloneable et redéfinir clone(), en respectant 3 conditions.",
    essentiel: [
      "Deux façons de copier : une méthode à soi (<code>dupliquer()</code>), ou <code>implements Cloneable</code> + <code>clone()</code>.",
      "<strong>3 conditions</strong> : <code>x.clone() != x</code>, <code>x.clone().getClass() == x.getClass()</code>, <code>x.clone().equals(x)</code>.",
      "Les attributs objets doivent aussi être copiés (copie <strong>profonde</strong>), sinon l'original et la copie les partagent."
    ],
    titre: 'L\'interface Cloneable et la méthode clone()',
    motsCles: 'clone cloneable copie dupliquer copie profonde superficielle galerie voiture getclass equals conditions',

    definition: H`
      <p>Pour dupliquer un objet, deux possibilités :</p>
      <ul>
        <li>une méthode à soi, <code>public Voiture dupliquer()</code>, qui crée un nouvel objet avec les mêmes valeurs ;</li>
        <li>implémenter l'interface <code>Cloneable</code> et la méthode <code>clone()</code> (héritée de
        <code>Object</code>), pour rester compatible avec le reste de Java.</li>
      </ul>
      <p>Pour un objet clonable <code>x</code>, ces trois expressions doivent valoir <code>true</code> :</p>
      ${J`
        x.clone() != x                          // un NOUVEL objet
        x.clone().getClass() == x.getClass()    // de la MÊME classe
        x.clone().equals(x)                     // avec le MÊME contenu (equals redéfini !)
      `}
      ${J`
        public class Voiture implements Demarrable, Cloneable {     // exemple du cours
            private int puissance;
            private Galerie laGalerie;
            public Object clone() {
                Voiture copie = new Voiture(this.puissance, (Galerie) laGalerie.clone());
                return copie;
            }
        }
      `}
    `,

    racine: H`
      <h4>Pourquoi = ne suffit pas</h4>
      <p><code>saClio = maClio</code> copie la <strong>référence</strong> : un seul objet, deux noms. Pour avoir deux
      voitures indépendantes, il faut un <strong>deuxième objet</strong> dans le tas.</p>
      <h4>Pourquoi cloner aussi la galerie</h4>
      <p>Si la copie reçoit <code>laGalerie</code> telle quelle, les deux voitures partagent la <strong>même</strong>
      galerie : charger la galerie de l'une charge l'autre. C'est une copie <strong>superficielle</strong>. En clonant
      la galerie, on fait une copie <strong>profonde</strong> : chaque voiture a la sienne.</p>
      <h4>Pourquoi l'interface Cloneable est vide</h4>
      <p>Elle ne contient aucune méthode : c'est un <strong>marqueur</strong>. Elle dit « cette classe accepte d'être
      copiée ». Si on appelle <code>super.clone()</code> (la version de <code>Object</code>) sur une classe qui ne
      l'implémente pas, Java lance <code>CloneNotSupportedException</code>.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Copie profonde avec clone()',
        sous: 'La copie a sa propre galerie.',
        code: H`
          public class Test {
              public static void main(String[] argv) {
                  Voiture maClio = new Voiture(90, new Galerie(50));
                  Voiture saClio = (Voiture) maClio.clone();
                  System.out.println(saClio != maClio);
                  System.out.println(saClio.getClass() == maClio.getClass());
                  System.out.println(saClio.equals(maClio));
              }
          }
        `,
        steps: [
          { l: 3, pile: { main: [['maClio', '@v1']] }, tas: [{ id: 'v1', type: 'Voiture', champs: [['puissance', '90'], ['laGalerie', '@g1']] }, { id: 'g1', type: 'Galerie', champs: [['charge', '50']] }], note: H`Une voiture et sa galerie.` },
          { l: 4, pile: { main: [['maClio', '@v1'], ['saClio', '@v2']] }, tas: [{ id: 'v1', type: 'Voiture', champs: [['puissance', '90'], ['laGalerie', '@g1']] }, { id: 'g1', type: 'Galerie', champs: [['charge', '50']] }, { id: 'v2', type: 'Voiture', champs: [['puissance', '90'], ['laGalerie', '@g2']] }, { id: 'g2', type: 'Galerie', champs: [['charge', '50']] }], note: H`<code>clone()</code> crée une <strong>nouvelle</strong> voiture et une <strong>nouvelle</strong> galerie. <code>clone()</code> renvoie un <code>Object</code> : il faut un cast vers <code>Voiture</code>.` },
          { l: 5, pile: { main: [['maClio', '@v1'], ['saClio', '@v2']] }, tas: [{ id: 'v1', type: 'Voiture', champs: [['puissance', '90'], ['laGalerie', '@g1']] }, { id: 'g1', type: 'Galerie', champs: [['charge', '50']] }, { id: 'v2', type: 'Voiture', champs: [['puissance', '90'], ['laGalerie', '@g2']] }, { id: 'g2', type: 'Galerie', champs: [['charge', '50']] }], out: 'true', note: H`Condition 1 : deux objets différents.` },
          { l: 6, pile: { main: [['maClio', '@v1'], ['saClio', '@v2']] }, tas: [{ id: 'v1', type: 'Voiture', champs: [['puissance', '90'], ['laGalerie', '@g1']] }, { id: 'g1', type: 'Galerie', champs: [['charge', '50']] }, { id: 'v2', type: 'Voiture', champs: [['puissance', '90'], ['laGalerie', '@g2']] }, { id: 'g2', type: 'Galerie', champs: [['charge', '50']] }], out: 'true', note: H`Condition 2 : même classe.` },
          { l: 7, pile: { main: [['maClio', '@v1'], ['saClio', '@v2']] }, tas: [{ id: 'v1', type: 'Voiture', champs: [['puissance', '90'], ['laGalerie', '@g1']] }, { id: 'g1', type: 'Galerie', champs: [['charge', '50']] }, { id: 'v2', type: 'Voiture', champs: [['puissance', '90'], ['laGalerie', '@g2']] }, { id: 'g2', type: 'Galerie', champs: [['charge', '50']] }], out: 'true', note: H`Condition 3 : même contenu, à condition d'avoir redéfini <code>equals</code> (dans <code>Voiture</code> <strong>et</strong> <code>Galerie</code>). Sans ça, <code>equals</code> ferait comme <code>==</code> et renverrait <code>false</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Galerie implements Cloneable {
            private int charge;
            public Galerie(int c) { charge = c; }
            public Object clone() { return new Galerie(charge); }
            public boolean equals(Object o) {
                return o instanceof Galerie && charge == ((Galerie) o).charge;
            }
        }
      `}
      ${CALL('info', 'public plutôt que protected', H`<p>Dans <code>Object</code>, <code>clone()</code> est
        <code>protected</code>. Pour que n'importe quelle classe puisse écrire <code>maClio.clone()</code>, on la
        redéfinit en <code>public</code> (on a le droit d'élargir la visibilité, jamais de la réduire).</p>`)}
    `,

    tp: H`
      <p>Aucun TP ne demande <code>clone()</code>. Pratique-le dans l'<a href="#ch05-ateliers">atelier type TP</a>
      du chapitre.</p>
      <p><strong>À observer dans le TP2 :</strong> le « constructeur copie » de §4.1 fait le même travail qu'un
      <code>clone()</code> écrit à la main.</p>
    `,

    exercice: H`
      ${EX(H`<p>Dans le <code>clone()</code> de <code>Voiture</code>, on écrit <code>new Voiture(this.puissance, this.laGalerie)</code>.
        Quelle condition reste vraie ? Quel est le problème ?</p>`,
        H`<p>Les 3 conditions restent vraies (nouvel objet, même classe, même contenu). Mais c'est une copie
        <strong>superficielle</strong> : les deux voitures partagent la même galerie. Modifier l'une modifie l'autre.</p>`)}
      ${EX(H`<p>Pourquoi faut-il écrire <code>(Voiture) maClio.clone()</code> avec un cast ?</p>`,
        H`<p>Parce que <code>clone()</code> renvoie <code>Object</code> (sa signature dans <code>Object</code>). Pour
        retrouver le type <code>Voiture</code>, il faut un downcasting.</p>`)}
    `,

    prerequis: H`<p><a href="#ch03-06">3.6</a> — copier un objet ; <a href="#ch05-06">5.6</a> — <code>equals</code> ;
      <a href="#ch05-08">5.8</a> — interfaces.</p>`
  },

  /* ======================================================================
     5.11 — Classes internes et anonymes
     ====================================================================== */
  {
    id: 'ch05-11',
    court: "Classes internes et anonymes",
    resume: "Une classe peut être définie dans une autre (interne), ou sans nom au moment du new (anonyme).",
    essentiel: [
      "<strong>Classe interne</strong> : définie à l'intérieur d'une autre classe (<code>Moteur</code> dans <code>Voiture</code>).",
      "<strong>Classe anonyme</strong> : une classe sans nom, créée au moment du <code>new</code>, qui implémente une interface ou une classe abstraite.",
      "<code>javac</code> produit un <code>.class</code> par classe : <code>Voiture$Moteur.class</code>, <code>Voiture$1.class</code>. Le <code>$</code> n'indique pas un fichier temporaire."
    ],
    titre: 'Les classes internes et les classes anonymes',
    motsCles: 'classe interne inner class classe anonyme dollar voiture$moteur voiture$1 class bytecode interface init demarrable',

    definition: H`
      <p>La règle de base est « une classe par fichier ». Java permet deux exceptions :</p>
      <ul>
        <li><strong>Classe interne</strong> : une classe définie à l'intérieur d'une autre classe.</li>
        <li><strong>Classe anonyme</strong> : une classe <strong>sans nom</strong>, écrite au moment du <code>new</code>,
        qui implémente une interface (ou une classe abstraite). Les méthodes abstraites sont écrites à ce moment-là.</li>
      </ul>
      ${J`
        interface Init {                                  // exemple du cours
            public void initialisation();
        }

        public class Voiture {
            private Moteur monMoteur;
            public Voiture() {
                monMoteur = new Moteur();
                Init monInit = new Init() {               // classe anonyme
                    public void initialisation() {
                        System.out.println("initialisation");
                    }
                };
                monInit.initialisation();
            }
            class Moteur {                                // classe interne
                public Moteur() { System.out.println("moteur créé"); }
            }
        }
      `}
    `,

    racine: H`
      <h4>Pourquoi une classe interne</h4>
      <p>Un <code>Moteur</code> qui n'a de sens que dans une <code>Voiture</code> reste caché dedans. Le code est
      rangé là où il sert, et la classe interne peut lire les attributs (même <code>private</code>) de la voiture.</p>
      <h4>Pourquoi une classe anonyme</h4>
      <p>Quand on a besoin d'<strong>un seul</strong> objet qui implémente une interface, créer un fichier et un nom
      de classe pour ça est lourd. La classe anonyme écrit l'implémentation sur place. Le cours précise qu'on s'en
      sert beaucoup pour les interfaces graphiques (réagir à un clic).</p>
      <h4>Ce que fait le compilateur</h4>
      <p>La JVM ne connaît que des classes « normales ». <code>javac</code> transforme donc chaque classe interne ou
      anonyme en un fichier <code>.class</code> séparé, avec un nom qui contient <code>$</code>.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Un fichier source, trois fichiers .class',
        sous: 'Compile Voiture.java et liste le dossier.',
        sens: 'h',
        noeuds: [
          { t: 'Voiture.java', s: 'Voiture + Moteur + anonyme', kind: 'file', note: H`Un seul fichier source contient trois classes.` },
          { t: 'javac', s: 'compile', via: 'javac Voiture.java', kind: 'tool', note: H`Le compilateur produit un fichier de bytecode par classe.` },
          { t: 'Voiture.class', s: 'la classe principale', via: 'produit', kind: 'jvm', note: H`La classe externe garde son nom.` },
          { t: 'Voiture$Moteur.class', s: 'la classe interne', via: 'produit', kind: 'jvm', note: H`<code>Externe$Interne</code>.` },
          { t: 'Voiture$1.class', s: 'la classe anonyme', via: 'produit', kind: 'out', note: H`Pas de nom : un numéro, dans l'ordre d'apparition (<code>$1</code>, <code>$2</code>…). Ce ne sont <strong>pas</strong> des fichiers temporaires : ne les supprime pas.` }
        ]
      })}
      ${TRACE({
        titre: 'Une classe anonyme à l\'exécution',
        code: H`
          public class Test {
              public static void main(String[] argv) {
                  Demarrable d = new Demarrable() {
                      public void demarre() {
                          System.out.println("démarrage express");
                      }
                  };
                  d.demarre();
              }
          }
        `,
        steps: [
          { l: 3, pile: { main: [['d', '@1']] }, tas: [{ id: '1', type: 'Test$1', champs: [] }], note: H`<code>new Demarrable() { ... }</code> ne crée pas « un Demarrable » (interdit) : il crée un objet d'une classe <strong>sans nom</strong>, que Java appelle <code>Test$1</code>, qui implémente <code>Demarrable</code>.` },
          { l: 5, pile: { main: [['d', '@1']], 'demarre()': [['this', '@1']] }, tas: [{ id: '1', type: 'Test$1', champs: [] }], out: 'démarrage express', note: H`Liaison dynamique vers la méthode écrite dans la classe anonyme.` }
        ]
      })}
    `,

    code: H`
      ${O`
        $ javac Voiture.java
        $ ls
        Init.class  Voiture$1.class  Voiture$Moteur.class  Voiture.class  Voiture.java
      `}
      <p><code>Init</code> étant une interface déclarée dans le même fichier (hors de <code>Voiture</code>), elle a
      aussi son propre <code>Init.class</code>.</p>
    `,

    tp: H`
      <p>Aucun TP ne l'exige. Pratique-le dans l'<a href="#ch05-ateliers">atelier type TP</a> du chapitre.</p>
      <p><strong>À observer :</strong> après chaque compilation de tes TP, liste le dossier : y a-t-il des fichiers avec
      un <code>$</code> ? De quelle classe viennent-ils ?</p>
    `,

    exercice: H`
      ${EX(H`<p>Combien de fichiers <code>.class</code> produit ce fichier, et lesquels ?</p>${J`
          public class Maison {
              class Piece { }
              class Porte { }
              Runnable r = new Runnable() { public void run() { } };
          }
        `}`,
        H`<p>Quatre : <code>Maison.class</code>, <code>Maison$Piece.class</code>, <code>Maison$Porte.class</code>,
        <code>Maison$1.class</code>.</p>`)}
      ${EX(H`<p>Peut-on écrire <code>new Demarrable();</code> tout seul ? Et <code>new Demarrable() { public void demarre() { } };</code> ?</p>`,
        H`<p>Non pour le premier (interface non instanciable). Oui pour le second : on instancie une classe anonyme qui
        implémente l'interface.</p>`)}
    `,

    prerequis: H`<p><a href="#ch05-08">5.8</a> — interfaces ; <a href="#ch02-01">2.1</a> — un <code>.class</code> par classe.</p>`
  }

  ]
});
