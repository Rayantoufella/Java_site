/* Chapitre 08 — Projet complet : les posts (API Laravel 13 + React 19) */
(function () {
var HTTP = JR.HTTP;
JR.registerChapter({
  id: 'ch08',
  workflow: [
    { t: 'La base', d: "Table, modèles, relation.", n: ['ch08-01'] },
    { t: "L'API", d: "Trois actions, trois routes, puis un <strong>test</strong> avant React.", n: ['ch08-02', 'ch08-03'] },
    { t: "L'interface React (plus tard)", d: "Garde ces quatre étapes pour quand tu auras vu React.", n: ['ch08-04', 'ch08-05', 'ch08-06', 'ch08-07'] }
  ],
  intro: H`<p>On assemble tout dans une petite application : <strong>lister, ajouter et supprimer des posts</strong>.</p><p>Lis chaque étape, puis refais-la dans la partie « À vous d'écrire » avec un autre sujet : une <strong>liste de tâches</strong>. À la fin, tu auras écrit ta propre application.</p>
    <p><strong>Pas encore de React ?</strong> Fais seulement les étapes 1 à 3 : l'API est complète et se teste avec Postman.</p>`,
  notions: [
  {
    id: 'ch08-01', titre: 'Étape 1 : la table et les modèles', court: '1. Table et modèles',
    resume: "Commencer par les données : quelles colonnes, quels liens ?",
    motsCles: 'projet posts table migration modele relation user fillable make:model ordre etapes',
    essentiel: ["On commence par les <strong>données</strong>, pas par l'écran.", "Une commande : <code>php artisan make:model Post -mc</code>.", "Ordre : migration → <code>migrate</code> → <code>$fillable</code> → relations."],
    clair: "Pour construire une maison, on commence par les <strong>fondations</strong>. La table est la fondation : le contrôleur et React s'appuient dessus.",
    devine: ["quelles colonnes faut-il dans <code>posts</code> pour connaître le titre <strong>et</strong> l'auteur ?", "<p><code>title</code> et <code>user_id</code>, en plus de <code>id</code> et des deux dates.</p>"],
    carte: ['modele', 'base'],
    definition: H`<p>L'application a deux tables :</p><ul><li><code>users</code> : elle existe déjà dans un projet Laravel neuf ;</li><li><code>posts</code> : à créer. Chaque post appartient à un utilisateur.</li></ul><p>Ordre complet du projet, à retenir :</p><ol><li>table et modèles ;</li><li>contrôleur ;</li><li>routes et test de l'API ;</li><li>liste React ;</li><li>formulaire React.</li></ol>`,
    racine: H`<h4>Pourquoi cet ordre ?</h4><p>Chaque étape peut être <strong>vérifiée</strong> avant la suivante. Si React n'affiche rien alors que l'API a déjà été testée, tu sais où chercher.</p>`,
    schema: SCENE({ titre: 'Les cinq étapes', sous: "On monte un étage à la fois, et on vérifie.", h: 430,
      objets: [['e', '5. Formulaire React', 'ajouter'], ['d', '4. Liste React', 'afficher, supprimer'], ['c', '3. Routes', 'tester avec le navigateur'], ['b', '2. Contrôleur', 'index, store, destroy'], ['a', '1. Table et modèles', 'posts, users']].map(function (m, k) { return { id: m[0], t: m[1], s: m[2], x: 22, y: 3 + k * 19.5, w: 56, h: 14 }; }),
      scenarios: [{ nom: 'Le plan', steps: [
        ["<b>1.</b> Les données. Vérification : <code>php artisan migrate</code> passe sans erreur.", null, { st: { a: 'on', b: 'off', c: 'off', d: 'off', e: 'off' } }],
        ["<b>2.</b> Le contrôleur utilise les modèles.", 'a>b', { st: { a: 'ok', b: 'on' } }],
        ["<b>3.</b> Les routes ouvrent l'API. Vérification : <code>/api/posts</code> affiche du JSON.", 'b>c', { st: { b: 'ok', c: 'on' } }],
        ["<b>4.</b> React lit l'API. Vérification : la liste s'affiche.", 'c>d', { st: { c: 'ok', d: 'on' } }],
        ["<b>5.</b> Le formulaire ajoute un post. Terminé.", 'd>e', { st: { d: 'ok', e: 'ok' } }] ] }] }),
    code: H`${O`
        $ php artisan install:api           # ajoute routes/api.php
        $ php artisan make:model Post -mc   # modèle + migration + contrôleur
      `}${PHP('Migration de posts')`
        Schema::create('posts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained();
            $table->string('title');
            $table->timestamps();
        });
      `}${PHP('app/Models/Post.php')`
        class Post extends Model
        {
            protected $fillable = ['user_id', 'title'];

            public function user()
            {
                return $this->belongsTo(User::class);
            }
        }
      `}${PHP('À ajouter dans app/Models/User.php')`
        public function posts()
        {
            return $this->hasMany(Post::class);
        }
      `}${O`
        $ php artisan migrate
      `}`,
    ecrire: [{ fichier: 'create_taches_table.php', consigne: H`<p><strong>Ton projet : une liste de tâches.</strong> Écris le <code>Schema::create</code> de <code>taches</code> : identifiant, clé vers l'utilisateur, <code>nom</code> (texte court), <code>faite</code> (vrai/faux, <code>false</code> par défaut), dates.</p>`, indices: ["Vrai ou faux : <code>boolean</code>.", "Valeur par défaut : <code>-&gt;default( … )</code>."],
      solution: `
        Schema::create('taches', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained();
            $table->string('nom');
            $table->boolean('faite')->default(false);
            $table->timestamps();
        });`,
      attendus: [["La table <code>taches</code>", "Schema::create('taches',", "Commence par <code>Schema::create('taches', …)</code>."], ["L'identifiant", '$table->id();', "Ajoute <code>$table-&gt;id();</code>."], ["Le lien vers l'utilisateur", "$table->foreignId('user_id')->constrained()", "Ajoute <code>foreignId('user_id')-&gt;constrained()</code>."], ["Le nom", "$table->string('nom'", "Ajoute <code>$table-&gt;string('nom');</code>."], ["La colonne <code>faite</code>, fausse au départ", ["$table->boolean('faite')->default(false)", "$table->boolean('faite')->default(0)"], "Écris <code>$table-&gt;boolean('faite')-&gt;default(false);</code>."], ["Les dates", '$table->timestamps();', "Ajoute <code>$table-&gt;timestamps();</code>."]] },
      { fichier: 'app/Models/Tache.php', consigne: H`<p>Écris le modèle <code>Tache</code> : colonnes autorisées <code>user_id</code>, <code>nom</code>, <code>faite</code>, et la relation <code>user</code>.</p>`, indices: ["La clé <code>user_id</code> est dans <code>taches</code> : la tâche « appartient à »."],
      solution: `
        class Tache extends Model
        {
            protected $fillable = ['user_id', 'nom', 'faite'];

            public function user()
            {
                return $this->belongsTo(User::class);
            }
        }`,
      attendus: [["La classe", 'class Tache extends Model {', "Écris <code>class Tache extends Model</code>."], ["<code>user_id</code> autorisé", "$fillable = [ … 'user_id'", "Ajoute <code>'user_id'</code> dans <code>$fillable</code>."], ["<code>nom</code> autorisé", "$fillable = [ … 'nom'", "Ajoute <code>'nom'</code> dans <code>$fillable</code>."], ["<code>faite</code> autorisé", "$fillable = [ … 'faite'", "Ajoute <code>'faite'</code> dans <code>$fillable</code>."], ["La relation", 'function user() { return $this->belongsTo(User::class);', "Écris <code>user()</code> avec <code>belongsTo(User::class)</code>."]] }],
    erreurs: CALL('warn', 'Commencer par React', H`<p>Sans API, tu ne peux rien tester. Tu cherches alors les erreurs à cinq endroits en même temps.</p>`) + CALL('warn', 'Oublier migrate', H`<p>L'erreur <code>no such table: posts</code> veut dire : la migration est écrite mais pas exécutée.</p>`),
    prerequis: '<a href="#ch06-01">6.1</a> <a href="#ch06-02">6.2</a> <a href="#ch07-02">7.2</a>',
    bug: { titre: "Erreur : « no such table ». Quelle commande manque ? Clique sur la ligne après laquelle il faut l'ajouter.", lang: 'console', code: "$ php artisan make:model Tache -mc\n# on écrit la migration dans l'éditeur\n$ php artisan serve", lignes: [2], indice: "Écrire le plan ne construit pas la maison.", expl: "Après avoir écrit la migration, il faut lancer <code>php artisan migrate</code>." },
    examen: [["Donnez l'ordre des étapes pour créer une ressource dans une application Laravel + React.", "<p>Migration et modèle, contrôleur, routes, test de l'API, liste React, formulaire React.</p>"], ["Que crée <code>php artisan make:model Post -mc</code> ?", "<p>Le modèle <code>Post</code>, sa migration et <code>PostController</code>.</p>"]],
    quiz: [["Par quoi commence-t-on ?", ["Le formulaire React", "La table et le modèle", "Le CSS"], 1, "Le reste s'appuie dessus."], ["Quelle table existe déjà dans un projet neuf, après <code>migrate</code> ?", ["<code>posts</code>", "<code>users</code>", "<code>taches</code>"], 1, "Laravel fournit sa migration."], ["« no such table: posts » : que faire ?", ["<code>npm start</code>", "<code>php artisan migrate</code>", "Modifier React"], 1, "La table n'a pas été créée."]],
    cartes: [["L'ordre des étapes d'un projet ?", "Table et modèle → contrôleur → routes et <b>test</b> → liste React → formulaire React."]]
  },
  {
    id: 'ch08-02', titre: 'Étape 2 : le contrôleur', court: '2. Contrôleur',
    resume: "Lister, ajouter et supprimer : trois méthodes courtes.",
    motsCles: 'projet postcontroller index store destroy with validate firstorcreate nocontent',
    essentiel: ["<code>index</code> : <code>Post::with('user')-&gt;get()</code>.", "<code>store</code> : valider → trouver l'auteur → créer → 201.", "<code>destroy(Post $post)</code> : supprimer → 204."],
    clair: "Trois gestes d'un bibliothécaire : montrer le catalogue, enregistrer un nouveau livre après l'avoir vérifié, retirer un livre.",
    devine: ["dans <code>store</code>, que fait-on en premier : créer ou valider ?", "<p><strong>Valider.</strong> On n'enregistre jamais une donnée avant de l'avoir vérifiée.</p>"],
    carte: ['controleur', 'modele'],
    definition: H`<p>Le contrôleur réunit ce que tu as appris : validation, modèles, relations et codes HTTP.</p><p>Il n'y a pas encore de connexion d'utilisateurs. On utilise donc un <strong>utilisateur de test</strong>, créé une seule fois avec <code>firstOrCreate</code>.</p>`,
    racine: H`<h4>Pourquoi with('user') ?</h4><p>React affichera le nom de l'auteur. Sans <code>with</code>, il ne serait pas dans le JSON.</p><h4>Pourquoi un utilisateur de test ?</h4><p><code>user_id</code> est obligatoire dans la table. Dans un vrai projet, ce serait l'utilisateur connecté.</p>`,
    schema: PIPE({ titre: 'Ajouter un post, de bout en bout', sous: "Chaque ligne de store() a un rôle.",
      b: [['v', 'Valider', 'required|max:100'], ['u', 'Table users', '', 'data', 0.9], ['p', 'Table posts', 'id · titre · user_id', 'data', 1.5]],
      onglets: [{ t: 'PostController', code: H`
        public function store(Request $request)
        {
            $data = $request->validate(['title' => 'required|max:100']);

            $user = User::firstOrCreate(
                ['email' => 'test@test.com'],
                ['name' => 'Test', 'password' => 'secret123']
            );

            $post = $user->posts()->create($data);

            return response()->json($post->load('user'), 201);
        }` }, HTTP],
      scenarios: [{ nom: 'Premier post', steps: [
        ["React envoie le titre. Les deux tables sont vides.", null, { url: '/ajouter', page: '<em>[ Salut ]</em>', req: 'POST', v: { u: '(vide)', p: '(vide)' }, out: ['> POST /api/posts', '{"title":"Salut"}'] }],
        ["Le titre respecte les règles.", 'nav>v', { hl: [3], st: { v: 'ok' } }],
        ["L'utilisateur de test n'existe pas : il est <b>créé</b>.", 'v>u', { hl: [5, 6, 7], v: { u: '1 · test@test.com' } }],
        ["Le post est créé <b>par la relation</b> : <code>user_id</code> est rempli tout seul.", 'u>p', { hl: [10], v: { p: '1 · Salut · 1' }, st: { p: 'ok' } }],
        ["On ajoute l'auteur à la réponse, avec le code 201.", 'p>nav', { hl: [12], req: '201', page: 'Salut par Test', out: ['< 201 Created', '{"id":1,"title":"Salut","user":{"name":"Test"}}'] }] ] },
      { nom: 'Deuxième post', steps: [
        ["Un autre titre arrive.", null, { url: '/ajouter', page: '<em>[ Cours ]</em>', req: 'POST', v: { u: '1 · test@test.com', p: '1 · Salut · 1' }, out: ['> POST /api/posts', '{"title":"Cours"}'] }],
        ["Il est valide.", 'nav>v', { hl: [3], st: { v: 'ok' } }],
        ["L'utilisateur <b>existe déjà</b> : aucun doublon.", 'v>u', { hl: [5, 6] }],
        ["Le deuxième post a le même auteur.", 'u>p', { hl: [10], v: { p: '1 · Salut · 1<br>2 · Cours · 1' }, st: { p: 'ok' } }],
        ["Réponse 201.", 'p>nav', { hl: [12], req: '201', page: 'Cours par Test', out: '< 201 Created' }] ] }] }),
    code: H`${PHP('app/Http/Controllers/PostController.php')`
        <?php

        namespace App\Http\Controllers;

        use App\Models\Post;
        use App\Models\User;
        use Illuminate\Http\Request;

        class PostController extends Controller
        {
            public function index()
            {
                return Post::with('user')->get();
            }

            public function store(Request $request)
            {
                $data = $request->validate(['title' => 'required|max:100']);

                $user = User::firstOrCreate(
                    ['email' => 'test@test.com'],
                    ['name' => 'Test', 'password' => 'secret123']
                );

                $post = $user->posts()->create($data);

                return response()->json($post->load('user'), 201);
            }

            public function destroy(Post $post)
            {
                $post->delete();

                return response()->noContent();
            }
        }
      `}`,
    ecrire: [{ fichier: 'app/Http/Controllers/TacheController.php', consigne: H`<p><strong>Suite de ton projet.</strong> Écris <code>index</code> (toutes les tâches avec leur utilisateur) et <code>destroy</code> (liaison de modèle, puis réponse sans contenu).</p>`, indices: ["Relis la notion 7.4 pour charger la relation.", "Le paramètre de la route sera <code>{tache}</code>."],
      solution: `
        public function index()
        {
            return Tache::with('user')->get();
        }

        public function destroy(Tache $tache)
        {
            $tache->delete();

            return response()->noContent();
        }`,
      attendus: [["La liste avec l'utilisateur", ["function index() { return Tache::with('user')->get();", "function index() { return Tache::with('user')->latest()->get();"], "Dans <code>index</code> : <code>return Tache::with('user')-&gt;get();</code>"], ["La tâche fournie par Laravel", 'function destroy(Tache $tache)', "Écris <code>destroy(Tache $tache)</code>."], ["La suppression", '$tache->delete();', "Ajoute <code>$tache-&gt;delete();</code>."], ["La réponse vide", ['return response()->noContent();', 'return response()->json(null, 204);'], "Réponds avec <code>response()-&gt;noContent()</code>."]] },
      { fichier: 'app/Http/Controllers/TacheController.php', consigne: H`<p>Écris <code>store</code> : valide <code>nom</code> (obligatoire, 80 au maximum), récupère l'utilisateur <code>User::findOrFail(1)</code>, crée la tâche <strong>par la relation</strong> <code>taches</code>, réponds 201.</p>`, indices: ["Quatre étapes : valider, trouver, créer, répondre.", "Créer par la relation : parenthèses après <code>taches</code>."],
      solution: `
        public function store(Request $request)
        {
            $data = $request->validate(['nom' => 'required|max:80']);

            $user = User::findOrFail(1);
            $tache = $user->taches()->create($data);

            return response()->json($tache, 201);
        }`,
      attendus: [["La méthode <code>store</code>", 'public function store(Request $request) {', "Écris <code>public function store(Request $request)</code>."], ["La validation gardée dans une variable", ["$_d = $request->validate(['nom' => 'required|max:80']", "$_d = $request->validate(['nom' => 'required|string|max:80']"], "Écris <code>$data = $request-&gt;validate(['nom' =&gt; 'required|max:80']);</code>."], ["L'utilisateur", '$_u = User::findOrFail(1);', "Écris <code>$user = User::findOrFail(1);</code>."], ["La création par la relation", ['$_d = $request->validate(…); … $_u->taches()->create($_d)'], "Écris <code>$user-&gt;taches()-&gt;create($data)</code>, avec les données validées."], ["La réponse 201", ['return response()->json(…, 201);'], "Finis par <code>return response()-&gt;json($tache, 201);</code>."]] }],
    erreurs: CALL('warn', 'Oublier les lignes use', H`<p>Il en faut trois ici : <code>Post</code>, <code>User</code> et <code>Request</code>. Sinon PHP répond <code>Class … not found</code>.</p>`) + CALL('warn', 'Créer un utilisateur à chaque post', H`<p>Avec <code>User::create</code>, le deuxième post échoue : l'e-mail est unique. <code>firstOrCreate</code> règle ce problème.</p>`),
    prerequis: '<a href="#ch05-03">5.3</a> <a href="#ch06-04">6.4</a> <a href="#ch08-01">8.1</a>',
    bug: { titre: "Le nom de l'auteur n'arrive jamais dans React, pour la liste. Trouve la ligne.", code: H`
        class ArticleController extends Controller
        {
            public function index()
            {
                return Article::all();
            }

            public function destroy(Article $article)
            {
                $article->delete();
                return response()->noContent();
            }
        }`, lignes: [5], indice: "La relation est-elle chargée ?", expl: "Il faut <code>Article::with('user')-&gt;get()</code>." },
    examen: [["Décrivez les étapes de <code>store</code> dans une API.", "<p>Valider les données, créer la ligne avec les données validées, renvoyer l'objet créé avec le code 201. Si la validation échoue : 422 automatiquement.</p>"], ["Pourquoi utilise-t-on <code>$user-&gt;posts()-&gt;create($data)</code> ?", "<p>La relation remplit <code>user_id</code> automatiquement. On ne peut pas l'oublier, et le client ne peut pas le choisir.</p>"]],
    quiz: [["Quelle est la première instruction de <code>store</code> ?", ["<code>create</code>", "<code>validate</code>", "<code>return</code>"], 1, "On vérifie avant d'enregistrer."], ["Pourquoi <code>firstOrCreate</code> pour l'utilisateur de test ?", ["Pour éviter un doublon", "Pour le supprimer", "Pour aller plus vite"], 0, "Il est créé une seule fois."], ["Quel code renvoie <code>noContent()</code> ?", ["200", "201", "204"], 2, "Réussi, sans contenu."]],
    cartes: [["Les étapes de <code>store</code> ?", "<b>Valider → créer → répondre 201.</b>"]]
  },
  {
    id: 'ch08-03', titre: "Étape 3 : les routes et le test de l'API", court: '3. Routes et test',
    resume: "Ouvrir l'API, puis vérifier chaque action avant d'écrire React.",
    motsCles: 'projet routes api test postman curl route:list accept json codes verification',
    essentiel: ["Une ligne : <code>Route::apiResource('posts', …)-&gt;only([...])</code>.", "Teste <code>GET</code> dans le navigateur, le reste avec un outil comme <strong>Postman</strong>.", "Regarde toujours <strong>deux choses</strong> : le code et le JSON."],
    clair: "Avant d'ouvrir le restaurant, le chef <strong>goûte les plats</strong>. Tester l'API, c'est goûter avant de servir React.",
    devine: ["peut-on tester un <code>DELETE</code> en tapant l'adresse dans le navigateur ?", "<p>Non. La barre d'adresse envoie toujours un <code>GET</code>.</p>"],
    carte: ['route', 'json'],
    definition: H`<p>Un <strong>client HTTP</strong> est un outil qui envoie n'importe quelle requête : Postman, Insomnia, ou une extension de ton éditeur. On choisit la méthode, l'adresse et le corps JSON.</p><div class="table-wrap"><table><tr><th>Test</th><th>Code attendu</th></tr><tr><td><code>GET /api/posts</code></td><td>200 et une liste</td></tr><tr><td><code>POST /api/posts</code> avec un titre</td><td>201 et le post</td></tr><tr><td><code>POST /api/posts</code> sans titre</td><td>422 et l'erreur</td></tr><tr><td><code>DELETE /api/posts/1</code></td><td>204</td></tr><tr><td><code>DELETE /api/posts/99</code></td><td>404</td></tr></table></div>`,
    racine: H`<h4>Pourquoi tester avant React ?</h4><p>Quand une page ne marche pas, il y a deux suspects. Si l'API est déjà testée, il n'en reste qu'un.</p><h4>Pourquoi tester aussi les erreurs ?</h4><p>Une API doit bien répondre quand tout va mal : titre vide, numéro inconnu.</p>`,
    schema: SCENE({ titre: "Quatre tests avant React", sous: "Le code te dit si c'est bon.", h: 370,
      objets: [{ id: 'k', x: 2, y: 26, w: 36, h: 40, t: 'Client HTTP', s: 'Postman' }, { id: 'a', x: 59, y: 5, w: 38, h: 30, t: 'API', s: '/api/posts' }, { id: 'db', type: 'data', x: 59, y: 56, w: 38, h: 34, t: 'Table posts' }, { id: 'req', type: 'tok', at: 'k' }],
      scenarios: [{ nom: 'Les tests', onglets: [{ t: 'routes/api.php', code: "Route::apiResource('posts', PostController::class)\n    ->only(['index', 'store', 'destroy']);" }, HTTP], steps: [
        ["<b>Test 1</b> : lire. La table est vide.", 'k>a', { req: 'GET', v: { db: '(vide)', k: 'GET /api/posts' }, out: ['> GET /api/posts', '< 200 OK', '[]'], hl: [1] }],
        ["<b>Test 2</b> : ajouter. On attend 201.", 'k>a, a>db', { req: '201', v: { k: '{"title":"Salut"}', db: '1 · Salut' }, st: { db: 'ok' }, out: ['> POST /api/posts', '< 201 Created', '{"id":1,"title":"Salut"}'] }],
        ["<b>Test 3</b> : ajouter sans titre. On attend 422, et rien dans la table.", 'k>a', { req: '422', v: { k: '{ }' }, st: { db: '' }, out: ['> POST /api/posts', '! 422', '"The title field is required."'] }],
        ["<b>Test 4</b> : supprimer. On attend 204.", 'k>a, a>db', { req: '204', v: { k: 'DELETE /api/posts/1', db: '(vide)' }, out: ['> DELETE /api/posts/1', '< 204 No Content'] }],
        ["Les quatre codes sont bons : on peut passer à React.", null, { st: { a: 'ok', k: 'ok' } }] ] }] }),
    code: H`${PHP('routes/api.php')`
        use App\Http\Controllers\PostController;
        use Illuminate\Support\Facades\Route;

        Route::apiResource('posts', PostController::class)
            ->only(['index', 'store', 'destroy']);
      `}<p>On vérifie :</p>${O`
        $ php artisan route:list --path=api     # les trois routes existent ?
        $ php artisan serve                     # lancer l'API
      `}<p>Dans l'outil de test, pour un POST :</p><ul><li>méthode <code>POST</code>, adresse <code>http://localhost:8000/api/posts</code> ;</li><li>en-tête <code>Accept: application/json</code> ;</li><li>corps JSON : <code>{ "title": "Salut" }</code>.</li></ul>`,
    ecrire: [{ fichier: 'routes/api.php', consigne: H`<p><strong>Suite de ton projet.</strong> Ouvre l'API des tâches : <code>TacheController</code>, adresse <code>taches</code>, seulement <code>index</code>, <code>store</code> et <code>destroy</code>. Ajoute la ligne <code>use</code> du contrôleur.</p><p><strong>Attention au mot français.</strong> Laravel cherche le singulier avec des règles anglaises : pour lui, <code>taches</code> donne <code>{tach}</code>. Impose le bon nom avec <code>-&gt;parameters(['taches' =&gt; 'tache'])</code>.</p>`, indices: ["<code>apiResource</code>, puis <code>only</code>.", "Le chemin commence par <code>App\\Http\\Controllers\\</code>."],
      solution: `
        use App\\Http\\Controllers\\TacheController;

        Route::apiResource('taches', TacheController::class)
            ->only(['index', 'store', 'destroy'])
            ->parameters(['taches' => 'tache']);`,
      attendus: [["La ligne <code>use</code>", 'use App\\Http\\Controllers\\TacheController;', "Ajoute <code>use App\\Http\\Controllers\\TacheController;</code>."], ["Les routes de <code>taches</code>", "Route::apiResource('taches', TacheController::class", "Écris <code>Route::apiResource('taches', TacheController::class)</code>."], ["Seulement les trois actions", ["->only(['index', 'store', 'destroy'])", "->except(['show', 'update'])", "->except(['update', 'show'])"], "Ajoute <code>-&gt;only(['index', 'store', 'destroy'])</code>."], ["Le nom du paramètre", "->parameters(['taches' => 'tache'])", "Ajoute <code>-&gt;parameters(['taches' =&gt; 'tache'])</code>."]], note: H`<p>Vérifie avec <code>php artisan route:list</code> : tu dois lire <code>api/taches/{tache}</code>, le même nom que <code>Tache $tache</code> dans le contrôleur.</p>` }],
    erreurs: CALL('warn', 'Oublier Accept: application/json dans Postman', H`<p>Une erreur de validation peut alors revenir sous forme de page ou de redirection, au lieu du JSON.</p>`) + CALL('warn', 'Tester seulement quand tout va bien', H`<p>Essaie aussi un titre vide et un numéro inconnu. C'est là que se cachent les erreurs.</p>`),
    prerequis: '<a href="#ch04-03">4.3</a> <a href="#ch08-02">8.2</a>',
    bug: { titre: "DELETE /api/posts/1 répond 405. Trouve la ligne à corriger.", code: H`
        use App\Http\Controllers\PostController;
        use Illuminate\Support\Facades\Route;

        Route::apiResource('posts', PostController::class)
            ->only(['index', 'store', 'show']);`, lignes: [5], indice: "Quelle action correspond à DELETE ?", expl: "<code>destroy</code> manque dans la liste. L'adresse <code>/posts/1</code> existe pour <code>show</code>, mais pas avec DELETE : d'où le 405." },
    examen: [["Quels codes HTTP attend-on pour : une création, une suppression, des données invalides, un numéro inconnu ?", "<p>201, 204, 422 et 404.</p>"], ["Pourquoi tester l'API avant d'écrire React ?", "<p>Pour séparer les problèmes. Si l'API répond bien, une erreur d'affichage vient forcément de React ou de l'appel.</p>"]],
    quiz: [["Que peut-on tester dans la barre d'adresse ?", ["<code>GET</code>", "<code>POST</code>", "<code>DELETE</code>"], 0, "Elle envoie toujours un GET."], ["Un POST sans titre doit répondre…", ["201", "422", "500"], 1, "La validation refuse."], ["Quelle commande montre toutes les routes ?", ["<code>php artisan route:list</code>", "<code>php artisan routes</code>", "<code>npm run routes</code>"], 0, "Très utile en cas de 404 ou de 405."]],
    cartes: [["Codes attendus : créer, supprimer, invalide, introuvable ?", "<b>201, 204, 422, 404</b>"]]
  },
  {
    id: 'ch08-04', titre: 'Étape 4 : la liste et la suppression', court: '4. Liste React',
    resume: "Afficher les posts et en supprimer un sans recharger la page.",
    motsCles: 'projet postlist react liste supprimer filter delete etat useeffect map bouton',
    essentiel: ["Charger dans <code>useEffect</code>, afficher avec <code>map</code>.", "Supprimer : d'abord l'<strong>API</strong>, puis l'<strong>état</strong>.", "<code>posts.filter(p =&gt; p.id !== id)</code> : garder tous les autres."],
    clair: "Tu enlèves un nom d'une liste affichée au mur. D'abord tu préviens le <strong>bureau</strong> (l'API). Quand il confirme, tu effaces le nom <strong>au mur</strong> (l'état).",
    devine: ["on appelle <code>api.delete</code>, mais on oublie <code>setPosts</code>. Que voit l'utilisateur ?", "<p>Le post est <strong>toujours affiché</strong>. Il est supprimé dans la base, mais l'écran n'est pas prévenu.</p>"],
    carte: ['react', 'json'],
    definition: H`<p><code>filter</code> parcourt une liste et garde seulement les éléments qui respectent une condition. Elle renvoie une <strong>nouvelle</strong> liste.</p><p><code>p.id !== id</code> veut dire : « l'identifiant est différent de celui supprimé ».</p>`,
    racine: H`<h4>Pourquoi ne pas recharger toute la liste ?</h4><p>On pourrait refaire un <code>GET</code>. Mais on connaît déjà le résultat : la même liste, sans un élément. <code>filter</code> évite une requête.</p><h4>Pourquoi attendre then ?</h4><p>Si le serveur refuse, le post ne doit pas disparaître de l'écran.</p>`,
    schema: PIPE({ titre: 'Supprimer, puis mettre à jour', sous: "La base et l'écran doivent raconter la même chose.",
      b: [['f', 'supprimer(1)', 'la fonction'], ['a', 'API Laravel', 'destroy'], ['db', 'Table posts', '', 'data', 1.3], ['s', 'État posts', '', 'data', 1.3]],
      onglets: [{ t: 'React', lang: 'js', code: H`
        const supprimer = id => {
          api.delete('/posts/' + id)
            .then(() => {
              setPosts(posts.filter(p => p.id !== id));
            });
        };` }, HTTP],
      scenarios: [{ nom: 'Correct', steps: [
        ["Deux posts : dans la base, dans l'état et à l'écran.", null, { url: '/', page: 'Salut <mark>X</mark><br>Cours <mark>X</mark>', req: 'clic', v: { db: '1 · Salut<br>2 · Cours', s: '1 · Salut<br>2 · Cours' } }],
        ["On clique sur X à côté de Salut.", 'nav>f', { hl: [1] }],
        ["La demande part vers l'API.", 'f>a', { req: 'DELETE', hl: [2], out: '> DELETE /api/posts/1' }],
        ["Laravel supprime la ligne et répond 204.", 'a>db', { req: '204', v: { db: '2 · Cours' }, out: '< 204 No Content' }],
        ["<b>Alors seulement</b>, on enlève le post de l'état avec <code>filter</code>.", 'a>s', { hl: [4], v: { s: '2 · Cours' }, show: { req: false } }],
        ["React ré-affiche.", 's>nav', { page: 'Cours <mark>X</mark>', st: { nav: 'ok' } }] ] },
      { nom: 'Sans setPosts', onglets: [{ t: 'React', lang: 'js', code: "const supprimer = id => {\n  api.delete('/posts/' + id);\n};" }, HTTP], steps: [
        ["Ici, on a oublié de changer l'état.", null, { url: '/', page: 'Salut <mark>X</mark><br>Cours <mark>X</mark>', req: 'clic', v: { db: '1 · Salut<br>2 · Cours', s: '1 · Salut<br>2 · Cours' }, hl: [2] }],
        ["La demande part.", 'nav>f, f>a', { req: 'DELETE', out: '> DELETE /api/posts/1' }],
        ["La ligne est supprimée dans la base.", 'a>db', { req: '204', v: { db: '2 · Cours' }, out: '< 204 No Content' }],
        ["Mais l'écran montre encore « Salut ». Un nouveau clic donnerait <b>404</b>.", null, { st: { nav: 'bad', s: 'bad' }, show: { req: false } }] ] }] }),
    code: H`${JS('src/components/PostList.js')`
        import { useEffect, useState } from 'react';
        import api from '../api';

        function PostList() {
          const [posts, setPosts] = useState([]);

          useEffect(() => {
            api.get('/posts').then(res => setPosts(res.data));
          }, []);

          const supprimer = id => {
            api.delete('/posts/' + id).then(() => {
              setPosts(posts.filter(p => p.id !== id));
            });
          };

          return (
            <ul>
              {posts.map(post => (
                <li key={post.id}>
                  {post.title} par {post.user.name}
                  <button onClick={() => supprimer(post.id)}>Supprimer</button>
                </li>
              ))}
            </ul>
          );
        }

        export default PostList;
      `}<p>Les pages sont déclarées avec <strong>React Router</strong> :</p>${JS('src/App.js')`
        import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
        import PostList from './components/PostList';
        import PostForm from './components/PostForm';

        function App() {
          return (
            <BrowserRouter>
              <Link to="/">Liste</Link> <Link to="/ajouter">Ajouter</Link>
              <Routes>
                <Route path="/" element={<PostList />} />
                <Route path="/ajouter" element={<PostForm />} />
              </Routes>
            </BrowserRouter>
          );
        }

        export default App;
      `}`,
    ecrire: [{ lang: 'js', fichier: 'src/components/TacheList.js', consigne: H`<p><strong>Suite de ton projet.</strong> L'état <code>taches</code> est déjà chargé. Écris la fonction <code>supprimer</code> : elle appelle l'API pour <code>/taches/</code> suivi de <code>id</code>, puis enlève la tâche de l'état. Écris ensuite le bouton qui l'appelle pour <code>tache.id</code>.</p>`, depart: `
        const supprimer = id => {

        };

        <button>Supprimer</button>`, indices: ["L'adresse : <code>'/taches/' + id</code>.", "Dans <code>then</code> : <code>setTaches( … filter … )</code>.", "Le bouton a besoin d'une fonction fléchée, pour ne pas supprimer pendant l'affichage."],
      solution: `
        const supprimer = id => {
          api.delete('/taches/' + id).then(() => {
            setTaches(taches.filter(t => t.id !== id));
          });
        };

        <button onClick={() => supprimer(tache.id)}>Supprimer</button>`,
      attendus: [["L'appel DELETE", ["api.delete('/taches/' + id)", "api.delete(`/taches/${id}`)"], "Écris <code>api.delete('/taches/' + id)</code>."], ["Attendre la réponse", [').then(', 'await api.delete('], "Mets la suite dans <code>.then(() =&gt; { … })</code>."], ["Garder les autres tâches", ['setTaches(taches.filter(_t => _t.id !== id))', 'setTaches(taches.filter((_t) => _t.id !== id))'], "Écris <code>setTaches(taches.filter(t =&gt; t.id !== id))</code>."], ["Le bouton", '<button … onClick={() => supprimer(tache.id)}', "Écris <code>onClick={() =&gt; supprimer(tache.id)}</code>."]] }],
    erreurs: CALL('warn', 'Écrire onClick={supprimer(post.id)}', H`<p>La suppression part <strong>pendant l'affichage</strong>, pour tous les posts ! Il faut <code>onClick={() =&gt; supprimer(post.id)}</code>.</p>`) + CALL('warn', 'Se tromper de signe dans filter', H`<p><code>p.id === id</code> garde seulement le post supprimé. On veut les autres : <code>!==</code>.</p>`),
    prerequis: '<a href="#ch03-05">3.5</a> <a href="#ch08-03">8.3</a>',
    bug: { titre: "Après une suppression, il ne reste à l'écran que l'élément supprimé. Trouve la ligne.", lang: 'js', code: H`
        const supprimer = id => {
          api.delete('/films/' + id).then(() => {
            setFilms(films.filter(f => f.id === id));
          });
        };`, lignes: [3], indice: "Quels films faut-il garder ?", expl: "Il faut garder les films <strong>différents</strong> : <code>f.id !== id</code>." },
    examen: [["Que fait <code>posts.filter(p =&gt; p.id !== id)</code> ?", "<p>Elle renvoie une nouvelle liste avec tous les posts, sauf celui dont l'identifiant est <code>id</code>.</p>"], ["Pourquoi met-on l'état à jour dans <code>then</code> ?", "<p>Pour être sûr que le serveur a bien supprimé la ligne avant de la retirer de l'écran.</p>"]],
    quiz: [["<code>[1, 2, 3].filter(x =&gt; x !== 2)</code> donne…", ["<code>[2]</code>", "<code>[1, 3]</code>", "<code>[1, 2, 3]</code>"], 1, "Tout sauf 2."], ["À quoi sert <code>&lt;Link to=\"/ajouter\"&gt;</code> ?", ["Changer de page sans recharger", "Envoyer un POST", "Importer un fichier"], 0, "C'est le lien de React Router."], ["Le post disparaît de la base mais reste à l'écran. Pourquoi ?", ["Laravel est arrêté", "L'état n'a pas été mis à jour", "La migration manque"], 1, "Il manque <code>setPosts</code>."]],
    cartes: [["Retirer un élément de l'état ?", "<code>setPosts(posts.filter(p =&gt; p.id !== id))</code>"]]
  },
  {
    id: 'ch08-05', titre: "Étape 5 : le formulaire React", court: '5. Formulaire React',
    resume: "Garder la saisie dans l'état, puis l'envoyer en POST.",
    motsCles: 'formulaire form input onchange onsubmit preventdefault controle target value name post navigate',
    essentiel: ["Champ <strong>contrôlé</strong> : sa valeur vient de l'état, <code>value={title}</code>.", "<code>onChange</code> met l'état à jour à chaque touche.", "<code>e.preventDefault()</code> empêche le navigateur de recharger la page."],
    clair: "Une secrétaire qui <strong>note tout ce que tu dis</strong>, mot après mot. Quand tu dis « envoyez », elle n'a pas besoin de te redemander : tout est déjà sur son carnet. Le carnet, c'est l'état.",
    devine: ["on oublie <code>e.preventDefault()</code>. Que fait le navigateur à l'envoi ?", "<p>Il <strong>recharge la page</strong>, comme un formulaire classique. L'état est perdu, et la requête peut être coupée.</p>"],
    carte: ['react'],
    definition: H`<ul><li><strong>Champ contrôlé</strong> : React décide de ce qu'il affiche. La saisie vit dans l'état.</li><li><strong>Événement</strong> : quelque chose qui arrive, comme un clic ou une touche. Il est donné à ta fonction sous le nom <code>e</code>.</li><li><code>e.target</code> : l'élément concerné, ici le champ. <code>e.target.value</code> : son texte.</li></ul>`,
    racine: H`<h4>Pourquoi garder la saisie dans l'état ?</h4><p>Pour l'envoyer facilement, vider le champ après l'envoi, ou afficher une erreur sans rien perdre.</p><h4>Pourquoi preventDefault ?</h4><p>Un formulaire HTML envoie et recharge la page depuis toujours. Dans une SPA, on veut rester sur place : on annule ce comportement.</p>`,
    schema: PIPE({ titre: 'De la touche au POST', sous: "La saisie passe par l'état avant de partir.",
      b: [['s', 'État title', '', 'data', 0.9], ['h', 'handleSubmit', 'la fonction'], ['a', 'API Laravel', 'POST /api/posts']],
      onglets: [{ t: 'React', lang: 'js', code: H`
        const [title, setTitle] = useState('');

        const handleSubmit = e => {
          e.preventDefault();
          api.post('/posts', { title: title })
            .then(() => setTitle(''));
        };

        return (
          <form onSubmit={handleSubmit}>
            <input value={title}
                   onChange={e => setTitle(e.target.value)} />
            <button>Ajouter</button>
          </form>
        );` }, HTTP],
      scenarios: [{ nom: 'Envoi réussi', steps: [
        ["Le champ est vide, l'état aussi.", null, { url: '/ajouter', page: '<em>[ &nbsp; ]</em><mark>Ajouter</mark>', req: '…', v: { s: "''" }, hl: [1, 11] }],
        ["L'utilisateur tape. À chaque touche, <code>onChange</code> met l'état à jour.", 'nav>s', { req: 'S a l…', page: '<em>[ Salut ]</em><mark>Ajouter</mark>', v: { s: "'Salut'" }, hl: [12] }],
        ["Il clique. <code>handleSubmit</code> s'exécute et <b>annule le rechargement</b>.", 'nav>h', { req: 'clic', hl: [3, 4] }],
        ["La valeur de l'état part vers Laravel.", 'h>a', { req: 'POST', hl: [5], out: ['> POST /api/posts', '{"title":"Salut"}'] }],
        ["Laravel a créé le post. React <b>vide</b> l'état, donc le champ.", 'a>nav', { req: '201', page: '<em>[ &nbsp; ]</em><mark>Ajouter</mark>', v: { s: "''" }, hl: [6], out: '< 201 Created' }] ] },
      { nom: 'Sans preventDefault', steps: [
        ["Imagine que la ligne 4 manque.", null, { url: '/ajouter', page: '<em>[ Salut ]</em><mark>Ajouter</mark>', req: 'clic', v: { s: "'Salut'" }, hl: [4] }],
        ["Au clic, ta fonction s'exécute…", 'nav>h'],
        ["… mais le navigateur <b>recharge aussi la page</b>. L'état est effacé.", 'h>nav', { url: '/ajouter?', page: '<em>page rechargée</em>', v: { s: "''" }, st: { nav: 'bad', s: 'bad', req: 'bad' } }] ] }] }),
    code: H`${JS('src/components/PostForm.js')`
        import { useState } from 'react';
        import { useNavigate } from 'react-router-dom';
        import api from '../api';

        function PostForm() {
          const [title, setTitle] = useState('');
          const navigate = useNavigate();

          const handleSubmit = e => {
            e.preventDefault();                    // ne pas recharger la page
            api.post('/posts', { title: title })
              .then(() => navigate('/'));          // puis aller à la liste
          };

          return (
            <form onSubmit={handleSubmit}>
              <input
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
              <button type="submit">Ajouter</button>
            </form>
          );
        }

        export default PostForm;
      `}${CALL('ok', 'Plusieurs champs ? Un seul état', H`<p>On garde un objet, et chaque champ a un <code>name</code> :</p><p><code>const [form, setForm] = useState({ title: '', body: '' });</code></p><p><code>const handleChange = e =&gt; setForm({ ...form, [e.target.name]: e.target.value });</code></p><p><code>...form</code> recopie les anciennes valeurs. <code>[e.target.name]</code> change seulement le champ concerné.</p>`)}`,
    ecrire: [{ lang: 'js', fichier: 'src/components/AvisForm.js', consigne: H`<p>Complète <code>AvisForm</code> : le champ est contrôlé par l'état <code>texte</code>. À l'envoi, on empêche le rechargement et on envoie <code>texte</code> en POST vers <code>/avis</code>.</p>`, depart: `
        function AvisForm() {
          const [texte, setTexte] = useState('');

          const handleSubmit = e => {

          };

          return (
            <form>
              <input />
              <button>Envoyer</button>
            </form>
          );
        }`, indices: ["Trois endroits à compléter : la fonction, le <code>&lt;form&gt;</code> et l'<code>&lt;input&gt;</code>.", "Le champ a besoin de <code>value</code> <b>et</b> de <code>onChange</code>.", "Dans la fonction : <code>e.preventDefault()</code>, puis <code>api.post(adresse, { … })</code>."],
      solution: `
        function AvisForm() {
          const [texte, setTexte] = useState('');

          const handleSubmit = e => {
            e.preventDefault();
            api.post('/avis', { texte: texte });
          };

          return (
            <form onSubmit={handleSubmit}>
              <input value={texte} onChange={e => setTexte(e.target.value)} />
              <button>Envoyer</button>
            </form>
          );
        }`,
      attendus: [["Pas de rechargement", '_e.preventDefault()', "Ajoute <code>e.preventDefault();</code> au début de la fonction."], ["L'envoi de <code>texte</code>", ["api.post('/avis', { texte: texte })", "api.post('/avis', { texte })"], "Envoie <code>{ texte: texte }</code> vers <code>/avis</code> avec <code>api.post</code>."], ["Le formulaire relié à la fonction", ['<form … onSubmit={handleSubmit}'], "Ajoute <code>onSubmit={handleSubmit}</code> à la balise <code>form</code>."], ["La valeur du champ", '<input … value={texte}', "Ajoute <code>value={texte}</code> au champ."], ["La mise à jour à chaque touche", ['onChange={_e => setTexte(_e.target.value)}', 'onChange={(_e) => setTexte(_e.target.value)}'], "Ajoute <code>onChange={e =&gt; setTexte(e.target.value)}</code>."]] }],
    erreurs: CALL('warn', 'Le champ refuse d\'écrire', H`<p><code>value={title}</code> sans <code>onChange</code> : la valeur reste toujours celle de l'état. Ajoute les deux.</p>`) + CALL('warn', 'Oublier name avec plusieurs champs', H`<p>Avec <code>[e.target.name]</code>, un champ sans <code>name</code> n'est pas enregistré sous le bon nom.</p>`),
    prerequis: '<a href="#ch03-03">3.3</a> <a href="#ch03-04">3.4</a> <a href="#ch05-01">5.1</a>',
    bug: { titre: "On tape dans le champ, mais rien ne s'écrit. Trouve la ligne à corriger.", lang: 'js', code: H`
        const [nom, setNom] = useState('');

        return (
          <form onSubmit={handleSubmit}>
            <input value={nom} />
            <button>OK</button>
          </form>
        );`, lignes: [5], indice: "Qui met l'état à jour ?", expl: "Il manque <code>onChange={e =&gt; setNom(e.target.value)}</code>. Sans lui, l'état reste vide." },
    examen: [["Qu'est-ce qu'un champ contrôlé dans React ?", "<p>Un champ dont la valeur vient de l'état (<code>value</code>) et qui met cet état à jour à chaque saisie (<code>onChange</code>).</p>"], ["Pourquoi appelle-t-on <code>e.preventDefault()</code> ?", "<p>Pour empêcher le navigateur d'envoyer le formulaire lui-même et de recharger la page.</p>"]],
    quiz: [["Où lit-on le texte tapé ?", ["<code>e.value</code>", "<code>e.target.value</code>", "<code>input.text</code>"], 1, "<code>target</code> est le champ, <code>value</code> son texte."], ["Quel événement se produit à l'envoi du formulaire ?", ["<code>onChange</code>", "<code>onSubmit</code>", "<code>onLoad</code>"], 1, "On le met sur <code>&lt;form&gt;</code>."], ["Que fait <code>navigate('/')</code> ?", ["Il recharge le serveur", "Il change de page dans React", "Il vide la base"], 1, "Sans demander de nouvelle page à Laravel."]],
    cartes: [["Les deux attributs d'un champ contrôlé ?", "<code>value</code> et <code>onChange</code>"], ["À quoi sert <code>e.preventDefault()</code> ?", "À <b>ne pas recharger</b> la page à l'envoi."]]
  },
  {
    id: 'ch08-06', titre: 'Étape 6 : afficher les erreurs de validation', court: '6. Erreurs dans React',
    resume: "Lire la réponse 422 et montrer le message sous le bon champ.",
    motsCles: 'erreurs errors catch err.response status 422 message champ affichage conditionnel',
    essentiel: ["L'erreur arrive dans <code>catch</code> : <code>err.response.data.errors</code>.", "Chaque champ a une <strong>liste</strong> de messages : <code>errors.title[0]</code>.", "On affiche avec <code>{errors.title &amp;&amp; &lt;p&gt;…&lt;/p&gt;}</code>."],
    clair: "Le professeur rend ta copie avec des remarques <strong>à côté de chaque question</strong>. Il n'écrit pas seulement « faux » en haut. L'utilisateur doit savoir quoi corriger, et où.",
    devine: ["après une erreur, le champ est-il vidé ?", "<p>Non. La saisie est dans l'état, et la page n'est pas rechargée. L'utilisateur corrige sans tout retaper.</p>"],
    carte: ['json', 'react'],
    definition: H`<p>Quand Laravel répond 4xx ou 5xx, axios exécute <code>catch</code>. L'objet <code>err</code> contient :</p><ul><li><code>err.response.status</code> : le code, par exemple 422 ;</li><li><code>err.response.data</code> : le JSON envoyé par Laravel ;</li><li>si le serveur ne répond pas du tout, <code>err.response</code> n'existe pas.</li></ul>
      <p><code>condition &amp;&amp; &lt;p&gt;…&lt;/p&gt;</code> veut dire : « affiche le paragraphe seulement si la condition est vraie ».</p>`,
    racine: H`<h4>Pourquoi utiliser les messages de Laravel ?</h4><p>Les règles sont à un seul endroit. Si tu changes <code>max:100</code> en <code>max:50</code>, le message change tout seul dans React.</p><h4>Pourquoi vider les erreurs avant l'envoi ?</h4><p>Sinon l'ancien message reste affiché, même quand la nouvelle saisie est bonne.</p>`,
    schema: PIPE({ titre: "Le voyage du message d'erreur", sous: "Du serveur jusque sous le champ.",
      b: [['a', 'API Laravel', 'validate'], ['c', 'catch(err)', 'dans React'], ['s', 'État errors', '', 'data', 1.1]],
      onglets: [{ t: 'React', lang: 'js', code: H`
        const [errors, setErrors] = useState({});

        const handleSubmit = e => {
          e.preventDefault();
          setErrors({});
          api.post('/posts', { title })
            .then(() => navigate('/'))
            .catch(err => setErrors(err.response.data.errors));
        };

        // sous le champ :
        {errors.title && <p>{errors.title[0]}</p>}` }, HTTP],
      scenarios: [{ nom: 'Erreur puis correction', steps: [
        ["L'utilisateur envoie un titre vide.", 'nav>a', { url: '/ajouter', page: '<em>[ &nbsp; ]</em><mark>Ajouter</mark>', req: 'POST', v: { s: '{ }' }, hl: [6], out: ['> POST /api/posts', '{"title":""}'] }],
        ["Laravel refuse : 422. axios saute <code>then</code> et va dans <code>catch</code>.", 'a>c', { req: '422', hl: [8], st: { a: 'bad' }, out: ['! 422', '{"errors":{"title":["Le titre est obligatoire."]}}'] }],
        ["On range les erreurs dans l'état.", 'c>s', { v: { s: 'title : obligatoire' }, hl: [8], st: { a: '' } }],
        ["React ré-affiche : le message apparaît <b>sous le champ</b>.", 's>nav', { page: '<em>[ &nbsp; ]</em><u>Le titre est obligatoire.</u>', hl: [12] }],
        ["L'utilisateur corrige et renvoie. <code>setErrors({})</code> efface l'ancien message.", 'nav>a', { req: 'POST', page: '<em>[ Salut ]</em><mark>Ajouter</mark>', v: { s: '{ }' }, hl: [5, 6], out: ['> POST /api/posts', '{"title":"Salut"}'] }],
        ["Cette fois, <code>then</code> s'exécute.", 'a>nav', { req: '201', url: '/', page: 'Salut', hl: [7], out: '< 201 Created' }] ] }] }),
    code: H`${JS('src/components/PostForm.js')`
        const [title, setTitle] = useState('');
        const [errors, setErrors] = useState({});     // aucune erreur au départ

        const handleSubmit = e => {
          e.preventDefault();
          setErrors({});                               // effacer les anciennes

          api.post('/posts', { title: title })
            .then(() => navigate('/'))
            .catch(err => {
              if (err.response && err.response.status === 422) {
                setErrors(err.response.data.errors);   // erreurs de validation
              } else {
                alert('Le serveur ne répond pas correctement.');
              }
            });
        };
      `}${JS('Dans le formulaire')`
        <input value={title} onChange={e => setTitle(e.target.value)} />
        {errors.title && <p className="erreur">{errors.title[0]}</p>}
      `}<ul><li><code>errors.title</code> existe seulement si ce champ a une erreur.</li><li><code>[0]</code> : le premier message de la liste.</li></ul>`,
    ecrire: [{ lang: 'js', fichier: 'src/components/ProduitForm.js', consigne: H`<p>L'état <code>errors</code> existe déjà. Complète :</p><ol><li>dans <code>catch</code>, range les erreurs de Laravel dans l'état ;</li><li>sous le champ, affiche le premier message de <code>nom</code>, seulement s'il existe.</li></ol>`, depart: `
        api.post('/produits', { nom: nom })
          .then(() => navigate('/'))
          .catch(err => {

          });

        return (
          <form onSubmit={handleSubmit}>
            <input value={nom} onChange={e => setNom(e.target.value)} />

          </form>
        );`, indices: ["Le JSON de Laravel est dans <code>err.response.data</code>.", "Il contient une clé <code>errors</code>.", "Affichage : <code>{condition &amp;&amp; &lt;p&gt;{message}&lt;/p&gt;}</code>"],
      solution: `
        api.post('/produits', { nom: nom })
          .then(() => navigate('/'))
          .catch(err => {
            setErrors(err.response.data.errors);
          });

        return (
          <form onSubmit={handleSubmit}>
            <input value={nom} onChange={e => setNom(e.target.value)} />
            {errors.nom && <p>{errors.nom[0]}</p>}
          </form>
        );`,
      attendus: [["Les erreurs rangées dans l'état", ['setErrors(_e.response.data.errors)', 'setErrors(_e.response?.data?.errors'], "Dans <code>catch</code> : <code>setErrors(err.response.data.errors)</code>."], ["L'affichage seulement si l'erreur existe", ['{errors.nom && <', '{errors.nom && (<', '{errors.nom ? <', '{errors.nom ? (<'], "Commence par <code>{errors.nom &amp;&amp; …}</code>."], ["Le premier message", ['{errors.nom[0]}'], "Affiche <code>{errors.nom[0]}</code> : le premier de la liste."]] }],
    erreurs: CALL('warn', 'Lire err.data', H`<p>Il faut passer par <code>response</code> : <code>err.response.data</code>.</p>`) + CALL('warn', '« Cannot read properties of undefined »', H`<p>Le serveur n'a pas répondu, donc <code>err.response</code> n'existe pas. Teste-le avant de l'utiliser.</p>`),
    prerequis: '<a href="#ch08-05">8.5</a> <a href="#ch05-03">5.3</a>',
    bug: { titre: "L'ancien message reste affiché après une bonne saisie. Après quelle ligne faut-il vider les erreurs ?", aide: "Clique sur la ligne qui précède l'instruction oubliée.", lang: 'js', code: H`
        const handleSubmit = e => {
          e.preventDefault();
          api.post('/avis', { texte })
            .then(() => setTexte(''))
            .catch(err => setErrors(err.response.data.errors));
        };`, lignes: [2], indice: "Il faut effacer avant d'envoyer.", expl: "Juste après <code>e.preventDefault();</code>, ajoute <code>setErrors({});</code>." },
    examen: [["Où trouve-t-on les erreurs de validation dans React avec axios ?", "<p>Dans <code>catch</code> : <code>err.response.data.errors</code>. C'est un objet avec une liste de messages par champ.</p>"], ["Que veut dire <code>{errors.title &amp;&amp; &lt;p&gt;…&lt;/p&gt;}</code> ?", "<p>Le paragraphe est affiché seulement si <code>errors.title</code> existe.</p>"]],
    quiz: [["Quelle partie s'exécute avec une réponse 422 ?", ["<code>then</code>", "<code>catch</code>", "Aucune"], 1, "axios traite les 4xx comme des erreurs."], ["Que contient <code>errors.title</code> ?", ["Un texte", "Une liste de messages", "Un nombre"], 1, "D'où le <code>[0]</code>."], ["Le serveur est arrêté. Que vaut <code>err.response</code> ?", ["<code>undefined</code>", "422", "Une page HTML"], 0, "Aucune réponse n'est arrivée."]],
    cartes: [["Où sont les erreurs de validation dans axios ?", "<code>err.response.data.errors</code>"]]
  },
  {
    id: 'ch08-07', titre: "Étape 7 : l'application complète", court: '7. Application complète',
    resume: "Ajouter un post, afficher les erreurs, et relire tout le trajet.",
    motsCles: 'projet postform formulaire erreurs navigate trajet complet bilan application',
    essentiel: ["Envoyer → réussite : retour à la liste. Échec 422 : message sous le champ.", "La liste se recharge toute seule quand on y revient.", "Tu sais maintenant suivre une donnée de l'écran à la base, <strong>dans les deux sens</strong>."],
    clair: "Le dernier maillon de la chaîne. Le formulaire est l'<strong>entrée</strong>, la liste est la <strong>sortie</strong>. Entre les deux, chaque étape a un seul travail.",
    devine: ["pourquoi la liste montre-t-elle le nouveau post après <code>navigate('/')</code> ?", "<p><code>PostList</code> est affiché de nouveau : son <code>useEffect</code> recharge les posts.</p>"],
    carte: ['react', 'route', 'controleur', 'modele', 'base', 'json'],
    definition: H`<p>Le formulaire réunit quatre idées : champ contrôlé, envoi avec axios, erreurs de validation et changement de page.</p><p><strong>React Router</strong> donne <code>useNavigate</code> : une fonction pour changer de page depuis le code.</p>`,
    racine: H`<h4>Pourquoi l'erreur vient-elle du serveur ?</h4><p>La règle <code>max:100</code> est écrite une fois, dans Laravel. React affiche seulement le message.</p><h4>Et ensuite ?</h4><p>Pour aller plus loin : modifier un post (<code>update</code>), connecter les utilisateurs (Sanctum), découper la liste en pages (<code>paginate</code>).</p>`,
    schema: PIPE({ titre: 'Le trajet complet', sous: "Toute l'application en une image.",
      b: [['r', 'Route', 'POST /posts'], ['c', 'PostController', 'store'], ['db', 'Table posts', '', 'data', 1.1]],
      onglets: [{ t: 'PostForm.js', lang: 'js', code: H`
        const handleSubmit = e => {
          e.preventDefault();
          setErrors({});
          api.post('/posts', { title })
            .then(() => navigate('/'))
            .catch(err => setErrors(err.response.data.errors));
        };` }, { t: 'PostList.js', lang: 'js', code: "useEffect(() => {\n  api.get('/posts').then(res => setPosts(res.data));\n}, []);" }, HTTP],
      scenarios: [{ nom: 'Ajout réussi', steps: [
        ["L'utilisateur tape « Examen » et clique.", null, { url: '/ajouter', page: '<em>[ Examen ]</em><mark>Ajouter</mark>', req: 'POST', v: { db: '1 · Salut' }, hl: [1, 4], out: ['> POST /api/posts', '{"title":"Examen"}'] }],
        ["La route choisit <code>store</code>.", 'nav>r, r>c'],
        ["Le contrôleur valide, puis crée le post.", 'c>db', { v: { db: '1 · Salut<br>2 · Examen' }, st: { db: 'ok' } }],
        ["Réponse 201 : <code>then</code> s'exécute.", 'c>nav', { req: '201', hl: [5], out: '< 201 Created' }],
        ["<code>navigate('/')</code> affiche la liste. Son <code>useEffect</code> demande les posts.", 'nav>r', { url: '/', page: '<em>chargement…</em>', req: 'GET', hl: { 0: [5], 1: [1, 2] }, v: { 'r.s': 'GET /posts', 'c.s': 'index' }, st: { db: '' }, out: '> GET /api/posts' }],
        ["<code>index</code> lit la table.", 'r>c, c>db'],
        ["Le nouveau post est là, <b>sans avoir rechargé la page</b>.", 'c>nav', { req: '200', page: 'Salut<br><mark>Examen</mark>', st: { nav: 'ok' }, out: '< 200 OK' }] ] },
      { nom: 'Titre vide', steps: [
        ["L'utilisateur clique sans rien écrire.", null, { url: '/ajouter', page: '<em>[ &nbsp; ]</em><mark>Ajouter</mark>', req: 'POST', v: { db: '1 · Salut' }, hl: [4], out: ['> POST /api/posts', '{"title":""}'] }],
        ["La route choisit <code>store</code>.", 'nav>r, r>c'],
        ["<code>validate</code> refuse. La table n'est pas touchée.", null, { st: { c: 'bad', db: 'off' } }],
        ["422 : <code>catch</code> range l'erreur dans l'état, et le message s'affiche. L'utilisateur reste sur la page.", 'c>nav', { req: '422', page: '<em>[ &nbsp; ]</em><u>Titre obligatoire</u>', hl: [6], st: { c: '' }, out: ['! 422', '{"errors":{"title":["…"]}}'] }] ] }] }),
    code: H`${JS('src/components/PostForm.js')`
        import { useState } from 'react';
        import { useNavigate } from 'react-router-dom';
        import api from '../api';

        function PostForm() {
          const [title, setTitle] = useState('');
          const [errors, setErrors] = useState({});
          const navigate = useNavigate();

          const handleSubmit = e => {
            e.preventDefault();
            setErrors({});
            api.post('/posts', { title: title })
              .then(() => navigate('/'))
              .catch(err => {
                if (err.response && err.response.status === 422) {
                  setErrors(err.response.data.errors);
                }
              });
          };

          return (
            <form onSubmit={handleSubmit}>
              <input value={title} onChange={e => setTitle(e.target.value)} />
              {errors.title && <p>{errors.title[0]}</p>}
              <button type="submit">Ajouter</button>
            </form>
          );
        }

        export default PostForm;
      `}<h4>Vérifie ton application</h4><ul><li>La liste s'affiche avec le nom de l'auteur.</li><li>Un titre vide montre un message.</li><li>Un bon titre ramène à la liste, avec le nouveau post.</li><li>Supprimer enlève le post, et il ne revient pas après <kbd>F5</kbd>.</li></ul>`,
    ecrire: [{ lang: 'js', fichier: 'src/components/TacheForm.js', consigne: H`<p><strong>Fin de ton projet.</strong> Écris <code>handleSubmit</code> : pas de rechargement, anciennes erreurs vidées, envoi de <code>nom</code> vers <code>/taches</code>, retour à <code>/</code> si c'est réussi, sinon erreurs de Laravel dans l'état.</p>`, depart: `
        const handleSubmit = e => {

        };`, indices: ["Cinq actions, dans l'ordre de la consigne.", "Réussite : <code>.then(() =&gt; navigate('/'))</code>.", "Échec : <code>err.response.data.errors</code>."],
      solution: `
        const handleSubmit = e => {
          e.preventDefault();
          setErrors({});
          api.post('/taches', { nom: nom })
            .then(() => navigate('/'))
            .catch(err => setErrors(err.response.data.errors));
        };`,
      attendus: [["Pas de rechargement", '_e.preventDefault()', "Ajoute <code>e.preventDefault();</code>."], ["Les anciennes erreurs vidées", 'setErrors({})', "Ajoute <code>setErrors({});</code> avant l'envoi."], ["L'envoi du nom", ["api.post('/taches', { nom: nom })", "api.post('/taches', { nom })"], "Écris <code>api.post('/taches', { nom: nom })</code>."], ["Le retour à la liste", ["=> navigate('/')", "=> { navigate('/')"], "Ajoute <code>.then(() =&gt; navigate('/'))</code>."], ["Les erreurs de Laravel", ['setErrors(_e.response.data.errors)'], "Dans <code>catch</code> : <code>setErrors(err.response.data.errors)</code>."]] }],
    erreurs: CALL('warn', 'Aller à la liste sans attendre', H`<p>Si <code>navigate('/')</code> est écrit après l'appel et non dans <code>then</code>, on quitte la page avant la réponse. Les erreurs ne s'affichent jamais.</p>`) + CALL('warn', 'useNavigate en dehors du routeur', H`<p><code>PostForm</code> doit être affiché à l'intérieur de <code>&lt;BrowserRouter&gt;</code>. Sinon React affiche une erreur.</p>`),
    prerequis: '<a href="#ch08-04">8.4</a> <a href="#ch08-06">8.6</a>',
    bug: { titre: "On revient à la liste même quand le titre est refusé. Trouve la ligne mal placée.", lang: 'js', code: H`
        const handleSubmit = e => {
          e.preventDefault();
          api.post('/films', { titre })
            .catch(err => setErrors(err.response.data.errors));
          navigate('/');
        };`, lignes: [5], indice: "Quand cette ligne s'exécute-t-elle ?", expl: "Elle s'exécute <strong>tout de suite</strong>, sans attendre. Il faut <code>.then(() =&gt; navigate('/'))</code>." },
    examen: [["Décrivez le trajet complet de l'ajout d'un post, du clic à l'affichage.", "<p>1. React envoie <code>POST /api/posts</code>. 2. La route choisit <code>store</code>. 3. Laravel valide. 4. Le modèle crée la ligne. 5. Réponse 201 en JSON. 6. React revient à la liste. 7. <code>useEffect</code> recharge les posts et React les affiche.</p>"], ["Que se passe-t-il si le titre est vide ?", "<p><code>validate</code> arrête <code>store</code> et répond 422. axios exécute <code>catch</code>, l'erreur va dans l'état et s'affiche sous le champ.</p>"]],
    quiz: [["Où doit être <code>navigate('/')</code> ?", ["Avant l'envoi", "Dans <code>then</code>", "Dans <code>catch</code>"], 1, "Seulement en cas de réussite."], ["Pourquoi la liste est-elle à jour après l'ajout ?", ["<code>useEffect</code> recharge les posts", "Laravel appelle React", "La page est rechargée par F5"], 0, "Le composant est affiché de nouveau."], ["Dans quel ordre passe la requête ?", ["Route → contrôleur → modèle", "Modèle → route → contrôleur", "Contrôleur → route → modèle"], 0, "Puis la réponse revient en JSON."]],
    cartes: [["Le trajet complet d'un ajout ?", "React → route → contrôleur → <b>validation</b> → modèle → base → JSON 201 → React."]]
  }
  ]
});
})();
