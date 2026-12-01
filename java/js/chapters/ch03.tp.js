/* ==========================================================================
   Chapitre 03 — Page « Le TP » : captures de l'énoncé du TP2 + indices.
   RÈGLE : jamais la correction ni le code de la solution du TP.
   ========================================================================== */
JR.registerTP('ch03', {
  tp: 'TP2',
  sections: [
    {
      t: 'Classe, attributs, méthodes, instanciation',
      notions: ['ch03-01', 'ch03-03', 'ch03-04', 'ch03-08', 'ch03-10', 'ch03-12'],
      but: H`<p><b>But :</b> écrire ta première classe dans son propre fichier, la tester depuis une autre classe, et voir ce que <code>private</code> interdit.</p>`,
      images: ['img/tp/tp2-s1-1.png'],
      demarche: [
        { t: 'Dessine la classe en UML d\'abord', h: H`<p>Un rectangle à trois cases : le nom, les attributs (avec <code>-</code> et leur type), les méthodes (avec <code>+</code>, paramètres et type de retour). Chaque ligne de ton dessin deviendra une ligne de code.</p>` },
        { t: 'Deux fichiers, deux rôles', h: H`<p>Un fichier pour le <b>modèle</b> (la classe, sans <code>main</code>), un fichier pour le <b>programme de test</b> (avec <code>main</code>). Compile le modèle seul d'abord.</p>` },
        { t: 'Pour chaque « Constater »', h: H`<p>Fais la modification, compile, puis note : l'erreur arrive-t-elle à la <b>compilation</b> ou à l'<b>exécution</b> ? Recopie le message. Relis ensuite la notion indiquée par les pastilles en haut de cette partie.</p>` },
        { t: 'La conclusion sur public / private', h: H`<p>Demande-toi : si n'importe quel programme peut écrire directement dans les attributs, qui peut empêcher une valeur absurde ? Relis <a href="#ch03-12">3.12</a>.</p>` }
      ]
    },
    {
      t: 'Autres méthodes',
      notions: ['ch03-08', 'ch03-09', 'ch03-15'],
      but: H`<p><b>But :</b> ajouter des méthodes, et comparer une méthode d'instance avec une méthode <code>static</code> qui fait le même calcul.</p>`,
      images: ['img/tp/tp2-s2-1.png', 'img/tp/tp2-s2-2.png'],
      demarche: [
        { t: 'Pour chaque méthode : la signature', h: H`<p>Trois questions : de quoi a-t-elle besoin en plus de l'objet courant ? Que renvoie-t-elle ? Modifie-t-elle l'objet ? La signature s'écrit toute seule ensuite.</p>` },
        { t: 'La formule de distance', h: H`<p>Pense au théorème de Pythagore. La racine carrée est <code>Math.sqrt(...)</code>. Calcule à la main le résultat attendu pour les deux points du TP avant de tester.</p>` },
        { t: 'Version 1 contre version 2', h: H`<p>Écris les deux appels l'un sous l'autre dans ton <code>main</code>. Dans la version 1, qui joue le rôle de <code>this</code> ? Dans la version 2, existe-t-il un <code>this</code> ? Relis <a href="#ch03-15">3.15</a>.</p>` },
        { t: 'Ton choix de conception', h: H`<p>Il n'y a pas une seule bonne réponse. Argumente avec la lisibilité de l'appel et le rôle des deux objets : sont-ils « à égalité » ou l'un « interroge-t-il » l'autre ?</p>` }
      ]
    },
    {
      t: 'Égalité ou pas entre deux objets ?',
      notions: ['ch03-05', 'ch03-06'],
      but: H`<p><b>But :</b> comprendre ce que compare vraiment <code>equals</code>, et la différence entre surcharger et redéfinir une méthode.</p>`,
      images: ['img/tp/tp2-s3-1.png'],
      demarche: [
        { t: 'Dessine la mémoire à chaque question', h: H`<p>Avant de répondre « Conclusion ? », dessine la pile (les variables) et le tas (les objets) avec des flèches. Combien d'objets ? Combien de flèches arrivent sur chacun ?</p>` },
        { t: 'Après ta méthode equals à paramètre Point', h: H`<p>Ta classe a maintenant deux méthodes <code>equals</code> : celle que tu as écrite et celle héritée. Compare leurs <b>paramètres</b>. C'est une surcharge ou un remplacement ?</p>` },
        { t: 'Quand les variables sont de type Object', h: H`<p>Le compilateur choisit la méthode d'après le type de la <b>variable</b>. Une variable <code>Object</code> ne connaît que les méthodes de <code>Object</code>. Laquelle des deux <code>equals</code> est donc visible ?</p>` },
        { t: 'La redéfinition', h: H`<p>Avec un paramètre <code>Object</code>, il faut convertir <code>o</code> pour accéder à ses coordonnées : c'est ce que fait le cast dans le TP. Que se passerait-il si on comparait avec un objet qui n'est pas du bon type ? (Tu le verras au chapitre 05 avec <code>instanceof</code>.)</p>` }
      ]
    },
    {
      t: 'Notion de constructeur',
      notions: ['ch03-07', 'ch03-10'],
      but: H`<p><b>But :</b> initialiser les objets dès leur création, voir disparaître le constructeur par défaut, et chaîner les constructeurs avec <code>this(...)</code>.</p>`,
      images: ['img/tp/tp2-s4-1.png'],
      demarche: [
        { t: 'Initialiser ou affecter ?', h: H`<p>Relis la remarque « Important » de l'énoncé. Dans un cas, l'objet existe-t-il un instant avec d'autres valeurs ? Dessine les deux scénarios.</p>` },
        { t: 'L\'erreur quand tu enlèves le constructeur sans paramètre', h: H`<p>Lis le message : il dit qu'aucun constructeur ne correspond à l'appel. Pourquoi Java ne fournit-il plus celui « par défaut » ? Relis <a href="#ch03-07">3.7</a>.</p>` },
        { t: 'this(...) : où et pourquoi', h: H`<p>Essaie de placer une instruction <b>avant</b> <code>this(...)</code> : que dit le compilateur ? L'intérêt : le code d'initialisation n'est écrit qu'une seule fois.</p>` },
        { t: 'L\'exercice : deux façons', h: H`<p>Façon 1 : affecter les attributs toi-même. Façon 2 : déléguer à un autre constructeur. Puis vérifie la chaîne d'appels du constructeur par défaut : dessine-la avec des flèches.</p>` }
      ]
    },
    {
      t: 'Conversion vers texte : toString()',
      notions: ['ch03-06', 'ch03-13'],
      but: H`<p><b>But :</b> rendre un objet lisible quand on l'affiche.</p>`,
      images: ['img/tp/tp2-s5-1.png', 'img/tp/tp2-s5-2.png'],
      demarche: [
        { t: 'Avant de redéfinir', h: H`<p>Affiche d'abord ton objet sans <code>toString</code>. Note ce qui s'affiche : c'est la version héritée de <code>Object</code>.</p>` },
        { t: 'Après', h: H`<p>Affiche l'objet de trois façons : <code>println(obj)</code>, <code>println(obj.toString())</code>, et <code>"texte " + obj</code>. Dans quels cas <code>toString</code> est-il appelé tout seul ?</p>` }
      ]
    },
    {
      t: 'Codage d\'une association simple',
      notions: ['ch03-11', 'ch03-07', 'ch03-05'],
      but: H`<p><b>But :</b> coder une classe qui utilise une autre classe, à partir d'un diagramme UML.</p>`,
      images: ['img/tp/tp2-s6-1.png', 'img/tp/tp2-s6-2.png'],
      demarche: [
        { t: 'Lis le diagramme', h: H`<p>Le lien entre les deux classes porte un <b>rôle</b> et une <b>multiplicité</b>. Ils te disent le nom et le nombre des attributs de type référence à créer. Les méthodes du rectangle UML te donnent les signatures.</p>` },
        { t: 'Surface et périmètre', h: H`<p>Les deux points sont des coins opposés. Dessine-les sur un repère : comment obtenir la largeur et la hauteur à partir de leurs coordonnées ? Attention au signe (une longueur est positive).</p>` },
        { t: 'Le constructeur copie : à quoi sert-il ?', h: H`<p>Expérience : crée deux points, construis le rectangle, puis modifie un des points <b>depuis le main</b> et réaffiche le rectangle. Dessine la mémoire. Refais l'expérience après avoir utilisé le constructeur copie. Relis <a href="#ch03-05">3.5</a>.</p>` },
        { t: 'Le zoom', h: H`<p>Décide d'abord ce que « zoomer » veut dire géométriquement (quel coin reste fixe ? lequel bouge ?). Écris un exemple chiffré avant de coder.</p>` }
      ]
    },
    {
      t: 'Codage d\'une composition / agrégation',
      notions: ['ch03-11', 'ch03-16', 'ch03-04', 'ch03-10'],
      but: H`<p><b>But :</b> traduire en Java les deux sortes de losanges d'un diagramme, et faire communiquer les objets dans les deux sens.</p>`,
      images: ['img/tp/tp2-s7-1.png'],
      demarche: [
        { t: 'Lis chaque lien du diagramme', h: H`<p>Pour chaque lien, note : losange plein ou vide ? multiplicité ? rôle ? Puis la question clé : la partie peut-elle exister sans le tout ? Relis <a href="#ch03-11">3.11</a>.</p>` },
        { t: 'Qui crée quoi ?', h: H`<p>La consigne dit que le constructeur « se chargera d'associer » les parties. Pour chaque partie, décide : est-elle créée <b>dans</b> ce constructeur, ou reçue en paramètre ? Une partie « optionnelle » peut valoir quelle valeur au départ ?</p>` },
        { t: 'Plusieurs parties du même type', h: H`<p>Une multiplicité supérieure à 1 se code avec un tableau. Rappel de <a href="#ch03-16">3.16</a> : après le <code>new</code> du tableau, chaque case vaut encore <code>null</code>.</p>` },
        { t: 'Changer une partie', h: H`<p>Pour remplacer une partie usée : que devient l'ancienne si plus personne ne la référence ? Relis le cycle de vie <a href="#ch03-04">3.4</a>.</p>` },
        { t: 'Navigation bidirectionnelle', h: H`<p>Pour que la partie connaisse son tout, il lui faut un attribut du type du tout. Qui peut lui donner cette référence, et à quel moment ? Pense au mot-clé qui désigne « l'objet en cours de construction ».</p>` }
      ]
    }
  ]
});
