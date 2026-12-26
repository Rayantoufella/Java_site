/* Chapitre 04 — Contrôleurs et middlewares (Laravel 13) */
(function () {
var HTTP = JR.HTTP, attend = '<em>en attente…</em>';
JR.registerChapter({
  id: 'ch04',
  workflow: [
    { t: 'Ranger', d: "Sortir le code des routes et le mettre dans une <strong>classe</strong>.", n: ['ch04-01', 'ch04-02'] },
    { t: 'Gagner du temps', d: "Cinq routes en une ligne, et Laravel qui <strong>fournit les objets</strong>.", n: ['ch04-03', 'ch04-04'] },
    { t: 'Filtrer', d: "Un <strong>middleware</strong> laisse passer la requête, ou l'arrête.", n: ['ch04-05', 'ch04-06'] }
  ],
  intro: H`<p>Jusqu'ici, le code était dans les routes. Pour une vraie API, il devient vite trop long. On le range dans des <strong>contrôleurs</strong>.</p>`,
  notions: [
  {
    id: 'ch04-01', titre: 'Créer un contrôleur', court: 'Créer un contrôleur',
    resume: "Une classe qui regroupe les actions d'un même sujet.",
    motsCles: 'make:controller classe methode index show store update destroy namespace artisan',
    essentiel: ["Un <strong>contrôleur</strong> est une classe. Chaque <strong>méthode</strong> est une action.", "On le crée avec <code>php artisan make:controller PostController</code>.", "Noms habituels : <code>index</code> liste, <code>show</code> un seul, <code>store</code> créer, <code>update</code> modifier, <code>destroy</code> supprimer."],
    clair: "Le <strong>chef de cuisine</strong>. Il sait présenter la carte (<code>index</code>), détailler un plat (<code>show</code>), noter une recette (<code>store</code>), la corriger (<code>update</code>) ou la retirer (<code>destroy</code>).",
    devine: ["pour afficher <strong>un seul</strong> post, quelle méthode écrit-on : <code>index</code> ou <code>show</code> ?", "<p><code>show</code>. <code>index</code> sert à la liste complète.</p>"],
    carte: ['controleur'],
    definition: H`<p>Un <strong>contrôleur</strong> reçoit une requête déjà choisie par une route, fait le travail et renvoie la réponse.</p>
      <div class="table-wrap"><table><tr><th>Méthode</th><th>Action</th><th>Requête</th></tr>
      <tr><td><code>index</code></td><td>Tout lister</td><td><code>GET /posts</code></td></tr><tr><td><code>show</code></td><td>Montrer un seul</td><td><code>GET /posts/5</code></td></tr><tr><td><code>store</code></td><td>Enregistrer un nouveau</td><td><code>POST /posts</code></td></tr><tr><td><code>update</code></td><td>Modifier</td><td><code>PUT /posts/5</code></td></tr><tr><td><code>destroy</code></td><td>Supprimer</td><td><code>DELETE /posts/5</code></td></tr></table></div>
      <p>Un <strong>espace de noms</strong> (<code>namespace</code>) est l'adresse de la classe dans le projet. Deux classes peuvent ainsi avoir le même nom dans deux dossiers.</p>`,
    racine: H`<h4>Le problème</h4><p>Avec dix sujets et cinq actions chacun, le fichier des routes aurait cinquante fonctions. Impossible à lire.</p>
      <h4>La solution</h4><p>Un sujet = un contrôleur. Tout ce qui concerne les posts est dans <code>PostController</code>. Les routes redeviennent une simple liste d'adresses.</p>`,
    schema: SCENE({ titre: 'Chaque demande, sa méthode', sous: "Le même contrôleur répond à cinq demandes.", h: 440,
      objets: [{ id: 'nav', type: 'nav', x: 2, y: 28, w: 36, h: 40 }, { id: 'z', type: 'zone', x: 47, y: 1.5, w: 51, h: 97, t: 'PostController' }].concat([['i', 'index()', 'la liste'], ['s', 'show($id)', 'un seul'], ['c', 'store()', 'créer'], ['u', 'update($id)', 'modifier'], ['d', 'destroy($id)', 'supprimer']].map(function (m, k) { return { id: m[0], t: m[1], s: m[2], x: 53, y: 8 + k * 18, w: 40, h: 12.5 }; }), [{ id: 'req', type: 'tok', at: 'nav' }]),
      scenarios: [{ nom: 'Les cinq actions', onglets: [{ t: 'PostController', code: H`
        class PostController extends Controller
        {
            public function index()      { /* la liste */ }
            public function show($id)    { /* un post */ }
            public function store()      { /* créer */ }
            public function update($id)  { /* modifier */ }
            public function destroy($id) { /* supprimer */ }
        }` }], steps: [
        ["Voir <b>tous</b> les posts.", 'nav>i', { url: '/posts', page: '<em>liste</em>', req: 'GET', hl: [3] }],
        ["Voir <b>le post 5</b>.", 'nav>s', { url: '/posts/5', page: '<em>un post</em>', req: 'GET', hl: [4] }],
        ["<b>Ajouter</b> un post. Même adresse que la liste, autre méthode HTTP.", 'nav>c', { url: '/posts', page: '<mark>Ajouter</mark>', req: 'POST', hl: [5] }],
        ["<b>Modifier</b> le post 5.", 'nav>u', { url: '/posts/5', page: '<mark>Enregistrer</mark>', req: 'PUT', hl: [6] }],
        ["<b>Supprimer</b> le post 5.", 'nav>d', { url: '/posts/5', page: '<mark>Supprimer</mark>', req: 'DELETE', hl: [7] }] ] }] }),
    code: H`${O`
        $ php artisan make:controller PostController
      `}<p>Artisan crée le fichier. On ajoute les méthodes :</p>${PHP('app/Http/Controllers/PostController.php')`
        <?php

        namespace App\Http\Controllers;        // l'adresse de la classe

        class PostController extends Controller
        {
            public function index()
            {
                return [
                    ['id' => 1, 'title' => 'Salut'],
                ];
            }

            public function show($id)            // $id vient de l'adresse
            {
                return ['id' => $id, 'title' => 'Salut'];
            }
        }
      `}${CALL('ok', 'Créer les cinq méthodes d\'un coup', H`<p><code>php artisan make:controller PostController --api</code> écrit déjà <code>index</code>, <code>store</code>, <code>show</code>, <code>update</code> et <code>destroy</code>, vides.</p>`)}`,
    ecrire: [{ lang: 'terminal', consigne: H`<p>Écris la commande qui crée <code>FilmController</code> avec les cinq méthodes d'une API.</p>`, indices: ["« Fabriquer un contrôleur » : <code>make:controller</code>.", "Une option ajoute les cinq méthodes. Elle commence par deux tirets et porte le nom de ce que tu construis."], solution: 'php artisan make:controller FilmController --api',
      attendus: [["La commande et le nom", /^php artisan make:controller .*\bFilmController\b/, "Forme : <code>php artisan make:controller</code>, puis le nom exact."], ["L'option des cinq méthodes", /make:controller\b.*\s--api\b/, "Il manque l'option pour une API."]] },
      { fichier: 'app/Http/Controllers/FilmController.php', consigne: H`<p>Écris la classe <code>FilmController</code> avec une méthode <code>show</code>. Elle reçoit <code>$id</code> et renvoie un tableau : <code>id</code> vaut la valeur reçue, <code>titre</code> vaut <code>Dune</code>.</p>`,
      indices: ["Une classe, l'héritage de <code>Controller</code>, puis la méthode.", "<code>public function show($id) { … }</code>", "Dans le tableau : <code>'id' =&gt; $id</code>."],
      solution: `
        class FilmController extends Controller
        {
            public function show($id)
            {
                return ['id' => $id, 'titre' => 'Dune'];
            }
        }`,
      attendus: [["La classe et l'héritage", 'class FilmController extends Controller {', "Écris <code>class FilmController extends Controller</code>."], ["La méthode <code>show</code> avec un paramètre", ['public function show($_i) {', 'public function show(string $_i) {', 'public function show(int $_i) {'], "Écris <code>public function show($id)</code>."], ["<code>id</code> vaut la valeur reçue", ["show($_i) { … return … 'id' => $_i", "show(string $_i) { … return … 'id' => $_i", "show(int $_i) { … return … 'id' => $_i"], "Dans le tableau renvoyé, <code>id</code> doit utiliser la variable de la méthode."], ["<code>titre</code> vaut <code>Dune</code>", "return … 'titre' => 'Dune'", "Ajoute la clé <code>titre</code>."]] }],
    erreurs: CALL('warn', 'Oublier le mot Controller', H`<p>Nomme la classe <code>FilmController</code>, au singulier, avec une majuscule. Le fichier porte exactement le même nom.</p>`) + CALL('warn', 'Mettre deux sujets dans un contrôleur', H`<p>Les films et les utilisateurs ont chacun leur contrôleur. Sinon, on ne retrouve plus rien.</p>`),
    prerequis: '<a href="#ch01-02">1.2</a> <a href="#ch02-07">2.7</a>',
    bug: { titre: "La méthode show affiche toujours une erreur « Undefined variable $id ». Trouve la ligne.", code: H`
        class LivreController extends Controller
        {
            public function show()
            {
                return ['id' => $id];
            }
        }`, lignes: [3], indice: "D'où vient <code>$id</code> ?", expl: "La méthode doit <strong>recevoir</strong> la valeur : <code>public function show($id)</code>." },
    examen: [["Quel est le rôle d'un contrôleur ?", "<p>Recevoir la requête choisie par la route, organiser le travail (validation, modèle) et renvoyer la réponse.</p>"], ["Citez les cinq méthodes habituelles d'un contrôleur d'API et leur rôle.", "<p><code>index</code> : lister. <code>show</code> : montrer un élément. <code>store</code> : créer. <code>update</code> : modifier. <code>destroy</code> : supprimer.</p>"]],
    quiz: [["Quelle commande crée un contrôleur ?", ["<code>php artisan make:controller</code>", "<code>php artisan new controller</code>", "<code>composer controller</code>"], 0, "<code>make:</code> sert à fabriquer un fichier."], ["Quelle méthode enregistre un nouvel élément ?", ["<code>show</code>", "<code>index</code>", "<code>store</code>"], 2, "« To store » : ranger, enregistrer."], ["Où est rangé un contrôleur ?", ["<code>app/Models</code>", "<code>app/Http/Controllers</code>", "<code>routes</code>"], 1, "Artisan le place au bon endroit."]],
    cartes: [["Les cinq méthodes d'un contrôleur d'API ?", "<b>index, show, store, update, destroy</b>"]]
  },
  {
    id: 'ch04-02', titre: 'Relier une route à un contrôleur', court: 'Route → contrôleur',
    resume: "La route désigne la classe et la méthode, sans contenir le code.",
    motsCles: 'route controller class use import tableau methode target class does not exist',
    essentiel: ["<code>Route::get('/posts', [PostController::class, 'index']);</code>", "Deux éléments entre crochets : la <strong>classe</strong>, puis la <strong>méthode</strong> entre guillemets.", "N'oublie pas la ligne <code>use App\\Http\\Controllers\\PostController;</code> en haut."],
    clair: "Un standard téléphonique. La route dit : « pour cette demande, appelez le <strong>service Posts</strong>, poste <strong>index</strong> ». Elle ne traite pas la demande, elle transfère.",
    devine: ["on oublie la ligne <code>use</code>. Que répond Laravel ?", "<p>Une erreur : <code>Target class [PostController] does not exist.</code> Lance le deuxième scénario.</p>"],
    carte: ['route', 'controleur'],
    definition: H`<p>L'action d'une route peut être un <strong>tableau</strong> de deux éléments :</p><ul><li><code>PostController::class</code> : le nom complet de la classe ;</li><li><code>'index'</code> : le nom de la méthode, entre guillemets.</li></ul>
      <p><code>use</code> dit à PHP où se trouve la classe. C'est l'équivalent de <code>import</code> en JavaScript.</p>`,
    racine: H`<h4>Pourquoi séparer ?</h4><p>On lit le fichier des routes comme une <strong>table des matières</strong> : une ligne par adresse. Pour le détail, on ouvre le contrôleur.</p><h4>Et les paramètres ?</h4><p>Laravel donne la valeur de <code>{id}</code> à la méthode, comme il le faisait avec une fonction anonyme.</p>`,
    schema: PIPE({ titre: 'La route aiguille, le contrôleur travaille', sous: "Suis l'appel d'un fichier à l'autre.",
      b: [['r', 'Route', 'routes/api.php'], ['c', 'PostController', 'la classe'], ['m', 'show($id)', 'la méthode']],
      scenarios: [{ nom: 'Appel réussi', onglets: [{ t: 'routes/api.php', code: H`
        use App\Http\Controllers\PostController;

        Route::get('/posts', [PostController::class, 'index']);
        Route::get('/posts/{id}', [PostController::class, 'show']);` }, { t: 'PostController', code: H`
        class PostController extends Controller
        {
            public function show($id)
            {
                return ['id' => $id];
            }
        }` }, HTTP], steps: [
        ["On demande le post 5.", null, { url: '/posts/5', page: attend, req: 'GET', out: '> GET /api/posts/5' }],
        ["La route avec <code>{id}</code> correspond.", 'nav>r', { hl: [4] }],
        ["Elle désigne la classe. La ligne <code>use</code> dit où elle est.", 'r>c', { hl: [1, 4] }],
        ["Laravel crée le contrôleur et appelle <code>show</code>, avec <code>$id</code> égal à 5.", 'c>m', { hl: { 1: [3, 5] }, v: { m: '$id = "5"' } }],
        ["Le résultat repart en JSON.", 'm>nav', { req: '200', page: '{"id":"5"}', out: ['< 200 OK', '{"id":"5"}'] }] ] },
      { nom: 'Sans la ligne use', onglets: [{ t: 'routes/api.php', code: H`
        Route::get('/posts/{id}', [PostController::class, 'show']);` }, HTTP], steps: [
        ["La ligne <code>use</code> a été oubliée.", null, { url: '/posts/5', page: attend, req: 'GET', out: '> GET /api/posts/5', hl: [1] }],
        ["La route correspond bien.", 'nav>r'],
        ["Mais PHP ne sait pas <b>où</b> est la classe.", 'r>c', { st: { c: 'bad', m: 'off' }, hl: [1] }],
        ["Erreur 500 : <code>Target class [PostController] does not exist.</code>", 'c>nav', { req: '500', page: '<big>500</big>', out: '! 500 Target class [PostController] does not exist.' }] ] }] }),
    code: H`${PHP('routes/api.php')`
        <?php

        use App\Http\Controllers\PostController;
        use Illuminate\Support\Facades\Route;

        Route::get('/posts', [PostController::class, 'index']);
        Route::get('/posts/{id}', [PostController::class, 'show']);
        Route::post('/posts', [PostController::class, 'store']);
      `}<p>Pour vérifier les liens : <code>php artisan route:list</code>. Chaque ligne montre la méthode HTTP, l'adresse et l'action.</p>`,
    ecrire: [{ fichier: 'routes/api.php', consigne: H`<p>Le contrôleur <code>LivreController</code> existe. Écris la ligne <code>use</code>, puis deux routes :</p><ul><li>la liste des livres, <code>/livres</code> → <code>index</code> ;</li><li>l'ajout d'un livre, <code>/livres</code> → <code>store</code>.</li></ul>`,
      indices: ["Le chemin de la classe commence par <code>App\\Http\\Controllers\\</code>.", "Même adresse, deux méthodes HTTP : lire et créer.", "L'action : <code>[LivreController::class, '…']</code>."],
      solution: `
        use App\\Http\\Controllers\\LivreController;

        Route::get('/livres', [LivreController::class, 'index']);
        Route::post('/livres', [LivreController::class, 'store']);`,
      attendus: [["La ligne <code>use</code>", 'use App\\Http\\Controllers\\LivreController;', "Écris <code>use App\\Http\\Controllers\\LivreController;</code> : attention aux barres inversées."], ["La liste : <code>GET</code> → <code>index</code>", "Route::get('/livres', [LivreController::class, 'index'])…;", "Une route <code>get</code> vers <code>[LivreController::class, 'index']</code>."], ["L'ajout : <code>POST</code> → <code>store</code>", "Route::post('/livres', [LivreController::class, 'store'])…;", "Une route <code>post</code> vers <code>[LivreController::class, 'store']</code>."]] }],
    erreurs: CALL('warn', 'Mettre la classe entre guillemets', H`<p>On écrit <code>PostController::class</code>, sans guillemets. Seule la méthode est entre guillemets.</p>`) + CALL('warn', 'Se tromper de nom de méthode', H`<p>Si la route demande <code>'liste'</code> et que la méthode s'appelle <code>index</code>, Laravel répond : <code>Method … does not exist.</code></p>`),
    prerequis: '<a href="#ch03-01">3.1</a> <a href="#ch04-01">4.1</a>',
    bug: { titre: "Erreur : « Target class [FilmController] does not exist. » Trouve la ligne.", code: H`
        use App\Http\Controller\FilmController;
        use Illuminate\Support\Facades\Route;

        Route::get('/films', [FilmController::class, 'index']);`, lignes: [1], indice: "Lis le chemin lettre par lettre.", expl: "Le dossier s'appelle <code>Controllers</code>, avec un <strong>s</strong> : <code>App\\Http\\Controllers\\FilmController</code>." },
    examen: [["Écrivez la route qui relie <code>DELETE /posts/{id}</code> à la méthode <code>destroy</code> de <code>PostController</code>.", "<p><code>Route::delete('/posts/{id}', [PostController::class, 'destroy']);</code></p>"], ["À quoi sert <code>use</code> en haut du fichier ?", "<p>À indiquer le nom complet de la classe, pour pouvoir écrire ensuite seulement son nom court.</p>"]],
    quiz: [["Quelle action est correcte ?", ["<code>[PostController::class, 'index']</code>", "<code>['PostController', index]</code>", "<code>PostController.index</code>"], 0, "Classe avec <code>::class</code>, méthode entre guillemets."], ["Qui donne la valeur de <code>{id}</code> à la méthode ?", ["React", "Laravel", "La base"], 1, "Laravel lit l'adresse et passe la valeur."], ["« Target class does not exist » vient souvent…", ["d'un <code>use</code> oublié ou faux", "de la base vide", "de CORS"], 0, "PHP ne trouve pas la classe."]],
    cartes: [["Comment relier <code>GET /posts</code> à <code>index</code> ?", "<code>Route::get('/posts', [PostController::class, 'index']);</code>"]]
  },
  {
    id: 'ch04-03', titre: 'Cinq routes en une ligne : <code>apiResource</code>', court: 'apiResource',
    resume: "Une ligne crée toutes les routes d'un CRUD.",
    motsCles: 'apiresource resource crud rest index store show update destroy only except route:list',
    essentiel: ["<code>Route::apiResource('posts', PostController::class);</code> crée <strong>5 routes</strong>.", "Le paramètre est au singulier : <code>posts</code> → <code>{post}</code>.", "<code>-&gt;only([...])</code> garde seulement certaines routes."],
    clair: "Un <strong>menu du jour</strong>. Au lieu de commander entrée, plat et dessert un par un, tu dis « le menu » et tout arrive. Avec <code>only</code>, tu dis « le menu, mais sans dessert ».",
    devine: ["combien de routes a <code>apiResource('posts', …)</code> pour l'adresse <code>/posts</code> toute seule ?", "<p><strong>Deux</strong> : <code>GET</code> (la liste) et <code>POST</code> (créer). Les trois autres ont besoin d'un numéro.</p>"],
    carte: ['route', 'controleur'],
    definition: H`<p><strong>CRUD</strong> : <em>Create, Read, Update, Delete</em>. Créer, lire, modifier, supprimer.</p>
      <p><strong>REST</strong> est l'habitude d'utiliser une adresse par ressource et la méthode HTTP pour l'action.</p>
      <div class="table-wrap"><table><tr><th>Méthode</th><th>Adresse</th><th>Action</th></tr><tr><td><code>GET</code></td><td><code>/api/posts</code></td><td><code>index</code></td></tr><tr><td><code>POST</code></td><td><code>/api/posts</code></td><td><code>store</code></td></tr><tr><td><code>GET</code></td><td><code>/api/posts/{post}</code></td><td><code>show</code></td></tr><tr><td><code>PUT / PATCH</code></td><td><code>/api/posts/{post}</code></td><td><code>update</code></td></tr><tr><td><code>DELETE</code></td><td><code>/api/posts/{post}</code></td><td><code>destroy</code></td></tr></table></div>`,
    racine: H`<h4>Pourquoi ce raccourci ?</h4><p>Ces cinq routes reviennent dans presque tous les projets. Les écrire à la main prend du temps, et une faute est vite arrivée.</p><h4>apiResource ou resource ?</h4><p><code>resource</code> ajoute deux routes, <code>create</code> et <code>edit</code>, pour afficher des formulaires HTML. Une API n'affiche pas de formulaire : on utilise donc <code>apiResource</code>.</p>`,
    schema: SCENE({ titre: 'Une ligne, cinq routes', sous: "Regarde les routes apparaître.", h: 420,
      objets: [{ id: 'l', x: 2, y: 36, w: 38, h: 24, t: 'Une ligne', s: 'apiResource' }].concat([['a', 'GET /posts', 'index'], ['b', 'POST /posts', 'store'], ['c', 'GET /posts/{post}', 'show'], ['d', 'PUT /posts/{post}', 'update'], ['e', 'DELETE /posts/{post}', 'destroy']].map(function (m, k) { return { id: m[0], s: m[0] ? m[1] : '', t: m[2], x: 51, y: 3 + k * 19.4, w: 47, h: 14 }; })),
      scenarios: [{ nom: 'Tout', onglets: [{ t: 'routes/api.php', code: "Route::apiResource('posts', PostController::class);" }], steps: [
        ["Une seule ligne dans <code>routes/api.php</code>.", null, { hl: [1], st: { l: 'on' }, show: { a: false, b: false, c: false, d: false, e: false } }],
        ["Deux routes <b>sans numéro</b> : lister et créer.", 'l>a, l>b', { show: { a: true, b: true }, st: { a: 'ok', b: 'ok' } }],
        ["Trois routes <b>avec un numéro</b> : voir, modifier, supprimer.", 'l>c, l>d, l>e', { show: { c: true, d: true, e: true }, st: { a: '', b: '', c: 'ok', d: 'ok', e: 'ok' } }] ] },
      { nom: 'Avec only', onglets: [{ t: 'routes/api.php', code: "Route::apiResource('posts', PostController::class)\n    ->only(['index', 'show']);" }], steps: [
        ["Cette API est en <b>lecture seule</b>. On garde deux actions.", null, { hl: [2], st: { l: 'on' } }],
        ["<code>index</code> et <code>show</code> existent.", 'l>a, l>c', { st: { a: 'ok', b: 'off', c: 'ok', d: 'off', e: 'off' }, hl: [2] }],
        ["Un <code>POST /posts</code> reçoit <b>405</b> : l'adresse existe, mais pas avec cette méthode.", 'l>b', { st: { b: 'bad', a: '', c: '' }, v: { b: '405' } }] ] }] }),
    code: H`${PHP('routes/api.php')`
        use App\Http\Controllers\PostController;

        Route::apiResource('posts', PostController::class);
      `}<p>Pour voir le résultat :</p>${O`
        $ php artisan route:list --path=api
        GET|HEAD   api/posts ............ posts.index
        POST       api/posts ............ posts.store
        GET|HEAD   api/posts/{post} ..... posts.show
        PUT|PATCH  api/posts/{post} ..... posts.update
        DELETE     api/posts/{post} ..... posts.destroy
      `}<p>Les routes ont déjà un nom : <code>posts.index</code>, <code>posts.show</code>… Pour en retirer une : <code>-&gt;except(['destroy'])</code>.</p>`,
    ecrire: [{ fichier: 'routes/api.php', consigne: H`<p>Crée les routes de <code>films</code> avec <code>FilmController</code>, mais <strong>sans</strong> la suppression.</p>`, indices: ["Une seule ligne : <code>Route::apiResource(…)</code>.", "Le nom est au pluriel, sans barre. La classe finit par <code>::class</code>.", "Soit <code>except</code> avec l'action à retirer, soit <code>only</code> avec les quatre autres."],
      solution: `
        Route::apiResource('films', FilmController::class)
            ->except(['destroy']);`,
      attendus: [["Les routes de <code>films</code>", "Route::apiResource('films', FilmController::class", "Écris <code>Route::apiResource('films', FilmController::class)</code>."], ["Sans <code>destroy</code>", ["->except(['destroy'])", "->except('destroy')", "['except' => ['destroy']]", "->only(['index', 'store', 'show', 'update'])", "->only(['index', 'show', 'store', 'update'])"], "Ajoute <code>-&gt;except([…])</code> avec le nom de l'action à retirer."], ["Le point-virgule final", ");", "Termine l'instruction par <code>;</code>."]] }],
    erreurs: CALL('warn', 'Une méthode manque dans le contrôleur', H`<p>La route existe, mais <code>update</code> n'est pas écrite : Laravel répond une erreur 500. Écris la méthode, ou retire la route avec <code>except</code>.</p>`) + CALL('warn', 'Écrire le nom au singulier', H`<p><code>apiResource('post', …)</code> crée <code>/api/post</code>. L'habitude est le pluriel : <code>posts</code>.</p>`) + CALL('warn', 'Les mots français', H`<p>Laravel cherche le singulier avec des règles <strong>anglaises</strong>. <code>films</code> donne bien <code>{film}</code>, mais <code>taches</code> donne <code>{tach}</code>. Vérifie dans <code>route:list</code>. Si le nom est faux, ajoute <code>-&gt;parameters(['taches' =&gt; 'tache'])</code>.</p>`),
    prerequis: '<a href="#ch02-02">2.2</a> <a href="#ch04-02">4.2</a>',
    bug: { titre: "PHP affiche une erreur sur le nom de la classe. Trouve la ligne.", code: H`
        use App\Http\Controllers\AvisController;
        use Illuminate\Support\Facades\Route;

        Route::apiResource('avis', [AvisController::class, 'index']);`, lignes: [4], indice: "<code>apiResource</code> a-t-il besoin d'un nom de méthode ?", expl: "<code>apiResource</code> reçoit seulement la <strong>classe</strong> : <code>Route::apiResource('avis', AvisController::class);</code>. Il choisit les méthodes lui-même." },
    examen: [["Quelles routes crée <code>Route::apiResource('posts', PostController::class)</code> ?", "<p><code>GET /posts</code> (index), <code>POST /posts</code> (store), <code>GET /posts/{post}</code> (show), <code>PUT|PATCH /posts/{post}</code> (update), <code>DELETE /posts/{post}</code> (destroy).</p>"], ["Quelle est la différence entre <code>resource</code> et <code>apiResource</code> ?", "<p><code>resource</code> crée sept routes. <code>apiResource</code> en crée cinq : elle n'a pas <code>create</code> et <code>edit</code>, qui servent à afficher des formulaires HTML.</p>"]],
    quiz: [["Combien de routes crée <code>apiResource</code> ?", ["3", "5", "7"], 1, "7 est le nombre de <code>resource</code>."], ["<code>PUT /posts/3</code> appelle quelle méthode ?", ["<code>store</code>", "<code>show</code>", "<code>update</code>"], 2, "PUT : modifier."], ["Que veut dire CRUD ?", ["Créer, lire, modifier, supprimer", "Copier, répéter, utiliser, déplacer", "Contrôleur, route, URL, données"], 0, "Create, Read, Update, Delete."]],
    cartes: [["Que crée <code>Route::apiResource('posts', PostController::class)</code> ?", "<b>5 routes</b> : index, store, show, update, destroy."]]
  },
  {
    id: 'ch04-04', titre: "L'injection de dépendances", court: 'Injection',
    resume: "Demander un objet entre les parenthèses, et Laravel le fournit.",
    motsCles: 'injection dependance request type model binding liaison modele parametre 404 firstorfail',
    essentiel: ["On écrit le <strong>type</strong> dans les parenthèses : <code>store(Request $request)</code>.", "Laravel <strong>crée l'objet</strong> et le donne. Tu n'écris jamais <code>new Request</code>.", "Avec <code>show(Post $post)</code>, Laravel cherche le post en base. Absent : <strong>404</strong> automatique."],
    clair: "Au bloc opératoire, le chirurgien dit « bistouri » et l'assistant le lui <strong>met dans la main</strong>. Il ne va pas le chercher. Toi, tu écris le nom de l'outil, et Laravel te le donne.",
    devine: ["avec <code>show(Post $post)</code>, on demande <code>/posts/99</code> qui n'existe pas. La méthode s'exécute-t-elle ?", "<p>Non. Laravel répond <strong>404</strong> avant d'entrer dans la méthode.</p>"],
    carte: ['controleur', 'modele'],
    definition: H`<ul><li><strong>Dépendance</strong> : un objet dont une méthode a besoin.</li><li><strong>Injection</strong> : Laravel crée cet objet et le donne à la méthode.</li></ul><p>Le <strong>type</strong> écrit devant la variable dit à Laravel quoi fournir.</p>
      <p>Un cas spécial est la <strong>liaison de modèle</strong> (<em>route model binding</em>). Si la route contient <code>{post}</code> et la méthode demande <code>Post $post</code>, Laravel va chercher la ligne en base.</p>`,
    racine: H`<h4>Pourquoi ne pas créer l'objet soi-même ?</h4><p>Laravel connaît déjà la requête en cours. Et si la façon de créer l'objet change, ton code ne change pas.</p><h4>Ce que la liaison de modèle évite</h4><p>Sans elle, chaque méthode commence par « chercher le post, vérifier qu'il existe, sinon 404 ». Trois lignes à répéter partout.</p>`,
    schema: PIPE({ titre: 'Du numéro 5 à l\'objet Post', sous: "Laravel travaille avant ta méthode.",
      b: [['r', 'Route', '/posts/{post}'], ['i', 'Laravel cherche', 'Post n° ?'], ['db', 'Table posts', '', 'data', 1.35], ['m', 'show(Post $post)', 'ta méthode']],
      onglets: [{ t: 'PostController', code: H`
        public function show(Post $post)
        {
            return $post;
        }` }, { t: 'routes/api.php', code: "Route::get('/posts/{post}', [PostController::class, 'show']);" }, HTTP],
      scenarios: [{ nom: 'Le post existe', steps: [
        ["On demande le post 2.", null, { url: '/posts/2', page: attend, req: 'GET', v: { db: '1 · Salut<br>2 · Cours' }, out: '> GET /api/posts/2' }],
        ["La route garde la valeur <code>2</code> pour <code>{post}</code>.", 'nav>r', { hl: { 1: [1] } }],
        ["La méthode demande un <code>Post</code>. Laravel comprend qu'il faut le <b>chercher</b>.", 'r>i', { hl: [1], v: { i: 'id = 2' } }],
        ["Il trouve la ligne.", 'i>db', { st: { db: 'ok' } }],
        ["Il donne l'<b>objet</b> à ta méthode. <code>$post</code> est déjà rempli.", 'db>m', { hl: [1, 3], v: { m: '$post->title' } }],
        ["Réponse.", 'm>nav', { req: '200', page: 'Cours', out: ['< 200 OK', '{"id":2,"title":"Cours"}'] }] ] },
      { nom: "Le post n'existe pas", steps: [
        ["On demande le post 99.", null, { url: '/posts/99', page: attend, req: 'GET', v: { db: '1 · Salut<br>2 · Cours' }, out: '> GET /api/posts/99' }],
        ["La route correspond.", 'nav>r'],
        ["Laravel cherche le post 99.", 'r>i', { v: { i: 'id = 99' }, hl: [1] }],
        ["Aucune ligne.", 'i>db', { st: { db: 'bad', m: 'off' } }],
        ["<b>404</b>. Ta méthode n'a pas été exécutée, et tu n'as rien eu à écrire.", 'db>nav', { req: '404', page: '<big>404</big>', out: '! 404 Not Found' }] ] }] }),
    code: H`${PHP('app/Http/Controllers/PostController.php')`
        use App\Models\Post;
        use Illuminate\Http\Request;

        public function store(Request $request)      // Laravel fournit la requête
        {
            return 'Titre reçu : ' . $request->input('title');
        }

        public function show(Post $post)             // Laravel fournit le post
        {
            return $post;
        }

        public function update(Request $request, Post $post)   // les deux
        {
            // …
        }
      `}<p>Pour que la liaison marche, le nom doit être <strong>le même</strong> : <code>{post}</code> dans la route, <code>$post</code> dans la méthode.</p>`,
    ecrire: [{ fichier: 'app/Http/Controllers/FilmController.php', consigne: H`<p>La route est <code>/films/{film}</code>. Écris la méthode <code>show</code> : Laravel doit fournir le film, et la méthode le renvoie. Ajoute la ligne <code>use</code> du modèle <code>Film</code> au-dessus.</p>`, indices: ["Les modèles sont dans <code>App\\Models</code>.", "Le type est le nom du modèle. La variable a le même nom que le paramètre de la route."],
      solution: `
        use App\\Models\\Film;

        public function show(Film $film)
        {
            return $film;
        }`,
      attendus: [["La ligne <code>use</code>", 'use App\\Models\\Film;', "Écris <code>use App\\Models\\Film;</code>."], ["Le film demandé par son type", 'function show(Film $film)', "Écris <code>show(Film $film)</code> : le type, puis la variable au nom exact de <code>{film}</code>."], ["Le film renvoyé", ['return $film;', 'return response()->json($film);'], "Renvoie simplement la variable."]] }],
    erreurs: CALL('warn', 'Deux noms différents', H`<p>Route <code>{id}</code> et méthode <code>show(Post $post)</code> : les noms ne correspondent pas. Laravel donne alors un <code>Post</code> <strong>vide</strong>, sans erreur. Utilise <code>{post}</code>.</p>`) + CALL('warn', 'Importer la mauvaise classe Request', H`<p>Il faut <code>use Illuminate\Http\Request;</code>. L'éditeur propose parfois une autre classe du même nom.</p>`),
    prerequis: '<a href="#ch04-02">4.2</a>',
    bug: { titre: "La réponse est un objet vide, sans erreur. Trouve la ligne à corriger.", aide: "La méthode est : public function show(Livre $livre).", code: H`
        use App\Http\Controllers\LivreController;
        use Illuminate\Support\Facades\Route;

        Route::get('/livres', [LivreController::class, 'index']);
        Route::get('/livres/{id}', [LivreController::class, 'show']);`, lignes: [5], indice: "Compare le nom entre accolades et celui de la variable.", expl: "Il faut <code>{livre}</code>, comme <code>$livre</code>. Sinon, Laravel ne fait pas la liaison." },
    examen: [["Qu'est-ce que l'injection de dépendances ? Donnez un exemple.", "<p>Une méthode indique le type d'objet dont elle a besoin, et Laravel le crée et le lui donne. Exemple : <code>store(Request $request)</code>.</p>"], ["Que se passe-t-il avec <code>show(Post $post)</code> si le post n'existe pas ?", "<p>Laravel renvoie automatiquement une réponse 404. La méthode n'est pas exécutée.</p>"]],
    quiz: [["Dans <code>store(Request $request)</code>, qui crée <code>$request</code> ?", ["Toi, avec <code>new</code>", "Laravel", "React"], 1, "C'est l'injection."], ["La route est <code>/users/{user}</code>. Quelle signature marche ?", ["<code>show(User $user)</code>", "<code>show(User $id)</code>", "<code>show($User user)</code>"], 0, "Même nom des deux côtés, et le type du modèle."], ["Quel est l'avantage de la liaison de modèle ?", ["Plus de couleurs", "Le 404 est automatique", "Elle crée la table"], 1, "Plus besoin de vérifier à la main."]],
    cartes: [["Que fait Laravel avec <code>show(Post $post)</code> ?", "Il cherche le post de l'adresse et le donne. Absent : <b>404</b>."]]
  },
  {
    id: 'ch04-05', titre: 'Créer un middleware', court: 'Créer un middleware',
    resume: "Un filtre qui examine la requête avant le contrôleur.",
    motsCles: 'middleware make:middleware handle next closure filtre checkage 403 401',
    essentiel: ["Un <strong>middleware</strong> est un filtre placé avant le contrôleur.", "<code>return $next($request);</code> : <strong>laisser passer</strong>.", "Renvoyer une autre réponse, par exemple un <strong>403</strong> : <strong>arrêter</strong>."],
    clair: "Le <strong>vigile</strong> à l'entrée. Il regarde ta carte. Tu as 18 ans : « entrez » (<code>$next</code>). Tu es trop jeune : « désolé » (403). La salle ne te voit jamais.",
    devine: ["on oublie <code>return $next($request);</code>. La requête arrive-t-elle au contrôleur ?", "<p>Non. Le vigile n'a dit ni oui ni non : la requête reste bloquée à la porte et Laravel affiche une erreur.</p>"],
    carte: ['middleware'],
    definition: H`<p>Un <strong>middleware</strong> est une classe avec une méthode <code>handle</code>. Elle reçoit :</p><ul><li><code>$request</code> : la requête à examiner ;</li><li><code>$next</code> : la suite du trajet.</li></ul><p><code>handle</code> doit <strong>toujours</strong> finir par un <code>return</code> : soit la suite, soit une réponse.</p>`,
    racine: H`<h4>Le problème</h4><p>Dix actions sont réservées aux adultes. Faut-il écrire le même <code>if</code> dans dix méthodes ? Un oubli, et une porte reste ouverte.</p><h4>La solution</h4><p>On écrit le contrôle <strong>une fois</strong>, dans un middleware. On le branche ensuite sur les routes concernées.</p><h4>À quoi ça sert en vrai ?</h4><p>Vérifier que l'utilisateur est connecté, limiter le nombre de requêtes, ajouter l'autorisation CORS…</p>`,
    schema: PIPE({ titre: 'Le vigile CheckAge', sous: "Change l'âge et regarde jusqu'où va la requête.",
      b: [['r', 'Route', '/club'], ['m', 'CheckAge', 'middleware'], ['c', 'Contrôleur', 'ClubController']],
      onglets: [{ t: 'CheckAge.php', code: H`
        public function handle(Request $request, Closure $next)
        {
            if ($request->input('age') < 18) {
                return response()->json(['message' => 'Interdit'], 403);
            }

            return $next($request);
        }` }, HTTP],
      scenarios: [{ nom: 'Âge 20', steps: [
        ["Un visiteur de 20 ans demande le club.", null, { url: '/club?age=20', page: attend, req: 'GET', out: '> GET /api/club?age=20' }],
        ["La route correspond, mais elle a un <b>filtre</b>.", 'nav>r'],
        ["Le middleware teste : 20 est-il plus petit que 18 ? <b>Non</b>.", 'r>m', { hl: [3], v: { m: '20 < 18 ? non' } }],
        ["<code>$next($request)</code> : la requête <b>continue</b>.", 'm>c', { hl: [7], st: { m: 'ok' } }],
        ["Le contrôleur répond.", 'c>nav', { req: '200', page: 'Bienvenue', out: ['< 200 OK', '{"message":"Bienvenue"}'] }] ] },
      { nom: 'Âge 15', steps: [
        ["Un visiteur de 15 ans demande le club.", null, { url: '/club?age=15', page: attend, req: 'GET', out: '> GET /api/club?age=15' }],
        ["Même route, même filtre.", 'nav>r'],
        ["15 est-il plus petit que 18 ? <b>Oui</b>.", 'r>m', { hl: [3], v: { m: '15 < 18 ? oui' } }],
        ["Le middleware répond <b>lui-même</b>. Le contrôleur n'est jamais atteint.", 'm>nav', { req: '403', page: '<big>403</big>Interdit', hl: [4], st: { m: 'bad', c: 'off' }, out: ['! 403 Forbidden', '{"message":"Interdit"}'] }] ] }] }),
    code: H`${O`
        $ php artisan make:middleware CheckAge
      `}${PHP('app/Http/Middleware/CheckAge.php')`
        <?php

        namespace App\Http\Middleware;

        use Closure;
        use Illuminate\Http\Request;

        class CheckAge
        {
            public function handle(Request $request, Closure $next)
            {
                if ($request->input('age') < 18) {
                    return response()->json(['message' => 'Interdit'], 403);   // arrêter
                }

                return $next($request);                                         // laisser passer
            }
        }
      `}<p>Dans le cours, le middleware renvoie <code>redirect('/')</code>. C'est adapté à un site classique. Pour une API, on répond avec un <strong>code</strong> et du JSON.</p>
      ${CALL('info', '401 ou 403 ?', H`<p><strong>401</strong> : je ne sais pas qui tu es, connecte-toi. <strong>403</strong> : je sais ce que tu demandes, mais tu n'as pas le droit.</p>`)}`,
    ecrire: [{ fichier: 'app/Http/Middleware/CheckStock.php', consigne: H`<p>Écris la méthode <code>handle</code> : si la donnée <code>quantite</code> est <strong>supérieure à 10</strong>, réponds en JSON avec le code <strong>403</strong>. Sinon, laisse passer.</p>`, depart: `
        public function handle(Request $request, Closure $next)
        {

        }`, indices: ["On lit une donnée avec <code>$request-&gt;input('…')</code>.", "Dans le <code>if</code>, renvoie <code>response()-&gt;json([ … ], 403)</code>.", "Après le <code>if</code>, une seule ligne laisse passer la requête."],
      solution: `
        public function handle(Request $request, Closure $next)
        {
            if ($request->input('quantite') > 10) {
                return response()->json(['message' => 'Trop'], 403);
            }

            return $next($request);
        }`,
      attendus: [["La condition", ["if ($request->input('quantite') > 10)", "if ($request->quantite > 10)", "if ((int) $request->input('quantite') > 10)", "if ($request->integer('quantite') > 10)"], "Teste <code>$request-&gt;input('quantite') &gt; 10</code>."], ["Le refus en JSON avec 403", ['> 10) { … return response()->json(…, 403);', '> 10) return response()->json(…, 403);'], "Dans le <code>if</code> : <code>return response()-&gt;json([ … ], 403);</code>"], ["Laisser passer, après le <code>if</code>", ['403); } … return $next($request); }', '403); return $next($request); }'], "Après l'accolade du <code>if</code>, écris <code>return $next($request);</code>."]] }],
    erreurs: CALL('warn', 'Oublier return devant $next', H`<p><code>$next($request);</code> seul exécute la suite, mais la réponse est perdue. Il faut <code>return $next($request);</code>.</p>`) + CALL('warn', 'Croire que créer suffit', H`<p>Un middleware qui n'est branché sur aucune route ne filtre rien. C'est la notion suivante.</p>`),
    prerequis: '<a href="#ch04-02">4.2</a> <a href="#ch04-04">4.4</a>',
    bug: { titre: "Les personnes de 20 ans sont refusées, et celles de 15 ans passent. Trouve la ligne.", code: H`
        public function handle(Request $request, Closure $next)
        {
            if ($request->input('age') >= 18) {
                return response()->json(['message' => 'Interdit'], 403);
            }

            return $next($request);
        }`, lignes: [3], indice: "Pour quel âge faut-il refuser ?", expl: "La condition est à l'envers. On refuse si l'âge est <strong>inférieur</strong> à 18 : <code>&lt; 18</code>." },
    examen: [["Qu'est-ce qu'un middleware ? Donnez deux usages.", "<p>Un filtre qui examine les requêtes avant le contrôleur (et parfois les réponses après). Exemples : vérifier la connexion, limiter le nombre de requêtes.</p>"], ["Que signifie <code>return $next($request);</code> ?", "<p>La requête est acceptée : elle continue vers l'étape suivante, en général le contrôleur.</p>"]],
    quiz: [["Que fait <code>$next($request)</code> ?", ["Il arrête la requête", "Il envoie la requête à l'étape suivante", "Il supprime la requête"], 1, "La requête poursuit son chemin."], ["Quel code pour « tu n'as pas le droit » ?", ["200", "403", "404"], 1, "403 : interdit."], ["Où est rangé un middleware ?", ["<code>app/Http/Middleware</code>", "<code>app/Models</code>", "<code>routes</code>"], 0, "Créé par <code>make:middleware</code>."]],
    cartes: [["Les deux fins possibles d'un middleware ?", "<code>return $next($request);</code> (passer) ou <code>return</code> une <b>réponse</b> (arrêter)."], ["Différence entre 401 et 403 ?", "<b>401</b> : pas connecté. <b>403</b> : pas le droit."]]
  },
  {
    id: 'ch04-06', titre: 'Brancher un middleware', court: 'Brancher un middleware',
    resume: "Sur une route, sur un groupe, ou sur toute l'API.",
    motsCles: 'middleware route groupe group alias bootstrap app.php withmiddleware kernel append',
    essentiel: ["Une route : <code>-&gt;middleware(CheckAge::class)</code>.", "Plusieurs routes : <code>Route::middleware(…)-&gt;group(function () { … });</code>", "Toute l'API ou un nom court : dans <code>bootstrap/app.php</code>."],
    clair: "Tu as engagé un vigile. Où le places-tu ? Devant <strong>une porte</strong> (une route), devant <strong>un étage</strong> (un groupe) ou à <strong>l'entrée de l'immeuble</strong> (toute l'API) ?",
    devine: ["le middleware est créé, mais branché nulle part. Bloque-t-il quelque chose ?", "<p>Non. C'est un vigile resté chez lui. Il faut le <strong>brancher</strong>.</p>"],
    carte: ['route', 'middleware'],
    definition: H`<p><strong>Brancher</strong> un middleware, c'est dire quelles requêtes il doit examiner.</p><ul><li>Un <strong>groupe</strong> applique le même réglage à plusieurs routes.</li><li>Un <strong>alias</strong> est un nom court : <code>'age'</code> au lieu de <code>CheckAge::class</code>.</li></ul>
      <p>Laravel a déjà deux groupes prêts : <code>web</code> pour <code>routes/web.php</code> et <code>api</code> pour <code>routes/api.php</code>.</p>`,
    racine: H`<h4>Pourquoi choisir où le placer ?</h4><p>Lire les posts est peut-être public, mais les supprimer est réservé. On protège donc seulement certaines routes.</p><h4>Dans quel ordre ?</h4><p>Avec plusieurs middlewares, la requête les traverse dans l'ordre où ils sont écrits. Le premier qui refuse arrête tout.</p>`,
    schema: SCENE({ titre: 'Où placer le vigile ?', sous: "Vert : libre. Jaune : contrôlé.", h: 400,
      objets: [{ id: 'z', type: 'zone', x: 40, y: 1.5, w: 58, h: 97, t: "L'API" }, { id: 'g', x: 3, y: 36, w: 27, h: 24, t: 'CheckAge', s: 'le vigile' }, { id: 'a', x: 53, y: 11, w: 40, h: 20, t: 'GET /posts', s: 'lire' }, { id: 'b', x: 53, y: 40, w: 40, h: 20, t: 'GET /club', s: 'réservé' }, { id: 'c', x: 53, y: 69, w: 40, h: 20, t: 'POST /club', s: 'réservé' }],
      scenarios: [{ nom: 'Une route', onglets: [{ t: 'routes/api.php', code: H`
        Route::get('/posts', [PostController::class, 'index']);

        Route::get('/club', [ClubController::class, 'index'])
            ->middleware(CheckAge::class);

        Route::post('/club', [ClubController::class, 'store']);` }], steps: [
        ["On ajoute <code>-&gt;middleware(…)</code> à la fin d'<b>une</b> route.", 'g>b', { hl: [4] }],
        ["Les autres routes restent libres. Ici, on a <b>oublié</b> <code>POST /club</code> !", null, { st: { a: 'ok', c: 'bad' }, hl: [6] }] ] },
      { nom: 'Un groupe', onglets: [{ t: 'routes/api.php', code: H`
        Route::get('/posts', [PostController::class, 'index']);

        Route::middleware(CheckAge::class)->group(function () {
            Route::get('/club', [ClubController::class, 'index']);
            Route::post('/club', [ClubController::class, 'store']);
        });` }], steps: [
        ["On ouvre un <b>groupe</b> avec le middleware.", 'g>b, g>c', { hl: [3], st: { b: 'on' } }],
        ["Toutes les routes à l'intérieur sont contrôlées. Aucun oubli possible.", null, { hl: [4, 5], st: { a: 'ok' } }] ] },
      { nom: "Toute l'API", onglets: [{ t: 'bootstrap/app.php', code: H`
        ->withMiddleware(function (Middleware $middleware): void {
            $middleware->api(append: [
                CheckAge::class,
            ]);
        })` }], steps: [
        ["Dans <code>bootstrap/app.php</code>, on ajoute le filtre au groupe <code>api</code>.", null, { hl: [2, 3], st: { g: 'on' } }],
        ["<b>Toutes</b> les routes de <code>api.php</code> sont contrôlées, même les futures.", 'g>a, g>b, g>c', { st: { a: 'on', b: 'on', c: 'on' } }] ] }] }),
    code: H`<p><strong>Sur une route</strong> ou <strong>un groupe</strong> :</p>${PHP('routes/api.php')`
        use App\Http\Middleware\CheckAge;

        Route::get('/club', [ClubController::class, 'index'])
            ->middleware(CheckAge::class);

        Route::middleware(CheckAge::class)->group(function () {
            Route::get('/bar', [BarController::class, 'index']);
            Route::post('/bar', [BarController::class, 'store']);
        });
      `}<p><strong>Donner un nom court</strong> :</p>${PHP('bootstrap/app.php')`
        ->withMiddleware(function (Middleware $middleware): void {
            $middleware->alias([
                'age' => \App\Http\Middleware\CheckAge::class,
            ]);
        })
      `}<p>On peut alors écrire <code>-&gt;middleware('age')</code>.</p>
      ${CALL('version', 'Selon la version', H`<ul><li><strong>Laravel 10 et avant</strong> : ces réglages étaient dans <code>app/Http/Kernel.php</code>, dans <code>$middlewareGroups</code>. C'est ce que montre le support.</li><li><strong>Depuis Laravel 11</strong> : ce fichier n'existe plus dans un nouveau projet. On utilise <code>bootstrap/app.php</code>.</li></ul>`)}`,
    ecrire: [{ fichier: 'routes/api.php', consigne: H`<p>Le middleware <code>CheckStock</code> existe. Protège <strong>en groupe</strong> ces deux routes de <code>CommandeController</code> : <code>POST /commandes</code> → <code>store</code> et <code>DELETE /commandes/{commande}</code> → <code>destroy</code>.</p>`, indices: ["Commence par <code>Route::middleware( … )-&gt;group( … );</code>", "<code>group</code> reçoit une fonction : <code>function () { … }</code>.", "Dans la fonction, écris les deux routes normalement."],
      solution: `
        Route::middleware(CheckStock::class)->group(function () {
            Route::post('/commandes', [CommandeController::class, 'store']);
            Route::delete('/commandes/{commande}', [CommandeController::class, 'destroy']);
        });`,
      attendus: [["Le groupe avec <code>CheckStock</code>", ['Route::middleware(CheckStock::class)->group(function () {', 'Route::middleware([CheckStock::class])->group(function () {'], "Commence par <code>Route::middleware(CheckStock::class)-&gt;group(function () {</code>."], ["La route d'ajout dans le groupe", "->group(function () { … Route::post('/commandes', [CommandeController::class, 'store']);", "Écris la route <code>post</code> à l'intérieur du groupe."], ["La route de suppression dans le groupe", "->group(function () { … Route::delete('/commandes/{commande}', [CommandeController::class, 'destroy']);", "Écris la route <code>delete</code> à l'intérieur du groupe."], ["La fermeture du groupe", ['); });', '); } );'], "Ferme le groupe par <code>});</code>."]] }],
    erreurs: CALL('warn', 'Chercher Kernel.php', H`<p>Beaucoup de tutoriels parlent de <code>app/Http/Kernel.php</code>. Dans un projet Laravel 11, 12 ou 13, ouvre <code>bootstrap/app.php</code>.</p>`) + CALL('warn', 'Protéger seulement l\'affichage', H`<p>Cacher un bouton à l'écran ne protège rien. Protège aussi la route <code>POST</code>, <code>PUT</code> ou <code>DELETE</code>.</p>`),
    prerequis: '<a href="#ch04-05">4.5</a>',
    bug: { titre: "Tout le monde peut supprimer un avis. Trouve la route non protégée.", code: H`
        Route::get('/avis', [AvisController::class, 'index']);

        Route::middleware(CheckAge::class)->group(function () {
            Route::post('/avis', [AvisController::class, 'store']);
        });

        Route::delete('/avis/{id}', [AvisController::class, 'destroy']);`, lignes: [7], indice: "Quelles routes sont dans le groupe ?", expl: "La route <code>delete</code> est <strong>en dehors</strong> du groupe. Il faut la déplacer à l'intérieur." },
    examen: [["Donnez trois façons d'appliquer un middleware.", "<p>Sur une route avec <code>-&gt;middleware()</code>, sur plusieurs avec un groupe, ou sur toutes les routes d'un fichier dans <code>bootstrap/app.php</code>.</p>"], ["Où enregistre-t-on un alias de middleware dans Laravel 13 ? Et dans Laravel 10 ?", "<p>Laravel 13 : dans <code>bootstrap/app.php</code>, avec <code>withMiddleware</code>. Laravel 10 : dans <code>app/Http/Kernel.php</code>.</p>"]],
    quiz: [["Comment protéger une seule route ?", ["<code>-&gt;middleware(CheckAge::class)</code>", "<code>-&gt;name('age')</code>", "<code>-&gt;where('age')</code>"], 0, "On l'ajoute à la fin de la route."], ["À quoi sert un groupe ?", ["À colorer les routes", "À appliquer le même middleware à plusieurs routes", "À créer un contrôleur"], 1, "Un seul endroit à modifier."], ["Dans Laravel 13, où règle-t-on les middlewares de toute l'API ?", ["<code>Kernel.php</code>", "<code>bootstrap/app.php</code>", "<code>.env</code>"], 1, "Depuis Laravel 11."]],
    cartes: [["Comment protéger un groupe de routes ?", "<code>Route::middleware(X::class)-&gt;group(function () { … });</code>"]]
  }
  ]
});
})();
