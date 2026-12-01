/* ==========================================================================
   Chapitre 02 — Ateliers type TP
   Même forme que les exercices du TP1 (petites questions, « constate »,
   « conclusion ? »), mais d'autres sujets et une autre rédaction.
   Inspiration : exercices classiques de TD Java de première année.
   Jamais les classes/programmes du TP1 (PremierExemple, Celsius, Celc, Data, Pile…).
   ========================================================================== */
JR.registerAtelier('ch02', [

  /* ------------------------------------------------------------------ 1 */
  {
    id: 'compiler',
    niveau: 1,
    titre: 'Compiler, exécuter, lire les erreurs',
    sujet: 'Un petit ticket de caisse affiché à l\'écran. Tu compiles à la main, tu provoques des erreurs exprès et tu apprends à les lire.',
    duree: '30 min',
    notions: ['ch02-01', 'ch02-03', 'ch02-08', 'ch02-12'],
    fichiers: ['Ticket.java', 'Somme.java'],
    demarche: [
      { t: 'Pars toujours du même squelette', h: H`<p>Tout programme Java commence pareil : une classe publique (nom du fichier) et une méthode <code>main</code>. Écris-les d'abord, compile ce programme vide, puis ajoute une ligne à la fois.</p>${J`
          public class NomDuFichier {
              public static void main(String[] args) {
                  // ton code ici
              }
          }
        `}` },
      { t: 'Le cycle : écrire → compiler → lire → corriger', h: H`<p>Compile après chaque petite modification. Si <code>javac</code> affiche une erreur, lis-la dans cet ordre : <b>le fichier</b>, <b>le numéro de ligne</b>, puis <b>le texte</b> après <code>error:</code>. Le texte anglais décrit presque toujours exactement le problème.</p>${O`
          Ticket.java:4: error: variable total might not have been initialized
          ^fichier   ^ligne  ^ce qui ne va pas
        `}` },
      { t: 'Pour les questions « Conclusion ? »', h: H`<p>Pose-toi deux questions : <b>quand</b> l'erreur apparaît (à la compilation ou à l'exécution ?) et <b>pourquoi</b> Java l'interdit (quel danger évite-t-il ?). Ta conclusion tient en une phrase.</p>` },
      { t: 'Pour Somme : décompose', h: H`<ul><li>Qu'y a-t-il dans <code>args</code> ? Des <code>String</code>, combien ? <code>args.length</code>.</li><li>Il faut un total qui commence à 0, une boucle sur <code>args</code>, et une conversion texte → entier à chaque tour.</li><li>Teste avec 0 valeur, 1 valeur, plusieurs valeurs.</li></ul>` }
    ],
    rappel: [
      ['Quelle commande transforme <code>Ticket.java</code> en <code>Ticket.class</code> ?', '<code>javac Ticket.java</code>. Puis <code>java Ticket</code> (sans <code>.class</code>) lance la JVM.'],
      ['Que contient un fichier <code>.class</code> ?', 'Du <b>bytecode</b> : un code pour la JVM, le même sur Windows, Linux ou Mac.'],
      ['Pourquoi <code>main</code> est-elle <code>static</code> ?', 'La JVM l\'appelle au démarrage, quand aucun objet n\'existe encore.']
    ],
    parties: [
      {
        t: 'I. Premier programme en ligne de commande',
        intro: H`<p>Travaille dans un dossier vide, avec un terminal (pas le bouton « Run » de VS Code) : le but est de voir chaque étape.</p>`,
        etapes: [
          {
            q: H`<p>Crée <code>Ticket.java</code>. Le programme affiche trois lignes : le nom d'un magasin, une ligne de tirets, puis <code>Total : 0 DH</code>.</p><p>Compile, puis liste le dossier (<code>ls</code> ou <code>dir</code>). Quel fichier est apparu ? Exécute-le.</p>`,
            indice: H`<p>Il faut une classe <code>public class Ticket</code> et une méthode <code>public static void main(String[] args)</code>.</p>`,
            sol: H`${J`
              public class Ticket {
                  public static void main(String[] args) {
                      System.out.println("Epicerie du coin");
                      System.out.println("----------------");
                      System.out.println("Total : 0 DH");
                  }
              }
            `}${O`
              $ javac Ticket.java
              $ ls
              Ticket.class  Ticket.java
              $ java Ticket
            `}<p><code>javac</code> a créé <code>Ticket.class</code> (le bytecode). <code>java Ticket</code> demande à la JVM de charger cette classe et d'appeler son <code>main</code>.</p>`
          },
          {
            q: H`<p>Renomme le fichier en <code>Caisse.java</code> sans changer le code. Compile. Que dit <code>javac</code> ? <strong>Conclusion ?</strong> (Remets ensuite le bon nom.)</p>`,
            sol: H`${O`
              Caisse.java:1: error: class Ticket is public, should be declared in a file named Ticket.java
            `}<p><strong>Conclusion :</strong> une classe <code>public</code> doit être dans un fichier qui porte <b>exactement</b> son nom (majuscules comprises). C'est ce qui permet à Java de retrouver le bon fichier pour chaque classe.</p>`
          },
          {
            q: H`<p>Remplace les trois <code>println</code> par des <code>print</code>. Exécute. Que se passe-t-il ? Ajoute ensuite <code>\n</code> à la fin de chaque texte. <strong>Conclusion ?</strong></p>`,
            sol: H`<p>Avec <code>print</code>, tout s'affiche <b>sur une seule ligne</b> : <code>print</code> ne passe pas à la ligne, <code>println</code> oui (<i>ln</i> = <i>line</i>). Avec <code>"...\n"</code>, on retrouve les sauts de ligne : <code>\n</code> est le caractère « nouvelle ligne ».</p>`
          },
          {
            q: H`<p>Exécute avec <code>java Ticket &gt; ticket.txt</code>. Qu'affiche l'écran ? Ouvre <code>ticket.txt</code>. Ajoute ensuite la ligne <code>System.err.println("Imprimante : papier faible");</code> et refais la redirection. Où va ce message ?</p>`,
            sol: H`<p><code>&gt; ticket.txt</code> envoie la sortie normale (<code>System.out</code>) dans le fichier : l'écran reste vide. Le message de <code>System.err</code> (la sortie d'erreur) s'affiche <b>quand même à l'écran</b> : <code>&gt;</code> ne redirige que <code>out</code>. Utile : les erreurs restent visibles même quand les résultats vont dans un fichier.</p>`
          }
        ]
      },
      {
        t: 'II. Provoquer des erreurs exprès',
        intro: H`<p>Pour chaque cas : modifie, compile, lis le message (numéro de ligne + texte), puis corrige.</p>`,
        etapes: [
          {
            q: H`<p>Dans <code>main</code>, écris <code>int total;</code> puis <code>System.out.println(total);</code>. Compile. <strong>Conclusion ?</strong> Compare avec le C.</p>`,
            sol: H`${O`
              Ticket.java:4: error: variable total might not have been initialized
            `}<p>Java <b>refuse de compiler</b> si une variable locale peut être lue avant d'avoir reçu une valeur. En C, le programme compile et affiche une valeur au hasard (ce qui traînait en mémoire). Java préfère bloquer l'erreur avant l'exécution.</p>`
          },
          {
            q: H`<p>Écris <code>int prix = 12.5;</code>. Compile. Puis essaie <code>int prix = (int) 12.5;</code> et affiche <code>prix</code>. <strong>Conclusion ?</strong></p>`,
            sol: H`<p>Première version : <i>possible lossy conversion from double to int</i>. Java refuse de perdre des informations sans qu'on le demande. Avec le <b>cast</b> <code>(int)</code>, on le demande explicitement : <code>prix</code> vaut <code>12</code> (la partie décimale est coupée, pas arrondie).</p>`
          },
          {
            q: H`<p>Ajoute <code>final double TVA = 0.2;</code> puis, plus bas, <code>TVA = 0.1;</code>. Compile. <strong>Conclusion ?</strong></p>`,
            sol: H`<p>Erreur : <i>cannot assign a value to final variable TVA</i>. <code>final</code> = la valeur ne peut plus changer après la première affectation. On écrit le nom en MAJUSCULES par convention.</p>`
          },
          {
            q: H`<p>Ce code compile, mais il est mal écrit. Renomme selon les conventions Java, ajoute un commentaire de documentation <code>/** … */</code> au-dessus de la classe et un commentaire <code>//</code> sur la ligne du calcul. Essaie aussi d'appeler une variable <code>class</code> : que se passe-t-il ?</p>${J`
              public class ticket_caisse {
                  public static void main(String[] args) {
                      final double tauxtva = 0.2;
                      double Prix_HT = 50;
                      double PRIXTTC = Prix_HT * (1 + tauxtva);
                      System.out.println(PRIXTTC);
                  }
              }
            `}`,
            sol: H`${J`
              /**
               * Affiche le prix TTC d'un article.
               */
              public class TicketCaisse {                    // classe : CommeCeci
                  public static void main(String[] args) {
                      final double TAUX_TVA = 0.2;           // constante : COMME_CECI
                      double prixHt = 50;                    // variable : commeCeci
                      double prixTtc = prixHt * (1 + TAUX_TVA);   // ajoute la TVA
                      System.out.println(prixTtc);
                  }
              }
            `}<p>Le fichier doit alors s'appeler <code>TicketCaisse.java</code>. <code>double class = 3;</code> ne compile pas : <code>class</code> est un <b>mot-clé réservé</b>, interdit comme nom. Attention, le message n'est pas clair : <code>javac</code> affiche <i>not a statement</i> (et d'autres erreurs), car il croit voir le début d'une déclaration de classe. Quand un message est bizarre sur une ligne qui a l'air juste, vérifie les noms.</p>`
          }
        ]
      },
      {
        t: 'III. Paramètres de la ligne de commande',
        etapes: [
          {
            q: H`<p>Crée <code>Somme.java</code>. Lancé par <code>java Somme 4 7 10</code>, il affiche <code>Somme = 21</code>. Il doit marcher avec n'importe quel nombre de valeurs.</p>`,
            indice: H`<p>Les mots après le nom de la classe arrivent dans <code>args</code>, sous forme de <code>String</code>. <code>Integer.parseInt("7")</code> donne l'entier <code>7</code>. Le nombre de mots est <code>args.length</code>.</p>`,
            sol: H`${J`
              public class Somme {
                  public static void main(String[] args) {
                      int somme = 0;
                      for (int i = 0; i < args.length; i++) {
                          somme = somme + Integer.parseInt(args[i]);
                      }
                      System.out.println("Somme = " + somme);
                  }
              }
            `}`
          },
          {
            q: H`<p>Lance <code>java Somme</code> sans rien. Puis <code>java Somme 4 sept</code>. Que se passe-t-il dans chaque cas ? <strong>Pourquoi ?</strong></p>`,
            sol: H`<p>Sans rien : <code>args.length</code> vaut 0, la boucle ne tourne pas, on affiche <code>Somme = 0</code>. Avec <code>sept</code> : <code>NumberFormatException</code> (une <b>exception</b> = une erreur pendant l'exécution) car <code>"sept"</code> n'est pas écrit en chiffres. Le programme compile bien : l'erreur n'apparaît qu'à l'exécution.</p>`
          },
          {
            q: H`<p>Sans exécuter : qu'affiche <code>System.out.println("Total : " + 4 + 7);</code> ? Et <code>System.out.println(4 + 7 + " DH");</code> ? Vérifie.</p>`,
            sol: H`<p><code>Total : 47</code> et <code>11 DH</code>. Java lit de gauche à droite : dès qu'il y a une <code>String</code> à gauche, <code>+</code> colle du texte. Dans le second cas, <code>4 + 7</code> est calculé d'abord (deux entiers), puis collé à <code>" DH"</code>. Pour forcer le calcul : <code>"Total : " + (4 + 7)</code>.</p>`
          }
        ]
      }
    ],
    retenir: [
      '<code>javac</code> produit le <code>.class</code>, <code>java</code> lance la JVM. Le fichier porte le nom de la classe publique.',
      'Le compilateur bloque : variable non initialisée, conversion qui perd des données, modification d\'un <code>final</code>.',
      '<code>args</code> contient des <code>String</code> : il faut les convertir (<code>Integer.parseInt</code>).'
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    id: 'scanner',
    niveau: 1,
    titre: 'Lire au clavier avec Scanner',
    sujet: 'Un programme qui pose des questions à l\'utilisateur, puis un convertisseur d\'unités piloté par une lettre et un switch.',
    duree: '40 min',
    notions: ['ch02-08', 'ch02-04', 'ch02-05'],
    fichiers: ['Profil.java', 'Convertisseur.java'],
    demarche: [
      { t: 'Liste ce qui entre et ce qui sort', h: H`<p>Avant de coder, fais deux listes sur un papier :</p><ul><li><b>Entrées</b> : quoi lire, et de quel type (mot → <code>next()</code>, entier → <code>nextInt()</code>, réel → <code>nextDouble()</code>, ligne entière → <code>nextLine()</code>, caractère → <code>next().charAt(0)</code>).</li><li><b>Sorties</b> : la phrase exacte à afficher, avec un exemple.</li></ul>` },
      { t: 'Une variable par donnée lue', h: H`<p>Chaque entrée devient une variable du bon type. Écris d'abord la lecture et un simple <code>println</code> de ce que tu as lu, pour vérifier. Ensuite seulement, les calculs.</p>` },
      { t: 'Plusieurs cas selon une valeur → switch', h: H`<p>« Si la lettre vaut k… si elle vaut m… sinon… » : c'est un <code>switch</code> sur la lettre, avec un <code>case</code> par lettre, un <code>break</code> à la fin de chaque cas, et <code>default</code> pour « sinon ».</p>` },
      { t: '« Recommencer tant que… » → une boucle', h: H`<p>Si l'action doit se faire <b>au moins une fois</b> avant la question, c'est <code>do { … } while (condition);</code>. Mets tout le travail dans le bloc, et la question « Encore ? » à la fin.</p>` },
      { t: 'Teste les cas bizarres', h: H`<p>Lettre inconnue, majuscule, valeur 0, réel tapé avec une virgule ou un point… Si une lecture est « sautée », pense au retour à la ligne laissé par <code>nextInt()</code>.</p>` }
    ],
    rappel: [
      ['Quelle ligne crée un objet qui lit le clavier ?', '<code>Scanner clavier = new Scanner(System.in);</code> avec <code>import java.util.Scanner;</code> en haut du fichier.'],
      ['Comment lire un caractère, puisque <code>nextChar()</code> n\'existe pas ?', '<code>clavier.next().charAt(0)</code> : on lit un mot, on garde sa première lettre.'],
      ['Que se passe-t-il si on oublie <code>break</code> dans un <code>case</code> ?', 'L\'exécution continue dans le <code>case</code> suivant (effet de cascade).']
    ],
    parties: [
      {
        t: 'I. Lire plusieurs données',
        etapes: [
          {
            q: H`<p>Crée <code>Profil.java</code> qui demande le prénom (un mot), l'âge (entier) et la taille en mètres (réel), puis affiche : <code>Sara, 20 ans, 1.65 m</code>.</p><p><b>Attention :</b> si ton ordinateur est en français, <code>Scanner</code> attend une <b>virgule</b> pour les réels : tape <code>1,65</code>. Avec <code>1.65</code>, le programme s'arrête sur une <code>InputMismatchException</code> (« la donnée tapée n'a pas le type attendu »). Essaie les deux.</p>`,
            indice: H`<p><code>next()</code> pour un mot, <code>nextInt()</code> pour un entier, <code>nextDouble()</code> pour un réel. Attention : selon la langue du système, le réel se tape peut-être avec une virgule (<code>1,65</code>).</p>`,
            sol: H`${J`
              import java.util.Scanner;

              public class Profil {
                  public static void main(String[] args) {
                      Scanner clavier = new Scanner(System.in);
                      System.out.print("Prénom : ");
                      String prenom = clavier.next();
                      System.out.print("Âge : ");
                      int age = clavier.nextInt();
                      System.out.print("Taille (m) : ");
                      double taille = clavier.nextDouble();
                      System.out.println(prenom + ", " + age + " ans, " + taille + " m");
                  }
              }
            `}`
          },
          {
            q: H`<p>Version 2 : remplace le dernier <code>println</code> par <code>System.out.printf(...)</code> pour afficher la taille avec <b>une seule</b> décimale et l'âge sur 3 caractères. Puis ajoute l'âge dans 10 ans.</p>`,
            indice: H`<p><code>%s</code> pour une chaîne, <code>%3d</code> pour un entier sur 3 caractères, <code>%.1f</code> pour un réel avec 1 décimale, <code>%n</code> pour passer à la ligne.</p>`,
            sol: H`${J`
              System.out.printf("%s, %3d ans, %.1f m%n", prenom, age, taille);
              System.out.printf("Dans 10 ans : %d ans%n", age + 10);
            `}${O`
              Sara,  20 ans, 1,7 m
              Dans 10 ans : 30 ans
            `}<p><code>printf</code> (ou <code>format</code>) marche comme en C : un modèle avec des trous <code>%…</code>, puis les valeurs dans l'ordre. Remarque : sur un système en français, <code>printf</code> écrit <code>1,7</code> avec une virgule, alors que <code>println</code> écrit toujours <code>1.65</code> avec un point.</p>`
          },
          {
            q: H`<p>Remplace <code>next()</code> par <code>nextLine()</code> pour le prénom, et place la question du prénom <b>après</b> celle de l'âge. Exécute. Que se passe-t-il ? <strong>Explique</strong>, puis corrige.</p>`,
            indice: H`<p>Quand tu tapes <code>20</code> puis Entrée, qu'est-ce qui reste dans le tampon après <code>nextInt()</code> ?</p>`,
            sol: H`<p>Le prénom est <b>sauté</b> (chaîne vide). <code>nextInt()</code> lit <code>20</code> mais laisse le retour à la ligne (Entrée) dans le tampon. <code>nextLine()</code> lit alors « le reste de la ligne », c'est-à-dire rien.</p>${J`
              int age = clavier.nextInt();
              clavier.nextLine();            // consomme la fin de ligne restante
              String prenom = clavier.nextLine();
            `}`
          }
        ]
      },
      {
        t: 'II. Un convertisseur piloté par une lettre',
        intro: H`<p>Le programme lit un nombre réel, puis une lettre : <code>k</code> (km → miles, ×0.621), <code>m</code> (miles → km, ×1.609), <code>c</code> (cm → pouces, ÷2.54). Il affiche le résultat.</p>`,
        etapes: [
          {
            q: H`<p>Écris <code>Convertisseur.java</code> avec un <code>switch</code> sur la lettre. Si la lettre est inconnue, affiche <code>Unité inconnue</code>.</p>`,
            sol: H`${J`
              import java.util.Scanner;

              public class Convertisseur {
                  public static void main(String[] args) {
                      Scanner clavier = new Scanner(System.in);
                      System.out.print("Valeur : ");
                      double v = clavier.nextDouble();
                      System.out.print("Conversion (k, m, c) : ");
                      char choix = clavier.next().charAt(0);
                      switch (choix) {
                          case 'k': System.out.println(v * 0.621 + " miles"); break;
                          case 'm': System.out.println(v * 1.609 + " km");    break;
                          case 'c': System.out.println(v / 2.54 + " pouces"); break;
                          default:  System.out.println("Unité inconnue");
                      }
                  }
              }
            `}`
          },
          {
            q: H`<p>Enlève le <code>break</code> du <code>case 'k'</code>. Tape <code>10</code> puis <code>k</code>. Combien de lignes s'affichent ? <strong>Conclusion ?</strong></p>`,
            sol: H`<p>Deux lignes : le résultat en miles <b>et</b> le résultat en km. Sans <code>break</code>, Java continue dans le <code>case</code> suivant sans retester la lettre (cascade). Le <code>break</code> fait sortir du <code>switch</code>.</p>`
          },
          {
            q: H`<p>Accepte aussi les majuscules (<code>K</code>, <code>M</code>, <code>C</code>) <b>sans</b> dupliquer le code de calcul.</p>`,
            indice: H`<p>Deux <code>case</code> collés l'un sous l'autre partagent le même code : c'est la cascade utilisée exprès.</p>`,
            sol: H`${J`
              case 'k':
              case 'K': System.out.println(v * 0.621 + " miles"); break;
            `}<p>Ici, la cascade est voulue : <code>'k'</code> n'a pas de code, il « tombe » dans <code>'K'</code>.</p>`
          },
          {
            q: H`<p>Ajoute une boucle : après chaque conversion, le programme demande <code>Encore ? (o/n)</code> et recommence tant que la réponse est <code>o</code>. Quelle boucle choisir et <strong>pourquoi</strong> ?</p>`,
            sol: H`<p><code>do … while</code> : on veut faire <b>au moins une</b> conversion avant de poser la question.</p>${J`
              char encore;
              do {
                  // ... lecture, switch, affichage ...
                  System.out.print("Encore ? (o/n) ");
                  encore = clavier.next().charAt(0);
              } while (encore == 'o');
            `}`
          }
        ]
      }
    ],
    retenir: [
      '<code>next()</code> lit un mot, <code>nextLine()</code> le reste de la ligne. Après <code>nextInt()</code>, vider la fin de ligne avant un <code>nextLine()</code>.',
      '<code>printf</code> : <code>%d</code> entier, <code>%.2f</code> réel à 2 décimales, <code>%s</code> texte, <code>%n</code> ligne suivante.',
      '<code>switch</code> : un <code>break</code> par <code>case</code>, sauf cascade voulue. <code>do…while</code> quand il faut au moins un tour.'
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    id: 'fonctions',
    niveau: 2,
    titre: 'Une même fonction en 4 versions',
    sujet: 'Calculer un prix TTC (toutes taxes comprises) à partir d\'un prix HT. Tu déplaces le calcul étape par étape : dans main, dans une méthode static, dans une autre classe, puis dans un objet.',
    duree: '35 min',
    notions: ['ch02-09', 'ch02-01'],
    fichiers: ['Achat.java'],
    demarche: [
      { t: 'Isole le calcul', h: H`<p>Repère la ligne qui fait le travail (<code>ht * 1.2</code>). Que lui faut-il en <b>entrée</b> ? (un prix HT, <code>double</code>). Que produit-elle en <b>sortie</b> ? (un prix TTC, <code>double</code>). Ça donne directement la signature : <code>double ttc(double ht)</code>.</p>` },
      { t: 'Où vit la méthode ?', h: H`<p>Dans la même classe que <code>main</code> : on l'appelle par son nom. Dans une autre classe : on l'appelle par <code>NomClasse.methode()</code> si elle est <code>static</code>, par <code>objet.methode()</code> sinon.</p>` },
      { t: 'static ou pas ? Une seule question', h: H`<p>« Est-ce que la méthode utilise un <b>attribut</b> (une donnée propre à chaque objet) ? » Non → <code>static</code>. Oui → méthode d'instance, il faut un objet.</p>` },
      { t: 'Pour les « Discuter »', h: H`<p>Compare les versions sur trois points : combien de fois le calcul est écrit, comment on l'appelle, et s'il faut créer un objet. Une phrase par point suffit.</p>` }
    ],
    rappel: [
      ['Comment appelle-t-on une méthode <code>static</code> d\'une autre classe ?', 'Avec le nom de la classe : <code>NomClasse.methode(...)</code>.'],
      ['Que faut-il pour appeler une méthode <b>sans</b> <code>static</code> ?', 'Un objet : <code>NomClasse obj = new NomClasse();</code> puis <code>obj.methode(...)</code>.']
    ],
    parties: [
      {
        t: 'I. Du calcul brut à la méthode de classe',
        intro: H`<p>Formule : <code>ttc = ht * 1.2</code> (TVA de 20 %).</p>`,
        etapes: [
          {
            q: H`<p><b>Version 1.</b> Dans <code>Achat.java</code>, <code>main</code> lit un prix HT (réel) et affiche le prix TTC. Tout le calcul est dans <code>main</code>.</p>`,
            sol: H`${J`
              import java.util.Scanner;

              public class Achat {
                  public static void main(String[] args) {
                      Scanner clavier = new Scanner(System.in);
                      double ht = clavier.nextDouble();
                      double ttc = ht * 1.2;
                      System.out.println("TTC = " + ttc);
                  }
              }
            `}`
          },
          {
            q: H`<p><b>Version 2.</b> Ajoute dans la classe <code>Achat</code>, après <code>main</code>, la méthode <code>static double ttc(double ht)</code>. Remplace le calcul par un appel. Compile et exécute. <strong>Discute</strong> : qu'a-t-on gagné ?</p>`,
            sol: H`${J`
              public class Achat {
                  public static void main(String[] args) {
                      // ...
                      double prix = ttc(ht);
                      System.out.println("TTC = " + prix);
                  }

                  static double ttc(double ht) {
                      return ht * 1.2;
                  }
              }
            `}<p>Le calcul a un <b>nom</b> et n'est écrit qu'une fois : si la TVA change, on modifie une seule ligne. <code>main</code> peut l'appeler directement car les deux sont <code>static</code> et dans la même classe.</p>`
          },
          {
            q: H`<p><b>Version 3.</b> Déplace la méthode dans une nouvelle classe <code>Taxe</code> (même fichier, après la fin de <code>Achat</code>, sans <code>public</code>). Dans <code>main</code>, l'appel <code>ttc(ht)</code> marche-t-il encore ? Corrige. Combien de fichiers <code>.class</code> après compilation ?</p>`,
            sol: H`<p><code>ttc(ht)</code> ne compile plus (<i>cannot find symbol</i>) : la méthode n'est plus dans <code>Achat</code>. On écrit <code>Taxe.ttc(ht)</code>. On obtient <b>deux</b> fichiers : <code>Achat.class</code> et <code>Taxe.class</code> (un <code>.class</code> par classe, même si elles sont dans le même <code>.java</code>).</p>`
          }
        ]
      },
      {
        t: 'II. Et sans static ?',
        etapes: [
          {
            q: H`<p><b>Version 4</b> (à ne pas imiter). Enlève <code>static</code> devant <code>ttc</code> dans <code>Taxe</code>. Compile. Quel message ? Puis crée un objet <code>Taxe t = new Taxe();</code> et appelle <code>t.ttc(ht)</code>. Ça marche ?</p>`,
            sol: H`<p>Sans <code>static</code>, <code>Taxe.ttc(ht)</code> donne : <i>non-static method ttc(double) cannot be referenced from a static context</i>. La méthode appartient maintenant aux <b>objets</b> <code>Taxe</code>, il en faut un. Avec <code>t.ttc(ht)</code>, ça marche.</p>`
          },
          {
            q: H`<p>Crée deux objets <code>t1</code> et <code>t2</code> et appelle <code>t1.ttc(100)</code> et <code>t2.ttc(100)</code>. Les résultats diffèrent-ils ? <strong>Conclusion</strong> : quelle version est la bonne, et pourquoi ?</p>`,
            sol: H`<p>Même résultat : <code>Taxe</code> n'a <b>aucun attribut</b>, donc les objets sont tous identiques. Créer un objet ne sert à rien : la bonne version est la <b>3</b> (méthode de classe, <code>static</code>). On garde les méthodes d'instance pour quand le résultat dépend de l'état de l'objet.</p>`
          },
          {
            q: H`<p>Pour aller plus loin : ajoute à <code>Taxe</code> un attribut <code>double taux;</code> et une méthode d'instance <code>double appliquer(double ht)</code> qui utilise <code>taux</code>. Crée une taxe à 0.2 et une à 0.1. Cette fois, l'objet est-il utile ?</p>`,
            sol: H`${J`
              class Taxe {
                  double taux;
                  double appliquer(double ht) { return ht * (1 + taux); }
              }
              // dans main
              Taxe normale = new Taxe(); normale.taux = 0.2;
              Taxe reduite = new Taxe(); reduite.taux = 0.1;
              System.out.println(normale.appliquer(100)); // 120.0
              System.out.println(reduite.appliquer(100)); // 110.00000000000001 (!)
            `}<p>Oui : chaque objet a son propre <code>taux</code>, le résultat dépend de l'objet. Et le <code>110.00000000000001</code> ? Ce n'est pas un bug de ton code : les réels sont rangés en binaire, et <code>0.1</code> ne s'y écrit pas exactement (comme 1/3 en décimal). Pour afficher proprement : <code>System.out.printf("%.2f%n", reduite.appliquer(100));</code>. C'est exactement le cas où une méthode d'instance a du sens. (On verra au chapitre 03 comment mettre <code>taux</code> en <code>private</code>.)</p>`
          }
        ]
      }
    ],
    retenir: [
      'Méthode <code>static</code> = méthode de classe : <code>Classe.m()</code>, aucun objet nécessaire.',
      'Une méthode qui n\'utilise aucun attribut devrait être <code>static</code>.',
      'Un <code>.class</code> par classe, même si plusieurs classes sont dans le même fichier source.'
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    id: 'surcharge',
    niveau: 2,
    titre: 'Surcharge et varargs',
    sujet: 'Une classe Geometrie avec plusieurs méthodes aire() qui portent le même nom, puis des méthodes qui acceptent autant de valeurs qu\'on veut.',
    duree: '30 min',
    notions: ['ch02-10', 'ch02-07'],
    fichiers: ['Geometrie.java', 'TestGeometrie.java'],
    demarche: [
      { t: 'Un cas = une méthode', h: H`<p>Liste les cas demandés (carré, rectangle, disque). Pour chacun : de quoi a-t-on besoin ? (un côté <code>int</code> ; deux côtés <code>int</code> ; un rayon <code>double</code>). Comme les paramètres sont différents, les trois méthodes peuvent toutes s'appeler <code>aire</code>.</p>` },
      { t: 'Pour prédire un appel', h: H`<p>Regarde le <b>type</b> de chaque argument de l'appel, puis cherche la méthode dont les paramètres correspondent. S'il n'y en a pas d'exacte, Java essaie d'agrandir le type sans perte : <code>char</code> → <code>int</code> → <code>long</code> → <code>float</code> → <code>double</code>.</p>` },
      { t: 'Varargs = tableau', h: H`<p>Dans <code>max(int... v)</code>, écris le corps exactement comme si tu avais reçu <code>int[] v</code> : <code>v.length</code>, <code>v[0]</code>, une boucle. Puis demande-toi : et si <code>v</code> est vide ?</p>` }
    ],
    rappel: [
      ['Qu\'est-ce qui distingue deux méthodes surchargées ?', 'Leurs <b>paramètres</b> : nombre, types, ordre. Pas le type de retour.'],
      ['Que reçoit une méthode <code>f(int... v)</code> ?', 'Un <b>tableau</b> <code>int[]</code> : <code>v.length</code>, <code>v[0]</code>…']
    ],
    parties: [
      {
        t: 'I. Même nom, paramètres différents',
        etapes: [
          {
            q: H`<p>Écris <code>Geometrie</code> avec trois méthodes <code>static</code> nommées <code>aire</code> :</p><ul><li><code>aire(int cote)</code> : aire d'un carré ;</li><li><code>aire(int largeur, int longueur)</code> : rectangle ;</li><li><code>aire(double rayon)</code> : disque (<code>Math.PI</code>).</li></ul><p>Teste-les dans <code>TestGeometrie</code>.</p>`,
            sol: H`${J`
              public class Geometrie {
                  static int aire(int cote)                  { return cote * cote; }
                  static int aire(int largeur, int longueur) { return largeur * longueur; }
                  static double aire(double rayon)           { return Math.PI * rayon * rayon; }
              }
              // TestGeometrie.main
              System.out.println(Geometrie.aire(3));      // 9
              System.out.println(Geometrie.aire(2, 5));   // 10
              System.out.println(Geometrie.aire(1.0));    // 3.14159...
            `}<p>Le compilateur choisit la bonne méthode d'après les <b>arguments</b> de l'appel.</p>`
          },
          {
            q: H`<p>Que donne <code>Geometrie.aire(2.5f)</code> (un <code>float</code>) ? Et <code>Geometrie.aire('A')</code> ? Prédis, puis vérifie.</p>`,
            sol: H`<p><code>2.5f</code> : pas de version <code>float</code>, Java élargit le <code>float</code> en <code>double</code> → aire du disque. <code>'A'</code> : un <code>char</code> s'élargit en <code>int</code> (65) → aire du carré, <code>4225</code>. Java choisit la version la plus proche qui accepte la valeur sans perte.</p>`
          },
          {
            q: H`<p>Ajoute <code>static double aire(int cote) { ... }</code> (même paramètre que le carré, autre type de retour). Compile. <strong>Conclusion ?</strong></p>`,
            sol: H`<p>Erreur : <i>method aire(int) is already defined</i>. Le type de retour ne sert pas à distinguer : à l'appel <code>aire(3)</code>, Java ne saurait pas laquelle choisir.</p>`
          }
        ]
      },
      {
        t: 'II. Nombre variable de paramètres',
        etapes: [
          {
            q: H`<p>Ajoute <code>static int max(int... v)</code> qui renvoie le plus grand. Teste avec 1, 3 puis 6 valeurs, et avec un tableau <code>int[] t = {4, 9, 2};</code>.</p>`,
            sol: H`${J`
              static int max(int... v) {
                  int m = v[0];
                  for (int x : v) if (x > m) m = x;
                  return m;
              }
              // appels
              Geometrie.max(7);
              Geometrie.max(3, 8, 1);
              Geometrie.max(5, 2, 9, 4, 6, 1);
              int[] t = {4, 9, 2};
              Geometrie.max(t);    // un tableau marche aussi
            `}`
          },
          {
            q: H`<p>Appelle <code>Geometrie.max()</code> sans argument. Compile-t-il ? Que se passe-t-il à l'exécution ? Comment l'empêcher dès la compilation ?</p>`,
            indice: H`<p>Un varargs accepte aussi zéro valeur. Et si on obligeait au moins un premier paramètre normal ?</p>`,
            sol: H`<p>Ça compile, mais <code>v[0]</code> déclenche <code>ArrayIndexOutOfBoundsException</code> : le tableau est vide. Solution : <code>static int max(int premier, int... autres)</code>. Il faut alors au moins une valeur, sinon erreur de compilation.</p>`
          },
          {
            q: H`<p>Écris <code>static void afficher(String titre, int... notes)</code> qui affiche le titre puis les notes séparées par des espaces. Peut-on écrire <code>afficher(int... notes, String titre)</code> ? <strong>Pourquoi ?</strong></p>`,
            sol: H`${J`
              static void afficher(String titre, int... notes) {
                  System.out.print(titre + " : ");
                  for (int n : notes) System.out.print(n + " ");
                  System.out.println();
              }
            `}<p>Non : les <code>...</code> doivent être le <b>dernier</b> paramètre, sinon Java ne saurait pas où s'arrêtent les valeurs.</p>`
          }
        ]
      }
    ],
    retenir: [
      'Surcharge : même nom, paramètres différents (nombre, type, ordre). Le type de retour ne compte pas.',
      '<code>int... v</code> = un tableau. Toujours en dernier. Peut être vide : attention à <code>v[0]</code>.'
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    id: 'tableaux',
    niveau: 2,
    titre: 'Les notes d\'une classe (tableaux)',
    sujet: 'Saisir des notes dans un tableau, calculer moyenne, minimum et maximum, puis passer à un tableau à deux dimensions.',
    duree: '45 min',
    notions: ['ch02-07', 'ch02-06', 'ch02-02', 'ch02-04'],
    fichiers: ['Notes.java'],
    demarche: [
      { t: 'Quand connaît-on la taille ?', h: H`<p>Ici, après avoir lu <code>n</code>. Donc l'ordre est : lire <code>n</code>, <b>puis</b> <code>new int[n]</code>, <b>puis</b> remplir. Un tableau ne change jamais de taille.</p>` },
      { t: 'Dessine les cases', h: H`<p>Dessine le tableau avec 3 notes d'exemple, indices 0, 1, 2. La boucle va de <code>0</code> à <code>length - 1</code> : vérifie que ta condition est <code>i &lt; notes.length</code> (et pas <code>&lt;=</code>).</p>` },
      { t: 'Les parcours types', h: H`<ul><li><b>Somme</b> : une variable à 0, on ajoute chaque case.</li><li><b>Min / max</b> : une variable qui démarre à la première case, on compare chaque case.</li><li>Pas besoin de l'indice ? → boucle for-each <code>for (int x : notes)</code>.</li></ul>` },
      { t: 'Regarde les types dans chaque division', h: H`<p>Avant chaque <code>/</code>, demande-toi : les deux côtés sont-ils des <code>int</code> ? Si oui, le résultat est coupé. Un cast <code>(double)</code> sur l'un des deux, <b>avant</b> la division, règle le problème.</p>` },
      { t: '2D = un tableau de lignes', h: H`<p>Pense « ligne par ligne » : la boucle extérieure choisit la ligne <code>bulletin[i]</code>, la boucle intérieure parcourt cette ligne avec sa propre taille <code>bulletin[i].length</code>.</p>` }
    ],
    rappel: [
      ['Les trois étapes pour avoir un tableau utilisable ?', 'Déclarer (<code>int[] t;</code>), dimensionner (<code>t = new int[5];</code>), remplir.'],
      ['Où est rangé le tableau, et que contient la variable <code>t</code> ?', 'Le tableau est dans le <b>tas</b>. <code>t</code> (dans la pile) contient sa <b>référence</b>.'],
      ['Que vaut <code>7 / 2</code> en Java ?', '<code>3</code> : division entière entre deux <code>int</code>.']
    ],
    parties: [
      {
        t: 'I. Un tableau à une dimension',
        etapes: [
          {
            q: H`<p>Dans <code>Notes.java</code>, demande le nombre d'élèves <code>n</code>, crée un tableau de <code>n</code> entiers, puis lis les <code>n</code> notes au clavier.</p>`,
            sol: H`${J`
              Scanner clavier = new Scanner(System.in);
              System.out.print("Nombre d'élèves : ");
              int n = clavier.nextInt();
              int[] notes = new int[n];          // taille choisie à l'exécution
              for (int i = 0; i < notes.length; i++) {
                  System.out.print("Note " + (i + 1) + " : ");
                  notes[i] = clavier.nextInt();
              }
            `}`
          },
          {
            q: H`<p>Calcule la moyenne et affiche-la. Teste avec les notes <code>10, 11</code>. Obtiens-tu <code>10.5</code> ? Sinon, <strong>explique et corrige</strong>.</p>`,
            sol: H`<p>Avec <code>int somme</code>, <code>somme / notes.length</code> donne <code>10</code> : division entière. Il faut qu'un des deux soit réel :</p>${J`
              int somme = 0;
              for (int x : notes) somme += x;
              double moyenne = (double) somme / notes.length;   // 10.5
            `}<p>Attention : <code>(double) (somme / notes.length)</code> donne <code>10.0</code>, car la division est déjà faite.</p>`
          },
          {
            q: H`<p>Affiche la plus petite et la plus grande note, en un seul parcours, avec une boucle for-each.</p>`,
            indice: H`<p>Commence avec <code>min = max = notes[0]</code>, pas avec 0 (une note 0 fausserait le minimum… et des notes toutes négatives fausseraient le maximum).</p>`,
            sol: H`${J`
              int min = notes[0], max = notes[0];
              for (int x : notes) {
                  if (x < min) min = x;
                  if (x > max) max = x;
              }
            `}`
          },
          {
            q: H`<p>Ajoute <code>System.out.println(notes[notes.length]);</code>. Compile-t-il ? Exécute. <strong>Conclusion</strong>, en comparant avec le C.</p>`,
            sol: H`<p>Ça compile, mais l'exécution s'arrête : <code>ArrayIndexOutOfBoundsException</code>. Les indices vont de <code>0</code> à <code>length - 1</code>. Java <b>vérifie chaque accès</b> ; en C, on lirait la mémoire d'à côté sans aucune erreur.</p>`
          },
          {
            q: H`<p>Écris <code>int[] copie = notes;</code> puis <code>copie[0] = 20;</code> et affiche <code>notes[0]</code>. Surpris ? Comment faire une <b>vraie</b> copie ?</p>`,
            sol: H`<p><code>notes[0]</code> vaut 20 : <code>copie = notes</code> copie la <b>référence</b>, les deux variables désignent le même tableau dans le tas. Vraie copie :</p>${J`
              int[] copie = new int[notes.length];
              for (int i = 0; i < notes.length; i++) copie[i] = notes[i];
            `}`
          }
        ]
      },
      {
        t: 'II. Deux dimensions',
        intro: H`<p>Maintenant, chaque élève a plusieurs notes, et pas forcément le même nombre.</p>`,
        etapes: [
          {
            q: H`<p>Crée directement <code>int[][] bulletin = { {12, 15}, {9, 11, 14}, {17} };</code>. Que vaut <code>bulletin.length</code> ? <code>bulletin[1].length</code> ? Dessine la mémoire (pile et tas).</p>`,
            sol: H`<p><code>bulletin.length</code> = 3 (trois lignes), <code>bulletin[1].length</code> = 3. Un tableau 2D est un <b>tableau de tableaux</b> : chaque case de <code>bulletin</code> contient la référence d'une ligne, et chaque ligne a sa propre taille (tableau non rectangulaire).</p>${D`
              pile                tas
              bulletin ──▶ [ @a | @b | @c ]
                              │    │    └──▶ [17]
                              │    └──────▶ [9, 11, 14]
                              └───────────▶ [12, 15]
            `}`
          },
          {
            q: H`<p>Affiche la moyenne de chaque élève : <code>Élève 1 : 13.5</code>, etc. Ton code doit marcher quelle que soit la taille des lignes.</p>`,
            sol: H`${J`
              for (int i = 0; i < bulletin.length; i++) {
                  int s = 0;
                  for (int j = 0; j < bulletin[i].length; j++) s += bulletin[i][j];
                  System.out.println("Élève " + (i + 1) + " : " + (double) s / bulletin[i].length);
              }
            `}<p>La clé : la boucle intérieure utilise <code>bulletin[i].length</code>, pas une taille fixe.</p>`
          },
          {
            q: H`<p>Construis le même genre de tableau avec <code>new</code> : 3 élèves ayant respectivement 2, 3 et 1 notes, toutes à 0 au départ. Que contient <code>new int[3][]</code> juste après sa création ?</p>`,
            sol: H`${J`
              int[][] b = new int[3][];   // 3 cases à null : les lignes n'existent pas encore
              b[0] = new int[2];
              b[1] = new int[3];
              b[2] = new int[1];          // chaque case vaut 0 (valeur par défaut)
            `}<p>Juste après <code>new int[3][]</code>, les trois cases valent <code>null</code>. Un accès <code>b[0][0]</code> à ce moment donnerait <code>NullPointerException</code>.</p>`
          }
        ]
      }
    ],
    retenir: [
      'Un tableau a une taille fixe, connue par <code>.length</code> ; indices de 0 à <code>length - 1</code>, vérifiés par Java.',
      '<code>t2 = t1</code> partage le tableau ; pour copier, il faut un nouveau tableau et une boucle.',
      '2D = tableau de références vers des lignes, qui peuvent avoir des tailles différentes.'
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    id: 'wrappers',
    niveau: 2,
    titre: 'Conversions avec les classes wrapper',
    sujet: 'Passer d\'un texte à un nombre et inversement, comprendre l\'autoboxing, et voir les limites des types.',
    duree: '25 min',
    notions: ['ch02-11', 'ch02-02', 'ch02-06'],
    fichiers: ['Conversions.java'],
    demarche: [
      { t: 'Repère le départ et l\'arrivée', h: H`<p>Pour chaque conversion, dis d'où tu pars et où tu vas, parmi trois formes : <b>texte</b> (<code>"42"</code>), <b>primitif</b> (<code>42</code>), <b>objet</b> (<code>Integer</code>).</p>${D`
          texte  ── Integer.parseInt ──▶ primitif
          texte  ── Integer.valueOf  ──▶ objet
          objet  ── intValue / auto  ──▶ primitif
          primitif ── String.valueOf ──▶ texte
        `}` },
      { t: 'Prédis avant d\'exécuter', h: H`<p>Écris sur papier ce que tu attends, <b>puis</b> exécute. Quand le résultat te surprend (dépassement, <code>null</code>…), c'est là que tu apprends quelque chose : note la règle en une phrase.</p>` }
    ],
    rappel: [
      ['Quel est le wrapper de <code>int</code> ? de <code>char</code> ?', '<code>Integer</code> et <code>Character</code>. Les autres : même nom avec une majuscule (<code>Double</code>, <code>Boolean</code>…).'],
      ['Que signifie autoboxing ?', 'Java transforme tout seul un primitif en objet wrapper : <code>Integer x = 5;</code>.']
    ],
    parties: [
      {
        t: 'I. Texte ↔ nombre',
        etapes: [
          {
            q: H`<p>Pars de <code>String s = "250";</code>. Obtiens l'<code>int</code> 250 de deux façons : avec <code>Integer.parseInt</code> et avec <code>Integer.valueOf</code>. Quelle différence de type entre les deux résultats ?</p>`,
            sol: H`${J`
              int a = Integer.parseInt(s);       // donne un int (primitif)
              Integer b = Integer.valueOf(s);    // donne un objet Integer
              int c = b.intValue();              // objet -> primitif
            `}<p><code>parseInt</code> renvoie un primitif, <code>valueOf</code> un objet <code>Integer</code>.</p>`
          },
          {
            q: H`<p>Fais le chemin inverse : à partir de <code>int n = 42;</code>, obtiens la chaîne <code>"42"</code> de trois façons.</p>`,
            sol: H`${J`
              String s1 = String.valueOf(n);
              String s2 = Integer.toString(n);
              String s3 = "" + n;          // concaténation avec une chaîne vide
            `}`
          },
          {
            q: H`<p>Convertis <code>"3.75"</code> en <code>double</code>, <code>"true"</code> en <code>boolean</code>, puis essaie <code>Integer.parseInt("3.75")</code>. <strong>Conclusion ?</strong></p>`,
            sol: H`<p><code>Double.parseDouble("3.75")</code> et <code>Boolean.parseBoolean("true")</code> marchent. <code>Integer.parseInt("3.75")</code> lance <code>NumberFormatException</code> : le texte doit être exactement un entier. Chaque wrapper a son <code>parseXxx</code>.</p>`
          }
        ]
      },
      {
        t: 'II. Autoboxing et limites',
        etapes: [
          {
            q: H`<p>Écris <code>Integer x = 7;</code> puis <code>int y = x + 1;</code>. Compile. Quelles conversions automatiques ont eu lieu ?</p>`,
            sol: H`<p><code>Integer x = 7</code> : <b>autoboxing</b> (int → Integer). <code>x + 1</code> : <b>auto-unboxing</b> (Integer → int) pour faire le calcul. Avant Java 5, il fallait écrire <code>Integer.valueOf(7)</code> et <code>x.intValue()</code>.</p>`
          },
          {
            q: H`<p>Affiche <code>Integer.MAX_VALUE</code>, puis <code>Integer.MAX_VALUE + 1</code>. Surpris ? <strong>Explique</strong>.</p>`,
            sol: H`<p><code>2147483647</code> puis <code>-2147483648</code>. Un <code>int</code> tient sur 32 bits : au-delà du maximum, il « fait le tour » vers le minimum (dépassement). Aucune erreur n'est signalée ! Pour de plus grands nombres : <code>long</code>.</p>`
          },
          {
            q: H`<p>Écris <code>Integer p = null;</code> puis <code>int q = p;</code>. Compile ? Exécute. <strong>Pourquoi ?</strong></p>`,
            sol: H`<p>Ça compile, mais l'exécution lance <code>NullPointerException</code> : pour l'unboxing, Java appelle <code>p.intValue()</code>, or <code>p</code> ne désigne aucun objet. Un primitif ne peut jamais être <code>null</code>, un wrapper si.</p>`
          },
          {
            q: H`<p>Compare deux <code>Integer</code> : <code>Integer a = 5, b = 9;</code>. Affiche <code>a.compareTo(b)</code>, <code>Integer.compare(9, 5)</code>, <code>a &lt; b</code> et <code>a.equals(b)</code>. Que renvoie chaque appel ?</p>`,
            sol: H`<p><code>compareTo</code> et <code>Integer.compare</code> renvoient un entier : <b>négatif</b> si le premier est plus petit, <b>0</b> si égaux, <b>positif</b> sinon (ici -1 puis 1). <code>a &lt; b</code> marche (unboxing) : <code>true</code>. <code>equals</code> compare les valeurs : <code>false</code>. Pour l'égalité de deux wrappers, utilise <code>equals</code>, pas <code>==</code>.</p>`
          }
        ]
      }
    ],
    retenir: [
      '<code>parseXxx</code> : texte → primitif. <code>valueOf</code> : → objet. <code>toString</code> / <code>String.valueOf</code> : → texte.',
      'Autoboxing / unboxing sont automatiques, mais un wrapper <code>null</code> provoque une <code>NullPointerException</code>.',
      'Un <code>int</code> déborde sans prévenir au-delà de <code>Integer.MAX_VALUE</code>.'
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    id: 'synthese',
    niveau: 3,
    titre: 'Synthèse : une file d\'attente',
    sujet: 'Programmer une file d\'attente d\'entiers (premier arrivé, premier servi) avec un tableau, puis simuler un guichet. Moins guidé : c\'est le moment de tout réutiliser.',
    duree: '1 h',
    notions: ['ch02-07', 'ch02-09', 'ch02-04', 'ch02-08'],
    fichiers: ['FileAttente.java', 'Guichet.java'],
    demarche: [
      { t: 'Que doit retenir la file ?', h: H`<p>Ce sont les attributs : les numéros des clients (un tableau) et combien il y en a (un compteur <code>nb</code>). Dessine l'état d'une file avec 3 clients :</p>${D`
          t  = [ 3 | 7 | 9 | ? | ? ]      nb = 3
                 ^ premier       ^ prochaine case libre = t[nb]
        `}` },
      { t: 'Chaque opération : dessine avant / après', h: H`<ul><li><code>ajouter(4)</code> : on écrit dans <code>t[nb]</code>, puis <code>nb</code> augmente.</li><li><code>servir()</code> : on garde <code>t[0]</code>, on décale tout d'une case vers la gauche, <code>nb</code> diminue.</li></ul><p>Écris le code seulement quand ton dessin est juste.</p>` },
      { t: 'Les cas limites d\'abord', h: H`<p>Que doit faire <code>ajouter</code> si la file est pleine ? <code>servir</code> si elle est vide ? Écris <code>estVide</code> et <code>estPleine</code> en premier : les autres méthodes les utilisent.</p>` },
      { t: 'Le programme principal = un menu', h: H`<p>Lire une commande, agir selon la lettre, afficher, recommencer jusqu'à <code>q</code> : c'est un <code>do…while</code> qui contient un <code>switch</code>. Teste la classe <code>FileAttente</code> seule avant d'écrire le menu.</p>` }
    ],
    rappel: [
      ['Quelle différence entre une file et une pile ?', 'File : le <b>premier</b> entré sort en premier. Pile : le <b>dernier</b> entré sort en premier.'],
      ['Comment décaler tous les éléments d\'un tableau d\'une case vers la gauche ?', '<code>for (i = 0; i &lt; nb - 1; i++) t[i] = t[i + 1];</code>']
    ],
    parties: [
      {
        t: 'I. La classe FileAttente',
        intro: H`<p>Complète cette classe (dans <code>FileAttente.java</code>). Le premier client est toujours dans la case 0.</p>${J`
          public class FileAttente {
              int[] t = new int[5];  // les numéros des clients
              int nb = 0;            // nombre de clients dans la file

              boolean estVide()  { ... }
              boolean estPleine() { ... }
              void ajouter(int x) { ... }   // en fin de file
              int servir()        { ... }   // retire et renvoie le premier
              void afficher()     { ... }   // ex. [3 7 9]
          }
        `}`,
        etapes: [
          {
            q: H`<p>Écris <code>estVide</code>, <code>estPleine</code> et <code>afficher</code>.</p>`,
            sol: H`${J`
              boolean estVide()   { return nb == 0; }
              boolean estPleine() { return nb == t.length; }
              void afficher() {
                  System.out.print("[");
                  for (int i = 0; i < nb; i++) System.out.print(t[i] + (i < nb - 1 ? " " : ""));
                  System.out.println("]");
              }
            `}<p>On s'arrête à <code>nb</code>, pas à <code>t.length</code> : les cases suivantes ne contiennent pas de client.</p>`
          },
          {
            q: H`<p>Écris <code>ajouter</code>. Si la file est pleine, affiche <code>File pleine</code> sur <code>System.err</code> et n'ajoute rien.</p>`,
            sol: H`${J`
              void ajouter(int x) {
                  if (estPleine()) { System.err.println("File pleine"); return; }
                  t[nb] = x;
                  nb++;
              }
            `}`
          },
          {
            q: H`<p>Écris <code>servir</code> : il renvoie <code>t[0]</code> et décale les autres. Que faire si la file est vide ?</p>`,
            indice: H`<p>Garde <code>t[0]</code> dans une variable <b>avant</b> de décaler. Pour la file vide, renvoie par exemple <code>-1</code> et affiche un message.</p>`,
            sol: H`${J`
              int servir() {
                  if (estVide()) { System.err.println("File vide"); return -1; }
                  int premier = t[0];
                  for (int i = 0; i < nb - 1; i++) t[i] = t[i + 1];
                  nb--;
                  return premier;
              }
            `}<p>(Au chapitre 06, on remplacera ce <code>-1</code> par une exception, plus propre.)</p>`
          }
        ]
      },
      {
        t: 'II. Simuler un guichet',
        etapes: [
          {
            q: H`<p>Dans <code>Guichet.java</code>, lis des commandes au clavier jusqu'à <code>q</code> :</p><ul><li><code>a 12</code> : le client 12 arrive ;</li><li><code>s</code> : on sert le premier (afficher <code>Client 12 servi</code>) ;</li><li><code>q</code> : quitter.</li></ul><p>Après chaque commande, affiche la file.</p>`,
            indice: H`<p>Une boucle <code>do…while</code>, une lecture <code>next().charAt(0)</code>, un <code>switch</code>. Pour <code>a</code>, lis ensuite l'entier avec <code>nextInt()</code>.</p>`,
            sol: H`${J`
              import java.util.Scanner;

              public class Guichet {
                  public static void main(String[] args) {
                      Scanner clavier = new Scanner(System.in);
                      FileAttente f = new FileAttente();
                      char cmd;
                      do {
                          System.out.print("> ");
                          cmd = clavier.next().charAt(0);
                          switch (cmd) {
                              case 'a': f.ajouter(clavier.nextInt()); break;
                              case 's':
                                  int c = f.servir();
                                  if (c != -1) System.out.println("Client " + c + " servi");
                                  break;
                              case 'q': break;
                              default: System.out.println("Commande inconnue");
                          }
                          f.afficher();
                      } while (cmd != 'q');
                  }
              }
            `}`
          },
          {
            q: H`<p>Teste les cas limites : servir une file vide, ajouter un 6ᵉ client. Le programme réagit-il correctement ? Puis réfléchis : <code>servir</code> décale tout le tableau à chaque fois. Avec 1 million de clients, est-ce un problème ? Une idée pour l'éviter ?</p>`,
            sol: H`<p>Les messages <code>File vide</code> / <code>File pleine</code> s'affichent et le programme continue. Le décalage coûte un tour de boucle par client restant : avec beaucoup de clients, c'est lent. Idée : garder un indice <code>debut</code> qui avance au lieu de décaler (et repart à 0 en fin de tableau : c'est une <b>file circulaire</b>). Bonus si tu l'essaies !</p>`
          }
        ]
      }
    ],
    retenir: [
      'Un tableau + un compteur <code>nb</code> = une structure de taille variable (dans la limite de la capacité).',
      'Toujours tester les cas limites : vide, plein, un seul élément.'
    ]
  }
]);
