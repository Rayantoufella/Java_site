/* ==========================================================================
   Chapitre 02 — Bases du langage Java          (TP associé : TP1)
   Niveau : débutant. Phrases courtes, chaque mot nouveau expliqué.
   Exemples : slides du cours ou exemples NOUVEAUX — jamais le code des TP.
   Format de chaque notion (CLAUDE.md §4) :
     definition → racine → schema (flow animé) → code → tp → exercice → prerequis
   ========================================================================== */
JR.registerChapter({
  id: 'ch02',
  workflow: [
    { t: "Écrire et lancer un programme", d: "Le fichier <code>.java</code> est compilé en bytecode, puis exécuté par la JVM à partir de <code>main</code>.", n: ["ch02-01", "ch02-12"] },
    { t: "Ranger les données", d: "Valeur dans la variable (primitif) ou référence vers le tas (objet). Initialiser avant de lire.", n: ["ch02-02", "ch02-03"] },
    { t: "Décider et répéter", d: "Conditions booléennes, boucles, et le <code>switch</code> qui saute à un <code>case</code>.", n: ["ch02-04"] },
    { t: "Calculer et comparer", d: "Division entière, court-circuit de <code>&amp;&amp;</code>, copie et comparaison des valeurs.", n: ["ch02-05", "ch02-06"] },
    { t: "Regrouper et échanger", d: "Tableaux de taille fixe, affichage et lecture au clavier.", n: ["ch02-07", "ch02-08"] },
    { t: "Organiser en méthodes", d: "Méthodes de classe ou d'instance, surcharge, varargs et classes wrapper.", n: ["ch02-09", "ch02-10", "ch02-11"] }
  ],

  intro: H`
    <p>Dans ce chapitre : comment un programme Java démarre, où sont rangées les données en mémoire,
    puis les bases (variables, conditions, boucles, tableaux, méthodes).</p>
    <p>Chaque notion contient un <strong>flow animé</strong> : clique sur <strong>▶ Lecture</strong> (ou
    <strong>Suivant ▶</strong>) pour voir le programme s'exécuter ligne par ligne.</p>
  `,

  notions: [

  /* ======================================================================
     2.1 — Structure d'un programme et flux compilation / exécution
     ====================================================================== */
  {
    id: 'ch02-01',
    court: "Structure et flux javac → JVM",
    resume: "Comment ton fichier .java devient un programme qui tourne.",
    essentiel: [
      "<code>javac</code> traduit ton fichier <code>.java</code> en fichier <code>.class</code>.",
      "<code>java</code> lance la <strong>JVM</strong>, qui lit le <code>.class</code> et l'exécute sur ta machine.",
      "<code>main</code> est <code>static</code> : la JVM peut l'appeler <strong>sans créer d'objet</strong>."
    ],
    titre: 'Structure d\'un programme Java et flux compilation / exécution',
    motsCles: 'javac java jvm bytecode class main static fichier compilation execution',

    definition: H`
      <p>Un programme Java est fait de <strong>classes</strong>. Il démarre toujours dans la méthode <code>main</code>.</p>
      ${J`
        public class PremierExemple {                 // le nom de la classe
            public static void main(String[] argv) {  // le programme commence ici
                System.out.println("Premier Programme");   // affiche une ligne
            }
        }
      `}
      <ul>
        <li>Le fichier porte <strong>le même nom que la classe</strong> : <code>PremierExemple.java</code>.</li>
        <li><code>javac PremierExemple.java</code> : <strong>compile</strong> (traduit) le fichier.</li>
        <li><code>java PremierExemple</code> : <strong>exécute</strong> le programme (sans écrire <code>.class</code>).</li>
      </ul>
      <p><strong>Deux mots à connaître :</strong></p>
      <ul>
        <li><strong>Bytecode</strong> : le contenu du fichier <code>.class</code>. C'est une traduction de ton code,
            mais pas encore du langage machine.</li>
        <li><strong>JVM</strong> (Java Virtual Machine) : le programme installé avec Java qui lit le bytecode
            et le fait exécuter par ton ordinateur.</li>
      </ul>
    `,

    racine: H`
      <h4>Pourquoi passer par le bytecode ?</h4>
      <p>En C, <code>gcc</code> fabrique un exécutable pour <strong>un seul système</strong>. Un programme compilé
      sous Linux ne marche pas sous Windows : il faut recompiler.</p>
      <p>Java ajoute une étape : le bytecode est <strong>le même sur toutes les machines</strong>. C'est la JVM,
      installée sur chaque ordinateur, qui s'adapte. On compile une fois, et le programme marche partout.</p>
      <h4>Pourquoi la JVM vérifie le code ?</h4>
      <p>Avant de lancer le programme, la JVM vérifie que le bytecode n'est pas dangereux (par exemple, qu'il
      n'essaie pas de lire la mémoire n'importe où). C'est une sécurité que le C n'a pas.</p>
      <h4>Pourquoi <code>main</code> est <code>static</code> ?</h4>
      <p>Au lancement, <strong>aucun objet n'existe encore</strong>. Une méthode <code>static</code> peut être appelée
      sans objet (tu le verras en 2.9). C'est exactement ce qu'il faut à la JVM pour démarrer le programme.</p>
      ${CALL('c', '', H`<p>C : <code>prog.c → gcc → prog</code> (un exécutable par système).<br>
        Java : <code>Prog.java → javac → Prog.class → JVM</code> (un seul <code>.class</code> pour tous les systèmes).</p>`)}
    `,

    schema: H`
      ${FLOW({
        titre: 'Du fichier .java à l\'affichage',
        sens: 'v',
        noeuds: [
          { t: 'PremierExemple.java', s: 'ton code (du texte)', kind: 'file',
            note: H`Tu écris ton code dans <code>PremierExemple.java</code>. Pour l'ordinateur, ce n'est que du texte.` },
          { t: 'javac', s: 'le compilateur', kind: 'tool', via: 'javac PremierExemple.java',
            note: H`Tu tapes <code>javac PremierExemple.java</code>. Le compilateur cherche les erreurs. S'il y en a, il s'arrête et les affiche.` },
          { t: 'PremierExemple.class', s: 'le bytecode', kind: 'file',
            note: H`Pas d'erreur : <code>javac</code> crée <code>PremierExemple.class</code>. Ce fichier est le même pour Windows, Linux et Mac.` },
          { t: 'JVM : charger et vérifier', s: 'la machine virtuelle Java', kind: 'jvm', via: 'java PremierExemple',
            note: H`Tu tapes <code>java PremierExemple</code> (sans <code>.class</code>). La JVM charge le fichier et vérifie qu'il est sûr.` },
          { t: 'JVM : appeler main()', s: 'sans créer d\'objet', kind: 'jvm',
            note: H`La JVM appelle <code>main</code>. Aucun objet n'existe encore : c'est pour ça que <code>main</code> doit être <code>static</code>.` },
          { t: 'Console', s: 'Premier Programme', kind: 'out',
            note: H`<code>System.out.println</code> affiche le texte. Le programme est terminé.` }
        ]
      })}
    `,

    code: H`
      ${O`
        $ javac PremierExemple.java      # crée PremierExemple.class
        $ java PremierExemple            # lance le programme
        Premier Programme
      `}
      <p><code>main</code> reçoit un tableau <code>String[]</code> : les mots écrits après le nom de la classe
      dans la commande. Exemple :</p>
      ${J`
        public class Bonjour {
            public static void main(String[] args) {
                System.out.println("Nombre de mots reçus : " + args.length);
            }
        }
      `}
      ${O`
        $ java Bonjour un deux trois
        Nombre de mots reçus : 3
      `}
    `,

    tp: H`
      <p><strong>TP1 §1 et §2</strong> : tu installes Java, puis tu compiles et tu lances tes premiers programmes
      à la main, dans le terminal.</p>
      <p><strong>Ce qu'il faut observer :</strong> quel fichier apparaît après <code>javac</code>, et quel nom il porte.</p>
    `,

    exercice: H`
      ${EX(H`<p>Le fichier <code>Test.java</code> contient <code>public class Bonjour</code>. La compilation marche-t-elle ?</p>`,
        H`<p>Non. Une classe <code>public</code> doit être dans un fichier du même nom. Erreur :
          <code>class Bonjour is public, should be declared in a file named Bonjour.java</code>.
          Il faut renommer le fichier en <code>Bonjour.java</code>.</p>`)}
      ${EX(H`<p>Quelle commande est correcte : <code>java Bonjour.class</code> ou <code>java Bonjour</code> ?</p>`,
        H`<p><code>java Bonjour</code>. On donne le <strong>nom de la classe</strong>, pas le nom du fichier.</p>`)}
      ${EX(H`<p>En une phrase : pourquoi <code>main</code> est-elle <code>static</code> ?</p>`,
        H`<p>Parce qu'au démarrage aucun objet n'existe, et une méthode <code>static</code> peut être appelée sans objet.</p>`)}
    `,

    prerequis: H`<p>Aucun. Il suffit de savoir ce qu'est un compilateur (vu en C).</p>`
  },

  /* ======================================================================
     2.2 — Types primitifs vs objets — Pile vs Tas
     ====================================================================== */
  {
    id: 'ch02-02',
    court: "Primitifs vs objets, pile / tas",
    resume: "Où sont rangées tes variables : la pile et le tas.",
    essentiel: [
      "Types <strong>primitifs</strong> (<code>int</code>, <code>double</code>, <code>boolean</code>, <code>char</code>…) : la variable contient directement la valeur.",
      "Un <strong>objet</strong> est créé avec <code>new</code> dans le <strong>tas</strong> ; la variable contient seulement son adresse (une <strong>référence</strong>).",
      "<code>p2 = p1</code> copie l'adresse : les deux variables désignent <strong>le même objet</strong>."
    ],
    titre: 'Types primitifs vs objets — Pile vs Tas',
    motsCles: 'int double boolean char byte short long float primitif objet pile tas stack heap reference new',

    definition: H`
      <p>Java a <strong>8 types primitifs</strong>. Ce ne sont pas des objets : la variable contient directement la valeur.</p>
      <div class="table-wrap"><table>
        <tr><th>Type</th><th>Pour ranger</th><th>Exemple</th></tr>
        <tr><td><code>int</code></td><td>un nombre entier (le plus utilisé)</td><td><code>int age = 20;</code></td></tr>
        <tr><td><code>long</code></td><td>un très grand entier</td><td><code>long pop = 8000000000L;</code></td></tr>
        <tr><td><code>byte</code>, <code>short</code></td><td>un petit entier</td><td><code>byte b = 10;</code></td></tr>
        <tr><td><code>double</code></td><td>un nombre à virgule (le plus utilisé)</td><td><code>double prix = 9.99;</code></td></tr>
        <tr><td><code>float</code></td><td>un nombre à virgule, moins précis</td><td><code>float f = 1.5f;</code></td></tr>
        <tr><td><code>boolean</code></td><td>vrai ou faux</td><td><code>boolean ok = true;</code></td></tr>
        <tr><td><code>char</code></td><td>un caractère</td><td><code>char c = 'A';</code></td></tr>
      </table></div>
      <p>Tout le reste est un <strong>objet</strong> : <code>String</code>, les tableaux, et les objets de tes classes (créés avec <code>new</code>).</p>
      <p><strong>Trois mots à connaître :</strong></p>
      <ul>
        <li><strong>Pile</strong> : la mémoire où sont rangées les variables d'une méthode. Elle est vidée quand la méthode se termine.</li>
        <li><strong>Tas</strong> : la mémoire où sont rangés les objets créés avec <code>new</code>.</li>
        <li><strong>Référence</strong> : l'adresse d'un objet dans le tas. On la dessine comme une flèche.</li>
      </ul>
    `,

    racine: H`
      <h4>Pourquoi deux sortes de types ?</h4>
      <p>Un nombre est petit et utilisé partout : le ranger directement dans la variable est simple et rapide.
      Un objet peut être gros (plusieurs valeurs), alors Java le range à part, dans le tas, et la variable garde
      seulement son adresse.</p>
      <h4>Qui libère la mémoire du tas ?</h4>
      <p>Pas toi. Quand plus aucune variable ne pointe vers un objet, le <strong>Garbage Collector</strong>
      (le « ramasse-miettes » de la JVM) le supprime automatiquement.</p>
      ${CALL('c', '', H`<p>En C, tu choisis toi-même : variable locale ou <code>malloc</code>, et tu dois appeler <code>free</code>.
        En Java : <code>new</code> range toujours dans le tas, et il n'y a pas de <code>free</code>.</p>`)}
      <h4>La conséquence à retenir</h4>
      <p>Avec <code>=</code>, Java copie <strong>ce qu'il y a dans la variable</strong>. Pour un <code>int</code>, c'est la valeur.
      Pour un objet, c'est l'adresse : on obtient deux flèches vers le même objet. Regarde le flow animé.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Copier un int et copier un objet',
        code: H`
          int a = 5;
          int b = a;
          b = 7;
          Point p1 = new Point(1, 2);
          Point p2 = p1;
          p2.setX(100);
          System.out.println(p1.getX());
        `,
        steps: [
          { l: 1, pile: { main: [['a', '5']] },
            note: H`<code>a</code> est un <code>int</code> : la valeur 5 est rangée directement dans la pile.` },
          { l: 2, pile: { main: [['a', '5'], ['b', '5']] },
            note: H`<code>b = a</code> copie la <strong>valeur</strong> 5. <code>a</code> et <code>b</code> sont deux cases séparées.` },
          { l: 3, pile: { main: [['a', '5'], ['b', '7']] },
            note: H`On change <code>b</code>. <code>a</code> ne bouge pas : il vaut toujours 5.` },
          { l: 4, pile: { main: [['a', '5'], ['b', '7'], ['p1', '@1']] },
            tas: [{ id: '1', type: 'Point', champs: [['x', '1'], ['y', '2']] }],
            note: H`<code>new</code> crée un objet <code>Point</code> dans le <strong>tas</strong>. <code>p1</code> contient seulement son adresse (la flèche).` },
          { l: 5, pile: { main: [['a', '5'], ['b', '7'], ['p1', '@1'], ['p2', '@1']] },
            tas: [{ id: '1', type: 'Point', champs: [['x', '1'], ['y', '2']] }],
            note: H`<code>p2 = p1</code> copie l'<strong>adresse</strong>, pas l'objet : deux flèches vers <strong>le même</strong> objet.` },
          { l: 6, pile: { main: [['a', '5'], ['b', '7'], ['p1', '@1'], ['p2', '@1']] },
            tas: [{ id: '1', type: 'Point', champs: [['x', '100'], ['y', '2']] }],
            note: H`On modifie l'objet en passant par <code>p2</code>…` },
          { l: 7, pile: { main: [['a', '5'], ['b', '7'], ['p1', '@1'], ['p2', '@1']] },
            tas: [{ id: '1', type: 'Point', champs: [['x', '100'], ['y', '2']] }], out: '100',
            note: H`…et <code>p1</code> voit le changement : c'est le même objet. Affiche <code>100</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        int age = 20;
        double prix = 9.99;
        boolean majeur = true;
        char initiale = 'R';
        long population = 8000000000L;   // L obligatoire : trop grand pour un int
        float taux = 1.5f;               // f obligatoire pour un float

        String nom = "Sara";             // String est un objet (rangé dans le tas)
      `}
      ${CALL('warn', 'Deux surprises à connaître', H`<ul>
        <li><code>System.out.println(0.1 + 0.2);</code> affiche <code>0.30000000000000004</code> : les nombres à virgule
            sont rangés de façon approchée.</li>
        <li>Un <code>int</code> ne dépasse pas environ 2,1 milliards. Au-delà, il repart dans les négatifs, sans erreur.</li>
      </ul>`)}
    `,

    tp: H`
      <p><strong>TP1 §3</strong> : tu liras des nombres au clavier et tu les rangeras dans des variables primitives.</p>
      <p><strong>TP1 §6</strong> : tu découvriras les classes <code>Integer</code>, <code>Double</code>… (la version objet des primitifs, notion 2.11).</p>
    `,

    exercice: H`
      ${EX(H`<p>Qu'affiche ce code ?</p>
        ${J`
          int x = 10;
          int y = x;
          y = y + 1;
          System.out.println(x);
        `}`,
        H`<p><code>10</code>. <code>y = x</code> a copié la valeur ; changer <code>y</code> ne change pas <code>x</code>.</p>`)}
      ${EX(H`<p>Et celui-ci ?</p>
        ${J`
          Point a = new Point(0, 0);
          Point b = a;
          b.setX(5);
          System.out.println(a.getX());
        `}`,
        H`<p><code>5</code>. <code>b = a</code> a copié l'adresse : <code>a</code> et <code>b</code> désignent le même objet.</p>`)}
      ${EX(H`<p>Dans <code>int n = 3; Point p = new Point(1, 1);</code>, qu'est-ce qui est dans la pile, et qu'est-ce qui est dans le tas ?</p>`,
        H`<p>Pile : <code>n</code> (valeur 3) et <code>p</code> (une adresse). Tas : l'objet <code>Point</code> avec x = 1 et y = 1.</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-01">2.1</a> — savoir ce qu'est la JVM.</p>`
  },

  /* ======================================================================
     2.3 — Variables : déclaration, initialisation, final
     ====================================================================== */
  {
    id: 'ch02-03',
    court: "Variables et final",
    resume: "Déclarer une variable, lui donner une valeur, et la bloquer avec final.",
    essentiel: [
      "<strong>Déclarer</strong> = donner un type et un nom : <code>int n;</code>",
      "Une variable doit recevoir une valeur <strong>avant d'être lue</strong>, sinon le compilateur refuse.",
      "<code>final</code> = la valeur ne peut être donnée <strong>qu'une seule fois</strong>."
    ],
    titre: 'Variables : déclaration, initialisation, constantes final',
    motsCles: 'variable declaration initialisation final constante initialized',

    definition: H`
      <ul>
        <li><strong>Déclaration</strong> : <code>int n;</code> — on réserve une case nommée <code>n</code> pour un entier.</li>
        <li><strong>Initialisation</strong> : la première valeur. <code>int n = 15;</code> fait les deux à la fois.</li>
        <li><strong>Constante</strong> : <code>final int MAX = 5;</code> — on ne peut plus la modifier ensuite.</li>
      </ul>
    `,

    racine: H`
      <h4>Pourquoi l'erreur « might not have been initialized » ?</h4>
      <p>En C, une variable non initialisée contient n'importe quoi (des restes de la mémoire). Le programme
      peut marcher par hasard, puis planter plus tard. Java refuse ce risque : si tu lis une variable avant
      de lui donner une valeur, <strong>le code ne compile pas</strong>.</p>
      <h4>Pourquoi <code>final</code> ?</h4>
      <p>Certaines valeurs ne doivent jamais changer (un taux de TVA, une taille maximale). Avec <code>final</code>,
      si tu essaies de la modifier par erreur, le compilateur te prévient. Par convention, on l'écrit en
      MAJUSCULES : <code>MAX</code>, <code>TAUX_TVA</code>.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'La vie d\'une variable',
        code: H`
          int n;
          n = 15;
          n = n + 1;
          final int MAX = 3;
          System.out.println(n + MAX);
        `,
        steps: [
          { l: 1, pile: { main: [['n', '?']] },
            note: H`La case <code>n</code> existe, mais elle est vide. Si on la lisait ici, <code>javac</code> refuserait de compiler.` },
          { l: 2, pile: { main: [['n', '15']] },
            note: H`Initialisation : <code>n</code> reçoit sa première valeur.` },
          { l: 3, pile: { main: [['n', '16']] },
            note: H`Une variable normale peut changer autant de fois qu'on veut.` },
          { l: 4, pile: { main: [['n', '16'], ['MAX (final)', '3']] },
            note: H`<code>MAX</code> est <code>final</code> : écrire <code>MAX = 4;</code> plus loin serait une erreur de compilation.` },
          { l: 5, pile: { main: [['n', '16'], ['MAX (final)', '3']] }, out: '19',
            note: H`On peut <strong>lire</strong> une constante autant qu'on veut. Affiche 16 + 3 = <code>19</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        // Exemple du cours (slide 5)
        int n;
        System.out.println("n=" + n);   // ✗ erreur : variable n might not have been initialized

        final int t;                    // constante sans valeur pour l'instant
        t = 8;                          // OK : première valeur
        t = 9;                          // ✗ erreur : t a déjà une valeur

        final int k = 5;
        k = 10;                         // ✗ erreur : k est final
      `}
      ${CALL('info', 'Portée d\'une variable', H`<p>Une variable déclarée entre <code>{ }</code> n'existe que dans ce bloc.
        Après l'accolade fermante, elle n'est plus utilisable.</p>`)}
    `,

    tp: H`
      <p><strong>TP1 §3</strong> : les variables sont d'abord déclarées, puis remplies avec ce que tape l'utilisateur.
      Observe que chacune reçoit une valeur <em>avant</em> d'être affichée.</p>
      <p><strong>TP1 §7</strong> : tu rencontreras une constante écrite en MAJUSCULES.</p>
    `,

    exercice: H`
      ${EX(H`<p>Ce code compile-t-il ?</p>${J`
          int k;
          System.out.println(k);
        `}`,
        H`<p>Non : <code>k</code> est lue avant d'avoir reçu une valeur.</p>`)}
      ${EX(H`<p>Et celui-ci ?</p>${J`
          final double TVA = 0.2;
          TVA = 0.3;
        `}`,
        H`<p>Non : <code>TVA</code> est <code>final</code>, on ne peut pas lui redonner une valeur.</p>`)}
      ${EX(H`<p>Qu'affiche ce code ?</p>${J`
          int a = 2;
          int b;
          b = a * 3;
          System.out.println(b);
        `}`,
        H`<p><code>6</code>. <code>b</code> reçoit sa valeur avant d'être lue : c'est correct.</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-02">2.2</a> — les types primitifs.</p>`
  },

  /* ======================================================================
     2.4 — Structures de contrôle
     ====================================================================== */
  {
    id: 'ch02-04',
    court: "if, boucles, switch",
    resume: "if, boucles et switch : décider et répéter.",
    essentiel: [
      "La condition d'un <code>if</code> ou d'une boucle doit être un <code>boolean</code> (<code>true</code> / <code>false</code>).",
      "<code>for</code> quand tu connais le nombre de tours, <code>while</code> sinon, <code>do…while</code> fait <strong>au moins un tour</strong>.",
      "Dans un <code>switch</code>, si tu oublies <code>break</code>, Java <strong>continue dans le case suivant</strong>."
    ],
    titre: 'Structures de contrôle (if, for, for-each, while, do…while, switch)',
    motsCles: 'if else for foreach while do switch case break default boucle condition',

    definition: H`
      <div class="table-wrap"><table>
        <tr><th>Structure</th><th>Rôle</th><th>Forme</th></tr>
        <tr><td><code>if / else</code></td><td>choisir</td><td><code>if (cond) { … } else { … }</code></td></tr>
        <tr><td><code>for</code></td><td>répéter un nombre connu de fois</td><td><code>for (int i = 0; i &lt; 3; i++) { … }</code></td></tr>
        <tr><td>for-each</td><td>parcourir un tableau</td><td><code>for (int x : tab) { … }</code></td></tr>
        <tr><td><code>while</code></td><td>répéter tant que c'est vrai</td><td><code>while (cond) { … }</code></td></tr>
        <tr><td><code>do … while</code></td><td>pareil, mais au moins une fois</td><td><code>do { … } while (cond);</code></td></tr>
        <tr><td><code>switch</code></td><td>choisir selon une valeur</td><td><code>switch (n) { case 0: … break; default: … }</code></td></tr>
      </table></div>
      <p>Les <strong>parenthèses</strong> autour de la condition sont obligatoires : <code>if (n &gt; 0)</code>, <code>switch (n)</code>, <code>while (ok)</code>.</p>
    `,

    racine: H`
      <h4>Pourquoi la condition doit être un boolean</h4>
      <p>En C, <code>if (x = 5)</code> (au lieu de <code>==</code>) compile et donne un bug difficile à trouver.
      En Java, <code>x = 5</code> donne un <code>int</code>, pas un <code>boolean</code> : le compilateur refuse.</p>
      <h4>Pourquoi le for-each</h4>
      <p>Pour lire toutes les cases d'un tableau sans gérer d'indice. Attention : la variable reçoit une
      <strong>copie</strong> de chaque case. La modifier ne change pas le tableau.</p>
      <h4>Pourquoi <code>break</code> dans un switch</h4>
      <p>Un <code>case</code> n'est qu'un <strong>point d'entrée</strong>. Java saute au bon <code>case</code>, puis exécute
      tout ce qui suit, ligne après ligne, jusqu'à un <code>break</code>. Sans <code>break</code>, il « tombe » dans le case
      suivant. On peut s'en servir exprès pour regrouper des cas (<code>case 1: case 2:</code>). Regarde le flow animé.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'switch avec n = 1 (exemple du cours)',
        code: H`
          int n = 1;
          switch (n) {
              case 0 : System.out.println("nul");
                       break;
              case 1 :
              case 2 : System.out.println("petit");
              case 3 :
              case 4 :
              case 5 : System.out.println("moyen");
                       break;
              default : System.out.println("grand");
          }
          System.out.println("Fin...");
        `,
        steps: [
          { l: 1, pile: { main: [['n', '1']] }, note: H`On met 1 dans <code>n</code>.` },
          { l: 2, pile: { main: [['n', '1']] }, note: H`Java regarde la valeur de <code>n</code> : 1. Il va <strong>sauter</strong> directement au <code>case 1</code>.` },
          { l: 5, pile: { main: [['n', '1']] }, note: H`Entrée au <code>case 1</code>. Il n'y a rien à faire ici, alors Java continue à la ligne suivante.` },
          { l: 6, pile: { main: [['n', '1']] }, out: 'petit', note: H`Il affiche <code>petit</code>. Il n'y a <strong>pas de break</strong>…` },
          { l: [7, 8, 9], pile: { main: [['n', '1']] }, out: 'moyen', note: H`…donc Java continue dans les cases suivants et affiche aussi <code>moyen</code>. C'est la <strong>cascade</strong>.` },
          { l: 10, pile: { main: [['n', '1']] }, note: H`<code>break</code> : on sort du switch.` },
          { l: 13, pile: { main: [['n', '1']] }, out: 'Fin...', note: H`On reprend après le switch. Avec n = 0 on aurait eu « nul », avec n = 6 « grand ».` }
        ]
      })}
      ${TRACE({
        titre: 'Une boucle for qui additionne 1 + 2 + 3',
        code: H`
          int somme = 0;
          for (int i = 1; i <= 3; i++) {
              somme = somme + i;
          }
          System.out.println(somme);
        `,
        steps: [
          { l: 1, pile: { main: [['somme', '0']] }, note: H`On part de 0.` },
          { l: 2, pile: { main: [['somme', '0'], ['i', '1']] }, note: H`<code>i</code> commence à 1. Test : 1 &lt;= 3 ? Oui, on entre.` },
          { l: 3, pile: { main: [['somme', '1'], ['i', '1']] }, note: H`somme = 0 + 1 = 1.` },
          { l: 2, pile: { main: [['somme', '1'], ['i', '2']] }, note: H`<code>i++</code> : i vaut 2. Test : 2 &lt;= 3 ? Oui.` },
          { l: 3, pile: { main: [['somme', '3'], ['i', '2']] }, note: H`somme = 1 + 2 = 3.` },
          { l: 2, pile: { main: [['somme', '3'], ['i', '3']] }, note: H`i vaut 3. Test : 3 &lt;= 3 ? Oui.` },
          { l: 3, pile: { main: [['somme', '6'], ['i', '3']] }, note: H`somme = 3 + 3 = 6.` },
          { l: 2, pile: { main: [['somme', '6'], ['i', '4']] }, note: H`i vaut 4. Test : 4 &lt;= 3 ? <strong>Non</strong> : on sort de la boucle.` },
          { l: 5, pile: { main: [['somme', '6']] }, out: '6', note: H`<code>i</code> n'existe plus (il n'existait que dans la boucle). Affiche <code>6</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        int note = 14;
        if (note >= 10) {
            System.out.println("Admis");
        } else {
            System.out.println("Ajourné");
        }

        int[] notes = {12, 8, 15};
        for (int x : notes) {              // for-each : x prend chaque valeur
            System.out.println(x);
        }

        int compte = 3;
        while (compte > 0) {               // tant que compte > 0
            System.out.println(compte);
            compte--;
        }

        int essai = 0;
        do {                               // exécuté au moins une fois
            essai++;
        } while (essai < 0);
        System.out.println(essai);         // 1
      `}
    `,

    tp: H`
      <p><strong>TP1 §3.3</strong> : tu écriras une petite calculatrice avec un <code>switch</code>. Pense au <code>break</code> à la fin de chaque <code>case</code>.</p>
      <p><strong>TP1 §7</strong> : tu utiliseras des boucles <code>while</code> qui s'arrêtent sur un caractère spécial.</p>
    `,

    exercice: H`
      ${EX(H`<p>Avec le switch du cours (voir le flow), qu'affiche le programme pour <code>n = 0</code> ? pour <code>n = 4</code> ?</p>`,
        H`<p><code>n = 0</code> : <code>nul</code> puis <code>Fin...</code>. <code>n = 4</code> : <code>moyen</code> puis <code>Fin...</code>.</p>`)}
      ${EX(H`<p>Combien de fois ce code affiche-t-il quelque chose ?</p>${J`
          int i = 10;
          do {
              System.out.println(i);
              i++;
          } while (i < 5);
        `}`,
        H`<p>Une fois (il affiche <code>10</code>). Le <code>do…while</code> fait toujours un premier tour avant de tester.</p>`)}
      ${EX(H`<p>Écris une boucle <code>for</code> qui affiche 10, 8, 6, 4, 2.</p>`,
        H`${J`
          for (int i = 10; i >= 2; i = i - 2) {
              System.out.println(i);
          }
        `}`)}
    `,

    prerequis: H`<p><a href="#ch02-03">2.3</a> — les variables.</p>`
  },

  /* ======================================================================
     2.5 — Opérateurs
     ====================================================================== */
  {
    id: 'ch02-05',
    court: "Opérateurs et cast",
    resume: "Calculer, comparer, combiner des conditions, convertir.",
    essentiel: [
      "<code>int / int</code> donne un <code>int</code> : <code>7 / 2</code> vaut <strong>3</strong> (la partie après la virgule est perdue).",
      "<code>&amp;&amp;</code> s'arrête dès que le résultat est connu : pratique pour éviter une erreur.",
      "Pour convertir, on écrit le type entre parenthèses : <code>(int) 3.9</code> vaut <strong>3</strong>."
    ],
    titre: 'Opérateurs : arithmétiques, comparaison, logiques, cast',
    motsCles: 'operateur division modulo ++ comparaison && || cast conversion',

    definition: H`
      <div class="table-wrap"><table>
        <tr><th>Famille</th><th>Opérateurs</th><th>Exemple</th></tr>
        <tr><td>Calcul</td><td><code>+ - * / %</code></td><td><code>7 % 2</code> vaut 1 (le reste)</td></tr>
        <tr><td>Raccourcis</td><td><code>++ -- += -= *= /=</code></td><td><code>i++</code> ajoute 1, <code>x += 5</code> ajoute 5</td></tr>
        <tr><td>Comparaison</td><td><code>== != &lt; &gt; &lt;= &gt;=</code></td><td><code>age &gt;= 18</code> donne <code>true</code> ou <code>false</code></td></tr>
        <tr><td>Logique</td><td><code>&amp;&amp;</code> (et), <code>||</code> (ou), <code>!</code> (non)</td><td><code>age &gt;= 18 &amp;&amp; inscrit</code></td></tr>
        <tr><td>Conversion (cast)</td><td><code>(type)</code></td><td><code>(int) 9.7</code> vaut 9</td></tr>
      </table></div>
    `,

    racine: H`
      <h4>La division entière</h4>
      <p>Si les deux nombres sont des <code>int</code>, le résultat est un <code>int</code> : <code>7 / 2</code> donne <code>3</code>.
      Pour avoir <code>3.5</code>, il faut qu'au moins un des deux soit un nombre à virgule : <code>7.0 / 2</code>.</p>
      <h4><code>&amp;&amp;</code> et <code>||</code> s'arrêtent tôt</h4>
      <p>Dans <code>A &amp;&amp; B</code>, si <code>A</code> est faux, le résultat est forcément faux : Java ne calcule pas <code>B</code>.
      On s'en sert pour protéger une opération dangereuse (voir le flow).
      Les versions simples <code>&amp;</code> et <code>|</code> calculent toujours les deux côtés.</p>
      <h4>Pourquoi le cast est obligatoire</h4>
      <p>Mettre un <code>double</code> dans un <code>int</code> perd la partie décimale. Java refuse de le faire en silence :
      tu dois écrire <code>(int)</code> pour dire « je sais que je perds quelque chose ». L'inverse (<code>int</code> vers
      <code>double</code>) ne perd rien, donc il est automatique.</p>
      <p>Conseil du cours : écris <code>if (fini)</code> plutôt que <code>if (fini == true)</code>. C'est plus court, et on évite l'erreur <code>if (fini = true)</code>.</p>
    `,

    schema: H`
      ${TRACE({
        titre: '&& évite une division par zéro',
        code: H`
          int a = 10;
          int b = 0;
          if (b != 0 && a / b > 2) {
              System.out.println("grand");
          }
          System.out.println("fin");
        `,
        steps: [
          { l: [1, 2], pile: { main: [['a', '10'], ['b', '0']] }, note: H`<code>b</code> vaut 0. Diviser par 0 ferait planter le programme.` },
          { l: 3, pile: { main: [['a', '10'], ['b', '0']] }, note: H`Java calcule la partie gauche : <code>b != 0</code> → <strong>false</strong>.` },
          { l: 3, pile: { main: [['a', '10'], ['b', '0']] }, note: H`Avec <code>&amp;&amp;</code>, faux à gauche = résultat faux. Java <strong>ne calcule pas</strong> <code>a / b</code> : pas de division par 0.` },
          { l: 6, pile: { main: [['a', '10'], ['b', '0']] }, out: 'fin', note: H`On saute le bloc du <code>if</code>. Avec <code>&amp;</code> au lieu de <code>&amp;&amp;</code>, le programme aurait planté (<code>ArithmeticException</code>).` }
        ]
      })}
      ${FLOW({
        titre: 'Ce que vaut une division',
        sens: 'h',
        noeuds: [
          { t: '7 / 2', s: 'deux int', note: H`Les deux nombres sont des <code>int</code>.` },
          { t: '3', s: 'résultat int', via: 'division entière', note: H`Résultat : <code>3</code>. La partie <code>.5</code> est perdue.` },
          { t: '7.0 / 2', s: 'un double', note: H`Si un des deux est un <code>double</code>…` },
          { t: '3.5', s: 'résultat double', via: 'division normale', note: H`…le résultat est un <code>double</code> : <code>3.5</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        System.out.println(7 / 2);          // 3
        System.out.println(7 % 2);          // 1   (le reste)
        System.out.println(7.0 / 2);        // 3.5
        System.out.println((double) 7 / 2); // 3.5 (7 est converti avant la division)

        int i = 5;
        i++;                                // i vaut 6
        i += 10;                            // i vaut 16

        double moyenne = 13.75;
        int arrondi = (int) moyenne;        // 13 : la partie décimale est coupée

        boolean majeur = true, inscrit = false;
        if (majeur && !inscrit) {
            System.out.println("Il faut s'inscrire");
        }
      `}
    `,

    tp: H`
      <p><strong>TP1 §4</strong> : tu écriras une formule de conversion qui contient une division.
      Vérifie le résultat à la main : s'il est faux, pense à la division entière.</p>
      <p><strong>TP1 §3.3</strong> : ta calculatrice devra éviter la division par zéro.</p>
    `,

    exercice: H`
      ${EX(H`<p>Que valent : <code>9 / 4</code>, <code>9 % 4</code>, <code>9.0 / 4</code>, <code>(int) 2.99</code>, <code>2 + 3 * 4</code> ?</p>`,
        H`<p><code>2</code>, <code>1</code>, <code>2.25</code>, <code>2</code>, <code>14</code> (la multiplication passe avant l'addition).</p>`)}
      ${EX(H`<p>Après <code>int x = 4; x++; x *= 3;</code>, que vaut <code>x</code> ?</p>`,
        H`<p><code>15</code> : 4 + 1 = 5, puis 5 × 3 = 15.</p>`)}
      ${EX(H`<p>Écris une condition qui est vraie si <code>age</code> est entre 18 et 25 (inclus).</p>`,
        H`${J`
          if (age >= 18 && age <= 25) { … }
        `}`)}
    `,

    prerequis: H`<p><a href="#ch02-02">2.2</a> — les types <code>int</code> et <code>double</code>.</p>`
  },

  /* ======================================================================
     2.6 — Affectation, recopie et comparaison des primitifs
     ====================================================================== */
  {
    id: 'ch02-06',
    court: "Copier et comparer des valeurs",
    resume: "= copie une valeur, == compare deux valeurs.",
    essentiel: [
      "<code>a = b</code> copie la valeur de <code>b</code> dans <code>a</code> ; ensuite elles sont <strong>indépendantes</strong>.",
      "<code>a == b</code> compare les <strong>valeurs</strong> (pour les types primitifs).",
      "Une méthode reçoit une <strong>copie</strong> : elle ne peut pas modifier la variable de celui qui l'appelle."
    ],
    titre: 'Affectation, recopie et comparaison des primitifs',
    motsCles: 'affectation copie recopie comparaison == egalite parametre methode echanger',

    definition: H`
      <ul>
        <li><strong>Affectation</strong> : <code>a = b</code> → <code>a</code> prend la valeur de <code>b</code>.
            Modifier <code>a</code> ensuite ne change pas <code>b</code>.</li>
        <li><strong>Comparaison</strong> : <code>a == b</code> vaut <code>true</code> si les deux valeurs sont identiques.</li>
      </ul>
      ${CALL('warn', 'Ne pas confondre', H`<p><code>=</code> donne une valeur. <code>==</code> pose une question (« est-ce égal ? »).</p>`)}
    `,

    racine: H`
      <h4>Chaque variable a sa propre case</h4>
      <p>Pour un type primitif, la variable contient directement la valeur (2.2). <code>a = b</code> recopie donc le nombre
      dans la case de <code>a</code>. Il n'y a aucun lien entre les deux cases.</p>
      <h4>Quand on appelle une méthode</h4>
      <p>Le paramètre est une <strong>nouvelle variable</strong>, qui reçoit une copie de la valeur. La méthode travaille
      sur sa copie. Quand elle se termine, sa copie disparaît. C'est pour ça qu'une méthode <code>echanger(x, y)</code>
      ne peut pas échanger tes variables (voir le flow). Pour récupérer un résultat, on utilise <code>return</code>.</p>
      <h4>Et pour les objets ?</h4>
      <p>Avec des objets, <code>=</code> copie l'adresse et <code>==</code> compare des adresses. Ce sera le chapitre 3.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Une méthode reçoit des copies',
        code: H`
          static void echanger(int a, int b) {
              int tmp = a;
              a = b;
              b = tmp;
          }
          public static void main(String[] args) {
              int x = 1, y = 2;
              echanger(x, y);
              System.out.println(x + " " + y);
          }
        `,
        steps: [
          { l: 7, pile: { main: [['x', '1'], ['y', '2']] }, note: H`Dans <code>main</code> : x = 1, y = 2.` },
          { l: [8, 1], pile: { main: [['x', '1'], ['y', '2']], echanger: [['a', '1'], ['b', '2']] },
            note: H`Appel de <code>echanger</code> : une nouvelle zone apparaît dans la pile. <code>a</code> et <code>b</code> sont des <strong>copies</strong> de x et y.` },
          { l: 2, pile: { main: [['x', '1'], ['y', '2']], echanger: [['a', '1'], ['b', '2'], ['tmp', '1']] }, note: H`tmp = 1.` },
          { l: 3, pile: { main: [['x', '1'], ['y', '2']], echanger: [['a', '2'], ['b', '2'], ['tmp', '1']] }, note: H`a = 2.` },
          { l: 4, pile: { main: [['x', '1'], ['y', '2']], echanger: [['a', '2'], ['b', '1'], ['tmp', '1']] }, note: H`b = 1. Les copies sont échangées… mais x et y n'ont pas bougé.` },
          { l: 8, pile: { main: [['x', '1'], ['y', '2']] }, note: H`La méthode est finie : sa zone est supprimée, avec ses copies.` },
          { l: 9, pile: { main: [['x', '1'], ['y', '2']] }, out: '1 2', note: H`Affiche <code>1 2</code> : rien n'a été échangé.` }
        ]
      })}
    `,

    code: H`
      ${J`
        int a = 3;
        int b = a;                     // b reçoit une copie : 3
        a = 10;
        System.out.println(b);         // 3
        System.out.println(a == b);    // false : 10 n'est pas égal à 3

        // Pour « rendre » un résultat, on utilise return
        static int doubler(int n) {
            return n * 2;
        }
        int v = 4;
        v = doubler(v);                // v vaut maintenant 8
      `}
      ${CALL('warn', 'Comparer deux nombres à virgule', H`<p><code>0.1 + 0.2 == 0.3</code> donne <code>false</code> (2.2).
        On vérifie plutôt que l'écart est très petit : <code>Math.abs(x - y) &lt; 0.000001</code>.</p>`)}
    `,

    tp: H`
      <p><strong>TP1 §4</strong> : tu passeras une valeur à une méthode et tu récupéreras le résultat avec <code>return</code>.
      Observe que la variable de départ n'est pas modifiée par la méthode.</p>
    `,

    exercice: H`
      ${EX(H`<p>Qu'affiche ce code ?</p>${J`
          static void ajouter(int n) { n = n + 100; }

          int k = 5;
          ajouter(k);
          System.out.println(k);
        `}`,
        H`<p><code>5</code>. La méthode a modifié sa copie, pas <code>k</code>.</p>`)}
      ${EX(H`<p>Modifie la méthode et l'appel pour que <code>k</code> vaille 105 à la fin.</p>`,
        H`${J`
          static int ajouter(int n) { return n + 100; }

          int k = 5;
          k = ajouter(k);       // k vaut 105
        `}`)}
    `,

    prerequis: H`<p><a href="#ch02-02">2.2</a> — la pile ; <a href="#ch02-03">2.3</a> — les variables.</p>`
  },

  /* ======================================================================
     2.7 — Tableaux
     ====================================================================== */
  {
    id: 'ch02-07',
    court: "Tableaux",
    resume: "Ranger plusieurs valeurs du même type, en 3 étapes.",
    essentiel: [
      "3 étapes : <strong>déclarer</strong> <code>int[] t;</code>, <strong>créer</strong> <code>t = new int[3];</code>, <strong>remplir</strong> <code>t[0] = 1;</code>",
      "La taille est <strong>fixe</strong>. Les cases vont de <code>0</code> à <code>t.length - 1</code>.",
      "Un tableau est un <strong>objet</strong> : il est dans le tas, la variable contient sa référence."
    ],
    titre: 'Tableaux : déclaration, dimensionnement, initialisation, multidimensionnels',
    motsCles: 'tableau array new length indice case multidimensionnel ArrayIndexOutOfBoundsException',

    definition: H`
      <p>Un tableau range plusieurs valeurs du <strong>même type</strong>, numérotées à partir de 0. Création en 3 étapes (cours) :</p>
      <ol>
        <li><strong>Déclaration</strong> : <code>int[] monTab;</code> — sans taille (<code>int monTab[5];</code> est une erreur).</li>
        <li><strong>Dimensionnement</strong> : <code>monTab = new int[3];</code> — 3 cases, toutes à 0.</li>
        <li><strong>Initialisation</strong> : <code>monTab[0] = 1;</code> …</li>
      </ol>
      <p>En une ligne : <code>int[] monTab = {1, 2, 3};</code>. La taille se lit avec <code>monTab.length</code> (sans parenthèses).</p>
    `,

    racine: H`
      <h4>Pourquoi un tableau est un objet</h4>
      <p>Il est créé avec <code>new</code>, donc il est rangé dans le tas, comme les objets. La variable contient seulement
      sa référence. À la déclaration, il n'existe pas encore de tableau, seulement une variable : c'est pour ça qu'on
      ne donne pas la taille à ce moment-là.</p>
      <h4>Pourquoi Java vérifie les indices</h4>
      <p>En C, écrire dans <code>t[10]</code> d'un tableau de 3 cases écrase la mémoire voisine, sans prévenir. En Java,
      le tableau connaît sa taille : un mauvais indice arrête le programme avec une erreur claire
      (<code>ArrayIndexOutOfBoundsException</code>).</p>
      <h4>Tableau à 2 dimensions</h4>
      <p>C'est un tableau dont chaque case contient la référence d'un autre tableau (une ligne). Les lignes peuvent
      avoir des tailles différentes. Regarde le 2<sup>e</sup> flow.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'Les 3 étapes (exemple du cours)',
        code: H`
          int[] monTab;
          monTab = new int[3];
          monTab[0] = 1;
          monTab[1] = 2;
          monTab[2] = 3;
          System.out.println(monTab.length);
        `,
        steps: [
          { l: 1, pile: { main: [['monTab', '?']] }, note: H`<strong>Déclaration</strong> : seulement une variable. Aucun tableau n'existe encore.` },
          { l: 2, pile: { main: [['monTab', '@t']] }, tas: [{ id: 't', type: 'int[]', cases: ['0', '0', '0'] }],
            note: H`<strong>Dimensionnement</strong> : <code>new</code> crée un tableau de 3 cases dans le tas, toutes à 0. <code>monTab</code> pointe dessus.` },
          { l: 3, pile: { main: [['monTab', '@t']] }, tas: [{ id: 't', type: 'int[]', cases: ['1', '0', '0'] }], note: H`Case 0 ← 1.` },
          { l: 4, pile: { main: [['monTab', '@t']] }, tas: [{ id: 't', type: 'int[]', cases: ['1', '2', '0'] }], note: H`Case 1 ← 2.` },
          { l: 5, pile: { main: [['monTab', '@t']] }, tas: [{ id: 't', type: 'int[]', cases: ['1', '2', '3'] }], note: H`Case 2 ← 3. C'est la dernière : <code>monTab[3]</code> provoquerait une erreur.` },
          { l: 6, pile: { main: [['monTab', '@t']] }, tas: [{ id: 't', type: 'int[]', cases: ['1', '2', '3'] }], out: '3', note: H`<code>length</code> vaut 3.` }
        ]
      })}
      ${TRACE({
        titre: 'Tableau à 2 dimensions non rectangulaire (exemple du cours)',
        code: H`
          int[][] tab;
          tab = new int[2][];
          tab[0] = new int[2];
          tab[1] = new int[3];
          tab[1][2] = 7;
        `,
        steps: [
          { l: 1, pile: { main: [['tab', '?']] }, note: H`Une variable pour un tableau de tableaux.` },
          { l: 2, pile: { main: [['tab', '@L']] }, tas: [{ id: 'L', type: 'int[][]', cases: ['null', 'null'] }],
            note: H`Un tableau de 2 cases. Chaque case pourra pointer vers une ligne, mais pour l'instant elles valent <code>null</code> (rien).` },
          { l: 3, pile: { main: [['tab', '@L']] }, tas: [{ id: 'L', type: 'int[][]', cases: ['@r0', 'null'] }, { id: 'r0', type: 'int[]', cases: ['0', '0'] }],
            note: H`Ligne 0 : un tableau de 2 entiers.` },
          { l: 4, pile: { main: [['tab', '@L']] }, tas: [{ id: 'L', type: 'int[][]', cases: ['@r0', '@r1'] }, { id: 'r0', type: 'int[]', cases: ['0', '0'] }, { id: 'r1', type: 'int[]', cases: ['0', '0', '0'] }],
            note: H`Ligne 1 : un tableau de <strong>3</strong> entiers. Les lignes n'ont pas la même taille.` },
          { l: 5, pile: { main: [['tab', '@L']] }, tas: [{ id: 'L', type: 'int[][]', cases: ['@r0', '@r1'] }, { id: 'r0', type: 'int[]', cases: ['0', '0'] }, { id: 'r1', type: 'int[]', cases: ['0', '0', '7'] }],
            note: H`<code>tab[1][2]</code> : ligne 1, case 2.` }
        ]
      })}
    `,

    code: H`
      ${J`
        int[] notes = {12, 15, 9};

        for (int i = 0; i < notes.length; i++) {   // avec l'indice
            System.out.println("Note " + i + " : " + notes[i]);
        }

        int somme = 0;
        for (int n : notes) {                      // for-each : plus simple pour lire
            somme = somme + n;
        }
        System.out.println("Moyenne : " + (double) somme / notes.length);

        // notes[3] = 10;   // ✗ ArrayIndexOutOfBoundsException : les cases vont de 0 à 2

        int[][] grille = new int[2][3];            // 2 lignes de 3 cases
        grille[1][0] = 5;
      `}
    `,

    tp: H`
      <p><strong>TP1 §2</strong> : le paramètre de <code>main</code> est un tableau de <code>String</code>. Teste ton programme avec et sans mots après le nom de la classe.</p>
      <p><strong>TP1 §7</strong> : tu rangeras des caractères dans un tableau de taille fixe. Réfléchis à ce qui se passe quand il est plein.</p>
    `,

    exercice: H`
      ${EX(H`<p>Que se passe-t-il ?</p>${J`
          int[] t = new int[4];
          t[4] = 1;
        `}`,
        H`<p>Le programme s'arrête avec <code>ArrayIndexOutOfBoundsException</code>. Les cases vont de 0 à 3.</p>`)}
      ${EX(H`<p>Que contient <code>t</code> après <code>int[] t = new int[3];</code> ?</p>`,
        H`<p>Trois cases qui valent 0 : <code>[0, 0, 0]</code>. <code>new</code> met tout à 0.</p>`)}
      ${EX(H`<p>Écris une boucle qui trouve le plus grand nombre de <code>int[] v = {4, 11, 7};</code></p>`,
        H`${J`
          int max = v[0];
          for (int x : v) {
              if (x > max) max = x;
          }
          System.out.println(max);   // 11
        `}`)}
    `,

    prerequis: H`<p><a href="#ch02-02">2.2</a> — pile, tas, référence ; <a href="#ch02-04">2.4</a> — les boucles.</p>`
  },

  /* ======================================================================
     2.8 — Entrées / sorties
     ====================================================================== */
  {
    id: 'ch02-08',
    court: "Entrées / sorties, Scanner",
    resume: "Afficher avec println / printf, et lire le clavier avec Scanner.",
    essentiel: [
      "<code>print</code> reste sur la même ligne, <code>println</code> va à la ligne.",
      "Dès qu'il y a un texte, <code>+</code> colle les morceaux, de gauche à droite : <code>\"a\" + 1 + 2</code> donne <code>\"a12\"</code>.",
      "Après <code>nextInt()</code>, la touche Entrée reste en attente : un <code>nextLine()</code> juste après renvoie <code>\"\"</code>."
    ],
    titre: 'Entrées / sorties : System.out, concaténation, printf, Scanner',
    motsCles: 'println print printf format system out err scanner nextint nextline next nextdouble charat concatenation',

    definition: H`
      <h4>Afficher</h4>
      <div class="table-wrap"><table>
        <tr><th>Instruction</th><th>Effet</th></tr>
        <tr><td><code>System.out.println(x)</code></td><td>affiche puis va à la ligne</td></tr>
        <tr><td><code>System.out.print(x)</code></td><td>affiche sans aller à la ligne</td></tr>
        <tr><td><code>System.err.println(x)</code></td><td>affiche un message d'erreur</td></tr>
        <tr><td><code>System.out.printf("%d ans%n", age)</code></td><td>affichage avec un modèle (comme en C). <code>%n</code> = retour à la ligne</td></tr>
      </table></div>
      <h4>Lire au clavier avec <code>Scanner</code></h4>
      ${J`
        import java.util.Scanner;            // Scanner est dans le package java.util
        Scanner sc = new Scanner(System.in);  // System.in = le clavier
      `}
      <div class="table-wrap"><table>
        <tr><th>Méthode</th><th>Lit</th></tr>
        <tr><td><code>nextInt()</code></td><td>un entier</td></tr>
        <tr><td><code>nextDouble()</code></td><td>un nombre à virgule</td></tr>
        <tr><td><code>next()</code></td><td>un mot</td></tr>
        <tr><td><code>nextLine()</code></td><td>toute la ligne</td></tr>
        <tr><td><code>next().charAt(0)</code></td><td>un caractère (il n'existe pas de <code>nextChar()</code>)</td></tr>
      </table></div>
    `,

    racine: H`
      <h4>Le <code>+</code> avec du texte</h4>
      <p>Si un des deux côtés est un texte (<code>String</code>), <code>+</code> <strong>colle</strong> au lieu d'additionner.
      Java lit de gauche à droite : <code>1 + 2 + "a"</code> donne <code>"3a"</code> (addition puis collage), mais
      <code>"a" + 1 + 2</code> donne <code>"a12"</code>. Mets des parenthèses pour forcer un calcul : <code>"a" + (1 + 2)</code>.</p>
      <h4>Pourquoi <code>out</code> et <code>err</code></h4>
      <p>Ce sont deux sorties séparées. Avec <code>java Prog &gt; resultat.txt</code>, seul <code>out</code> va dans le fichier ;
      les messages d'<code>err</code> restent visibles à l'écran.</p>
      <h4>Le piège de <code>Scanner</code></h4>
      <p>Ce que tu tapes attend dans une file, avec la touche Entrée (⏎) à la fin. <code>nextInt()</code> prend le nombre
      mais <strong>laisse le ⏎</strong>. Un <code>nextLine()</code> juste après trouve ce ⏎ tout de suite et renvoie un texte vide.
      Solution : un <code>sc.nextLine();</code> en plus pour jeter le ⏎. Regarde le flow.</p>
      ${CALL('warn', 'Virgule ou point ?', H`<p>Sur un ordinateur réglé en français, <code>nextDouble()</code> attend <code>1,75</code> et pas <code>1.75</code>.</p>`)}
    `,

    schema: H`
      ${TRACE({
        titre: 'Le piège nextInt() puis nextLine()',
        code: H`
          Scanner sc = new Scanner(System.in);
          int age = sc.nextInt();
          String nom = sc.nextLine();
          System.out.println(age + " ans, nom = [" + nom + "]");
        `,
        steps: [
          { l: 1, pile: { main: [['sc', 'Scanner']] }, tampon: { txt: '20\nAli\n', pos: 0 },
            note: H`L'utilisateur tape <code>20</code> ⏎ puis <code>Ali</code> ⏎. Tout attend dans la file.` },
          { l: 2, pile: { main: [['sc', 'Scanner'], ['age', '20']] }, tampon: { txt: '20\nAli\n', pos: 2 },
            note: H`<code>nextInt()</code> prend <code>20</code> et s'arrête <strong>avant</strong> le ⏎. Le ⏎ reste dans la file.` },
          { l: 3, pile: { main: [['sc', 'Scanner'], ['age', '20'], ['nom', '""']] }, tampon: { txt: '20\nAli\n', pos: 3 },
            note: H`<code>nextLine()</code> lit jusqu'au prochain ⏎… qui est juste là. Il renvoie un texte <strong>vide</strong>.` },
          { l: 4, pile: { main: [['sc', 'Scanner'], ['age', '20'], ['nom', '""']] }, tampon: { txt: '20\nAli\n', pos: 3 }, out: '20 ans, nom = []',
            note: H`Le nom est vide. <strong>Correction</strong> : ajouter <code>sc.nextLine();</code> entre les lignes 2 et 3 pour jeter le ⏎.` }
        ]
      })}
      ${FLOW({
        titre: '"a" + 1 + 2 se calcule de gauche à droite',
        sens: 'h',
        noeuds: [
          { t: '"a" + 1 + 2', s: 'au départ', note: H`Java commence par la gauche : <code>"a" + 1</code>.` },
          { t: '"a1" + 2', s: 'texte + nombre = collage', via: 'colle', note: H`Un texte + un nombre = on colle : <code>"a1"</code>.` },
          { t: '"a12"', s: 'résultat', via: 'colle', note: H`Encore un texte + un nombre : <code>"a12"</code>. Pour avoir <code>"a3"</code>, écris <code>"a" + (1 + 2)</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        import java.util.Scanner;

        public class Inscription {
            public static void main(String[] args) {
                Scanner sc = new Scanner(System.in);

                System.out.print("Ton prénom : ");
                String prenom = sc.nextLine();

                System.out.print("Ta note : ");
                double note = sc.nextDouble();

                System.out.println("Bonjour " + prenom + ", ta note est " + note);
                System.out.printf("Note sur 100 : %.1f%n", note * 5);   // %.1f = 1 chiffre après la virgule
            }
        }
      `}
    `,

    tp: H`
      <p><strong>TP1 §3</strong> : tu liras un entier, puis plusieurs valeurs de types différents, puis un caractère.</p>
      <p><strong>À essayer :</strong> change l'ordre des lectures dans ton programme et observe si une saisie est « sautée ».</p>
    `,

    exercice: H`
      ${EX(H`<p>Avec <code>int a = 3, b = 4;</code>, qu'affichent ces lignes ?</p>${J`
          System.out.println("Somme : " + a + b);
          System.out.println("Somme : " + (a + b));
          System.out.println(a + b + " est la somme");
        `}`,
        H`<p><code>Somme : 34</code>, <code>Somme : 7</code>, <code>7 est la somme</code>.</p>`)}
      ${EX(H`<p>Ce programme ne laisse pas taper la ville. Corrige-le.</p>${J`
          int cp = sc.nextInt();
          String ville = sc.nextLine();
        `}`,
        H`${J`
          int cp = sc.nextInt();
          sc.nextLine();                 // jette le ⏎ resté en attente
          String ville = sc.nextLine();
        `}`)}
    `,

    prerequis: H`<p><a href="#ch02-05">2.5</a> — les opérateurs ; <a href="#ch02-02">2.2</a> — <code>String</code> est un objet.</p>`
  },

  /* ======================================================================
     2.9 — Méthodes static vs méthodes d'instance
     ====================================================================== */
  {
    id: 'ch02-09',
    court: "static vs instance",
    resume: "Méthode de classe (sans objet) ou méthode d'instance (sur un objet).",
    essentiel: [
      "Méthode <code>static</code> : on l'appelle avec le <strong>nom de la classe</strong>, sans objet : <code>Math.max(3, 7)</code>.",
      "Méthode d'instance : il faut d'abord <strong>un objet</strong> : <code>k.incrementer()</code>.",
      "Une méthode <code>static</code> ne peut pas utiliser les attributs d'un objet : elle n'a pas d'objet."
    ],
    titre: 'Méthodes static (de classe) vs méthodes d\'instance',
    motsCles: 'static methode classe instance objet this non-static context',

    definition: H`
      <ul>
        <li><strong>Méthode de classe</strong> (<code>static</code>) : elle appartient à la classe. Appel : <code>NomClasse.methode(…)</code>.</li>
        <li><strong>Méthode d'instance</strong> (sans <code>static</code>) : elle s'applique à un objet. Appel : <code>objet.methode(…)</code>.</li>
      </ul>
      <p>Un mot à connaître : <strong>instance</strong> = un objet créé à partir d'une classe (avec <code>new</code>).</p>
    `,

    racine: H`
      <h4>Comment choisir</h4>
      <ul>
        <li>La méthode n'a besoin <strong>que de ses paramètres</strong> ? → <code>static</code>. Exemple : calculer un carré.
            Créer un objet ne servirait à rien.</li>
        <li>La méthode a besoin des <strong>données d'un objet</strong> ? → instance. Exemple : ajouter 1 au compteur
            <em>de cet objet-là</em>.</li>
      </ul>
      <h4>Ce qui se passe à l'appel</h4>
      <p>Quand tu appelles <code>k.incrementer()</code>, Java donne l'objet <code>k</code> à la méthode, en cachette.
      Dans la méthode, cet objet s'appelle <code>this</code>. Une méthode <code>static</code> ne reçoit pas d'objet : pas de
      <code>this</code>, donc pas d'accès aux attributs. D'où l'erreur
      « <em>non-static … cannot be referenced from a static context</em> ».</p>
      ${CALL('c', '', H`<p>Une méthode <code>static</code> ressemble à une fonction en C. La différence : en Java, elle est rangée dans une classe.</p>`)}
    `,

    schema: H`
      ${TRACE({
        titre: 'Appel d\'une méthode static puis d\'une méthode d\'instance',
        code: H`
          class Compteur {
              int valeur = 0;
              void incrementer() { valeur = valeur + 1; }
              static int carre(int x) { return x * x; }
          }
          // dans main :
          int c = Compteur.carre(4);
          Compteur k = new Compteur();
          k.incrementer();
        `,
        steps: [
          { l: [7, 4], pile: { main: [], carre: [['x', '4']] },
            note: H`<code>Compteur.carre(4)</code> : appel avec le nom de la classe. Aucun objet : la méthode n'a que <code>x</code>.` },
          { l: 7, pile: { main: [['c', '16']] }, note: H`<code>return</code> renvoie 16. La zone de <code>carre</code> disparaît.` },
          { l: 8, pile: { main: [['c', '16'], ['k', '@1']] }, tas: [{ id: '1', type: 'Compteur', champs: [['valeur', '0']] }],
            note: H`<code>new</code> crée un objet <code>Compteur</code> dans le tas, avec son attribut <code>valeur</code> = 0.` },
          { l: [9, 3], pile: { main: [['c', '16'], ['k', '@1']], incrementer: [['this', '@1']] }, tas: [{ id: '1', type: 'Compteur', champs: [['valeur', '0']] }],
            note: H`<code>k.incrementer()</code> : Java donne l'objet à la méthode. Dans la méthode, il s'appelle <code>this</code>.` },
          { l: 3, pile: { main: [['c', '16'], ['k', '@1']], incrementer: [['this', '@1']] }, tas: [{ id: '1', type: 'Compteur', champs: [['valeur', '1']] }],
            note: H`<code>valeur</code> veut dire <code>this.valeur</code> : l'attribut de <em>cet</em> objet passe à 1.` },
          { l: 9, pile: { main: [['c', '16'], ['k', '@1']] }, tas: [{ id: '1', type: 'Compteur', champs: [['valeur', '1']] }],
            note: H`Fin de la méthode. L'objet, lui, reste dans le tas avec <code>valeur</code> = 1.` }
        ]
      })}
    `,

    code: H`
      ${J`
        class Outils {
            int compteur = 0;

            static int carre(int x) {        // static : n'a besoin que de x
                return x * x;
            }
            void augmenter() {               // instance : utilise l'attribut compteur
                compteur++;
            }
            static void erreur() {
                compteur++;                  // ✗ erreur : pas d'objet, donc pas de compteur
            }
        }

        int c = Outils.carre(5);             // 25, sans objet
        Outils o = new Outils();
        o.augmenter();                       // il faut un objet
      `}
    `,

    tp: H`
      <p><strong>TP1 §4</strong> : tu écriras la même méthode de plusieurs façons, avec et sans <code>static</code>, dans une ou deux classes.</p>
      <p><strong>Ce qu'il faut observer :</strong> les messages d'erreur du compilateur à chaque version, et ce qu'il faut ajouter pour que ça marche.</p>
    `,

    exercice: H`
      ${EX(H`<p>Ces appels sont-ils corrects (avec la classe <code>Outils</code> ci-dessus) ?</p>${J`
          int a = Outils.carre(3);   // (1)
          Outils.augmenter();        // (2)
          Outils o = new Outils();
          o.augmenter();             // (3)
        `}`,
        H`<p>(1) oui. (2) non : <code>augmenter</code> n'est pas <code>static</code>, il faut un objet. (3) oui.</p>`)}
      ${EX(H`<p><code>static</code> ou instance ? (a) <code>max(int a, int b)</code> (b) <code>allumer()</code> d'une classe <code>Lampe</code> qui a un attribut <code>allumee</code>.</p>`,
        H`<p>(a) <code>static</code> : n'a besoin que de ses paramètres. (b) instance : modifie l'attribut d'une lampe précise.</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-01">2.1</a> — pourquoi <code>main</code> est static ; <a href="#ch02-06">2.6</a> — appel de méthode et copies.</p>`
  },

  /* ======================================================================
     2.10 — Surcharge + varargs
     ====================================================================== */
  {
    id: 'ch02-10',
    court: "Surcharge et varargs",
    resume: "Plusieurs méthodes avec le même nom, et un nombre variable de paramètres.",
    essentiel: [
      "Même nom autorisé si les <strong>paramètres</strong> sont différents (nombre, type ou ordre).",
      "Le <strong>type de retour ne suffit pas</strong> à distinguer deux méthodes.",
      "<code>int... nombres</code> = autant d'<code>int</code> que tu veux ; dans la méthode, <code>nombres</code> est un <strong>tableau</strong>."
    ],
    titre: 'Surcharge (overload) et varargs',
    motsCles: 'surcharge overload signature parametres varargs ... nombre variable',

    definition: H`
      <ul>
        <li><strong>Surcharge</strong> : plusieurs méthodes ont le même nom, avec des paramètres différents. Java choisit
            la bonne grâce aux arguments de l'appel.</li>
        <li><strong>Signature</strong> d'une méthode = son nom + la liste de ses paramètres (nombre, types, ordre).</li>
        <li><strong>Varargs</strong> : <code>type... nom</code> accepte 0, 1 ou plusieurs valeurs. Toujours en <strong>dernier</strong> paramètre.</li>
      </ul>
    `,

    racine: H`
      <h4>Pourquoi la surcharge</h4>
      <p>Pour garder un seul nom pour une même idée. <code>println</code> en est l'exemple : il existe un <code>println</code>
      pour les <code>int</code>, un pour les <code>double</code>, un pour les <code>String</code>… En C, il faudrait trois noms différents.</p>
      <h4>Qui choisit, et quand</h4>
      <p>C'est <code>javac</code> qui choisit, au moment de la compilation, en regardant les arguments.</p>
      <h4>Pourquoi le type de retour ne compte pas</h4>
      <p>On peut appeler une méthode sans utiliser son résultat : <code>calculer(5);</code>. Si deux méthodes ne différaient
      que par le retour, Java ne saurait pas laquelle choisir.</p>
      <h4>Varargs</h4>
      <p>À chaque appel, Java range les valeurs dans un <strong>tableau</strong> et donne ce tableau à la méthode.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Comment Java choisit la méthode',
        sens: 'v',
        noeuds: [
          { t: 'afficher(5)', s: 'l\'appel dans ton code', note: H`Tu écris <code>afficher(5)</code>. Il existe trois méthodes <code>afficher</code>.` },
          { t: 'javac liste les « afficher »', s: 'afficher(int) · afficher(String) · afficher(int, int)', kind: 'tool', via: 'à la compilation',
            note: H`Le compilateur regarde toutes les méthodes qui s'appellent <code>afficher</code>.` },
          { t: 'Il compare les paramètres', s: '1 argument, de type int', kind: 'tool',
            note: H`L'appel a <strong>un</strong> argument de type <code>int</code>. <code>afficher(String)</code> et <code>afficher(int, int)</code> ne conviennent pas.` },
          { t: 'afficher(int) est choisie', s: 'le choix est écrit dans le .class', kind: 'file',
            note: H`Le choix est enregistré dans le fichier <code>.class</code>.` },
          { t: 'Exécution', s: 'Entier : 5', kind: 'out', via: 'à l\'exécution',
            note: H`Au lancement, la JVM appelle directement la méthode choisie.` }
        ]
      })}
      ${TRACE({
        titre: 'Varargs : Java fabrique un tableau',
        code: H`
          static int somme(int... nombres) {
              int s = 0;
              for (int n : nombres) s = s + n;
              return s;
          }
          // dans main :
          int r = somme(2, 3, 4);
        `,
        steps: [
          { l: 7, pile: { main: [] }, tas: [{ id: 'v', type: 'int[]', cases: ['2', '3', '4'] }],
            note: H`Avant l'appel, Java range 2, 3, 4 dans un <strong>tableau</strong>.` },
          { l: [7, 1], pile: { main: [], somme: [['nombres', '@v']] }, tas: [{ id: 'v', type: 'int[]', cases: ['2', '3', '4'] }],
            note: H`La méthode reçoit ce tableau : <code>nombres</code> pointe dessus. <code>nombres.length</code> vaut 3.` },
          { l: 2, pile: { main: [], somme: [['nombres', '@v'], ['s', '0']] }, tas: [{ id: 'v', type: 'int[]', cases: ['2', '3', '4'] }], note: H`s = 0.` },
          { l: 3, pile: { main: [], somme: [['nombres', '@v'], ['s', '9']] }, tas: [{ id: 'v', type: 'int[]', cases: ['2', '3', '4'] }],
            note: H`La boucle parcourt le tableau : s = 2 + 3 + 4 = 9.` },
          { l: 7, pile: { main: [['r', '9']] }, note: H`<code>return</code> renvoie 9. Plus rien ne pointe vers le tableau : le Garbage Collector le supprimera.` }
        ]
      })}
    `,

    code: H`
      ${J`
        static void afficher(int n)          { System.out.println("Entier : " + n); }
        static void afficher(String s)       { System.out.println("Texte : " + s); }
        static void afficher(int a, int b)   { System.out.println("Deux entiers : " + a + ", " + b); }
        // static int afficher(int n) { … }  ✗ erreur : mêmes paramètres que afficher(int)

        afficher(5);          // Entier : 5
        afficher("salut");    // Texte : salut
        afficher(1, 2);       // Deux entiers : 1, 2

        static double moyenne(double... notes) {    // varargs
            double total = 0;
            for (double n : notes) total += n;
            return total / notes.length;
        }
        moyenne(12, 14);          // 13.0
        moyenne(10, 15, 20);      // 15.0
      `}
    `,

    tp: H`
      <p><strong>TP1 §5</strong> : tu écriras une classe avec plusieurs méthodes de même nom, puis une méthode varargs.</p>
      <p><strong>À essayer :</strong> un appel qui ne correspond exactement à aucune méthode (par exemple avec un <code>char</code>). Observe laquelle Java choisit.</p>
    `,

    exercice: H`
      ${EX(H`<p>Avec les trois <code>afficher</code> ci-dessus, quelle méthode est appelée ? (a) <code>afficher(7)</code> (b) <code>afficher("7")</code> (c) <code>afficher(3, 4)</code></p>`,
        H`<p>(a) <code>afficher(int)</code> (b) <code>afficher(String)</code> (c) <code>afficher(int, int)</code>.</p>`)}
      ${EX(H`<p>Ces deux méthodes peuvent-elles exister dans la même classe ?</p>${J`
          static int calcul(int x) { … }
          static double calcul(int x) { … }
        `}`,
        H`<p>Non : mêmes paramètres. Le type de retour ne suffit pas.</p>`)}
      ${EX(H`<p>Écris une méthode varargs <code>max(int... v)</code> qui renvoie le plus grand nombre.</p>`,
        H`${J`
          static int max(int... v) {
              int m = v[0];
              for (int x : v) if (x > m) m = x;
              return m;
          }
        `}`)}
    `,

    prerequis: H`<p><a href="#ch02-09">2.9</a> — les méthodes static ; <a href="#ch02-07">2.7</a> — les tableaux.</p>`
  },

  /* ======================================================================
     2.11 — Classes Wrapper
     ====================================================================== */
  {
    id: 'ch02-11',
    court: "Classes wrapper",
    resume: "Integer, Double… : la version objet des types primitifs.",
    essentiel: [
      "Chaque primitif a sa classe : <code>int</code> → <code>Integer</code>, <code>double</code> → <code>Double</code>, <code>char</code> → <code>Character</code>…",
      "<code>Integer.parseInt(\"42\")</code> transforme un texte en <code>int</code>.",
      "Pour comparer deux <code>Integer</code>, utilise <code>equals</code>, <strong>pas</strong> <code>==</code>."
    ],
    titre: 'Classes Wrapper : Integer, Double… autoboxing et auto-unboxing',
    motsCles: 'wrapper integer double boolean character parseint valueof intvalue tostring autoboxing unboxing equals',

    definition: H`
      <p>Une <strong>classe wrapper</strong> (« enveloppe ») range une valeur primitive dans un objet.</p>
      <div class="table-wrap"><table>
        <tr><th>Primitif</th><th>Wrapper</th></tr>
        <tr><td><code>int</code></td><td><code>Integer</code></td></tr>
        <tr><td><code>double</code></td><td><code>Double</code></td></tr>
        <tr><td><code>char</code></td><td><code>Character</code></td></tr>
        <tr><td><code>boolean</code></td><td><code>Boolean</code></td></tr>
        <tr><td><code>long</code>, <code>float</code>, <code>short</code>, <code>byte</code></td><td><code>Long</code>, <code>Float</code>, <code>Short</code>, <code>Byte</code></td></tr>
      </table></div>
      <ul>
        <li><strong>Autoboxing</strong> : Java transforme tout seul un <code>int</code> en <code>Integer</code> : <code>Integer n = 7;</code></li>
        <li><strong>Auto-unboxing</strong> : l'inverse : <code>int x = n;</code></li>
      </ul>
    `,

    racine: H`
      <h4>Pourquoi des wrappers</h4>
      <ul>
        <li>Certains outils de Java n'acceptent que des objets (les collections, au chapitre 7).</li>
        <li>Ces classes contiennent des méthodes utiles, surtout pour convertir un texte en nombre : <code>Integer.parseInt("42")</code>.</li>
      </ul>
      <h4>Le piège de <code>==</code></h4>
      <p>Un <code>Integer</code> est un objet : <code>==</code> compare les <strong>adresses</strong>, pas les valeurs. Java réutilise
      le même objet pour les petits nombres (de -128 à 127), donc <code>==</code> semble marcher… puis ne marche plus avec 1000.
      Utilise <code>equals</code>. Regarde le flow.</p>
      <p><code>new Integer(5)</code> est <strong>déprécié</strong> (à ne plus utiliser) : on écrit
      <code>Integer.valueOf(5)</code> ou simplement <code>Integer n = 5;</code>.</p>
    `,

    schema: H`
      ${TRACE({
        titre: '== entre deux Integer compare des adresses',
        code: H`
          Integer a = 100;
          Integer b = 100;
          Integer c = 1000;
          Integer d = 1000;
          System.out.println(a == b);
          System.out.println(c == d);
          System.out.println(c.equals(d));
        `,
        steps: [
          { l: 1, pile: { main: [['a', '@p']] }, tas: [{ id: 'p', type: 'Integer', champs: [['valeur', '100']] }],
            note: H`Autoboxing : Java met 100 dans un objet <code>Integer</code>.` },
          { l: 2, pile: { main: [['a', '@p'], ['b', '@p']] }, tas: [{ id: 'p', type: 'Integer', champs: [['valeur', '100']] }],
            note: H`100 est un petit nombre : Java <strong>réutilise le même objet</strong>.` },
          { l: 3, pile: { main: [['a', '@p'], ['b', '@p'], ['c', '@g1']] }, tas: [{ id: 'p', type: 'Integer', champs: [['valeur', '100']] }, { id: 'g1', type: 'Integer', champs: [['valeur', '1000']] }],
            note: H`1000 n'est pas un petit nombre : un nouvel objet est créé.` },
          { l: 4, pile: { main: [['a', '@p'], ['b', '@p'], ['c', '@g1'], ['d', '@g2']] }, tas: [{ id: 'p', type: 'Integer', champs: [['valeur', '100']] }, { id: 'g1', type: 'Integer', champs: [['valeur', '1000']] }, { id: 'g2', type: 'Integer', champs: [['valeur', '1000']] }],
            note: H`Encore un <strong>autre</strong> objet pour <code>d</code>.` },
          { l: 5, pile: { main: [['a', '@p'], ['b', '@p'], ['c', '@g1'], ['d', '@g2']] }, tas: [{ id: 'p', type: 'Integer', champs: [['valeur', '100']] }, { id: 'g1', type: 'Integer', champs: [['valeur', '1000']] }, { id: 'g2', type: 'Integer', champs: [['valeur', '1000']] }], out: 'true',
            note: H`<code>a == b</code> : même objet → <code>true</code>.` },
          { l: 6, pile: { main: [['a', '@p'], ['b', '@p'], ['c', '@g1'], ['d', '@g2']] }, tas: [{ id: 'p', type: 'Integer', champs: [['valeur', '100']] }, { id: 'g1', type: 'Integer', champs: [['valeur', '1000']] }, { id: 'g2', type: 'Integer', champs: [['valeur', '1000']] }], out: 'false',
            note: H`<code>c == d</code> : deux objets différents → <code>false</code>, alors que les valeurs sont égales !` },
          { l: 7, pile: { main: [['a', '@p'], ['b', '@p'], ['c', '@g1'], ['d', '@g2']] }, tas: [{ id: 'p', type: 'Integer', champs: [['valeur', '100']] }, { id: 'g1', type: 'Integer', champs: [['valeur', '1000']] }, { id: 'g2', type: 'Integer', champs: [['valeur', '1000']] }], out: 'true',
            note: H`<code>equals</code> compare les <strong>valeurs</strong> → <code>true</code>. C'est la bonne méthode.` }
        ]
      })}
      ${FLOW({
        titre: 'Passer d\'une forme à l\'autre',
        sens: 'h',
        noeuds: [
          { t: '"42"', s: 'String (texte)', note: H`On part d'un texte, par exemple lu au clavier.` },
          { t: '42', s: 'int', via: 'Integer.parseInt', note: H`<code>Integer.parseInt("42")</code> donne l'entier 42.` },
          { t: 'Integer 42', s: 'objet', via: 'autoboxing', note: H`<code>Integer n = 42;</code> : Java crée l'objet tout seul.` },
          { t: '"42"', s: 'String', via: 'toString()', note: H`<code>n.toString()</code> (ou <code>String.valueOf(42)</code>) redonne un texte.` }
        ]
      })}
    `,

    code: H`
      ${J`
        String saisie = "25";
        int age = Integer.parseInt(saisie);       // texte → int
        System.out.println(age + 1);              // 26

        double taille = Double.parseDouble("1.80");

        Integer n = 7;                            // autoboxing
        int x = n;                                // auto-unboxing

        String s = String.valueOf(123);           // int → texte "123"

        Integer p = 500, q = 500;
        System.out.println(p.equals(q));          // true : comparer avec equals

        // Integer.parseInt("12a");   ✗ NumberFormatException : ce n'est pas un nombre
      `}
    `,

    tp: H`
      <p><strong>TP1 §6</strong> : tu testeras les conversions entre <code>String</code>, <code>int</code> et <code>Integer</code>.</p>
      <p><strong>Ce qu'il faut noter :</strong> pour chaque méthode, est-ce qu'on l'appelle sur la classe (<code>Integer.xxx</code>) ou sur un objet ? (lien avec 2.9).</p>
    `,

    exercice: H`
      ${EX(H`<p>Qu'affiche ce code ?</p>${J`
          Integer a = 50, b = 50;
          Integer c = 2000, d = 2000;
          System.out.println(a == b);
          System.out.println(c == d);
          System.out.println(c.equals(d));
        `}`,
        H`<p><code>true</code> (petit nombre, même objet), <code>false</code> (deux objets), <code>true</code> (mêmes valeurs).</p>`)}
      ${EX(H`<p>Que se passe-t-il avec <code>int v = Integer.parseInt("douze");</code> ?</p>`,
        H`<p>Le programme s'arrête avec une erreur <code>NumberFormatException</code> : le texte n'est pas un nombre.</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-02">2.2</a> — primitif et objet ; <a href="#ch02-09">2.9</a> — méthode de classe et d'instance.</p>`
  },

  /* ======================================================================
     2.12 — Identificateurs, mots-clés, commentaires, mise en forme
     ====================================================================== */
  {
    id: 'ch02-12',
    court: "Noms, mots-clés, commentaires",
    resume: "Bien nommer, commenter et présenter son code.",
    essentiel: [
      "Un nom commence par une lettre, <code>$</code> ou <code>_</code> (<strong>jamais un chiffre</strong>) et ne peut pas être un mot-clé (<code>class</code>, <code>int</code>…).",
      "Conventions : <code>MaClasse</code>, <code>maMethode</code>, <code>maVariable</code>, <code>MA_CONSTANTE</code>.",
      "Le compilateur ignore les commentaires et l'indentation : seules les accolades <code>{ }</code> comptent."
    ],
    titre: 'Identificateurs, mots-clés, commentaires et mise en forme',
    motsCles: 'identificateur nom mot-cle commentaire convention nommage indentation accolades',

    definition: H`
      <ul>
        <li><strong>Identificateur</strong> : le nom que tu donnes à une classe, une méthode ou une variable.</li>
        <li><strong>Mot-clé</strong> : un mot réservé par Java, interdit comme nom.</li>
        <li><strong>Commentaires</strong> : <code>// une ligne</code>, <code>/* plusieurs lignes */</code>, <code>/** documentation */</code> (chapitre 6).</li>
      </ul>
      <p><strong>Les mots-clés (slide 19)</strong> :</p>
      <p class="kw-grid"><code>abstract</code> <code>boolean</code> <code>break</code> <code>byte</code> <code>case</code> <code>catch</code> <code>char</code>
      <code>class</code> <code>const</code> <code>continue</code> <code>default</code> <code>do</code> <code>double</code> <code>else</code> <code>extends</code>
      <code>final</code> <code>finally</code> <code>float</code> <code>for</code> <code>goto</code> <code>if</code> <code>implements</code> <code>import</code>
      <code>instanceof</code> <code>int</code> <code>interface</code> <code>long</code> <code>native</code> <code>new</code> <code>package</code>
      <code>private</code> <code>protected</code> <code>public</code> <code>return</code> <code>short</code> <code>static</code> <code>strictfp</code>
      <code>super</code> <code>switch</code> <code>synchronized</code> <code>this</code> <code>throw</code> <code>throws</code> <code>transient</code>
      <code>try</code> <code>void</code> <code>volatile</code> <code>while</code> + <code>enum</code> <code>assert</code></p>
    `,

    racine: H`
      <h4>Pourquoi un nom ne commence pas par un chiffre</h4>
      <p>Le compilateur lit ton code mot par mot. Quand un mot commence par un chiffre, il le prend pour un nombre.</p>
      <h4>Pourquoi des conventions</h4>
      <p>Le compilateur ne les vérifie pas, mais elles aident à lire : <code>Compteur.carre(4)</code> — majuscule, donc une classe,
      donc une méthode <code>static</code>. <code>k.incrementer()</code> — minuscule, donc un objet.</p>
      <h4>Pourquoi indenter</h4>
      <p>L'indentation aide l'humain, mais <strong>Java ne la regarde pas</strong>. Un <code>else</code> va toujours avec le
      <code>if</code> le plus proche, même si l'indentation fait croire autre chose. Regarde le flow : mets toujours des accolades.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'L\'indentation peut mentir',
        code: H`
          int a = 1, b = -5;
          if (a > 0)
              if (b > 0)
                  System.out.println("tous positifs");
          else
              System.out.println("a est négatif");
        `,
        steps: [
          { l: 1, pile: { main: [['a', '1'], ['b', '-5']] }, note: H`a est positif, b est négatif.` },
          { l: 2, pile: { main: [['a', '1'], ['b', '-5']] }, note: H`a &gt; 0 ? Oui, on entre.` },
          { l: 3, pile: { main: [['a', '1'], ['b', '-5']] }, note: H`b &gt; 0 ? Non.` },
          { l: [5, 6], pile: { main: [['a', '1'], ['b', '-5']] }, out: 'a est négatif',
            note: H`Le <code>else</code> appartient au <code>if (b &gt; 0)</code>, le plus proche. Le programme affiche « a est négatif »… alors que a vaut 1 ! Avec des accolades, ce bug n'existe pas.` }
        ]
      })}
    `,

    code: H`
      ${J`
        /** Compte les visiteurs d'un site. */      // commentaire de documentation
        public class CompteurDeVisites {           // MaClasse
            static final int MAX_VISITES = 1000;   // MA_CONSTANTE
            int nombreVisites;                     // maVariable

            void ajouterVisite() {                 // maMethode (un verbe)
                if (nombreVisites < MAX_VISITES) { // accolades même pour une seule ligne
                    nombreVisites++;
                }
            }
        }
        // Noms interdits : 2emeVisite (chiffre au début), class (mot-clé), nb-visites (le - est un opérateur)
      `}
    `,

    tp: H`
      <p><strong>Dans tous les TP</strong> : garde exactement les noms demandés par l'énoncé et respecte les conventions pour tes propres noms.</p>
    `,

    exercice: H`
      ${EX(H`<p>Quels noms sont autorisés ? <code>prix2</code>, <code>2prix</code>, <code>_total</code>, <code>class</code>, <code>maVoiture</code>, <code>nb-pieces</code></p>`,
        H`<p>Autorisés : <code>prix2</code>, <code>_total</code>, <code>maVoiture</code>. Interdits : <code>2prix</code> (chiffre au début),
          <code>class</code> (mot-clé), <code>nb-pieces</code> (le <code>-</code> est un opérateur).</p>`)}
      ${EX(H`<p>Corrige les noms pour respecter les conventions : une classe <code>voiture</code>, une constante <code>vitesseMax</code>, une méthode <code>Demarrer</code>.</p>`,
        H`<p><code>Voiture</code>, <code>VITESSE_MAX</code>, <code>demarrer</code>.</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-01">2.1</a> — le rôle du compilateur.</p>`
  }
  ]
});
