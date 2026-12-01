/* ==========================================================================
   Chapitre 05 — Page « Le TP » : TP3 ex.2 (côté polymorphisme) + TP4 §I-II.
   Captures de l'énoncé + indices. RÈGLE : jamais la correction ni le code
   de la solution du TP. (TP4 §III sérialisation/exceptions → chapitre 06.)
   Captures tp3-s5-*, tp3-s6-1 partagées avec la page TP du chapitre 04.
   ========================================================================== */
JR.registerTP('ch05', {
  tp: 'TP3 + TP4',
  sections: [
    {
      t: 'TP3 ex.2 — Des employés de plusieurs sortes',
      notions: ['ch05-01', 'ch05-03', 'ch05-07'],
      but: H`<p><b>But (côté chapitre 05) :</b> une même méthode de calcul, écrite différemment dans chaque sous-type, appelée sans savoir de quelle sorte est l'objet. (La partie héritage et constructeurs est traitée dans la page TP du chapitre 04.)</p>`,
      images: ['img/tp/tp3-s5-1.png', 'img/tp/tp3-s5-2.png'],
      demarche: [
        { t: 'La méthode qui varie', h: H`<p>Repère la méthode que chaque sorte doit « redéfinir ». Elle doit avoir <b>exactement</b> la même signature dans la mère et dans chaque fille : sinon ce n'est pas une redéfinition, et la liaison dynamique ne marchera pas. Mets <code>@Override</code> pour que le compilateur vérifie.</p>` },
        { t: 'Et dans la classe mère ?', h: H`<p>Que doit faire cette méthode dans la mère, qui ne sait pas comment calculer ? Deux choix possibles : un comportement par défaut, ou une méthode sans corps (et alors la mère devient… ? Relis <a href="#ch05-07">5.7</a>). Choisis et justifie en une phrase.</p>` },
        { t: 'Ce que tu dois pouvoir constater', h: H`<p>Avec une variable du type de la mère qui désigne un objet fille, appelle la méthode : quelle version s'exécute ? Ajoute un <code>println</code> au début de chaque version pour le voir.</p>` }
      ]
    },
    {
      t: 'TP3 ex.2 — La paie : un seul tableau, une seule boucle',
      notions: ['ch05-02', 'ch05-03', 'ch05-04'],
      but: H`<p><b>But :</b> ranger des objets de plusieurs sortes dans un seul tableau, et les traiter avec une seule boucle, sans tester leur sorte.</p>`,
      images: ['img/tp/tp3-s6-1.png'],
      demarche: [
        { t: 'Le type des cases', h: H`<p>Un tableau qui accueille toutes les sortes : ses cases doivent être du type le plus général. Ranger un objet fille dans une case du type mère, c'est le <b>surclassement</b> (<a href="#ch05-02">5.2</a>).</p>` },
        { t: 'Ce que le compilateur accepte dans la boucle', h: H`<p>Dans la boucle, la variable est du type de la mère : tu ne peux appeler que les méthodes déclarées dans la mère. Si une méthode utile n'existe que dans une fille, demande-toi si elle ne devrait pas être déclarée dans la mère.</p>` },
        { t: 'Aucun if sur la sorte', h: H`<p>Si tu écris <code>if (... instanceof ...)</code> pour calculer le salaire, c'est que la liaison dynamique n'est pas utilisée. L'appel de la méthode suffit : chaque objet sait se calculer.</p>` },
        { t: 'Vérifie ton total', h: H`<p>Avant d'exécuter, calcule à la main la masse salariale attendue avec tes données. Compare.</p>` }
      ]
    },
    {
      t: 'TP4 — Lire le diagramme du parc',
      notions: ['ch05-07', 'ch05-08', 'ch05-09'],
      but: H`<p><b>But :</b> reconnaître dans un diagramme une classe abstraite, deux interfaces et une énumération, et savoir ce que chacune impose au code.</p>`,
      images: ['img/tp/tp4-s1-1.png'],
      demarche: [
        { t: 'Les étiquettes « » au-dessus des noms', h: H`<p><code>&lt;&lt;abstract&gt;&gt;</code> : une classe qu'on ne peut pas instancier (<a href="#ch05-07">5.7</a>). <code>&lt;&lt;interface&gt;&gt;</code> : un contrat (<a href="#ch05-08">5.8</a>). <code>&lt;&lt;enumeration&gt;&gt;</code> : un type avec une liste fixe de valeurs (voir l'encadré « Pour le TP4 » de la <a href="#ch05">page du chapitre</a>).</p>` },
        { t: 'Les deux sortes de flèches', h: H`<p>Trait plein + triangle vide : <code>extends</code>. Trait <b>pointillé</b> + triangle vide : <code>implements</code>. Pour chaque flèche, écris la ligne de déclaration de classe qui lui correspond.</p>` },
        { t: 'Qui doit écrire quelles méthodes ?', h: H`<p>La classe de base implémente une interface : si elle n'écrit pas ses méthodes, qui devra le faire ? (Règle 3 de <a href="#ch05-07">5.7</a>.) Et la classe qui implémente la deuxième interface : laquelle est-ce, et pourquoi elle seule ?</p>` }
      ]
    },
    {
      t: 'TP4 — Les critères et les interfaces',
      notions: ['ch05-07', 'ch05-08', 'ch05-04'],
      but: H`<p><b>But :</b> traduire chaque critère en attributs, méthodes et contraintes.</p>`,
      images: ['img/tp/tp4-s2-1.png', 'img/tp/tp4-s2-2.png'],
      demarche: [
        { t: 'Un critère = une décision de code', h: H`<p>Prends les puces une par une et note à côté : attribut ? de quelle classe ? <code>static</code> ou non ? méthode ? Exemple : « le matricule est incrémenté selon le type » → un compteur partagé… par qui exactement ? Un seul pour tous les véhicules, ou un par sorte ?</p>` },
        { t: 'Une méthode qui retourne une valeur d\'énumération', h: H`<p>Pour qu'un véhicule sache son type de carburant, il lui faut un attribut de ce type énuméré. La méthode de l'interface n'a plus qu'à le renvoyer.</p>` },
        { t: 'La périodicité de vidange', h: H`<p>Le calcul dépend du carburant, pas de la sorte de véhicule : où l'écrire pour ne pas le répéter ? Un <code>switch</code> sur une valeur d'énumération est possible.</p>` },
        { t: '« !!! Ajouter les attributs nécessaires »', h: H`<p>Avant d'écrire une méthode, demande-toi de quelles données elle a besoin. Si la donnée n'existe pas encore, c'est un attribut à ajouter.</p>` }
      ]
    },
    {
      t: 'TP4 — Travail à faire, parties I et II',
      notions: ['ch05-07', 'ch05-08', 'ch05-02'],
      but: H`<p><b>But :</b> écrire toutes les classes, interfaces et l'énumération, puis créer des objets dans une classe principale. (La partie III — sérialisation et exceptions — appartient au chapitre 06.)</p>`,
      images: ['img/tp/tp4-s3-1.png'],
      demarche: [
        { t: 'L\'ordre de création des fichiers', h: H`<p>Commence par ce qui ne dépend de rien : l'énumération et les interfaces. Puis la classe abstraite, puis les classes concrètes. Compile après chaque fichier.</p>` },
        { t: 'Teste les règles de l\'abstraction', h: H`<p>Dans ta classe principale, essaie volontairement <code>new</code> sur la classe abstraite et sur une interface : lis les deux messages. Puis supprime-les.</p>` },
        { t: 'Le polymorphisme dans ta classe principale', h: H`<p>Range tes objets dans une variable (ou un tableau) du type le plus général, et appelle les méthodes des interfaces. Pour replier un toit, il faut un objet qui en est capable : comment le vérifier et y accéder (<a href="#ch05-05">5.5</a>) ?</p>` },
        { t: 'Les limites de nombre', h: H`<p>Où et quand vérifier qu'on ne dépasse pas le nombre maximal d'une sorte ? Au moment de la création, avec un compteur partagé. Que doit faire ton programme si la limite est atteinte ?</p>` }
      ]
    }
  ]
});
