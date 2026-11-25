/* ==========================================================================
   Chapitre 02 — Page « Le TP » : captures de l'énoncé du TP1 + indices.
   RÈGLE : jamais la correction ni le code de la solution du TP.
   Les indices disent COMMENT réfléchir, quoi observer, où relire le cours.
   ========================================================================== */
JR.registerTP('ch02', {
  tp: 'TP1',
  sections: [
    {
      t: 'Compiler et exécuter en ligne de commande',
      notions: ['ch02-01', 'ch02-07', 'ch02-08'],
      but: H`<p><b>But :</b> voir de tes yeux le chemin <code>.java</code> → <code>javac</code> → <code>.class</code> → <code>java</code>, et lire les paramètres de la ligne de commande.</p>`,
      images: ['img/tp/tp1-s1-1.png', 'img/tp/tp1-s1-2.png'],
      demarche: [
        { t: 'Avant tout : un terminal dans le bon dossier', h: H`<p>Ouvre le terminal intégré de VS Code (<kbd>Ctrl</kbd> + <kbd>ù</kbd>) : il s'ouvre dans le dossier du projet. Vérifie avec <code>dir</code> (Windows) ou <code>ls</code> que ton <code>.java</code> est bien là. Si <code>javac</code> est « introuvable », c'est le <code>Path</code> de la partie 1 qui n'est pas réglé.</p>` },
        { t: 'Que dois-tu constater exactement ?', h: H`<p>Trois choses à noter dans ton cahier : le fichier qui apparaît après <code>javac</code>, d'où vient son nom (le nom de la <b>classe</b>, pas du fichier), et ce qu'on tape après <code>java</code> (le nom de la classe, sans extension).</p>` },
        { t: 'La redirection vers un fichier', h: H`<p><code>&gt;</code> envoie ce que le programme affiche dans un fichier au lieu de l'écran. Ouvre ensuite ce fichier dans VS Code pour vérifier. Relance deux fois : le fichier est-il remplacé ou complété ?</p>` },
        { t: 'Le prénom sur la ligne de commande', h: H`<p>Tout ce que tu tapes après le nom de la classe arrive dans le tableau <code>args</code>, mot par mot. Pose-toi la question : que vaut <code>args.length</code> si tu ne donnes aucun prénom ? Et si tu en donnes deux ? Essaie les trois cas.</p>` }
      ]
    },
    {
      t: 'Lire des données avec Scanner',
      notions: ['ch02-08'],
      but: H`<p><b>But :</b> lire au clavier un entier, puis plusieurs données de types différents, et formater l'affichage.</p>`,
      images: ['img/tp/tp1-s2-1.png', 'img/tp/tp1-s2-2.png'],
      demarche: [
        { t: 'Recopie, puis comprends chaque ligne', h: H`<p>Pour chaque ligne du programme donné, dis à voix haute ce qu'elle fait : l'<code>import</code> (où se trouve <code>Scanner</code>), le <code>new Scanner(System.in)</code> (un objet qui lit le clavier), puis une méthode <code>next…()</code> par donnée lue.</p>` },
        { t: 'Le réel ne passe pas ?', h: H`<p>Sur un ordinateur en français, <code>nextDouble()</code> attend une <b>virgule</b> (<code>1,75</code>). Avec un point, tu obtiens <code>InputMismatchException</code>. Ce n'est pas ton code qui est faux.</p>` },
        { t: 'La version 2 avec format', h: H`<p>Chaque <code>%</code> du modèle est un « trou » rempli par les valeurs qui suivent, <b>dans l'ordre</b>. Compte les trous et les valeurs : il en faut autant. Change <code>%f</code> en <code>%.2f</code> et observe la différence.</p>` },
        { t: 'Vérifier les autres méthodes de lecture', h: H`<p>Le TP te demande de tester <code>nextLine()</code> et <code>next()</code>. Tape un nom composé (« Ait Lahcen ») : qu'obtiens-tu avec chacune ? Revois la notion <a href="#ch02-08">2.8</a> si le résultat te surprend.</p>` }
      ]
    },
    {
      t: 'Lire un caractère et faire une calculette avec switch',
      notions: ['ch02-08', 'ch02-04', 'ch02-05'],
      but: H`<p><b>But :</b> lire un caractère, puis écrire un programme complet qui choisit l'opération avec un <code>switch</code>.</p>`,
      images: ['img/tp/tp1-s3-1.png'],
      demarche: [
        { t: 'Liste les entrées et leur type', h: H`<p>Trois lectures, dans l'ordre : un entier, un caractère, un entier. Pour le caractère, le TP te donne la technique juste au-dessus de l'exercice.</p>` },
        { t: 'Un switch sur le caractère', h: H`<p>Un <code>case</code> par opération (quatre caractères possibles). N'oublie pas ce qui termine chaque <code>case</code>, et ce qui se passe pour un caractère qui n'est dans aucun <code>case</code>.</p>` },
        { t: 'La division : deux pièges', h: H`<ul><li><b>Par zéro :</b> où places-tu le test sur le second nombre ? Il ne concerne qu'un seul <code>case</code>.</li><li><b>Division entière :</b> <code>7 / 2</code> donne <code>3</code> avec deux <code>int</code>. Décide si tu veux un résultat réel, et relis <a href="#ch02-05">2.5</a> (cast) si oui.</li></ul>` },
        { t: 'Teste comme un correcteur', h: H`<p>Prépare une liste de tests avant de lancer : <code>7 + 2</code>, <code>7 x 2</code>, <code>7 / 2</code>, <code>7 / 0</code>, <code>7 ? 2</code>. Pour chacun, écris le résultat attendu, puis compare.</p>` }
      ]
    },
    {
      t: 'Une fonction de conversion en 4 versions',
      notions: ['ch02-09', 'ch02-05', 'ch02-01'],
      but: H`<p><b>But :</b> comprendre la différence entre une méthode de classe (<code>static</code>) et une méthode d'instance, en déplaçant le même calcul.</p>`,
      images: ['img/tp/tp1-s4-1.png', 'img/tp/tp1-s4-2.png'],
      demarche: [
        { t: 'Pourquoi « 9. » et pas « 9 » ?', h: H`<p>Calcule <code>9 / 5</code> à la main en division entière : que vaut-il ? Et donc la formule ? Le point transforme <code>9</code> en réel, et toute la division devient réelle.</p>` },
        { t: 'Pour chaque version, note trois choses', h: H`<p>Un petit tableau dans ton cahier, une ligne par version : <b>où</b> est la méthode (quelle classe), <b>comment</b> on l'appelle (nom seul, <code>Classe.m()</code> ou <code>objet.m()</code>), et si ça <b>compile</b>.</p>` },
        { t: 'La version 4 ne compile pas : lis le message', h: H`<p>Le message parle de « static context ». Demande-toi : depuis <code>main</code> (qui est <code>static</code>), sur quel objet la méthode serait-elle appelée ? Relis <a href="#ch02-09">2.9</a>.</p>` },
        { t: 'Pour le « Discuter » final', h: H`<p>La méthode utilise-t-elle une donnée propre à un objet (un attribut) ? Si non, créer un objet ne sert à rien. Ta conclusion tient en deux phrases : laquelle des versions choisir, et pourquoi.</p>` }
      ]
    },
    {
      t: 'Surcharge et varargs',
      notions: ['ch02-10', 'ch02-07'],
      but: H`<p><b>But :</b> voir comment Java choisit entre plusieurs méthodes de même nom, et écrire une méthode qui accepte un nombre quelconque de paramètres.</p>`,
      images: ['img/tp/tp1-s5-1.png', 'img/tp/tp1-s5-2.png'],
      demarche: [
        { t: 'Prédis avant d\'exécuter', h: H`<p>Pour chaque appel donné, regarde le <b>type</b> de chaque argument et cherche la méthode correspondante. Écris ta prédiction, puis exécute.</p>` },
        { t: '« Chercher d\'autres cas »', h: H`<p>Idées d'appels à essayer : un <code>char</code> (<code>'A'</code>), un <code>float</code> (<code>2.5f</code>), un <code>long</code> (<code>5L</code>), deux arguments inversés. Lesquels compilent ? Lesquels appellent une méthode inattendue ?</p>` },
        { t: 'Le type de retour', h: H`<p>Ajoute une méthode avec les mêmes paramètres qu'une autre mais un autre type de retour. Lis l'erreur. Pourquoi Java ne peut-il pas choisir ?</p>` },
        { t: 'Varargs', h: H`<p>Dans la méthode, le paramètre <code>int...</code> se manipule comme un tableau. Pour les essais : zéro valeur, une valeur, plusieurs, et un vrai tableau. Que vaut sa longueur à chaque fois ?</p>` }
      ]
    },
    {
      t: 'Les classes Wrapper',
      notions: ['ch02-11', 'ch02-02'],
      but: H`<p><b>But :</b> passer d'un texte à un nombre et inversement, et observer l'autoboxing.</p>`,
      images: ['img/tp/tp1-s6-1.png', 'img/tp/tp1-s6-2.png'],
      demarche: [
        { t: 'Classe chaque conversion', h: H`<p>Pour chaque puce du TP, note le <b>départ</b> et l'<b>arrivée</b> parmi : texte (<code>String</code>), primitif (<code>int</code>), objet (<code>Integer</code>). Tu obtiens un petit tableau de conversions, très utile en examen.</p>` },
        { t: '« Deprecated » : discuter', h: H`<p>Compile avec <code>javac -Xlint:deprecation</code> pour voir l'avertissement en entier. « Déprécié » veut dire : ça marche encore, mais c'est déconseillé et pourra disparaître. Quelle méthode le remplace ?</p>` },
        { t: 'Autoboxing et unboxing', h: H`<p>Pour chaque affectation directe (<code>Integer ← int</code> ou <code>int ← Integer</code>), demande-toi quelle méthode Java appelle à ta place. Relis <a href="#ch02-11">2.11</a>.</p>` },
        { t: 'La comparaison', h: H`<p>Le résultat de la comparaison est un entier : note sa valeur dans trois cas (plus petit, égal, plus grand). Puis essaie avec <code>Double</code> pour la question b).</p>` }
      ]
    },
    {
      t: 'Exercice de synthèse',
      notions: ['ch02-07', 'ch02-09', 'ch02-04', 'ch02-08'],
      but: H`<p><b>But :</b> programmer une structure de données avec un tableau et un indice, puis l'utiliser dans deux programmes.</p>`,
      images: ['img/tp/tp1-s7-1.png', 'img/tp/tp1-s7-2.png'],
      demarche: [
        { t: 'Dessine la structure avant de coder', h: H`<p>Dessine le tableau de caractères et l'indice du sommet. Pour la structure vide, quelle valeur l'indice doit-il avoir pour qu'« aucune case ne soit occupée » ? (Regarde ce que fait le constructeur donné.)</p>` },
        { t: 'Chaque méthode : avant / après', h: H`<p>Pour chaque méthode à compléter, dessine l'état <b>avant</b> et <b>après</b> l'appel. L'indice change-t-il avant ou après l'accès à la case ? Ton dessin donne la réponse ; le code n'est qu'une traduction.</p>` },
        { t: 'Les cas limites', h: H`<p>Que doit faire chaque méthode quand la structure est vide ? quand elle est pleine ? Écris d'abord les deux méthodes de test, puis utilise-les dans les autres.</p>` },
        { t: 'Programme 1 : suis l\'algorithme', h: H`<p>L'algorithme est donné en pseudo-code : traduis-le ligne par ligne. Attention à la lecture des caractères un par un jusqu'au caractère de fin. Teste avec un mot court, puis avec une phrase.</p>` },
        { t: 'Programme 2 : liste tes cas de test', h: H`<p>Avant de coder, écris trois textes de test et la réponse attendue : un bien parenthésé, un avec trop d'ouvrantes, un avec trop de fermantes. Le troisième cas se détecte <b>pendant</b> la lecture, pas à la fin : à quel moment exactement ?</p>` }
      ]
    }
  ]
});
