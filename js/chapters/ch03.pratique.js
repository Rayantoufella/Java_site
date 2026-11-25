/* ==========================================================================
   Chapitre 03 — pratique : « Trouve l'erreur », quiz par notion, cartes
   Exemples : slides du cours (Voiture, Moteur, Galerie…) ou nouveaux
   (Livre, Lampe, Etudiant, Thermostat, Panier). Jamais Point / Rectangle / Roue.
   ========================================================================== */
JR.registerPractice('ch03', {

  cartes: [
    { k: '3.1', q: 'Une classe contient quoi ?', a: 'Des <b>attributs</b> (les données) et des <b>méthodes</b> (les actions). C\'est un modèle pour créer des objets.' },
    { k: '3.2', q: 'Attribut ou variable locale : lequel a une valeur par défaut ?', a: 'L\'<b>attribut</b> (0, false ou null). Une variable locale doit être initialisée.' },
    { k: '3.3', q: 'Qu\'est-ce que l\'état d\'un objet ?', a: 'Les valeurs de ses attributs à un moment donné. Chaque objet a le sien.' },
    { k: '3.4', q: 'Les 4 étapes de la vie d\'un objet ?', a: 'Déclaration (<code>null</code>) → création (<code>new</code>) → utilisation → destruction par le Garbage Collector.' },
    { k: '3.4', q: 'D\'où vient une <code>NullPointerException</code> ?', a: 'D\'un appel de méthode (ou accès) sur une variable qui vaut <code>null</code> : il n\'y a pas d\'objet.' },
    { k: '3.5', q: 'Que compare <code>a == b</code> entre deux objets ?', a: 'Les <b>références</b> : vrai seulement si c\'est le même objet.' },
    { k: '3.6', q: 'Comment comparer le contenu de deux objets ?', a: 'Avec <code>equals</code>, à condition que la classe l\'ait redéfinie. Sinon <code>equals</code> fait comme <code>==</code>.' },
    { k: '3.7', q: 'Quand le constructeur par défaut disparaît-il ?', a: 'Dès que tu écris un constructeur (avec ou sans paramètres) dans la classe.' },
    { k: '3.7', q: 'Où doit être <code>this(...)</code> dans un constructeur ?', a: 'En <b>première instruction</b>.' },
    { k: '3.8', q: 'Les trois parties d\'un message ?', a: 'Une <b>référence</b>, un <b>nom de méthode</b>, des <b>paramètres</b> : <code>maVoiture.accelere(30)</code>.' },
    { k: '3.9', q: 'Une méthode reçoit un objet et le modifie. L\'appelant le voit-il ?', a: 'Oui : la méthode a reçu une copie de la <b>référence</b>, donc le même objet.' },
    { k: '3.10', q: 'À quoi sert <code>this.vitesse = vitesse;</code> ?', a: 'À distinguer l\'<b>attribut</b> (<code>this.vitesse</code>) du <b>paramètre</b> qui porte le même nom.' },
    { k: '3.11', q: 'Composition ou agrégation : comment les coder ?', a: 'Composition ◆ : l\'objet est <b>créé dans le constructeur</b>. Agrégation ◇ : il est <b>reçu en paramètre</b>.' },
    { k: '3.12', q: 'Pourquoi mettre les attributs en <code>private</code> ?', a: 'Pour que la classe <b>contrôle</b> ses valeurs : on y accède par des get / set qui peuvent vérifier.' },
    { k: '3.13', q: 'Pourquoi <code>s = s + "x"</code> ne modifie-t-il pas la chaîne ?', a: 'Une <code>String</code> ne change jamais : on crée une <b>nouvelle</b> chaîne. <code>StringBuffer</code> se modifie sur place.' },
    { k: '3.14', q: 'Combien d\'exemplaires d\'un attribut <code>static</code> ?', a: '<b>Un seul</b> pour toute la classe, même s\'il n\'y a aucun objet.' },
    { k: '3.15', q: 'Pourquoi une méthode <code>static</code> ne voit pas les attributs d\'instance ?', a: 'Elle ne reçoit aucun objet : « l\'attribut de quel objet ? » n\'a pas de réponse.' },
    { k: '3.16', q: 'Que contient <code>new Voiture[3]</code> ?', a: 'Trois cases à <code>null</code>. Aucune voiture : il faut un <code>new Voiture(…)</code> par case.' }
  ],

  notions: {

    'ch03-01': {
      bug: {
        titre: 'Trouve la ligne qui empêche la classe de compiler.',
        code: H`
          public class Lampe {
              private boolean allumee;
              public void allumer() {
                  allumee = true;
              }
              public boolean estAllumee() {
                  allumee = true;
              }
          }
        `,
        lignes: [7],
        indice: 'Un sélecteur doit renvoyer une valeur.',
        expl: H`<code>estAllumee()</code> est un <strong>sélecteur</strong> : elle doit lire et renvoyer l'attribut, pas le modifier. Il manque <code>return allumee;</code> (erreur : <em>missing return statement</em>).`
      },
      quiz: [
        { q: 'Une classe contient…', opts: ['seulement des attributs', 'des attributs et des méthodes', 'seulement des méthodes'], a: 1, e: 'Les données (attributs) et les actions (méthodes) sont regroupées.' },
        { q: 'En UML, <code>-</code> devant un attribut veut dire…', opts: ['<code>public</code>', '<code>private</code>', '<code>static</code>'], a: 1, e: '<code>-</code> = private, <code>+</code> = public.' },
        { q: 'Une méthode qui lit un attribut sans le modifier s\'appelle…', opts: ['un modificateur', 'un sélecteur', 'un constructeur'], a: 1, e: 'Sélecteur (getter) : lit. Modificateur (setter) : change.' },
        { q: 'La classe publique <code>Voiture</code> doit être dans le fichier…', opts: ['<code>Main.java</code>', '<code>Voiture.java</code>', '<code>voiture.class</code>'], a: 1, e: 'Un fichier par classe, au nom exact de la classe.' }
      ]
    },

    'ch03-02': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          public class Panier {
              private int total;
              public void ajouter(int prix) {
                  int reduction = 2;
                  total = total + prix - reduction;
              }
              public int derniereReduction() {
                  return reduction;
              }
          }
        `,
        lignes: [8],
        indice: 'Où a été déclarée reduction ?',
        expl: H`<code>reduction</code> est une variable <strong>locale</strong> de <code>ajouter</code> : elle n'existe pas dans <code>derniereReduction()</code>. Pour la garder, il faut en faire un attribut.`
      },
      quiz: [
        { q: 'Un attribut <code>int</code> jamais initialisé vaut…', opts: ['rien : erreur de compilation', '<code>0</code>', 'une valeur au hasard'], a: 1, e: 'Les attributs reçoivent une valeur par défaut (0, false, null).' },
        { q: 'Une variable locale existe…', opts: ['tant que l\'objet existe', 'jusqu\'à la fin de son bloc', 'pendant tout le programme'], a: 1, e: 'Elle disparaît à la fin de son bloc <code>{ }</code>.' },
        { q: 'Où est rangé un attribut d\'un objet ?', opts: ['dans la pile', 'dans l\'objet, dans le tas', 'dans le fichier <code>.class</code>'], a: 1, e: 'Les attributs sont dans l\'objet, et l\'objet est dans le tas.' },
        { q: 'Un attribut est visible…', opts: ['dans une seule méthode', 'dans toutes les méthodes de la classe', 'seulement dans <code>main</code>'], a: 1, e: 'Comme une « variable globale » de la classe.' }
      ]
    },

    'ch03-03': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          Voiture v = new Voiture();
          System.out.println(v.getClass().getName());
          Voiture.demarre();
        `,
        lignes: [3],
        indice: 'demarre() agit sur quelle voiture ?',
        expl: H`<code>demarre()</code> est une méthode d'instance : elle démarre <em>une</em> voiture précise. Il faut l'appeler sur un objet : <code>v.demarre();</code>.`
      },
      quiz: [
        { q: 'Combien d\'objets existent après ce code ?', code: H`
            Voiture a = new Voiture();
            Voiture b = a;
            Voiture c = new Voiture();
          `, opts: ['3', '2', '1'], a: 1, e: 'Seulement deux <code>new</code>. <code>b</code> pointe vers le même objet que <code>a</code>.' },
        { q: 'L\'état d\'un objet, c\'est…', opts: ['le code de ses méthodes', 'les valeurs de ses attributs', 'le nom de sa classe'], a: 1, e: 'L\'état change pendant la vie de l\'objet.' },
        { q: 'Où est rangé le code des méthodes ?', opts: ['une copie dans chaque objet', 'une seule fois, avec la classe', 'dans la pile'], a: 1, e: 'Chaque objet ne stocke que ses attributs.' },
        { q: '<code>System.out.println(maVoiture)</code> affiche…', opts: ['toutes les valeurs des attributs', 'quelque chose comme <code>Voiture@1b6d3586</code>', '<code>null</code>'], a: 1, e: 'Le type et un code. Pour changer ça, on écrit une méthode <code>toString()</code>.' }
      ]
    },

    'ch03-04': {
      bug: {
        titre: 'Le programme s\'arrête avec NullPointerException. Quelle ligne ?',
        code: H`
          Voiture maVoiture = null;
          System.out.println("Démarrage...");
          maVoiture.demarre();
          maVoiture = new Voiture();
        `,
        lignes: [3],
        indice: 'À ce moment-là, vers quel objet pointe maVoiture ?',
        expl: H`On utilise <code>maVoiture</code> <strong>avant</strong> le <code>new</code> : elle vaut encore <code>null</code>. Il faut créer l'objet d'abord (inverser les lignes 3 et 4).`
      },
      quiz: [
        { q: 'Un attribut <code>Voiture v;</code> vaut au départ…', opts: ['une Voiture vide', '<code>null</code>', '<code>0</code>'], a: 1, e: 'Aucun objet n\'est créé tant qu\'il n\'y a pas de <code>new</code>.' },
        { q: 'Que fait <code>new</code> ?', opts: ['Il déclare une variable', 'Il crée l\'objet dans le tas et renvoie sa référence', 'Il supprime l\'ancien objet'], a: 1, e: 'Mémoire réservée, attributs initialisés, constructeur, puis référence renvoyée.' },
        { q: 'Quand un objet peut-il être supprimé par le Garbage Collector ?', opts: ['Dès la fin de la méthode où il est créé', 'Quand plus aucune variable ne pointe vers lui', 'Jamais'], a: 1, e: 'Tant qu\'une référence existe, l\'objet reste.' },
        { q: '<code>System.gc()</code>…', opts: ['supprime tout de suite les objets inutiles', 'demande au ramasse-miettes de passer, sans garantie', 'vide la pile'], a: 1, e: 'C\'est une demande : la JVM décide.' }
      ]
    },

    'ch03-05': {
      bug: {
        titre: 'On veut savoir si a et b ont le même état. Quelle ligne ne fait pas ce qu\'on veut ?',
        code: H`
          Voiture a = new Voiture();
          Voiture b = new Voiture();
          if (a == b) {
              System.out.println("Même état");
          }
        `,
        lignes: [3],
        indice: '== regarde les attributs ou les flèches ?',
        expl: H`<code>a == b</code> compare les <strong>références</strong> : deux objets différents donnent toujours <code>false</code>. Pour l'état, il faut <code>a.equals(b)</code> (écrite dans <code>Voiture</code>).`
      },
      quiz: [
        { q: '<code>Voiture a = new Voiture(); Voiture b = new Voiture();</code> puis <code>a == b</code> vaut…', opts: ['<code>true</code>', '<code>false</code>', 'Erreur'], a: 1, e: 'Deux <code>new</code>, deux objets, deux adresses.' },
        { q: 'Après <code>b = a;</code>, une modification faite via <code>b</code>…', opts: ['ne touche pas <code>a</code>', 'se voit aussi via <code>a</code>', 'crée une copie'], a: 1, e: 'Les deux variables désignent le même objet.' },
        { q: '<code>a == b</code> entre deux objets compare…', opts: ['les attributs', 'les références', 'les noms des variables'], a: 1, e: 'C\'est la règle du cours : jamais les attributs.' },
        { q: 'Pour savoir si une variable <code>v</code> ne désigne aucun objet :', opts: ['<code>v.equals(null)</code>', '<code>v == null</code>', '<code>v.isNull()</code>'], a: 1, e: 'Si <code>v</code> vaut <code>null</code>, appeler <code>v.equals</code> lèverait une exception.' }
      ]
    },

    'ch03-06': {
      bug: {
        titre: 'On voulait garder l\'original à 300 pages. Quelle ligne est en cause ?',
        code: H`
          Livre a = new Livre("Java", 300);
          Livre copie = a;
          copie.setPages(500);
          System.out.println(a.getPages());
        `,
        lignes: [2],
        indice: 'Combien d\'objets Livre existent ?',
        expl: H`<code>copie = a</code> ne copie rien : c'est le même objet. Il faut une vraie copie : <code>Livre copie = a.copie();</code> (ou <code>clone()</code>).`
      },
      quiz: [
        { q: 'Sans <code>equals</code> écrite dans la classe, <code>a.equals(b)</code> compare…', opts: ['les attributs', 'les références (comme <code>==</code>)', 'rien : erreur'], a: 1, e: 'La version par défaut vient de <code>Object</code> et compare les références.' },
        { q: 'Pour comparer deux <code>String</code> :', opts: ['<code>s1 == s2</code>', '<code>s1.equals(s2)</code>', '<code>s1 = s2</code>'], a: 1, e: '<code>String</code> a son <code>equals</code> qui compare les caractères.' },
        { q: 'Après <code>Livre c = a.copie(); c.setPages(10);</code>, <code>a</code> change-t-il ?', opts: ['Oui', 'Non', 'Erreur'], a: 1, e: 'Une vraie copie est un autre objet.' },
        { q: '<code>equals</code> sert à comparer…', opts: ['le contenu', 'les adresses', 'les types seulement'], a: 0, e: 'C\'est son but, une fois redéfinie.' }
      ]
    },

    'ch03-07': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          public class Livre {
              private String titre;
              public Livre(String t) {
                  titre = t;
              }
          }
          // dans main :
          Livre l = new Livre();
        `,
        lignes: [8],
        indice: 'Quels constructeurs existent dans la classe ?',
        expl: H`La classe a un constructeur avec paramètre, donc Java n'ajoute plus le constructeur sans paramètre. Écrire <code>new Livre("Java")</code> ou ajouter <code>public Livre() { … }</code>.`
      },
      quiz: [
        { q: 'Un constructeur a…', opts: ['le type <code>void</code>', 'le nom de la classe et pas de type de retour', 'n\'importe quel nom'], a: 1, e: 'Avec <code>void</code>, ce serait une méthode normale.' },
        { q: 'La classe n\'a que <code>Voiture(int p)</code>. <code>new Voiture()</code> :', opts: ['OK, constructeur par défaut', 'Erreur de compilation', 'Crée une voiture de puissance 0'], a: 1, e: 'Le constructeur par défaut a disparu.' },
        { q: '<code>this(4)</code> dans un constructeur doit être…', opts: ['la dernière instruction', 'la première instruction', 'n\'importe où'], a: 1, e: 'Règle du cours.' },
        { q: 'Dans quel ordre se déroule <code>new Voiture(7)</code> ?', opts: ['constructeur, puis mémoire', 'mémoire + valeurs par défaut, puis constructeur, puis référence renvoyée', 'référence, puis mémoire'], a: 1, e: 'Voir le flow animé de la notion.' }
      ]
    },

    'ch03-08': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          Voiture maVoiture = new Voiture();
          maVoiture.demarre;
          maVoiture.accelere(50);
        `,
        lignes: [2],
        indice: 'Comment appelle-t-on une méthode, même sans paramètre ?',
        expl: H`Il manque les parenthèses : <code>maVoiture.demarre();</code>. Sans elles, Java cherche un attribut nommé <code>demarre</code>.`
      },
      quiz: [
        { q: 'Les trois parties d\'un message :', opts: ['classe, méthode, retour', 'référence, méthode, paramètres', 'objet, attribut, type'], a: 1, e: '<code>maVoiture.accelere(123.5)</code>.' },
        { q: 'Écrire directement <code>v.vitesse = 50;</code> est…', opts: ['recommandé', 'déconseillé (encapsulation)', 'toujours impossible'], a: 1, e: 'Possible si l\'attribut est public, mais on passe par des méthodes.' },
        { q: 'Après l\'exécution d\'une méthode, le programme…', opts: ['s\'arrête', 'reprend juste après l\'appel', 'recommence <code>main</code>'], a: 1, e: 'Le contrôle revient à l\'appelant.' },
        { q: '<code>deQuellePuissance()</code> est…', opts: ['un modificateur', 'un sélecteur', 'un constructeur'], a: 1, e: 'Elle renvoie la puissance sans la changer.' }
      ]
    },

    'ch03-09': {
      bug: {
        titre: 'On voulait que maLampe soit allumée après l\'appel. Quelle ligne l\'empêche ?',
        code: H`
          static void allumer(Lampe l) {
              l = new Lampe();
              l.allumer();
          }
          // dans main :
          Lampe maLampe = new Lampe();
          allumer(maLampe);
        `,
        lignes: [2],
        indice: 'Après cette ligne, vers quelle lampe pointe l ?',
        expl: H`<code>l = new Lampe()</code> redirige la copie <code>l</code> vers une <strong>nouvelle</strong> lampe. C'est elle qu'on allume, pas celle de <code>main</code>. Supprimer la ligne 2.`
      },
      quiz: [
        { q: 'En Java, les paramètres sont passés…', opts: ['par référence', 'toujours par valeur (copie)', 'par pointeur'], a: 1, e: 'Pour un objet, c\'est la référence qui est copiée.' },
        { q: 'Une méthode reçoit un <code>Livre</code> et appelle <code>setPages(10)</code> dessus. Le livre de l\'appelant…', opts: ['change', 'ne change pas', 'est copié'], a: 0, e: 'Même objet au bout des deux flèches.' },
        { q: 'Une méthode fait <code>param = new Livre(…)</code>. La variable de l\'appelant…', opts: ['pointe vers le nouveau livre', 'ne change pas', 'vaut <code>null</code>'], a: 1, e: 'Seule la copie a été redirigée.' },
        { q: 'Un <code>int</code> passé en paramètre et modifié dans la méthode…', opts: ['change chez l\'appelant', 'ne change pas chez l\'appelant', 'provoque une erreur'], a: 1, e: 'Copie de la valeur (2.6).' }
      ]
    },

    'ch03-10': {
      bug: {
        titre: 'getNom() renvoie null. Quelle ligne est fausse ?',
        code: H`
          public class Etudiant {
              private String nom;
              public Etudiant(String nom) {
                  nom = nom;
              }
              public String getNom() { return nom; }
          }
        `,
        lignes: [4],
        indice: 'Dans le constructeur, que désigne nom tout seul ?',
        expl: H`<code>nom = nom</code> recopie le paramètre dans lui-même. L'attribut reste <code>null</code>. Il faut <code>this.nom = nom;</code>.`
      },
      quiz: [
        { q: '<code>this</code> désigne…', opts: ['la classe', 'l\'objet courant', 'la méthode <code>main</code>'], a: 1, e: 'L\'objet qui a reçu le message.' },
        { q: 'Dans <code>accelere(double vitesse)</code>, <code>vitesse</code> seul désigne…', opts: ['l\'attribut', 'le paramètre', 'les deux'], a: 1, e: 'Le nom le plus proche gagne. Pour l\'attribut : <code>this.vitesse</code>.' },
        { q: '<code>this = autreObjet;</code> :', opts: ['permis', 'interdit', 'permis dans un constructeur'], a: 1, e: 'On ne réaffecte jamais <code>this</code>.' },
        { q: '<code>v2.accelere(5)</code> : <code>this</code> pointe vers…', opts: ['<code>v1</code>', '<code>v2</code>', '<code>null</code>'], a: 1, e: 'Vers l\'objet sur lequel on appelle la méthode.' }
      ]
    },

    'ch03-11': {
      bug: {
        titre: 'Après new Voiture(7), l\'attribut leMoteur vaut toujours null. Pourquoi ?',
        code: H`
          public class Voiture {
              private Moteur leMoteur;
              public Voiture(int p) {
                  Moteur leMoteur = new Moteur(p);
              }
          }
        `,
        lignes: [4],
        indice: 'Le mot Moteur au début de la ligne change tout.',
        expl: H`<code>Moteur leMoteur = …</code> déclare une <strong>nouvelle variable locale</strong> qui cache l'attribut. Le moteur est perdu à la fin du constructeur. Écrire <code>leMoteur = new Moteur(p);</code>.`
      },
      quiz: [
        { q: 'Une voiture et son moteur, qui disparaît avec elle :', opts: ['association', 'agrégation', 'composition'], a: 2, e: 'Même cycle de vie = composition ◆.' },
        { q: 'Dans une agrégation, l\'objet contenu est en général…', opts: ['créé dans le constructeur', 'reçu en paramètre', '<code>static</code>'], a: 1, e: 'Il existe avant et peut survivre au conteneur.' },
        { q: 'En UML, un losange plein ◆ représente…', opts: ['une agrégation', 'une composition', 'un héritage'], a: 1, e: 'Vide ◇ = agrégation, plein ◆ = composition.' },
        { q: 'Comment le moteur peut-il connaître sa voiture ?', opts: ['<code>new Moteur(p, this)</code>', '<code>new Moteur(p, Voiture)</code>', '<code>Moteur.voiture = this</code>'], a: 0, e: 'La voiture se passe elle-même avec <code>this</code>.' }
      ]
    },

    'ch03-12': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          public class Thermostat {
              private int temperature;
              public void regler(int t) { temperature = t; }
          }
          // dans main :
          Thermostat th = new Thermostat();
          th.temperature = 22;
        `,
        lignes: [7],
        indice: 'Qui a le droit d\'accéder à un attribut private ?',
        expl: H`<code>temperature</code> est <code>private</code> : seule la classe <code>Thermostat</code> y a accès. Depuis <code>main</code>, on passe par <code>th.regler(22);</code>.`
      },
      quiz: [
        { q: '<code>private</code> sur un attribut : il est visible…', opts: ['partout', 'seulement dans sa classe', 'dans le même fichier'], a: 1, e: 'C\'est l\'encapsulation.' },
        { q: 'L\'avantage d\'un modificateur (set) plutôt qu\'un attribut public :', opts: ['c\'est plus rapide', 'la classe peut vérifier la valeur', 'moins de code'], a: 1, e: 'Elle peut refuser une valeur impossible.' },
        { q: 'Une méthode <code>private</code> peut être appelée…', opts: ['depuis <code>main</code>', 'seulement dans sa classe', 'partout'], a: 1, e: 'C\'est un outil interne.' },
        { q: 'En UML, <code>+</code> veut dire…', opts: ['<code>private</code>', '<code>public</code>', '<code>static</code>'], a: 1, e: '<code>+</code> public, <code>-</code> private.' }
      ]
    },

    'ch03-13': {
      bug: {
        titre: 'L\'utilisateur tape « oui » mais rien ne s\'affiche.',
        aide: 'Clique sur la ligne à corriger.',
        code: H`
          Scanner sc = new Scanner(System.in);
          String rep = sc.nextLine();
          if (rep == "oui") {
              System.out.println("OK");
          }
        `,
        lignes: [3],
        indice: 'Comment compare-t-on deux objets String ?',
        expl: H`<code>==</code> compare les références : le texte tapé est un autre objet que <code>"oui"</code>. Écrire <code>rep.equals("oui")</code>.`
      },
      quiz: [
        { q: 'Qu\'affiche ce code ?', code: H`
            String s = "Bon";
            String t = s;
            s = s + "jour";
            System.out.println(t);
          `, opts: ['<code>Bonjour</code>', '<code>Bon</code>', '<code>jour</code>'], a: 1, e: '<code>s + "jour"</code> crée une nouvelle chaîne. <code>t</code> pointe toujours vers "Bon".' },
        { q: 'Pour construire un long texte morceau par morceau dans une boucle, on préfère…', opts: ['<code>String</code> et <code>+</code>', '<code>StringBuffer</code> et <code>append</code>', 'un tableau de <code>char</code>'], a: 1, e: '<code>StringBuffer</code> modifie le même objet.' },
        { q: '<code>"Java".length()</code> vaut…', opts: ['<code>4</code>', '<code>5</code>', 'Erreur : <code>length</code> s\'écrit sans <code>()</code>'], a: 0, e: 'Pour une <code>String</code>, <code>length()</code> est une méthode (avec parenthèses).' },
        { q: '<code>new StringTokenizer("a,b,c", ",")</code> donne combien d\'éléments ?', opts: ['1', '3', '5'], a: 1, e: '"a", "b", "c".' }
      ]
    },

    'ch03-14': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas.',
        code: H`
          public class Voiture {
              private static int nbVoitures = 0;
              public static final int VITESSE_MAX = 130;
              public Voiture() { nbVoitures++; }
          }
          // dans main :
          Voiture.VITESSE_MAX = 150;
        `,
        lignes: [7],
        indice: 'Regarde les mots devant VITESSE_MAX.',
        expl: H`<code>VITESSE_MAX</code> est <code>final</code> : c'est une constante, on ne peut pas la modifier.`
      },
      quiz: [
        { q: 'Après trois <code>new Voiture()</code>, combien d\'exemplaires de l\'attribut <code>static nbVoitureCreees</code> ?', opts: ['3', '1', '0'], a: 1, e: 'Un seul, partagé par toute la classe.' },
        { q: 'Un attribut <code>static</code> existe…', opts: ['seulement après un <code>new</code>', 'dès que la classe est chargée', 'seulement dans <code>main</code>'], a: 1, e: 'Même sans aucun objet.' },
        { q: 'On accède à un attribut <code>static</code> par…', opts: ['le nom de la classe', 'un objet obligatoirement', '<code>this</code>'], a: 0, e: '<code>Voiture.nbVoitureCreees</code>.' },
        { q: 'Une constante de classe s\'écrit…', opts: ['<code>static final</code>, en MAJUSCULES', '<code>final</code> seulement', '<code>static</code> seulement'], a: 0, e: 'Exemple du cours : <code>Galerie.MASSE_MAX</code>.' }
      ]
    },

    'ch03-15': {
      bug: {
        titre: 'Trouve la ligne qui ne compile pas (exemple du cours).',
        code: H`
          public class Voiture {
              private Galerie laGalerie;
              public static boolean isGalerieInstall() {
                  return (laGalerie != null);
              }
          }
        `,
        lignes: [4],
        indice: 'La méthode est static. laGalerie l\'est-elle ?',
        expl: H`Une méthode <code>static</code> n'a pas d'objet : « la galerie de quelle voiture ? ». Retirer <code>static</code> pour en faire une méthode d'instance.`
      },
      quiz: [
        { q: 'Une méthode <code>static</code> peut utiliser…', opts: ['les attributs d\'instance', 'les attributs <code>static</code>', '<code>this</code>'], a: 1, e: 'Seulement ce qui appartient à la classe.' },
        { q: 'Comment appeler la méthode <code>static</code> <code>getNbVoitureCreees()</code> ?', opts: ['<code>Voiture.getNbVoitureCreees()</code>', '<code>getNbVoitureCreees.Voiture()</code>', '<code>new getNbVoitureCreees()</code>'], a: 0, e: 'Par le nom de la classe.' },
        { q: 'Pourquoi une méthode <code>static</code> ne voit pas <code>laGalerie</code> ?', opts: ['Parce que l\'attribut est <code>private</code>', 'Parce qu\'aucun objet n\'est donné à la méthode', 'Parce que <code>Galerie</code> est une classe'], a: 1, e: 'Pas d\'objet, pas d\'attribut d\'instance.' },
        { q: 'Une méthode d\'instance peut-elle utiliser un attribut <code>static</code> ?', opts: ['Oui', 'Non', 'Seulement s\'il est <code>public</code>'], a: 0, e: 'L\'attribut de classe est accessible partout dans la classe.' }
      ]
    },

    'ch03-16': {
      bug: {
        titre: 'NullPointerException au 2ᵉ tour de boucle. Quelle ligne plante ?',
        code: H`
          Voiture[] parc = new Voiture[2];
          parc[0] = new Voiture();
          for (Voiture v : parc) {
              v.demarre();
          }
        `,
        lignes: [4],
        indice: 'Que vaut parc[1] ?',
        expl: H`Au 2ᵉ tour, <code>v</code> vaut <code>parc[1]</code>, qui est <code>null</code> : aucune voiture n'a été créée dans cette case. Ajouter <code>parc[1] = new Voiture();</code>.`
      },
      quiz: [
        { q: '<code>Livre[] t = new Livre[3];</code> : combien d\'objets <code>Livre</code> ?', opts: ['3', '0', '1'], a: 1, e: 'Seulement le tableau, avec 3 cases à <code>null</code>.' },
        { q: 'Que vaut <code>t[0]</code> juste après ?', opts: ['un Livre vide', '<code>null</code>', '<code>0</code>'], a: 1, e: 'Un tableau d\'objets contient des références.' },
        { q: 'Avec <code>ajouter(String... noms)</code>, l\'appel <code>ajouter()</code> sans argument :', opts: ['Erreur de compilation', '<code>noms</code> est un tableau vide', '<code>noms</code> vaut <code>null</code>'], a: 1, e: 'Le varargs donne un tableau de longueur 0.' },
        { q: 'Avec <code>Voiture(int... c)</code> et <code>Voiture(int a, int b)</code>, <code>new Voiture(1, 2)</code> appelle…', opts: ['<code>Voiture(int...)</code>', '<code>Voiture(int a, int b)</code>', 'Erreur : ambigu'], a: 1, e: 'La méthode varargs a la priorité la plus faible (slide 32).' }
      ]
    }
  }
});
