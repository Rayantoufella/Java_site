/* ==========================================================================
   Chapitre 05 — Ateliers type TP
   Énoncé complet → indices progressifs → résultat. Difficulté croissante.
   Sujets nouveaux (Instrument, Document, Boisson, Appareil, Playlist, Media)
   + énoncés web cités (Univ. Lorraine, Univ. Paris 13).
   Jamais Employe / Vehicule / Camion / Autocar / Motorisation / Decapotable /
   Carburant / Parc (TP3, TP4). Toutes les solutions compilées avec javac 27.
   ========================================================================== */
JR.registerAtelier('ch05', [

  /* ------------------------------------------------------------------ 1 */
  {
    id: 'orchestre',
    niveau: 1,
    titre: 'Un orchestre polymorphe',
    sujet: 'Des instruments qui jouent chacun à leur façon, rangés dans un seul tableau. Tu prédis les sorties, puis tu vérifies.',
    duree: '35 min',
    notions: ['ch05-01', 'ch05-02', 'ch05-03', 'ch05-04', 'ch05-05'],
    fichiers: ['Instrument.java', 'Guitare.java', 'Piano.java', 'Tambour.java', 'Orchestre.java'],
    demarche: [
      { t: 'Commence par la mère', h: H`<p><code>Instrument</code> contient ce qui est commun : un nom, et deux méthodes. <code>presenter()</code> appelle <code>jouer()</code> : c'est là que la liaison dynamique va agir.</p>` },
      { t: 'Prédire une sortie : la méthode à suivre', h: H`<p>Pour chaque case du tableau : quelle est la <b>classe réelle</b> de l'objet ? Cette classe a-t-elle redéfini <code>jouer()</code> ? Si non, on remonte à la mère.</p>` },
      { t: 'Une erreur de compilation ?', h: H`<p>Demande-toi quel est le <b>type de la variable</b> de la boucle. Le compilateur ne connaît que les méthodes de ce type.</p>` },
      { t: 'Retrouver la guitare', h: H`<p>Deux étapes : tester le type réel (<code>instanceof</code>), puis convertir (cast) dans une nouvelle variable.</p>` }
    ],
    rappel: [
      ['Qui choisit la méthode exécutée : le compilateur ou la JVM ?', 'La <b>JVM</b>, à l\'exécution, d\'après l\'objet réel.'],
      ['Que vérifie le compilateur ?', 'Que la méthode existe dans le <b>type de la variable</b>.']
    ],
    parties: [
      {
        t: 'I. Les classes',
        etapes: [
          { q: H`<p>Écris <code>Instrument</code> : un attribut <code>protected String nom</code>, un constructeur, <code>jouer()</code> qui affiche <code>&lt;nom&gt; fait un son</code>, et <code>presenter()</code> qui affiche <code>Je suis &lt;nom&gt; : </code> (sans retour à la ligne) puis appelle <code>jouer()</code>.</p>`,
            sol: H`${J`
              public class Instrument {
                  protected String nom;
                  public Instrument(String nom) { this.nom = nom; }
                  public void jouer() { System.out.println(nom + " fait un son"); }
                  public void presenter() {
                      System.out.print("Je suis " + nom + " : ");
                      jouer();                                  // liaison dynamique
                  }
              }
            `}` },
          { q: H`<p>Écris trois filles : <code>Guitare</code> (nom « la guitare », <code>jouer()</code> affiche <code>gratte gratte</code>, plus une méthode <code>accorder()</code>), <code>Piano</code> (« le piano », <code>plink plonk</code>) et <code>Tambour</code> (« le tambour », qui ne redéfinit rien).</p>`,
            sol: H`${J`
              public class Guitare extends Instrument {
                  public Guitare() { super("la guitare"); }
                  @Override
                  public void jouer() { System.out.println("gratte gratte"); }
                  public void accorder() { System.out.println("guitare accordée"); }
              }

              public class Piano extends Instrument {
                  public Piano() { super("le piano"); }
                  @Override
                  public void jouer() { System.out.println("plink plonk"); }
              }

              public class Tambour extends Instrument {
                  public Tambour() { super("le tambour"); }
              }
            `}` }
        ]
      },
      {
        t: 'II. Prédire, puis vérifier',
        etapes: [
          { q: H`<p>Dans <code>Orchestre.main</code> : <code>Instrument[] orchestre = { new Guitare(), new Piano(), new Tambour() };</code> puis une boucle qui appelle <code>presenter()</code> sur chaque case. <b>Écris la sortie sur papier avant d'exécuter.</b></p>`,
            sol: H`${O`
              Je suis la guitare : gratte gratte
              Je suis le piano : plink plonk
              Je suis le tambour : le tambour fait un son
            `}<p><code>presenter()</code> est écrite dans <code>Instrument</code>, mais son <code>jouer()</code> est choisi selon l'objet réel. Le tambour n'a pas redéfini <code>jouer()</code> : version de la mère.</p>` },
          { q: H`<p>Dans la boucle, ajoute <code>i.accorder();</code>. Compile. Que se passe-t-il, et <strong>pourquoi</strong>, alors que la première case est bien une guitare ?</p>`,
            sol: H`<p>Erreur <i>cannot find symbol</i> : la variable <code>i</code> est de type <code>Instrument</code>, qui n'a pas <code>accorder()</code>. Le compilateur raisonne sur le type de la variable, pas sur le contenu.</p>` },
          { q: H`<p>Remplace cette ligne pour accorder <b>seulement</b> la guitare.</p>`,
            sol: H`${J`
              if (i instanceof Guitare) {
                  Guitare g = (Guitare) i;     // downcasting sûr
                  g.accorder();
              }
            `}` },
          { q: H`<p>Ajoute un <code>Violon</code> (« le violon », <code>iiiiii</code>) dans le tableau. Quelles autres lignes as-tu dû modifier ?</p>`,
            sol: H`<p>Aucune : seulement la nouvelle classe et l'ajout dans le tableau. La boucle marche telle quelle. C'est l'intérêt du polymorphisme.</p>` },
          { q: H`<p>Dans <code>Piano</code>, renomme <code>jouer</code> en <code>Jouer</code> (majuscule). Compile avec puis sans <code>@Override</code>. Que constates-tu ?</p>`,
            sol: H`<p>Avec <code>@Override</code> : erreur, <i>method does not override or implement a method from a supertype</i>. Sans : ça compile, mais le piano affiche <code>le piano fait un son</code>. <code>@Override</code> transforme un bug silencieux en erreur de compilation.</p>` }
        ]
      }
    ],
    resultat: H`${J`
      public class Orchestre {
          public static void main(String[] args) {
              Instrument[] orchestre = { new Guitare(), new Piano(), new Tambour(), new Violon() };
              for (Instrument i : orchestre) {
                  i.presenter();
                  if (i instanceof Guitare) {
                      Guitare g = (Guitare) i;
                      g.accorder();
                  }
              }
          }
      }
    `}${O`
      Je suis la guitare : gratte gratte
      guitare accordée
      Je suis le piano : plink plonk
      Je suis le tambour : le tambour fait un son
      Je suis le violon : iiiiii
    `}`,
    retenir: [
      'Compilation : le type de la variable. Exécution : la classe de l\'objet.',
      'Une méthode de la mère qui appelle <code>jouer()</code> exécute la version de la fille.',
      '<code>@Override</code> protège des fautes de frappe.'
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    id: 'documents',
    niveau: 1,
    titre: 'Des documents : instanceof, cast et equals',
    sujet: 'Une étagère mélange des livres et des magazines. Tu comptes, tu convertis, et tu écris un equals correct.',
    duree: '35 min',
    notions: ['ch05-05', 'ch05-06', 'ch05-02'],
    fichiers: ['Document.java', 'Livre.java', 'Magazine.java', 'TestDocuments.java'],
    demarche: [
      { t: 'La hiérarchie', h: H`${D`
          Document (titre)
             ▲            ▲
          Livre        Magazine
          (auteur)     (numero)
        `}` },
      { t: 'Compter une sorte d\'objets', h: H`<p>Une boucle sur le tableau, un compteur, et un test sur le <b>type réel</b> de chaque case. Que vaut ce test sur une case <code>null</code> ?</p>` },
      { t: 'La recette d\'equals', h: H`<p>Paramètre <code>Object</code> ; test <code>instanceof</code> entre parenthèses ; cast ; comparaison des attributs (<code>equals</code> pour les <code>String</code>).</p>` }
    ],
    rappel: [
      ['<code>null instanceof Livre</code> vaut…', '<code>false</code>.'],
      ['Que compare <code>==</code> entre deux objets ?', 'Les références.']
    ],
    parties: [
      {
        t: 'I. Classes et étagère',
        etapes: [
          { q: H`<p>Écris <code>Document</code> (attribut <code>protected String titre</code>, <code>toString()</code>), <code>Livre</code> (+ <code>auteur</code>, <code>getAuteur()</code>) et <code>Magazine</code> (+ <code>numero</code>). Chaque classe a son <code>toString()</code> : <code>Livre « Le Petit Prince » de Saint-Exupéry</code>, <code>Magazine « Science &amp; Vie » n°1250</code>.</p>`,
            sol: H`${J`
              public class Document {
                  protected String titre;
                  public Document(String titre) { this.titre = titre; }
                  public String toString() { return "Document « " + titre + " »"; }
              }

              public class Livre extends Document {
                  private String auteur;
                  public Livre(String titre, String auteur) { super(titre); this.auteur = auteur; }
                  public String getAuteur() { return auteur; }
                  @Override
                  public String toString() { return "Livre « " + titre + " » de " + auteur; }
              }

              public class Magazine extends Document {
                  private int numero;
                  public Magazine(String titre, int numero) { super(titre); this.numero = numero; }
                  @Override
                  public String toString() { return "Magazine « " + titre + " » n°" + numero; }
              }
            `}` },
          { q: H`<p>Crée une étagère <code>Document[]</code> de 4 cases : deux livres, un magazine, et une case <code>null</code>. Affiche chaque case. Que s'affiche-t-il pour la case vide ?</p>`,
            sol: H`<p><code>println(null)</code> affiche <code>null</code>, sans erreur : <code>println</code> teste lui-même le <code>null</code>. Mais <code>d.toString()</code> sur cette case planterait.</p>` },
          { q: H`<p>Écris <code>static int compterLivres(Document[] t)</code>. Faut-il un test spécial pour la case <code>null</code> ?</p>`,
            sol: H`${J`
              static int compterLivres(Document[] t) {
                  int n = 0;
                  for (Document d : t) if (d instanceof Livre) n++;
                  return n;
              }
            `}<p>Pas de test en plus : <code>null instanceof Livre</code> vaut <code>false</code>.</p>` },
          { q: H`<p>Affiche l'auteur du livre rangé dans la case 2 (déclarée <code>Document</code>). Puis essaie <code>Livre x = (Livre) etagere[1];</code> (le magazine). Que se passe-t-il ?</p>`,
            sol: H`<p><code>((Livre) etagere[2]).getAuteur()</code> affiche <code>Coelho</code>. Le second cast compile, mais lance <code>ClassCastException: class Magazine cannot be cast to class Livre</code>.</p>` }
        ]
      },
      {
        t: 'II. Égalité',
        etapes: [
          { q: H`<p>Ajoute à <code>Livre</code> un <code>equals</code> correct : même titre et même auteur. Teste <code>a == b</code>, <code>a.equals(b)</code> avec deux livres identiques, dont un déclaré <code>Object</code>, puis <code>a.equals(unMagazine)</code>.</p>`,
            sol: H`${J`
              @Override
              public boolean equals(Object o) {
                  if (!(o instanceof Livre)) return false;
                  Livre l = (Livre) o;
                  return titre.equals(l.titre) && auteur.equals(l.auteur);
              }
            `}<p>Résultats : <code>false</code> (deux objets), <code>true</code> (même contenu), <code>false</code> (un magazine n'est pas un livre, sans exception grâce au test).</p>` },
          { q: H`<p>Change le paramètre en <code>Livre l</code> (en gardant le corps adapté) et enlève <code>@Override</code>. Refais le test avec <code>Object b</code>. Explique le résultat.</p>`,
            sol: H`<p>On obtient <code>false</code> : <code>equals(Livre)</code> est une <b>surcharge</b>. Avec un argument de type <code>Object</code>, le compilateur choisit <code>equals(Object)</code>, celle d'<code>Object</code>, qui compare les références.</p>` }
        ]
      }
    ],
    resultat: H`${J`
      public class TestDocuments {
          static int compterLivres(Document[] t) {
              int n = 0;
              for (Document d : t) if (d instanceof Livre) n++;
              return n;
          }
          public static void main(String[] args) {
              Document[] etagere = { new Livre("Le Petit Prince", "Saint-Exupéry"), new Magazine("Science & Vie", 1250),
                                     new Livre("L'Alchimiste", "Coelho"), null };
              for (Document d : etagere) System.out.println(d);
              System.out.println("Livres : " + compterLivres(etagere));
              Livre a = new Livre("Le Petit Prince", "Saint-Exupéry");
              Object b = new Livre("Le Petit Prince", "Saint-Exupéry");
              System.out.println(a == b);
              System.out.println(a.equals(b));
              System.out.println(a.equals(etagere[1]));
              System.out.println(((Livre) etagere[2]).getAuteur());
              Livre x = (Livre) etagere[1];
          }
      }
    `}${O`
      Livre « Le Petit Prince » de Saint-Exupéry
      Magazine « Science & Vie » n°1250
      Livre « L'Alchimiste » de Coelho
      null
      Livres : 2
      false
      true
      false
      Coelho
      Exception in thread "main" java.lang.ClassCastException: class Magazine cannot be cast to class Livre
    `}`,
    retenir: [
      '<code>instanceof</code> avant chaque cast ; il gère aussi <code>null</code>.',
      '<code>equals(Object o)</code>, jamais <code>equals(MaClasse o)</code>.'
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    id: 'cafeteria',
    niveau: 2,
    titre: 'Une cafétéria : classe abstraite',
    sujet: 'Chaque boisson calcule son prix à sa façon. La classe mère ne sait pas comment : elle est abstraite. Une commande additionne des boissons de toutes sortes.',
    duree: '45 min',
    notions: ['ch05-07', 'ch05-03', 'ch05-04'],
    fichiers: ['Boisson.java', 'Cafe.java', 'Jus.java', 'The.java', 'Commande.java', 'Cafeteria.java'],
    enonce: H`<p>Une boisson a un nom et un volume (en cl). Son prix dépend de sa sorte : un café coûte 8 DH (9 DH avec sucre), un jus coûte 0,5 DH par cl, un thé à la menthe coûte 6 DH. Une commande contient au plus 10 boissons ; elle sait calculer son total et s'afficher.</p>`,
    demarche: [
      { t: 'Qu\'est-ce qui est commun, qu\'est-ce qui varie ?', h: H`<p>Commun à toutes : nom, volume, et la façon de s'afficher. Différent pour chacune : le <b>calcul du prix</b>. Ce qui varie et qu'on ne peut pas écrire dans la mère devient une méthode <code>abstract</code>.</p>` },
      { t: 'Le diagramme', h: H`${D`
          «abstract» Boisson
          - nom : String
          - volume : int
          + Boisson(nom, volume)
          + prix() : double   {abstract}
          + toString() : String
                ▲        ▲        ▲
              Cafe      Jus      The
            (sucre)   (fruit)
        `}` },
      { t: 'Une méthode complète peut appeler une méthode abstraite', h: H`<p><code>toString()</code> peut être écrite une fois dans <code>Boisson</code> et appeler <code>prix()</code>. À l'exécution, ce sera toujours le <code>prix()</code> de l'objet réel.</p>` },
      { t: 'La commande', h: H`<p>Un tableau de <code>Boisson</code> + un compteur. Le total : une boucle jusqu'au compteur (pas jusqu'à la taille du tableau !).</p>` }
    ],
    rappel: [
      ['Peut-on faire <code>new</code> sur une classe abstraite ?', 'Non.'],
      ['Une classe abstraite peut-elle avoir un constructeur ?', 'Oui : les filles l\'appellent avec <code>super(...)</code>.']
    ],
    parties: [
      {
        t: 'I. La classe abstraite',
        etapes: [
          { q: H`<p>Écris <code>Boisson</code> : attributs privés, constructeur, <code>getVolume()</code>, méthode abstraite <code>prix()</code>, et <code>toString()</code> qui renvoie <code>Café (10 cl) : 9.0 DH</code>.</p>`,
            sol: H`${J`
              public abstract class Boisson {
                  private String nom;
                  private int volume;                       // en cl
                  public Boisson(String nom, int volume) { this.nom = nom; this.volume = volume; }
                  public int getVolume() { return volume; }
                  public abstract double prix();            // chaque boisson calcule son prix
                  @Override
                  public String toString() {                // méthode complète qui utilise une méthode abstraite
                      return nom + " (" + volume + " cl) : " + prix() + " DH";
                  }
              }
            `}` },
          { q: H`<p>Dans un <code>main</code>, essaie <code>Boisson b = new Boisson("Eau", 50);</code>. Lis l'erreur.</p>`,
            sol: H`<p><i>Boisson is abstract; cannot be instantiated</i>. Que vaudrait <code>prix()</code> pour une « boisson » sans sorte ?</p>` }
        ]
      },
      {
        t: 'II. Les sortes de boissons',
        etapes: [
          { q: H`<p>Écris <code>Cafe</code> (10 cl, sucré ou non), <code>Jus</code> (fruit et volume au choix) et <code>The</code> (25 cl).</p>`,
            sol: H`${J`
              public class Cafe extends Boisson {
                  private boolean sucre;
                  public Cafe(boolean sucre) { super("Café", 10); this.sucre = sucre; }
                  @Override
                  public double prix() { return sucre ? 9 : 8; }
              }

              public class Jus extends Boisson {
                  public Jus(String fruit, int volume) { super("Jus de " + fruit, volume); }
                  @Override
                  public double prix() { return getVolume() * 0.5; }
              }

              public class The extends Boisson {
                  public The() { super("Thé à la menthe", 25); }
                  @Override
                  public double prix() { return 6; }
              }
            `}<p><code>Jus</code> utilise <code>getVolume()</code> : l'attribut <code>volume</code> est <code>private</code> dans la mère.</p>` },
          { q: H`<p>Enlève la méthode <code>prix()</code> de <code>The</code>. Quelle erreur ? Quelles sont les deux façons de la corriger ?</p>`,
            sol: H`<p><i>The is not abstract and does not override abstract method prix() in Boisson</i>. Corrections : écrire <code>prix()</code>, ou déclarer <code>The</code> abstraite (mais alors plus de <code>new The()</code>).</p>` }
        ]
      },
      {
        t: 'III. La commande',
        etapes: [
          { q: H`<p>Écris <code>Commande</code> : <code>ajouter(Boisson)</code>, <code>total()</code>, <code>afficher()</code>. Teste avec un café sucré, un jus de pomme de 30 cl et un thé.</p>`,
            sol: H`${J`
              public class Commande {
                  private Boisson[] boissons = new Boisson[10];
                  private int nb = 0;
                  public boolean ajouter(Boisson b) {
                      if (nb == boissons.length) return false;
                      boissons[nb] = b;
                      nb++;
                      return true;
                  }
                  public double total() {
                      double t = 0;
                      for (int i = 0; i < nb; i++) t += boissons[i].prix();
                      return t;
                  }
                  public void afficher() {
                      for (int i = 0; i < nb; i++) System.out.println("- " + boissons[i]);
                      System.out.println("Total : " + total() + " DH");
                  }
              }
            `}` }
        ]
      }
    ],
    resultat: H`${J`
      public class Cafeteria {
          public static void main(String[] args) {
              Commande c = new Commande();
              c.ajouter(new Cafe(true));
              c.ajouter(new Jus("pomme", 30));
              c.ajouter(new The());
              c.afficher();
          }
      }
    `}${O`
      - Café (10 cl) : 9.0 DH
      - Jus de pomme (30 cl) : 15.0 DH
      - Thé à la menthe (25 cl) : 6.0 DH
      Total : 30.0 DH
    `}`,
    retenir: [
      'Ce qu\'on ne sait pas écrire dans la mère devient <code>abstract</code> ; le compilateur force chaque fille à l\'écrire.',
      'Une méthode complète de la mère peut appeler une méthode abstraite : la liaison dynamique fera le reste.'
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    id: 'appareils',
    niveau: 2,
    titre: 'Des appareils : interfaces',
    sujet: 'Un téléphone se recharge et se connecte, une montre se recharge, une imprimante se connecte. Ce sont des capacités : des interfaces.',
    duree: '45 min',
    notions: ['ch05-08', 'ch05-09', 'ch05-05', 'ch05-07'],
    fichiers: ['Rechargeable.java', 'Connectable.java', 'Appareil.java', 'Telephone.java', 'Montre.java', 'Imprimante.java', 'Maison.java'],
    enonce: H`<p>Tout appareil a un nom. Certains sont <b>rechargeables</b> (recharger pendant un nombre de minutes, lire le niveau de batterie, maximum 100 %) ; certains sont <b>connectables</b> à un réseau. Un téléphone est les deux (batterie de départ 20 %, +1 % par minute) ; une montre est seulement rechargeable (départ 50 %, +2 % par minute) ; une imprimante est seulement connectable.</p>`,
    demarche: [
      { t: 'Famille ou capacité ?', h: H`<p>« Tout appareil a un nom » : une famille, avec un attribut → classe (abstraite, car un « appareil » tout court n'existe pas). « Rechargeable », « connectable » : des capacités partagées par certains seulement → interfaces.</p>` },
      { t: 'Le diagramme', h: H`${D`
          «interface» Rechargeable        «interface» Connectable
          CHARGE_MAX = 100                connecter(reseau)
          recharger(minutes)
          getBatterie() : int
                 ▲      ▲                    ▲         ▲
                 ┆      ┆                    ┆         ┆
             Telephone  Montre           Telephone  Imprimante
                 └──────────┴── extends ──────┴─────────┘
                          «abstract» Appareil (nom)
        `}<p>Trait pointillé = <code>implements</code> ; trait plein = <code>extends</code>.</p>` },
      { t: 'Le maximum de 100 %', h: H`<p>Une constante dans l'interface <code>Rechargeable</code> : toutes les classes qui l'implémentent peuvent l'utiliser directement. <code>Math.min(a, b)</code> donne le plus petit des deux.</p>` },
      { t: 'Connecter seulement ceux qui le peuvent', h: H`<p>Un tableau d'<code>Appareil</code> : pour chaque case, teste <code>instanceof Connectable</code>, puis caste vers l'<b>interface</b>.</p>` }
    ],
    rappel: [
      ['Combien d\'interfaces une classe peut-elle implémenter ?', 'Plusieurs.'],
      ['Visibilité d\'une méthode d\'interface ?', '<code>public</code>, automatiquement : l\'implémentation doit l\'être aussi.']
    ],
    parties: [
      {
        t: 'I. Les interfaces et la mère',
        etapes: [
          { q: H`<p>Écris les interfaces <code>Rechargeable</code> (avec la constante <code>CHARGE_MAX</code>) et <code>Connectable</code>, et la classe abstraite <code>Appareil</code>.</p>`,
            sol: H`${J`
              public interface Rechargeable {
                  int CHARGE_MAX = 100;                  // constante (public static final)
                  void recharger(int minutes);
                  int getBatterie();
              }

              public interface Connectable {
                  void connecter(String reseau);
              }

              public abstract class Appareil {
                  private String nom;
                  public Appareil(String nom) { this.nom = nom; }
                  public String getNom() { return nom; }
              }
            `}<p><code>Appareil</code> n'a pas de méthode abstraite, mais on la déclare <code>abstract</code> pour interdire <code>new Appareil(...)</code> : c'est permis.</p>` }
        ]
      },
      {
        t: 'II. Les appareils',
        etapes: [
          { q: H`<p>Écris <code>Telephone</code>, <code>Montre</code> et <code>Imprimante</code>.</p>`,
            sol: H`${J`
              public class Telephone extends Appareil implements Rechargeable, Connectable {
                  private int batterie = 20;
                  public Telephone() { super("Téléphone"); }
                  public void recharger(int minutes) { batterie = Math.min(CHARGE_MAX, batterie + minutes); }
                  public int getBatterie() { return batterie; }
                  public void connecter(String reseau) { System.out.println(getNom() + " connecté à " + reseau); }
              }

              public class Montre extends Appareil implements Rechargeable {
                  private int batterie = 50;
                  public Montre() { super("Montre"); }
                  public void recharger(int minutes) { batterie = Math.min(CHARGE_MAX, batterie + 2 * minutes); }
                  public int getBatterie() { return batterie; }
              }

              public class Imprimante extends Appareil implements Connectable {
                  public Imprimante() { super("Imprimante"); }
                  public void connecter(String reseau) { System.out.println(getNom() + " connectée à " + reseau); }
              }
            `}` },
          { q: H`<p>Dans <code>Montre</code>, enlève <code>public</code> devant <code>recharger</code>. Quel message ?</p>`,
            sol: H`<p><i>recharger(int) in Montre cannot implement recharger(int) in Rechargeable; attempting to assign weaker access privileges; was public</i>. On ne peut jamais réduire la visibilité.</p>` }
        ]
      },
      {
        t: 'III. La maison',
        etapes: [
          { q: H`<p>Écris <code>static void toutRecharger(Rechargeable[] t, int minutes)</code>. Pourquoi son paramètre est-il un tableau de <code>Rechargeable</code> et pas d'<code>Appareil</code> ?</p>`,
            sol: H`${J`
              static void toutRecharger(Rechargeable[] t, int minutes) {
                  for (Rechargeable r : t) r.recharger(minutes);
              }
            `}<p>Avec <code>Appareil[]</code>, le compilateur refuserait <code>recharger</code> (une imprimante ne l'a pas). Avec l'interface comme type, la méthode accepte exactement les objets qui savent se recharger.</p>` },
          { q: H`<p>Dans <code>main</code> : un tableau <code>Appareil[]</code> avec les trois appareils ; connecte au réseau <code>WiFi-Maison</code> ceux qui le peuvent. Puis recharge un téléphone et une montre pendant 30 minutes et affiche leurs batteries.</p>`,
            sol: H`<p>Voir « Le programme complet et sa sortie ». La montre atteint 50 + 60 = 110, plafonné à 100.</p>` }
        ]
      }
    ],
    resultat: H`${J`
      public class Maison {
          static void toutRecharger(Rechargeable[] t, int minutes) {
              for (Rechargeable r : t) r.recharger(minutes);
          }
          public static void main(String[] args) {
              Appareil[] appareils = { new Telephone(), new Montre(), new Imprimante() };
              for (Appareil a : appareils) {
                  if (a instanceof Connectable) ((Connectable) a).connecter("WiFi-Maison");
              }
              Telephone tel = new Telephone();
              Montre montre = new Montre();
              Rechargeable[] aCharger = { tel, montre };
              toutRecharger(aCharger, 30);
              System.out.println("Téléphone : " + tel.getBatterie() + " %, montre : " + montre.getBatterie() + " %");
          }
      }
    `}${O`
      Téléphone connecté à WiFi-Maison
      Imprimante connectée à WiFi-Maison
      Téléphone : 50 %, montre : 100 %
    `}`,
    retenir: [
      'Une famille avec des données communes → classe (abstraite). Une capacité → interface.',
      'Une interface est un type : on peut en faire des variables, des paramètres, des tableaux.'
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    id: 'playlist',
    niveau: 2,
    titre: 'Une playlist : clone, classe interne, classe anonyme',
    sujet: 'Dupliquer une playlist sans que la copie touche l\'original, calculer sa durée avec une classe interne, et filtrer ses chansons avec une classe anonyme.',
    duree: '50 min',
    notions: ['ch05-10', 'ch05-11', 'ch05-06', 'ch05-08'],
    fichiers: ['Chanson.java', 'Playlist.java', 'Filtre.java', 'TestPlaylist.java'],
    demarche: [
      { t: 'Copie superficielle ou profonde ?', h: H`<p>Une playlist contient des <b>références</b> vers des chansons. Si la copie reprend ces références, les deux playlists partagent les mêmes chansons. Il faut cloner aussi chaque chanson.</p>` },
      { t: 'Les 3 conditions', h: H`<p>Pour que <code>copie.equals(p)</code> soit vrai, il faut un <code>equals</code> dans <code>Playlist</code> <b>et</b> dans <code>Chanson</code>.</p>` },
      { t: 'La classe interne', h: H`<p>Une classe <code>Stats</code> écrite <b>dans</b> <code>Playlist</code> peut lire directement <code>chansons</code> et <code>nb</code>, même s'ils sont <code>private</code>.</p>` },
      { t: 'Le filtre anonyme', h: H`<p><code>afficher(Filtre f)</code> appelle <code>f.garder(c)</code> sur chaque chanson. À l'appel, on écrit <code>new Filtre() { public boolean garder(Chanson c) { ... } }</code> : une classe sans nom, sur place.</p>` }
    ],
    rappel: [
      ['Que renvoie <code>clone()</code> ?', 'Un <code>Object</code> : il faut un cast.'],
      ['Nom du <code>.class</code> de la 1ʳᵉ classe anonyme de <code>TestPlaylist</code> ?', '<code>TestPlaylist$1.class</code>.']
    ],
    parties: [
      {
        t: 'I. Les chansons',
        etapes: [
          { q: H`<p>Écris <code>Chanson implements Cloneable</code> : titre, durée en secondes, <code>setTitre</code>, <code>getDuree</code>, <code>clone()</code>, <code>equals</code>, et <code>toString()</code> au format <code>Aïcha (4:20)</code>.</p>`,
            sol: H`${J`
              public class Chanson implements Cloneable {
                  private String titre;
                  private int duree;                       // en secondes
                  public Chanson(String titre, int duree) { this.titre = titre; this.duree = duree; }
                  public int getDuree() { return duree; }
                  public void setTitre(String t) { titre = t; }
                  @Override
                  public Object clone() { return new Chanson(titre, duree); }
                  @Override
                  public boolean equals(Object o) {
                      if (!(o instanceof Chanson)) return false;
                      Chanson c = (Chanson) o;
                      return titre.equals(c.titre) && duree == c.duree;
                  }
                  @Override
                  public String toString() { return titre + " (" + duree / 60 + ":" + String.format("%02d", duree % 60) + ")"; }
              }
            `}` }
        ]
      },
      {
        t: 'II. La playlist',
        etapes: [
          { q: H`<p>Écris <code>Playlist implements Cloneable</code> (nom, tableau de 50 chansons, compteur), avec <code>ajouter</code>, <code>get(i)</code>, un <code>clone()</code> <b>profond</b> et un <code>equals</code>.</p>`,
            sol: H`${J`
              public class Playlist implements Cloneable {
                  private String nom;
                  private Chanson[] chansons = new Chanson[50];
                  private int nb = 0;

                  public Playlist(String nom) { this.nom = nom; }
                  public void ajouter(Chanson c) { if (nb < chansons.length) { chansons[nb] = c; nb++; } }
                  public Chanson get(int i) { return chansons[i]; }

                  @Override
                  public Object clone() {                          // copie profonde
                      Playlist copie = new Playlist(nom);
                      for (int i = 0; i < nb; i++) copie.ajouter((Chanson) chansons[i].clone());
                      return copie;
                  }
                  @Override
                  public boolean equals(Object o) {
                      if (!(o instanceof Playlist)) return false;
                      Playlist p = (Playlist) o;
                      if (!nom.equals(p.nom) || nb != p.nb) return false;
                      for (int i = 0; i < nb; i++) if (!chansons[i].equals(p.chansons[i])) return false;
                      return true;
                  }
              }
            `}` },
          { q: H`<p>Teste les 3 conditions de <code>clone()</code>. Puis renomme la 1ʳᵉ chanson de la <b>copie</b> et affiche la 1ʳᵉ chanson de l'<b>original</b>. Recommence avec un <code>clone()</code> superficiel (<code>copie.ajouter(chansons[i])</code>). Quelle différence ?</p>`,
            sol: H`<p>Copie profonde : l'original garde <code>Aïcha (4:20)</code>. Copie superficielle : l'original devient <code>Aïcha (live)</code>, car les deux playlists désignent les mêmes objets <code>Chanson</code>. Les 3 conditions sont vraies dans les deux cas : elles ne suffisent pas à garantir l'indépendance.</p>` }
        ]
      },
      {
        t: 'III. Classe interne et classe anonyme',
        etapes: [
          { q: H`<p>Dans <code>Playlist</code>, ajoute une classe interne <code>Stats</code> avec <code>int dureeTotale()</code>, et une méthode <code>Stats stats()</code> qui en renvoie une.</p>`,
            sol: H`${J`
              public Stats stats() { return new Stats(); }

              class Stats {                                    // classe interne : lit les attributs privés de Playlist
                  int dureeTotale() {
                      int t = 0;
                      for (int i = 0; i < nb; i++) t += chansons[i].getDuree();
                      return t;
                  }
              }
            `}` },
          { q: H`<p>Écris l'interface <code>Filtre</code> (<code>boolean garder(Chanson c)</code>) et <code>void afficher(Filtre f)</code> dans <code>Playlist</code>. Dans le <code>main</code>, affiche les chansons de plus de 3 minutes avec une <b>classe anonyme</b>. Compile et liste les <code>.class</code>.</p>`,
            sol: H`${J`
              public interface Filtre {
                  boolean garder(Chanson c);
              }

              // dans Playlist
              public void afficher(Filtre f) {
                  for (int i = 0; i < nb; i++) if (f.garder(chansons[i])) System.out.println("  " + chansons[i]);
              }

              // dans main
              p.afficher(new Filtre() {
                  public boolean garder(Chanson c) { return c.getDuree() > 180; }
              });
            `}${O`
              Chanson.class  Filtre.class  Playlist$Stats.class  Playlist.class  TestPlaylist$1.class  TestPlaylist.class
            `}` }
        ]
      }
    ],
    resultat: H`${J`
      public class TestPlaylist {
          public static void main(String[] args) {
              Playlist p = new Playlist("Route");
              p.ajouter(new Chanson("Aïcha", 260));
              p.ajouter(new Chanson("Ya Rayah", 330));
              p.ajouter(new Chanson("Courte", 95));

              Playlist copie = (Playlist) p.clone();
              System.out.println(copie != p);
              System.out.println(copie.getClass() == p.getClass());
              System.out.println(copie.equals(p));
              copie.get(0).setTitre("Aïcha (live)");
              System.out.println("Original : " + p.get(0));

              System.out.println("Plus de 3 minutes :");
              p.afficher(new Filtre() {
                  public boolean garder(Chanson c) { return c.getDuree() > 180; }
              });
              System.out.println("Durée totale : " + p.stats().dureeTotale() + " s");
          }
      }
    `}${O`
      true
      true
      true
      Original : Aïcha (4:20)
      Plus de 3 minutes :
        Aïcha (4:20)
        Ya Rayah (5:30)
      Durée totale : 685 s
    `}`,
    retenir: [
      'Copie profonde : cloner aussi chaque attribut objet.',
      'Classe interne : accès aux attributs privés de la classe externe. Classe anonyme : une implémentation unique, sur place.'
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    id: 'examen',
    niveau: 2,
    titre: 'Questions d\'examen : qui s\'exécute vraiment ?',
    sujet: 'Deux vraies questions d\'examen (Université de Lorraine). Elles mélangent redéfinition, méthodes static, surcharge et cast : le niveau attendu le jour J.',
    duree: '40 min',
    notions: ['ch05-03', 'ch05-05', 'ch05-02'],
    fichiers: ['Test.java', 'LooksLike.java'],
    captures: [
      { src: 'img/enonces/web-ch05-examen-q2.png', alt: 'Question 2 : Machin et Bidule', source: 'Examen POO 2011-2012, Université de Lorraine (Nancy)', url: 'https://members.loria.fr/goster/files/teaching/oop/1112-exam-enonce.pdf' },
      { src: 'img/enonces/web-ch05-examen-q5.png', alt: 'Question 5 : Pokemon et ElectricalPokemon', source: 'Examen POO 2011-2012, Université de Lorraine (Nancy)', url: 'https://members.loria.fr/goster/files/teaching/oop/1112-exam-enonce.pdf' }
    ],
    enonce: H`<p>Remplis les tableaux <b>sur papier</b> (erreur ? affichage ?), sans compiler. Ensuite seulement, recopie et vérifie. Une seule instruction est insérée à la fois.</p>`,
    demarche: [
      { t: 'Deux questions, dans l\'ordre', h: H`<ol><li><b>Compilation</b> : la méthode existe-t-elle dans le <b>type de la variable</b> (après un éventuel cast) ?</li><li><b>Exécution</b> : quelle version ? Pour une méthode d'instance redéfinie : la classe de l'<b>objet</b>.</li></ol>` },
      { t: 'Le piège de static', h: H`<p><code>bipbip()</code> est <code>static</code>. Une méthode <code>static</code> appartient à la classe, pas à l'objet : il n'y a <b>pas de liaison dynamique</b>. Java choisit d'après le <b>type de la variable</b>, dès la compilation.</p>` },
      { t: 'Le piège de la surcharge (question 5)', h: H`<p>Regarde bien les paramètres : <code>looksLike(Pokemon)</code> dans la mère, <code>looksLike(ElectricalPokemon)</code> dans la fille. Même nom, paramètres différents : c'est une <b>surcharge</b>, pas une redéfinition. Le choix entre les deux se fait à la compilation, d'après le type déclaré de l'<b>argument</b> et de la variable.</p>` },
      { t: 'Pour cloneB.looksLike(pikachu)', h: H`<p><code>cloneB</code> est déclaré <code>Pokemon</code> : le compilateur ne voit que <code>looksLike(Pokemon)</code>. À l'exécution, l'objet est un <code>ElectricalPokemon</code> : a-t-il <b>redéfini</b> <code>looksLike(Pokemon)</code> ? Non.</p>` }
    ],
    rappel: [
      ['Une méthode <code>static</code> est-elle liée dynamiquement ?', 'Non : elle est choisie d\'après le type de la variable (ou de la classe).'],
      ['Surcharge ou redéfinition : <code>m(A a)</code> dans la mère, <code>m(B b)</code> dans la fille ?', 'Surcharge : paramètres différents.']
    ],
    parties: [
      {
        t: 'I. Question 2 : Machin et Bidule',
        etapes: [
          { q: H`<p>Remplis le tableau pour les 6 instructions.</p>`,
            sol: H`<div class="table-wrap"><table>
              <thead><tr><th>Instruction</th><th>Erreur ?</th><th>Affichage</th></tr></thead>
              <tbody>
                <tr><td><code>m.coincoin();</code></td><td>non</td><td>Machin fait coincoin</td></tr>
                <tr><td><code>b.coincoin();</code></td><td>non</td><td>Bidule fait coincoin</td></tr>
                <tr><td><code>((Bidule) b).coincoin();</code></td><td>non</td><td>Bidule fait coincoin</td></tr>
                <tr><td><code>m.bipbip();</code></td><td>non</td><td>Machin fait bipbip</td></tr>
                <tr><td><code>b.bipbip();</code></td><td>non</td><td><strong>Machin</strong> fait bipbip</td></tr>
                <tr><td><code>((Bidule) b).bipbip();</code></td><td>non</td><td>Bidule fait bipbip</td></tr>
              </tbody></table></div>
              <p><code>coincoin()</code> est une méthode d'instance redéfinie : liaison dynamique, c'est l'objet qui compte. <code>bipbip()</code> est <code>static</code> : c'est le type de la variable qui compte. <code>b</code> est déclaré <code>Machin</code> → version de <code>Machin</code>, même si l'objet est un <code>Bidule</code>. Après le cast, le type est <code>Bidule</code>.</p>` },
          { q: H`<p>Compile avec <code>javac -Xlint</code>. Que conseille le compilateur pour <code>b.bipbip()</code> ?</p>`,
            sol: H`<p>Il avertit qu'une méthode <code>static</code> devrait être appelée par le nom de la classe (<code>Machin.bipbip()</code>) : l'écrire avec <code>b.</code> fait croire, à tort, que l'objet compte.</p>` }
        ]
      },
      {
        t: 'II. Question 5 : les Pokémon',
        etapes: [
          { q: H`<p>Remplis le tableau pour les 4 instructions.</p>`,
            sol: H`<div class="table-wrap"><table>
              <thead><tr><th>Instruction</th><th>Méthode choisie</th><th>Affichage</th></tr></thead>
              <tbody>
                <tr><td><code>pikachu.looksLike(cloneA)</code></td><td><code>looksLike(ElectricalPokemon)</code></td><td><code>false</code> (noms différents)</td></tr>
                <tr><td><code>cloneA.looksLike(pikachu)</code></td><td><code>looksLike(ElectricalPokemon)</code></td><td><code>false</code></td></tr>
                <tr><td><code>pikachu.looksLike(cloneB)</code></td><td><code>looksLike(Pokemon)</code></td><td><code>true</code> (même puissance)</td></tr>
                <tr><td><code>cloneB.looksLike(pikachu)</code></td><td><code>looksLike(Pokemon)</code></td><td><code>true</code></td></tr>
              </tbody></table></div>
              <p>Aucune erreur. Lignes 3 et 4 : <code>cloneB</code> est déclaré <code>Pokemon</code>. Ligne 3 : l'argument est de type <code>Pokemon</code>, seule <code>looksLike(Pokemon)</code> convient. Ligne 4 : la variable est un <code>Pokemon</code>, le compilateur ne voit que <code>looksLike(Pokemon)</code> ; et comme la fille ne l'a pas <b>redéfinie</b> (elle l'a surchargée), c'est la version de la mère qui s'exécute : on ne compare que la puissance.</p>` },
          { q: H`<p>Comment modifier <code>ElectricalPokemon</code> pour que <code>cloneB.looksLike(pikachu)</code> compare aussi les noms ?</p>`,
            indice: H`<p>Il faut une vraie <b>redéfinition</b> : même signature que dans la mère.</p>`,
            sol: H`${J`
              @Override
              public boolean looksLike(Pokemon a) {
                  if (!(a instanceof ElectricalPokemon)) return false;
                  ElectricalPokemon d = (ElectricalPokemon) a;
                  return d.power == this.power && this.name.equals(d.name);
              }
            `}<p>C'est exactement la même recette que pour <code>equals(Object o)</code>.</p>` }
        ]
      }
    ],
    retenir: [
      'Liaison dynamique : seulement pour les méthodes d\'instance <b>redéfinies</b> (pas <code>static</code>, pas <code>private</code>).',
      'Surcharge : choisie à la compilation d\'après les types déclarés. Redéfinition : choisie à l\'exécution d\'après l\'objet.'
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    id: 'code-diagramme',
    niveau: 2,
    titre: 'Du code au diagramme : interface et classe abstraite',
    sujet: 'Un exercice de TD (Université Paris 13) : lire du code Java et dessiner le diagramme de classes qui lui correspond, avec interface, classe abstraite et associations.',
    duree: '30 min',
    notions: ['ch05-07', 'ch05-08', 'ch05-09'],
    fichiers: [],
    captures: [{ src: 'img/enonces/web-ch05-code-diagramme.png', alt: 'Code Java : Dessinable, Figure, Point, Cercle, Rectangle, Losange', source: 'TD2 Diagramme de classes, P. Gérard, Université Paris 13', url: 'https://rayaneca.github.io/rayane.github.io/gl/uml-corr02.pdf' }],
    enonce: H`<p>Aucun code à écrire : tu dessines. C'est l'exercice inverse des ateliers précédents, et un classique d'examen.</p>`,
    demarche: [
      { t: 'Une boîte par type', h: H`<p>Chaque <code>class</code>, <code>abstract class</code> et <code>interface</code> devient une boîte. Marque <code>«interface»</code> et <code>«abstract»</code> (ou le nom en italique).</p>` },
      { t: 'Les flèches d\'héritage', h: H`<p><code>extends</code> → trait plein et triangle vide vers la mère. <code>implements</code> → trait <b>pointillé</b> et triangle vide vers l'interface.</p>` },
      { t: 'Les attributs de type objet', h: H`<p>Un attribut dont le type est une autre classe (<code>Point centre</code>, <code>Point sommets[]</code>) ne s'écrit pas dans la boîte : il devient une <b>association</b> avec un rôle (<code>centre</code>, <code>sommets</code>) et une multiplicité (<code>1</code>, <code>2</code>).</p>` },
      { t: 'Un piège dans Point', h: H`<p>Regarde la dernière méthode de <code>Point</code> : <code>public void Point(float x, float y)</code>. Avec <code>void</code>, est-ce un constructeur ?</p>` }
    ],
    rappel: [
      ['Flèche de <code>implements</code> en UML ?', 'Trait pointillé, triangle vide.'],
      ['<code>#</code> devant un membre en UML ?', '<code>protected</code>.']
    ],
    parties: [
      {
        t: 'I. Le diagramme',
        etapes: [
          { q: H`<p>Donne le diagramme de classes correspondant au code.</p>`,
            sol: H`${D`
              «interface» Dessinable
              + dessiner()
              + effacer()
                    ▲
                    ┆ implements
              «abstract» Figure
              # couleur : String
              # getCouleur() : String
              # setCouleur(c : String)
                ▲          ▲            ▲
                │ extends  │            │
              Cercle     Rectangle    Losange
              - rayon    + dessiner() + dessiner()
              + dessiner() + effacer() + effacer()
              + effacer()
                │ centre 1   │ sommets 2   │ sommets 2
                ▼            ▼             ▼
              Point
              - x : float
              - y : float
              + getX() : float
              + getY() : float
              + Point(x : float, y : float) : void   ← méthode, pas constructeur
            `}<p><code>Figure</code> implémente <code>Dessinable</code> sans écrire <code>dessiner()</code> ni <code>effacer()</code> : c'est permis parce qu'elle est abstraite. Ce sont ses filles concrètes qui les écrivent.</p>` },
          { q: H`<p>La méthode <code>public void Point(float x, float y)</code> est-elle un constructeur ? Que se passe-t-il pour <code>new Point(1, 2)</code> ?</p>`,
            sol: H`<p>Non : un constructeur n'a <b>aucun</b> type de retour, même pas <code>void</code>. C'est une méthode ordinaire qui porte le nom de la classe. <code>Point</code> n'a donc que le constructeur par défaut, et <code>new Point(1, 2)</code> ne compile pas : <i>constructor Point in class Point cannot be applied to given types</i>.</p>` },
          { q: H`<p>Peut-on écrire <code>Dessinable d = new Losange(p1, p2); d.dessiner();</code> ? Et <code>d.getCouleur()</code> ?</p>`,
            sol: H`<p>La première ligne oui (un losange est dessinable). <code>d.getCouleur()</code> non : la variable est de type <code>Dessinable</code>, qui n'a pas cette méthode (et elle est <code>protected</code>).</p>` }
        ]
      }
    ],
    retenir: [
      'Code → diagramme : une boîte par type, <code>extends</code> = trait plein, <code>implements</code> = pointillé, attribut objet = association.',
      'Un « constructeur » avec <code>void</code> est une simple méthode.'
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    id: 'mediatheque',
    niveau: 3,
    titre: 'Problème de synthèse : la médiathèque',
    sujet: 'Un énoncé en texte seulement. Tu choisis toi-même ce qui est classe, classe abstraite ou interface, tu dessines le diagramme, puis tu codes tout.',
    duree: '1 h 30',
    notions: ['ch05-07', 'ch05-08', 'ch05-09', 'ch05-03', 'ch05-04', 'ch05-05', 'ch05-06'],
    fichiers: ['Reservable.java', 'Media.java', 'Livre.java', 'Dvd.java', 'JeuVideo.java', 'Mediatheque.java', 'TestMediatheque.java'],
    enonce: H`<p>Une médiathèque prête trois sortes de médias : des <b>livres</b>, des <b>DVD</b> et des <b>jeux vidéo</b>. On ne peut pas créer un média « tout court » : c'est toujours l'une de ces trois sortes.</p>
      <p>Tout média a un <b>code</b> donné automatiquement (<code>M1</code>, <code>M2</code>…), un <b>titre</b> et une <b>année</b>. La <b>durée d'emprunt</b> dépend de la sorte : 21 jours pour un livre, 7 pour un DVD, 14 pour un jeu. La <b>pénalité de retard</b> par jour aussi : 0,5 DH pour un livre, 2 DH pour un DVD, 1 DH pour un jeu. La pénalité d'un emprunt se calcule toujours de la même façon : (jours gardés − durée d'emprunt) × pénalité par jour, et 0 s'il n'y a pas de retard.</p>
      <p>Les DVD et les jeux vidéo peuvent être <b>réservés</b> par une personne (une seule réservation à la fois), et la réservation peut être annulée. Les livres ne se réservent pas.</p>
      <p>La médiathèque contient au plus 100 médias. Elle refuse un média déjà présent (même sorte, même titre, même année). Elle affiche son catalogue, compte ses médias réservables et cherche un média par son titre.</p>`,
    demarche: [
      { t: 'Classe, abstraite ou interface ?', h: H`<ul><li>« On ne peut pas créer un média tout court » → <code>Media</code> est <b>abstraite</b>.</li><li>Livre, DVD, jeu → trois classes concrètes qui en héritent.</li><li>« Peuvent être réservés » : une capacité de <b>certaines</b> sortes seulement → une <b>interface</b> <code>Reservable</code>.</li></ul>` },
      { t: 'Ce qui va dans Media', h: H`<p>Commun et connu : code, titre, année, le compteur <code>static</code>, et le <b>calcul</b> de la pénalité (« toujours de la même façon »). Ce qui varie : la durée d'emprunt et le tarif par jour → deux méthodes <b>abstraites</b>, que le calcul commun appelle.</p>` },
      { t: 'Le diagramme', h: H`${D`
          «abstract» Media                              «interface» Reservable
          - compteur : int  (static)                    + reserver(nom) : boolean
          - code, titre : String ; - annee : int        + annulerReservation()
          + dureeEmprunt() : int        {abstract}            ▲         ▲
          + penaliteParJour() : double  {abstract}            ┆         ┆
          + penalite(joursGardes) : double                    ┆         ┆
          + equals(Object) ; + toString()                     ┆         ┆
             ▲              ▲                 ▲               ┆         ┆
           Livre           Dvd ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┘         ┆
                                         JeuVideo ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┘

          Mediatheque ◆── 0..100 ──▶ Media
        `}` },
      { t: '« Même sorte, même titre, même année »', h: H`<p>C'est un <code>equals</code>. Pour « même sorte », compare les classes réelles : <code>getClass() == m.getClass()</code>. Et la médiathèque l'utilise dans <code>ajouter</code>.</p>` },
      { t: 'Compter les réservables', h: H`<p>Le tableau est de type <code>Media</code> : pour chaque case, <code>instanceof Reservable</code>. Pour réserver, cast vers l'<b>interface</b>.</p>` },
      { t: 'Afficher la sorte', h: H`<p><code>getClass().getName()</code> donne le nom de la classe réelle de l'objet (<code>Livre</code>, <code>Dvd</code>…) : une seule méthode <code>toString()</code> dans <code>Media</code> suffit.</p>` }
    ],
    rappel: [
      ['Une méthode complète peut-elle appeler une méthode abstraite ?', 'Oui : à l\'exécution, ce sera la version de l\'objet réel.'],
      ['Comment savoir si deux objets sont exactement de la même classe ?', '<code>a.getClass() == b.getClass()</code>.']
    ],
    parties: [
      {
        t: 'I. Conception',
        etapes: [
          { q: H`<p>Dessine le diagramme de classes : classes, classe abstraite, interface, méthodes abstraites, relations.</p>`,
            sol: H`<p>Voir l'indice 3. Points clés : <code>Media</code> abstraite avec deux méthodes abstraites et une méthode <code>penalite</code> complète ; <code>Reservable</code> implémentée par <code>Dvd</code> et <code>JeuVideo</code> seulement ; <code>Mediatheque</code> contient un tableau de <code>Media</code>.</p>` }
        ]
      },
      {
        t: 'II. Le code',
        etapes: [
          { q: H`<p>Écris l'interface <code>Reservable</code> et la classe abstraite <code>Media</code> (code automatique, <code>penalite</code>, <code>equals</code>, <code>toString</code> : <code>M2 Dvd « Le Roi Lion » (1994), 7 j</code>).</p>`,
            sol: H`${J`
              public interface Reservable {
                  boolean reserver(String nom);
                  void annulerReservation();
              }

              public abstract class Media {
                  private static int compteur = 0;
                  private String code;
                  private String titre;
                  private int annee;

                  public Media(String titre, int annee) {
                      compteur++;
                      code = "M" + compteur;
                      this.titre = titre;
                      this.annee = annee;
                  }
                  public String getTitre() { return titre; }
                  public abstract int dureeEmprunt();          // en jours
                  public abstract double penaliteParJour();    // en DH

                  public double penalite(int joursGardes) {    // méthode complète, polymorphe
                      int retard = joursGardes - dureeEmprunt();
                      return retard > 0 ? retard * penaliteParJour() : 0;
                  }
                  @Override
                  public boolean equals(Object o) {
                      if (!(o instanceof Media)) return false;
                      Media m = (Media) o;
                      return getClass() == m.getClass() && titre.equals(m.titre) && annee == m.annee;
                  }
                  @Override
                  public String toString() {
                      return code + " " + getClass().getName() + " « " + titre + " » (" + annee + "), " + dureeEmprunt() + " j";
                  }
              }
            `}` },
          { q: H`<p>Écris <code>Livre</code>, <code>Dvd</code> et <code>JeuVideo</code>.</p>`,
            sol: H`${J`
              public class Livre extends Media {
                  public Livre(String titre, int annee) { super(titre, annee); }
                  public int dureeEmprunt() { return 21; }
                  public double penaliteParJour() { return 0.5; }
              }

              public class Dvd extends Media implements Reservable {
                  private String reservePar;                   // null = libre
                  public Dvd(String titre, int annee) { super(titre, annee); }
                  public int dureeEmprunt() { return 7; }
                  public double penaliteParJour() { return 2; }
                  public boolean reserver(String nom) {
                      if (reservePar != null) return false;
                      reservePar = nom;
                      return true;
                  }
                  public void annulerReservation() { reservePar = null; }
              }

              public class JeuVideo extends Media implements Reservable {
                  private String reservePar;
                  public JeuVideo(String titre, int annee) { super(titre, annee); }
                  public int dureeEmprunt() { return 14; }
                  public double penaliteParJour() { return 1; }
                  public boolean reserver(String nom) {
                      if (reservePar != null) return false;
                      reservePar = nom;
                      return true;
                  }
                  public void annulerReservation() { reservePar = null; }
              }
            `}<p><code>Dvd</code> et <code>JeuVideo</code> répètent le même code de réservation : avec les outils de ce chapitre, c'est normal (une interface ne contient pas de code).</p>` },
          { q: H`<p>Écris <code>Mediatheque</code> : <code>ajouter</code> (refuse les doublons), <code>afficherCatalogue</code>, <code>nbReservables</code>, <code>chercher(titre)</code>.</p>`,
            sol: H`${J`
              public class Mediatheque {
                  private Media[] medias = new Media[100];
                  private int nb = 0;

                  public boolean ajouter(Media m) {
                      if (nb == medias.length) return false;
                      for (int i = 0; i < nb; i++) if (medias[i].equals(m)) return false;   // pas de doublon
                      medias[nb] = m;
                      nb++;
                      return true;
                  }
                  public void afficherCatalogue() {
                      for (int i = 0; i < nb; i++) System.out.println("  " + medias[i]);
                  }
                  public int nbReservables() {
                      int n = 0;
                      for (int i = 0; i < nb; i++) if (medias[i] instanceof Reservable) n++;
                      return n;
                  }
                  public Media chercher(String titre) {
                      for (int i = 0; i < nb; i++) if (medias[i].getTitre().equals(titre)) return medias[i];
                      return null;
                  }
              }
            `}` },
          { q: H`<p>Teste : un livre, un DVD, un jeu ; tentative d'ajout d'un doublon ; catalogue ; nombre de réservables ; pénalité d'un DVD et d'un livre gardés 10 jours ; deux réservations successives du DVD.</p>`,
            sol: H`<p>Voir « Le programme complet et sa sortie ».</p>` }
        ]
      }
    ],
    resultat: H`${J`
      public class TestMediatheque {
          public static void main(String[] args) {
              Mediatheque m = new Mediatheque();
              m.ajouter(new Livre("Le Petit Prince", 1943));
              m.ajouter(new Dvd("Le Roi Lion", 1994));
              m.ajouter(new JeuVideo("Mario Kart", 2017));
              System.out.println("Doublon accepté ? " + m.ajouter(new Livre("Le Petit Prince", 1943)));
              m.afficherCatalogue();
              System.out.println("Réservables : " + m.nbReservables());

              Media dvd = m.chercher("Le Roi Lion");
              System.out.println("Pénalité DVD gardé 10 j : " + dvd.penalite(10) + " DH");
              System.out.println("Pénalité livre gardé 10 j : " + m.chercher("Le Petit Prince").penalite(10) + " DH");
              if (dvd instanceof Reservable) {
                  Reservable r = (Reservable) dvd;
                  System.out.println(r.reserver("Sara") + " " + r.reserver("Ali"));
              }
          }
      }
    `}${O`
      Doublon accepté ? false
        M1 Livre « Le Petit Prince » (1943), 21 j
        M2 Dvd « Le Roi Lion » (1994), 7 j
        M3 JeuVideo « Mario Kart » (2017), 14 j
      Réservables : 2
      Pénalité DVD gardé 10 j : 6.0 DH
      Pénalité livre gardé 10 j : 0.0 DH
      true false
    `}`,
    retenir: [
      '« On ne peut pas créer X tout court » → classe abstraite. « Certains peuvent… » → interface.',
      'Le calcul commun dans la mère, les valeurs qui varient dans des méthodes abstraites : la mère appelle, les filles répondent.'
    ]
  }
]);
