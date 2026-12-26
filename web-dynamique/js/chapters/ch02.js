/* ==========================================================================
   Chapitre 02 — Routage et réponses       (référence : Laravel 13, PHP 8.3+)
   Exemples de code : cours (bonjour, page n, contact, article, facture).
   Exercices : sujets nouveaux (club, film, recette, salle, livre…).
   ========================================================================== */
JR.registerChapter({
  id: 'ch02',
  workflow: [
    { t: 'La requête arrive', d: 'Le navigateur envoie une <strong>méthode</strong> et une <strong>adresse</strong>. Tout passe par <code>public/index.php</code>.', n: ['ch02-01', 'ch02-02'] },
    { t: 'La route la reconnaît', d: 'Une route associe méthode + adresse à une action. Elle peut contenir une partie variable.', n: ['ch02-03', 'ch02-04'] },
    { t: 'L\'ordre et les noms', d: 'La première route qui correspond gagne. Un nom évite de recopier les adresses.', n: ['ch02-05', 'ch02-06'] },
    { t: 'La réponse repart', d: 'JSON, texte ou redirection, toujours avec un <strong>code de statut</strong>.', n: ['ch02-07', 'ch02-08'] }
  ],
  intro: H`
    <p>Dans ce chapitre, on écrit dans <code>routes/web.php</code> : tu testes tout de suite en tapant l'adresse dans le navigateur.</p>
    <p>Au <a href="#ch03-01">chapitre 3</a>, on passe à <code>routes/api.php</code> pour parler à React. <strong>L'écriture est la même</strong>, seule l'adresse gagne <code>/api</code> devant.</p>
    <ul>
      <li><strong>Version utilisée</strong> : Laravel 13, avec PHP 8.3 ou plus.</li>
      <li>Au début de <code>routes/web.php</code>, garde la ligne <code>use Illuminate\Support\Facades\Route;</code>. Elle permet d'écrire simplement <code>Route</code>.</li>
      <li>Dans les adresses, <code>http://localhost:8000</code> est ton ordinateur, quand tu lances <code>php artisan serve</code>.</li>
    </ul>
  `,

  notions: [

  /* ------------------------------------------------------------------ 2.1 */
  {
    id: 'ch02-01', titre: 'Le trajet d\'une requête', court: 'Trajet d\'une requête',
    resume: 'Ce qui se passe entre le clic dans le navigateur et la page affichée.',
    motsCles: 'requete reponse serveur navigateur index.php htaccess web.php artisan serve route:list routeur kernel bootstrap',
    essentiel: [
      'Une <strong>requête</strong> est une demande du navigateur. Une <strong>réponse</strong> est ce que le serveur renvoie.',
      'Toutes les requêtes entrent par <code>public/index.php</code>.',
      'Le <strong>routeur</strong> lit <code>routes/web.php</code> et cherche la route qui correspond.'
    ],
    clair: `Au restaurant, tu donnes ta commande au serveur. Il l'apporte en <strong>cuisine</strong>, puis revient avec le plat. Ici : le navigateur est le client, la requête est la commande, Laravel est la cuisine et la réponse est le plat.`,
    devine: ['si aucune route ne correspond, quelle partie de Laravel s\'arrête en premier ?', '<p>Le <strong>routeur</strong>. Il répond 404 et ton code n\'est jamais exécuté. Lance le scénario « La page n\'existe pas ».</p>'],
    carte: ['route', 'json'],
    definition: H`
      <p>Une <strong>requête</strong> est une demande envoyée au serveur : « donne-moi la page /bonjour ».</p>
      <p>Une <strong>réponse</strong> est ce que le serveur renvoie : des données, un texte, une page.</p>
      <p>Le <strong>routage</strong> est l'étape entre les deux : Laravel regarde la demande et choisit le code à exécuter.
      La partie de Laravel qui fait ce choix s'appelle le <strong>routeur</strong>.</p>
      <p>Les routes d'un site sont écrites dans le fichier <code>routes/web.php</code>.</p>
    `,
    racine: H`
      <h4>Pourquoi un seul point d'entrée ?</h4>
      <p>Toutes les requêtes passent par <code>public/index.php</code>. Ce fichier démarre Laravel.
      Ainsi, chaque page profite des mêmes services : sessions, sécurité, base de données.</p>
      <h4>Pourquoi l'adresse ne montre pas index.php ?</h4>
      <p>Avec un serveur <strong>Apache</strong> (un logiciel qui reçoit les requêtes), le fichier <code>public/.htaccess</code> contient une règle de réécriture.
      <strong>Réécrire</strong> veut dire : changer l'adresse en interne, sans que le visiteur le voie.</p>
      <ul>
        <li>Le visiteur tape <code>http://monsite.ma/bonjour</code>.</li>
        <li>Apache transmet la demande à <code>index.php</code>.</li>
      </ul>
      <h4>Pourquoi le dossier public ?</h4>
      <p>Seul <code>public/</code> est visible depuis le web. Le reste du projet, dont le fichier <code>.env</code> et ses mots de passe, reste caché.</p>
    `,
    schema: JR.schemas['ch02-01'] + H`<p class="muted">Un <strong>middleware</strong> (un filtre) peut se placer entre la route et l'action. C'est le sujet du chapitre 4.</p>`,

    code: H`
      <p>Une route qui renvoie des données :</p>
      ${PHP('routes/web.php')`
        use Illuminate\Support\Facades\Route;   // pour écrire « Route »

        Route::get('/bonjour', function () {    // si on demande /bonjour
            return ['message' => 'Bienvenue'];  // renvoyer des données
        });
      `}
      <p>Laravel transforme le tableau PHP en <strong>JSON</strong>, un texte que React sait lire : <code>{"message":"Bienvenue"}</code>.</p>
      <p>Pour essayer, on lance le serveur de développement :</p>
      ${O`
        $ php artisan serve
        # le site répond sur http://127.0.0.1:8000
      `}
      <p><strong>Artisan</strong> est l'outil de Laravel en ligne de commande. La commande <code>php artisan route:list</code> affiche toutes les routes du projet.</p>
      ${CALL('version', 'Selon la version de Laravel', H`<ul>
        <li><strong>Laravel 10 et avant</strong> : les réglages des requêtes sont dans <code>app/Http/Kernel.php</code>. C'est la structure montrée dans le support.</li>
        <li><strong>Depuis Laravel 11</strong> : un nouveau projet n'a plus ce fichier. Ces réglages sont dans <code>bootstrap/app.php</code>.</li>
        <li><strong>Fichiers de routes</strong> : un nouveau projet contient <code>web.php</code> et <code>console.php</code>. Le fichier <code>api.php</code> s'ajoute avec <code>php artisan install:api</code>.</li></ul>`)}
    `,
    ecrire: [{
      lang: 'terminal',
      consigne: H`<p>Écris les <strong>deux commandes</strong>, une par ligne :</p><ol><li>lancer le serveur de développement ;</li><li>afficher la liste des routes du projet.</li></ol>`,
      indices: ['Les deux commandes commencent par <code>php artisan</code>.', '« Servir » se dit <code>serve</code> en anglais. Pour les routes, la commande a la forme <code>route:…</code>.'],
      solution: 'php artisan serve\nphp artisan route:list',
      note: H`<p>Le serveur occupe son terminal. Ouvre un deuxième terminal pour la deuxième commande.</p>`,
      verifs: function (V, c) {
        return [
          V.commande(c, /^php artisan serve( --(port|host)=\S+)*$/, 'Lancer le serveur', 'Il manque <code>php artisan</code> suivi de la commande qui lance le serveur.'),
          V.commande(c, /^php artisan route:list( \S+)*$/, 'Lister les routes', 'Il manque <code>php artisan</code> suivi de <code>route:</code> et du mot anglais pour « liste ».')
        ];
      }
    }],
    erreurs: CALL('warn', 'Oublier de lancer le serveur', H`<p>Si <code>php artisan serve</code> ne tourne pas, le navigateur affiche « connexion refusée ». Ce n'est pas une erreur dans tes routes.</p>`) +
      CALL('warn', 'Ouvrir le fichier PHP par un double-clic', H`<p>Le navigateur ne sait pas exécuter PHP. Il faut lancer <code>php artisan serve</code>, puis ouvrir l'adresse affichée.</p>`),
    prerequis: ''
  },

  /* ------------------------------------------------------------------ 2.2 */
  {
    id: 'ch02-02', titre: 'Les méthodes HTTP', court: 'Méthodes HTTP',
    resume: 'GET, POST, PUT, PATCH, DELETE : ce que l\'on veut faire avec l\'adresse.',
    motsCles: 'http get post put patch delete verbe idempotent 405 crud axios',
    essentiel: [
      'La <strong>méthode</strong> dit l\'intention, l\'<strong>adresse</strong> dit sur quoi.',
      '<code>GET</code> lire · <code>POST</code> créer · <code>PUT</code> remplacer · <code>PATCH</code> modifier une partie · <code>DELETE</code> supprimer.',
      '<code>PUT</code> est <strong>idempotent</strong> : répéter la même requête donne le même état. <code>POST</code> ne l\'est pas.'
    ],
    clair: `À la bibliothèque, tu peux <strong>lire</strong> un livre, en <strong>donner</strong> un, en <strong>remplacer</strong> un ou en <strong>retirer</strong> un. C'est la même étagère (l'adresse), mais pas la même action (la méthode).`,
    devine: ['on clique deux fois sur « Ajouter ». Combien de posts sont créés ?', '<p><strong>Deux.</strong> <code>POST</code> crée à chaque fois. Compare avec le scénario « PUT ×2 » : là, rien ne change la deuxième fois.</p>'],
    carte: ['react', 'route'],
    definition: H`
      <p><strong>HTTP</strong> est le langage commun entre le navigateur et le serveur.</p>
      <p>Chaque requête contient une <strong>méthode</strong> : un mot qui dit ce que l'on veut faire.
      L'élément visé (un post, un utilisateur…) s'appelle une <strong>ressource</strong>.</p>
      <div class="table-wrap"><table>
        <tr><th>Méthode</th><th>Intention</th><th>Exemple</th></tr>
        <tr><td><code>GET</code></td><td>Lire, sans rien modifier</td><td>Voir la liste des posts</td></tr>
        <tr><td><code>POST</code></td><td>Créer</td><td>Ajouter un post</td></tr>
        <tr><td><code>PUT</code></td><td>Remplacer complètement</td><td>Refaire tout le post 5</td></tr>
        <tr><td><code>PATCH</code></td><td>Modifier une partie</td><td>Corriger le titre du post 5</td></tr>
        <tr><td><code>DELETE</code></td><td>Supprimer</td><td>Retirer le post 5</td></tr>
      </table></div>
    `,
    racine: H`
      <h4>Pourquoi plusieurs méthodes ?</h4>
      <p>La même adresse peut servir à plusieurs actions. <code>GET /posts</code> montre la liste. <code>POST /posts</code> ajoute un post.</p>
      <h4>PUT ou POST ?</h4>
      <ul>
        <li><strong>POST</strong> : l'adresse ne contient pas l'identifiant. C'est le serveur qui le choisit. Exemple : <code>POST /posts</code>.</li>
        <li><strong>PUT</strong> : l'adresse contient l'identifiant. Exemple : <code>PUT /posts/5</code>.</li>
      </ul>
      <h4>Que veut dire « idempotent » ?</h4>
      <p>Une requête est <strong>idempotente</strong> si l'envoyer une fois ou dix fois laisse le serveur dans le même état.</p>
      <ul>
        <li>Dix fois le même <code>PUT /posts/5</code> : le post 5 a toujours le même contenu.</li>
        <li>Dix fois le même <code>POST /posts</code> : on peut obtenir dix posts.</li>
      </ul>
      <p>C'est utile quand le réseau coupe : on peut renvoyer un <code>PUT</code> sans créer de doublon.</p>
    `,
    schema: JR.schemas['ch02-02'],

    code: H`
      <p>Laravel a une fonction par méthode :</p>
      ${PHP('routes/web.php')`
        Route::get('/posts', function () { return 'Lire la liste'; });
        Route::post('/posts', function () { return 'Créer un post'; });
        Route::put('/posts/{id}', function ($id) { return 'Remplacer le post ' . $id; });
        Route::patch('/posts/{id}', function ($id) { return 'Modifier le post ' . $id; });
        Route::delete('/posts/{id}', function ($id) { return 'Supprimer le post ' . $id; });
      `}
      <p><code>{id}</code> est une partie variable de l'adresse. Elle est expliquée dans la <a href="#ch02-04">notion 2.4</a>.</p>
      <p>Côté React, <strong>axios</strong> (l'outil qui envoie les requêtes) a les mêmes méthodes. Chaque ligne appelle la route du même nom :</p>
      ${JS('Dans React')`
        api.get('/posts');                          // lire
        api.post('/posts', { title: 'Salut' });     // créer, avec des données
        api.put('/posts/5', { title: 'Nouveau' });  // remplacer
        api.delete('/posts/5');                     // supprimer
      `}
      <p>Tu apprendras à écrire ces appels au <a href="#ch03-03">chapitre 3</a>.</p>
    `,
    ecrire: [{
      fichier: 'routes/web.php',
      consigne: H`<p>Un site de films a besoin de trois routes. Remplace chaque <code>METHODE</code> par la bonne méthode.</p>
        <ul><li>afficher la liste des films ;</li><li>ajouter un film ;</li><li>supprimer un film précis.</li></ul>`,
      depart: `
        Route::METHODE('/films', function () {
            return 'Liste des films';
        });

        Route::METHODE('/films', function () {
            return 'Film ajouté';
        });

        Route::METHODE('/films/{id}', function ($id) {
            return 'Film supprimé : ' . $id;
        });
      `,
      indices: ['Pour chaque route, demande-toi : est-ce que je <b>lis</b>, je <b>crée</b> ou je <b>supprime</b> ?', 'Les méthodes s\'écrivent en minuscules après <code>Route::</code>. Lire se fait avec <code>get</code>.', 'Créer se fait avec <code>post</code>, supprimer avec <code>delete</code>.'],
      solution: `
        Route::get('/films', function () {
            return 'Liste des films';
        });

        Route::post('/films', function () {
            return 'Film ajouté';
        });

        Route::delete('/films/{id}', function ($id) {
            return 'Film supprimé : ' . $id;
        });
      `,
      verifs: function (V, c) {
        return V.route(c, 'GET', '/films').items.concat(V.route(c, 'POST', '/films').items, V.route(c, 'DELETE', '/films/{id}').items);
      }
    }],
    erreurs: CALL('warn', 'Utiliser GET pour supprimer', H`<p>Un <code>GET</code> doit seulement lire. Un lien <code>GET /posts/5/supprimer</code> peut être ouvert par un robot ou un préchargement, et le post disparaît. Utilise <code>DELETE</code>.</p>`) +
      CALL('info', 'Deux codes à ne pas confondre', H`<ul><li><strong>404</strong> : aucune route pour cette adresse.</li><li><strong>405</strong> : l'adresse existe, mais pas avec cette méthode.</li></ul>`),
    prerequis: '<a href="#ch02-01">2.1</a>'
  },

  /* ------------------------------------------------------------------ 2.3 */
  {
    id: 'ch02-03', titre: 'Écrire sa première route', court: 'Première route',
    resume: 'Méthode + adresse → action : les trois morceaux d\'une route.',
    motsCles: 'route get closure fonction anonyme web.php return facade 404 slash',
    essentiel: [
      'Une route = <strong>méthode + adresse → action</strong>.',
      'La forme de base : <code>Route::get(\'/adresse\', function () { return …; });</code>',
      'Aucune route ne correspond : Laravel répond <strong>404</strong>.'
    ],
    clair: `Une route est une <strong>sonnette</strong> avec un nom. Tu appuies sur la bonne sonnette, la bonne personne répond. Pas de sonnette à ce nom : personne ne répond, c'est l'erreur 404.`,
    devine: ['si on oublie <code>return</code>, Laravel affiche-t-il une erreur ?', '<p>Non, et c\'est le piège : la page est <strong>blanche</strong>, sans message. Lance « Sans return ».</p>'],
    carte: ['route'],
    definition: H`
      <p>Une <strong>route</strong> est une règle : « pour cette méthode et cette adresse, fais cette action ».</p>
      <p>L'<strong>action</strong> est le code à exécuter. Ici, c'est une <strong>fonction anonyme</strong> : une fonction sans nom, écrite directement à l'endroit où on en a besoin. En anglais : <em>closure</em>.</p>
      <p>Ce que la fonction renvoie avec <code>return</code> devient la réponse.</p>
    `,
    racine: H`
      <h4>Le problème sans routes</h4>
      <p>En PHP simple, chaque page est un fichier : <code>contact.php</code>, <code>liste.php</code>… L'adresse dépend du nom du fichier. Renommer un fichier casse les liens.</p>
      <h4>La solution</h4>
      <p>Avec les routes, l'adresse est <strong>séparée</strong> des fichiers. Toutes les adresses du site se lisent au même endroit : <code>routes/web.php</code>.</p>
      <h4>L'image à retenir</h4>
      <p>Le routeur est la réceptionniste d'un bâtiment. Elle écoute la demande, regarde son panneau (<code>routes/web.php</code>) et indique le bon bureau. Aucun bureau prévu : erreur 404.</p>
    `,
    schema: JR.schemas['ch02-03'],

    code: H`
      ${PHP('routes/web.php')`
        Route::get('/test', function () {
            return 'un test';
        });
      `}
      <ul>
        <li><code>Route::</code> : on parle au routeur de Laravel.</li>
        <li><code>get</code> : la route écoute la méthode <code>GET</code>.</li>
        <li><code>'/test'</code> : l'adresse. <code>'test'</code> sans barre marche aussi.</li>
        <li><code>function () { … }</code> : l'action, la fonction anonyme.</li>
        <li><code>return</code> : ce qui sera envoyé au navigateur.</li>
        <li><code>});</code> : on ferme la fonction <code>}</code>, puis la parenthèse de <code>get</code> <code>)</code>, puis l'instruction <code>;</code>.</li>
      </ul>
      ${CALL('ok', 'Une écriture plus courte', H`<p>PHP accepte aussi la fonction fléchée. Le <code>return</code> est alors automatique : <code>Route::get('/test', fn () =&gt; 'un test');</code></p>`)}
    `,
    ecrire: [{
      fichier: 'routes/web.php',
      consigne: H`<p>Écris une route : quand on ouvre <code>/club</code>, le site affiche exactement <code>Bienvenue au club</code>.</p>`,
      indices: ['On ouvre une page : c\'est une lecture. Quelle méthode ?', 'La forme est <code>Route::methode(adresse, fonction);</code>', 'Dans la fonction, renvoie le texte avec <code>return</code>. N\'oublie pas les deux <code>;</code>.'],
      solution: `
        Route::get('/club', function () {
            return 'Bienvenue au club';
        });
      `,
      verifs: function (V, c) {
        var x = V.route(c, 'GET', '/club'), t = V.rendu(x.r);
        return x.items.concat(V.retourne(x.r), V.item(t !== null && t.trim() === 'Bienvenue au club', 'Le texte <code>Bienvenue au club</code>', t === null ? 'Renvoie le texte demandé, entre guillemets.' : 'Ta route renvoie « ' + JR.esc(t) + ' ».'));
      }
    }, {
      fichier: 'routes/web.php',
      consigne: H`<p>Écris <strong>deux routes</strong> :</p><ul><li><code>/horaires</code> affiche <code>Ouvert de 9h à 18h</code> ;</li><li><code>/adresse</code> affiche <code>Agadir</code>.</li></ul>`,
      indices: ['Écris une route complète, puis recopie sa forme pour la deuxième.', 'Chaque route a sa propre adresse, son propre <code>return</code> et finit par <code>});</code>.'],
      solution: `
        Route::get('/horaires', function () {
            return 'Ouvert de 9h à 18h';
        });

        Route::get('/adresse', function () {
            return 'Agadir';
        });
      `,
      verifs: function (V, c) {
        return [['/horaires', 'Ouvert de 9h à 18h'], ['/adresse', 'Agadir']].reduce(function (L, p) {
          var x = V.route(c, 'GET', p[0]), t = V.rendu(x.r);
          return L.concat(x.items, V.item(t !== null && t.trim() === p[1], 'Le texte <code>' + p[1] + '</code>', t === null ? 'La route <code>' + p[0] + '</code> doit renvoyer ce texte avec <code>return</code>.' : 'La route <code>' + p[0] + '</code> renvoie « ' + JR.esc(t) + ' ».'));
        }, []);
      }
    }],
    erreurs: CALL('warn', 'Oublier return', H`<p>Sans <code>return</code>, la fonction ne donne rien à Laravel. Le navigateur affiche une <strong>page blanche</strong>, sans message d'erreur.</p>`) +
      CALL('warn', 'Oublier la fin « }); »', H`<p>La fin ferme trois choses : la fonction, la parenthèse de <code>get(</code> et l'instruction. S'il en manque une, PHP affiche une erreur de syntaxe.</p>`),
    prerequis: '<a href="#ch02-01">2.1</a> <a href="#ch02-02">2.2</a>'
  },

  /* ------------------------------------------------------------------ 2.4 */
  {
    id: 'ch02-04', titre: 'Paramètres d\'adresse et <code>where</code>', court: 'Paramètres et where',
    resume: 'Une seule route pour /page/1, /page/2, /page/3… et un contrôle sur la valeur reçue.',
    motsCles: 'parametre accolades variable n where contrainte expression reguliere regex wherenumber chiffres',
    essentiel: [
      '<code>{n}</code> dans l\'adresse est un <strong>paramètre</strong> : une partie qui change.',
      'Laravel donne sa valeur à la fonction : <code>function ($n)</code>.',
      '<code>-&gt;where(\'n\', \'[0-9]+\')</code> n\'accepte que des chiffres. Sinon la route ne correspond pas.'
    ],
    clair: `C'est une phrase à trou : « donne-moi la page <strong>…</strong> ». L'adresse remplit le trou, et la contrainte dit ce qu'on a le droit d'y écrire.`,
    devine: ['que se passe-t-il avec <code>/page/12</code> si on écrit <code>[0-9]</code> sans le <code>+</code> ?', '<p>C\'est refusé : <strong>404</strong>. Sans <code>+</code>, un seul chiffre est accepté. Lance « Sans le + ».</p>'],
    carte: ['route'],
    definition: H`
      <p>Un <strong>paramètre de route</strong> est la partie variable d'une adresse. On l'écrit entre accolades : <code>/page/{n}</code>.</p>
      <p>Une <strong>contrainte</strong> limite les valeurs acceptées. On l'ajoute avec <code>where</code>.</p>
      <p>La contrainte est une <strong>expression régulière</strong> : un petit modèle qui décrit un texte.</p>
      <ul>
        <li><code>[0-9]</code> : un chiffre, de 0 à 9 ;</li>
        <li><code>+</code> : une fois ou plus ;</li>
        <li><code>[0-9]+</code> : un ou plusieurs chiffres.</li>
      </ul>
    `,
    racine: H`
      <h4>Le problème</h4>
      <p>Pour trois pages, on pourrait écrire trois routes : <code>/1</code>, <code>/2</code>, <code>/3</code>. Pour mille articles, c'est impossible. Une seule chose change : le numéro.</p>
      <h4>Pourquoi contrôler la valeur ?</h4>
      <p>Sans contrainte, <code>/page/abc</code> est accepté et <code>$n</code> vaut <code>"abc"</code>. Avec <code>where</code>, cette adresse est refusée avant l'exécution de ton code.</p>
      <h4>D'où vient $n ?</h4>
      <p>Laravel découpe l'adresse, puis appelle ta fonction avec la valeur. Avec plusieurs paramètres, il les donne <strong>dans l'ordre</strong> de l'adresse. On garde le même nom pour rester clair.</p>
    `,
    schema: JR.schemas['ch02-04'],

    code: H`
      ${PHP('routes/web.php')`
        Route::get('/page/{n}', function ($n) {   // {n} dans l'adresse → $n
            return 'Je suis la page ' . $n . ' !'; // le point colle les textes
        })->where('n', '[0-9]+');                  // chiffres seulement
      `}
      <ul>
        <li><code>{n}</code> : accolades dans l'adresse, <strong>sans</strong> dollar.</li>
        <li><code>$n</code> : variable PHP dans la fonction, <strong>avec</strong> dollar.</li>
        <li><code>-&gt;where('n', …)</code> : le premier texte est le nom du paramètre, sans accolades ni dollar.</li>
      </ul>
      <p>Avec deux paramètres, <code>where</code> peut recevoir un tableau :</p>
      ${PHP('routes/web.php')`
        Route::get('/salle/{etage}/{numero}', function ($etage, $numero) {
            return "Étage $etage, salle $numero";
        })->where(['etage' => '[0-9]', 'numero' => '[0-9]+']);
      `}
      ${CALL('info', 'Un raccourci', H`<p><code>-&gt;whereNumber('n')</code> fait la même chose que <code>-&gt;where('n', '[0-9]+')</code>. À l'examen, préfère <code>where</code> : c'est la forme du cours.</p>`)}
    `,
    ecrire: [{
      fichier: 'routes/web.php',
      consigne: H`<p>Écris une route pour <code>/film/{id}</code>. Pour <code>/film/7</code>, elle affiche exactement <code>Film numéro 7</code>. Pas de contrainte pour l'instant.</p>`,
      indices: ['La partie variable s\'écrit entre accolades dans l\'adresse.', 'La fonction reçoit la valeur : <code>function ($id)</code>.', 'Colle le texte et la variable avec un point, ou utilise des guillemets doubles.'],
      solution: `
        Route::get('/film/{id}', function ($id) {
            return 'Film numéro ' . $id;
        });
      `,
      note: H`<p><code>return "Film numéro $id";</code> est aussi correct.</p>`,
      verifs: function (V, c) {
        var x = V.route(c, 'GET', '/film/{id}'), r = x.r, t = V.rendu(r, ['7']);
        return x.items.concat(V.item(r && r.fn && r.fn.params.length, 'La fonction reçoit le paramètre', 'Ajoute la variable entre les parenthèses : <code>function ($id)</code>.'), V.retourne(r),
          V.item(t !== null && t.trim() === 'Film numéro 7', 'Pour 7, le texte <code>Film numéro 7</code>', t === null ? 'Le texte doit utiliser la variable reçue par la fonction.' : /\$/.test(t) ? 'Entre guillemets simples, PHP n\'affiche pas la valeur. Utilise des guillemets doubles, ou le point.' : 'Ta route renvoie « ' + JR.esc(t) + ' ».'));
      }
    }, {
      fichier: 'routes/web.php',
      consigne: H`<p>Écris une route pour <code>/recette/{num}</code> qui affiche <code>Recette 12</code> pour <code>/recette/12</code>. Elle doit <strong>refuser</strong> tout ce qui n'est pas un nombre.</p>`,
      indices: ['Écris d\'abord la route sans contrainte.', 'La contrainte se place après la parenthèse finale, avant le <code>;</code>.', 'Elle a deux morceaux : le nom du paramètre, puis le modèle <code>[0-9]+</code>.'],
      solution: `
        Route::get('/recette/{num}', function ($num) {
            return "Recette $num";
        })->where('num', '[0-9]+');
      `,
      verifs: function (V, c) {
        var x = V.route(c, 'GET', '/recette/{num}'), r = x.r, t = V.rendu(r, ['12']), w = r && r.appels.some(function (a) { return /^where/.test(a.nom); });
        return x.items.concat(V.item(t !== null && t.trim() === 'Recette 12', 'Pour 12, le texte <code>Recette 12</code>', t === null ? 'La fonction doit recevoir la variable et l\'utiliser dans <code>return</code>.' : /\$/.test(t) ? 'Entre guillemets simples, PHP n\'affiche pas la valeur. Utilise des guillemets doubles, ou le point.' : 'Ta route renvoie « ' + JR.esc(t) + ' ».'),
          V.item(V.nombres(r, 'num'), 'La contrainte « un nombre » sur <code>num</code>', w ? 'Il y a un <code>where</code>, mais il n\'accepte pas exactement les nombres pour <code>num</code>. Vérifie le nom et le modèle <code>[0-9]+</code>.' : 'Ajoute <code>-&gt;where(…)</code> après la parenthèse finale.'));
      }
    }],
    erreurs: CALL('warn', 'Oublier le + dans [0-9]+', H`<p><code>[0-9]</code> accepte <strong>un seul</strong> chiffre. <code>/page/2</code> marche, mais <code>/page/12</code> donne une erreur 404.</p>`) +
      CALL('warn', 'Mettre des guillemets simples autour de $n', H`<p><code>'Page $n'</code> affiche le texte <code>Page $n</code>. PHP ne remplace les variables qu'entre guillemets <strong>doubles</strong>.</p>`) +
      CALL('info', 'Texte venu de l\'adresse', H`<p>Sans contrainte, le visiteur choisit le texte. Avant de l'afficher, neutralise le HTML avec <code>e($n)</code>. Avec <code>[0-9]+</code>, il n'y a que des chiffres.</p>`),
    prerequis: '<a href="#ch02-03">2.3</a>'
  },

  /* ------------------------------------------------------------------ 2.5 */
  {
    id: 'ch02-05', titre: 'L\'ordre des routes', court: 'Ordre des routes',
    resume: 'Quand deux routes acceptent la même adresse, la première écrite gagne.',
    motsCles: 'ordre priorite premiere route generale precise contact n',
    essentiel: [
      'Laravel lit les routes <strong>de haut en bas</strong> et s\'arrête à la première qui correspond.',
      'Place les routes <strong>précises avant</strong> les routes <strong>générales</strong>.',
      'Une contrainte <code>where</code> peut aussi éviter le conflit.'
    ],
    clair: `Tu cherches ta clé dans un trousseau. Tu essaies les clés <strong>une par une</strong> et tu t'arrêtes à la première qui ouvre, même si une autre était faite pour cette porte.`,
    devine: ['<code>/{n}</code> est écrite avant <code>/contact</code>. Qui répond à <code>/contact</code> ?', '<p>La route <code>/{n}</code>, avec <code>$n = "contact"</code>. Elle est la première qui correspond.</p>'],
    carte: ['route'],
    definition: H`
      <p>Une route <strong>précise</strong> a une adresse fixe : <code>/contact</code>.</p>
      <p>Une route <strong>générale</strong> a un paramètre qui accepte beaucoup de valeurs : <code>/{n}</code>.</p>
      <p>La règle : les routes sont examinées <strong>dans l'ordre du fichier</strong>. La première qui correspond est choisie. Les suivantes ne sont pas regardées.</p>
    `,
    racine: H`
      <h4>D'où vient le conflit ?</h4>
      <p><code>/{n}</code> veut dire « n'importe quel mot ». Or <code>contact</code> est un mot. Donc <code>/contact</code> correspond aux deux routes.</p>
      <h4>Pourquoi Laravel ne devine pas ?</h4>
      <p>Il applique une règle simple et prévisible : la première gagne. C'est à toi de choisir le bon ordre.</p>
      <h4>Deux solutions</h4>
      <ul>
        <li><strong>Changer l'ordre</strong> : la route précise en premier.</li>
        <li><strong>Ajouter une contrainte</strong> : <code>/{n}</code> avec <code>[0-9]+</code> ne prend plus le mot <code>contact</code>.</li>
      </ul>
    `,
    schema: JR.schemas['ch02-05'],

    code: H`
      <p>La version la plus sûre combine l'ordre <strong>et</strong> la contrainte :</p>
      ${PHP('routes/web.php')`
        // 1. la route précise
        Route::get('/contact', function () {
            return "C'est moi le contact.";
        });

        // 2. la route générale, limitée aux nombres
        Route::get('/{n}', function ($n) {
            return 'Je suis la page ' . $n . ' !';
        })->where('n', '[0-9]+');
      `}
      <p>Avec ces deux routes, <code>/bidule</code> donne une erreur 404. C'est le bon comportement : cette page n'existe pas.</p>
      ${CALL('info', 'Cas particulier : deux routes identiques', H`<p>Si la méthode <strong>et</strong> l'adresse sont exactement les mêmes, la deuxième <strong>remplace</strong> la première. La règle « la première gagne » concerne des adresses écrites différemment, comme <code>/{n}</code> et <code>/contact</code>.</p>`)}
    `,
    ecrire: [{
      fichier: 'routes/web.php',
      consigne: H`<p>Ici, <code>/livre/nouveau</code> affiche « Livre nouveau » au lieu de la page des nouveautés. <strong>Change seulement l'ordre</strong> des routes pour corriger.</p>`,
      depart: `
        Route::get('/livre/{titre}', function ($titre) {
            return 'Livre ' . $titre;
        });

        Route::get('/livre/nouveau', function () {
            return 'Les nouveautés';
        });
      `,
      indices: ['Quelle route est précise ? Laquelle accepte n\'importe quel mot ?', 'Coupe toute la route <code>/livre/nouveau</code>, jusqu\'à <code>});</code>, et colle-la en haut.'],
      solution: `
        Route::get('/livre/nouveau', function () {
            return 'Les nouveautés';
        });

        Route::get('/livre/{titre}', function ($titre) {
            return 'Livre ' . $titre;
        });
      `,
      verifs: function (V, c) {
        var a = V.route(c, 'GET', '/livre/nouveau'), b = V.route(c, 'GET', '/livre/{titre}');
        return a.items.concat(b.items, V.item(a.r && b.r && c.routes.indexOf(a.r) < c.routes.indexOf(b.r), 'La route précise est avant la route générale', a.r && b.r ? '<code>/livre/{titre}</code> est encore en premier : elle prend aussi le mot « nouveau ».' : 'Il faut garder les deux routes.'));
      }
    }, {
      fichier: 'routes/web.php',
      consigne: H`<p>Écris deux routes, dans le bon ordre :</p><ul><li><code>/salle/libre</code> affiche <code>Salles libres</code> ;</li><li><code>/salle/{num}</code> affiche <code>Salle 4</code> pour <code>/salle/4</code>, et n'accepte que des nombres.</li></ul>`,
      indices: ['La route sans accolades est la route précise.', 'La deuxième route a besoin d\'un paramètre <b>et</b> d\'un <code>where</code>.'],
      solution: `
        Route::get('/salle/libre', function () {
            return 'Salles libres';
        });

        Route::get('/salle/{num}', function ($num) {
            return 'Salle ' . $num;
        })->where('num', '[0-9]+');
      `,
      verifs: function (V, c) {
        var a = V.route(c, 'GET', '/salle/libre'), b = V.route(c, 'GET', '/salle/{num}'), t = V.rendu(a.r), u = V.rendu(b.r, ['4']);
        return a.items.concat(V.item(t !== null && t.trim() === 'Salles libres', 'Le texte <code>Salles libres</code>', 'La route <code>/salle/libre</code> doit renvoyer ce texte.'), b.items,
          V.item(u !== null && u.trim() === 'Salle 4', 'Pour 4, le texte <code>Salle 4</code>', 'La route <code>/salle/{num}</code> doit utiliser sa variable dans <code>return</code>.'),
          V.item(V.nombres(b.r, 'num'), 'La contrainte « un nombre » sur <code>num</code>', 'Ajoute <code>-&gt;where(\'num\', …)</code> avec le modèle des nombres.'),
          V.item(a.r && b.r && c.routes.indexOf(a.r) < c.routes.indexOf(b.r), 'La route précise en premier', 'Place <code>/salle/libre</code> avant <code>/salle/{num}</code>.'));
      }
    }],
    erreurs: CALL('warn', 'Chercher l\'erreur dans la mauvaise route', H`<p>Quand une page affiche le contenu d'une autre, regarde les routes placées <strong>au-dessus</strong>. L'une d'elles accepte sûrement la même adresse.</p>`),
    prerequis: '<a href="#ch02-03">2.3</a> <a href="#ch02-04">2.4</a>'
  },

  /* ------------------------------------------------------------------ 2.6 */
  {
    id: 'ch02-06', titre: 'Les routes nommées', court: 'Routes nommées',
    resume: 'Donner un nom à une route pour retrouver son adresse partout.',
    motsCles: 'name nom route helper url lien href generer adresse',
    essentiel: [
      '<code>-&gt;name(\'page\')</code> donne un <strong>nom</strong> à la route.',
      '<code>route(\'page\', [\'n\' =&gt; 2])</code> fabrique son <strong>adresse</strong>.',
      'Si l\'adresse change, les liens restent bons : ils utilisent le nom.'
    ],
    clair: `Dans ton téléphone, tu appelles « Sara », pas son numéro. Si le numéro change, tu le modifies <strong>une seule fois</strong>.`,
    devine: ['l\'adresse change, mais pas le nom. Quels liens cassent ?', '<p>Seulement ceux qui ont recopié l\'adresse à la main. Lance « L\'adresse change ».</p>'],
    carte: ['route'],
    definition: H`
      <p>Une <strong>route nommée</strong> est une route avec une étiquette. On pose l'étiquette avec <code>name</code>.</p>
      <p><code>route()</code> est un <strong>helper</strong> : une petite fonction fournie par Laravel, utilisable partout. Il reçoit un nom et renvoie l'adresse complète.</p>
    `,
    racine: H`
      <h4>Le problème</h4>
      <p>Imagine l'adresse <code>/contact</code> écrite dans vingt pages. Un jour, elle devient <code>/nous-ecrire</code>. Il faut corriger vingt liens, et en oublier un crée une erreur 404.</p>
      <h4>La solution</h4>
      <p>Chaque lien utilise le nom : <code>route('contact')</code>. On change l'adresse à un seul endroit, dans <code>routes/web.php</code>.</p>
    `,
    schema: JR.schemas['ch02-06'],

    code: H`
      <p>On nomme la route :</p>
      ${PHP('routes/web.php')`
        Route::get('/page/{n}', function ($n) {
            return "Page $n";
        })->where('n', '[0-9]+')->name('page');
      `}
      <p>Puis on utilise le nom, partout dans Laravel :</p>
      ${PHP('Ailleurs dans le code PHP')`
        $lien = route('page', ['n' => 2]);   // http://localhost:8000/page/2
      `}
      <ul>
        <li><code>'page'</code> : le nom de la route, pas son adresse.</li>
        <li><code>['n' =&gt; 2]</code> : un tableau PHP. La clé <code>n</code> est le nom du paramètre, <code>2</code> est sa valeur.</li>
        <li>Sans paramètre, le nom suffit : <code>route('home')</code>.</li>
      </ul>
      <p>L'ordre de <code>where</code> et <code>name</code> n'a pas d'importance.</p>
      ${CALL('info', 'Et avec React ?', H`<p>React ne connaît pas <code>route()</code> : c'est une fonction PHP. Il utilise les adresses, comme <code>/posts/5</code>. Les noms servent <strong>dans Laravel</strong> : redirections, liens dans un e-mail, tests.</p>`)}
    `,
    ecrire: [{
      fichier: 'routes/web.php',
      consigne: H`<p>Écris la route <code>/a-propos</code>. Elle affiche <code>Qui sommes-nous</code> et porte le nom <code>apropos</code>.</p>`,
      indices: ['Écris d\'abord une route <code>get</code> normale.', 'Le nom s\'ajoute à la fin, avec <code>-&gt;name(…)</code>, juste avant le <code>;</code>.'],
      solution: `
        Route::get('/a-propos', function () {
            return 'Qui sommes-nous';
        })->name('apropos');
      `,
      verifs: function (V, c) {
        var x = V.route(c, 'GET', '/a-propos'), t = V.rendu(x.r);
        return x.items.concat(V.item(t !== null && t.trim() === 'Qui sommes-nous', 'Le texte <code>Qui sommes-nous</code>', 'Renvoie ce texte avec <code>return</code>.'), V.nom(x.r, 'apropos'));
      }
    }, {
      fichier: 'Une instruction PHP',
      consigne: H`<p>Une route est déjà écrite : <code>/equipe/{id}</code>, avec le nom <code>equipe.voir</code>. Écris l'instruction qui met dans <code>$lien</code> l'adresse de l'équipe 5.</p>`,
      depart: '$lien = ',
      indices: ['Le helper porte le même nom que ce qu\'il cherche : une route.', 'Il reçoit deux choses : le nom, puis un tableau de paramètres.', 'Le tableau associe <code>id</code> à <code>5</code> avec <code>=&gt;</code>.'],
      solution: "$lien = route('equipe.voir', ['id' => 5]);",
      note: H`<p>Résultat : une adresse qui se termine par <code>/equipe/5</code>.</p>`,
      verifs: function (V, c) {
        var i = c.T.findIndex(function (t) { return t.k === 'nom' && t.v === 'route'; }), k = i < 0 ? null : V.chaine(c.T, i), a = k ? k.appels[0].args : [];
        var p = V.tableau(a[1]), v = p ? V.texte(p.id || p[0]) : V.texte(a[1]);
        return [
          V.item(c.T[0] && c.T[0].v === '$lien' && c.T[1] && c.T[1].v === '=', 'Le résultat va dans <code>$lien</code>', 'Commence par <code>$lien =</code>.'),
          V.item(k, 'Le helper <code>route(…)</code>', 'Utilise la fonction <code>route()</code>, en minuscules.'),
          V.item(V.texte(a[0]) === 'equipe.voir', 'Le nom <code>equipe.voir</code>', 'Le premier élément est le <b>nom</b> de la route, entre guillemets.'),
          V.item(v === '5', 'Le paramètre <code>id</code> vaut 5', 'Le deuxième élément est un tableau : <code>[\'id\' =&gt; …]</code>.'),
          V.item(k && c.T[k.suite] && c.T[k.suite].v === ';', 'Le point-virgule final', 'Une instruction PHP finit par <code>;</code>.')
        ];
      }
    }],
    erreurs: CALL('warn', 'Confondre le nom et l\'adresse', H`<p><code>route('/contact')</code> cherche une route <strong>nommée</strong> « /contact ». Laravel répond : <code>Route [/contact] not defined.</code> Pour une adresse simple, il existe <code>url('/contact')</code>.</p>`) +
      CALL('warn', 'Oublier le paramètre', H`<p>Si l'adresse contient <code>{n}</code>, <code>route('page')</code> ne suffit pas. Laravel s'arrête avec une erreur : il manque la valeur de <code>n</code>.</p>`),
    prerequis: '<a href="#ch02-04">2.4</a>'
  },

  /* ------------------------------------------------------------------ 2.7 */
  {
    id: 'ch02-07', titre: 'Les réponses : JSON, texte et codes', court: 'JSON, texte, codes',
    resume: 'Choisir ce que la route renvoie, et comprendre les codes de statut.',
    motsCles: 'reponse response view vue json code statut 200 201 204 401 403 404 422 500 503 206 content-type header mime',
    essentiel: [
      'Pour React, on renvoie du <strong>JSON</strong> : <code>response()-&gt;json([\'nom\' =&gt; \'Rami\'])</code>.',
      'Le <strong>deuxième élément</strong> est le code : <code>response()-&gt;json($data, 201)</code>.',
      'Codes : <strong>2xx</strong> réussi · <strong>4xx</strong> erreur de la demande · <strong>5xx</strong> erreur du serveur.'
    ],
    clair: 'Une réponse est un <strong>colis</strong>. Le code est l\'étiquette dessus : « livré » ou « adresse inconnue ». Le Content-Type dit ce qu\'il y a dedans. Le contenu est l\'objet lui-même.',
    devine: ['une route renvoie <code>[\'nom\' =&gt; \'Rami\']</code>. Que reçoit React : un tableau PHP ?', '<p>Non. React ne comprend pas PHP. Laravel envoie un <strong>texte JSON</strong> : <code>{"nom":"Rami"}</code>. Regarde l\'étape « Contenu ».</p>'],
    carte: ['route', 'json'],
    definition: H`
      <p>Une <strong>réponse HTTP</strong> contient trois choses :</p>
      <ul>
        <li>un <strong>code de statut</strong> : un nombre qui résume le résultat ;</li>
        <li>des <strong>en-têtes</strong> (<em>headers</em>) : des informations sur le contenu ;</li>
        <li>le <strong>contenu</strong> : les données, le texte ou la page.</li>
      </ul>
      <p><strong>JSON</strong> est un format de texte pour échanger des données. PHP et JavaScript savent tous les deux le lire.</p>
      <div class="table-wrap"><table>
        <tr><th>Code</th><th>Sens</th><th>Exemple dans une API</th></tr>
        <tr><td><strong>200</strong></td><td>Réussi</td><td>Voici la liste</td></tr>
        <tr><td><strong>201</strong></td><td>Créé</td><td>Le post est ajouté</td></tr>
        <tr><td><strong>204</strong></td><td>Réussi, rien à renvoyer</td><td>Le post est supprimé</td></tr>
        <tr><td><strong>403</strong></td><td>Interdit</td><td>Tu n'as pas le droit</td></tr>
        <tr><td><strong>404</strong></td><td>Introuvable</td><td>Le post 99 n'existe pas</td></tr>
        <tr><td><strong>422</strong></td><td>Données refusées</td><td>Le titre est vide</td></tr>
        <tr><td><strong>500</strong></td><td>Erreur dans le code du serveur</td><td>Une faute dans ton PHP</td></tr>
        <tr><td><strong>503</strong></td><td>Service indisponible</td><td>Site en maintenance</td></tr>
      </table></div>
      <p><strong>Astuce</strong> : regarde le premier chiffre. <strong>2</strong> = tout va bien. <strong>4</strong> = la demande a un problème. <strong>5</strong> = le serveur a un problème.</p>
    `,
    racine: H`
      <h4>Pourquoi un code ?</h4>
      <p>React ne lit pas ta page comme un humain. Le nombre lui dit tout de suite s'il doit afficher les données ou un message d'erreur.</p>
      <h4>Pourquoi l'en-tête Content-Type ?</h4>
      <p>Il indique le <strong>type MIME</strong>, c'est-à-dire la nature du contenu : <code>application/json</code> pour des données, <code>text/html</code> pour une page, <code>application/pdf</code> pour un PDF.</p>
      <h4>Et les vues ? Juste pour comprendre</h4>
      <p>Une <strong>vue</strong> est un fichier HTML fabriqué par Laravel, avec <code>return view('welcome');</code>. C'est ce que tu vois sur la page d'accueil d'un nouveau projet.</p>
      <p>Avec React, on n'en a <strong>pas besoin</strong> : Laravel envoie les données, et c'est React qui fabrique la page.</p>
    `,
    schema: JR.schemas['ch02-07'],
    code: H`
      <p><strong>1. Du JSON</strong>, la réponse normale d'une API :</p>
      ${PHP('routes/web.php')`
        Route::get('/etudiant', function () {
            return response()->json(['nom' => 'Rami']);        // code 200
        });
      `}
      <p><strong>2. Du JSON avec un code choisi</strong>. Le code est le deuxième élément :</p>
      ${PHP('Quelques réponses utiles')`
        return response()->json(['message' => 'Créé'], 201);
        return response()->json(['message' => 'Introuvable'], 404);
        return response()->noContent();                        // 204, sans contenu
      `}
      <p><strong>3. Un texte</strong>, avec un code et un en-tête :</p>
      ${PHP('routes/web.php')`
        Route::get('/test', function () {
            return response('un test', 206)->header('Content-Type', 'text/plain');
        });
      `}
      <p><code>206</code> veut dire « contenu partiel ». <code>text/plain</code> veut dire « texte sans mise en forme ».</p>
      ${CALL('ok', 'Raccourci', H`<p>Un tableau PHP renvoyé directement devient aussi du JSON, avec le code 200 : <code>return ['nom' =&gt; 'Rami'];</code></p>`)}
    `,
    ecrire: [{
      fichier: 'routes/web.php',
      consigne: H`<p>Écris la route <code>/meteo</code> qui renvoie en JSON : <code>ville</code> vaut <code>Agadir</code> et <code>temperature</code> vaut <code>24</code>.</p>`,
      indices: ['Le helper est <code>response()</code>, suivi d\'une méthode qui porte le nom du format.', 'Les données sont dans un tableau : <code>[\'cle\' =&gt; valeur, …]</code>.'],
      solution: `
        Route::get('/meteo', function () {
            return response()->json(['ville' => 'Agadir', 'temperature' => 24]);
        });
      `,
      note: H`<p>Laravel transforme aussi un tableau renvoyé directement : <code>return ['ville' =&gt; 'Agadir', 'temperature' =&gt; 24];</code></p>`,
      verifs: function (V, c) {
        var x = V.route(c, 'GET', '/meteo'), f = x.r && x.r.fn, R = f && f.retour, k = R && V.chaine(R);
        var js = k && k.appels.length > 1 && k.appels[0].nom === 'response' && k.appels[1].nom === 'json', t = js ? V.tableau(k.appels[1].args[0]) : V.tableau(R);
        return x.items.concat(V.retourne(x.r), V.item(t, 'Une réponse JSON', 'Utilise <code>response()-&gt;json([ … ])</code>.'),
          V.item(t && V.texte(t.ville) === 'Agadir', '<code>ville</code> vaut <code>Agadir</code>', 'Ajoute la clé <code>ville</code> dans le tableau.'),
          V.item(t && V.texte(t.temperature) === '24', '<code>temperature</code> vaut <code>24</code>', 'Ajoute la clé <code>temperature</code> dans le tableau.'));
      }
    }, {
      fichier: 'routes/web.php',
      consigne: H`<p>Écris la route <code>/vieux-film</code>. Elle renvoie en JSON <code>message</code> égal à <code>Film introuvable</code>, avec le code <strong>404</strong>.</p>`,
      indices: ['Commence comme une réponse JSON normale.', 'Le code est le deuxième élément de <code>json( … , … )</code>, après une virgule.'],
      solution: `
        Route::get('/vieux-film', function () {
            return response()->json(['message' => 'Film introuvable'], 404);
        });
      `,
      attendus: [['La route <code>GET /vieux-film</code>', "Route::get('/vieux-film',", 'Écris une route <code>get</code> pour cette adresse.'],
        ['Une réponse JSON renvoyée', ['return response()->json(', '=> response()->json('], 'Utilise <code>return response()-&gt;json( … )</code>.'],
        ['Le message demandé', "['message' => 'Film introuvable']", 'Le tableau doit contenir la clé <code>message</code> et le texte exact.'],
        ['Le code 404', '->json(…, 404)', 'Ajoute le code après le tableau, séparé par une virgule.'],
        ['La fin de la route', '});', 'Ferme la fonction, la parenthèse et l\'instruction.']]
    }],
    erreurs: CALL('warn', 'Renvoyer 200 pour une erreur', H`<p>Si tu renvoies « Introuvable » avec le code 200, React croit que tout va bien. Donne toujours le bon code.</p>`) +
      CALL('warn', 'Écrire deux return à la suite', H`<p>Le premier <code>return</code> termine la fonction. Le deuxième n'est jamais exécuté. Une requête reçoit <strong>une seule</strong> réponse.</p>`),
    prerequis: '<a href="#ch02-03">2.3</a> <a href="#ch02-04">2.4</a>'
  },

  /* ------------------------------------------------------------------ 2.8 */
  {
    id: 'ch02-08', titre: 'Les redirections', court: 'Redirections',
    resume: 'Répondre au navigateur : « va plutôt à cette adresse ».',
    motsCles: 'redirect redirection back to_route 302 location navigate',
    essentiel: [
      'Une redirection demande au navigateur d\'aller à <strong>une autre adresse</strong>. Son code est <strong>302</strong>.',
      '<code>redirect(\'/facture\')</code> vers une adresse, <code>redirect()-&gt;route(\'action\')</code> vers un nom.',
      'Avec React, c\'est <strong>React</strong> qui change de page. L\'API renvoie seulement du JSON.'
    ],
    clair: `Le bureau a déménagé. Sur la porte, un mot : « allez au bureau 3 ». Tu dois donc marcher <strong>une deuxième fois</strong>.`,
    devine: ['combien de requêtes le navigateur envoie-t-il pour une redirection ?', '<p><strong>Deux</strong> : une vers l\'ancienne adresse, une vers la nouvelle. Regarde le compteur du schéma.</p>'],
    carte: ['react', 'route'],
    definition: H`
      <p>Une <strong>redirection</strong> est une réponse sans page. Elle dit au navigateur : « va plutôt à cette adresse ».</p>
      <p>Le code <strong>302</strong> veut dire « déplacé temporairement ». La nouvelle adresse est dans l'en-tête <code>Location</code>.</p>
      <p>Le navigateur envoie alors, tout seul, une <strong>deuxième requête</strong>.</p>
    `,
    racine: H`
      <h4>Après un formulaire (site classique)</h4>
      <p>Si un <code>POST</code> affiche directement une page, actualiser cette page renvoie le formulaire. On risque d'ajouter deux fois la même chose. On répond donc par une redirection : la dernière requête devient un simple <code>GET</code>.</p>
      <h4>Et avec React ?</h4>
      <p>L'API ne redirige pas. Elle répond <strong>201</strong> avec du JSON. React lit la réponse, puis change de page lui-même avec <code>navigate('/')</code>.</p>
      <h4>Quand la page a changé de place</h4>
      <p>L'ancienne adresse redirige vers la nouvelle. Les anciens liens continuent de marcher.</p>
      <h4>Quand le visiteur n'a pas le droit</h4>
      <p>On le renvoie vers une autre page, par exemple l'accueil. C'est ce que font certains middlewares.</p>
    `,
    schema: JR.schemas['ch02-08'],

    code: H`
      <p>Trois formes à connaître :</p>
      ${PHP('Vers une adresse')`
        return redirect('/facture');
      `}
      ${PHP('Vers une route nommée')`
        Route::get('/users/action/{type}', function ($type) {
            return 'Action : ' . $type;
        })->name('action');

        // ailleurs dans le code :
        return redirect()->route('action', ['type' => 'play']);
      `}
      ${PHP('Vers la page précédente')`
        return back();
      `}
      ${JS('Avec React : la page change côté navigateur')`
        api.post('/posts', data).then(() => navigate('/'));
      `}
      <ul>
        <li><code>redirect('…')</code> : l'adresse est entre les parenthèses.</li>
        <li><code>redirect()-&gt;route('…')</code> : parenthèses vides, puis le <strong>nom</strong> de la route.</li>
        <li>N'oublie pas <code>return</code> : sans lui, la redirection n'est pas envoyée.</li>
      </ul>
      ${CALL('version', 'Selon la version de Laravel', H`<p>Depuis Laravel 9, <code>to_route('action', ['type' =&gt; 'play'])</code> est un raccourci de <code>redirect()-&gt;route(…)</code>. Les deux formes marchent.</p>`)}
    `,
    ecrire: [{
      fichier: 'routes/web.php',
      consigne: H`<p>L'adresse <code>/promo</code> n'existe plus. Écris une route qui envoie le visiteur vers l'adresse <code>/offres</code>.</p>`,
      indices: ['C\'est une route <code>get</code> normale. Seul le <code>return</code> change.', 'Le helper s\'appelle <code>redirect</code>. Il reçoit la nouvelle adresse.'],
      solution: `
        Route::get('/promo', function () {
            return redirect('/offres');
        });
      `,
      note: H`<p>Il existe aussi un raccourci : <code>Route::redirect('/promo', '/offres');</code></p>`,
      verifs: function (V, c) {
        var x = V.route(c, 'GET', '/promo'), f = x.r && x.r.fn, k = f && V.chaine(f.retour), a = k ? k.appels : [];
        var d = a[0] && a[0].nom === 'redirect' ? V.texte((a[0].args.length ? a[0] : a[1] && a[1].nom === 'to' ? a[1] : a[0]).args[0]) : null;
        return x.items.concat(V.retourne(x.r), V.item(a[0] && a[0].nom === 'redirect', 'Le helper <code>redirect</code>', 'La fonction doit renvoyer <code>redirect(…)</code>.'),
          V.item(d !== null && d.replace(/^\/|\/$/g, '') === 'offres', 'La destination <code>/offres</code>', d === null ? 'Écris l\'adresse d\'arrivée entre les parenthèses de <code>redirect</code>.' : 'Ta redirection va vers « ' + JR.esc(d) + ' ».'));
      }
    }, {
      fichier: 'routes/web.php',
      consigne: H`<p>Écris deux routes :</p><ol><li><code>/match/{id}</code> affiche <code>Match 1</code> pour <code>/match/1</code> et porte le nom <code>match.voir</code> ;</li><li><code>/dernier-match</code> redirige vers la route <strong>nommée</strong> <code>match.voir</code>, avec <code>id</code> égal à <code>10</code>.</li></ol>`,
      indices: ['La première route utilise un paramètre et <code>-&gt;name(…)</code>.', 'Pour aller vers un nom : <code>redirect()-&gt;route(…)</code>, avec des parenthèses vides après <code>redirect</code>.', 'Le paramètre se donne dans un tableau : <code>[\'id\' =&gt; 10]</code>.'],
      solution: `
        Route::get('/match/{id}', function ($id) {
            return "Match $id";
        })->name('match.voir');

        Route::get('/dernier-match', function () {
            return redirect()->route('match.voir', ['id' => 10]);
        });
      `,
      verifs: function (V, c) {
        var a = V.route(c, 'GET', '/match/{id}'), b = V.route(c, 'GET', '/dernier-match'), t = V.rendu(a.r, ['1']);
        var f = b.r && b.r.fn, k = f && V.chaine(f.retour), A = k ? k.appels : [], R = null;
        if (A[0] && A[0].nom === 'to_route') R = A[0]; else if (A[0] && A[0].nom === 'redirect' && !A[0].args.length && A[1] && A[1].nom === 'route') R = A[1];
        var p = R && V.tableau(R.args[1]), v = p ? V.texte(p.id || p[0]) : R ? V.texte(R.args[1]) : null;
        return a.items.concat(V.item(t !== null && t.trim() === 'Match 1', 'Pour 1, le texte <code>Match 1</code>', 'La route <code>/match/{id}</code> doit utiliser sa variable dans <code>return</code>.'), V.nom(a.r, 'match.voir'), b.items, V.retourne(b.r),
          V.item(R, 'Une redirection vers une route nommée', 'Utilise <code>redirect()-&gt;route(…)</code> dans la route <code>/dernier-match</code>.'),
          V.item(R && V.texte(R.args[0]) === 'match.voir', 'Le nom <code>match.voir</code> dans la redirection', 'Le premier élément est le nom de la route, pas son adresse.'),
          V.item(v === '10', 'Le paramètre <code>id</code> vaut 10', 'Donne la valeur dans un tableau : <code>[\'id\' =&gt; …]</code>.'));
      }
    }],
    erreurs: CALL('warn', 'Oublier return devant redirect', H`<p><code>redirect('/facture');</code> tout seul crée la redirection, mais ne l'envoie pas. Le visiteur voit une page blanche.</p>`) +
      CALL('warn', 'Créer une boucle', H`<p>Si <code>/a</code> redirige vers <code>/b</code> et <code>/b</code> vers <code>/a</code>, le navigateur tourne en rond. Il finit par afficher « trop de redirections ».</p>`),
    prerequis: '<a href="#ch02-06">2.6</a> <a href="#ch02-07">2.7</a>'
  }
  ]
});
