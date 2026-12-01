/* ==========================================================================
   Chapitre 02 — pratique : « Trouve l'erreur », quiz par notion, cartes
   Exemples nouveaux ou tirés des slides du cours — jamais le code du TP1.
   ========================================================================== */
JR.registerPractice('ch02', {

  cartes: [
    { k: '2.1', q: 'Que produit <code>javac</code> ?', a: 'Un fichier <code>.class</code> par classe, qui contient du <b>bytecode</b> : le même sur tous les systèmes.' },
    { k: '2.1', q: 'Pourquoi <code>main</code> est-elle <code>static</code> ?', a: 'Au lancement, aucun objet n\'existe. Une méthode <code>static</code> peut être appelée par la JVM sans objet.' },
    { k: '2.2', q: 'Que contient une variable de type objet ?', a: 'Une <b>référence</b> (l\'adresse de l\'objet dans le tas), pas l\'objet lui-même.' },
    { k: '2.2', q: 'Où vit l\'objet créé par <code>new</code> ?', a: 'Dans le <b>tas</b>. Il est supprimé par le Garbage Collector quand plus rien ne pointe vers lui.' },
    { k: '2.3', q: 'Que se passe-t-il si on lit une variable locale jamais initialisée ?', a: 'Erreur de <b>compilation</b> : <em>variable might not have been initialized</em>.' },
    { k: '2.4', q: 'Que fait un <code>switch</code> sans <code>break</code> ?', a: 'Il <b>continue</b> dans les <code>case</code> suivants (la cascade) jusqu\'au prochain <code>break</code>.' },
    { k: '2.5', q: 'Combien vaut <code>7 / 2</code> ? Et <code>7.0 / 2</code> ?', a: '<code>3</code> (division entière entre deux <code>int</code>) et <code>3.5</code>.' },
    { k: '2.5', q: 'Différence entre <code>&amp;&amp;</code> et <code>&amp;</code> ?', a: '<code>&amp;&amp;</code> s\'arrête si la gauche est fausse ; <code>&amp;</code> calcule toujours les deux côtés.' },
    { k: '2.6', q: 'Une méthode peut-elle modifier un <code>int</code> de l\'appelant ?', a: 'Non. Elle reçoit une <b>copie</b>. Pour rendre un résultat : <code>return</code>.' },
    { k: '2.7', q: 'Les 3 étapes pour créer un tableau ?', a: 'Déclarer <code>int[] t;</code> · dimensionner <code>t = new int[3];</code> · initialiser <code>t[0] = 1;</code>' },
    { k: '2.8', q: 'Pourquoi un <code>nextLine()</code> après <code>nextInt()</code> renvoie <code>""</code> ?', a: '<code>nextInt()</code> laisse le ⏎ dans le tampon. Ajouter un <code>sc.nextLine();</code> pour le consommer.' },
    { k: '2.9', q: 'Une méthode <code>static</code> peut-elle utiliser un attribut d\'instance ?', a: 'Non : elle n\'a pas d\'objet (pas de <code>this</code>).' },
    { k: '2.10', q: 'Qu\'est-ce qui distingue deux méthodes surchargées ?', a: 'Leurs <b>paramètres</b> (nombre, types, ordre). Le type de retour ne suffit pas.' },
    { k: '2.11', q: 'Comment comparer deux <code>Integer</code> ?', a: 'Avec <code>equals</code>. <code>==</code> compare des références et ne marche que « par hasard » entre −128 et 127.' },
    { k: '2.12', q: 'À quel <code>if</code> se rattache un <code>else</code> sans accolades ?', a: 'Au <code>if</code> <b>le plus proche</b>, quelle que soit l\'indentation.' }
  ],

  notions: {

    'ch02-01': {
      bug: {
        titre: 'Le programme compile, mais java Bonjour refuse de démarrer.',
        code: H`
          // Fichier : Bonjour.java
          public class Bonjour {
              public void main(String[] args) {
                  System.out.println("Salut");
              }
          }
        `,
        lignes: [3],
        indice: 'Regarde la signature de la méthode qui sert de point d\'entrée.',
        expl: H`Il manque <code>static</code> : la JVM appelle <code>main</code> <strong>sans objet</strong>. La bonne ligne est <code>public static void main(String[] args)</code>.`
      },
      quiz: [
        { q: 'Que contient le fichier <code>.class</code> ?', opts: ['Du code machine pour ton processeur', 'Du bytecode, le même pour tous les systèmes', 'Le code source compressé'], a: 1,
          e: '<code>javac</code> produit du bytecode. C\'est la JVM de chaque machine qui le fait exécuter.' },
        { q: 'Quelle commande lance le programme de la classe <code>Bonjour</code> ?', opts: ['<code>java Bonjour.class</code>', '<code>javac Bonjour</code>', '<code>java Bonjour</code>'], a: 2,
          e: 'On donne le <strong>nom de la classe</strong>, sans <code>.class</code>. <code>javac</code> sert à compiler.' },
        { q: 'Pourquoi <code>main</code> est-elle <code>static</code> ?', opts: ['Pour que le programme aille plus vite', 'Parce qu\'aucun objet n\'existe au démarrage', 'Parce que <code>main</code> est publique'], a: 1,
          e: 'Une méthode <code>static</code> s\'appelle sans objet : c\'est ce qu\'il faut à la JVM pour démarrer.' },
        { q: 'Le fichier <code>Test.java</code> contient <code>public class Bonjour</code>. Que se passe-t-il ?', opts: ['<code>javac</code> refuse : le fichier doit s\'appeler <code>Bonjour.java</code>', 'Ça compile et crée <code>Test.class</code>', 'Ça compile sans problème'], a: 0,
          e: 'Une classe <code>public</code> doit être dans un fichier qui porte exactement son nom.' }
      ]
    },

    'ch02-02': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          int age = 20;
          long population = 8000000000;
          double prix = 9.99;
          char lettre = 'A';
        `,
        lignes: [2],
        indice: 'Un nombre écrit sans rien est un int. Quel est le plus grand int possible ?',
        expl: H`8 milliards dépasse la limite d'un <code>int</code> (≈ 2,1 milliards). Il faut écrire <code>8000000000L</code> pour dire « c'est un <code>long</code> ».`
      },
      quiz: [
        { q: 'Où est rangé l\'objet créé par <code>new Point(1, 2)</code> ?', opts: ['Dans la pile', 'Dans le tas', 'Dans le fichier <code>.class</code>'], a: 1,
          e: 'Tout ce qui est créé par <code>new</code> va dans le tas. La variable, elle, garde seulement sa référence.' },
        { q: 'Qu\'affiche ce code ?', code: H`
            Point a = new Point(0, 0);
            Point b = a;
            b.setX(9);
            System.out.println(a.getX());
          `, opts: ['<code>0</code>', '<code>9</code>', 'Erreur de compilation'], a: 1,
          e: '<code>b = a</code> copie la <strong>référence</strong> : un seul objet, deux flèches. Le modifier via <code>b</code> se voit via <code>a</code>.' },
        { q: 'Que contient une variable de type <code>int</code> ?', opts: ['La valeur elle-même', 'L\'adresse de la valeur', 'Un objet <code>Integer</code>'], a: 0,
          e: 'Les types primitifs contiennent directement leur valeur.' },
        { q: 'Qui libère la mémoire d\'un objet qui ne sert plus ?', opts: ['Le programmeur, avec <code>free</code>', 'Le Garbage Collector', 'Personne : elle reste occupée'], a: 1,
          e: 'Il n\'y a pas de <code>free</code> en Java : le ramasse-miettes supprime les objets que plus rien ne référence.' }
      ]
    },

    'ch02-03': {
      bug: {
        titre: 'Trouve la ligne refusée par le compilateur.',
        code: H`
          int total;
          int n = 4;
          if (n > 0) {
              total = n * 2;
          }
          System.out.println(total);
        `,
        lignes: [6],
        indice: 'Que vaudrait total si n était négatif ?',
        expl: H`Si la condition était fausse, <code>total</code> n'aurait jamais reçu de valeur. Le compilateur ne calcule pas <code>n</code> : il refuse de lire une variable qui <em>peut</em> être vide. Solution : <code>int total = 0;</code>`
      },
      quiz: [
        { q: '<code>final int MAX = 10;</code> puis <code>MAX = 20;</code> : que se passe-t-il ?', opts: ['Ça compile, <code>MAX</code> vaut 20', 'Erreur de compilation', 'Erreur à l\'exécution'], a: 1,
          e: 'Une variable <code>final</code> ne reçoit qu\'une seule valeur. Le compilateur refuse la deuxième.' },
        { q: '<code>int k; System.out.println(k);</code> (dans une méthode) :', opts: ['Affiche 0', 'Erreur de compilation', 'Affiche une valeur au hasard'], a: 1,
          e: 'En C on aurait une valeur au hasard. Java refuse de compiler.' },
        { q: 'Quelle est la bonne convention pour une constante ?', opts: ['<code>maxVitesse</code>', '<code>MaxVitesse</code>', '<code>MAX_VITESSE</code>'], a: 2,
          e: 'Constantes en MAJUSCULES, mots séparés par <code>_</code>.' },
        { q: 'Une variable déclarée dans un bloc <code>{ }</code> est utilisable…', opts: ['partout dans la classe', 'seulement dans ce bloc', 'dans tout le fichier'], a: 1,
          e: 'Après l\'accolade fermante, elle n\'existe plus.' }
      ]
    },

    'ch02-04': {
      bug: {
        titre: 'Pour jour = 1, le programme affiche « Lundi » puis « Mardi ».',
        aide: 'Clique sur la ligne où il manque quelque chose.',
        code: H`
          int jour = 1;
          switch (jour) {
              case 1: System.out.println("Lundi");
              case 2: System.out.println("Mardi");
                      break;
              default: System.out.println("Autre");
          }
        `,
        lignes: [3],
        indice: 'Que fait Java après un case quand il ne rencontre pas de break ?',
        expl: H`Il manque <code>break;</code> après <code>"Lundi"</code>. Sans lui, Java <strong>continue</strong> dans le <code>case 2</code> : c'est la cascade.`
      },
      quiz: [
        { q: 'Avec le <code>switch</code> du cours, qu\'affiche-t-on pour <code>n = 2</code> ?', opts: ['<code>petit</code>', '<code>petit</code> puis <code>moyen</code>', '<code>moyen</code>'], a: 1,
          e: 'On entre au <code>case 2</code>, on affiche « petit », pas de <code>break</code> : on continue jusqu\'à « moyen » et son <code>break</code>.' },
        { q: '<code>int x = 5; if (x = 5) { … }</code> :', opts: ['Compile, et le test est vrai', 'Erreur de compilation', 'Compile, et le test est faux'], a: 1,
          e: '<code>x = 5</code> est une affectation qui vaut un <code>int</code>, pas un <code>boolean</code>. Il fallait <code>==</code>.' },
        { q: 'Combien de fois s\'exécute le corps d\'un <code>do…while</code> dont la condition est fausse dès le début ?', opts: ['0', '1', 'À l\'infini'], a: 1,
          e: 'Le test est fait <strong>après</strong> le corps : au moins un passage.' },
        { q: 'Qu\'affiche ce code ?', code: H`
            int[] t = {1, 2, 3};
            for (int x : t) x = 0;
            System.out.println(t[0]);
          `, opts: ['<code>0</code>', '<code>1</code>', 'Erreur'], a: 1,
          e: 'Dans un for-each, <code>x</code> est une <strong>copie</strong> de la case : le tableau ne change pas.' }
      ]
    },

    'ch02-05': {
      bug: {
        titre: 'On attend 13.5, mais le programme affiche 13.0.',
        aide: 'Clique sur la ligne responsable.',
        code: H`
          int note1 = 15, note2 = 12;
          double moyenne = (note1 + note2) / 2;
          System.out.println(moyenne);
        `,
        lignes: [2],
        indice: 'De quel type est (note1 + note2) ? Et 2 ?',
        expl: H`<code>27 / 2</code> est une division entre deux <code>int</code> : elle donne <code>13</code>, converti ensuite en <code>13.0</code>. Écrire <code>/ 2.0</code>.`
      },
      quiz: [
        { q: '<code>7 / 2</code> vaut…', opts: ['<code>3.5</code>', '<code>3</code>', '<code>4</code>'], a: 1, e: 'Deux <code>int</code> → division entière, la partie décimale est perdue.' },
        { q: '<code>(int) 9.99</code> vaut…', opts: ['<code>10</code>', '<code>9</code>', '<code>9.99</code>'], a: 1, e: 'Le cast coupe la partie décimale. Il n\'arrondit pas.' },
        { q: '<code>int b = 0;</code> puis <code>if (b != 0 &amp;&amp; 10 / b &gt; 1)</code> :', opts: ['<code>ArithmeticException</code>', 'Le test est faux, sans erreur', 'Erreur de compilation'], a: 1,
          e: '<code>b != 0</code> est faux : avec <code>&amp;&amp;</code>, Java ne calcule pas <code>10 / b</code>.' },
        { q: '<code>17 % 5</code> vaut…', opts: ['<code>3</code>', '<code>2</code>', '<code>3.4</code>'], a: 1, e: '<code>%</code> donne le reste : 17 = 3 × 5 + <strong>2</strong>.' }
      ]
    },

    'ch02-06': {
      bug: {
        titre: 'On voulait afficher 0. Quelle ligne ne fait pas ce qu\'on croit ?',
        code: H`
          static void remettreAZero(int n) {
              n = 0;
          }
          // dans main :
          int score = 50;
          remettreAZero(score);
          System.out.println(score);
        `,
        lignes: [2, 6],
        indice: 'Que reçoit la méthode : la variable score, ou autre chose ?',
        expl: H`<code>n</code> est une <strong>copie</strong> de <code>score</code>. <code>n = 0</code> ne touche que la copie. Il faut renvoyer la valeur : <code>score = remettreAZero(score);</code> avec <code>return 0;</code>.`
      },
      quiz: [
        { q: 'Qu\'affiche ce code ?', code: H`
            int a = 3;
            int b = a;
            a = 8;
            System.out.println(b);
          `, opts: ['<code>8</code>', '<code>3</code>', '<code>0</code>'], a: 1, e: '<code>b = a</code> a copié la valeur 3. Changer <code>a</code> ensuite ne change pas <code>b</code>.' },
        { q: 'Une méthode reçoit un <code>int</code> en paramètre et le modifie. La variable de l\'appelant…', opts: ['est modifiée', 'ne change pas', 'provoque une erreur'], a: 1, e: 'Le paramètre est une copie.' },
        { q: '<code>0.1 + 0.2 == 0.3</code> vaut…', opts: ['<code>true</code>', '<code>false</code>', 'Erreur'], a: 1, e: 'Les nombres à virgule sont approchés : on compare avec une petite tolérance.' },
        { q: 'Quel est le moyen de « rendre » un résultat à l\'appelant ?', opts: ['Modifier le paramètre', '<code>return</code>', 'Une variable locale'], a: 1, e: 'Seul <code>return</code> renvoie une valeur à l\'appelant.' }
      ]
    },

    'ch02-07': {
      bug: {
        titre: 'Le programme s\'arrête avec une exception. Quelle ligne ?',
        code: H`
          int[] notes = new int[3];
          notes[0] = 12;
          notes[1] = 15;
          notes[3] = 9;
        `,
        lignes: [4],
        indice: 'Un tableau de 3 cases : quels sont ses indices ?',
        expl: H`Les cases vont de <code>0</code> à <code>2</code>. <code>notes[3]</code> provoque <code>ArrayIndexOutOfBoundsException</code>. Il fallait <code>notes[2]</code>.`
      },
      quiz: [
        { q: '<code>int[] t = new int[5];</code> : quel est le dernier indice valide ?', opts: ['<code>5</code>', '<code>4</code>', '<code>6</code>'], a: 1, e: 'Les indices vont de 0 à <code>length - 1</code>.' },
        { q: 'Que contient <code>new int[3]</code> juste après sa création ?', opts: ['Des valeurs au hasard', '<code>[0, 0, 0]</code>', '<code>null</code>'], a: 1, e: '<code>new</code> met toutes les cases à 0.' },
        { q: '<code>int monTab[5];</code> :', opts: ['Crée un tableau de 5 cases', 'Erreur de compilation', 'Crée un tableau vide'], a: 1, e: 'On ne donne pas la taille à la déclaration : on l\'écrit avec <code>new</code>.' },
        { q: 'Comment obtenir la taille d\'un tableau <code>t</code> ?', opts: ['<code>t.length()</code>', '<code>t.size()</code>', '<code>t.length</code>'], a: 2, e: 'Pour un tableau, <code>length</code> s\'écrit sans parenthèses.' }
      ]
    },

    'ch02-08': {
      bug: {
        titre: 'La saisie de la ville est « sautée ».',
        aide: 'Clique sur la ligne après laquelle il faut ajouter sc.nextLine();',
        code: H`
          Scanner sc = new Scanner(System.in);
          System.out.print("Âge : ");
          int age = sc.nextInt();
          System.out.print("Ville : ");
          String ville = sc.nextLine();
        `,
        lignes: [3],
        indice: 'Quelle lecture laisse la touche Entrée dans le tampon ?',
        expl: H`<code>nextInt()</code> laisse le ⏎ dans le tampon. Il faut ajouter <code>sc.nextLine();</code> juste après, pour le jeter.`
      },
      quiz: [
        { q: '<code>"a" + 1 + 2</code> donne…', opts: ['<code>"a3"</code>', '<code>"a12"</code>', 'Erreur'], a: 1, e: 'De gauche à droite : <code>"a" + 1</code> = <code>"a1"</code>, puis <code>"a12"</code>.' },
        { q: '<code>1 + 2 + "a"</code> donne…', opts: ['<code>"3a"</code>', '<code>"12a"</code>', '<code>"a3"</code>'], a: 0, e: '<code>1 + 2</code> est d\'abord une addition (3), puis on colle <code>"a"</code>.' },
        { q: 'Comment lire un seul caractère avec <code>Scanner</code> ?', opts: ['<code>sc.nextChar()</code>', '<code>sc.next().charAt(0)</code>', '<code>sc.nextLine()[0]</code>'], a: 1, e: '<code>nextChar()</code> n\'existe pas : on lit un mot et on prend son premier caractère.' },
        { q: 'Avec <code>java Prog &gt; sortie.txt</code>, où vont les messages de <code>System.err</code> ?', opts: ['Dans <code>sortie.txt</code>', 'À l\'écran', 'Nulle part'], a: 1, e: '<code>&gt;</code> ne redirige que <code>System.out</code>.' }
      ]
    },

    'ch02-09': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          class Compteur {
              int valeur;
              static void raz() {
                  valeur = 0;
              }
          }
        `,
        lignes: [4],
        indice: 'raz() est static : sur quel objet travaille-t-elle ?',
        expl: H`<code>raz()</code> est <code>static</code> : elle n'a pas d'objet, donc pas de <code>valeur</code>. Erreur : <em>non-static variable cannot be referenced from a static context</em>. Retirer <code>static</code>.`
      },
      quiz: [
        { q: 'Comment appelle-t-on la méthode <code>static</code> <code>carre</code> de la classe <code>Outils</code> ?', opts: ['<code>Outils.carre(3)</code>', '<code>new carre(3)</code>', '<code>carre.Outils(3)</code>'], a: 0, e: 'Par le nom de la classe, sans objet.' },
        { q: 'Dans une méthode <code>static</code>, peut-on utiliser <code>this</code> ?', opts: ['Oui', 'Non', 'Seulement dans <code>main</code>'], a: 1, e: 'Une méthode <code>static</code> ne reçoit aucun objet : pas de <code>this</code>.' },
        { q: 'Une méthode qui calcule le maximum de deux nombres devrait être…', opts: ['<code>static</code>', 'd\'instance', 'forcément <code>private</code>'], a: 0, e: 'Elle n\'a besoin que de ses paramètres : inutile de créer un objet.' },
        { q: '<code>k.incrementer()</code> : que reçoit la méthode en cachette ?', opts: ['Rien', 'L\'objet <code>k</code> (qui devient <code>this</code>)', 'Une copie de la classe'], a: 1, e: 'Une méthode d\'instance reçoit l\'objet sur lequel on l\'appelle.' }
      ]
    },

    'ch02-10': {
      bug: {
        titre: 'Trouve la méthode qui ne peut pas exister dans la même classe.',
        code: H`
          static int aire(int cote) { return cote * cote; }
          static double aire(int cote) { return cote * cote * 1.0; }
          static int aire(int l, int h) { return l * h; }
        `,
        lignes: [2],
        indice: 'Compare les paramètres des trois méthodes.',
        expl: H`Les lignes 1 et 2 ont les <strong>mêmes paramètres</strong> (<code>int</code>). Le type de retour ne suffit pas à les distinguer : <em>method aire(int) is already defined</em>.`
      },
      quiz: [
        { q: 'Qu\'est-ce qui distingue deux méthodes surchargées ?', opts: ['Le type de retour', 'Les paramètres (nombre, types, ordre)', 'Le nom'], a: 1, e: 'Même nom, paramètres différents.' },
        { q: '<code>afficher(int)</code> et <code>afficher(String)</code> existent. <code>afficher("5")</code> appelle…', opts: ['<code>afficher(int)</code>', '<code>afficher(String)</code>', 'Erreur'], a: 1, e: '<code>"5"</code> est un texte.' },
        { q: 'Dans <code>static int somme(int... n)</code>, <code>n</code> est…', opts: ['un <code>int</code>', 'un tableau <code>int[]</code>', 'une liste'], a: 1, e: 'Java range les valeurs dans un tableau.' },
        { q: 'Où doit être placé le paramètre varargs ?', opts: ['En premier', 'En dernier', 'N\'importe où'], a: 1, e: 'Sinon Java ne saurait pas où s\'arrêtent les valeurs.' }
      ]
    },

    'ch02-11': {
      bug: {
        titre: 'Le programme n\'affiche rien, alors que a et b valent 1000.',
        aide: 'Clique sur la ligne à corriger.',
        code: H`
          Integer a = 1000;
          Integer b = 1000;
          if (a == b) {
              System.out.println("égaux");
          }
        `,
        lignes: [3],
        indice: 'Que compare == entre deux objets ?',
        expl: H`<code>==</code> compare les <strong>références</strong> : 1000 donne deux objets différents. Écrire <code>if (a.equals(b))</code>.`
      },
      quiz: [
        { q: '<code>Integer.parseInt("42") + 1</code> donne…', opts: ['<code>"421"</code>', '<code>43</code>', 'Erreur'], a: 1, e: '<code>parseInt</code> donne l\'entier 42.' },
        { q: '<code>Integer.parseInt("douze")</code> :', opts: ['renvoie 0', 'lève <code>NumberFormatException</code>', 'renvoie <code>null</code>'], a: 1, e: 'Le texte n\'est pas un nombre.' },
        { q: '<code>Integer n = 7;</code> s\'appelle…', opts: ['l\'autoboxing', 'un cast', 'l\'auto-unboxing'], a: 0, e: 'Java met automatiquement l\'<code>int</code> dans un objet <code>Integer</code>.' },
        { q: 'Pour comparer deux <code>Integer</code>, on utilise…', opts: ['<code>==</code>', '<code>equals</code>', '<code>=</code>'], a: 1, e: '<code>equals</code> compare les valeurs.' }
      ]
    },

    'ch02-12': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          public class CompteurVisites {
              int 2emeVisite;
              int nombreVisites;
          }
        `,
        lignes: [2],
        indice: 'Par quoi un identificateur n\'a pas le droit de commencer ?',
        expl: H`Un nom ne peut pas commencer par un chiffre. Par exemple : <code>deuxiemeVisite</code>.`
      },
      quiz: [
        { q: 'Quel nom est interdit ?', opts: ['<code>_total</code>', '<code>prix2</code>', '<code>class</code>'], a: 2, e: '<code>class</code> est un mot-clé.' },
        { q: 'Convention pour un nom de classe ?', opts: ['<code>maVoiture</code>', '<code>MaVoiture</code>', '<code>MA_VOITURE</code>'], a: 1, e: 'Une classe commence par une majuscule.' },
        { q: 'À quel <code>if</code> se rattache un <code>else</code> sans accolades ?', opts: ['Au <code>if</code> le plus proche', 'Au <code>if</code> le plus à gauche', 'C\'est une erreur'], a: 0, e: 'L\'indentation ne compte pas : mets des accolades.' },
        { q: 'Les commentaires sont-ils dans le fichier <code>.class</code> ?', opts: ['Oui', 'Non, <code>javac</code> les supprime', 'Seulement <code>/** */</code>'], a: 1, e: 'Les commentaires ne coûtent rien à l\'exécution.' }
      ]
    }
  }
});
