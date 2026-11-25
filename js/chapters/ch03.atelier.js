/* ==========================================================================
   Chapitre 03 — Ateliers type TP
   Même forme que les exercices du TP2 (« crée », « constate », « conclusion ? »),
   mais d'autres sujets : Horaire, Creneau, Ordinateur/Processeur/Batterie/Souris,
   Billet. Jamais Point, Rectangle, Voiture/Moteur/Roue (TP2).
   ========================================================================== */
JR.registerAtelier('ch03', [

  /* ------------------------------------------------------------------ 1 */
  {
    id: 'classe',
    niveau: 1,
    titre: 'Une classe Horaire : attributs, get / set',
    sujet: 'Modéliser une heure de la journée (heures, minutes). Tu écris la classe, un programme de test, et tu observes ce que private interdit.',
    duree: '30 min',
    notions: ['ch03-01', 'ch03-02', 'ch03-03', 'ch03-04', 'ch03-08', 'ch03-10', 'ch03-12'],
    fichiers: ['Horaire.java', 'TestHoraire.java'],
    demarche: [
      { t: 'Repère la classe et ses données', h: H`<p>Le <b>nom</b> principal de l'énoncé devient la classe : <code>Horaire</code>. Les informations qu'un horaire doit retenir deviennent les <b>attributs</b> : des heures et des minutes, deux entiers.</p>` },
      { t: 'Dessine le diagramme de classe', h: H`${D`
          ┌──────────────────────────┐
          │ Horaire                  │
          ├──────────────────────────┤
          │ - heures  : int          │   - = private
          │ - minutes : int          │
          ├──────────────────────────┤
          │ + setHeures(int) : void  │   + = public
          │ + setMinutes(int) : void │
          │ + getHeures() : int      │
          │ + getMinutes() : int     │
          └──────────────────────────┘
        `}<p>Chaque ligne du diagramme devient une ligne de code : attribut → <code>private int heures;</code>, méthode → <code>public int getHeures() { … }</code>.</p>` },
      { t: 'Deux fichiers, deux rôles', h: H`<p><code>Horaire.java</code> = le modèle (pas de <code>main</code>). <code>TestHoraire.java</code> = le programme qui crée des objets et les utilise. Compile <code>Horaire</code> seul d'abord.</p>` },
      { t: 'Pour les « Constate »', h: H`<p>Fais la modification demandée, compile, et note : erreur de <b>compilation</b> ou d'<b>exécution</b> ? Puis relis l'idée du cours qui l'explique (<code>private</code>, <code>null</code>, valeur par défaut, portée).</p>` }
    ],
    rappel: [
      ['Que contient une classe ?', 'Des <b>attributs</b> (données) et des <b>méthodes</b> (actions).'],
      ['Que vaut une variable objet déclarée mais pas créée, par exemple un attribut <code>Horaire h;</code> ?', '<code>null</code> : aucune adresse, aucun objet.'],
      ['Que signifie <code>private</code> sur un attribut ?', 'Visible <b>seulement</b> dans le code de sa classe.']
    ],
    parties: [
      {
        t: 'I. La classe et son test',
        etapes: [
          {
            q: H`<p>Crée la classe <code>Horaire</code> avec deux attributs <code>private int heures, minutes;</code> et les méthodes <code>setHeures</code>, <code>setMinutes</code>, <code>getHeures</code>, <code>getMinutes</code>. Compile <code>Horaire.java</code> seul. Peut-on l'exécuter ? <strong>Pourquoi ?</strong></p>`,
            sol: H`${J`
              public class Horaire {
                  private int heures;
                  private int minutes;

                  public void setHeures(int h)  { heures = h; }
                  public void setMinutes(int m) { minutes = m; }
                  public int getHeures()  { return heures; }
                  public int getMinutes() { return minutes; }
              }
            `}<p>Ça compile, mais <code>java Horaire</code> échoue : <i>main method not found</i>. Cette classe est un <b>modèle</b> d'objet, pas un programme. Le programme sera dans une autre classe.</p>`
          },
          {
            q: H`<p>Dans <code>TestHoraire.java</code> (même dossier), crée un horaire <code>h</code>, mets-le à 8 h 30 et affiche-le sous la forme <code>8h30</code>.</p>`,
            sol: H`${J`
              public class TestHoraire {
                  public static void main(String[] args) {
                      Horaire h = new Horaire();
                      h.setHeures(8);
                      h.setMinutes(30);
                      System.out.println(h.getHeures() + "h" + h.getMinutes());
                  }
              }
            `}<p><code>javac TestHoraire.java</code> compile aussi <code>Horaire.java</code> si besoin : le compilateur va chercher la classe dans le dossier.</p>`
          },
          {
            q: H`<p>Enlève <code>= new Horaire()</code> (écris seulement <code>Horaire h;</code>). Compile. Puis écris <code>Horaire h = null;</code> et exécute. <strong>Constate</strong> les deux messages.</p>`,
            sol: H`<p>Sans valeur : erreur de <b>compilation</b> (<i>variable h might not have been initialized</i>). Avec <code>null</code> : ça compile, mais l'exécution lance <code>NullPointerException</code> à <code>h.setHeures(8)</code>. Une référence <code>null</code> ne désigne aucun objet : on ne peut rien lui demander. C'est <code>new</code> qui crée l'objet dans le tas.</p>`
          }
        ]
      },
      {
        t: 'II. Ce que private change',
        etapes: [
          {
            q: H`<p>Dans <code>main</code>, essaie <code>h.heures = 25;</code>. Compile. <strong>Conclusion ?</strong></p>`,
            sol: H`<p>Erreur : <i>heures has private access in Horaire</i>. Depuis l'extérieur de la classe, on ne peut pas toucher l'attribut directement : on doit passer par les méthodes.</p>`
          },
          {
            q: H`<p>Mets les attributs en <code>public</code> et recompile. Ça marche ? Affiche alors l'horaire : <code>25h0</code>. Pourquoi est-ce un problème ? (Remets ensuite <code>private</code>.)</p>`,
            sol: H`<p>Ça compile : n'importe qui peut écrire n'importe quoi, même une heure impossible. La classe ne <b>contrôle</b> plus ses données. C'est pour ça qu'on garde les attributs privés et qu'on passe par des <code>set</code>.</p>`
          },
          {
            q: H`<p>Améliore <code>setHeures</code> et <code>setMinutes</code> : une valeur hors limites (heures 0–23, minutes 0–59) est refusée avec un message, et l'attribut ne change pas.</p>`,
            sol: H`${J`
              public void setHeures(int h) {
                  if (h < 0 || h > 23) { System.err.println("Heure invalide : " + h); return; }
                  heures = h;
              }
            `}<p>Voilà l'intérêt de l'encapsulation : la vérification est écrite <b>une fois</b>, dans la classe, et personne ne peut la contourner.</p>`
          },
          {
            q: H`<p>Crée un horaire avec <code>new Horaire()</code> et affiche-le tout de suite, sans <code>set</code>. Puis, dans <code>main</code>, écris <code>int total;</code> et affiche <code>total</code>. Pourquoi l'un compile et pas l'autre ? Enfin, déclare <code>int duree = 0;</code> dans <code>setHeures</code> et essaie de l'utiliser dans <code>getHeures</code>.</p>`,
            sol: H`<p>L'horaire affiche <code>0h0</code> : un <b>attribut</b> reçoit une valeur par défaut (0, <code>false</code>, <code>null</code>). Une <b>variable locale</b> (déclarée dans une méthode) n'en a pas : <code>total</code> ne compile pas tant qu'elle n'a pas de valeur. Et <code>duree</code> n'existe que dans le bloc de <code>setHeures</code> : <i>cannot find symbol</i> dans <code>getHeures</code>. Un attribut est visible dans toutes les méthodes de la classe, une variable locale seulement dans son bloc.</p>`
          },
          {
            q: H`<p>Dans les méthodes de <code>Horaire</code>, remplace <code>heures</code> par <code>this.heures</code>. Ça change quelque chose ? Renomme ensuite le paramètre <code>h</code> en <code>heures</code> : que devient <code>heures = heures;</code> ?</p>`,
            sol: H`<p><code>this.heures</code> = « l'attribut <code>heures</code> de l'objet courant » : même résultat. Mais si le paramètre s'appelle aussi <code>heures</code>, <code>heures = heures;</code> copie le paramètre dans lui-même : l'attribut ne change pas ! Il faut écrire <code>this.heures = heures;</code>.</p>`
          }
        ]
      }
    ],
    retenir: [
      'Une classe sans <code>main</code> est un modèle ; on la teste depuis une autre classe.',
      'Attributs <code>private</code> + <code>get</code>/<code>set</code> qui vérifient = la classe garde le contrôle de ses données.',
      '<code>this.attribut</code> lève l\'ambiguïté quand un paramètre porte le même nom.'
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    id: 'egalite',
    niveau: 1,
    titre: 'Méthodes et égalité entre objets',
    sujet: 'Ajouter des méthodes à Horaire, comparer une version d\'instance et une version static, puis découvrir pourquoi deux horaires identiques ne sont pas « égaux ».',
    duree: '45 min',
    notions: ['ch03-05', 'ch03-06', 'ch03-09', 'ch03-15'],
    fichiers: ['Horaire.java', 'TestHoraire.java'],
    demarche: [
      { t: 'Pour chaque méthode : la signature d\'abord', h: H`<p>Pose trois questions : de quoi a-t-elle besoin en plus de l'objet courant (paramètres) ? que renvoie-t-elle (type de retour, ou <code>void</code>) ? modifie-t-elle l'objet ?</p>${D`
          avancer(min : int) : void      modifie this
          minuit() : void                 modifie this
          enMinutes() : int               lit this
          ecart(autre : Horaire) : int    lit this et autre
        `}` },
      { t: 'Passe par une unité simple', h: H`<p>Les calculs d'heures sont plus faciles en <b>minutes depuis minuit</b> : convertis, calcule, puis reconvertis avec <code>/ 60</code> et <code>% 60</code>.</p>` },
      { t: 'Instance ou static ?', h: H`<p>Version d'instance : un horaire « répond » (<code>debut.ecart(fin)</code>), il est <code>this</code>. Version <code>static</code> : pas de <code>this</code>, on donne les deux horaires en paramètres (<code>Horaire.ecart(debut, fin)</code>).</p>` },
      { t: 'Pour l\'égalité : dessine la mémoire', h: H`<p>Avant de répondre, dessine la pile (les variables) et le tas (les objets) avec des flèches. <code>==</code> regarde si deux flèches arrivent sur <b>le même</b> objet. <code>equals</code> regarde le contenu, seulement s'il est redéfini avec un paramètre <code>Object</code>.</p>` }
    ],
    rappel: [
      ['Que compare <code>a == b</code> quand <code>a</code> et <code>b</code> sont des objets ?', 'Les <b>références</b> (les adresses), pas le contenu.'],
      ['Après <code>b = a;</code>, combien d\'objets existe-t-il ?', 'Toujours <b>un seul</b>, désigné par deux références.'],
      ['Un objet passé en paramètre : est-il copié ?', 'Non, c\'est la <b>référence</b> qui est copiée. La méthode agit sur le même objet.']
    ],
    parties: [
      {
        t: 'I. D\'autres méthodes',
        etapes: [
          {
            q: H`<p>Ajoute à <code>Horaire</code> :</p><ul><li><code>void avancer(int min)</code> : ajoute des minutes (8h50 + 20 → 9h10, et 23h50 + 20 → 0h10) ;</li><li><code>void minuit()</code> : remet à 0h00 ;</li><li><code>int enMinutes()</code> : nombre de minutes depuis minuit.</li></ul>`,
            indice: H`<p>Passe par le total en minutes : <code>int total = heures * 60 + minutes + min;</code> puis <code>/ 60</code> et <code>% 60</code>, et <code>% 24</code> pour revenir à 0 après minuit.</p>`,
            sol: H`${J`
              public int enMinutes() { return heures * 60 + minutes; }

              public void avancer(int min) {
                  int total = enMinutes() + min;
                  heures = (total / 60) % 24;
                  minutes = total % 60;
              }

              public void minuit() { heures = 0; minutes = 0; }
            `}`
          },
          {
            q: H`<p>Écris <code>public int ecart(Horaire autre)</code> qui renvoie le nombre de minutes entre <code>this</code> et <code>autre</code> (positif ou négatif). Teste l'écart entre 8h30 et 10h15.</p>`,
            sol: H`${J`
              public int ecart(Horaire autre) {
                  return autre.enMinutes() - this.enMinutes();
              }
              // test : debut.ecart(fin)  ->  105
            `}<p>Remarque : dans la classe <code>Horaire</code>, on peut lire les attributs privés d'<b>un autre</b> horaire (<code>autre.heures</code>) : <code>private</code> protège au niveau de la classe, pas de l'objet.</p>`
          },
          {
            q: H`<p>Version 2 : écris <code>public static int ecart(Horaire a, Horaire b)</code>. Comment l'appelle-t-on ? Quelle différence avec la version 1 ? Laquelle préfères-tu, et <strong>pourquoi</strong> ?</p>`,
            sol: H`${J`
              public static int ecart(Horaire a, Horaire b) {
                  return b.enMinutes() - a.enMinutes();
              }
              // appel : Horaire.ecart(debut, fin)
            `}<p>La version <code>static</code> ne reçoit pas d'objet courant (<code>this</code> n'existe pas) : on lui donne les deux horaires. Les deux sont correctes. La version 1 se lit comme une question posée à un objet (« écart entre moi et l'autre »), la version 2 met les deux horaires à égalité. Les deux peuvent coexister (surcharge : paramètres différents).</p>`
          },
          {
            q: H`<p>Écris une méthode <code>static void reveiller(Horaire h)</code> dans <code>TestHoraire</code> qui fait <code>h.avancer(60)</code>. Appelle-la sur ton horaire puis affiche-le. Écris ensuite <code>static void changer(Horaire h)</code> qui fait <code>h = new Horaire();</code>. <strong>Compare</strong> les effets.</p>`,
            sol: H`<p><code>reveiller</code> modifie bien l'horaire de <code>main</code> : la méthode a reçu une copie de la <b>référence</b>, donc le même objet. <code>changer</code> ne change rien pour <code>main</code> : elle fait pointer <b>sa copie</b> locale vers un nouvel objet, l'original n'est pas touché. En Java, tout est passé par valeur, même les références.</p>`
          }
        ]
      },
      {
        t: 'II. Égaux ou pas ?',
        etapes: [
          {
            q: H`<p>Crée <code>a</code> et <code>b</code>, deux horaires différents, tous deux mis à 9h00. Affiche <code>a == b</code> et <code>a.equals(b)</code>. <strong>Conclusion ?</strong></p>`,
            sol: H`<p>Les deux affichent <code>false</code>. <code>==</code> compare les références : deux <code>new</code> = deux objets à deux adresses. Et <code>equals</code>, hérité de <code>Object</code>, fait la même chose que <code>==</code> tant qu'on ne l'a pas redéfini.</p>`
          },
          {
            q: H`<p>Maintenant, écris <code>Horaire c = a;</code>. Affiche <code>a == c</code>. Puis <code>c.avancer(15)</code> et affiche <code>a</code>. <strong>Conclusion ?</strong></p>`,
            sol: H`<p><code>a == c</code> est <code>true</code> : <code>c = a</code> copie la référence, il n'y a qu'un seul objet. Donc <code>c.avancer(15)</code> modifie aussi « <code>a</code> » : <code>a</code> affiche 9h15.</p>`
          },
          {
            q: H`<p>Ajoute dans <code>Horaire</code> une méthode <code>public boolean equals(Horaire h)</code> qui compare heures et minutes. Refais le test de la question 5. Puis déclare <code>Object a = new Horaire(); Object b = new Horaire();</code> (mêmes valeurs) et compare avec <code>a.equals(b)</code>. <strong>Que constates-tu ?</strong></p>`,
            indice: H`<p>Avec des variables de type <code>Object</code>, le compilateur ne connaît que les méthodes de <code>Object</code>, dont <code>equals(Object)</code>. Ta méthode <code>equals(Horaire)</code> a-t-elle la même signature ?</p>`,
            sol: H`<p>Avec <code>Horaire a, b</code> : <code>true</code>. Avec <code>Object a, b</code> : <code>false</code> ! Ta méthode <code>equals(Horaire)</code> est une <b>surcharge</b> (paramètre différent), pas un remplacement de <code>equals(Object)</code>. Vu comme <code>Object</code>, c'est l'ancienne version qui est appelée.</p>`
          },
          {
            q: H`<p>Remplace-la par <code>public boolean equals(Object o)</code>. Refais les deux tests. <strong>Conclusion ?</strong></p>`,
            indice: H`<p>Vérifie d'abord que <code>o</code> est bien un <code>Horaire</code> avec <code>instanceof</code>, puis convertis-le : <code>Horaire h = (Horaire) o;</code>.</p>`,
            sol: H`${J`
              public boolean equals(Object o) {
                  if (!(o instanceof Horaire)) return false;
                  Horaire h = (Horaire) o;
                  return heures == h.heures && minutes == h.minutes;
              }
            `}<p>Les deux tests donnent <code>true</code> : cette fois, on a <b>remplacé</b> (redéfini) la méthode héritée, elle est utilisée quel que soit le type de la variable. On reverra ce mécanisme en détail aux chapitres 04 et 05.</p>`
          }
        ]
      }
    ],
    retenir: [
      '<code>==</code> sur des objets : même objet ? <code>equals</code> : même contenu (si redéfini).',
      'Pour redéfinir <code>equals</code>, le paramètre doit être <code>Object</code> (sinon c\'est une surcharge).',
      'Une méthode qui reçoit un objet peut le modifier, mais réaffecter son paramètre ne change rien dehors.'
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    id: 'constructeurs',
    niveau: 1,
    titre: 'Constructeurs et toString()',
    sujet: 'Créer des horaires déjà initialisés, chaîner les constructeurs avec this(...), et rendre un objet affichable.',
    duree: '30 min',
    notions: ['ch03-07', 'ch03-10', 'ch03-04'],
    fichiers: ['Horaire.java', 'TestHoraire.java'],
    demarche: [
      { t: 'Liste les façons de créer un objet', h: H`<p>Chaque façon de créer = un constructeur : sans rien (minuit), avec heures et minutes, avec seulement les heures. Ajoute-les au diagramme :</p>${D`
          + Horaire()
          + Horaire(h : int)
          + Horaire(h : int, m : int)
        `}` },
      { t: 'Le plus complet fait le travail', h: H`<p>Écris d'abord le constructeur qui reçoit tout (<code>Horaire(int h, int m)</code>). Les autres l'appellent avec <code>this(…)</code>, en première ligne, en complétant avec des valeurs par défaut.</p>` },
      { t: 'toString : pars du résultat voulu', h: H`<p>Écris l'exemple exact (<code>08:05</code>), puis construis la chaîne morceau par morceau. Pour les zéros devant, <code>String.format</code> avec <code>%02d</code>.</p>` }
    ],
    rappel: [
      ['Quel est le type de retour d\'un constructeur ?', 'Aucun, même pas <code>void</code>. Il porte le nom de la classe.'],
      ['Quand Java fournit-il un constructeur par défaut ?', 'Seulement si la classe n\'en définit <b>aucun</b>.'],
      ['Où doit être placé <code>this(...)</code> ?', 'En <b>première instruction</b> du constructeur.']
    ],
    parties: [
      {
        t: 'I. Initialiser à la création',
        etapes: [
          {
            q: H`<p>Ajoute deux constructeurs : <code>Horaire()</code> (0h00) et <code>Horaire(int h, int m)</code>. Dans <code>main</code> : <code>Horaire a = new Horaire();</code> et <code>Horaire b = new Horaire(14, 45);</code>.</p>`,
            sol: H`${J`
              public Horaire() {
                  heures = 0;
                  minutes = 0;
              }
              public Horaire(int h, int m) {
                  setHeures(h);      // on réutilise les vérifications
                  setMinutes(m);
              }
            `}<p>Bonne idée : appeler les <code>set</code> dans le constructeur, pour ne pas dupliquer les contrôles.</p>`
          },
          {
            q: H`<p><b>Différence importante :</b> quelle est la différence entre <code>new Horaire(14, 45)</code> et <code>new Horaire()</code> suivi de <code>setHeures(14); setMinutes(45);</code> ?</p>`,
            sol: H`<p>Le résultat est le même, mais le premier est une <b>initialisation</b> : l'objet naît directement avec ses valeurs. Le second est une <b>création puis une modification</b> : l'objet existe un instant à 0h00. Avec un constructeur, on ne peut pas oublier une étape.</p>`
          },
          {
            q: H`<p>Supprime le constructeur <code>Horaire()</code> (garde l'autre). Compile <code>TestHoraire</code>. <strong>Conclusion ?</strong></p>`,
            sol: H`<p>Erreur sur <code>new Horaire()</code> : <i>constructor Horaire in class Horaire cannot be applied to given types</i>. Dès qu'on écrit <b>un</b> constructeur, Java ne fournit plus celui par défaut. Si on veut encore <code>new Horaire()</code>, il faut l'écrire.</p>`
          },
          {
            q: H`<p>Remets <code>Horaire()</code>, mais avec pour seul corps <code>this(0, 0);</code>. Vérifie. Ajoute ensuite <code>Horaire(int h)</code> (minutes à 0), écrit de deux façons. Peut-on réécrire <code>Horaire()</code> avec <code>this(0);</code> ?</p>`,
            sol: H`${J`
              public Horaire()        { this(0, 0); }
              public Horaire(int h)   { this(h, 0); }        // façon 1 (la meilleure)
              // public Horaire(int h) { setHeures(h); minutes = 0; }   // façon 2
            `}<p><code>this(0, 0)</code> appelle l'autre constructeur de la même classe : le code n'est écrit qu'une fois. Oui, <code>this(0);</code> marche aussi : <code>Horaire()</code> → <code>Horaire(int)</code> → <code>Horaire(int, int)</code>. C'est le seul cas où on appelle un constructeur à la main.</p>`
          }
        ]
      },
      {
        t: 'II. Rendre l\'objet affichable',
        etapes: [
          {
            q: H`<p>Écris <code>System.out.println(b);</code>. Qu'affiche Java ?</p>`,
            sol: H`<p>Quelque chose comme <code>Horaire@1b6d3586</code> : le nom de la classe et un code. C'est la méthode <code>toString()</code> héritée de <code>Object</code>, que <code>println</code> appelle automatiquement.</p>`
          },
          {
            q: H`<p>Redéfinis <code>public String toString()</code> pour afficher <code>14:45</code>, avec toujours deux chiffres (<code>08:05</code>). Refais <code>println(b)</code>, puis <code>"Départ à " + b</code>.</p>`,
            indice: H`<p><code>String.format("%02d:%02d", heures, minutes)</code> : <code>%02d</code> = entier sur 2 chiffres, complété par des 0.</p>`,
            sol: H`${J`
              public String toString() {
                  return String.format("%02d:%02d", heures, minutes);
              }
            `}<p><code>println(b)</code> affiche <code>14:45</code>, et <code>"Départ à " + b</code> donne <code>Départ à 14:45</code> : la concaténation appelle aussi <code>toString()</code>.</p>`
          }
        ]
      }
    ],
    retenir: [
      'Un constructeur initialise l\'objet dès sa naissance. Écrire un constructeur supprime celui par défaut.',
      '<code>this(...)</code> (en première ligne) évite de dupliquer le code entre constructeurs.',
      'Redéfinir <code>toString()</code> rend l\'objet lisible dans <code>println</code> et les concaténations.'
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    id: 'association',
    niveau: 2,
    titre: 'Association : un créneau entre deux horaires',
    sujet: 'Un Creneau (un rendez-vous) a un horaire de début et un horaire de fin. Tu découvres le danger du partage de références et le constructeur de copie.',
    duree: '40 min',
    notions: ['ch03-11', 'ch03-05', 'ch03-06', 'ch03-07'],
    fichiers: ['Creneau.java', 'TestCreneau.java'],
    demarche: [
      { t: 'Les noms → les classes', h: H`<p>« Un <b>créneau</b> a un <b>horaire</b> de début et un <b>horaire</b> de fin. » Deux classes : <code>Creneau</code> et <code>Horaire</code> (déjà écrite).</p>` },
      { t: 'Les attributs → une relation', h: H`<p>Un attribut dont le type est une <b>autre classe</b> devient un lien sur le diagramme (une association) :</p>${D`
          Creneau ── debut 1 ──▶ Horaire
                  ── fin   1 ──▶ Horaire
        `}<p>En code : <code>private Horaire debut;</code> et <code>private Horaire fin;</code>.</p>` },
      { t: 'Les verbes → les méthodes, qui délèguent', h: H`<p>« calculer la durée », « décaler », « afficher » → <code>duree()</code>, <code>decaler(int)</code>, <code>toString()</code>. Le créneau ne refait pas les calculs : il <b>demande</b> aux horaires (<code>debut.ecart(fin)</code>, <code>debut.avancer(min)</code>).</p>` },
      { t: 'Dessine la mémoire après le constructeur', h: H`<p>Après <code>new Creneau(h1, h2)</code>, combien d'objets <code>Horaire</code> existe-t-il ? Où pointent <code>h1</code> et <code>cours.debut</code> ? Si c'est le même objet, une modification de l'un se voit dans l'autre : il faut une <b>copie</b>.</p>` }
    ],
    rappel: [
      ['Comment code-t-on « un A connaît un B » ?', 'Un <b>attribut</b> de type <code>B</code> dans la classe <code>A</code>.'],
      ['Que se passe-t-il si deux objets gardent la même référence vers un troisième ?', 'Une modification faite par l\'un est <b>visible par l\'autre</b>.']
    ],
    parties: [
      {
        t: 'I. La classe Creneau',
        intro: H`<p>Reprends ta classe <code>Horaire</code> des ateliers 1 à 3 (avec <code>enMinutes()</code>, <code>avancer()</code>, <code>ecart()</code>, les constructeurs et <code>toString()</code>), copiée dans le même dossier.</p>${D`
          ┌───────────────────────────┐            ┌──────────────┐
          │ Creneau                   │  debut 1   │ Horaire      │
          ├───────────────────────────┤ ─────────▶ ├──────────────┤
          │ - debut : Horaire         │  fin   1   │ - heures     │
          │ - fin   : Horaire         │ ─────────▶ │ - minutes    │
          ├───────────────────────────┤            └──────────────┘
          │ + Creneau(Horaire,Horaire)│
          │ + duree() : int           │
          │ + decaler(int) : void     │
          │ + toString() : String     │
          └───────────────────────────┘
        `}`,
        etapes: [
          {
            q: H`<p>Écris <code>Creneau</code> : le constructeur reçoit les deux horaires et les range dans les attributs. <code>duree()</code> renvoie la durée en minutes, <code>decaler(min)</code> avance début et fin, <code>toString()</code> donne <code>08:30 → 10:00</code>.</p>`,
            sol: H`${J`
              public class Creneau {
                  private Horaire debut;
                  private Horaire fin;

                  public Creneau(Horaire debut, Horaire fin) {
                      this.debut = debut;
                      this.fin = fin;
                  }
                  public int duree() { return debut.ecart(fin); }
                  public void decaler(int min) { debut.avancer(min); fin.avancer(min); }
                  public String toString() { return debut + " → " + fin; }
              }
            `}<p><code>debut + " → " + fin</code> appelle le <code>toString()</code> de <code>Horaire</code> : chaque classe sait s'afficher.</p>`
          },
          {
            q: H`<p>Dans <code>TestCreneau</code> : crée <code>h1</code> (8h30) et <code>h2</code> (10h00), puis <code>Creneau cours = new Creneau(h1, h2);</code>. Affiche-le, ainsi que sa durée.</p>`,
            sol: H`${O`
              08:30 → 10:00
              Durée : 90 min
            `}`
          }
        ]
      },
      {
        t: 'II. Le piège du partage',
        etapes: [
          {
            q: H`<p>Juste après avoir créé <code>cours</code>, fais <code>h1.avancer(60);</code> puis affiche <code>cours</code>. Le créneau a-t-il changé ? <strong>Dessine</strong> la pile et le tas pour expliquer.</p>`,
            sol: H`<p>Oui : <code>09:30 → 10:00</code>. Le créneau n'a pas sa propre copie de l'horaire : son attribut <code>debut</code> contient <b>la même référence</b> que <code>h1</code>.</p>${D`
              pile                  tas
              h1  ──────────────▶ ┌───────────────┐
                                  │ Horaire 09:30 │ ◀─────┐
              h2  ──────┐         └───────────────┘       │
                        │         ┌───────────────┐       │
                        └───────▶ │ Horaire 10:00 │ ◀───┐ │
                                  └───────────────┘     │ │
              cours ────────────▶ ┌───────────────┐     │ │
                                  │ Creneau       │     │ │
                                  │  debut ───────┼─────┼─┘
                                  │  fin   ───────┼─────┘
                                  └───────────────┘
            `}`
          },
          {
            q: H`<p>Ajoute à <code>Horaire</code> un <b>constructeur de copie</b> <code>public Horaire(Horaire autre)</code>, et utilise-le dans le constructeur de <code>Creneau</code>. Refais le test. <strong>Quel est l'intérêt ?</strong></p>`,
            sol: H`${J`
              // dans Horaire
              public Horaire(Horaire autre) { this(autre.heures, autre.minutes); }

              // dans Creneau
              public Creneau(Horaire debut, Horaire fin) {
                  this.debut = new Horaire(debut);   // copie : un objet à lui
                  this.fin = new Horaire(fin);
              }
            `}<p>Maintenant <code>h1.avancer(60)</code> ne touche plus le créneau : il possède ses propres horaires. Personne de l'extérieur ne peut modifier son état sans passer par ses méthodes. C'est une forme de protection, comme <code>private</code>.</p>`
          },
          {
            q: H`<p>Ajoute <code>getDebut()</code>. Si elle fait <code>return debut;</code>, que peut faire l'appelant avec <code>cours.getDebut().avancer(500)</code> ? Corrige.</p>`,
            sol: H`<p>Il modifierait le début du créneau en contournant la classe : on lui a donné la référence interne. Correction : <code>return new Horaire(debut);</code> (on renvoie une copie). Même règle à l'entrée (constructeur, <code>set</code>) et à la sortie (<code>get</code>).</p>`
          },
          {
            q: H`<p>Ajoute <code>boolean chevauche(Creneau autre)</code> : vrai si les deux créneaux se recouvrent. Teste 8h30–10h00 avec 9h45–11h00 (vrai) et avec 10h00–11h00 (faux).</p>`,
            indice: H`<p>Deux créneaux se recouvrent si chacun commence avant que l'autre finisse. Compare avec <code>enMinutes()</code>.</p>`,
            sol: H`${J`
              public boolean chevauche(Creneau autre) {
                  return debut.enMinutes() < autre.fin.enMinutes()
                      && autre.debut.enMinutes() < fin.enMinutes();
              }
            `}`
          }
        ]
      }
    ],
    retenir: [
      'Association : un attribut de type référence vers l\'autre classe.',
      'Stocker une référence reçue = la partager. Pour protéger l\'état, stocker et renvoyer des <b>copies</b> (constructeur de copie).'
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    id: 'composition',
    niveau: 2,
    titre: 'Composition et agrégation : un ordinateur',
    sujet: 'Un Ordinateur est composé d\'un Processeur et d\'une Batterie (ils naissent et meurent avec lui) ; une Souris peut être branchée ou non (elle vit sans lui).',
    duree: '50 min',
    notions: ['ch03-11', 'ch03-04', 'ch03-10', 'ch03-12'],
    fichiers: ['Processeur.java', 'Batterie.java', 'Souris.java', 'Ordinateur.java', 'TestOrdinateur.java'],
    demarche: [
      { t: 'Les noms → les classes', h: H`<p>Souligne les noms importants : ordinateur, processeur, batterie, souris. Les autres (marque, nom, fréquence, capacité, charge, modèle) sont de simples valeurs : ce seront des <b>attributs</b>, pas des classes.</p>` },
      { t: 'Les attributs de chaque classe', h: H`${D`
          Ordinateur    Processeur          Batterie            Souris
          - marque      - nom : String      - capacite : int    - modele : String
                        - frequence : double - charge : int
        `}` },
      { t: 'Les relations : lis les phrases de l\'énoncé', h: H`<ul><li>« naissent et meurent avec lui » → <b>composition</b> ◆ (1 processeur, 1 batterie).</li><li>« peut être branchée ou non », « vit sans lui » → <b>agrégation</b> ◇, multiplicité <code>0..1</code>.</li></ul>${D`
          Ordinateur ◆──1──▶ Processeur
                     ◆──1──▶ Batterie
                     ◇─0..1─▶ Souris
        `}` },
      { t: 'Chaque relation a son codage', h: H`<p>◆ : <code>new Processeur(…)</code> <b>dans</b> le constructeur de <code>Ordinateur</code>. ◇ : la souris arrive de l'extérieur par une méthode (<code>brancher(Souris s)</code>) et peut valoir <code>null</code>.</p>` },
      { t: 'Les méthodes délèguent', h: H`<p>« Quelle puissance ? » → c'est le processeur qui la connaît : <code>cpu.getFrequence()</code>. « Travailler » → la batterie se décharge : <code>batterie.utiliser(…)</code>.</p>` },
      { t: 'Navigation dans les deux sens', h: H`<p>Pour que le processeur connaisse son ordinateur, il lui faut un attribut <code>Ordinateur</code>. Qui peut le lui donner ? L'ordinateur, au moment où il le crée : <code>new Processeur(…, this)</code>.</p>` }
    ],
    rappel: [
      ['Composition ◆ ou agrégation ◇ : laquelle a des cycles de vie liés ?', 'La <b>composition</b> ◆ : la partie est créée et détruite avec le tout.'],
      ['Comment se code une composition ? une agrégation ?', 'Composition : la partie est créée <b>dans le constructeur</b> (<code>new</code>). Agrégation : elle est <b>reçue en paramètre</b>.'],
      ['Comment un objet contenu peut-il connaître son conteneur ?', 'Le conteneur se passe lui-même : <code>new Partie(this)</code>.']
    ],
    parties: [
      {
        t: 'I. Les classes',
        intro: H`${D`
          ┌──────────────┐ ◆ 1  ┌───────────────┐
          │  Ordinateur  │─────▶│  Processeur   │  nom, frequence (GHz)
          │ - marque     │      └───────────────┘
          │              │ ◆ 1  ┌───────────────┐
          │              │─────▶│   Batterie    │  capacite (mAh), charge (%)
          │              │      └───────────────┘
          │              │ ◇ 0..1 ┌─────────────┐
          │              │───────▶│   Souris    │  modele
          └──────────────┘        └─────────────┘
        `}`,
        etapes: [
          {
            q: H`<p>Écris <code>Processeur</code>, <code>Batterie</code> et <code>Souris</code>, avec attributs privés, un constructeur complet, des <code>get</code> et un <code>toString()</code>. <code>Batterie</code> démarre à 100 % de charge.</p>`,
            sol: H`${J`
              public class Processeur {
                  private String nom;
                  private double frequence;
                  public Processeur(String nom, double frequence) { this.nom = nom; this.frequence = frequence; }
                  public double getFrequence() { return frequence; }
                  public String toString() { return nom + " " + frequence + " GHz"; }
              }

              public class Batterie {
                  private int capacite;
                  private int charge = 100;
                  public Batterie(int capacite) { this.capacite = capacite; }
                  public int getCharge() { return charge; }
                  public void utiliser(int pourcent) { charge = Math.max(0, charge - pourcent); }
                  public String toString() { return capacite + " mAh (" + charge + " %)"; }
              }

              public class Souris {
                  private String modele;
                  public Souris(String modele) { this.modele = modele; }
                  public String toString() { return modele; }
              }
            `}<p>Chaque classe <code>public</code> dans son propre fichier.</p>`
          },
          {
            q: H`<p>Écris <code>Ordinateur</code>. Le constructeur reçoit la marque, le nom et la fréquence du processeur, la capacité de la batterie : il <b>crée lui-même</b> le processeur et la batterie. La souris est <code>null</code> au départ. Ajoute <code>brancher(Souris s)</code>, <code>debrancher()</code> et <code>toString()</code>.</p>`,
            sol: H`${J`
              public class Ordinateur {
                  private String marque;
                  private Processeur cpu;     // composition
                  private Batterie batterie;  // composition
                  private Souris souris;      // agrégation (peut être null)

                  public Ordinateur(String marque, String nomCpu, double ghz, int mAh) {
                      this.marque = marque;
                      this.cpu = new Processeur(nomCpu, ghz);   // créé ici
                      this.batterie = new Batterie(mAh);        // créé ici
                  }
                  public void brancher(Souris s) { souris = s; }   // reçue de l'extérieur
                  public void debrancher()       { souris = null; }

                  public String toString() {
                      return marque + " [" + cpu + ", " + batterie + ", souris : "
                           + (souris == null ? "aucune" : souris) + "]";
                  }
              }
            `}<p>La différence de codage est là : <code>new</code> <b>dans</b> le constructeur pour la composition, référence <b>reçue</b> pour l'agrégation.</p>`
          },
          {
            q: H`<p>Dans <code>TestOrdinateur</code> : crée une souris <code>s</code>, deux ordinateurs <code>pc1</code> et <code>pc2</code>. Branche <code>s</code> sur <code>pc1</code>, puis débranche-la et branche-la sur <code>pc2</code>. Puis fais <code>pc1 = null;</code>. Qu'arrive-t-il au processeur de <code>pc1</code> ? et à la souris ?</p>`,
            sol: H`<p>Plus aucune variable ne désigne l'ancien <code>pc1</code> : il devient récupérable par le <b>Garbage Collector</b>, et son processeur et sa batterie aussi (personne d'autre ne les connaît). La souris, elle, continue d'exister : <code>s</code> et <code>pc2</code> la référencent. C'est exactement la différence composition / agrégation.</p>`
          }
        ]
      },
      {
        t: 'II. Messages entre objets',
        etapes: [
          {
            q: H`<p>Ajoute à <code>Ordinateur</code> la méthode <code>double quellePuissance()</code> qui renvoie la fréquence de son processeur, et <code>void travailler(int heures)</code> qui consomme 15 % de batterie par heure.</p>`,
            sol: H`${J`
              public double quellePuissance() { return cpu.getFrequence(); }
              public void travailler(int heures) { batterie.utiliser(15 * heures); }
            `}<p>L'ordinateur <b>délègue</b> : il envoie un message à sa partie au lieu de faire le travail lui-même.</p>`
          },
          {
            q: H`<p>Après 500 cycles de charge, la batterie est usée. Ajoute <code>void changerBatterie(int mAh)</code> qui remplace la batterie par une nouvelle. Pourquoi ne pas recevoir une <code>Batterie</code> déjà créée en paramètre ?</p>`,
            sol: H`${J`
              public void changerBatterie(int mAh) {
                  batterie = new Batterie(mAh);   // l'ancienne n'est plus référencée -> GC
              }
            `}<p>Pour rester une composition : si on recevait une batterie de l'extérieur, quelqu'un d'autre pourrait garder sa référence et la manipuler. En la créant ici, l'ordinateur est le seul à la connaître.</p>`
          },
          {
            q: H`<p><b>Navigation dans les deux sens :</b> le processeur doit pouvoir dire dans quel ordinateur il est (<code>getOrdinateur()</code>). Modifie les deux constructeurs. Teste avec <code>pc2.getCpu().getOrdinateur()</code>.</p>`,
            indice: H`<p>Au moment où l'ordinateur crée son processeur, il peut lui passer <code>this</code>.</p>`,
            sol: H`${J`
              // Processeur
              private Ordinateur ordi;
              public Processeur(String nom, double frequence, Ordinateur ordi) {
                  this.nom = nom; this.frequence = frequence; this.ordi = ordi;
              }
              public Ordinateur getOrdinateur() { return ordi; }

              // Ordinateur, dans le constructeur
              this.cpu = new Processeur(nomCpu, ghz, this);   // "this" = l'ordinateur en cours de création
            `}<p><code>pc2.getCpu().getOrdinateur() == pc2</code> donne <code>true</code> : les deux objets se connaissent mutuellement.</p>`
          }
        ]
      }
    ],
    retenir: [
      'Composition ◆ : <code>new</code> dans le constructeur du tout ; la partie disparaît avec lui.',
      'Agrégation ◇ : référence reçue de l\'extérieur (méthode ou constructeur) ; la partie survit.',
      'Navigation bidirectionnelle : passer <code>this</code> à la partie.'
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    id: 'static-chaines',
    niveau: 2,
    titre: 'Billets numérotés : static, chaînes, tableaux d\'objets',
    sujet: 'Une billetterie de car : chaque billet reçoit un numéro automatique, on découpe une ligne « ville;ville;prix », on construit un récapitulatif avec StringBuffer.',
    duree: '45 min',
    notions: ['ch03-14', 'ch03-15', 'ch03-13', 'ch03-16'],
    fichiers: ['Billet.java', 'Billetterie.java'],
    demarche: [
      { t: 'Propre à chaque billet, ou commun à tous ?', h: H`<p>Trie les données : départ, arrivée, prix, numéro → <b>une valeur par billet</b> (attributs normaux). Le nombre de billets créés, les frais de réservation → <b>une seule valeur pour toute la classe</b> (<code>static</code>).</p>${D`
          Billet
          - nbBillets : int  (static, souligné en UML)
          + FRAIS_RESERVATION : double = 5  (static final)
          - numero : int
          - depart, arrivee : String
          - prix : double
        `}` },
      { t: 'Le numéro automatique', h: H`<p>Dans le constructeur : on augmente le compteur commun, puis on recopie sa valeur dans le numéro du billet. Dessine la zone <code>static</code> (un seul compteur) et trois billets à côté.</p>` },
      { t: 'Découper une ligne de texte', h: H`<p>Repère le séparateur (<code>;</code>) et le nombre de morceaux (3). Chaque <code>nextToken()</code> donne le morceau suivant, sous forme de <code>String</code> : le prix doit être converti.</p>` },
      { t: 'Tableau d\'objets : dessine les null', h: H`<p><code>new Billet[4]</code> = 4 cases vides (<code>null</code>). Avant d'appeler une méthode sur une case, demande-toi : y a-t-il un objet dedans ?</p>` }
    ],
    rappel: [
      ['Combien d\'exemplaires d\'un attribut <code>static</code> existe-t-il ?', 'Un seul pour toute la classe, partagé par tous les objets.'],
      ['Pourquoi <code>s1 == s2</code> est dangereux sur des <code>String</code> ?', 'Il compare les références. Pour le texte, utiliser <code>s1.equals(s2)</code>.'],
      ['Que contient <code>new Billet[3]</code> ?', 'Trois cases à <code>null</code>, aucun billet.']
    ],
    parties: [
      {
        t: 'I. Un compteur partagé',
        etapes: [
          {
            q: H`<p>Écris <code>Billet</code> avec <code>depart</code>, <code>arrivee</code> (String), <code>prix</code> (double) et <code>numero</code> (int). Un attribut <code>private static int nbBillets</code> compte les billets créés : chaque nouveau billet prend le numéro suivant (1, 2, 3…).</p>`,
            sol: H`${J`
              public class Billet {
                  private static int nbBillets = 0;   // un seul pour toute la classe
                  private int numero;                 // un par billet
                  private String depart, arrivee;
                  private double prix;

                  public Billet(String depart, String arrivee, double prix) {
                      nbBillets++;
                      this.numero = nbBillets;
                      this.depart = depart; this.arrivee = arrivee; this.prix = prix;
                  }
                  public static int getNbBillets() { return nbBillets; }
                  public String toString() { return "#" + numero + " " + depart + " → " + arrivee + " : " + prix + " DH"; }
              }
            `}`
          },
          {
            q: H`<p>Crée trois billets et affiche-les, puis <code>Billet.getNbBillets()</code>. Enlève ensuite <code>static</code> devant <code>nbBillets</code> et mets <code>getNbBillets()</code> en commentaire (sinon ça ne compile plus, on verra pourquoi à la question suivante). Que deviennent les numéros ? <strong>Pourquoi ?</strong></p>`,
            sol: H`<p>Avec <code>static</code> : numéros 1, 2, 3 et compteur = 3. Sans <code>static</code>, chaque billet a <b>son propre</b> compteur, qui part de 0 : tous les billets ont le numéro 1. (Et <code>getNbBillets()</code>, qui est <code>static</code>, ne peut plus lire <code>nbBillets</code> : c'est la question suivante.) Remets ensuite <code>static</code>.</p>`
          },
          {
            q: H`<p>Ajoute une constante <code>FRAIS_RESERVATION</code> de 5 DH, ajoutée au prix de chaque billet. Comment la déclarer ? Dans <code>getNbBillets()</code>, essaie d'afficher <code>numero</code>. <strong>Conclusion ?</strong></p>`,
            sol: H`<p><code>public static final double FRAIS_RESERVATION = 5;</code> : une seule valeur pour la classe, qui ne change jamais (MAJUSCULES par convention). Dans la méthode <code>static</code>, <code>numero</code> donne <i>non-static variable numero cannot be referenced from a static context</i> : la méthode est appelée sans objet, « le numéro de quel billet ? » n'a pas de réponse.</p>`
          }
        ]
      },
      {
        t: 'II. Chaînes de caractères',
        etapes: [
          {
            q: H`<p>Ajoute un constructeur <code>Billet(String ligne)</code> qui reçoit <code>"Agadir;Marrakech;120"</code> et la découpe avec <code>StringTokenizer</code>.</p>`,
            indice: H`<p><code>new StringTokenizer(ligne, ";")</code>, puis <code>nextToken()</code> trois fois. Le prix se convertit avec <code>Double.parseDouble</code>. Penser à <code>import java.util.StringTokenizer;</code>. Et <code>this(...)</code> pour réutiliser l'autre constructeur ?</p>`,
            sol: H`${J`
              import java.util.StringTokenizer;
              // ...
              public Billet(String ligne) {
                  this(new StringTokenizer(ligne, ";"));
              }
              private Billet(StringTokenizer st) {
                  this(st.nextToken(), st.nextToken(), Double.parseDouble(st.nextToken()));
              }
            `}<p>Version plus simple acceptée aussi : découper dans le constructeur et affecter les attributs (sans oublier d'incrémenter le compteur). L'astuce du constructeur privé évite de dupliquer le code de numérotation, car <code>this(...)</code> doit être la première instruction.</p>`
          },
          {
            q: H`<p>Teste : <code>String a = "Rabat"; String b = new String("Rabat");</code>. Affiche <code>a == b</code> et <code>a.equals(b)</code>. Puis écris une méthode <code>boolean memeTrajet(Billet autre)</code>. Quelle comparaison utiliser ?</p>`,
            sol: H`<p><code>a == b</code> : <code>false</code> (deux objets), <code>a.equals(b)</code> : <code>true</code> (même texte). Donc :</p>${J`
              public boolean memeTrajet(Billet autre) {
                  return depart.equals(autre.depart) && arrivee.equals(autre.arrivee);
              }
            `}`
          },
          {
            q: H`<p>Écris <code>String a = "Car"; a.toUpperCase(); System.out.println(a);</code>. Qu'affiche-t-on ? Corrige pour obtenir <code>CAR</code>. <strong>Pourquoi ?</strong></p>`,
            sol: H`<p><code>Car</code> : une <code>String</code> est <b>immuable</b>, <code>toUpperCase()</code> ne la modifie pas, elle renvoie une <b>nouvelle</b> chaîne. Correction : <code>a = a.toUpperCase();</code>.</p>`
          }
        ]
      },
      {
        t: 'III. Un tableau de billets',
        etapes: [
          {
            q: H`<p>Dans <code>Billetterie.main</code>, crée <code>Billet[] ventes = new Billet[4];</code> et remplis seulement les cases 0 et 1. Puis parcours tout le tableau et affiche chaque billet en appelant <code>toString()</code> explicitement. Que se passe-t-il ? Corrige.</p>`,
            sol: H`<p><code>NullPointerException</code> sur la case 2 : elle vaut <code>null</code>, il n'y a pas de billet. <code>new Billet[4]</code> crée 4 <b>cases de références</b>, pas 4 billets. Correction : tester <code>if (ventes[i] != null)</code> avant l'appel. (Avec <code>println(ventes[i])</code> sans <code>.toString()</code>, Java affiche <code>null</code> sans planter.)</p>`
          },
          {
            q: H`<p>Écris <code>static String recapitulatif(Billet[] t)</code> qui construit, avec un <code>StringBuffer</code>, un texte d'une ligne par billet, puis le total des prix. Pourquoi <code>StringBuffer</code> plutôt que <code>String</code> + <code>+=</code> dans la boucle ?</p>`,
            indice: H`<p>Il te faudra un <code>getPrix()</code> dans <code>Billet</code>. <code>sb.append(...)</code> ajoute à la fin, <code>sb.toString()</code> donne la chaîne finale.</p>`,
            sol: H`${J`
              static String recapitulatif(Billet[] t) {
                  StringBuffer sb = new StringBuffer();
                  double total = 0;
                  for (Billet b : t) {
                      if (b == null) continue;
                      sb.append(b).append("\n");
                      total += b.getPrix();
                  }
                  sb.append("Total : ").append(total).append(" DH");
                  return sb.toString();
              }
            `}<p>Avec <code>s += ...</code>, chaque tour crée une <b>nouvelle</b> <code>String</code> (immuable) et recopie tout le texte. <code>StringBuffer</code> se modifie sur place : beaucoup moins de copies.</p>`
          }
        ]
      }
    ],
    retenir: [
      '<code>static</code> : un attribut partagé (compteur), accessible par le nom de la classe ; une méthode <code>static</code> ne voit pas les attributs d\'instance.',
      '<code>String</code> est immuable : récupérer le résultat. Comparer avec <code>equals</code>. Construire en boucle avec <code>StringBuffer</code>.',
      'Un tableau d\'objets commence rempli de <code>null</code>.'
    ]
  },

  /* ------------------------------------------------ examen : static (Univ. Lorraine) */
  {
    id: 'examen-static',
    niveau: 2,
    titre: 'Question d\'examen : un compteur static',
    sujet: 'Une vraie question d\'examen (Université de Lorraine) : prédire ce qu\'affiche un programme qui utilise un attribut et des méthodes static.',
    duree: '20 min',
    notions: ['ch03-14', 'ch03-15', 'ch03-12'],
    fichiers: ['TestCounter.java'],
    captures: [{ src: 'img/enonces/web-examen-static.png', alt: 'Question 3 : classe Counter et TestCounter', source: 'Examen POO 2011-2012, Université de Lorraine (Nancy)', url: 'https://members.loria.fr/goster/files/teaching/oop/1112-exam-enonce.pdf' }],
    enonce: H`<p>Réponds d'abord <b>sur papier</b>, comme le jour de l'examen, sans compiler. Ensuite seulement, recopie le code et vérifie.</p>`,
    demarche: [
      { t: 'Repère tout ce qui est static', h: H`<p>Entoure chaque mot <code>static</code>. L'attribut <code>counter</code> : combien d'exemplaires existe-t-il, une par objet ou un seul pour la classe ?</p>` },
      { t: 'Les lignes « suspectes » compilent-elles ?', h: H`<p>Les réponses proposent des erreurs aux lignes 2, 5, 8, 15, 17. Pour chacune, demande-toi : une méthode <code>static</code> peut-elle lire un attribut <code>static</code> privé de <b>sa propre</b> classe ? Peut-on appeler une méthode <code>static</code> à travers un objet (<code>c1.increment()</code>) ?</p>` },
      { t: 'Suis l\'exécution ligne par ligne', h: H`<p>Dessine une seule case <code>counter</code> (zone static) et deux objets <code>c1</code>, <code>c2</code> à côté. Fais avancer la valeur à chaque appel.</p>` }
    ],
    rappel: [
      ['Un attribut <code>static</code> appartient à…', 'La <b>classe</b> : un seul exemplaire, partagé par tous les objets.'],
      ['<code>private</code> interdit l\'accès depuis…', 'L\'<b>extérieur de la classe</b>. Dans la classe elle-même, tout est accessible.']
    ],
    parties: [
      {
        t: 'I. La question d\'examen',
        etapes: [
          { q: H`<p>Coche la bonne réponse dans la capture ci-dessus, et justifie en deux phrases.</p>`,
            sol: H`<p><b>« Ce code compile et le programme affiche : 2 ».</b></p><p>Aucune erreur : <code>increment()</code> et <code>getValue()</code> sont dans la classe <code>Counter</code>, elles ont le droit de lire <code>counter</code> même s'il est <code>private</code>. Et <code>c1.increment()</code> est accepté : Java l'appelle comme <code>Counter.increment()</code>. Comme <code>counter</code> est <code>static</code>, il n'y en a qu'<b>un</b> : il passe à 1 puis à 2, quel que soit l'objet utilisé pour l'appel.</p>` },
          { q: H`<p>Recopie le code et compile avec <code>javac -Xlint TestCounter.java</code>. Quel avertissement obtiens-tu ? Que te conseille-t-il ?</p>`,
            sol: H`${O`
              warning: [static] static method should be qualified by type name, Counter, instead of by an expression
                  c1.increment();
            `}<p>Ce n'est pas une erreur, mais Java conseille d'écrire <code>Counter.increment()</code> : appeler une méthode <code>static</code> à travers un objet fait croire, à tort, qu'elle concerne cet objet.</p>` }
        ]
      },
      {
        t: 'II. Variantes à prédire (puis vérifier)',
        etapes: [
          { q: H`<p>On enlève <code>static</code> devant l'attribut <code>counter</code> (et seulement là). Que se passe-t-il ?</p>`,
            sol: H`<p><b>Erreur de compilation</b> aux lignes 5 et 8 : <i>non-static variable counter cannot be referenced from a static context</i>. Les méthodes sont encore <code>static</code> : elles n'ont pas d'objet, donc pas de <code>counter</code> à lire.</p>` },
          { q: H`<p>On enlève <code>static</code> partout (attribut et deux méthodes). Qu'affiche le programme maintenant ?</p>`,
            sol: H`<p><b>1</b>. Chaque objet a maintenant son propre <code>counter</code>. <code>c2</code> n'a été incrémenté qu'une fois ; l'incrément de <code>c1</code> concerne un autre compteur.</p>` },
          { q: H`<p>Retour au code d'origine. On ajoute <code>System.out.println(Counter.counter);</code> dans <code>main</code>. Compile-t-il ?</p>`,
            sol: H`<p>Non : <i>counter has private access in Counter</i>. <code>TestCounter</code> est une autre classe, <code>private</code> lui interdit l'accès, même pour un attribut <code>static</code>. Il faut passer par <code>Counter.getValue()</code>.</p>` }
        ]
      }
    ],
    retenir: [
      'Un attribut <code>static</code> existe en un seul exemplaire : tous les objets le partagent.',
      'Une méthode <code>static</code> ne peut pas lire un attribut d\'instance, mais peut lire un attribut <code>static</code>, même <code>private</code>, de sa classe.',
      'On appelle une méthode <code>static</code> par le nom de la classe, pas par un objet.'
    ]
  },

  /* ------------------------------------------------ Personne (Univ. Paris 13) */
  {
    id: 'personne',
    niveau: 2,
    titre: 'D\'un texte à une classe : Personne',
    sujet: 'Un énoncé de TD (Université Paris 13) qui décrit une classe en français. Tu le traduis en diagramme UML, puis en Java.',
    duree: '45 min',
    notions: ['ch03-01', 'ch03-12', 'ch03-14', 'ch03-07'],
    fichiers: ['Personne.java', 'TestPersonne.java'],
    captures: [{ src: 'img/enonces/web-personne.png', alt: 'Énoncé : propriétés de la classe Personne', source: 'TD2 Diagramme de classes, P. Gérard, Université Paris 13', url: 'https://rayaneca.github.io/rayane.github.io/gl/uml-corr02.pdf' }],
    enonce: H`<p>L'énoncé demande trois diagrammes, de plus en plus complets. Ici, tu fais les trois, puis tu écris le code Java de la version finale. Pour la date de naissance, une simple année (<code>int</code>) suffit.</p>`,
    demarche: [
      { t: 'Souligne les données et les actions', h: H`<p>Données (deviendront des attributs) : nom, prénom, sexe, âge, salaire, autres revenus. Actions (deviendront des méthodes) : calculer les revenus, calculer les charges, accéder au nom, prénom, âge, changer le prénom.</p>` },
      { t: 'Choisis les types et la visibilité', h: H`<p>L'énoncé impose : attributs <b>privés</b>, revenus en <code>float</code>. Le sexe ? Un <code>char</code> suffit. « Accessibles par des opérations publiques » = des <code>get</code> publics.</p>` },
      { t: 'Les 20 % et 15 % : quel genre d\'attribut ?', h: H`<p>Ce coefficient est-il différent pour chaque personne ? Peut-il changer ? → une valeur unique pour toute la classe et qui ne change jamais : <code>static final</code>, soulignée en UML.</p>` },
      { t: 'L\'âge : stocké ou calculé ?', h: H`<p>Si on stocke l'âge, il devient faux chaque année. Si on stocke l'année de naissance, on peut le calculer. C'est un <b>attribut calculé</b> (noté <code>/age</code> en UML).</p>` },
      { t: 'Le décès', h: H`<p>« Le calcul des charges ne se fait pas de la même manière » : il faut savoir si la personne est décédée (un <code>boolean</code>), et <code>calculerCharges()</code> teste ce booléen. L'énoncé ne dit pas comment : choisis une règle et écris-la en commentaire.</p>` }
    ],
    rappel: [
      ['Que signifie un attribut souligné en UML ?', 'Un attribut de <b>classe</b> (<code>static</code>).'],
      ['Comment écrire une constante de classe en Java ?', '<code>static final</code>, nom en MAJUSCULES.']
    ],
    parties: [
      {
        t: 'I. Les diagrammes',
        etapes: [
          { q: H`<p>Fais les trois diagrammes demandés par l'énoncé (version 1, enrichie, enrichie encore).</p>`,
            sol: H`${D`
              ┌─────────────────────────────────────────┐
              │ Personne                                │
              ├─────────────────────────────────────────┤
              │ - nom : String                          │
              │ - prenom : String                       │
              │ - sexe : char                           │
              │ - anneeNaissance : int                  │
              │ - /age : int            (calculé)       │
              │ - salaire : float                       │
              │ - autresRevenus : float                 │
              │ - COEF_SALAIRE : float = 0.20 (souligné)│
              │ - COEF_AUTRES : float = 0.15  (souligné)│
              │ - decede : boolean                      │
              ├─────────────────────────────────────────┤
              │ + Personne(nom : String, annee : int)   │
              │ + getNom() : String                     │
              │ + getPrenom() : String                  │
              │ + setPrenom(p : String) : void          │
              │ + getAge(anneeActuelle : int) : int     │
              │ + calculerRevenus() : float             │
              │ + calculerCharges() : float             │
              │ + deceder() : void                      │
              └─────────────────────────────────────────┘
            `}<p>Version 1 : sans les coefficients, le décès ni le constructeur. Version 2 : + salaire, autres revenus, coefficients. Version 3 : + constructeur, <code>setPrenom</code>, <code>decede</code>.</p>` }
        ]
      },
      {
        t: 'II. Le code',
        etapes: [
          { q: H`<p>Écris la classe <code>Personne</code> complète.</p>`,
            indice: H`<p>Pour le prénom : il n'est pas donné à la création, donc il vaut <code>null</code> jusqu'au premier <code>setPrenom</code>.</p>`,
            sol: H`${J`
              public class Personne {
                  private static final float COEF_SALAIRE = 0.20f;   // fixe, commun à tous
                  private static final float COEF_AUTRES  = 0.15f;
                  private String nom;
                  private String prenom;
                  private char sexe;
                  private int anneeNaissance;
                  private float salaire;
                  private float autresRevenus;
                  private boolean decede = false;

                  public Personne(String nom, int anneeNaissance) {
                      this.nom = nom;
                      this.anneeNaissance = anneeNaissance;
                  }
                  public String getNom()    { return nom; }
                  public String getPrenom() { return prenom; }
                  public void setPrenom(String prenom) { this.prenom = prenom; }
                  public int getAge(int anneeActuelle) { return anneeActuelle - anneeNaissance; }
                  public void setRevenus(float salaire, float autres) { this.salaire = salaire; this.autresRevenus = autres; }
                  public void deceder() { decede = true; }

                  public float calculerRevenus() { return salaire + autresRevenus; }
                  public float calculerCharges() {
                      if (decede) return 0;     // règle choisie : plus de charges après le décès
                      return salaire * COEF_SALAIRE + autresRevenus * COEF_AUTRES;
                  }
              }
            `}<p>Le <code>f</code> de <code>0.20f</code> : sans lui, <code>0.20</code> est un <code>double</code>, qu'on ne peut pas ranger dans un <code>float</code> sans cast.</p>` },
          { q: H`<p>Dans <code>TestPersonne</code> : une personne née en 1990, prénom Nadia, salaire 10 000, autres revenus 2 000. Affiche son âge en 2026, ses revenus et ses charges, puis ses charges après décès.</p>`,
            sol: H`<p>Voir « Le programme complet et sa sortie ».</p>` },
          { q: H`<p>Pourquoi l'énoncé dit-il « un objet peut être créé à partir du nom et de la date de naissance », et pas de l'âge ?</p>`,
            sol: H`<p>Parce que l'âge <b>change</b> avec le temps, alors que la date de naissance est fixe. On stocke ce qui ne change pas, et on calcule le reste. C'est le sens du <code>/</code> en UML.</p>` }
        ]
      }
    ],
    resultat: H`${J`
      public class TestPersonne {
          public static void main(String[] args) {
              Personne p = new Personne("Alaoui", 1990);
              p.setPrenom("Nadia");
              p.setRevenus(10000, 2000);
              System.out.println(p.getPrenom() + " " + p.getNom() + ", " + p.getAge(2026) + " ans");
              System.out.println("Revenus : " + p.calculerRevenus() + ", charges : " + p.calculerCharges());
              p.deceder();
              System.out.println("Charges après décès : " + p.calculerCharges());
          }
      }
    `}${O`
      Nadia Alaoui, 36 ans
      Revenus : 12000.0, charges : 2300.0
      Charges après décès : 0.0
    `}`,
    retenir: [
      'Énoncé en français → noms = attributs ou classes, verbes = méthodes.',
      'Une valeur commune et fixe = <code>static final</code>. Une valeur qui se déduit = attribut calculé (méthode).'
    ]
  },

  /* ------------------------------------------------ Aéroport (IUT Bordeaux) */
  {
    id: 'aeroport',
    niveau: 2,
    titre: 'Du diagramme au code : Aéroport',
    sujet: 'Un diagramme de classe d\'un TD de l\'IUT de Bordeaux, avec des notations UML que tu dois savoir lire : identifiant, attribut de classe, attribut calculé.',
    duree: '35 min',
    notions: ['ch03-01', 'ch03-14', 'ch03-07', 'ch03-12'],
    fichiers: ['Aeroport.java', 'TestAeroport.java'],
    captures: [{ src: 'img/enonces/web-aeroport.png', alt: 'Diagramme de la classe Aeroport', source: 'TD5 Conception Objet, IUT de Bordeaux (2018-2019)', url: 'https://www.labri.fr/perso/johnen/pdf/IUT-Bordeaux/OMGL2/td5-18.pdf' }],
    enonce: H`<p>Écris la classe Java qui correspond <b>exactement</b> à ce diagramme. Comme il n'y a pas encore de classe <code>Vol</code>, un aéroport garde la liste des destinations de ses vols au départ (tableau de 20 <code>String</code> au plus).</p>`,
    demarche: [
      { t: 'Décode chaque symbole', h: H`<ul><li><code>-</code> / <code>+</code> : <code>private</code> / <code>public</code>.</li><li><code>&lt;&lt;id&gt;&gt;</code> : identifiant, deux aéroports n'ont jamais le même code.</li><li><b>Souligné</b> : attribut de classe (<code>static</code>).</li><li><code>/</code> devant un nom : attribut <b>calculé</b>, il ne se stocke pas.</li></ul>` },
      { t: 'NB_AEROPORTS = 0 : constante ou compteur ?', h: H`<p>Le nom en majuscules fait penser à une constante… mais un nombre d'aéroports doit <b>augmenter</b> à chaque création. Donc <code>static</code> sans <code>final</code>, et le constructeur l'incrémente.</p>` },
      { t: 'L\'attribut calculé', h: H`<p>Pas d'attribut <code>nbVolsPartants</code> : une méthode <code>getNbVolsPartants()</code> calcule la valeur à partir des destinations enregistrées.</p>` }
    ],
    rappel: [
      ['Où incrémente-t-on un compteur d\'objets ?', 'Dans le <b>constructeur</b>, sur un attribut <code>static</code>.'],
      ['Que signifie <code>+Aeroport(code : String, …)</code> sans type de retour ?', 'C\'est un <b>constructeur</b> public.']
    ],
    parties: [
      {
        t: 'I. Lire le diagramme',
        etapes: [
          { q: H`<p>Réponds à la question 1 du TD : pour chaque ligne du diagramme, indique sa visibilité, son type, et si c'est un attribut normal, de classe, calculé, ou une méthode.</p>`,
            sol: H`<ul><li><code>codeIATA</code>, <code>nomAeroport</code>, <code>pays</code> : attributs privés, <code>String</code>. <code>codeIATA</code> est l'identifiant.</li><li><code>NB_AEROPORTS</code> : attribut <b>de classe</b> privé, <code>int</code>, valeur initiale 0.</li><li><code>/nbVolsPartants</code> : attribut <b>calculé</b> privé, <code>int</code>.</li><li><code>+Aeroport(…)</code> : constructeur public à 3 paramètres.</li></ul>` }
        ]
      },
      {
        t: 'II. Le code',
        etapes: [
          { q: H`<p>Écris <code>Aeroport</code> : attributs, constructeur, <code>getNbAeroports()</code> (static), <code>ajouterVolPartant(String destination)</code>, <code>getNbVolsPartants()</code> et <code>toString()</code> : <code>AGA - Al Massira (Maroc), 2 vol(s) au départ</code>.</p>`,
            sol: H`${J`
              public class Aeroport {
                  private static int NB_AEROPORTS = 0;     // souligné = attribut de classe
                  private String codeIATA;                 // <<id>> : identifiant unique
                  private String nomAeroport;
                  private String pays;
                  private String[] destinations = new String[20];   // vols au départ
                  private int nbDestinations = 0;

                  public Aeroport(String code, String nom, String pays) {
                      this.codeIATA = code;
                      this.nomAeroport = nom;
                      this.pays = pays;
                      NB_AEROPORTS++;
                  }
                  public static int getNbAeroports() { return NB_AEROPORTS; }

                  public void ajouterVolPartant(String destination) {
                      if (nbDestinations < destinations.length) {
                          destinations[nbDestinations] = destination;
                          nbDestinations++;
                      }
                  }
                  // « / » = attribut calculé : pas stocké, on le calcule quand on le demande
                  public int getNbVolsPartants() { return nbDestinations; }

                  public String toString() {
                      return codeIATA + " - " + nomAeroport + " (" + pays + "), " + getNbVolsPartants() + " vol(s) au départ";
                  }
              }
            `}` },
          { q: H`<p>Teste avec deux aéroports (AGA et CMN) ; ajoute deux vols à AGA. Affiche les deux, puis le nombre d'aéroports créés.</p>`,
            sol: H`<p>Voir « Le programme complet et sa sortie ».</p>` },
          { q: H`<p>Le diagramme écrit <code>NB_AEROPORTS</code> en majuscules. Si tu étais le concepteur, quel nom choisirais-tu, et pourquoi ?</p>`,
            sol: H`<p><code>nbAeroports</code> : en Java, les MAJUSCULES sont réservées aux <b>constantes</b> (<code>static final</code>). Un compteur change, ce n'est pas une constante. Un diagramme peut contenir des maladresses : il faut savoir les repérer.</p>` }
        ]
      }
    ],
    resultat: H`${J`
      public class TestAeroport {
          public static void main(String[] args) {
              Aeroport aga = new Aeroport("AGA", "Al Massira", "Maroc");
              Aeroport cmn = new Aeroport("CMN", "Mohammed V", "Maroc");
              aga.ajouterVolPartant("CMN");
              aga.ajouterVolPartant("CDG");
              System.out.println(aga);
              System.out.println(cmn);
              System.out.println("Aéroports créés : " + Aeroport.getNbAeroports());
          }
      }
    `}${O`
      AGA - Al Massira (Maroc), 2 vol(s) au départ
      CMN - Mohammed V (Maroc), 0 vol(s) au départ
      Aéroports créés : 2
    `}`,
    retenir: [
      'Souligné = <code>static</code>. <code>/</code> = calculé par une méthode. <code>&lt;&lt;id&gt;&gt;</code> = identifiant.',
      'Un nom en MAJUSCULES annonce une constante : un compteur n\'en est pas une.'
    ]
  },

  /* ------------------------------------------------ Phrases → relations (Montpellier + Bordeaux) */
  {
    id: 'relations',
    niveau: 2,
    titre: 'Des phrases aux relations',
    sujet: 'Deux feuilles de TD (Université Montpellier 2, IUT de Bordeaux) : lire une phrase, trouver les classes et le bon type de relation, puis écrire le squelette Java.',
    duree: '45 min',
    notions: ['ch03-11', 'ch03-16', 'ch03-01'],
    fichiers: ['Relations.java'],
    captures: [
      { src: 'img/enonces/web-relations.png', alt: 'Feuille de TD : identifier les objets et leurs relations', source: 'TD1 UML, A.-D. Seriai, Université Montpellier 2', url: 'https://www.lirmm.fr/~seriai/uploads/Enseignement/TD1.pdf' },
      { src: 'img/enonces/web-agregation.png', alt: 'Agrégation et composition : deux diagrammes', source: 'TD5 Conception Objet, IUT de Bordeaux', url: 'https://www.labri.fr/perso/johnen/pdf/IUT-Bordeaux/OMGL2/td5-18.pdf' }
    ],
    enonce: H`<p>On ne fait que les situations utiles au chapitre 03. « Généralisation » (« est un ») sera vue au chapitre 04 : pour l'instant, sache juste la reconnaître.</p>`,
    demarche: [
      { t: 'Une méthode pour chaque phrase', h: H`<ol><li>Souligne les <b>noms</b> : candidats classes.</li><li>Un nom qui n'est qu'une valeur (abscisse, nom…) = attribut.</li><li>Le <b>verbe</b> entre deux classes = la relation.</li></ol>` },
      { t: 'Quel losange ?', h: H`<ul><li>« est constitué de », « est composé de », la partie meurt avec le tout → <b>composition</b> ◆.</li><li>« possède », « contient », mais la partie peut exister seule ou changer de tout → <b>agrégation</b> ◇.</li><li>« utilise », « emprunte », « est fait par » → <b>association</b> simple.</li><li>« est un », « est une sorte de » → <b>généralisation</b> (chapitre 04).</li></ul>` },
      { t: 'Du diagramme au squelette Java', h: H`<p>Relation vers 1 objet → un attribut du type de l'autre classe. Vers plusieurs → un tableau + un compteur. Composition → <code>new</code> dans le tout. Agrégation / association → l'objet arrive de l'extérieur.</p>` }
    ],
    rappel: [
      ['Losange plein ou vide pour la composition ?', '<b>Plein</b> ◆. Vide ◇ = agrégation.'],
      ['Que vaut une case d\'un tableau d\'objets juste après <code>new</code> ?', '<code>null</code>.']
    ],
    parties: [
      {
        t: 'I. Lire les phrases (Montpellier)',
        etapes: [
          { q: H`<p>Exercice 2 : classe les 8 relations en généralisation, instanciation, agrégation/composition ou association (le TD dit « lien »).</p>`,
            sol: H`<ol><li>Pays – capitale : <b>composition</b> (une capitale appartient à un seul pays).</li><li>Philosophe – fourchette : <b>association</b> (il l'utilise).</li><li>Joueur – avant, demi, arrière : <b>généralisation</b> (un avant <i>est un</i> joueur).</li><li>Équipe – 8 avants, 2 demis, 5 arrières : <b>agrégation</b> (un joueur peut changer d'équipe).</li><li>Dédé – simulateur : <b>association</b>.</li><li>Java, C++, Eiffel – langages objet : <b>instanciation</b> (Java <i>est un exemple de</i> langage objet : un objet de la classe).</li><li>Tour Eiffel – étages, boulons : <b>composition</b>.</li><li>Agrégation – examen : <b>association</b>, c'est un jeu de mots du prof !</li></ol><p>Les cas 1, 4 et 7 peuvent se discuter (agrégation ou composition) : ce qui compte, c'est ton argument sur le cycle de vie.</p>` },
          { q: H`<p>Exercice 1, situations 2, 3 et 5 : dessine le diagramme de classes (classes, attributs utiles, relations, multiplicités).</p>`,
            sol: H`${D`
              2.  Polygone ◆──── 3..* ───▶ Sommet (abscisse, ordonnee)

              3.  Mediatheque ◆── * ──▶ Media ── 0..1 emprunteur ──▶ Abonne
                  Mediatheque ◇── * ──────────────────────────────▶ Abonne

              5.  Galerie ◇── * ──▶ Oeuvre ── 1..* ──▶ Createur
                                     │ ── * ─────▶ Theme
                                     └── 0..1 acheteur ──▶ Client ◀── * ── Galerie (accueille)
            `}<p>On appelle la classe <code>Sommet</code> plutôt que <code>Point</code> pour ne pas la confondre avec celle de ton TP.</p>` }
        ]
      },
      {
        t: 'II. Lire les losanges (Bordeaux)',
        etapes: [
          { q: H`<p>Questions 1 et 2 de la seconde capture : différence entre les trois sortes d'association, et type de chaque lien des deux diagrammes.</p>`,
            sol: H`<ul><li><b>Association</b> : deux classes liées, cycles de vie indépendants. <b>Agrégation</b> ◇ : relation « tout / partie », la partie peut exister sans le tout. <b>Composition</b> ◆ : « tout / partie » forte, la partie naît et meurt avec le tout, et n'appartient qu'à un seul tout.</li><li>Équipe ◇ Joueur : <b>agrégation</b> (un joueur appartient à 0 ou 1 équipe, il existe sans elle).</li><li>Voiture ◆ Pièce détachée : <b>composition</b> (une pièce montée appartient à 0..1 voiture).</li><li>Voiture — Personne (propriétaire) : <b>association</b> simple, plusieurs à plusieurs.</li></ul>` }
        ]
      },
      {
        t: 'III. Le squelette Java',
        etapes: [
          { q: H`<p>Écris le squelette Java des situations 2 et 3 (attributs + constructeurs + une méthode qui crée le lien). Compile-le.</p>`,
            sol: H`${J`
              // 2. Un polygone est constitué de sommets : composition
              class Sommet {
                  private double abscisse, ordonnee;
                  Sommet(double x, double y) { abscisse = x; ordonnee = y; }
              }
              class Polygone {
                  private Sommet[] sommets;
                  Polygone(double[] xs, double[] ys) {
                      sommets = new Sommet[xs.length];
                      for (int i = 0; i < xs.length; i++)
                          sommets[i] = new Sommet(xs[i], ys[i]);    // créés par le polygone
                  }
              }

              // 3. Une médiathèque possède des médias, empruntables par ses abonnés
              class Abonne {
                  private String nom;
                  Abonne(String nom) { this.nom = nom; }
              }
              class Media {
                  private String titre;
                  private Abonne emprunteur;            // association 0..1 (null = disponible)
                  Media(String titre) { this.titre = titre; }
                  boolean emprunter(Abonne a) {
                      if (emprunteur != null) return false;
                      emprunteur = a;
                      return true;
                  }
              }
              class Mediatheque {
                  private Media[] medias = new Media[1000];   // composition
                  private int nbMedias = 0;
                  private Abonne[] abonnes = new Abonne[500]; // agrégation
                  private int nbAbonnes = 0;

                  void ajouterMedia(String titre) {          // le média est créé ici
                      medias[nbMedias] = new Media(titre);
                      nbMedias++;
                  }
                  void inscrire(Abonne a) {                  // l'abonné vient de l'extérieur
                      abonnes[nbAbonnes] = a;
                      nbAbonnes++;
                  }
              }
            `}` }
        ]
      }
    ],
    retenir: [
      'Phrase → noms (classes ou attributs) → verbe (relation) → losange selon le cycle de vie.',
      'Composition : créé dans le tout. Agrégation / association : reçu de l\'extérieur.'
    ]
  },

  /* ------------------------------------------------ Employé / Magasin (IUT Bordeaux) */
  {
    id: 'employe-magasin',
    niveau: 3,
    titre: 'Rôles et multiplicités : Employé et Magasin',
    sujet: 'Un diagramme de TD (IUT de Bordeaux) avec deux associations entre les mêmes classes, des rôles et des multiplicités. Tu écris les classes et tu gardes les liens cohérents dans les deux sens.',
    duree: '50 min',
    notions: ['ch03-11', 'ch03-10', 'ch03-16', 'ch03-12'],
    fichiers: ['Employe.java', 'Magasin.java', 'TestMagasin.java'],
    captures: [{ src: 'img/enonces/web-employe-magasin.png', alt: 'Diagramme Employé – Magasin', source: 'TD5 Conception Objet, IUT de Bordeaux (2018-2019)', url: 'https://www.labri.fr/perso/johnen/pdf/IUT-Bordeaux/OMGL2/td5-18.pdf' }],
    enonce: H`<p>Le TD demande seulement le squelette. Ici on va plus loin : un magasin peut <b>embaucher</b> un employé (au plus 30 employés, un employé ne travaille que dans un magasin) et <b>nommer un dirigeant</b> parmi ses employés. Les deux côtés de chaque lien doivent toujours être à jour.</p>`,
    demarche: [
      { t: 'Deux liens, pas un', h: H`<p>Il y a <b>deux</b> associations entre <code>Employe</code> et <code>Magasin</code> : « travaille dans » (rôles <i>MesEmployes</i> / <i>lieuTravail</i>) et « dirige » (rôles <i>dirigeant</i> / <i>de-ma-responsabilité</i>). Chacune donne des attributs des deux côtés.</p>` },
      { t: 'Lis chaque rôle depuis l\'autre classe', h: H`<p>Le rôle écrit près d'une classe est le nom de l'attribut <b>dans l'autre classe</b>. Ex. : <i>lieuTravail</i> est près de <code>Magasin</code> → c'est un attribut de <code>Employe</code>, de type <code>Magasin</code>, multiplicité 0..1.</p>${D`
          Employe : lieuTravail : Magasin (0..1), deMaResponsabilite : Magasin (0..1)
          Magasin : mesEmployes : Employe[*],     dirigeant : Employe (0..1)
        `}` },
      { t: 'Qui met à jour les deux côtés ?', h: H`<p>Si <code>Magasin.embaucher(e)</code> range <code>e</code> mais oublie de dire à <code>e</code> où il travaille, les deux objets se contredisent. Choisis <b>une</b> classe responsable (ici <code>Magasin</code>) : elle met à jour son côté <b>et</b> appelle une méthode de l'employé avec <code>this</code>.</p>` },
      { t: 'Les règles à vérifier', h: H`<p>Avant d'embaucher : le magasin est-il plein ? l'employé travaille-t-il déjà ailleurs ? Avant de nommer un dirigeant : y en avait-il un ? Il faut alors lui retirer ce rôle.</p>` }
    ],
    rappel: [
      ['Comment un objet se donne-t-il lui-même à un autre ?', 'En passant <code>this</code> en paramètre.'],
      ['Multiplicité <code>*</code> sans les collections ?', 'Un tableau (taille maximale choisie) + un compteur.']
    ],
    parties: [
      {
        t: 'I. Le squelette',
        etapes: [
          { q: H`<p>Question 1 du TD : écris les attributs des deux classes (sans les méthodes), avec les noms des rôles.</p>`,
            sol: H`${J`
              public class Employe {
                  private int numEmpl;                  // <<id>>
                  private String nomEmpl, adrEmpl, telEmpl, emailEmpl;
                  private Magasin lieuTravail;          // 0..1
                  private Magasin deMaResponsabilite;   // 0..1
              }
              public class Magasin {
                  private int numMag;                   // <<id>>
                  private String nomMag, adrMag;
                  private Employe[] mesEmployes = new Employe[30];   // *
                  private int nbEmployes = 0;
                  private Employe dirigeant;                         // 0..1
              }
            `}` }
        ]
      },
      {
        t: 'II. Les liens dans les deux sens',
        etapes: [
          { q: H`<p>Ajoute à <code>Employe</code> un constructeur <code>(num, nom)</code>, des méthodes <b>sans</b> <code>public</code> <code>setLieuTravail(Magasin)</code> et <code>setDeMaResponsabilite(Magasin)</code>, et <code>toString()</code> : <code>Hiba travaille à Souk Talborjt, dirige Souk Talborjt</code>. Pourquoi ne pas les mettre <code>public</code> ?</p>`,
            sol: H`${J`
              public Employe(int num, String nom) { numEmpl = num; nomEmpl = nom; }

              // appelées par Magasin, pour garder les deux côtés cohérents
              void setLieuTravail(Magasin m)        { lieuTravail = m; }
              void setDeMaResponsabilite(Magasin m) { deMaResponsabilite = m; }

              public Magasin getLieuTravail() { return lieuTravail; }
              public String getNom() { return nomEmpl; }
              public String toString() {
                  return nomEmpl + " travaille à " + (lieuTravail == null ? "aucun magasin" : lieuTravail.getNom())
                       + (deMaResponsabilite == null ? "" : ", dirige " + deMaResponsabilite.getNom());
              }
            `}<p>Sans mot-clé, la méthode n'est visible que des classes du même dossier (même <i>package</i>, chapitre 06). Ainsi, un programme extérieur ne peut pas modifier un seul côté du lien et créer une incohérence : il doit passer par <code>Magasin</code>.</p>` },
          { q: H`<p>Ajoute à <code>Magasin</code> : constructeur, <code>boolean embaucher(Employe e)</code>, <code>void nommerDirigeant(Employe e)</code>, <code>getNom()</code> et <code>toString()</code> (le nom, le nombre d'employés, le dirigeant, puis la liste).</p>`,
            sol: H`${J`
              public Magasin(int num, String nom, String adr) { numMag = num; nomMag = nom; adrMag = adr; }

              public boolean embaucher(Employe e) {
                  if (nbEmployes == mesEmployes.length || e.getLieuTravail() != null) return false;
                  mesEmployes[nbEmployes] = e;
                  nbEmployes++;
                  e.setLieuTravail(this);          // l'autre côté du lien
                  return true;
              }
              public void nommerDirigeant(Employe e) {
                  if (dirigeant != null) dirigeant.setDeMaResponsabilite(null);  // l'ancien n'est plus dirigeant
                  dirigeant = e;
                  e.setDeMaResponsabilite(this);
              }
              public String getNom() { return nomMag; }
              public String toString() {
                  String s = nomMag + " : " + nbEmployes + " employé(s), dirigeant : " + (dirigeant == null ? "aucun" : dirigeant.getNom());
                  for (int i = 0; i < nbEmployes; i++) s += "\n  - " + mesEmployes[i].getNom();
                  return s;
              }
            `}` },
          { q: H`<p>Teste : un magasin, deux employés Amine et Hiba, embauche des deux, tentative de réembaucher Amine (affiche le résultat), Hiba nommée dirigeante. Affiche le magasin et les deux employés.</p>`,
            sol: H`<p>Voir « Le programme complet et sa sortie ».</p>` },
          { q: H`<p>Le diagramme n'interdit pas qu'un dirigeant travaille dans un <b>autre</b> magasin que celui qu'il dirige. Ajoute la règle « un dirigeant doit être employé du magasin ». Où la mets-tu ?</p>`,
            sol: H`<p>Dans <code>nommerDirigeant</code>, en premier : <code>if (e.getLieuTravail() != this) return;</code> (ou renvoyer <code>false</code>). Ici, <code>!=</code> compare des <b>références</b> : on veut vraiment savoir si c'est <b>le même</b> magasin. Une règle métier que le diagramme ne montre pas se code dans la méthode qui crée le lien.</p>` }
        ]
      }
    ],
    resultat: H`${J`
      public class TestMagasin {
          public static void main(String[] args) {
              Magasin m = new Magasin(1, "Souk Talborjt", "Agadir");
              Employe a = new Employe(10, "Amine"), b = new Employe(11, "Hiba");
              m.embaucher(a);
              m.embaucher(b);
              System.out.println(m.embaucher(a));     // déjà embauché
              m.nommerDirigeant(b);
              System.out.println(m);
              System.out.println(a);
              System.out.println(b);
          }
      }
    `}${O`
      false
      Souk Talborjt : 2 employé(s), dirigeant : Hiba
        - Amine
        - Hiba
      Amine travaille à Souk Talborjt
      Hiba travaille à Souk Talborjt, dirige Souk Talborjt
    `}`,
    retenir: [
      'Un rôle UML devient le nom de l\'attribut dans la classe <b>opposée</b>.',
      'Lien bidirectionnel : une seule classe responsable met à jour les deux côtés (en passant <code>this</code>).'
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    id: 'club',
    niveau: 3,
    titre: 'Problème de synthèse : un club de sport',
    sujet: 'Un vrai problème comme en TP ou en examen : un texte, sans diagramme. À toi de trouver les classes, de dessiner le diagramme, puis de tout coder.',
    duree: '1 h 30',
    notions: ['ch03-01', 'ch03-07', 'ch03-11', 'ch03-12', 'ch03-14', 'ch03-16', 'ch03-10'],
    fichiers: ['Abonnement.java', 'Coach.java', 'Adherent.java', 'Club.java', 'TestClub.java'],
    enonce: H`<p>Un club de sport veut un petit programme pour gérer ses membres.</p>
      <p>Le club a un <b>nom</b> et peut avoir <b>au plus 50 adhérents</b>. C'est le club qui inscrit les adhérents.</p>
      <p>Chaque adhérent a un <b>nom</b>, un <b>âge</b> et un <b>numéro de carte</b> donné automatiquement à l'inscription (1, 2, 3…).</p>
      <p>Chaque adhérent possède <b>un abonnement</b>, créé en même temps que lui et qui n'existe pas sans lui. Un abonnement a un <b>type</b> (<code>"mensuel"</code> ou <code>"annuel"</code>) et un nombre de <b>séances restantes</b> : 10 pour un mensuel, 150 pour un annuel. Chaque venue au club utilise une séance ; à 0, l'adhérent ne peut plus s'entraîner.</p>
      <p>Un adhérent peut choisir <b>un coach</b> (ce n'est pas obligatoire). Un coach a un <b>nom</b> et une <b>spécialité</b>. Il existe indépendamment des adhérents et peut suivre <b>au plus 5 adhérents</b>. Quand un adhérent choisit un coach, le coach doit aussi l'enregistrer parmi ses élèves.</p>`,
    demarche: [
      { t: 'Souligne les noms : qui devient une classe ?', h: H`<p>Noms importants : club, adhérent, abonnement, coach, nom, âge, numéro, type, séances, spécialité.</p><p>Règle simple : si c'est <b>une seule valeur</b> (un texte, un nombre), c'est un <b>attribut</b>. Si ça a <b>ses propres données</b> et son propre comportement, c'est une <b>classe</b>.</p><p>→ 4 classes : <code>Club</code>, <code>Adherent</code>, <code>Abonnement</code>, <code>Coach</code>.</p>` },
      { t: 'Remplis les attributs de chaque classe', h: H`${D`
          ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
          │ Club             │ │ Adherent         │ │ Abonnement       │ │ Coach            │
          ├──────────────────┤ ├──────────────────┤ ├──────────────────┤ ├──────────────────┤
          │ - nom : String   │ │ - numero : int   │ │ - type : String  │ │ - nom : String   │
          │                  │ │ - nom : String   │ │ - seances : int  │ │ - specialite :   │
          │                  │ │ - age : int      │ │                  │ │     String       │
          └──────────────────┘ └──────────────────┘ └──────────────────┘ └──────────────────┘
        `}<p>Et le « donné automatiquement » ? Il faut un compteur <b>commun à tous</b> les adhérents : <code>- nbAdherents : int</code> en <code>static</code> (souligné en UML).</p>` },
      { t: 'Les relations : relis chaque phrase', h: H`<ul><li>« possède un abonnement, <b>créé en même temps</b>, qui n'existe pas sans lui » → <b>composition</b> ◆, 1.</li><li>« peut choisir un coach (pas obligatoire) », le coach « existe indépendamment » → <b>agrégation</b> ◇, <code>0..1</code>.</li><li>« un coach suit au plus 5 adhérents » → dans l'autre sens, <code>0..5</code> : la relation va dans les <b>deux sens</b>.</li><li>« le club inscrit les adhérents », au plus 50 → le club crée ses adhérents : <b>composition</b> ◆, <code>0..50</code>.</li></ul>${D`
          Club ◆────0..50────▶ Adherent ◆───1───▶ Abonnement
                                 │  ▲
                            0..1 │  │ 0..5
                                 ▼  │
                                 Coach      (navigation dans les 2 sens)
        `}` },
      { t: 'Comment coder chaque relation ?', h: H`<ul><li>◆ 1 (Adherent → Abonnement) : attribut <code>Abonnement</code>, fait par <code>new</code> <b>dans le constructeur</b> d'<code>Adherent</code>.</li><li>◇ 0..1 (Adherent → Coach) : attribut <code>Coach</code>, <code>null</code> au départ, donné par une méthode.</li><li>« plusieurs », avec un maximum (0..5, 0..50) : un <b>tableau</b> de la bonne taille + un compteur.</li></ul>` },
      { t: 'Les verbes → les méthodes', h: H`<p>Relis l'énoncé en cherchant les actions : « inscrire », « choisir un coach », « venir / utiliser une séance », « enregistrer parmi ses élèves ». Ajoute aussi ce qu'on demande toujours : constructeurs, <code>toString()</code>, et une recherche par numéro.</p>${D`
          Club        + inscrire(nom, age, type) : Adherent   + chercher(numero) : Adherent   + afficher()
          Adherent    + choisirCoach(Coach) : boolean        + venir() : void
          Abonnement  + utiliserSeance() : boolean
          Coach       + ajouterEleve(Adherent) : boolean
        `}` },
      { t: 'Dans quel ordre coder ?', h: H`<p>Commence par la classe qui ne dépend de personne : <code>Abonnement</code>. Teste-la seule. Puis <code>Coach</code> et <code>Adherent</code> (ils se connaissent l'un l'autre : compile-les ensemble), puis <code>Club</code>, puis <code>TestClub</code>. Compile après chaque classe.</p>` },
      { t: 'Le piège du « dans les deux sens »', h: H`<p>Dans <code>choisirCoach(Coach c)</code>, l'adhérent doit faire deux choses : demander au coach de l'ajouter (en se passant lui-même : <code>c.ajouterEleve(this)</code>), et retenir le coach. Et si le coach est déjà complet ?</p>` }
    ],
    rappel: [
      ['Composition ◆ : où crée-t-on la partie ?', 'Dans le <b>constructeur</b> du tout, avec <code>new</code>.'],
      ['Comment donner un numéro différent à chaque objet créé ?', 'Un compteur <code>static</code>, augmenté dans le constructeur.'],
      ['« Au plus 5 » : quelle structure, sans les collections ?', 'Un tableau de taille 5 + un compteur du nombre de cases utilisées.']
    ],
    parties: [
      {
        t: 'I. Conception',
        etapes: [
          {
            q: H`<p>Dessine le <b>diagramme de classes</b> complet : classes, attributs (avec types et visibilité), relations (association, agrégation ou composition), multiplicités. Fais-le sur papier avant d'écrire du code.</p>`,
            sol: H`${D`
              ┌─────────────────────────────┐
              │ Club                        │
              │ - nom : String              │◆──────── 0..50 ────────┐
              │ - nbMembres : int           │                        ▼
              │ + inscrire(…) : Adherent    │   ┌────────────────────────────────┐        ┌──────────────────────────┐
              │ + chercher(int) : Adherent  │   │ Adherent                       │◆── 1 ─▶│ Abonnement               │
              │ + afficher() : void         │   │ - nbAdherents : int  (static)  │        │ - type : String          │
              └─────────────────────────────┘   │ - numero : int                 │        │ - seances : int          │
                                                │ - nom : String                 │        │ + utiliserSeance():boolean│
                                                │ - age : int                    │        └──────────────────────────┘
                                                │ + choisirCoach(Coach) : boolean│
                                                │ + venir() : void               │
                                                └────────────────────────────────┘
                                                      ◇ 0..1 │   ▲ 0..5
                                                             ▼   │
                                                ┌────────────────────────────────┐
                                                │ Coach                          │
                                                │ - nom, specialite : String     │
                                                │ - nbEleves : int               │
                                                │ + ajouterEleve(Adherent):boolean│
                                                └────────────────────────────────┘
            `}<p>L'essentiel à vérifier : 4 classes, abonnement en composition, coach en agrégation <code>0..1</code> avec retour <code>0..5</code>, compteur <code>static</code>.</p>`
          }
        ]
      },
      {
        t: 'II. Les classes',
        etapes: [
          {
            q: H`<p>Écris <code>Abonnement</code> : le constructeur reçoit le type et fixe le nombre de séances. <code>utiliserSeance()</code> enlève une séance et renvoie <code>true</code>, ou renvoie <code>false</code> s'il n'en reste plus. Ajoute <code>toString()</code> : <code>mensuel (8 séances)</code>.</p>`,
            indice: H`<p>Pour comparer le type, <code>type.equals("annuel")</code>, jamais <code>==</code>.</p>`,
            sol: H`${J`
              public class Abonnement {
                  private String type;      // "mensuel" ou "annuel"
                  private int seances;      // séances restantes

                  public Abonnement(String type) {
                      this.type = type;
                      if (type.equals("annuel")) seances = 150;
                      else seances = 10;
                  }
                  public boolean utiliserSeance() {
                      if (seances == 0) return false;
                      seances--;
                      return true;
                  }
                  public int getSeances() { return seances; }
                  public String toString() { return type + " (" + seances + " séances)"; }
              }
            `}`
          },
          {
            q: H`<p>Écris <code>Coach</code>, avec un tableau de 5 élèves. <code>ajouterEleve(Adherent a)</code> renvoie <code>false</code> si le coach est complet. <code>toString()</code> : <code>Karim (musculation, 1 élève(s))</code>.</p>`,
            sol: H`${J`
              public class Coach {
                  private String nom;
                  private String specialite;
                  private Adherent[] eleves = new Adherent[5];
                  private int nbEleves = 0;

                  public Coach(String nom, String specialite) {
                      this.nom = nom;
                      this.specialite = specialite;
                  }
                  public boolean ajouterEleve(Adherent a) {
                      if (nbEleves == eleves.length) return false;
                      eleves[nbEleves] = a;
                      nbEleves++;
                      return true;
                  }
                  public String getNom() { return nom; }
                  public String toString() { return nom + " (" + specialite + ", " + nbEleves + " élève(s))"; }
              }
            `}`
          },
          {
            q: H`<p>Écris <code>Adherent</code> : numéro automatique, abonnement créé dans le constructeur, pas de coach au départ. <code>choisirCoach(Coach c)</code> enregistre la relation <b>dans les deux sens</b> (et renvoie <code>false</code> si le coach est complet). <code>venir()</code> affiche <code>Sara s'entraîne.</code> ou un message si l'abonnement est épuisé.</p>`,
            sol: H`${J`
              public class Adherent {
                  private static int nbAdherents = 0;
                  private int numero;
                  private String nom;
                  private int age;
                  private Abonnement abonnement;   // composition
                  private Coach coach;             // agrégation (peut être null)

                  public Adherent(String nom, int age, String typeAbonnement) {
                      nbAdherents++;
                      numero = nbAdherents;
                      this.nom = nom;
                      this.age = age;
                      abonnement = new Abonnement(typeAbonnement);   // créé avec l'adhérent
                  }
                  public boolean choisirCoach(Coach c) {
                      if (!c.ajouterEleve(this)) return false;   // le coach est complet
                      coach = c;
                      return true;
                  }
                  public void venir() {
                      if (abonnement.utiliserSeance()) System.out.println(nom + " s'entraîne.");
                      else System.out.println(nom + " : plus de séances, il faut renouveler.");
                  }
                  public int getNumero() { return numero; }
                  public String toString() {
                      return "#" + numero + " " + nom + ", " + age + " ans, " + abonnement
                           + ", coach : " + (coach == null ? "aucun" : coach.getNom());
                  }
              }
            `}<p><code>c.ajouterEleve(this)</code> : l'adhérent se donne lui-même au coach. C'est ce qui crée le lien coach → adhérent.</p>`
          },
          {
            q: H`<p>Écris <code>Club</code> : <code>inscrire(nom, age, type)</code> crée l'adhérent, le range et le renvoie (<code>null</code> si le club est plein) ; <code>chercher(int numero)</code> renvoie l'adhérent ou <code>null</code> ; <code>afficher()</code> liste tous les membres.</p>`,
            indice: H`<p>Ne parcours que les cases remplies : de <code>0</code> à <code>nbMembres - 1</code>. Sinon, gare aux <code>null</code>.</p>`,
            sol: H`${J`
              public class Club {
                  private String nom;
                  private Adherent[] membres = new Adherent[50];
                  private int nbMembres = 0;

                  public Club(String nom) { this.nom = nom; }

                  public Adherent inscrire(String nom, int age, String type) {
                      if (nbMembres == membres.length) return null;
                      Adherent a = new Adherent(nom, age, type);
                      membres[nbMembres] = a;
                      nbMembres++;
                      return a;
                  }
                  public Adherent chercher(int numero) {
                      for (int i = 0; i < nbMembres; i++)
                          if (membres[i].getNumero() == numero) return membres[i];
                      return null;
                  }
                  public void afficher() {
                      System.out.println("Club " + nom + " : " + nbMembres + " adhérents");
                      for (int i = 0; i < nbMembres; i++) System.out.println("  " + membres[i]);
                  }
              }
            `}`
          }
        ]
      },
      {
        t: 'III. Le test',
        etapes: [
          {
            q: H`<p>Dans <code>TestClub</code> : crée le club « Atlas Forme » et le coach Karim (musculation). Inscris Sara (21 ans, mensuel) et Yassine (34 ans, annuel). Sara choisit Karim et vient deux fois. Affiche l'adhérent n°2, puis l'adhérent n°9, puis tout le club, puis le coach.</p>`,
            sol: H`<p>Voir « Le programme complet et sa sortie » juste en dessous.</p>`
          },
          {
            q: H`<p>Teste les limites : fais venir un adhérent mensuel 11 fois ; donne 6 élèves au même coach. Le programme réagit-il bien ?</p>`,
            sol: H`<p>À la 11ᵉ venue : <code>… plus de séances, il faut renouveler.</code> Pour le 6ᵉ élève, <code>choisirCoach</code> renvoie <code>false</code> et l'adhérent garde <code>coach : aucun</code> : le lien n'est créé ni d'un côté ni de l'autre. C'est pour ça qu'on demande d'abord au coach, <b>puis</b> qu'on retient le coach.</p>`
          }
        ]
      }
    ],
    resultat: H`${J`
      public class TestClub {
          public static void main(String[] args) {
              Club club = new Club("Atlas Forme");
              Coach karim = new Coach("Karim", "musculation");

              Adherent sara = club.inscrire("Sara", 21, "mensuel");
              Adherent yassine = club.inscrire("Yassine", 34, "annuel");
              sara.choisirCoach(karim);

              sara.venir();
              sara.venir();
              System.out.println(club.chercher(2));
              System.out.println(club.chercher(9));
              club.afficher();
              System.out.println(karim);
          }
      }
    `}${O`
      Sara s'entraîne.
      Sara s'entraîne.
      #2 Yassine, 34 ans, annuel (150 séances), coach : aucun
      null
      Club Atlas Forme : 2 adhérents
        #1 Sara, 21 ans, mensuel (8 séances), coach : Karim
        #2 Yassine, 34 ans, annuel (150 séances), coach : aucun
      Karim (musculation, 1 élève(s))
    `}`,
    retenir: [
      'Méthode : noms → classes et attributs → diagramme → relations (lire les phrases) → verbes → méthodes → ordre de codage → test.',
      '« Créé avec, n\'existe pas sans » = composition ◆ (<code>new</code> dans le constructeur). « Facultatif, existe seul » = agrégation ◇.',
      '« Au plus N » sans collections = tableau de taille N + compteur.'
    ]
  },

  /* ------------------------------------------------ Hôtel (Univ. Paris 13) */
  {
    id: 'hotel',
    niveau: 3,
    titre: 'Problème de synthèse : l\'hôtel',
    sujet: 'Un énoncé de TD (Université Paris 13) entièrement en texte. Tu construis seul le diagramme de classes complet, puis tu codes l\'essentiel.',
    duree: '1 h 30',
    notions: ['ch03-11', 'ch03-16', 'ch03-07', 'ch03-12', 'ch03-04'],
    fichiers: ['Personne.java', 'SalleDEau.java', 'Chambre.java', 'Hotel.java', 'TestHotel.java'],
    captures: [{ src: 'img/enonces/web-hotel.png', alt: 'Énoncé : élaboration d\'un diagramme de classes complet (hôtel)', source: 'TD2 Diagramme de classes, P. Gérard, Université Paris 13', url: 'https://rayaneca.github.io/rayane.github.io/gl/uml-corr02.pdf' }],
    enonce: H`<p><b>Simplifications</b> pour rester dans le chapitre 03 : on ne gère <b>qu'une journée</b> (pas de dates) ; « enfant ou adulte » est un attribut <code>boolean</code> de <code>Personne</code> (l'héritage viendra au chapitre 04) ; chaque chambre a 2 lits et coûte 400 DH.</p>`,
    demarche: [
      { t: 'Les classes', h: H`<p>Noms qui ont leurs propres données : hôtel, chambre, salle d'eau, personne. Directeur, employé, occupant ne sont pas des classes à part : ce sont des <b>rôles</b> qu'une personne joue par rapport à l'hôtel ou à une chambre.</p>` },
      { t: 'Les attributs', h: H`${D`
          Hotel      : adresse, nbPieces, categorie
          Chambre    : numero, nbLits, prix
          SalleDEau  : equipement ("douche" ou "baignoire")
          Personne   : nom, prenom, enfant (boolean)
        `}` },
      { t: 'Les relations : relis les phrases', h: H`<ul><li>« composé d'au moins deux chambres » → Hotel ◆ Chambre, <code>2..*</code>.</li><li>« chaque chambre dispose d'une salle d'eau » → Chambre ◆ SalleDEau, <code>1</code>.</li><li>« héberge des personnes » → Chambre — Personne (occupants), au plus le nombre de lits.</li><li>« emploie du personnel », « dirigé par un directeur » → deux associations Hotel — Personne, rôles <i>personnel</i> (<code>*</code>) et <i>directeur</i> (<code>0..1</code>).</li></ul>` },
      { t: 'Le diagramme complet', h: H`${D`
                      personnel *
           ┌───────────────────────────────┐
           │       directeur 0..1          ▼
          Hotel ─────────────────────▶ Personne
           ◆                               ▲
           │ 2..*                          │ occupants 0..nbLits
           ▼                               │
          Chambre ─────────────────────────┘
           ◆
           │ 1
           ▼
          SalleDEau
        `}` },
      { t: 'Les méthodes : les verbes et les calculs', h: H`<p>« calculer le loyer d'une chambre » (nul si inoccupée), « la somme des loyers » = chiffre d'affaires, « embaucher » (règle : pas d'enfants !), « nommer un directeur », « accueillir une personne dans une chambre ».</p>` },
      { t: 'L\'ordre de codage', h: H`<p><code>Personne</code> et <code>SalleDEau</code> (elles ne dépendent de personne) → <code>Chambre</code> → <code>Hotel</code> → <code>TestHotel</code>. Compile après chaque classe.</p>` }
    ],
    rappel: [
      ['Comment imposer « au moins deux » dans le constructeur ?', 'Tester le paramètre et corriger (ou refuser) s\'il est trop petit.'],
      ['Un même objet <code>Personne</code> peut-il être à la fois employé et occupant ?', 'Oui : deux références vers le même objet, depuis deux endroits différents.']
    ],
    parties: [
      {
        t: 'I. Conception',
        etapes: [
          { q: H`<p>Réponds à la question de l'énoncé : le diagramme de classes complet (avec les simplifications ci-dessus).</p>`,
            sol: H`<p>Celui de l'indice 4, avec les attributs de l'indice 2 et les méthodes de l'indice 5. L'essentiel : deux compositions (hôtel → chambres, chambre → salle d'eau), et trois associations vers <code>Personne</code> avec des rôles différents.</p>` }
        ]
      },
      {
        t: 'II. Le code',
        etapes: [
          { q: H`<p>Écris <code>Personne</code> (nom, prénom, enfant, <code>estEnfant()</code>, <code>toString()</code>) et <code>SalleDEau</code>.</p>`,
            sol: H`${J`
              public class Personne {
                  private String nom, prenom;
                  private boolean enfant;          // catégorie : enfant ou adulte
                  public Personne(String nom, String prenom, boolean enfant) {
                      this.nom = nom; this.prenom = prenom; this.enfant = enfant;
                  }
                  public boolean estEnfant() { return enfant; }
                  public String toString() { return prenom + " " + nom; }
              }

              public class SalleDEau {
                  private String equipement;       // "douche" ou "baignoire"
                  public SalleDEau(String equipement) { this.equipement = equipement; }
                  public String toString() { return equipement; }
              }
            `}` },
          { q: H`<p>Écris <code>Chambre</code> : la salle d'eau est créée avec la chambre ; <code>accueillir(Personne)</code> refuse s'il n'y a plus de lit libre ; <code>loyer()</code> vaut le prix si au moins une personne occupe la chambre, 0 sinon.</p>`,
            sol: H`${J`
              public class Chambre {
                  private int numero;
                  private int nbLits;
                  private float prix;
                  private SalleDEau salleDEau;                // composition : 1 par chambre
                  private Personne[] occupants;               // au plus nbLits personnes
                  private int nbOccupants = 0;

                  public Chambre(int numero, int nbLits, float prix, String equipement) {
                      this.numero = numero; this.nbLits = nbLits; this.prix = prix;
                      salleDEau = new SalleDEau(equipement);  // créée avec la chambre
                      occupants = new Personne[nbLits];
                  }
                  public boolean accueillir(Personne p) {
                      if (nbOccupants == nbLits) return false;
                      occupants[nbOccupants] = p;
                      nbOccupants++;
                      return true;
                  }
                  public float loyer() { return nbOccupants == 0 ? 0 : prix; }   // nul si inoccupée
                  public String toString() {
                      return "Chambre " + numero + " (" + nbLits + " lits, " + salleDEau + ", " + prix + " DH) : "
                           + nbOccupants + " occupant(s)";
                  }
              }
            `}<p>La taille du tableau <code>occupants</code> dépend du nombre de lits : on le crée dans le constructeur, une fois <code>nbLits</code> connu.</p>` },
          { q: H`<p>Écris <code>Hotel</code> : le constructeur crée les chambres (au moins 2 ; douche pour les numéros impairs, baignoire sinon) ; <code>embaucher</code> refuse les enfants ; <code>nommerDirecteur</code> aussi ; <code>chiffreAffaires()</code> additionne les loyers ; <code>getChambre(numero)</code> ; <code>toString()</code>.</p>`,
            sol: H`${J`
              public class Hotel {
                  private String adresse;
                  private int nbPieces;
                  private String categorie;
                  private Chambre[] chambres;                         // composition, au moins 2
                  private Personne directeur;                         // 0..1
                  private Personne[] personnel = new Personne[20];    // employés
                  private int nbPersonnel = 0;

                  public Hotel(String adresse, int nbPieces, String categorie, int nbChambres) {
                      this.adresse = adresse; this.nbPieces = nbPieces; this.categorie = categorie;
                      if (nbChambres < 2) nbChambres = 2;             // règle : au moins deux chambres
                      chambres = new Chambre[nbChambres];
                      for (int i = 0; i < nbChambres; i++)
                          chambres[i] = new Chambre(i + 1, 2, 400, i % 2 == 0 ? "douche" : "baignoire");
                  }
                  public Chambre getChambre(int numero) { return chambres[numero - 1]; }

                  public boolean embaucher(Personne p) {
                      if (p.estEnfant() || nbPersonnel == personnel.length) return false;  // enfants interdits
                      personnel[nbPersonnel] = p;
                      nbPersonnel++;
                      return true;
                  }
                  public boolean nommerDirecteur(Personne p) {
                      if (p.estEnfant()) return false;
                      directeur = p;
                      return true;
                  }
                  public float chiffreAffaires() {
                      float total = 0;
                      for (Chambre c : chambres) total += c.loyer();
                      return total;
                  }
                  public String toString() {
                      String s = "Hôtel " + categorie + ", " + adresse + " - directeur : " + (directeur == null ? "aucun" : directeur)
                               + ", " + nbPersonnel + " employé(s)";
                      for (Chambre c : chambres) s += "\n  " + c;
                      return s;
                  }
              }
            `}` },
          { q: H`<p>Teste : un hôtel de 3 chambres ; Omar (adulte) directeur ; tentative d'embaucher Rim (enfant) ; Laila (adulte) embauchée ; Paul en chambre 1 ; Awa et Rim en chambre 3 ; tentative d'ajouter une 3ᵉ personne en chambre 3. Affiche l'hôtel et le chiffre d'affaires du jour.</p>`,
            sol: H`<p>Voir « Le programme complet et sa sortie ».</p>` }
        ]
      },
      {
        t: 'III. Pour aller plus loin',
        etapes: [
          { q: H`<p>Sans coder : que faudrait-il changer pour gérer vraiment « une date » comme le demande l'énoncé original (qui occupe quelle chambre à quelle date) ?</p>`,
            sol: H`<p>Une nouvelle classe qui représente le lien lui-même : <code>Sejour</code> (une personne, une chambre, une date). La chambre ne garde plus un tableau d'occupants, l'hôtel garde la liste des séjours, et le loyer d'un jour = les séjours de ce jour. En UML, c'est une <b>classe-association</b> (la note de bas de page de l'énoncé).</p>` }
        ]
      }
    ],
    resultat: H`${J`
      public class TestHotel {
          public static void main(String[] args) {
              Hotel h = new Hotel("Front de mer, Agadir", 12, "3 étoiles", 3);
              Personne dir = new Personne("Bennani", "Omar", false);
              Personne ado = new Personne("Bennani", "Rim", true);
              h.nommerDirecteur(dir);
              System.out.println("Embauche de Rim : " + h.embaucher(ado));
              h.embaucher(new Personne("Idrissi", "Laila", false));
              h.getChambre(1).accueillir(new Personne("Martin", "Paul", false));
              h.getChambre(3).accueillir(new Personne("Diallo", "Awa", false));
              h.getChambre(3).accueillir(ado);
              System.out.println(h.getChambre(3).accueillir(new Personne("X", "Y", false)));
              System.out.println(h);
              System.out.println("Chiffre d'affaires du jour : " + h.chiffreAffaires() + " DH");
          }
      }
    `}${O`
      Embauche de Rim : false
      false
      Hôtel 3 étoiles, Front de mer, Agadir - directeur : Omar Bennani, 1 employé(s)
        Chambre 1 (2 lits, douche, 400.0 DH) : 1 occupant(s)
        Chambre 2 (2 lits, baignoire, 400.0 DH) : 0 occupant(s)
        Chambre 3 (2 lits, douche, 400.0 DH) : 2 occupant(s)
      Chiffre d'affaires du jour : 800.0 DH
    `}`,
    retenir: [
      'Un même nom (« personne ») peut jouer plusieurs rôles : une seule classe, plusieurs associations nommées.',
      'Une règle de l\'énoncé (« au moins deux », « pas d\'enfants ») se code dans le constructeur ou la méthode qui crée le lien.'
    ]
  }


]);
