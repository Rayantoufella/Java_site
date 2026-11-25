/* ==========================================================================
   Chapitre 04 — Page « Le TP » : captures de l'énoncé du TP3 + indices.
   RÈGLE : jamais la correction ni le code de la solution du TP.
   Le TP3 mélange Ch04 (héritage) et Ch05 (polymorphisme) : les indices qui
   touchent au Ch05 le disent et renvoient vers ce chapitre.
   ========================================================================== */
JR.registerTP('ch04', {
  tp: 'TP3',
  sections: [
    {
      t: 'Ex.1 — Lire l\'énoncé et le premier diagramme',
      notions: ['ch04-01', 'ch04-02', 'ch04-03'],
      but: H`<p><b>But :</b> repérer, dans un texte, ce qui est un <b>héritage</b> (« est un ») et ce qui est une simple <b>association</b> (« a », « possède », « est associé à »).</p>`,
      images: ['img/tp/tp3-s1-1.png'],
      demarche: [
        { t: 'Cherche les phrases « est un »', h: H`<p>Relis le paragraphe sur les natures de comptes. Quelle phrase dit qu'une sorte de compte <b>est un</b> compte bancaire « avec quelque chose en plus » ? C'est exactement la définition de <a href="#ch04-01">4.1</a>.</p>` },
        { t: 'Lis le triangle du diagramme', h: H`<p>La flèche à triangle vide pointe vers la <b>classe mère</b>. Les autres traits (avec multiplicités) sont des associations, comme au chapitre 3. Écris pour chaque lien : héritage ou association ?</p>` },
        { t: 'Ce qui est commun / ce qui est propre', h: H`<p>Fais deux colonnes : ce que <b>tous</b> les comptes ont (va dans la mère) et ce que chaque sorte a <b>en plus</b> ou <b>différemment</b> (va dans les filles). Une opération « différente » annonce une <b>redéfinition</b> (<a href="#ch04-05">4.5</a>).</p>` }
      ]
    },
    {
      t: 'Ex.1 — Les classes à implémenter',
      notions: ['ch04-03', 'ch04-10', 'ch04-11', 'ch04-05'],
      but: H`<p><b>But :</b> traduire chaque case du diagramme détaillé en Java, en lisant correctement les symboles de visibilité.</p>`,
      images: ['img/tp/tp3-s2-1.png'],
      demarche: [
        { t: 'Les symboles devant les membres', h: H`<p><code>-</code> = <code>private</code>, <code>+</code> = <code>public</code>, et <code>#</code> = <code>protected</code> (<a href="#ch04-10">4.10</a>). Demande-toi pourquoi certains attributs de la mère sont en <code>#</code> : qui a besoin d'y toucher ?</p>` },
        { t: 'Un membre souligné', h: H`<p>En UML, un membre <b>souligné</b> est <code>static</code> : un seul exemplaire pour toute la classe (<a href="#ch03-14">3.14</a>). Un membre en MAJUSCULES marqué <code>final</code> est une constante.</p>` },
        { t: 'Les méthodes répétées dans une fille', h: H`<p>Une fille liste une méthode qui existe déjà dans la mère, avec les <b>mêmes paramètres</b> : c'est une redéfinition. Ajoute <code>@Override</code> : le compilateur vérifiera la signature. Peux-tu réutiliser la version de la mère avec <code>super</code> (<a href="#ch04-06">4.6</a>) ?</p>` },
        { t: 'Ordre de codage', h: H`<p>Commence par les classes qui ne dépendent de personne, puis la mère, puis les filles. Compile après chaque classe : une erreur à la fois.</p>` }
      ]
    },
    {
      t: 'Ex.1 — Constructeurs, identifiants automatiques, toString()',
      notions: ['ch04-07', 'ch04-08', 'ch04-09', 'ch03-14'],
      but: H`<p><b>But :</b> chaîner les constructeurs mère → fille, numéroter automatiquement les objets, et rendre chaque objet lisible.</p>`,
      images: ['img/tp/tp3-s3-1.png'],
      demarche: [
        { t: 'Le constructeur d\'une fille', h: H`<p>Que doit-il construire d'abord ? Quelle instruction en première ligne ? Relis l'ordre A → B → C de <a href="#ch04-07">4.7</a>. Ajoute un affichage temporaire dans chaque constructeur pour <b>voir</b> l'ordre.</p>` },
        { t: 'Un numéro qui augmente tout seul', h: H`<p>Il faut un compteur <b>partagé</b> par tous les objets de la classe, augmenté à chaque création. Quel mot-clé ? Où l'augmenter ? (<a href="#ch03-14">3.14</a>)</p>` },
        { t: 'Le nom de la classe, automatiquement', h: H`<p>La méthode héritée de <code>Object</code> s'appelle <code>getClass()</code>. Elle renvoie la classe <b>réelle</b> de l'objet, et <code>getName()</code> donne son nom. Essaie-la dans le constructeur de la mère en créant un objet d'une fille : quel nom s'affiche ?</p>` },
        { t: 'toString() dans chaque classe', h: H`<p>La version de la fille peut commencer par <code>super.toString()</code> puis ajouter ce qui lui est propre : pas de copie de code. Compare <code>println(obj)</code> avant et après (<a href="#ch04-09">4.9</a>).</p>` }
      ]
    },
    {
      t: 'Ex.1 — La classe ApplicationBancaire',
      notions: ['ch03-16', 'ch03-11', 'ch04-04', 'ch04-05'],
      but: H`<p><b>But :</b> faire vivre tous les objets ensemble : une agence, des clients, des comptes de différentes sortes.</p>`,
      images: ['img/tp/tp3-s4-1.png', 'img/tp/tp3-s4-2.png'],
      demarche: [
        { t: 'Dessine les objets avant de coder', h: H`<p>Sur papier : une agence, quatre clients, leurs comptes. Trace les flèches (références) entre eux. Chaque flèche correspond à un attribut ou à une case de tableau.</p>` },
        { t: 'La « classe association » de la remarque', h: H`<p>La remarque transforme le lien pointillé en <b>deux associations</b>. Pour chacune, lis la multiplicité : elle te dit si l'attribut est une référence simple ou un tableau (+ un compteur), et de quel côté.</p>` },
        { t: 'Un tableau qui contient plusieurs sortes de comptes', h: H`<p>Une case de type « compte de base » peut recevoir un objet d'une fille, puisqu'une fille <b>est un</b> compte. Quand tu appelles une méthode redéfinie sur cette case, observe <b>quelle version</b> s'exécute. Ce mécanisme s'appelle la liaison dynamique : c'est le cœur du <b>chapitre 5</b>.</p>` },
        { t: 'Les listes par sorte de compte', h: H`<p>Pour ne garder que les comptes d'une sorte, il faut savoir de quelle classe est l'objet. Deux pistes : comparer le nom de la classe (vu à la partie 3), ou l'opérateur <code>instanceof</code> que tu verras au chapitre 5. Choisis et justifie.</p>` },
        { t: 'Classement par solde total', h: H`<p>Calcule d'abord le total d'un client (une boucle sur ses comptes). Pour classer, un tri simple suffit (tri par sélection ou à bulles, vu en algorithmique) : on échange des <b>références</b>, pas des objets.</p>` }
      ]
    },
    {
      t: 'Ex.2 — La classe de base et ses sous-types',
      notions: ['ch04-03', 'ch04-05', 'ch04-07', 'ch04-08', 'ch04-11'],
      but: H`<p><b>But :</b> écrire une mère, puis trois filles qui <b>redéfinissent</b> le même calcul de manière différente, chacune avec deux constructeurs.</p>`,
      images: ['img/tp/tp3-s5-1.png', 'img/tp/tp3-s5-2.png'],
      demarche: [
        { t: '« Ne peut être modifié »', h: H`<p>Une information fixée à la création et jamais changée : pas de méthode <code>set</code> pour elle. Quel mot-clé interdit toute nouvelle affectation d'un attribut ? (<a href="#ch02-03">2.3</a>, <a href="#ch04-11">4.11</a>)</p>` },
        { t: 'Ce qui varie d\'une fille à l\'autre', h: H`<p>Pour chaque sorte, liste les informations nécessaires au calcul (un tarif et une quantité, un forfait et un nombre de jours, une somme fixe…). Ce sont les attributs <b>ajoutés</b> par la fille.</p>` },
        { t: 'Même méthode, calcul différent', h: H`<p>La méthode du calcul a la <b>même signature</b> dans la mère et dans les filles : c'est une redéfinition. Mets <code>@Override</code>. Que doit faire la version de la mère, qui ne connaît aucune sorte précise ?</p>` },
        { t: 'Deux constructeurs par fille', h: H`<p>Le premier ne reçoit que les informations communes : il les passe à la mère avec <code>super(...)</code>. Le second reçoit en plus les infos du calcul : peut-il réutiliser le premier avec <code>this(...)</code> ? Rappel : <code>super(...)</code> et <code>this(...)</code> ne peuvent pas être tous les deux dans le même constructeur (<a href="#ch04-07">4.7</a>).</p>` },
        { t: 'Si la mère n\'a pas de constructeur sans paramètre', h: H`<p>Un constructeur de fille qui oublie <code>super(...)</code> provoque une erreur. Lis le message et relis <a href="#ch04-08">4.8</a>.</p>` }
      ]
    },
    {
      t: 'Ex.2 — Le programme de paie',
      notions: ['ch03-16', 'ch04-05', 'ch04-09'],
      but: H`<p><b>But :</b> ranger des employés de sortes différentes dans <b>un seul tableau</b> et calculer un total sans se soucier de la sorte de chacun.</p>`,
      images: ['img/tp/tp3-s6-1.png'],
      demarche: [
        { t: 'Le type du tableau', h: H`<p>Un seul tableau doit accueillir les trois sortes. Quel type de case convient à toutes ? Rappel : après <code>new</code>, chaque case vaut <code>null</code> (<a href="#ch03-16">3.16</a>).</p>` },
        { t: 'Les deux façons de créer', h: H`<p>La consigne veut les deux constructeurs : l'un avec toutes les infos, l'autre avec le minimum puis l'appel à la méthode de calcul. Vérifie que les deux donnent le <b>même</b> salaire pour les mêmes données.</p>` },
        { t: 'La boucle d\'affichage', h: H`<p>Dans la boucle, tu ne sais pas quelle sorte d'employé est dans chaque case, et pourtant le bon calcul s'exécute. Note ce que tu observes : c'est la <b>liaison dynamique</b>, expliquée au chapitre 5.</p>` },
        { t: 'La masse salariale', h: H`<p>Une variable de total, initialisée avant la boucle, augmentée à chaque tour. Calcule à la main le résultat attendu avant d'exécuter.</p>` }
      ]
    }
  ]
});
