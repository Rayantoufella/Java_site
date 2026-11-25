/* ==========================================================================
   Chapitre 04 — Ateliers type TP
   Même forme que le TP3 (« crée », « constate », « conclusion ? », versions
   successives), mais d'autres sujets : Instrument/Guitare, Personne/Etudiant/
   Doctorant, Colis et ses sortes. Jamais Compte, Client, Agence, Employe (TP3).
   Toutes les corrections ont été compilées et exécutées (JDK 27).
   ========================================================================== */
JR.registerAtelier('ch04', [

  /* ------------------------------------------------------------------ 1 */
  {
    id: 'instruments',
    niveau: 1,
    titre: 'Des instruments : extends, redéfinition, super',
    sujet: 'Une classe Instrument, puis une Guitare qui en hérite. Tu observes ce qui descend vers la fille, ce qui ne remonte jamais, et la différence entre redéfinir et surcharger.',
    duree: '40 min',
    notions: ['ch04-01', 'ch04-02', 'ch04-03', 'ch04-04', 'ch04-05', 'ch04-06'],
    fichiers: ['Instrument.java', 'Guitare.java', 'GuitareElectrique.java', 'TestMusique.java'],
    demarche: [
      { t: 'Qui est la mère, qui est la fille ?', h: H`<p>Pose la question « est un » : une guitare <b>est un</b> instrument, un instrument n'est pas forcément une guitare. La mère est la classe la plus générale : <code>Instrument</code>.</p>` },
      { t: 'Dessine la hiérarchie', h: H`${D`
          ┌──────────────────────┐
          │ Instrument           │
          │ - nom : String       │
          │ - accorde : boolean  │
          │ + jouer()            │
          │ + accorder()         │
          └──────────▲───────────┘
                     │  extends   (triangle vers la mère)
          ┌──────────┴───────────┐
          │ Guitare              │
          │ - nbCordes : int     │
          │ + vibrato()          │   ajoutée
          │ + jouer()            │   redéfinie
          └──────────────────────┘
        `}` },
      { t: 'Avant chaque « Constate »', h: H`<p>Écris ta prédiction sur papier : compile ou pas ? qu'est-ce qui s'affiche ? Puis teste. Une erreur de compilation se lit toujours : le message dit <b>quoi</b> et <b>où</b>.</p>` },
      { t: 'Redéfinition ou surcharge ?', h: H`<p>Compare la liste des paramètres avec celle de la mère : <b>identique</b> = redéfinition (remplace) ; <b>différente</b> = surcharge (ajoute). Le nom seul ne suffit pas.</p>` }
    ],
    rappel: [
      ['Que compare <code>==</code> entre deux objets ?', 'Les <b>références</b>, pas le contenu.'],
      ['Qu\'est-ce qu\'une surcharge (chapitre 2) ?', 'Plusieurs méthodes de même nom avec des <b>paramètres différents</b>.'],
      ['Que signifie <code>private</code> sur un attribut ?', 'Visible <b>seulement</b> dans le code de sa classe.']
    ],
    parties: [
      {
        t: 'I. L\'héritage simple',
        etapes: [
          {
            q: H`<p>Crée <code>Instrument</code> : un attribut <code>private String nom</code>, <code>setNom</code> / <code>getNom</code>, et <code>jouer()</code> qui affiche <code>Tambour : un son</code> (avec le nom). Crée ensuite une classe <code>Guitare extends Instrument</code> <b>vide</b>. Dans <code>main</code>, crée une guitare, donne-lui le nom <code>Folk</code> et appelle <code>jouer()</code>. Ça compile ? <strong>Pourquoi ?</strong></p>`,
            sol: H`${J`
              public class Instrument {
                  private String nom;

                  public void setNom(String nom) { this.nom = nom; }
                  public String getNom() { return nom; }

                  public void jouer() {
                      System.out.println(nom + " : un son");
                  }
              }

              public class Guitare extends Instrument {
              }
            `}<p>Ça compile et affiche <code>Folk : un son</code>. <code>Guitare</code> n'a rien écrit, mais elle <b>hérite</b> de <code>setNom</code> et <code>jouer</code> : un objet <code>Guitare</code> est aussi un <code>Instrument</code>.</p>`
          },
          {
            q: H`<p>Ajoute dans <code>Guitare</code> un attribut <code>private int nbCordes = 6;</code> et une méthode <code>vibrato()</code> qui affiche <code>Folk : vibrato !</code>. Puis, dans <code>main</code>, essaie <code>Instrument i = new Instrument(); i.vibrato();</code>. <strong>Constate</strong> et conclus.</p>`,
            sol: H`<p>Erreur : <i>cannot find symbol … vibrato()</i>. Une méthode ajoutée par la fille n'existe <b>pas</b> dans la mère. L'héritage va de la mère vers la fille, jamais l'inverse.</p>`
          },
          {
            q: H`<p>Dans <code>vibrato()</code>, tu as peut-être écrit <code>nom + " : vibrato !"</code>. Compile. <strong>Constate.</strong> Comment corriger sans changer <code>private</code> ?</p>`,
            sol: H`<p>Erreur : <i>nom has private access in Instrument</i>. L'attribut existe bien dans l'objet guitare, mais il est <code>private</code> : seule <code>Instrument</code> peut le nommer. On passe par la méthode héritée :</p>${J`
              public void vibrato() {
                  System.out.println(getNom() + " : vibrato !");
              }
            `}`
          },
          {
            q: H`<p>Crée une classe vide <code>Electrique</code>, puis écris <code>public class Guitare extends Instrument, Electrique</code>. Compile. <strong>Conclusion ?</strong> (Remets ensuite la version d'origine.)</p>`,
            sol: H`<p>Le compilateur refuse dès la virgule (<i>'{' expected</i>). Java n'autorise <b>qu'une seule</b> classe après <code>extends</code> : pas d'héritage multiple, contrairement à C++. Les interfaces (chapitre 5) répondront à ce besoin.</p>`
          }
        ]
      },
      {
        t: 'II. Redéfinir ou surcharger',
        etapes: [
          {
            q: H`<p>Dans <code>Guitare</code>, écris une méthode <code>jouer()</code> (même en-tête que dans la mère) qui affiche <code>Folk : gratte 6 cordes</code>. Appelle <code>jouer()</code> sur un <code>Instrument</code> puis sur une <code>Guitare</code>. <strong>Quelle version s'exécute à chaque fois ?</strong></p>`,
            sol: H`${J`
              @Override
              public void jouer() {                     // redéfinition
                  System.out.println(getNom() + " : gratte " + nbCordes + " cordes");
              }
            `}<p>L'instrument affiche <code>Tambour : un son</code>, la guitare <code>Folk : gratte 6 cordes</code>. Même nom, mêmes paramètres : c'est une <b>redéfinition</b>. Pour une guitare, la version de la mère est masquée.</p>`
          },
          {
            q: H`<p>Ajoute dans <code>Guitare</code> une méthode <code>jouer(int fois)</code> qui appelle <code>jouer()</code> <code>fois</code> fois. Les deux <code>jouer</code> existent-elles ensemble ? Mets ensuite <code>@Override</code> au-dessus de <code>jouer(int fois)</code>. <strong>Constate.</strong></p>`,
            sol: H`${J`
              public void jouer(int fois) {             // surcharge
                  for (int i = 0; i < fois; i++) {
                      jouer();
                  }
              }
            `}<p>Oui : paramètres différents, c'est une <b>surcharge</b>, une méthode en plus. Avec <code>@Override</code> : <i>jouer(int) in Guitare does not override or implement a method from a supertype</i>. L'annotation vérifie qu'on remplace bien une méthode de la mère : ici, ce n'est pas le cas.</p>`
          },
          {
            q: H`<p>Change le type de retour de <code>jouer()</code> dans <code>Guitare</code> : <code>public int jouer()</code> (avec <code>return 0;</code>). Compile. <strong>Conclusion</strong> sur le rôle du type de retour ?</p>`,
            sol: H`<p>Erreur : <i>jouer() in Guitare cannot override jouer() in Instrument</i> (type de retour incompatible). Même nom, mêmes paramètres : Java considère que tu redéfinis, donc le type de retour doit être le même. Le type de retour ne permet <b>jamais</b> de créer une méthode différente.</p>`
          }
        ]
      },
      {
        t: 'III. Réutiliser la mère avec super',
        etapes: [
          {
            q: H`<p>Ajoute dans <code>Instrument</code> un attribut <code>private boolean accorde</code>, un sélecteur <code>estAccorde()</code>, et <code>accorder()</code> qui met <code>accorde</code> à <code>true</code> et affiche <code>Folk est accordé</code>. Dans <code>Guitare</code>, redéfinis <code>accorder()</code> pour afficher seulement <code>On tourne les 6 mécaniques</code>. Appelle <code>g.accorder()</code> puis affiche <code>g.estAccorde()</code>. <strong>Constate.</strong></p>`,
            sol: H`<p>Affiche <code>false</code> ! La version de la guitare remplace celle de l'instrument : le code qui met <code>accorde</code> à <code>true</code> ne s'exécute plus. Et la guitare ne peut pas écrire <code>accorde = true</code> elle-même : l'attribut est <code>private</code>.</p>`
          },
          {
            q: H`<p>Corrige avec <code>super</code>, sans recopier le code de la mère.</p>`,
            sol: H`${J`
              @Override
              public void accorder() {
                  System.out.println("On tourne les " + nbCordes + " mécaniques");
                  super.accorder();                     // la version d'Instrument
              }
            `}<p>Maintenant <code>estAccorde()</code> renvoie <code>true</code>. <code>super.accorder()</code> exécute la version de la mère, sur le <b>même objet</b>.</p>`
          },
          {
            q: H`<p>Remplace <code>super.accorder();</code> par <code>accorder();</code>. Compile et exécute. <strong>Que se passe-t-il, et pourquoi ?</strong></p>`,
            sol: H`<p>Ça compile, mais l'exécution s'arrête sur <code>StackOverflowError</code>. Sans <code>super</code>, <code>accorder()</code> veut dire <code>this.accorder()</code> : la méthode s'appelle elle-même sans fin, et la pile d'appels déborde.</p>`
          },
          {
            q: H`<p>Crée <code>GuitareElectrique extends Guitare</code> avec une méthode <code>brancher()</code>. Sur un objet <code>GuitareElectrique</code>, appelle <code>brancher()</code>, <code>jouer()</code> et <code>accorder()</code>. Pour chaque appel, dans quelle classe est écrit le code exécuté ?</p>`,
            sol: H`${J`
              public class GuitareElectrique extends Guitare {
                  public void brancher() {
                      System.out.println(getNom() + " branchée sur l'ampli");
                  }
              }
            `}<p><code>brancher()</code> : <code>GuitareElectrique</code>. <code>jouer()</code> : <code>Guitare</code> (la première trouvée en remontant). <code>accorder()</code> : <code>Guitare</code>, qui appelle ensuite celle d'<code>Instrument</code> avec <code>super</code>.</p>`
          }
        ]
      }
    ],
    resultat: H`${J`
      public class TestMusique {
          public static void main(String[] args) {
              Instrument i = new Instrument();
              i.setNom("Tambour");
              i.jouer();

              Guitare g = new Guitare();
              g.setNom("Folk");
              g.jouer();
              g.jouer(2);
              g.vibrato();
              g.accorder();
              System.out.println("Accordée ? " + g.estAccorde());

              GuitareElectrique ge = new GuitareElectrique();
              ge.setNom("Strat");
              ge.brancher();
              ge.jouer();
              ge.accorder();
          }
      }
    `}${O`
      Tambour : un son
      Folk : gratte 6 cordes
      Folk : gratte 6 cordes
      Folk : gratte 6 cordes
      Folk : vibrato !
      On tourne les 6 mécaniques
      Folk est accordé
      Accordée ? true
      Strat branchée sur l'ampli
      Strat : gratte 6 cordes
      On tourne les 6 mécaniques
      Strat est accordé
    `}`,
    retenir: [
      'La fille reçoit les méthodes de la mère ; la mère ne voit jamais les ajouts de la fille.',
      'Mêmes paramètres = redéfinition (<code>@Override</code>) ; paramètres différents = surcharge.',
      '<code>super.methode()</code> réutilise la version de la mère ; sans <code>super</code>, on rappelle sa propre version.'
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    id: 'ecole',
    niveau: 2,
    titre: 'Une école : constructeurs en chaîne, toString, protected, final',
    sujet: 'Trois niveaux : Personne → Etudiant → Doctorant. Tu observes l\'ordre des constructeurs, la disparition du constructeur par défaut, un numéro automatique, puis ce que protected et final ouvrent ou ferment.',
    duree: '50 min',
    notions: ['ch04-04', 'ch04-07', 'ch04-08', 'ch04-09', 'ch04-10', 'ch04-11'],
    fichiers: ['Personne.java', 'Etudiant.java', 'Doctorant.java', 'TestEcole.java'],
    demarche: [
      { t: 'La chaîne des classes', h: H`${D`
          Personne        nom, numero (automatique)
             ▲
          Etudiant        + filiere
             ▲
          Doctorant       + sujet (de thèse)
        `}<p>Un doctorant est un étudiant, qui est une personne. Chaque niveau n'ajoute <b>que</b> ce qui lui est propre.</p>` },
      { t: 'Chaque constructeur s\'occupe de son niveau', h: H`<p>Le constructeur d'<code>Etudiant</code> ne touche pas au nom lui-même : il le <b>transmet</b> à <code>Personne</code> avec <code>super(nom)</code>, puis il range la filière. Même idée pour <code>Doctorant</code>.</p>` },
      { t: 'Prédire avant d\'exécuter', h: H`<p>Pour l'ordre des affichages, dessine la pile : <code>new Doctorant</code> → appelle <code>Etudiant</code> → appelle <code>Personne</code>. Qui termine en premier ? Relis la trace A → B → C de <a href="#ch04-07">4.7</a>.</p>` },
      { t: 'toString à chaque niveau', h: H`<p>Chaque <code>toString()</code> commence par <code>super.toString()</code> et ajoute son morceau : comme des poupées russes.</p>` }
    ],
    rappel: [
      ['Que fait <code>this(...)</code> dans un constructeur ?', 'Il appelle un <b>autre constructeur de la même classe</b>, en première instruction.'],
      ['Comment numéroter automatiquement les objets ?', 'Un compteur <code>static</code>, augmenté dans le constructeur.'],
      ['Que fait <code>super.methode()</code> ?', 'Il exécute la version de la <b>classe mère</b> sur le même objet.']
    ],
    parties: [
      {
        t: 'I. L\'ordre des constructeurs',
        etapes: [
          {
            q: H`<p>Écris les trois classes. Chaque constructeur affiche le nom de sa classe : <code>Personne(String nom)</code>, <code>Etudiant(String nom, String filiere)</code>, <code>Doctorant(String nom, String filiere, String sujet)</code>. Avant d'exécuter <code>new Doctorant("Sara", "IL", "robots")</code>, <strong>écris l'affichage prévu</strong>. Puis vérifie.</p>`,
            sol: H`${J`
              public class Personne {
                  protected String nom;
                  public Personne(String nom) {
                      this.nom = nom;
                      System.out.println("Personne");
                  }
              }

              public class Etudiant extends Personne {
                  private String filiere;
                  public Etudiant(String nom, String filiere) {
                      super(nom);
                      this.filiere = filiere;
                      System.out.println("Etudiant");
                  }
              }

              public class Doctorant extends Etudiant {
                  private String sujet;
                  public Doctorant(String nom, String filiere, String sujet) {
                      super(nom, filiere);
                      this.sujet = sujet;
                      System.out.println("Doctorant");
                  }
              }
            `}${O`
              Personne
              Etudiant
              Doctorant
            `}<p>La mère se construit toujours <b>avant</b> la fille. Un seul objet est créé, complété niveau par niveau.</p>`
          },
          {
            q: H`<p>Mets en commentaire <code>super(nom);</code> dans <code>Etudiant</code>. Compile. <strong>Lis le message</strong> et explique-le.</p>`,
            sol: H`<p>Erreur : <i>constructor Personne in class Personne cannot be applied to given types</i>. Sans <code>super(...)</code> écrit, Java insère <code>super();</code>. Mais <code>Personne</code> a un constructeur écrit, donc <b>plus de constructeur par défaut</b> <code>Personne()</code>. Remets <code>super(nom);</code>.</p>`
          },
          {
            q: H`<p>Dans <code>Doctorant</code>, déplace <code>super(nom, filiere);</code> <b>à la fin</b> du constructeur. Compile et exécute. Puis remplace l'affichage par <code>System.out.println("Doctorant " + this);</code> (toujours avant <code>super</code>). <strong>Constate les deux cas.</strong></p>`,
            indice: H`<p>Tu as Java 27 : relis l'encadré « Avec Java 25 et plus » de <a href="#ch04-07">4.7</a>.</p>`,
            sol: H`<p>1<sup>er</sup> cas : avec Java 25 et plus, ça compile ! L'affichage devient <code>Doctorant</code>, <code>Personne</code>, <code>Etudiant</code> : la fille a parlé avant que sa mère soit construite. 2<sup>e</sup> cas : erreur <i>reference to this may only appear after an explicit constructor invocation</i> : avant <code>super(...)</code>, l'objet n'est pas prêt, on n'a pas le droit de l'utiliser. <b>Conclusion</b> : <code>super(...)</code> en première instruction est la règle la plus sûre, et c'est celle à appliquer à l'examen. Remets <code>super</code> en premier.</p>`
          }
        ]
      },
      {
        t: 'II. Numéro automatique et toString()',
        etapes: [
          {
            q: H`<p>Ajoute dans <code>Personne</code> un numéro donné automatiquement (1, 2, 3…) et <b>impossible à modifier</b> ensuite, avec un sélecteur <code>getNumero()</code>. Crée un doctorant, un étudiant et une personne : quels numéros reçoivent-ils ?</p>`,
            indice: H`<p>Un compteur <code>static</code> partagé, et un attribut <code>final</code> rempli une seule fois dans le constructeur.</p>`,
            sol: H`${J`
              private static int nbPersonnes = 0;
              private final int numero;

              public Personne(String nom) {
                  nbPersonnes++;
                  numero = nbPersonnes;
                  this.nom = nom;
                  System.out.println("Personne");
              }
              public int getNumero() { return numero; }
            `}<p>1, 2, 3 dans l'ordre de création, quelle que soit la classe : chaque <code>new</code>, même d'une fille, passe par le constructeur de <code>Personne</code>.</p>`
          },
          {
            q: H`<p>Affiche un objet avec <code>System.out.println(p)</code>. Que vois-tu ? Redéfinis <code>toString()</code> à chaque niveau pour obtenir <code>n°1 Sara (IL) - thèse : robots</code>, <b>sans recopier</b> le code de la mère.</p>`,
            sol: H`${J`
              // Personne
              @Override
              public String toString() { return "n°" + numero + " " + nom; }

              // Etudiant
              @Override
              public String toString() { return super.toString() + " (" + filiere + ")"; }

              // Doctorant
              @Override
              public String toString() { return super.toString() + " - thèse : " + sujet; }
            `}<p>Avant : <code>Doctorant@…</code> (version de <code>Object</code>). Après : chaque niveau ajoute son morceau à celui de sa mère.</p>`
          },
          {
            q: H`<p>Supprime le <code>toString()</code> de <code>Doctorant</code> et réaffiche le doctorant. <strong>Quelle version est utilisée ?</strong></p>`,
            sol: H`<p>Celle d'<code>Etudiant</code> : <code>n°1 Sara (IL)</code>. Java remonte la chaîne depuis la classe de l'objet et prend la première version trouvée. Remets la méthode.</p>`
          }
        ]
      },
      {
        t: 'III. protected et final',
        etapes: [
          {
            q: H`<p>Ajoute dans <code>Etudiant</code> une méthode <code>changerNom(String n)</code> qui fait <code>nom = n;</code>. Compile avec <code>nom</code> en <code>private</code>, puis en <code>protected</code>. Enfin, dans <code>TestEcole</code> (même dossier), essaie <code>e.nom = "pirate";</code>. <strong>Constate.</strong></p>`,
            sol: H`<p><code>private</code> : erreur <i>nom has private access in Personne</i>, même pour la fille. <code>protected</code> : la fille peut l'écrire. Mais <code>TestEcole</code> aussi ! Toutes les classes sont dans le même dossier, donc le même <b>paquet</b>, et <code>protected</code> ouvre aussi au paquet. Voir <a href="#ch04-10">4.10</a>.</p>`
          },
          {
            q: H`<p>Rends <code>getNumero()</code> <code>final</code> dans <code>Personne</code>, puis essaie de la redéfinir dans <code>Doctorant</code>. Ensuite, rends la classe <code>Doctorant</code> <code>final</code> et essaie d'écrire <code>class PostDoc extends Doctorant</code>. <strong>Lis les deux messages.</strong> Peut-on encore faire <code>new Doctorant(...)</code> ?</p>`,
            sol: H`<p>1. <i>getNumero() in Doctorant cannot override getNumero() in Personne</i> (méthode finale). 2. <i>cannot inherit from final Doctorant</i>. Et oui, <code>new Doctorant(...)</code> marche toujours : <code>final</code> interdit d'<b>hériter</b>, pas de créer des objets. Ici, <code>final</code> garantit qu'aucune sous-classe ne peut tricher sur le numéro.</p>`
          }
        ]
      }
    ],
    resultat: H`${J`
      public class TestEcole {
          public static void main(String[] args) {
              Doctorant d = new Doctorant("Sara", "IL", "robots");
              System.out.println("---");
              Etudiant e = new Etudiant("Omar", "SMI");
              Personne p = new Personne("Nadia");
              System.out.println("---");
              System.out.println(d);
              System.out.println(e);
              System.out.println(p);
              e.changerNom("Omar B.");
              System.out.println(e);
          }
      }
    `}${O`
      Personne
      Etudiant
      Doctorant
      ---
      Personne
      Etudiant
      Personne
      ---
      n°1 Sara (IL) - thèse : robots
      n°2 Omar (SMI)
      n°3 Nadia
      n°2 Omar B. (SMI)
    `}`,
    retenir: [
      '<code>new</code> d\'une fille exécute les constructeurs de haut en bas : la mère d\'abord.',
      'Un constructeur écrit fait disparaître le constructeur par défaut : la fille doit appeler <code>super(...)</code> avec les bons arguments.',
      '<code>protected</code> ouvre aux filles <b>et</b> au même paquet ; <code>final</code> ferme la redéfinition ou l\'héritage.'
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    id: 'colis',
    niveau: 3,
    titre: 'Problème de synthèse : une tournée de livraison',
    sujet: 'Un vrai problème comme en TP ou en examen : un texte, sans diagramme. Une classe de base, trois sortes de colis qui calculent leur tarif différemment, et une tournée qui fait le total.',
    duree: '1 h 30',
    notions: ['ch04-01', 'ch04-03', 'ch04-05', 'ch04-06', 'ch04-07', 'ch04-09', 'ch04-11'],
    fichiers: ['Colis.java', 'ColisExpress.java', 'ColisFragile.java', 'ColisInternational.java', 'Tournee.java', 'TestLivraison.java'],
    enonce: H`<p>Une petite société de livraison veut calculer le prix de ses colis.</p>
      <p>Chaque colis a un <b>numéro</b> (1, 2, 3… donné automatiquement à la création et qui ne peut plus changer), une <b>ville de destination</b> et un <b>poids</b> en kg. Le tarif normal d'un colis est <b>5 DH + 2 DH par kg</b>.</p>
      <p>Il existe trois sortes particulières de colis :</p>
      <ul>
        <li>un colis <b>express</b> a un <b>délai</b> en heures (48 h si on ne le précise pas). Il coûte le tarif normal <b>+ 20 DH</b> si le délai est de 24 h ou moins, sinon <b>+ 10 DH</b> ;</li>
        <li>un colis <b>fragile</b> a une <b>valeur déclarée</b>. Il coûte le tarif normal <b>+ 2 %</b> de cette valeur (assurance) ;</li>
        <li>un colis <b>international</b> a un <b>pays</b>. Il coûte <b>deux fois</b> le tarif normal <b>+ 15 DH</b> de douane.</li>
      </ul>
      <p>Les colis express et fragiles ont deux constructeurs : un avec seulement la destination et le poids, et un avec en plus l'information propre à leur sorte. Pour un colis fragile créé avec le premier, on donne la valeur plus tard.</p>
      <p>Un <b>livreur</b> fait une <b>tournée</b> d'au plus <b>20 colis</b>. On veut afficher chaque colis avec son tarif, puis le <b>total</b> de la tournée.</p>
      <p>Chaque classe doit avoir une méthode <code>toString()</code>.</p>`,
    demarche: [
      { t: 'Souligne les noms : qui devient une classe ?', h: H`<p>Colis, express, fragile, international, tournée, livreur, numéro, ville, poids, délai, valeur, pays.</p><p>Une seule valeur (texte, nombre) → <b>attribut</b>. Un « sorte de colis » → <b>classe fille</b> de <code>Colis</code>. La tournée regroupe des colis → une classe <code>Tournee</code>. Le livreur n'a qu'un nom : un attribut de la tournée.</p>` },
      { t: 'Cherche les « est un »', h: H`<p>« un colis express <b>est un</b> colis avec un délai » : héritage. « une tournée <b>a</b> des colis » : ce n'est pas un héritage (une tournée n'est pas un colis), c'est une association avec un tableau.</p>` },
      { t: 'Le diagramme complété', h: H`${D`
                         ┌───────────────────────────────┐
                         │ Colis                         │
                         │ - nbColis : int   (static)    │
                         │ - numero : int    (final)     │
                         │ - destination : String        │
                         │ # poids : double              │
                         │ + tarif() : double            │
                         └───────────────▲───────────────┘
                 ┌───────────────────────┼────────────────────────┐
        ┌────────┴────────┐   ┌──────────┴─────────┐   ┌──────────┴─────────┐
        │ ColisExpress    │   │ ColisFragile       │   │ ColisInternational │
        │ - delai : int   │   │ - valeur : double  │   │ - pays : String    │
        │ + tarif()       │   │ + setValeur(double)│   │ + tarif()          │
        └─────────────────┘   │ + tarif()          │   └────────────────────┘
                              └────────────────────┘
        Tournee  - livreur : String   - colis : Colis[20]   - nb : int
                 + ajouter(Colis) : boolean   + total() : double   + afficher()
        `}` },
      { t: 'Une seule méthode tarif(), plusieurs versions', h: H`<p>Toutes les sortes répondent au même message <code>tarif()</code>, avec la même signature : chaque fille la <b>redéfinit</b>. Chaque formule commence par « le tarif normal » : c'est <code>super.tarif()</code>, pas une copie de la formule.</p>` },
      { t: 'Les constructeurs', h: H`<p>Chaque constructeur de fille commence par <code>super(destination, poids)</code>. Pour l'express, le constructeur court peut appeler le long avec <code>this(destination, poids, 48)</code> : la valeur par défaut est écrite une seule fois.</p>` },
      { t: 'Ordre de codage et test', h: H`<p><code>Colis</code> d'abord (teste-le seul), puis une fille à la fois, puis <code>Tournee</code>. Calcule à la main le tarif de chaque colis de ton test avant d'exécuter.</p>` },
      { t: 'Le tableau de la tournée', h: H`<p>Un tableau de type <code>Colis[]</code> peut recevoir un colis express, fragile ou international, puisque chacun <b>est un</b> colis. Dans la boucle du total, <code>colis[i].tarif()</code> exécute la bonne version : tu en verras le mécanisme (liaison dynamique) au chapitre 5.</p>` }
    ],
    rappel: [
      ['Où doit être <code>super(...)</code> dans un constructeur ?', 'En <b>première instruction</b>.'],
      ['Comment réutiliser le calcul de la mère dans une redéfinition ?', 'Avec <code>super.methode()</code>.'],
      ['« Au plus 20 » sans les collections : quelle structure ?', 'Un tableau de taille 20 + un compteur des cases utilisées.']
    ],
    parties: [
      {
        t: 'I. Conception',
        etapes: [
          {
            q: H`<p>Dessine le <b>diagramme de classes</b> complet : classes, attributs (types, visibilité, <code>static</code>, <code>final</code>), héritages, l'association avec la tournée. Fais-le sur papier avant le code.</p>`,
            sol: H`<p>Le diagramme de l'indice 3 est la réponse attendue. À vérifier : 3 filles de <code>Colis</code> (triangle vers la mère), <code>tarif()</code> présente dans les 4 classes (redéfinitions), compteur <code>static</code> + numéro <code>final</code> dans la mère, et <code>Tournee</code> reliée à <code>Colis</code> par une association <code>0..20</code> (pas un héritage).</p>`
          }
        ]
      },
      {
        t: 'II. La classe Colis',
        etapes: [
          {
            q: H`<p>Écris <code>Colis</code> : numéro automatique non modifiable, constructeur <code>(destination, poids)</code>, <code>tarif()</code>, <code>getNumero()</code> (que personne ne doit pouvoir redéfinir), et <code>toString()</code> : <code>Colis n°1 pour Agadir (2.0 kg)</code>.</p>`,
            sol: H`${J`
              public class Colis {
                  private static int nbColis = 0;
                  private final int numero;
                  private String destination;
                  protected double poids;            // en kg

                  public Colis(String destination, double poids) {
                      nbColis++;
                      numero = nbColis;
                      this.destination = destination;
                      this.poids = poids;
                  }

                  public final int getNumero() { return numero; }

                  public double tarif() {            // tarif normal
                      return 5 + 2 * poids;
                  }

                  @Override
                  public String toString() {
                      return "Colis n°" + numero + " pour " + destination + " (" + poids + " kg)";
                  }
              }
            `}`
          }
        ]
      },
      {
        t: 'III. Les trois sortes de colis',
        etapes: [
          {
            q: H`<p>Écris <code>ColisExpress</code> avec ses deux constructeurs (le court donne 48 h) et sa version de <code>tarif()</code>. Son <code>toString()</code> ajoute <code> express 12 h</code>.</p>`,
            sol: H`${J`
              public class ColisExpress extends Colis {
                  private int delai;                 // en heures

                  public ColisExpress(String destination, double poids) {
                      this(destination, poids, 48);
                  }

                  public ColisExpress(String destination, double poids, int delai) {
                      super(destination, poids);
                      this.delai = delai;
                  }

                  @Override
                  public double tarif() {
                      if (delai <= 24) {
                          return super.tarif() + 20;
                      }
                      return super.tarif() + 10;
                  }

                  @Override
                  public String toString() {
                      return super.toString() + " express " + delai + " h";
                  }
              }
            `}<p>Le constructeur court n'appelle pas <code>super</code> lui-même : il passe par <code>this(...)</code>, et c'est le constructeur long qui appelle <code>super(...)</code>.</p>`
          },
          {
            q: H`<p>Écris <code>ColisFragile</code> (deux constructeurs + <code>setValeur</code>) et <code>ColisInternational</code> (un constructeur avec le pays).</p>`,
            sol: H`${J`
              public class ColisFragile extends Colis {
                  private double valeur;             // valeur déclarée, en DH

                  public ColisFragile(String destination, double poids) {
                      super(destination, poids);
                  }

                  public ColisFragile(String destination, double poids, double valeur) {
                      super(destination, poids);
                      this.valeur = valeur;
                  }

                  public void setValeur(double valeur) { this.valeur = valeur; }

                  @Override
                  public double tarif() {
                      return super.tarif() + valeur * 0.02;     // assurance 2 %
                  }

                  @Override
                  public String toString() {
                      return super.toString() + " fragile, valeur " + valeur + " DH";
                  }
              }

              public class ColisInternational extends Colis {
                  private String pays;

                  public ColisInternational(String destination, double poids, String pays) {
                      super(destination, poids);
                      this.pays = pays;
                  }

                  @Override
                  public double tarif() {
                      return 2 * super.tarif() + 15;           // double tarif + douane
                  }

                  @Override
                  public String toString() {
                      return super.toString() + " vers " + pays;
                  }
              }
            `}`
          },
          {
            q: H`<p>Dans <code>ColisInternational</code>, essaie d'écrire une méthode <code>public int getNumero()</code>. <strong>Constate.</strong> Puis, dans <code>tarif()</code>, remplace <code>super.tarif()</code> par <code>tarif()</code> : que se passe-t-il à l'exécution ?</p>`,
            sol: H`<p>1. Refusé : <code>getNumero()</code> est <code>final</code> dans <code>Colis</code>, aucune fille ne peut la redéfinir. 2. <code>StackOverflowError</code> : <code>tarif()</code> s'appelle elle-même sans fin. Il faut <code>super.tarif()</code>.</p>`
          }
        ]
      },
      {
        t: 'IV. La tournée',
        etapes: [
          {
            q: H`<p>Écris <code>Tournee</code> : un livreur, un tableau de 20 colis, <code>ajouter(Colis c)</code> (renvoie <code>false</code> si c'est plein), <code>total()</code>, et <code>afficher()</code> qui liste chaque colis avec son tarif puis le total.</p>`,
            sol: H`${J`
              public class Tournee {
                  private String livreur;
                  private Colis[] colis = new Colis[20];
                  private int nb = 0;

                  public Tournee(String livreur) {
                      this.livreur = livreur;
                  }

                  public boolean ajouter(Colis c) {
                      if (nb == colis.length) {
                          return false;
                      }
                      colis[nb] = c;
                      nb++;
                      return true;
                  }

                  public double total() {
                      double t = 0;
                      for (int i = 0; i < nb; i++) {
                          t = t + colis[i].tarif();
                      }
                      return t;
                  }

                  public void afficher() {
                      System.out.println("Tournée de " + livreur + " : " + nb + " colis");
                      for (int i = 0; i < nb; i++) {
                          System.out.println("  " + colis[i] + " -> " + colis[i].tarif() + " DH");
                      }
                      System.out.println("Total : " + total() + " DH");
                  }
              }
            `}<p>La boucle ne sait pas quelle sorte de colis est dans chaque case, et pourtant le bon tarif est calculé : c'est la porte d'entrée du chapitre 5.</p>`
          },
          {
            q: H`<p>Écris <code>TestLivraison</code> avec au moins un colis de chaque sorte, dont un colis fragile créé avec le constructeur court puis <code>setValeur</code>. <strong>Calcule le total à la main</strong> avant d'exécuter.</p>`,
            sol: H`<p>Voir le programme complet et sa sortie dans « Résultat » ci-dessous. Exemple de calcul : colis international de 5 kg = 2 × (5 + 2 × 5) + 15 = 45 DH.</p>`
          }
        ]
      }
    ],
    resultat: H`${J`
      public class TestLivraison {
          public static void main(String[] args) {
              Tournee t = new Tournee("Yassine");

              t.ajouter(new Colis("Agadir", 2));
              t.ajouter(new ColisExpress("Tiznit", 1, 12));
              t.ajouter(new ColisExpress("Taroudant", 3));

              ColisFragile vase = new ColisFragile("Agadir", 4);
              vase.setValeur(500);               // infos du tarif données après
              t.ajouter(vase);

              t.ajouter(new ColisFragile("Inezgane", 1, 1000));
              t.ajouter(new ColisInternational("Paris", 5, "France"));

              t.afficher();
          }
      }
    `}${O`
      Tournée de Yassine : 6 colis
        Colis n°1 pour Agadir (2.0 kg) -> 9.0 DH
        Colis n°2 pour Tiznit (1.0 kg) express 12 h -> 27.0 DH
        Colis n°3 pour Taroudant (3.0 kg) express 48 h -> 21.0 DH
        Colis n°4 pour Agadir (4.0 kg) fragile, valeur 500.0 DH -> 23.0 DH
        Colis n°5 pour Inezgane (1.0 kg) fragile, valeur 1000.0 DH -> 27.0 DH
        Colis n°6 pour Paris (5.0 kg) vers France -> 45.0 DH
      Total : 152.0 DH
    `}`,
    retenir: [
      'Ce qui est commun va dans la mère ; chaque fille n\'écrit que ce qui change.',
      'Une redéfinition qui « ajoute » au calcul de la mère commence par <code>super.methode()</code>.',
      'Un tableau du type de la mère peut contenir des objets de toutes ses filles.'
    ]
  }
]);
