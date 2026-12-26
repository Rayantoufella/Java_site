/* Chapitre 02 — pratique : cartes, « Trouve l'erreur », questions d'examen, QCM */
JR.registerPractice('ch02', {
  cartes: [
    { k: '2.1', q: 'Par quel fichier passent toutes les requêtes ?', a: '<code>public/index.php</code>. Il démarre Laravel.' },
    { k: '2.1', q: 'Dans quel fichier écrit-on les routes d\'un site ?', a: '<code>routes/web.php</code>' },
    { k: '2.1', q: 'Quelle commande affiche toutes les routes ?', a: '<code>php artisan route:list</code>' },
    { k: '2.2', q: 'Les cinq méthodes HTTP et leur rôle ?', a: '<b>GET</b> lire, <b>POST</b> créer, <b>PUT</b> remplacer, <b>PATCH</b> modifier une partie, <b>DELETE</b> supprimer.' },
    { k: '2.2', q: 'Que veut dire « idempotent » ?', a: 'Répéter la même requête laisse le serveur dans le <b>même état</b>. PUT l\'est, POST ne l\'est pas.' },
    { k: '2.2', q: 'Différence entre 404 et 405 ?', a: '<b>404</b> : adresse inconnue. <b>405</b> : adresse connue, mais pas avec cette méthode.' },
    { k: '2.3', q: 'Les trois morceaux d\'une route ?', a: '<b>Méthode + adresse → action.</b>' },
    { k: '2.3', q: 'Que voit-on si on oublie <code>return</code> ?', a: 'Une <b>page blanche</b>, sans message d\'erreur.' },
    { k: '2.4', q: 'Comment n\'accepter que des chiffres pour <code>{n}</code> ?', a: '<code>-&gt;where(\'n\', \'[0-9]+\')</code>' },
    { k: '2.4', q: '<code>\'Page $n\'</code> ou <code>"Page $n"</code> ?', a: 'Guillemets <b>doubles</b> : PHP remplace la variable. Avec des simples, il affiche <code>$n</code>.' },
    { k: '2.5', q: 'Deux routes acceptent la même adresse. Laquelle répond ?', a: 'La <b>première écrite</b>. Donc : précise avant générale.' },
    { k: '2.6', q: 'Comment nommer une route, puis obtenir son adresse ?', a: '<code>-&gt;name(\'page\')</code>, puis <code>route(\'page\', [\'n\' =&gt; 2])</code>' },
    { k: '2.7', q: 'Les quatre formes de réponse ?', a: '<b>JSON, texte, redirection, vue.</b> Pour React : JSON.' },
    { k: '2.7', q: 'Que veulent dire 200, 201, 403, 404, 422 et 503 ?', a: 'Réussi · créé · interdit · introuvable · données refusées · service indisponible.' },
    { k: '2.8', q: 'Combien de requêtes pour une redirection ?', a: '<b>Deux</b> : la première reçoit un 302, puis le navigateur demande la nouvelle adresse.' },
    { k: '2.8', q: 'Après un ajout, qui change de page : Laravel ou React ?', a: '<b>React</b>, avec <code>navigate(\'/\')</code>. L\'API renvoie seulement du JSON.' }
  ],

  notions: {
    'ch02-01': {
      bug: { titre: 'L\'adresse /accueil affiche une page blanche. Pourquoi ?',
        code: H`
          use Illuminate\Support\Facades\Route;

          Route::get('/accueil', function () {
              ['message' => 'Bienvenue'];
          });
        `, lignes: [4], indice: 'Qu\'est-ce que la fonction donne à Laravel ?',
        expl: H`Il manque <code>return</code>. Le tableau est créé, mais jamais envoyé.` },
      examen: [
        ['Décrivez le trajet d\'une requête <code>GET /bonjour</code> dans Laravel.', '<p>Le navigateur envoie la requête. Elle entre par <code>public/index.php</code>, qui démarre Laravel. Le routeur cherche dans <code>routes/web.php</code> une route <code>GET /bonjour</code>. Il exécute son action. Le résultat devient une réponse HTTP, renvoyée au navigateur.</p>'],
        ['Quel est le rôle du fichier <code>.htaccess</code> avec Apache ?', '<p>Il contient une règle de réécriture. Elle envoie les demandes à <code>index.php</code> sans l\'afficher dans l\'adresse. On écrit <code>/mapage</code> au lieu de <code>/index.php/mapage</code>.</p>'],
        ['Quelle est la différence entre une requête et une réponse ?', '<p>La requête est la demande du navigateur : une méthode et une adresse. La réponse est ce que le serveur renvoie : un code de statut, des en-têtes et un contenu.</p>']
      ],
      quiz: [
        { q: 'Quel est le point d\'entrée de toutes les requêtes ?', opts: ['<code>routes/web.php</code>', '<code>public/index.php</code>', '<code>.env</code>'], a: 1, e: '<code>index.php</code> démarre Laravel. Ensuite, le routeur utilise les routes de <code>web.php</code>.' },
        { q: 'Une route renvoie <code>[\'message\' =&gt; \'Bienvenue\']</code>. Que reçoit le navigateur ?', opts: ['Le code PHP', 'Une page HTML', 'Du JSON'], a: 2, e: 'Laravel transforme le tableau en JSON : <code>{"message":"Bienvenue"}</code>.' },
        { q: 'Quelle commande lance le serveur de développement ?', opts: ['<code>php artisan serve</code>', '<code>php artisan start</code>', '<code>composer serve</code>'], a: 0, e: '<code>serve</code> : servir les pages.' },
        { q: 'Dans un nouveau projet Laravel 13, où règle-t-on les middlewares ?', opts: ['<code>app/Http/Kernel.php</code>', '<code>bootstrap/app.php</code>', '<code>routes/console.php</code>'], a: 1, e: 'Depuis Laravel 11, un nouveau projet n\'a plus <code>Kernel.php</code>.' }
      ]
    },
    'ch02-02': {
      bug: { titre: 'React veut supprimer l\'avis 3, mais Laravel répond 405.', lang: 'js', aide: 'La route est Route::delete(\'/avis/{id}\', …).',
        code: H`
          function supprimer(id) {
              api.post('/avis/' + id)
                  .then(() => console.log('supprimé'));
          }
        `, lignes: [2], indice: 'La méthode envoyée est-elle celle de la route ?',
        expl: H`La route attend <code>DELETE</code>, mais React envoie <code>POST</code>. Il faut <code>api.delete('/avis/' + id)</code>.` },
      examen: [
        ['Citez les cinq méthodes HTTP principales et leur rôle.', '<p><strong>GET</strong> : lire. <strong>POST</strong> : créer. <strong>PUT</strong> : remplacer complètement. <strong>PATCH</strong> : modifier une partie. <strong>DELETE</strong> : supprimer.</p>'],
        ['Expliquez la différence entre PUT et POST.', '<p>Avec <strong>PUT</strong>, l\'adresse contient l\'identifiant de la ressource. La requête est idempotente : la répéter ne change rien de plus. Avec <strong>POST</strong>, l\'identifiant est choisi par le serveur. La requête n\'est pas idempotente : la répéter peut créer des doublons.</p>'],
        ['Quelle est la différence entre PUT et PATCH ?', '<p><strong>PUT</strong> remplace toute la ressource. <strong>PATCH</strong> modifie seulement une partie, par exemple le titre.</p>'],
        ['Une route est <code>Route::put(\'/posts/{id}\', …)</code>. Quel appel axios lui correspond ?', '<p><code>api.put(\'/posts/5\', { title: \'Nouveau\' })</code> : même méthode, même adresse, et les nouvelles données.</p>']
      ],
      quiz: [
        { q: 'Quelle méthode sert à créer un post ?', opts: ['GET', 'POST', 'DELETE'], a: 1, e: 'POST envoie des données pour créer une ressource.' },
        { q: 'On envoie dix fois la même requête PUT. Que se passe-t-il ?', opts: ['Dix ressources sont créées', 'L\'état final est le même qu\'après un seul envoi', 'La ressource est supprimée'], a: 1, e: 'PUT est idempotent.' },
        { q: 'Seule la route <code>GET /posts</code> existe. On envoie <code>DELETE /posts</code>. Quel code ?', opts: ['404', '405', '200'], a: 1, e: 'L\'adresse existe, mais pas pour cette méthode : 405.' },
        { q: 'On veut corriger seulement le titre d\'un post. Quelle méthode décrit le mieux cette intention ?', opts: ['PATCH', 'POST', 'GET'], a: 0, e: 'PATCH modifie une partie de la ressource.' }
      ]
    },
    'ch02-03': {
      bug: { titre: 'La page /equipe reste blanche. Trouve la ligne en cause.',
        code: H`
          Route::get('/equipe', function () {
              'Voici notre équipe';
          });
        `, lignes: [2], indice: 'Le texte est écrit, mais est-il renvoyé ?',
        expl: H`Il manque <code>return</code>. Le texte existe, mais la fonction ne le donne pas à Laravel. Il faut <code>return 'Voici notre équipe';</code>` },
      examen: [
        ['Qu\'est-ce qu\'une route ?', '<p>Une route associe une méthode HTTP et une adresse à une action. Exemple : <code>GET /contact</code> exécute une fonction qui renvoie la page de contact.</p>'],
        ['Expliquez chaque partie de <code>Route::get(\'/\', function () { return \'Accueil\'; });</code>', '<p><code>Route</code> : le routeur. <code>get</code> : la méthode GET. <code>\'/\'</code> : la page d\'accueil. <code>function () { … }</code> : une fonction anonyme, l\'action. <code>return view(\'welcome\')</code> : renvoie la vue <code>welcome</code>.</p>'],
        ['Qu\'est-ce qu\'une fonction anonyme ?', '<p>C\'est une fonction sans nom, écrite directement là où on l\'utilise. On l\'appelle aussi <em>closure</em>. Ici, on la donne à la route comme action.</p>']
      ],
      quiz: [
        { q: 'Quelle route est écrite correctement ?', opts: ['<code>Route-&gt;get(\'/a\', function () { return \'A\'; });</code>', '<code>Route::get(\'/a\', function () { return \'A\'; });</code>', '<code>Route::get(\'/a\') { return \'A\'; }</code>'], a: 1, e: 'On écrit <code>Route::</code>, puis la méthode avec deux éléments : l\'adresse et la fonction.' },
        { q: 'Aucune route ne correspond à l\'adresse demandée. Quel code ?', opts: ['200', '403', '404'], a: 2, e: '404 : introuvable.' },
        { q: 'Que devient le texte placé après <code>return</code> ?', opts: ['Le contenu de la réponse', 'Le nom de la route', 'Un commentaire'], a: 0, e: 'Laravel le place dans une réponse HTTP.' },
        { q: '<code>Route::get(\'club\', …)</code>, sans barre au début :', opts: ['provoque une erreur', 'marche comme <code>/club</code>', 'ne répond qu\'aux requêtes POST'], a: 1, e: 'Laravel accepte les deux écritures.' }
      ]
    },
    'ch02-04': {
      bug: { titre: '/page/5 marche, mais /page/12 donne une erreur 404.',
        code: H`
          Route::get('/page/{n}', function ($n) {
              return "Page $n";
          })->where('n', '[0-9]');
        `, lignes: [3], indice: 'Combien de chiffres le modèle accepte-t-il ?',
        expl: H`<code>[0-9]</code> accepte un seul chiffre. Il faut <code>[0-9]+</code> : un chiffre ou plus.` },
      examen: [
        ['Écrivez une route <code>/facture/{n}</code> qui n\'accepte que des nombres et affiche le numéro.', PHP('routes/web.php')`
          Route::get('/facture/{n}', function ($n) {
              return 'Facture ' . $n;
          })->where('n', '[0-9]+');
        `],
        ['Que signifie l\'expression <code>[0-9]+</code> ?', '<p><code>[0-9]</code> représente un chiffre. <code>+</code> veut dire « une fois ou plus ». L\'ensemble accepte donc un ou plusieurs chiffres.</p>'],
        ['Que se passe-t-il pour <code>/facture/abc</code> avec cette contrainte ?', '<p>La contrainte échoue, donc la route ne correspond pas. Si aucune autre route ne convient, Laravel répond 404. La fonction n\'est pas exécutée.</p>']
      ],
      quiz: [
        { q: 'Comment écrit-on un paramètre dans l\'adresse ?', opts: ['<code>/page/$n</code>', '<code>/page/{n}</code>', '<code>/page/[n]</code>'], a: 1, e: 'Accolades, sans dollar.' },
        { q: 'Que renvoie cette route pour <code>/salut/Ali</code> ?', code: H`
            Route::get('/salut/{nom}', function ($nom) {
                return 'Salut $nom';
            });
          `, opts: ['<code>Salut Ali</code>', '<code>Salut $nom</code>', 'Une erreur 404'], a: 1, e: 'Les guillemets simples affichent le texte tel quel.' },
        { q: 'Quelle adresse est refusée par <code>where(\'n\', \'[0-9]+\')</code> ?', opts: ['<code>/page/7</code>', '<code>/page/2025</code>', '<code>/page/7b</code>'], a: 2, e: 'Toute la valeur doit être faite de chiffres.' },
        { q: 'Dans <code>-&gt;where(\'n\', …)</code>, que représente <code>\'n\'</code> ?', opts: ['Le nom du paramètre', 'Le nom de la route', 'Un nombre'], a: 0, e: 'C\'est le nom écrit entre accolades dans l\'adresse.' }
      ]
    },
    'ch02-05': {
      bug: { titre: '/film/top affiche « Film top » au lieu du classement. Quelle route prend la requête ?', aide: 'Clique sur la ligne où commence la route trop générale.',
        code: H`
          Route::get('/accueil', function () {
              return 'Accueil';
          });
          Route::get('/film/{nom}', function ($nom) {
              return 'Film ' . $nom;
          });
          Route::get('/film/top', function () {
              return 'Classement';
          });
        `, lignes: [4], indice: 'Quelle route, placée avant <code>/film/top</code>, accepte aussi cette adresse ?',
        expl: H`<code>/film/{nom}</code> accepte tous les mots, donc aussi <code>top</code>. Il faut placer <code>/film/top</code> avant elle.` },
      examen: [
        ['Dans quel ordre Laravel examine-t-il les routes ?', '<p>Dans l\'ordre du fichier, de haut en bas. Il s\'arrête à la première route qui correspond.</p>'],
        ['On a <code>/{n}</code> puis <code>/contact</code>. Que se passe-t-il avec <code>/contact</code> ? Donnez deux solutions.', '<p>La première route répond, avec <code>$n</code> égal à <code>"contact"</code>. Solution 1 : placer <code>/contact</code> avant. Solution 2 : ajouter <code>-&gt;where(\'n\', \'[0-9]+\')</code> à la route <code>/{n}</code>.</p>'],
        ['Qu\'est-ce qu\'une route générale ? Donnez un exemple.', '<p>C\'est une route dont un paramètre accepte beaucoup de valeurs. Exemple : <code>/film/{nom}</code>. À l\'inverse, <code>/film/top</code> est précise.</p>']
      ],
      quiz: [
        { q: 'Deux routes d\'adresses différentes acceptent <code>/page/2</code>. Laquelle répond ?', opts: ['La première écrite', 'La dernière écrite', 'Les deux'], a: 0, e: 'La première qui correspond gagne.' },
        { q: 'Quel est le bon ordre ?', opts: ['<code>/{n}</code> puis <code>/contact</code>', '<code>/contact</code> puis <code>/{n}</code>', 'L\'ordre ne compte jamais'], a: 1, e: 'La route précise d\'abord.' },
        { q: '<code>/{n}</code> est en premier, avec <code>where(\'n\', \'[0-9]+\')</code>. Puis vient <code>/contact</code>. Que donne <code>/contact</code> ?', opts: ['La page de contact', 'La page générale', 'Une erreur 404'], a: 0, e: '« contact » n\'est pas un nombre. La première route refuse, Laravel continue.' },
        { q: 'Une route précise n\'est jamais atteinte. Quel message Laravel affiche-t-il ?', opts: ['Une erreur 500', 'Aucun : l\'autre route répond normalement', 'Une erreur 405'], a: 1, e: 'C\'est pour cela que ce bug est difficile à voir.' }
      ]
    },
    'ch02-06': {
      bug: { titre: 'Laravel affiche « Route [/panier] not defined. »',
        code: H`
          Route::get('/panier', function () {
              return 'Panier';
          })->name('panier.voir');

          $lien = route('/panier');
        `, lignes: [5], indice: 'Que cherche <code>route()</code> : un nom ou une adresse ?',
        expl: H`<code>route()</code> attend le <strong>nom</strong>. Il faut <code>route('panier.voir')</code>.` },
      examen: [
        ['Quel est l\'avantage d\'une route nommée ?', '<p>Les liens utilisent le nom et non l\'adresse. Si l\'adresse change, on modifie seulement <code>routes/web.php</code>. Les liens restent corrects.</p>'],
        ['Écrivez une route <code>/</code> nommée <code>home</code>, puis l\'expression qui donne son adresse.', PHP('routes/web.php')`
          Route::get('/', function () {
              return "Je suis la page d'accueil !";
          })->name('home');

          // son adresse :
          route('home')
        `],
        ['Que donne <code>route(\'page\', [\'n\' => 2])</code> si la route est <code>/page/{n}</code> ?', '<p>Une adresse complète qui se termine par <code>/page/2</code>, par exemple <code>http://localhost:8000/page/2</code>.</p>']
      ],
      quiz: [
        { q: 'Quelle méthode donne un nom à une route ?', opts: ['<code>-&gt;nom()</code>', '<code>-&gt;name()</code>', '<code>-&gt;where()</code>'], a: 1, e: '<code>name</code>, en anglais.' },
        { q: 'Que renvoie <code>route(\'home\')</code> ?', opts: ['Le contenu de la page', 'L\'adresse de la route nommée home', 'Une redirection'], a: 1, e: 'Le helper fabrique une adresse, il n\'ouvre pas la page.' },
        { q: 'L\'adresse d\'une route nommée change. Que faut-il corriger là où on utilise <code>route()</code> ?', opts: ['Rien', 'Tous les liens', 'Tous les noms'], a: 0, e: 'Le nom n\'a pas changé, donc les liens restent bons.' },
        { q: 'La route <code>/page/{n}</code> s\'appelle <code>page</code>. Quel appel est correct ?', opts: ['<code>route(\'page/2\')</code>', '<code>route(\'page\')</code>', '<code>route(\'page\', [\'n\' =&gt; 2])</code>'], a: 2, e: 'Le nom, puis la valeur du paramètre.' }
      ]
    },
    'ch02-07': {
      bug: { titre: 'React affiche « Bravo » alors que le film n\'existe pas. Trouve la ligne en cause.', aide: 'React regarde le code de statut.',
        code: H`
          Route::get('/film/{id}', function ($id) {
              if ($id > 100) {
                  return response()->json(['message' => 'Introuvable']);
              }
              return response()->json(['id' => $id]);
          });
        `, lignes: [3], indice: 'Quel code est envoyé si on n\'en écrit pas ?',
        expl: H`Sans deuxième élément, le code est <strong>200</strong>. Il faut <code>json(['message' =&gt; 'Introuvable'], 404)</code>.` },
      examen: [
        ['Que contient une réponse HTTP ?', '<p>Un <strong>code de statut</strong>, des <strong>en-têtes</strong> comme <code>Content-Type</code>, et un <strong>contenu</strong>.</p>'],
        ['Écrivez une réponse JSON avec le code 201.', '<p><code>return response()-&gt;json([\'message\' =&gt; \'Créé\'], 201);</code></p>'],
        ['Que signifient 200, 403, 404 et 503 ?', '<p><strong>200</strong> : réussi. <strong>403</strong> : accès interdit. <strong>404</strong> : ressource introuvable. <strong>503</strong> : service indisponible.</p>'],
        ['Quelle est la différence entre renvoyer une vue et renvoyer du JSON ?', '<p>Une <strong>vue</strong> est une page HTML déjà construite par Laravel. Le <strong>JSON</strong> contient seulement les données : c\'est le frontend, par exemple React, qui construit la page.</p>']
      ],
      quiz: [
        { q: 'Quelle instruction renvoie du JSON ?', opts: ['<code>return json;</code>', '<code>return response()-&gt;json([\'a\' =&gt; 1]);</code>', '<code>return redirect(\'json\');</code>'], a: 1, e: '<code>response()</code>, puis <code>json</code> avec un tableau.' },
        { q: 'Quel code dit « créé » ?', opts: ['200', '201', '404'], a: 1, e: '201 : la ressource vient d\'être créée.' },
        { q: 'Un code commence par 4. Où est le problème ?', opts: ['Dans la demande', 'Dans le serveur', 'Nulle part'], a: 0, e: '4xx : la demande. 5xx : le serveur.' },
        { q: 'Quel est le Content-Type du JSON ?', opts: ['<code>text/html</code>', '<code>application/json</code>', '<code>text/plain</code>'], a: 1, e: '<code>text/html</code> est pour une page.' }
      ]
    },
    'ch02-08': {
      bug: { titre: 'La redirection ne trouve pas la route « Route [/cours/3] not defined. »',
        code: H`
          Route::get('/cours/{id}', function ($id) {
              return "Cours $id";
          })->name('cours');

          Route::get('/cours-du-jour', function () {
              return redirect()->route('/cours/3');
          });
        `, lignes: [6], indice: 'Après <code>redirect()-&gt;route(</code>, met-on une adresse ou un nom ?',
        expl: H`<code>route()</code> attend un nom et un tableau : <code>redirect()-&gt;route('cours', ['id' =&gt; 3])</code>. Pour une adresse, on écrit <code>redirect('/cours/3')</code>.` },
      examen: [
        ['Expliquez ce qui se passe lors d\'une redirection.', '<p>Le serveur répond avec le code 302 et une nouvelle adresse dans l\'en-tête <code>Location</code>. Le navigateur envoie alors une deuxième requête vers cette adresse.</p>'],
        ['Pourquoi redirige-t-on après l\'envoi d\'un formulaire ?', '<p>Pour éviter un double envoi. Après la redirection, la dernière requête est un GET. Actualiser la page ne renvoie donc pas le formulaire.</p>'],
        ['Écrivez une redirection vers la route nommée <code>action</code>, avec <code>type</code> égal à <code>play</code>.', '<p><code>return redirect()-&gt;route(\'action\', [\'type\' =&gt; \'play\']);</code></p>'],
        ['À quoi sert <code>return back();</code> ?', '<p>À revenir à la page précédente. On l\'utilise souvent après un formulaire, par exemple quand la saisie contient une erreur.</p>']
      ],
      quiz: [
        { q: 'Quel code accompagne une redirection simple avec <code>redirect()</code> ?', opts: ['200', '302', '404'], a: 1, e: '302 : déplacé temporairement.' },
        { q: 'Comment rediriger vers une route <strong>nommée</strong> ?', opts: ['<code>redirect(\'nom\')</code>', '<code>redirect()-&gt;route(\'nom\')</code>', '<code>name(\'nom\')</code>'], a: 1, e: '<code>redirect(\'nom\')</code> irait vers l\'adresse <code>/nom</code>.' },
        { q: 'Qui envoie la deuxième requête d\'une redirection ?', opts: ['Le navigateur', 'La base de données', 'Le fichier <code>web.php</code>'], a: 0, e: 'Il lit la nouvelle adresse, puis la demande.' },
        { q: 'Après une redirection, que montre la barre d\'adresse ?', opts: ['L\'ancienne adresse', 'La nouvelle adresse', 'Le code 302'], a: 1, e: 'Le navigateur a vraiment demandé la nouvelle adresse.' }
      ]
    }
  }
});
