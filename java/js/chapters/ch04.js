/* ==========================================================================
   Chapitre 04 — Héritage                (TP associé : TP3)
   Niveau : débutant. Exemples : slides du cours (Voiture, VehiculePrioritaire,
   VoitureElectrique, Ambulance, A/B/C) ou exemples NOUVEAUX (Livre, Lampe,
   Compteur…). Jamais Compte / CompteEpargne / ComptePayant / Employe (TP3).
   ========================================================================== */
JR.registerChapter({
  id: 'ch04',
  workflow: [
    { t: "Comprendre la relation", d: "Une classe fille <strong>est une</strong> classe mère : elle réutilise ses membres et en ajoute.", n: ["ch04-01", "ch04-02"] },
    { t: "Écrire la hiérarchie", d: "<code>extends</code> pour une seule classe mère, puis des niveaux successifs.", n: ["ch04-03", "ch04-04"] },
    { t: "Redéfinir sans confondre", d: "Surcharge = nouvelle méthode ; redéfinition = même signature. <code>super</code> réutilise la version mère.", n: ["ch04-05", "ch04-06"] },
    { t: "Chaîner les constructeurs", d: "La mère se construit avant la fille, avec <code>super(...)</code> en première instruction.", n: ["ch04-07", "ch04-08"] },
    { t: "Remonter jusqu'à Object", d: "Toute classe hérite de <code>Object</code> et de son <code>toString()</code>.", n: ["ch04-09"] },
    { t: "Protéger et verrouiller", d: "<code>protected</code> ouvre aux sous-classes ; <code>final</code> interdit redéfinition ou héritage.", n: ["ch04-10", "ch04-11"] }
  ],

  intro: H`
    <p>Dans ce chapitre : une classe <strong>hérite</strong> d'une autre pour réutiliser son code, puis le
    <strong>spécialise</strong>. Fil rouge : la <code>Voiture</code> du cours, dont héritent
    <code>VehiculePrioritaire</code> et <code>Ambulance</code>.</p>
    <p>Le point important : un objet de la classe fille <strong>est aussi</strong> un objet de la classe mère.
    L'inverse est faux.</p>
  `,

  notions: [

  /* ======================================================================
     4.1 — Définition et intérêts
     ====================================================================== */
  {
    id: 'ch04-01',
    court: "Définition et intérêts",
    resume: "Hériter, c'est créer une classe à partir d'une autre en réutilisant ses attributs et ses méthodes.",
    essentiel: [
      "<strong>Héritage</strong> : une classe fille réutilise les membres d'une classe mère et peut en ajouter.",
      "Trois intérêts : <strong>spécialiser</strong> (ajouter), <strong>redéfinir</strong> (changer un comportement), <strong>réutiliser</strong> (ne pas réécrire).",
      "La fille <strong>est une</strong> mère : un véhicule prioritaire est une voiture, avec un gyrophare en plus."
    ],
    titre: 'Héritage : définition et intérêts',
    motsCles: 'heritage definition interet specialisation enrichissement redefinition reutilisation classe fille mere voiture vehiculeprioritaire',

    definition: H`
      <p>L'<strong>héritage</strong> est une technique qui permet de construire une classe à partir d'une autre,
      en partageant ses attributs et ses méthodes.</p>
      <p>Une <strong>classe fille</strong> peut :</p>
      <ul>
        <li><strong>ajouter</strong> des attributs et des méthodes (spécialisation) ;</li>
        <li><strong>redéfinir</strong> une méthode héritée (changer son comportement) ;</li>
        <li><strong>réutiliser</strong> tout le reste sans réécrire le code.</li>
      </ul>
      ${J`
        public class Voiture {                       // exemple du cours
            private boolean estDemarree;
            public void demarre() {
                estDemarree = true;
            }
        }

        public class VehiculePrioritaire extends Voiture {
            private boolean gyrophare;               // ajouté
            public void allumeGyrophare() {          // ajoutée
                gyrophare = true;
            }
            // demarre() est réutilisée : pas besoin de la réécrire
        }
      `}
      <p>Un objet <code>VehiculePrioritaire</code> possède donc <strong>les deux attributs</strong> et
      <strong>les deux méthodes</strong>.</p>
    `,

    racine: H`
      <h4>Pourquoi ne pas copier-coller ?</h4>
      <p>Si tu recopies le code de <code>Voiture</code> dans <code>VehiculePrioritaire</code>, tu auras deux copies.
      Le jour où <code>demarre()</code> change, il faudra corriger les deux. Avec l'héritage, il n'y a
      <strong>qu'une seule version</strong> : celle de la mère.</p>
      <h4>Pourquoi « est une » ?</h4>
      <p>Un véhicule prioritaire <strong>est une</strong> voiture : il peut tout faire comme une voiture, plus allumer
      son gyrophare. C'est le sens de la flèche d'héritage. Une voiture normale, elle, n'est pas forcément
      un véhicule prioritaire.</p>
      <h4>Et si on n'a pas le code source ?</h4>
      <p>On peut hériter d'une classe dont on n'a que le <code>.class</code> : Java connaît ses méthodes publiques
      et protégées. C'est aussi ça, la réutilisation.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Ce que la fille récupère et ce qu\'elle ajoute',
        sous: 'La classe mère reste la référence. La fille part de ce code, puis le complète.',
        sens: 'h',
        noeuds: [
          { t: 'Voiture', s: 'attribut estDemarree<br>méthode demarre()', kind: 'file', note: H`La classe mère contient le comportement commun à toutes les voitures.` },
          { t: 'VehiculePrioritaire', s: 'extends Voiture', via: 'hérite', kind: 'file', note: H`Elle reçoit <code>estDemarree</code> et <code>demarre()</code> sans les réécrire.` },
          { t: 'Ajouts', s: 'gyrophare<br>allumeGyrophare()', via: 'spécialise', kind: 'tool', note: H`Elle ajoute seulement ce qui est propre aux véhicules prioritaires.` },
          { t: 'Un objet complet', s: '2 attributs<br>2 méthodes', via: 'utilise', kind: 'out', note: H`Le compilateur voit les membres des deux niveaux.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class TestVehicule {
            public static void main(String[] argv) {
                VehiculePrioritaire vp = new VehiculePrioritaire();
                vp.demarre();              // méthode héritée de Voiture
                vp.allumeGyrophare();      // méthode ajoutée par la fille
            }
        }
      `}
      <p>Les deux appels compilent : <code>vp</code> possède les méthodes de <code>Voiture</code>
      <strong>et</strong> celles de <code>VehiculePrioritaire</code>.</p>
    `,

    tp: H`
      <p><strong>TP3 ex.1</strong> : tu construiras une hiérarchie de comptes où une sorte de compte
      complète une autre.</p>
      <p><strong>À observer :</strong> ce qui est déjà fourni par la classe de base et ce que la classe fille
      doit réellement écrire.</p>
    `,

    exercice: H`
      ${EX(H`<p>Une classe <code>LampeConnectee extends Lampe</code>. Quels membres <code>LampeConnectee</code>
        possède-t-elle en plus si <code>Lampe</code> a <code>allumee</code> et <code>allumer()</code>, et si
        <code>LampeConnectee</code> ajoute <code>adresseIp</code> et <code>connecter()</code> ?</p>`,
        H`<p>Elle possède <code>allumee</code>, <code>allumer()</code>, <code>adresseIp</code> et
        <code>connecter()</code>. Les deux premiers viennent de <code>Lampe</code> ; les deux derniers sont ajoutés.</p>`)}
      ${EX(H`<p>Pourquoi <code>class Voiture extends VehiculePrioritaire</code> est-il un mauvais choix ?</p>`,
        H`<p>Parce qu'une voiture ordinaire n'est pas forcément prioritaire. La relation « est une » va dans
        l'autre sens : <code>VehiculePrioritaire extends Voiture</code>.</p>`)}
    `,

    prerequis: H`<p><a href="#ch03-01">3.1</a> — classe, attributs et méthodes ; <a href="#ch03-02">3.2</a> — attributs.</p>`
  },

  /* ======================================================================
     4.2 — Vocabulaire
     ====================================================================== */
  {
    id: 'ch04-02',
    court: "Vocabulaire de l'héritage",
    resume: "Mère, fille, super-classe, sous-classe : quatre mots pour la même relation orientée.",
    essentiel: [
      "Classe <strong>mère</strong> = <strong>super-classe</strong> ; classe <strong>fille</strong> = <strong>sous-classe</strong>.",
      "<strong>Généralisation</strong> : on remonte vers le général. <strong>Spécialisation</strong> : on descend vers le précis.",
      "Un objet de la fille <strong>est</strong> un objet de la mère. Un objet de la mère n'est pas forcément un objet de la fille."
    ],
    titre: 'Le vocabulaire : mère, fille, super-classe, sous-classe',
    motsCles: 'vocabulaire classe mere classe fille super-classe sous-classe generalisation specialisation est-un',

    definition: H`
      <p>Le cours donne quatre noms pour deux classes :</p>
      <div class="table-wrap"><table>
        <tr><th>La classe de départ</th><th>La classe qui hérite</th></tr>
        <tr><td>classe <strong>mère</strong></td><td>classe <strong>fille</strong></td></tr>
        <tr><td><strong>super-classe</strong></td><td><strong>sous-classe</strong></td></tr>
        <tr><td><code>Voiture</code></td><td><code>VehiculePrioritaire</code></td></tr>
      </table></div>
      <p>La <strong>généralisation</strong> va de la fille vers la mère : on garde le point commun.
      La <strong>spécialisation</strong> va de la mère vers la fille : on ajoute le détail.</p>
      <p>On dit aussi que la fille et la mère ont une relation <strong>« est-un »</strong> :
      un véhicule prioritaire <strong>est une</strong> voiture.</p>
    `,

    racine: H`
      <h4>Pourquoi quatre mots ?</h4>
      <p>« Mère / fille » parle en famille. « Super-classe / sous-classe » parle en hiérarchie.
      Les deux paires décrivent la même flèche, mais pas dans le même langage. Le prof utilise les deux.</p>
      <h4>Pourquoi le sens est si important ?</h4>
      <p>La flèche d'héritage signifie « est un », pas « contient ». Une <code>Voiture</code> contient un
      <code>Moteur</code>, mais elle n'<strong>est pas</strong> un moteur : ce n'est pas de l'héritage.
      L'héritage va toujours du <strong>plus précis</strong> vers le <strong>plus général</strong>.</p>
      <h4>Le piège du cours</h4>
      <p>Un objet de la classe fille est forcément un objet de la classe mère. L'inverse est faux :
      toutes les voitures ne sont pas prioritaires.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Lire la relation dans les deux sens',
        sous: 'La flèche se lit toujours « est une ».',
        sens: 'v',
        noeuds: [
          { t: 'VehiculePrioritaire', s: 'la classe fille / sous-classe', kind: 'file', note: H`C'est le point de départ : le cas précis.` },
          { t: 'Voiture', s: 'la classe mère / super-classe', via: 'généralise', kind: 'file', note: H`On remonte vers le général : tout véhicule prioritaire est une voiture.` },
          { t: 'Un véhicule prioritaire', s: 'est une Voiture', via: 'est-un', kind: 'tool', note: H`La relation est vraie dans ce sens.` },
          { t: 'Une Voiture', s: 'n\'est pas forcément prioritaire', via: 'attention', kind: 'out', note: H`La relation inverse est fausse : c'est le piège classique.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Voiture { /* ... */ }

        public class VehiculePrioritaire extends Voiture {
            // VehiculePrioritaire est une Voiture
        }

        // Vocabulaire :
        // Voiture              = classe mère = super-classe
        // VehiculePrioritaire  = classe fille = sous-classe
      `}
    `,

    tp: H`
      <p><strong>TP3 ex.1</strong> : avant d'écrire une ligne, nomme la classe mère et la classe fille de ta
      hiérarchie.</p>
      <p><strong>À vérifier :</strong> peux-tu dire « une fille <strong>est une</strong> mère » sans que ça
      choque ?</p>
    `,

    exercice: H`
      ${EX(H`<p>Complète : <code>Ambulance extends VehiculePrioritaire</code>. <code>Ambulance</code> est la
        classe … et <code>VehiculePrioritaire</code> est sa …</p>`,
        H`<p><code>Ambulance</code> est la classe <strong>fille</strong> (sous-classe) ; <code>VehiculePrioritaire</code>
        est sa classe <strong>mère</strong> (super-classe).</p>`)}
      ${EX(H`<p>Vrai ou faux : « un objet <code>Voiture</code> est forcément un objet <code>VehiculePrioritaire</code> » ?</p>`,
        H`<p><strong>Faux.</strong> Une voiture ordinaire n'a pas de gyrophare. C'est l'inverse qui est vrai :
        un objet <code>VehiculePrioritaire</code> est forcément une <code>Voiture</code>.</p>`)}
      ${EX(H`<p>Une voiture possède un moteur. Est-ce de l'héritage ?</p>`,
        H`<p>Non. Un moteur n'est pas une voiture : c'est une <strong>association</strong> (la voiture
        <em>contient</em> un moteur). L'héritage dit « est un ».</p>`)}
    `,

    prerequis: H`<p><a href="#ch04-01">4.1</a> — définition de l'héritage ; <a href="#ch03-11">3.11</a> — association, agrégation, composition.</p>`
  },

  /* ======================================================================
     4.3 — extends et héritage simple
     ====================================================================== */
  {
    id: 'ch04-03',
    court: "extends et héritage simple",
    resume: "En Java, une classe ne peut hériter que d'une seule autre classe, avec le mot-clé extends.",
    essentiel: [
      "La syntaxe est <code>class Fille extends Mere</code> : <strong>une seule</strong> classe après <code>extends</code>.",
      "La fille hérite des attributs et méthodes accessibles, mais <strong>pas des constructeurs</strong>.",
      "Java refuse l'héritage multiple (contrairement à C++) ; les interfaces arriveront au Ch05."
    ],
    titre: 'Écrire l\'héritage avec extends',
    motsCles: 'extends heritage simple multiple c++ constructeur herite seule classe interface',

    definition: H`
      <p>En Java, on écrit <code>extends</code> après le nom de la classe :</p>
      ${J`
        public class VehiculePrioritaire extends Voiture {
            private boolean gyrophare;

            public void allumeGyrophare() {
                gyrophare = true;
            }
        }
      `}
      <p>Ici, <code>VehiculePrioritaire</code> hérite de <code>Voiture</code>. Elle peut utiliser les membres
      accessibles de <code>Voiture</code> (publics, protégés, ou privés via les méthodes de la mère).</p>
      <p><strong>Un seul nom après <code>extends</code>.</strong> Ceci ne compile pas :</p>
      ${J`
        public class VehiculePrioritaire extends Voiture, Sante {  // ERREUR
        }
      `}
      <p>Les <strong>constructeurs ne s'héritent pas</strong> : ils servent à construire la classe où ils sont
      écrits. La fille appellera celui de la mère avec <code>super(...)</code> (voir 4.7).</p>
    `,

    racine: H`
      <h4>Pourquoi une seule classe mère ?</h4>
      <p>Avec deux mères, si les deux ont une méthode <code>demarre()</code>, laquelle choisir ? Java évite
      cette ambiguïté en interdisant l'héritage multiple. C++ l'autorise, mais il faut alors écrire des
      règles compliquées pour lever les conflits.</p>
      <h4>Alors comment avoir plusieurs capacités ?</h4>
      <p>Java propose les <strong>interfaces</strong> : une classe peut en implémenter plusieurs. Elles donnent
      des obligations (des méthodes à écrire), pas un état. C'est le chapitre 5.</p>
      <h4>Une chaîne, pas un filet</h4>
      <p>Avec une seule mère, chaque classe a exactement <strong>une</strong> super-classe directe.
      La hiérarchie ressemble à un arbre, et il est facile de savoir d'où vient une méthode.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Ce que extends autorise',
        sous: 'Une seule flèche vers le haut, mais plusieurs niveaux possibles.',
        sens: 'h',
        noeuds: [
          { t: 'class Fille', s: 'extends Mere', kind: 'file', note: H`La déclaration complète tient sur une ligne.` },
          { t: 'Une seule mère', s: 'pas de virgule', via: 'règle Java', kind: 'tool', note: H`<code>extends A, B</code> est refusé à la compilation.` },
          { t: 'Membres hérités', s: 'attributs + méthodes', via: 'réutilise', kind: 'tool', note: H`La fille les possède sans les réécrire.` },
          { t: 'Constructeurs', s: 'non hérités', via: 'attention', kind: 'out', note: H`Ils seront appelés par <code>super(...)</code>, pas recopiés.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Voiture {
            protected boolean estDemarree;
            public void demarre() {
                estDemarree = true;
            }
        }

        public class VehiculePrioritaire extends Voiture {
            private boolean gyrophare;

            public void allumeGyrophare() {
                gyrophare = true;
            }
        }
      `}
      ${O`
        $ javac Voiture.java VehiculePrioritaire.java TestVehicule.java
        $ java TestVehicule
      `}
    `,

    tp: H`
      <p><strong>TP3 ex.1 et ex.2</strong> : chaque classe fille devra écrire <code>extends</code> une seule
      fois.</p>
      <p><strong>À observer :</strong> le compilateur refuse immédiatement une deuxième classe après la virgule.</p>
    `,

    exercice: H`
      ${EX(H`<p>Corrige : <code>public class LampeConnectee extends Lampe, ObjetConnecte { }</code></p>`,
        H`<p>Java n'accepte qu'une classe mère. Choisis la plus proche (<code>Lampe</code> ici) et mets le reste
        dans une interface plus tard :</p>${J`
          public class LampeConnectee extends Lampe {
          }
        `}`)}
      ${EX(H`<p>La classe <code>Voiture</code> a un constructeur <code>Voiture(int puissance)</code>.
        La classe <code>VehiculePrioritaire</code> hérite-t-elle de ce constructeur ?</p>`,
        H`<p>Non. Les constructeurs ne s'héritent pas. La fille devra écrire son propre constructeur et appeler
        <code>super(puissance)</code>.</p>`)}
    `,

    prerequis: H`<p><a href="#ch04-02">4.2</a> — vocabulaire ; <a href="#ch03-07">3.7</a> — constructeurs.</p>`
  },

  /* ======================================================================
     4.4 — Héritage à plusieurs niveaux
     ====================================================================== */
  {
    id: 'ch04-04',
    court: "Héritage à plusieurs niveaux",
    resume: "Une classe fille peut être elle-même la mère d'une autre : chaque niveau ajoute ses membres.",
    essentiel: [
      "Chaîne du cours : <code>Voiture</code> → <code>VehiculePrioritaire</code> → <code>Ambulance</code>.",
      "Un objet <code>Ambulance</code> possède les membres des <strong>trois</strong> niveaux.",
      "Pour trouver où une méthode est déclarée, on remonte la chaîne jusqu'à la première classe qui la définit."
    ],
    titre: 'Héritage à plusieurs niveaux (Voiture → VehiculePrioritaire → Ambulance)',
    motsCles: 'plusieurs niveaux chaine ambulance chercher gyrophare demarre remonter declaration',

    definition: H`
      <p>Une sous-classe peut elle-même avoir une sous-classe :</p>
      ${J`
        public class Voiture {
            public void demarre() { /* ... */ }
        }

        public class VehiculePrioritaire extends Voiture {
            public void allumeGyrophare() { /* ... */ }
        }

        public class Ambulance extends VehiculePrioritaire {
            private String malade;

            public void chercher(String ma) {
                malade = ma;
            }
        }
      `}
      <p>Un objet <code>Ambulance</code> peut recevoir les trois messages :</p>
      ${J`
        Ambulance am = new Ambulance();
        am.demarre();               // déclarée dans Voiture
        am.allumeGyrophare();       // déclarée dans VehiculePrioritaire
        am.chercher("Ali");         // déclarée dans Ambulance
      `}
      <p>Chaque niveau <strong>ajoute</strong> ses membres. Rien n'est perdu en descendant.</p>
    `,

    racine: H`
      <h4>Pourquoi empiler les niveaux ?</h4>
      <p>Chaque niveau correspond à un degré de précision. <code>Voiture</code> sait démarrer.
      <code>VehiculePrioritaire</code> sait en plus allumer un gyrophare. <code>Ambulance</code> sait en plus
      chercher un malade. On ne met pas tout dans une seule classe géante.</p>
      <h4>Où chercher une méthode ?</h4>
      <p>Quand tu appelles <code>am.demarre()</code>, Java part de la classe réelle (<code>Ambulance</code>),
      puis remonte : <code>Ambulance</code>, <code>VehiculePrioritaire</code>, <code>Voiture</code>.
      La première définition trouvée gagne.</p>
      <h4>Attention aux modifications</h4>
      <p>Une méthode commune vit dans la classe la plus haute possible. Si tu la changes dans
      <code>Voiture</code>, toutes les filles en profitent immédiatement.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'La chaîne d\'héritage du cours',
        sous: 'Chaque flèche veut dire « est une ». Les membres s\'accumulent vers le bas.',
        sens: 'v',
        noeuds: [
          { t: 'Voiture', s: 'demarre()', kind: 'file', note: H`Le comportement commun à toutes les voitures.` },
          { t: 'VehiculePrioritaire', s: '+ allumeGyrophare()', via: 'est une Voiture', kind: 'file', note: H`Hérite de <code>demarre()</code> et ajoute le gyrophare.` },
          { t: 'Ambulance', s: '+ chercher(String)', via: 'est un véhicule prioritaire', kind: 'file', note: H`Hérite des deux niveaux précédents et ajoute la recherche du malade.` },
          { t: 'Un objet Ambulance', s: 'demarre() + allumeGyrophare() + chercher()', via: 'utilise', kind: 'out', note: H`Les trois méthodes sont disponibles sur le même objet.` }
        ]
      })}
      ${TRACE({
        titre: 'Dans la mémoire : un seul objet Ambulance, trois niveaux',
        sous: "L'objet contient les attributs des trois classes. Chaque appel exécute le code de la classe où la méthode est écrite.",
        code: H`
          public class Voiture {
              private boolean estDemarree;
              public void demarre() {
                  estDemarree = true;
              }
          }
          public class VehiculePrioritaire
                  extends Voiture {
              private boolean gyrophare;
              public void allumeGyrophare() {
                  gyrophare = true;
              }
          }
          public class Ambulance
                  extends VehiculePrioritaire {
              private String malade;
              public void chercher(String ma) {
                  malade = ma;
              }
          }
          // dans main :
          Ambulance am = new Ambulance();
          am.demarre();
          am.allumeGyrophare();
          am.chercher("Ali");
        `,
        steps: [
          { l: 22, pile: { main: [['am', '@1']] }, tas: [{ id: '1', type: 'Ambulance', champs: [['estDemarree', 'false'], ['gyrophare', 'false'], ['malade', 'null']] }],
            note: H`<code>new Ambulance()</code> crée <strong>un seul objet</strong>. Il contient les attributs des trois niveaux : <code>estDemarree</code> (de <code>Voiture</code>), <code>gyrophare</code> (de <code>VehiculePrioritaire</code>) et <code>malade</code> (d'<code>Ambulance</code>).` },
          { l: [23, 4], pile: { main: [['am', '@1']], 'demarre() de Voiture': [['this', '@1']] }, tas: [{ id: '1', type: 'Ambulance', champs: [['estDemarree', 'true'], ['gyrophare', 'false'], ['malade', 'null']] }],
            note: H`Java cherche <code>demarre()</code> dans <code>Ambulance</code> : absente. Il remonte : <code>VehiculePrioritaire</code>, absente. Puis <code>Voiture</code> : trouvée ! Ce code s'exécute <strong>sur l'objet ambulance</strong> (<code>this</code> = <code>@1</code>).` },
          { l: [24, 11], pile: { main: [['am', '@1']], 'allumeGyrophare() de VehiculePrioritaire': [['this', '@1']] }, tas: [{ id: '1', type: 'Ambulance', champs: [['estDemarree', 'true'], ['gyrophare', 'true'], ['malade', 'null']] }],
            note: H`<code>allumeGyrophare()</code> est trouvée un niveau plus haut, dans <code>VehiculePrioritaire</code>. Même objet, autre attribut mis à jour.` },
          { l: [25, 18], pile: { main: [['am', '@1']], 'chercher() de Ambulance': [['this', '@1'], ['ma', '"Ali"']] }, tas: [{ id: '1', type: 'Ambulance', champs: [['estDemarree', 'true'], ['gyrophare', 'true'], ['malade', '"Ali"']] }],
            note: H`<code>chercher()</code> est écrite dans <code>Ambulance</code> même : trouvée tout de suite, sans remonter.` },
          { l: 25, pile: { main: [['am', '@1']] }, tas: [{ id: '1', type: 'Ambulance', champs: [['estDemarree', 'true'], ['gyrophare', 'true'], ['malade', '"Ali"']] }],
            note: H`Trois méthodes venues de trois classes ont travaillé sur <strong>le même objet</strong>. L'héritage ne crée pas un objet par niveau : il empile les attributs dans un seul objet.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class TestAmbulance {
            public static void main(String[] argv) {
                Ambulance am = new Ambulance();
                am.demarre();
                am.allumeGyrophare();
                am.chercher("Ali");
            }
        }
      `}
      <p>Les appels sont dans l'ordre des niveaux, mais ce n'est pas obligatoire : chaque méthode reste
      disponible tant que l'objet existe.</p>
    `,

    tp: H`
      <p><strong>TP3 ex.2</strong> : les différents types d'employés partent d'une même base. Si tu ajoutes
      un niveau, vérifie que la chaîne reste logique.</p>
      <p><strong>À observer :</strong> une méthode déclarée tout en haut est disponible tout en bas.</p>
    `,

    exercice: H`
      ${EX(H`<p><code>Ambulance</code> hérite de <code>VehiculePrioritaire</code>, qui hérite de <code>Voiture</code>.
        Quelles méthodes possède un objet <code>Ambulance</code> ?</p>`,
        H`<p><code>chercher()</code> (déclarée dans <code>Ambulance</code>), <code>allumeGyrophare()</code>
        (déclarée dans <code>VehiculePrioritaire</code>) et <code>demarre()</code> (déclarée dans
        <code>Voiture</code>).</p>`)}
      ${EX(H`<p>Dans quelle classe faut-il déclarer une méthode <code>arreter()</code> utile à toutes les
        voitures, y compris les ambulances ?</p>`,
        H`<p>Dans <code>Voiture</code>, le niveau le plus général. Toutes les sous-classes en hériteront.</p>`)}
    `,

    prerequis: H`<p><a href="#ch04-03">4.3</a> — <code>extends</code> ; <a href="#ch04-02">4.2</a> — relation « est-un ».</p>`
  },

  /* ======================================================================
     4.5 — Surcharge vs redéfinition
     ====================================================================== */
  {
    id: 'ch04-05',
    court: "Surcharge vs redéfinition",
    resume: "La surcharge ajoute une méthode avec d'autres paramètres ; la redéfinition remplace une méthode héritée à signature identique.",
    essentiel: [
      "<strong>Surcharge</strong> : même nom, <strong>paramètres différents</strong>. C'est une méthode ajoutée.",
      "<strong>Redéfinition</strong> : même nom, <strong>mêmes paramètres</strong>, même type de retour. La version fille remplace celle de la mère.",
      "Le type de retour seul ne suffit jamais à distinguer deux méthodes."
    ],
    titre: 'Surcharge et redéfinition : ne pas confondre',
    motsCles: 'surcharge overload redefinition override signature parametres type de retour override annotation',

    definition: H`
      <p><strong>Surcharger</strong>, c'est ajouter une méthode qui porte le même nom mais avec une
      <strong>liste de paramètres différente</strong> :</p>
      ${J`
        public class VehiculePrioritaire extends Voiture {
            public void demarre(int code) {    // surcharge : un paramètre en plus
                // ...
            }
        }
      `}
      <p><strong>Redéfinir</strong>, c'est écrire dans la fille une méthode avec le <strong>même nom</strong>,
      les <strong>mêmes paramètres</strong> et le <strong>même type de retour</strong> que dans la mère :</p>
      ${J`
        public class VoitureElectrique extends Voiture {
            @Override
            public void demarre() {            // redéfinition : signature identique
                // ...
            }
        }
      `}
      <div class="table-wrap"><table>
        <tr><th></th><th>Surcharge</th><th>Redéfinition</th></tr>
        <tr><td>But</td><td>ajouter une variante</td><td>spécialiser un comportement</td></tr>
        <tr><td>Nom</td><td>identique</td><td>identique</td></tr>
        <tr><td>Paramètres</td><td><strong>différents</strong></td><td><strong>identiques</strong></td></tr>
        <tr><td>Type de retour</td><td>libre</td><td><strong>identique</strong></td></tr>
        <tr><td>Dans la fille</td><td>nouvelle méthode en plus</td><td>version mère masquée</td></tr>
        <tr><td>Annotation</td><td>aucune</td><td><code>@Override</code> conseillé</td></tr>
      </table></div>
    `,

    racine: H`
      <h4>Pourquoi deux notions ?</h4>
      <p>Une voiture prioritaire a besoin d'un démarrage <strong>avec code</strong> : c'est une nouvelle
      méthode, donc une surcharge. Une voiture électrique a besoin d'un démarrage <strong>différent</strong>
      sans changer les paramètres : c'est une redéfinition.</p>
      <h4>Pourquoi le type de retour ne suffit pas ?</h4>
      <p>Quand tu écris <code>v.demarre()</code>, Java choisit d'abord avec le nom et les arguments.
      S'il y avait <code>void demarre()</code> et <code>boolean demarre()</code>, il ne saurait pas laquelle
      appeler : le type de retour ne fait pas partie de la signature.</p>
      <h4>À quoi sert <code>@Override</code> ?</h4>
      <p>C'est une vérification gratuite : si tu te trompes de paramètres, le compilateur te le dit au lieu
      de créer une surcharge sans le vouloir.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Deux méthodes nommées demarre',
        sous: 'La signature décide : paramètres identiques ou différents.',
        sens: 'h',
        noeuds: [
          { t: 'Même nom', s: 'demarre', kind: 'file', note: H`Le nom seul ne dit pas s'il s'agit d'une surcharge ou d'une redéfinition.` },
          { t: 'demarre()', s: 'aucun paramètre', via: 'compare', kind: 'tool', note: H`Signature identique à celle de <code>Voiture</code>.` },
          { t: 'Redéfinition', s: 'version fille', via: 'même signature', kind: 'out', note: H`La fille remplace le comportement pour ses objets. <code>@Override</code>.` },
          { t: 'demarre(int code)', s: 'un paramètre', via: 'autre signature', kind: 'tool', note: H`La liste de paramètres diffère : c'est une méthode ajoutée.` },
          { t: 'Surcharge', s: 'version en plus', via: 'paramètres différents', kind: 'out', note: H`Les deux méthodes existent : <code>demarre()</code> et <code>demarre(int)</code>.` }
        ]
      })}
      ${TRACE({
        titre: 'À l\'exécution : quelle méthode demarre est choisie ?',
        sous: 'Redéfinition : la version de la fille remplace. Surcharge : une version en plus, l\'ancienne reste.',
        code: H`
          public class Voiture {
              public void demarre() {
                  System.out.println("Voiture : démarrage");
              }
          }
          public class VoitureElectrique extends Voiture {
              @Override
              public void demarre() {
                  System.out.println("VoitureElectrique : disjoncteur");
              }
          }
          public class VehiculePrioritaire extends Voiture {
              public void demarre(int code) {
                  System.out.println("Code : " + code);
              }
          }
          // dans main :
          VoitureElectrique ve = new VoitureElectrique();
          VehiculePrioritaire vp = new VehiculePrioritaire();
          ve.demarre();
          vp.demarre();
          vp.demarre(1234);
        `,
        steps: [
          { l: [18, 19], pile: { main: [['ve', '@1'], ['vp', '@2']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [] }, { id: '2', type: 'VehiculePrioritaire', champs: [] }],
            note: H`Deux objets. <code>VoitureElectrique</code> a <strong>redéfini</strong> <code>demarre()</code> ; <code>VehiculePrioritaire</code> a <strong>surchargé</strong> avec <code>demarre(int)</code>.` },
          { l: [20, 9], pile: { main: [['ve', '@1'], ['vp', '@2']], 'demarre() de VoitureElectrique': [['this', '@1']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [] }, { id: '2', type: 'VehiculePrioritaire', champs: [] }], out: 'VoitureElectrique : disjoncteur',
            note: H`<code>ve.demarre()</code> : la fille a une version avec la <strong>même signature</strong>. C'est elle qui s'exécute ; celle de <code>Voiture</code> est masquée.` },
          { l: [21, 3], pile: { main: [['ve', '@1'], ['vp', '@2']], 'demarre() de Voiture': [['this', '@2']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [] }, { id: '2', type: 'VehiculePrioritaire', champs: [] }], out: 'Voiture : démarrage',
            note: H`<code>vp.demarre()</code> sans argument : <code>VehiculePrioritaire</code> n'a pas de <code>demarre()</code> sans paramètre. Java remonte et exécute celle de <code>Voiture</code>. La surcharge n'a <strong>rien remplacé</strong>.` },
          { l: [22, 14], pile: { main: [['ve', '@1'], ['vp', '@2']], 'demarre(int code) de VehiculePrioritaire': [['this', '@2'], ['code', '1234']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [] }, { id: '2', type: 'VehiculePrioritaire', champs: [] }], out: 'Code : 1234',
            note: H`<code>vp.demarre(1234)</code> : un argument <code>int</code>, donc Java choisit <code>demarre(int code)</code>. Le choix se fait avec <strong>le nombre et le type des arguments</strong>.` },
          { l: 22, pile: { main: [['ve', '@1'], ['vp', '@2']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [] }, { id: '2', type: 'VehiculePrioritaire', champs: [] }],
            note: H`Bilan, comme dans le cours : <code>vp</code> possède <strong>deux</strong> méthodes <code>demarre</code>, <code>ve</code> n'en possède qu'<strong>une</strong> (la sienne a remplacé celle de la mère).` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Voiture {
            public void demarre() {
                System.out.println("Voiture : démarrage");
            }
        }

        public class VoitureElectrique extends Voiture {
            @Override
            public void demarre() {                 // redéfinition
                System.out.println("VoitureElectrique : disjoncteur");
            }
        }

        public class VehiculePrioritaire extends Voiture {
            public void demarre(int code) {         // surcharge
                System.out.println("Code : " + code);
            }
        }
      `}
      ${O`
        VoitureElectrique : disjoncteur
        Code : 1234
      `}
    `,

    tp: H`
      <p><strong>TP3 ex.2</strong> : la méthode de calcul du salaire est <strong>redéfinie</strong> dans chaque
      type d'employé ; les constructeurs, eux, sont <strong>surchargés</strong>.</p>
      <p><strong>À observer :</strong> ne confonds pas « même nom + paramètres différents » avec
      « même nom + mêmes paramètres ».</p>
    `,

    exercice: H`
      ${EX(H`<p>Classe ces deux méthodes : surcharge ou redéfinition ?</p>${J`
          public void afficher() { }
          public void afficher(String prefixe) { }
        `}`,
        H`<p><strong>Surcharge</strong> : même nom, paramètres différents. Les deux méthodes existent.</p>`)}
      ${EX(H`<p>Pourquoi ceci ne compile-t-il pas ?</p>${J`
          public void calculer() { }
          public int calculer() { return 0; }
        `}`,
        H`<p>Les deux méthodes ont la <strong>même signature</strong> (nom + aucun paramètre). Le type de retour
        ne les distingue pas. Le compilateur signale une méthode déjà définie.</p>`)}
      ${EX(H`<p>Tu écris <code>@Override public void demare()</code> dans la fille. Que fait le compilateur ?</p>`,
        H`<p>Il refuse : aucune méthode <code>demare()</code> (sans <code>r</code>) n'existe dans la mère.
        Sans <code>@Override</code>, tu aurais créé une méthode en plus, sans t'en rendre compte.</p>`)}
    `,

    prerequis: H`<p><a href="#ch02-10">2.10</a> — surcharge ; <a href="#ch03-08">3.8</a> — messages ; <a href="#ch04-03">4.3</a> — <code>extends</code>.</p>`
  },

  /* ======================================================================
     4.6 — super (méthodes)
     ====================================================================== */
  {
    id: 'ch04-06',
    court: "super : appeler la version mère",
    resume: "Une redéfinition masque la méthode de la mère ; super.methode() permet de la réutiliser.",
    essentiel: [
      "<code>super.demarre()</code> appelle la version de la <strong>classe mère</strong>, même si la fille l'a redéfinie.",
      "<code>super</code> n'est pas un objet : c'est un moyen d'accéder à la partie mère de <code>this</code>.",
      "On l'utilise pour <strong>ajouter</strong> un comportement sans recopier celui de la mère."
    ],
    titre: 'super : réutiliser une méthode redéfinie',
    motsCles: 'super methode redefinition super.demarre masquee reutiliser code mere',

    definition: H`
      <p>Quand la fille redéfinit <code>demarre()</code>, la version de la mère est <strong>masquée</strong>
      pour les objets de la fille. Mais on peut encore l'appeler avec <code>super</code> :</p>
      ${J`
        public class Voiture {
            private boolean estDemarree;
            public void demarre() {
                estDemarree = true;
            }
        }

        public class VoitureElectrique extends Voiture {
            private boolean disjoncteur;

            @Override
            public void demarre() {
                disjoncteur = true;
                super.demarre();       // exécute aussi le demarre() de Voiture
            }
        }
      `}
      <p>Après <code>ve.demarre()</code>, les deux attributs sont à <code>true</code>. Sans
      <code>super.demarre()</code>, <code>estDemarree</code> resterait à <code>false</code>.</p>
      <p><code>super.methode()</code> ne peut pas être utilisé n'importe où : il faut être dans la classe
      fille. On ne peut pas écrire <code>super</code> depuis <code>main</code>.</p>
    `,

    racine: H`
      <h4>Pourquoi ne pas recopier le code de la mère ?</h4>
      <p>Parce que la mère peut changer. Si <code>Voiture.demarre()</code> ajoute une vérification demain,
      toutes les filles qui appellent <code>super.demarre()</code> en profiteront. Une copie, elle, resterait
      fausse.</p>
      <h4>Pourquoi la mère est-elle « masquée » ?</h4>
      <p>Pour un objet <code>VoitureElectrique</code>, la méthode la plus précise est celle de
      <code>VoitureElectrique</code>. C'est elle qui doit s'exécuter. <code>super</code> est la porte de
      secours vers la version précédente.</p>
      <h4>super ou this ?</h4>
      <p><code>this</code> désigne l'objet courant, avec sa version la plus précise. <code>super</code>
      désigne la même partie « mère » de cet objet. Ce n'est pas un deuxième objet en mémoire.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 've.demarre() : la fille, puis la mère',
        sous: 'L\'objet contient les attributs des deux niveaux. La pile montre les deux appels.',
        code: H`
          public class Voiture {
              private boolean estDemarree;
              public void demarre() {
                  estDemarree = true;
              }
          }
          public class VoitureElectrique extends Voiture {
              private boolean disjoncteur;
              @Override
              public void demarre() {
                  disjoncteur = true;
                  super.demarre();
              }
          }
          // dans main :
          VoitureElectrique ve = new VoitureElectrique();
          ve.demarre();
        `,
        steps: [
          { l: 16, pile: { main: [['ve', '@1']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [['estDemarree', 'false'], ['disjoncteur', 'false']] }],
            note: H`L'objet est créé avec les attributs hérités (<code>estDemarree</code>) et ajoutés (<code>disjoncteur</code>).` },
          { l: [17, 10], pile: { main: [['ve', '@1']], 'demarre() de VoitureElectrique': [['this', '@1']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [['estDemarree', 'false'], ['disjoncteur', 'false']] }],
            note: H`L'appel entre dans la version <strong>redéfinie</strong> : celle de <code>VoitureElectrique</code>.` },
          { l: 11, pile: { main: [['ve', '@1']], 'demarre() de VoitureElectrique': [['this', '@1']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [['estDemarree', 'false'], ['disjoncteur', 'true']] }],
            note: H`<code>disjoncteur = true;</code> : la partie ajoutée par la fille.` },
          { l: [12, 4], pile: { main: [['ve', '@1']], 'demarre() de VoitureElectrique': [['this', '@1']], 'demarre() de Voiture': [['this', '@1']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [['estDemarree', 'true'], ['disjoncteur', 'true']] }],
            note: H`<code>super.demarre()</code> ouvre un deuxième appel : la mère travaille sur le <strong>même objet</strong> <code>@1</code>.` },
          { l: 17, pile: { main: [['ve', '@1']] }, tas: [{ id: '1', type: 'VoitureElectrique', champs: [['estDemarree', 'true'], ['disjoncteur', 'true']] }],
            note: H`Les deux méthodes sont revenues. L'objet est complètement démarré.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Voiture {
            private boolean estDemarree;

            public void demarre() {
                estDemarree = true;
            }
            public boolean estDemarree() {          // sélecteur
                return estDemarree;
            }
        }

        public class VoitureElectrique extends Voiture {
            private boolean disjoncteur;

            @Override
            public void demarre() {
                disjoncteur = true;
                super.demarre();                    // la version de Voiture
            }
            public boolean disjoncteurActif() {     // sélecteur
                return disjoncteur;
            }
        }

        public class TestDemarrage {
            public static void main(String[] argv) {
                VoitureElectrique ve = new VoitureElectrique();
                ve.demarre();
                System.out.println(ve.estDemarree());       // hérité de Voiture
                System.out.println(ve.disjoncteurActif());
            }
        }
      `}
      ${O`
        true
        true
      `}
      <p>Un seul objet, deux méthodes <code>demarre()</code> exécutées, deux attributs mis à jour.
      Enlève <code>super.demarre();</code> : la première ligne devient <code>false</code>.</p>
    `,

    tp: H`
      <p><strong>TP3 ex.2</strong> : quand une fille redéfinit un calcul, demande-toi si elle doit
      <strong>réutiliser</strong> la version de la mère avec <code>super</code>.</p>
      <p><strong>À observer :</strong> la version de la mère n'est pas perdue ; elle est seulement masquée.</p>
    `,

    exercice: H`
      ${EX(H`<p>Que vaut <code>estDemarree</code> si <code>VoitureElectrique.demarre()</code> écrit seulement
        <code>disjoncteur = true;</code> sans <code>super.demarre()</code> ?</p>`,
        H`<p><code>false</code>. La version de la mère n'est pas exécutée : elle est masquée, pas appelée
        automatiquement.</p>`)}
      ${EX(H`<p>Écris la méthode <code>demarre()</code> de <code>VehiculePrioritaire</code> pour qu'elle allume
        le gyrophare <strong>puis</strong> démarre la voiture.</p>`,
        H`${J`
          @Override
          public void demarre() {
              gyrophare = true;
              super.demarre();
          }
        `}`)}
      ${EX(H`<p>Vrai ou faux : « <code>super</code> crée un deuxième objet de la classe mère » ?</p>`,
        H`<p><strong>Faux.</strong> <code>super</code> donne accès à la partie mère du <strong>même</strong>
        objet. Il n'y a qu'un seul objet en mémoire.</p>`)}
    `,

    prerequis: H`<p><a href="#ch04-05">4.5</a> — redéfinition ; <a href="#ch03-10">3.10</a> — <code>this</code>.</p>`
  },

  /* ======================================================================
     4.7 — Constructeurs et héritage
     ====================================================================== */
  {
    id: 'ch04-07',
    court: "Constructeurs et héritage",
    resume: "La mère se construit avant la fille : super(...) doit être la première instruction du constructeur fils.",
    essentiel: [
      "Un constructeur fils commence par construire la partie mère avec <code>super(...)</code>.",
      "Si tu n'écris rien, Java insère <code>super()</code> en première instruction.",
      "L'ordre est toujours : <strong>mère d'abord</strong>, fille ensuite. L'exemple A → B → C le montre."
    ],
    titre: "Constructeurs et héritage : l'ordre A → B → C",
    motsCles: 'constructeur super premiere instruction chainage a b c ordre execution implicite',

    definition: H`
      <p>Un constructeur fils ne peut pas initialiser directement les attributs privés de la mère. Il doit
      d'abord construire la partie mère :</p>
      ${J`
        public class VehiculePrioritaire extends Voiture {
            private boolean gyrophare;

            public VehiculePrioritaire(int puissance) {
                super(puissance);          // première instruction
                this.gyrophare = false;
            }
        }
      `}
      <p><strong>Règle :</strong> <code>super(...)</code> doit être la <strong>première instruction</strong> du
      constructeur. Même règle pour <code>this(...)</code>, qui appelle un autre constructeur de la même classe.</p>
      ${CALL('info', 'Avec Java 25 et plus', H`<p>Depuis <strong>Java 25</strong> (tu as Java 27), on peut
        écrire quelques instructions <strong>avant</strong> <code>super(...)</code>, à condition qu'elles
        n'utilisent pas l'objet en construction (pas de <code>this</code>, pas d'appel de méthode de l'objet).
        Pour l'examen, place toujours <code>super(...)</code> en premier : c'est toujours correct.</p>`)}
      <p>Si tu n'écris ni <code>super(...)</code> ni <code>this(...)</code>, Java ajoute automatiquement
      <code>super()</code> au début. Il faut donc qu'un constructeur <strong>sans paramètre</strong> existe dans
      la mère (voir 4.8).</p>
    `,

    racine: H`
      <h4>Pourquoi la mère d'abord ?</h4>
      <p>La fille utilise des attributs et des méthodes hérités. Ils doivent exister avant que la fille
      commence à travailler. Construire la mère d'abord garantit que la base est prête.</p>
      <h4>Pourquoi « première instruction » ?</h4>
      <p>Parce que la partie mère doit être prête avant que la fille utilise l'objet. Avant
      <code>super(...)</code>, l'objet n'est construit qu'à moitié : l'utiliser (<code>this</code>, une méthode
      de l'objet) serait dangereux, et le compilateur refuse. Le plus simple et le plus sûr :
      <code>super(...)</code> tout en haut.</p>
      <h4>Et l'ordre des affichages ?</h4>
      <p>Les constructeurs s'empilent : A s'exécute, revient, puis B continue, revient, puis C continue.
      Le premier affiché est donc celui de la classe la plus haute.</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'new C(" et Message du main") : A, B, puis C',
        sous: "L'exemple du cours. Regarde la pile et la console : la mère parle toujours en premier.",
        code: H`
          public class A {
              public A() {
                  System.out.println("Classe A");
              }
          }

          public class B extends A {
              public B(String message) {
                  super();                         // Java l'aurait inséré
                  System.out.println("Classe B");
                  System.out.println(message);
              }
          }

          public class C extends B {
              public C(String debut) {
                  super("Message issu C" + debut);
                  System.out.println("Classe C");
                  System.out.println("Fin");
              }
          }

          public class Test {
              public static void main(String[] argv) {
                  new C(" et Message du main");
              }
          }
        `,
        steps: [
          { l: 25, pile: { main: [] }, tas: [{ id: '1', type: 'C', champs: [] }], note: H`<code>new C(...)</code> réserve <strong>un seul objet</strong> <code>C</code> dans le tas, puis appelle le constructeur de <code>C</code>.` },
          { l: 17, pile: { main: [], 'C(String debut)': [['this', '@1'], ['debut', '" et Message du main"']] }, tas: [{ id: '1', type: 'C', champs: [] }], note: H`Première instruction de <code>C</code> : <code>super(...)</code>. On part vers le constructeur de <code>B</code>, rien n'est encore affiché.` },
          { l: 9, pile: { main: [], 'C(String debut)': [['this', '@1'], ['debut', '" et Message du main"']], 'B(String message)': [['this', '@1'], ['message', '"Message issu C et Message du main"']] }, tas: [{ id: '1', type: 'C', champs: [] }], note: H`<code>B</code> commence par <code>super()</code> : Java remonte encore, vers <code>A</code>. Les trois constructeurs travaillent sur le <strong>même objet</strong> <code>@1</code>.` },
          { l: 3, pile: { main: [], 'C(String debut)': [['this', '@1'], ['debut', '" et Message du main"']], 'B(String message)': [['this', '@1'], ['message', '"Message issu C et Message du main"']], 'A()': [['this', '@1']] }, tas: [{ id: '1', type: 'C', champs: [] }], out: 'Classe A', note: H`<code>A</code> est la classe la plus haute (au-dessus, il y a seulement <code>Object</code>) : son constructeur affiche en premier.` },
          { l: 10, pile: { main: [], 'C(String debut)': [['this', '@1'], ['debut', '" et Message du main"']], 'B(String message)': [['this', '@1'], ['message', '"Message issu C et Message du main"']] }, tas: [{ id: '1', type: 'C', champs: [] }], out: 'Classe B', note: H`<code>A</code> a fini. On revient dans <code>B</code>, qui continue après son <code>super()</code>.` },
          { l: 11, pile: { main: [], 'C(String debut)': [['this', '@1'], ['debut', '" et Message du main"']], 'B(String message)': [['this', '@1'], ['message', '"Message issu C et Message du main"']] }, tas: [{ id: '1', type: 'C', champs: [] }], out: 'Message issu C et Message du main', note: H`<code>B</code> affiche le message reçu de <code>C</code>.` },
          { l: 18, pile: { main: [], 'C(String debut)': [['this', '@1'], ['debut', '" et Message du main"']] }, tas: [{ id: '1', type: 'C', champs: [] }], out: 'Classe C', note: H`<code>B</code> a fini. On revient dans <code>C</code>, qui poursuit à son tour.` },
          { l: 19, pile: { main: [], 'C(String debut)': [['this', '@1'], ['debut', '" et Message du main"']] }, tas: [{ id: '1', type: 'C', champs: [] }], out: 'Fin', note: H`Dernière instruction de <code>C</code>. L'objet est complètement construit.` },
          { l: 25, pile: { main: [] }, tas: [{ id: '1', type: 'C', champs: [], gc: true }], note: H`Tous les constructeurs sont revenus. Personne ne garde la référence : l'objet pourra être ramassé par le GC. Console : A, B, message, C, Fin.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class TestConstructeurs {
            public static void main(String[] argv) {
                new C(" et Message du main");
            }
        }
      `}
      ${O`
        Classe A
        Classe B
        Message issu C et Message du main
        Classe C
        Fin
      `}
      <p>Retiens l'ordre : <strong>la mère d'abord</strong>, puis la fille. Le message passé à
      <code>super(...)</code> arrive dans le constructeur de la mère.</p>
    `,

    tp: H`
      <p><strong>TP3 ex.2</strong> : les classes filles auront plusieurs constructeurs à écrire. Chaque
      constructeur doit d'abord appeler celui de la mère.</p>
      <p><strong>À observer :</strong> l'ordre d'initialisation quand tu ajoutes des affichages temporaires
      dans les constructeurs.</p>
    `,

    exercice: H`
      ${EX(H`<p>Que s'affiche-t-il ?</p>${J`
          class A { public A() { System.out.println("A"); } }
          class B extends A { public B() { System.out.println("B"); } }
          new B();
        `}`,
        H`<p><code>A</code> puis <code>B</code>. Le constructeur de <code>B</code> commence par le
        <code>super()</code> implicite, qui exécute <code>A</code>.</p>`)}
      ${EX(H`<p>Pourquoi ce constructeur ne compile-t-il pas ?</p>${J`
          public VoitureElectrique() {
              demarre();
              super();
          }
        `}`,
        H`<p><code>super()</code> doit être la <strong>première instruction</strong>.
        Et même avec Java 25+, c'est refusé : <code>demarre()</code> utilise l'objet alors que sa partie mère
        n'est pas encore construite. Il faut placer <code>super();</code> avant.</p>`)}
      ${EX(H`<p><strong>Type examen.</strong> Que s'affiche-t-il ?</p>${J`
          class Lampe {
              protected int watts;
              public Lampe(int w) {
                  watts = w;
                  System.out.println("Lampe " + watts);
              }
              public void allumer() {
                  System.out.println("Lampe allumée");
              }
          }
          class LampeLED extends Lampe {
              public LampeLED() {
                  super(5);
                  System.out.println("LED");
              }
              @Override
              public void allumer() {
                  super.allumer();
                  System.out.println("LED allumée, " + watts + " W");
              }
          }
          // dans main :
          LampeLED l = new LampeLED();
          l.allumer();
        `}`,
        H`${O`
          Lampe 5
          LED
          Lampe allumée
          LED allumée, 5 W
        `}<p><code>new LampeLED()</code> : <code>super(5)</code> construit d'abord la partie <code>Lampe</code> (« Lampe 5 »),
        puis la fille finit (« LED »). <code>l.allumer()</code> exécute la version <strong>redéfinie</strong>, qui
        commence par <code>super.allumer()</code> (« Lampe allumée »), puis ajoute sa ligne. <code>watts</code> est
        <code>protected</code> : la fille peut le lire.</p>`)}
      ${EX(H`<p>Un constructeur fils n'écrit ni <code>super(...)</code> ni <code>this(...)</code>. Que fait Java ?</p>`,
        H`<p>Il insère <code>super();</code> tout seul. Si la mère n'a pas de constructeur sans paramètre,
        la compilation échoue.</p>`)}
    `,

    prerequis: H`<p><a href="#ch03-07">3.7</a> — constructeurs ; <a href="#ch04-06">4.6</a> — <code>super</code> ; <a href="#ch04-03">4.3</a> — constructeurs non hérités.</p>`
  },

  /* ======================================================================
     4.8 — Constructeur par défaut
     ====================================================================== */
  {
    id: 'ch04-08',
    court: "Constructeur par défaut",
    resume: "Java ajoute un constructeur sans paramètre seulement si aucun constructeur n'est écrit.",
    essentiel: [
      "Sans constructeur écrit, Java fournit un constructeur <strong>sans paramètre</strong>.",
      "Ce constructeur initialise les attributs (0, false, null) et appelle <code>super()</code>.",
      "Dès qu'un constructeur est écrit, le constructeur par défaut <strong>disparaît</strong>."
    ],
    titre: 'Le constructeur par défaut (et sa disparition)',
    motsCles: 'constructeur par defaut implicite disparait super() erreur compilation livre',

    definition: H`
      <p>Si une classe ne définit <strong>aucun</strong> constructeur, Java en ajoute un :</p>
      ${J`
        public class Livre {
            private String titre;
            private int nbPages;
            // aucun constructeur écrit
        }
      `}
      <p>Java traite cette classe comme si tu avais écrit :</p>
      ${J`
        public Livre() {
            super();              // appelle le constructeur de Object
            // les attributs prennent leur valeur par défaut : null, 0...
        }
      `}
      <p>Mais si tu écris <code>public Livre(String titre)</code>, le constructeur sans paramètre
      <strong>n'existe plus</strong>. Une classe fille qui appelle <code>super()</code> implicitement ne
      compile alors plus :</p>
      ${J`
        public class Livre {
            public Livre(String titre) { /* ... */ }
        }

        public class LivrePoche extends Livre {
            public LivrePoche() {
                // Java insère super();  → ERREUR : Livre() n'existe pas
            }
        }
      `}
    `,

    racine: H`
      <h4>Pourquoi Java ajoute-t-il ce constructeur ?</h4>
      <p>Pour que <code>new Livre()</code> fonctionne sans que tu écrives un constructeur vide. C'est pratique
      pour les classes simples.</p>
      <h4>Pourquoi disparaît-il ?</h4>
      <p>Parce qu'un constructeur explicite signifie que tu veux contrôler la création. Java ne devine pas
      quelles valeurs donner aux attributs. Il te laisse donc écrire tous les constructeurs nécessaires.</p>
      <h4>Comment réparer l'erreur ?</h4>
      <p>Deux solutions : appeler explicitement <code>super("un titre");</code> dans la fille, ou ajouter
      un constructeur <code>public Livre() { }</code> dans la mère. La première est souvent plus claire.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Quand le constructeur par défaut existe',
        sous: "Il existe tant qu'aucun constructeur n'est écrit, puis il disparaît.",
        sens: 'h',
        noeuds: [
          { t: 'Aucun constructeur', s: 'dans la classe', kind: 'file', note: H`La classe ne définit rien pour la création.` },
          { t: 'Java en ajoute un', s: 'Classe() { super(); }', via: 'implicitement', kind: 'tool', note: H`Sans paramètre, il initialise les attributs et appelle la mère.` },
          { t: 'Un constructeur est écrit', s: 'même avec des paramètres', via: 'ensuite', kind: 'tool', note: H`Le constructeur par défaut n'est plus généré.` },
          { t: 'La fille appelle super()', s: 'aucun Livre()', via: 'erreur', kind: 'out', note: H`Le compilateur refuse : il faut <code>super(...)</code> avec les bons arguments.` }
        ]
      })}
      ${TRACE({
        titre: 'new Livre() : le constructeur que Java a ajouté',
        sous: 'Aucun constructeur écrit : Java en fournit un, sans paramètre, qui appelle super().',
        code: H`
          public class Livre {
              private String titre;
              private int nbPages;
              // aucun constructeur écrit. Java ajoute :
              // public Livre() { super(); }
          }
          // dans main :
          Livre l = new Livre();
        `,
        steps: [
          { l: 8, pile: { main: [['l', '?']] }, tas: [{ id: '1', type: 'Livre', champs: [['titre', 'null'], ['nbPages', '0']] }],
            note: H`<code>new</code> réserve l'objet dans le tas. Les attributs reçoivent tout de suite leur <strong>valeur par défaut</strong> : <code>null</code> pour un objet, <code>0</code> pour un <code>int</code>.` },
          { l: [8, 5], pile: { main: [['l', '?']], 'Livre() ajouté par Java': [['this', '@1']] }, tas: [{ id: '1', type: 'Livre', champs: [['titre', 'null'], ['nbPages', '0']] }],
            note: H`Java appelle le constructeur <strong>par défaut</strong>. Tu ne l'as pas écrit : le compilateur l'a ajouté parce que la classe n'en a <strong>aucun</strong>.` },
          { l: 5, pile: { main: [['l', '?']], 'Livre() ajouté par Java': [['this', '@1']], 'Object()': [['this', '@1']] }, tas: [{ id: '1', type: 'Livre', champs: [['titre', 'null'], ['nbPages', '0']] }],
            note: H`Il contient seulement <code>super()</code> : on remonte à la mère, ici <code>Object</code>. Son constructeur ne fait rien de visible.` },
          { l: 8, pile: { main: [['l', '@1']] }, tas: [{ id: '1', type: 'Livre', champs: [['titre', 'null'], ['nbPages', '0']] }],
            note: H`Les constructeurs sont revenus, <code>l</code> reçoit la référence. Le livre existe, mais ses attributs sont « vides ». Si tu écris <code>Livre(String titre)</code>, ce constructeur sans paramètre <strong>disparaît</strong>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Livre {
            private String titre;

            public Livre(String titre) {
                this.titre = titre;
            }
        }

        public class LivrePoche extends Livre {
            public LivrePoche() {
                super("titre inconnu");     // répare l'erreur
            }
        }
      `}
      ${O`
        $ javac Livre.java LivrePoche.java
      `}
    `,

    tp: H`
      <p><strong>TP3 ex.2</strong> : plusieurs classes filles auront deux constructeurs. Vérifie à chaque
      fois quel constructeur de la mère est appelé.</p>
      <p><strong>À observer :</strong> l'erreur « constructor … cannot be applied to given types » quand <code>super()</code>
      ne trouve pas de constructeur sans paramètre.</p>
    `,

    exercice: H`
      ${EX(H`<p>La classe <code>Lampe</code> définit seulement <code>Lampe(int watts)</code>. La classe
        <code>LampeConnectee</code> écrit un constructeur vide. Que se passe-t-il ?</p>`,
        H`<p>Erreur de compilation : Java insère <code>super()</code>, mais <code>Lampe()</code> n'existe pas.
        Il faut écrire <code>super(watts)</code> ou ajouter <code>Lampe()</code>.</p>`)}
      ${EX(H`<p>Vrai ou faux : « le constructeur par défaut existe toujours, même si j'écris un autre
        constructeur » ?</p>`,
        H`<p><strong>Faux.</strong> Il n'est généré que si la classe n'écrit <strong>aucun</strong> constructeur.</p>`)}
      ${EX(H`<p>Que fait exactement le constructeur par défaut ?</p>`,
        H`<p>Il initialise les attributs à leur valeur par défaut
        (<code>0</code>, <code>false</code>, <code>null</code>) et appelle <code>super()</code>.</p>`)}
    `,

    prerequis: H`<p><a href="#ch04-07">4.7</a> — constructeurs et <code>super</code> ; <a href="#ch03-07">3.7</a> — constructeur par défaut.</p>`
  },

  /* ======================================================================
     4.9 — La classe Object
     ====================================================================== */
  {
    id: 'ch04-09',
    court: "La classe Object",
    resume: "Toute classe hérite de Object, qui fournit notamment toString() ; on peut le redéfinir.",
    essentiel: [
      "<code>Object</code> est la racine de toutes les classes : <code>extends Object</code> est implicite.",
      "Le <code>toString()</code> hérité affiche le nom de la classe et un numéro, pas les attributs.",
      "On le redéfinit avec <code>@Override</code> pour afficher un texte utile ; <code>println</code> l'appelle automatiquement."
    ],
    titre: 'La classe Object et la redéfinition de toString()',
    motsCles: 'object racine tostring println getclass hashcode redefinition affichage',

    definition: H`
      <p><code>Object</code> est la classe la plus haute de Java. Toute classe hérite d'elle, directement
      ou indirectement :</p>
      ${J`
        public class Voiture extends Object {   // extends Object est implicite
            private int puissance;
            public Voiture(int p) { puissance = p; }
        }
      `}
      <p>Sans redéfinition, <code>toString()</code> renvoie une chaîne du genre
      <code>Voiture@1b6d3586</code> : le nom de la classe (<code>getClass().getName()</code>), un <code>@</code>,
      puis un numéro propre à l'objet (son <code>hashCode()</code>, écrit en hexadécimal = base 16).</p>
      ${J`
        Voiture maVoiture = new Voiture(5);
        System.out.println(maVoiture);   // Voiture@1b6d3586 (le numéro varie)
      `}
      <p>On peut écrire une version plus lisible :</p>
      ${J`
        @Override
        public String toString() {
            return "Puissance:" + puissance;
        }
      `}
      <p>Alors <code>System.out.println(maVoiture)</code> affiche <code>Puissance:5</code>.
      <code>println</code> appelle <code>toString()</code> tout seul.</p>
    `,

    racine: H`
      <h4>Pourquoi une racine unique ?</h4>
      <p>Parce que tout objet doit avoir un minimum commun : pouvoir être affiché, comparé, identifié.
      <code>Object</code> fournit ces méthodes de base. Même une classe que tu écris sans rien hériter
      les possède.</p>
      <h4>Pourquoi redéfinir toString() ?</h4>
      <p>Le texte par défaut ne dit rien des données. Pour un débogage ou un affichage, tu veux voir la
      puissance, le titre ou le solde. C'est toi qui sais ce qui est utile.</p>
      <h4>Pourquoi @Override ?</h4>
      <p>Pour prouver au compilateur que tu redéfinis bien une méthode existante. Si tu écris
      <code>tostring()</code> avec une minuscule, il te prévient au lieu de créer une méthode inutile.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Ce que fait println(maVoiture)',
        sous: 'Sans redéfinition, puis avec une redéfinition de toString().',
        sens: 'h',
        noeuds: [
          { t: 'println(maVoiture)', s: 'affichage demandé', kind: 'tool', note: H`<code>println</code> ne connaît pas ta classe : il demande une chaîne à l'objet.` },
          { t: 'toString() hérité', s: 'vient de Object', via: 'cherche', kind: 'file', note: H`Toute classe possède déjà cette méthode, même sans l'écrire.` },
          { t: 'Voiture@1b6d3586', s: 'nom + @ + numéro', via: 'par défaut', kind: 'out', note: H`Utile pour identifier l'objet, inutile pour comprendre son état.` },
          { t: 'toString() redéfini', s: 'dans Voiture', via: 'autre version', kind: 'tool', note: H`La version la plus précise est utilisée pour les objets de <code>Voiture</code>.` },
          { t: 'Puissance:5', s: 'texte lisible', via: 'affiche', kind: 'out', note: H`Le même appel affiche maintenant les données choisies.` }
        ]
      })}
      ${TRACE({
        titre: 'println(maVoiture) : qui appelle toString() ?',
        sous: 'println reçoit une référence. Il demande une chaîne à l\'objet, puis l\'affiche.',
        code: H`
          public class Voiture {
              private int puissance;
              public Voiture(int p) {
                  puissance = p;
              }
              @Override
              public String toString() {
                  return "Puissance:" + puissance;
              }
          }
          // dans main :
          Voiture maVoiture = new Voiture(5);
          System.out.println(maVoiture);
        `,
        steps: [
          { l: 12, pile: { main: [['maVoiture', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '5']] }],
            note: H`Un objet <code>Voiture</code> avec <code>puissance = 5</code>. <code>maVoiture</code> contient sa référence.` },
          { l: 13, pile: { main: [['maVoiture', '@1']], 'println(Object x)': [['x', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '5']] }],
            note: H`<code>println</code> reçoit une <strong>copie de la référence</strong>. Il ne connaît pas la classe <code>Voiture</code> : il sait seulement que tout objet possède <code>toString()</code> (hérité d'<code>Object</code>).` },
          { l: [13, 8], pile: { main: [['maVoiture', '@1']], 'println(Object x)': [['x', '@1']], 'toString() de Voiture': [['this', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '5']] }],
            note: H`Java cherche <code>toString()</code> en partant de la classe de l'objet : <code>Voiture</code> l'a redéfinie, c'est elle qui s'exécute. Elle renvoie <code>"Puissance:5"</code>.` },
          { l: 13, pile: { main: [['maVoiture', '@1']], 'println(Object x)': [['x', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '5']] }], out: 'Puissance:5',
            note: H`<code>println</code> récupère la chaîne et l'affiche.` },
          { l: 13, pile: { main: [['maVoiture', '@1']] }, tas: [{ id: '1', type: 'Voiture', champs: [['puissance', '5']] }],
            note: H`Expérience : supprime le <code>toString()</code> de <code>Voiture</code>. À l'étape 3, Java remonte jusqu'à <code>Object</code>, et l'affichage devient <code>Voiture@1b6d3586</code> (nom de la classe + @ + numéro).` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class Voiture {
            private int puissance;

            public Voiture(int p) {
                puissance = p;
            }

            @Override
            public String toString() {
                return "Puissance:" + puissance;
            }
        }

        public class Test {
            public static void main(String[] argv) {
                Voiture maVoiture = new Voiture(5);
                System.out.println(maVoiture);          // Puissance:5
            }
        }
      `}
      ${O`
        Puissance:5
      `}
    `,

    tp: H`
      <p><strong>TP3 ex.1</strong> : chaque classe devra redéfinir <code>toString()</code>. C'est ce qui
      rendra les affichages de l'application lisibles.</p>
      <p><strong>À observer :</strong> ce que <code>println</code> affiche avant et après ta redéfinition.</p>
    `,

    exercice: H`
      ${EX(H`<p>Quelle est la super-classe d'une classe <code>Lampe</code> qui n'écrit pas <code>extends</code> ?</p>`,
        H`<p><code>Object</code>. Le compilateur ajoute <code>extends Object</code> implicitement.</p>`)}
      ${EX(H`<p>Écris un <code>toString()</code> pour <code>Lampe</code> qui renvoie <code>"allumee"</code> ou
        <code>"eteinte"</code>.</p>`,
        H`${J`
          @Override
          public String toString() {
              if (allumee) {
                  return "allumee";
              }
              return "eteinte";
          }
        `}`)}
      ${EX(H`<p>Que se passe-t-il si tu écris <code>public String tostring()</code> avec
        <code>@Override</code> ?</p>`,
        H`<p>Erreur de compilation : la méthode de <code>Object</code> s'écrit <code>toString</code> avec un
        <code>S</code> majuscule. Sans <code>@Override</code>, tu aurais créé une méthode qui ne remplace rien.</p>`)}
    `,

    prerequis: H`<p><a href="#ch04-05">4.5</a> — redéfinition ; <a href="#ch03-03">3.3</a> — objet et classe.</p>`
  },

  /* ======================================================================
     4.10 — protected
     ====================================================================== */
  {
    id: 'ch04-10',
    court: "protected",
    resume: "protected ouvre un membre à la classe, à ses sous-classes et aux classes du même paquet.",
    essentiel: [
      "<code>protected</code> = accessible dans la classe, dans ses <strong>sous-classes</strong> et dans le <strong>même paquet</strong>.",
      "Il sert quand la fille a besoin de la méthode ou de l'attribut, mais pas le code extérieur.",
      "Le cours protège <code>demarre()</code> pour forcer l'appel à <code>demarre(int code)</code>."
    ],
    titre: 'protected : ouvrir aux sous-classes',
    motsCles: 'protected visibilite sous-classe paquet package demarre code acces private public',

    definition: H`
      <p><code>protected</code> est un niveau d'accès entre <code>private</code> et <code>public</code> :</p>
      <div class="table-wrap"><table>
        <tr><th>Modificateur</th><th>Même classe</th><th>Même paquet</th><th>Sous-classe</th><th>Extérieur</th></tr>
        <tr><td><code>private</code></td><td>oui</td><td>non</td><td>non</td><td>non</td></tr>
        <tr><td>(rien)</td><td>oui</td><td>oui</td><td>non</td><td>non</td></tr>
        <tr><td><code>protected</code></td><td>oui</td><td>oui</td><td>oui</td><td>non</td></tr>
        <tr><td><code>public</code></td><td>oui</td><td>oui</td><td>oui</td><td>oui</td></tr>
      </table></div>
      <p>Le cours utilise <code>protected</code> pour cacher <code>demarre()</code> au code extérieur, tout en
      laissant la fille l'utiliser :</p>
      ${J`
        public class Voiture {
            private boolean estDemarree;

            protected void demarre() {       // pas public
                estDemarree = true;
            }
        }

        public class VehiculePrioritaire extends Voiture {
            private int codeVoiture;

            public VehiculePrioritaire(int code) {
                codeVoiture = code;           // super() implicite : Voiture() existe
            }

            public void demarre(int code) {
                if (codeVoiture == code) {
                    super.demarre();          // la fille accède à la méthode protégée
                }
            }
        }
      `}
      <p>Depuis une autre classe, hors du paquet et hors des sous-classes, <code>pompier.demarre()</code>
      ne compile pas : <code>protected</code> n'est pas <code>public</code>.</p>
    `,

    racine: H`
      <h4>Pourquoi pas private ?</h4>
      <p><code>private</code> serait trop fermé : la sous-classe ne pourrait pas appeler <code>demarre()</code>
      pour réutiliser le comportement de la mère. Il faudrait recopier le code.</p>
      <h4>Pourquoi pas public ?</h4>
      <p><code>public</code> serait trop ouvert : n'importe quelle classe pourrait démarrer la voiture sans
      donner le code. <code>protected</code> garde la porte fermée à l'extérieur.</p>
      <h4>Et le même paquet ?</h4>
      <p><code>protected</code> est accessible dans la classe et toutes ses sous-classes. Java autorise aussi l'accès depuis le <strong>même paquet</strong>, même sans héritage. Un paquet est
      un dossier de classes (chapitre 6).</p>
    `,

    schema: H`
      ${TRACE({
        titre: 'pompier.demarre(1234) : vérifier le code, puis appeler la mère',
        sous: "La méthode protégée est dans Voiture. La fille l'appelle avec super.",
        code: H`
          VehiculePrioritaire pompier = new VehiculePrioritaire(1234);
          pompier.demarre(1234);

          // dans VehiculePrioritaire :
          public void demarre(int code) {
              if (codeVoiture == code) {
                  super.demarre();
              }
          }
        `,
        steps: [
          { l: 1, pile: { main: [['pompier', '@1']] }, tas: [{ id: '1', type: 'VehiculePrioritaire', champs: [['estDemarree', 'false'], ['codeVoiture', '1234']] }],
            note: H`L'objet possède l'attribut hérité <code>estDemarree</code> et l'attribut ajouté <code>codeVoiture</code>.` },
          { l: [2, 5], pile: { main: [['pompier', '@1']], 'demarre(int code) de VehiculePrioritaire': [['this', '@1'], ['code', '1234']] }, tas: [{ id: '1', type: 'VehiculePrioritaire', champs: [['estDemarree', 'false'], ['codeVoiture', '1234']] }],
            note: H`C'est le <code>demarre(int)</code> public de la fille qui est appelé, pas le <code>demarre()</code> protégé.` },
          { l: 6, pile: { main: [['pompier', '@1']], 'demarre(int code) de VehiculePrioritaire': [['this', '@1'], ['code', '1234']] }, tas: [{ id: '1', type: 'VehiculePrioritaire', champs: [['estDemarree', 'false'], ['codeVoiture', '1234']] }],
            note: H`Le code fourni correspond au code de la voiture : on peut continuer.` },
          { l: 7, pile: { main: [['pompier', '@1']], 'demarre(int code) de VehiculePrioritaire': [['this', '@1'], ['code', '1234']], 'demarre() de Voiture': [['this', '@1']] }, tas: [{ id: '1', type: 'VehiculePrioritaire', champs: [['estDemarree', 'true'], ['codeVoiture', '1234']] }],
            note: H`<code>super.demarre()</code> exécute la méthode protégée de la mère sur le même objet.` },
          { l: 2, pile: { main: [['pompier', '@1']] }, tas: [{ id: '1', type: 'VehiculePrioritaire', champs: [['estDemarree', 'true'], ['codeVoiture', '1234']] }],
            note: H`La voiture est démarrée. L'extérieur n'a jamais pu appeler directement <code>demarre()</code>.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public class TestCode {
            public static void main(String[] argv) {
                VehiculePrioritaire pompier = new VehiculePrioritaire(1234);
                pompier.demarre(1234);      // autorisé : méthode publique
                // pompier.demarre();       // refusé hors du paquet : protected
            }
        }
      `}
      <p>Dans le <strong>même paquet</strong> (même dossier), la dernière ligne compilerait aussi.</p>
    `,

    tp: H`
      <p><strong>TP3 ex.1</strong> : certaines opérations doivent rester utilisables par les classes filles
      sans être publiques pour toute l'application.</p>
      <p><strong>À observer :</strong> si tu remplaces <code>protected</code> par <code>private</code>, la
      sous-classe perd l'accès direct.</p>
    `,

    exercice: H`
      ${EX(H`<p>Tu veux qu'une méthode soit utilisable par les sous-classes mais pas par n'importe quelle classe
        hors du paquet. Quel modificateur choisis-tu ?</p>`,
        H`<p><code>protected</code>. <code>private</code> bloquerait aussi les sous-classes ; <code>public</code>
        ouvrirait à tout le monde.</p>`)}
      ${EX(H`<p>Une sous-classe peut-elle lire directement un attribut <code>private</code> de sa mère ?</p>`,
        H`<p>Non. L'attribut existe dans l'objet, mais il n'est pas accessible par son nom dans la fille.
        Il faut une méthode de la mère (getter ou méthode protégée).</p>`)}
      ${EX(H`<p>Tous tes fichiers sont dans le même dossier. <code>pompier.demarre()</code> (méthode <code>protected</code>)
        compile-t-il depuis <code>main</code> ?</p>`,
        H`<p><strong>Oui.</strong> Tous les fichiers d'un même dossier sont dans le <strong>même paquet</strong>,
        et <code>protected</code> autorise aussi le même paquet. L'erreur du cours n'arrive que depuis une classe
        d'un <strong>autre paquet</strong> qui n'est pas une sous-classe (chapitre 6).</p>`)}
    `,

    prerequis: H`<p><a href="#ch03-12">3.12</a> — encapsulation ; <a href="#ch04-06">4.6</a> — <code>super</code>.</p>`
  },

  /* ======================================================================
     4.11 — final
     ====================================================================== */
  {
    id: 'ch04-11',
    court: "final : méthode et classe",
    resume: "final interdit la redéfinition d'une méthode ou l'héritage d'une classe.",
    essentiel: [
      "<code>final</code> sur une méthode : aucune sous-classe ne peut la <strong>redéfinir</strong>.",
      "<code>final</code> sur une classe : aucune classe ne peut en <strong>hériter</strong> ; on peut quand même créer des objets.",
      "<code>String</code> est une classe <code>final</code> ; sur un attribut, <code>final</code> veut dire constante (Ch02)."
    ],
    titre: "final : interdire la redéfinition ou l'héritage",
    motsCles: 'final methode classe heritage redefinition string constante securite jit',

    definition: H`
      <p><strong>Méthode finale</strong> : la fille ne peut pas la redéfinir.</p>
      ${J`
        public class Compteur {
            public final void incrementer() {
                // ...
            }
        }

        public class CompteurRapide extends Compteur {
            @Override
            public void incrementer() {     // ERREUR : méthode finale
            }
        }
      `}
      <p><strong>Classe finale</strong> : on ne peut pas en hériter.</p>
      ${J`
        public final class Compteur {
            // ...
        }

        public class CompteurDouble extends Compteur {   // ERREUR : classe finale
        }
      `}
      <p>On peut toujours écrire <code>new Compteur()</code> : <code>final</code> interdit l'héritage, pas
      la création d'objets.</p>
      <p>Attention : sur un <strong>attribut</strong>, <code>final</code> signifie « constante » (chapitre 2),
      pas « méthode ou classe verrouillée ».</p>
    `,

    racine: H`
      <h4>Pourquoi interdire une redéfinition ?</h4>
      <p>Parfois une méthode garantit une règle importante. Si une fille pouvait la changer, la règle
      serait cassée. <code>final</code> protège ce comportement.</p>
      <h4>Pourquoi interdire l'héritage d'une classe ?</h4>
      <p>Pour empêcher une sous-classe de modifier le sens de la classe. <code>String</code> est finale :
      on ne peut pas créer une chaîne qui se comporte bizarrement. C'est aussi une question de sécurité.</p>
      <h4>Et l'optimisation ?</h4>
      <p>Comme la méthode ne peut pas changer dans une sous-classe, la JVM peut optimiser son appel.
      C'est un bonus, pas la raison principale : la raison principale est de <strong>protéger le contrat</strong>.</p>
    `,

    schema: H`
      ${FLOW({
        titre: 'Ce que final refuse',
        sous: "Le refus a lieu à la compilation, avant l'exécution.",
        sens: 'h',
        noeuds: [
          { t: 'final sur une méthode', s: 'incrementer()', kind: 'file', note: H`La méthode existe normalement et reste utilisable.` },
          { t: 'Une fille essaie', s: '@Override incrementer()', via: 'redéfinition', kind: 'tool', note: H`La fille voudrait remplacer le comportement.` },
          { t: 'Erreur de compilation', s: 'cannot override… overridden method is final', via: 'refus', kind: 'out', note: H`Le compilateur arrête tout de suite : rien n'est exécuté.` },
          { t: 'final sur une classe', s: 'Compteur', via: 'autre verrou', kind: 'file', note: H`La classe reste utilisable avec <code>new</code>.` },
          { t: 'extends refusé', s: 'cannot inherit from final Compteur', via: 'refus', kind: 'out', note: H`Aucune sous-classe possible. <code>String</code> suit cette règle.` }
        ]
      })}
    `,

    code: H`
      ${J`
        public final class Compteur {
            private int valeur;

            public final void incrementer() {
                valeur = valeur + 1;
            }

            public int getValeur() {
                return valeur;
            }
        }

        public class Test {
            public static void main(String[] argv) {
                Compteur c = new Compteur();   // autorisé
                c.incrementer();               // autorisé
            }
        }
      `}
      ${O`
        $ javac Compteur.java Test.java
      `}
    `,

    tp: H`
      <p><strong>TP3 ex.2</strong> : repère les comportements qui ne doivent jamais être changés par une
      sous-classe. <code>final</code> est la réponse quand une règle doit rester intacte.</p>
      <p><strong>À observer :</strong> le message du compilateur quand tu tentes de redéfinir une méthode
      finale.</p>
    `,

    exercice: H`
      ${EX(H`<p>Peut-on écrire <code>new Compteur()</code> si <code>Compteur</code> est une classe
        <code>final</code> ?</p>`,
        H`<p>Oui. <code>final</code> interdit seulement d'<strong>hériter</strong> de la classe, pas de créer
        des objets.</p>`)}
      ${EX(H`<p>Une méthode <code>final</code> peut-elle être surchargée dans la fille avec un paramètre
        différent ?</p>`,
        H`<p>Oui. <code>final</code> interdit la <strong>redéfinition</strong> (même signature). Une
        <strong>surcharge</strong> avec des paramètres différents ajoute une autre méthode, ce qui reste
        autorisé.</p>`)}
      ${EX(H`<p>Pourquoi la classe <code>String</code> est-elle <code>final</code> ?</p>`,
        H`<p>Pour empêcher une sous-classe de changer son comportement. Une chaîne doit rester fiable et
        immuable, surtout quand elle est utilisée comme clé ou dans des API de sécurité.</p>`)}
    `,

    prerequis: H`<p><a href="#ch04-03">4.3</a> — <code>extends</code> ; <a href="#ch04-05">4.5</a> — redéfinition ; <a href="#ch02-03">2.3</a> — <code>final</code> sur une variable.</p>`
  }
  ]
});
