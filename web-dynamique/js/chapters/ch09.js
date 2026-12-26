/* Chapitre 09 — Entraînement : écrire de mémoire, comprendre une panne, examens blancs */
(function () {
var HTTP = JR.HTTP;
JR.registerChapter({
  id: 'ch09',
  workflow: [
    { t: 'Réciter en écrivant', d: "Refaire une API complète, sans regarder.", n: ['ch09-01'] },
    { t: 'Diagnostiquer', d: "Partir du code HTTP pour trouver la panne.", n: ['ch09-02'] },
    { t: "Se mettre en situation", d: "Deux examens blancs, avec un corrigé.", n: ['ch09-03', 'ch09-04'] }
  ],
  intro: H`<p>Ici, rien de nouveau. On <strong>pratique</strong>. Essaie toujours <strong>avant</strong> d'ouvrir un indice ou la correction : c'est l'effort qui fait retenir.</p>`,
  notions: [
  {
    id: 'ch09-01', titre: 'Écrire une API de mémoire', court: 'API de mémoire',
    resume: "Une seule méthode à suivre, six morceaux à écrire.",
    motsCles: 'entrainement memoire methode ordre crud api evenements revision',
    essentiel: ["Ordre fixe : <strong>migration → modèle → route → contrôleur → React</strong>.", "Chaque morceau tient en moins de dix lignes.", "Refais-le demain, puis dans une semaine."],
    clair: "Une recette apprise par cœur. La première fois, tu regardes le livre à chaque étape. À la cinquième, tes mains savent.",
    devine: ["peux-tu citer les cinq morceaux dans l'ordre, sans regarder ?", "<p>Migration, modèle, route, contrôleur, React.</p>"],
    carte: ['react', 'route', 'controleur', 'modele', 'base', 'json'],
    definition: H`<p>Le sujet : un site d'<strong>événements</strong>. Chaque événement a un <code>nom</code> et une <code>ville</code>.</p><div class="table-wrap"><table><tr><th>Morceau</th><th>Question à te poser</th></tr><tr><td>Migration</td><td>Quelles colonnes ?</td></tr><tr><td>Modèle</td><td>Quelles colonnes puis-je remplir ?</td></tr><tr><td>Route</td><td>Quelles actions sont ouvertes ?</td></tr><tr><td>Contrôleur</td><td>Lire, valider, créer, supprimer ?</td></tr><tr><td>React</td><td>Quel état ? Quel appel ?</td></tr></table></div>`,
    racine: H`<h4>Pourquoi écrire de mémoire ?</h4><p>Relire donne l'impression de savoir. Écrire sans modèle montre ce que tu sais <strong>vraiment</strong>.</p><h4>Comment réviser ?</h4><p>Aujourd'hui avec les indices. Demain sans indice. Dans une semaine, avec un autre sujet : recettes, matchs, chansons.</p>`,
    schema: SCENE({ titre: 'La carte à retenir', sous: "Chaque fichier répond à une question.", h: 430,
      objets: [['a', 'Migration', 'quelles colonnes ?'], ['b', 'Modèle', 'que peut-on remplir ?'], ['c', 'Route', 'quelle adresse ?'], ['d', 'Contrôleur', 'que faire ?'], ['e', 'React', 'que montrer ?']].map(function (m, k) { return { id: m[0], t: m[1], s: m[2], x: 22, y: 2 + k * 19.6, w: 56, h: 14.5 }; }),
      scenarios: [{ nom: 'Construire', steps: [
        ["<b>Migration</b> : <code>nom</code> et <code>ville</code>, deux textes.", null, { v: { a: 'nom, ville' }, st: { a: 'on', b: 'off', c: 'off', d: 'off', e: 'off' } }],
        ["<b>Modèle</b> : ces deux colonnes dans <code>$fillable</code>.", 'a>b', { v: { b: '$fillable' }, st: { a: 'ok', b: 'on' } }],
        ["<b>Route</b> : une ligne <code>apiResource</code>.", 'b>c', { v: { c: "'evenements'" }, st: { b: 'ok', c: 'on' } }],
        ["<b>Contrôleur</b> : lire, valider et créer, supprimer.", 'c>d', { v: { d: 'index, store, destroy' }, st: { c: 'ok', d: 'on' } }],
        ["<b>React</b> : un état, un effet, un <code>map</code>.", 'd>e', { v: { e: 'useState, useEffect, map' }, st: { d: 'ok', e: 'ok' } }] ] }] }),
    code: H`<p>Le squelette à retenir, avec un sujet neutre. Remplace <code>Chose</code> par ton sujet :</p>${PHP('Migration, puis modèle')`
        $table->id();
        $table->string('nom');
        $table->timestamps();

        // dans la classe Chose
        // protected $fillable = ['nom'];
      `}${PHP('Route')`
        Route::apiResource('choses', ChoseController::class);
      `}${PHP('Contrôleur')`
        public function index()
        {
            return Chose::all();
        }

        public function store(Request $request)
        {
            $data = $request->validate(['nom' => 'required']);
            return response()->json(Chose::create($data), 201);
        }
      `}${JS('React')`
        const [choses, setChoses] = useState([]);

        useEffect(() => {
          api.get('/choses').then(res => setChoses(res.data));
        }, []);
      `}`,
    ecrire: [{ fichier: '1. Migration', consigne: H`<p>Écris le <code>Schema::create</code> de <code>evenements</code> : identifiant, <code>nom</code>, <code>ville</code>, dates.</p>`, indices: ["Quatre lignes <code>$table-&gt;…</code>."],
      solution: `
        Schema::create('evenements', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->string('ville');
            $table->timestamps();
        });`,
      attendus: [["La table", "Schema::create('evenements', function (Blueprint $table) {", "Écris <code>Schema::create('evenements', function (Blueprint $table) {</code>."], ["L'identifiant", '$table->id();', "Ajoute <code>$table-&gt;id();</code>."], ["Le nom", "$table->string('nom'", "Ajoute la colonne <code>nom</code>."], ["La ville", "$table->string('ville'", "Ajoute la colonne <code>ville</code>."], ["Les dates", '$table->timestamps();', "Ajoute <code>$table-&gt;timestamps();</code>."]] },
      { fichier: '2. Modèle et route', consigne: H`<p>Écris la classe <code>Evenement</code> avec ses colonnes autorisées, puis la route complète de <code>evenements</code> avec <code>EvenementController</code>.</p>`, indices: ["Le modèle est au singulier, l'adresse au pluriel."],
      solution: `
        class Evenement extends Model
        {
            protected $fillable = ['nom', 'ville'];
        }

        Route::apiResource('evenements', EvenementController::class);`,
      attendus: [["Le modèle", 'class Evenement extends Model {', "Écris <code>class Evenement extends Model</code>."], ["Les colonnes", ["protected $fillable = ['nom', 'ville'];", "protected $fillable = ['ville', 'nom'];"], "Ajoute <code>$fillable</code> avec les deux colonnes."], ["Les routes", "Route::apiResource('evenements', EvenementController::class)", "Écris <code>Route::apiResource('evenements', EvenementController::class);</code>."]] },
      { fichier: '3. Contrôleur', consigne: H`<p>Écris <code>index</code> (événements triés par <code>nom</code>) et <code>store</code> (les deux champs sont obligatoires, réponse 201).</p>`, indices: ["<code>orderBy</code>, puis <code>get</code>.", "Garde le résultat de <code>validate</code>, puis utilise-le dans <code>create</code>."],
      solution: `
        public function index()
        {
            return Evenement::orderBy('nom')->get();
        }

        public function store(Request $request)
        {
            $data = $request->validate([
                'nom' => 'required',
                'ville' => 'required',
            ]);

            $evenement = Evenement::create($data);

            return response()->json($evenement, 201);
        }`,
      attendus: [["La liste triée", "function index() { return Evenement::orderBy('nom')->get();", "Dans <code>index</code> : <code>return Evenement::orderBy('nom')-&gt;get();</code>"], ["La méthode <code>store</code>", 'public function store(Request $request) {', "Écris <code>public function store(Request $request)</code>."], ["Le nom obligatoire", ["$request->validate([ … 'nom' => 'required'", "$request->validate([ … 'nom' => 'required|string'", "$request->validate([ … 'nom' => 'required|max:255'", "$request->validate([ … 'nom' => 'required|string|max:255'", "$request->validate([ … 'nom' => ['required'"], "Valide <code>nom</code> avec <code>required</code>."], ["La ville obligatoire", ["$request->validate([ … 'ville' => 'required'", "$request->validate([ … 'ville' => 'required|string'", "$request->validate([ … 'ville' => 'required|max:255'", "$request->validate([ … 'ville' => 'required|string|max:255'", "$request->validate([ … 'ville' => ['required'"], "Valide <code>ville</code> avec <code>required</code>."], ["La création avec les données validées", ['$_d = $request->validate(…); … Evenement::create($_d)', 'Evenement::create($request->validate('], "Écris <code>Evenement::create($data)</code>."], ["La réponse 201", ['return response()->json(…, 201);'], "Réponds avec le code <code>201</code>."]] },
      { lang: 'js', fichier: '4. React', consigne: H`<p>Écris l'état <code>evenements</code> (liste vide au départ), le chargement unique depuis <code>/evenements</code>, puis le <code>map</code> qui affiche le <code>nom</code> dans un <code>&lt;li&gt;</code> avec une clé.</p>`, indices: ["<code>useState</code>, <code>useEffect</code>, <code>map</code>.", "N'oublie pas <code>[]</code> à la fin de l'effet."],
      solution: `
        const [evenements, setEvenements] = useState([]);

        useEffect(() => {
          api.get('/evenements').then(res => setEvenements(res.data));
        }, []);

        return (
          <ul>
            {evenements.map(ev => <li key={ev.id}>{ev.nom}</li>)}
          </ul>
        );`,
      attendus: [["L'état", 'const [evenements, setEvenements] = useState([])', "Écris <code>const [evenements, setEvenements] = useState([]);</code>."], ["Le chargement", "useEffect(() => { … api.get('/evenements')", "Appelle l'API dans <code>useEffect</code>."], ["La réponse rangée", 'setEvenements(_r.data)', "Range <code>res.data</code> avec <code>setEvenements</code>."], ["Une seule fois", 'useEffect(() => { … }, [])', "Ajoute <code>, []</code> à la fin de l'effet."], ["La liste avec une clé", ['{evenements.map(_e => <li key={_e.id}>', '{evenements.map((_e) => <li key={_e.id}>', '{evenements.map(_e => (<li key={_e.id}>', '{evenements.map((_e) => (<li key={_e.id}>'], "Écris <code>{evenements.map(ev =&gt; &lt;li key={ev.id}&gt;…&lt;/li&gt;)}</code>."], ["Le nom affiché", '{_e.nom}', "Affiche <code>{ev.nom}</code>."]] }],
    erreurs: CALL('warn', 'Regarder la correction trop vite', H`<p>Laisse-toi au moins cinq minutes. Un essai faux, puis corrigé, reste mieux en mémoire qu'une bonne réponse lue.</p>`) + CALL('warn', 'Mélanger singulier et pluriel', H`<p>Modèle et contrôleur : singulier (<code>Evenement</code>). Table et adresse : pluriel (<code>evenements</code>).</p>`),
    prerequis: '<a href="#ch08-01">8.1</a> <a href="#ch08-05">8.5</a>',
    bug: { titre: "La liste React reste vide, sans erreur. L'API renvoie bien les données. Trouve la ligne.", lang: 'js', code: H`
        const [recettes, setRecettes] = useState([]);

        useEffect(() => {
          api.get('/recettes').then(res => {
            const recettes = res.data;
          });
        }, []);`, lignes: [5], indice: "L'état est-il modifié ?", expl: "Cette ligne crée une nouvelle variable, oubliée aussitôt. Il faut <code>setRecettes(res.data);</code>." },
    examen: [["Citez les fichiers à créer ou à modifier pour ajouter une ressource « événements » à une API.", "<p>La migration, le modèle <code>Evenement</code>, <code>EvenementController</code> et <code>routes/api.php</code>.</p>"], ["Donnez le singulier ou le pluriel : modèle, table, contrôleur, adresse.", "<p>Modèle et contrôleur au singulier. Table et adresse au pluriel.</p>"]],
    quiz: [["Quel est le bon ordre ?", ["React → route → migration", "Migration → modèle → route → contrôleur → React", "Contrôleur → React → migration"], 1, "On part des données."], ["Quel nom est correct pour le modèle de la table <code>recettes</code> ?", ["<code>Recettes</code>", "<code>Recette</code>", "<code>recette</code>"], 1, "Singulier avec une majuscule."], ["Quelles sont les trois pièces React d'une liste ?", ["<code>useState</code>, <code>useEffect</code>, <code>map</code>", "<code>validate</code>, <code>create</code>, <code>json</code>", "<code>get</code>, <code>post</code>, <code>delete</code>"], 0, "La mémoire, le chargement, l'affichage."]],
    cartes: [["Les 5 morceaux d'une ressource ?", "<b>Migration, modèle, route, contrôleur, React.</b>"]]
  },
  {
    id: 'ch09-02', titre: 'Comprendre une panne', court: 'Comprendre une panne',
    resume: "Lire le code HTTP, aller au bon endroit, corriger.",
    motsCles: 'erreur debug panne 404 405 419 422 500 cors network error console reseau f12 diagnostic',
    essentiel: ["Ouvre <kbd>F12</kbd>, onglet <strong>Réseau</strong> : c'est là qu'est la vérité.", "Le <strong>code</strong> te dit où chercher.", "Lis le message en entier <strong>avant</strong> de changer le code."],
    clair: "Le médecin ne donne pas un médicament au hasard. Il regarde d'abord la <strong>température</strong>. Pour toi, la température est le code HTTP.",
    devine: ["React affiche une page vide. Est-ce forcément la faute de React ?", "<p>Non. L'API a peut-être répondu une erreur. On regarde d'abord l'onglet Réseau.</p>"],
    carte: ['react', 'route', 'middleware', 'controleur', 'modele', 'base', 'json'],
    definition: H`<div class="table-wrap"><table><tr><th>Ce que tu vois</th><th>Cause fréquente</th><th>Où regarder</th></tr><tr><td><strong>Network Error</strong></td><td>Laravel arrêté, ou CORS</td><td>Terminal, puis <code>config/cors.php</code></td></tr><tr><td><strong>404</strong></td><td>Adresse fausse, ou ligne absente</td><td><code>route:list</code>, <code>/api</code> oublié</td></tr><tr><td><strong>405</strong></td><td>Bonne adresse, mauvaise méthode</td><td><code>get</code> au lieu de <code>post</code> ?</td></tr><tr><td><strong>403</strong></td><td>Pas le droit</td><td>Middleware, <code>authorize()</code></td></tr><tr><td><strong>419</strong></td><td>Jeton CSRF absent</td><td>Route dans <code>web.php</code></td></tr><tr><td><strong>422</strong></td><td>Données refusées</td><td><code>errors</code> dans la réponse</td></tr><tr><td><strong>500</strong></td><td>Erreur dans le code PHP</td><td>Message dans la réponse, <code>storage/logs/laravel.log</code></td></tr><tr><td><strong>200</strong>, écran vide</td><td>Erreur dans React</td><td>Onglet Console, <code>console.log(res.data)</code></td></tr></table></div>`,
    racine: H`<h4>Pourquoi commencer par le code ?</h4><p>Il coupe le problème en deux. <strong>4xx</strong> : la demande est mauvaise. <strong>5xx</strong> : le serveur a échoué. <strong>200</strong> : l'API va bien, cherche dans React.</p><h4>La méthode</h4><ol><li>Lire le code dans l'onglet Réseau.</li><li>Lire le message.</li><li>Changer <strong>une seule chose</strong>.</li><li>Tester de nouveau.</li></ol>`,
    schema: PIPE({ titre: "Où s'arrête la requête ?", sous: "Chaque code correspond à un arrêt.",
      b: [['r', 'Route', 'existe-t-elle ?'], ['f', 'Filtres', 'droit, validation'], ['c', 'Code PHP', 'contrôleur, base']],
      onglets: [HTTP],
      scenarios: [
        { nom: '404', steps: [["React appelle <code>/api/poste</code>, avec une faute.", null, { url: '/', page: '<em>chargement…</em>', req: 'GET', out: '> GET /api/poste' }], ["Aucune route ne correspond : <b>404</b>. Compare avec <code>route:list</code>.", 'nav>r', { st: { r: 'bad', f: 'off', c: 'off' } }], ["La requête n'est jamais allée plus loin.", 'r>nav', { req: '404', page: '<big>404</big>', out: '! 404 Not Found' }]] },
        { nom: '422', steps: [["React envoie un titre vide.", null, { url: '/', page: '<em>envoi…</em>', req: 'POST', out: ['> POST /api/posts', '{"title":""}'] }], ["La route existe.", 'nav>r', { st: { r: 'ok' } }], ["La validation refuse : <b>422</b>. La réponse dit quel champ corriger.", 'r>f', { st: { f: 'bad', c: 'off' } }], ["Ce n'est pas une panne : l'API fait son travail.", 'f>nav', { req: '422', page: 'Titre obligatoire', out: ['! 422', '"The title field is required."'] }]] },
        { nom: '500', steps: [["Une demande correcte.", null, { url: '/', page: '<em>chargement…</em>', req: 'GET', out: '> GET /api/posts' }], ["Route et filtres sont passés.", 'nav>r, r>f', { st: { r: 'ok', f: 'ok' } }], ["Le code PHP échoue, par exemple : <code>no such table: posts</code>.", 'f>c', { st: { c: 'bad' } }], ["<b>500</b>. Lis le <b>message</b> de la réponse : il donne souvent la solution. Ici : <code>migrate</code>.", 'c>nav', { req: '500', page: '<big>500</big>', out: ['! 500 Internal Server Error', 'no such table: posts'] }]] },
        { nom: '200, écran vide', steps: [["Une demande correcte.", null, { url: '/', page: '<em>chargement…</em>', req: 'GET', out: '> GET /api/posts' }], ["Tout passe côté Laravel.", 'nav>r, r>f, f>c', { st: { r: 'ok', f: 'ok', c: 'ok' } }], ["Le JSON arrive, mais l'écran reste vide : l'erreur est dans <b>React</b>. Une clé mal écrite, comme <code>post.titre</code> ?", 'c>nav', { req: '200', page: '<em>rien</em>', st: { nav: 'bad' }, out: ['< 200 OK', '[{"id":1,"title":"Salut"}]'] }]] }] }),
    code: H`<p>Côté React, affiche l'erreur au lieu de la cacher :</p>${JS('Pendant le développement')`
        api.get('/posts')
          .then(res => {
            console.log(res.data);                    // la vraie forme des données
            setPosts(res.data);
          })
          .catch(err => {
            console.log(err.response?.status);        // 404, 422, 500…
            console.log(err.response?.data);          // le message de Laravel
          });
      `}<p>Côté Laravel :</p>${O`
        $ php artisan route:list --path=api     # mes routes existent-elles ?
        $ php artisan migrate:status            # mes tables sont-elles créées ?
        $ tail -n 30 storage/logs/laravel.log   # les dernières erreurs
      `}<p>Dans le code PHP, <code>dd($variable);</code> affiche une valeur et <strong>arrête</strong> le programme. Pense à l'enlever après.</p>`,
    ecrire: [{ lang: 'js', fichier: 'src/components/FilmList.js', consigne: H`<p>Charge <code>/films</code> et range la réponse avec <code>setFilms</code>. Si l'appel échoue, affiche dans la console le <strong>code</strong> et les <strong>données</strong> de la réponse d'erreur.</p>`, indices: ["Il faut <code>then</code> et <code>catch</code>.", "Le code est dans <code>err.response.status</code>.", "Avec <code>?.</code>, pas d'erreur si le serveur n'a pas répondu."],
      solution: `
        api.get('/films')
          .then(res => setFilms(res.data))
          .catch(err => {
            console.log(err.response?.status);
            console.log(err.response?.data);
          });`,
      attendus: [["L'appel", "api.get('/films')", "Écris <code>api.get('/films')</code>."], ["La réussite", 'setFilms(_r.data)', "Range la réponse : <code>setFilms(res.data)</code>."], ["Le <code>catch</code>", '.catch(', "Ajoute <code>.catch(err =&gt; { … })</code>."], ["Le code de l'erreur", ['_e.response?.status', '_e.response.status'], "Affiche <code>err.response?.status</code>."], ["Le détail de l'erreur", ['_e.response?.data', '_e.response.data'], "Affiche <code>err.response?.data</code>."]] }],
    erreurs: CALL('warn', 'Changer cinq choses à la fois', H`<p>Si ça marche, tu ne sais pas pourquoi. Si ça casse encore, tu ne sais plus où. Une modification, un test.</p>`) + CALL('warn', 'Laisser APP_DEBUG=true sur un vrai site', H`<p>Les messages détaillés montrent ton code aux visiteurs. Sur un vrai site : <code>APP_DEBUG=false</code>.</p>`),
    prerequis: '<a href="#ch02-07">2.7</a> <a href="#ch08-03">8.3</a>',
    bug: { titre: "Le navigateur montre 405 sur POST /api/avis. Trouve la ligne.", code: H`
        use App\Http\Controllers\AvisController;
        use Illuminate\Support\Facades\Route;

        Route::get('/avis', [AvisController::class, 'index']);
        Route::get('/avis', [AvisController::class, 'store']);`, lignes: [5], indice: "405 : l'adresse existe, mais la méthode ne va pas.", expl: "Pour créer, il faut <code>Route::post('/avis', …)</code>." },
    examen: [["Que signifient 404, 405, 422 et 500 ?", "<p>404 : introuvable. 405 : l'adresse existe, mais pas avec cette méthode HTTP. 422 : données refusées par la validation. 500 : erreur dans le code du serveur.</p>"], ["L'API répond 200 avec les bonnes données, mais rien ne s'affiche. Où chercher ?", "<p>Dans React : l'état est-il mis à jour ? Le nom de la clé est-il exact ? <code>map</code> renvoie-t-il un élément ?</p>"]],
    quiz: [["React reçoit 500. Où regarder d'abord ?", ["Dans le CSS", "Le message de la réponse et <code>laravel.log</code>", "Dans <code>package.json</code>"], 1, "L'erreur est dans le code PHP."], ["« Network Error » : quelle est la première vérification ?", ["Laravel est-il lancé ?", "Le titre est-il trop long ?", "La clé <code>key</code> manque-t-elle ?"], 0, "Ensuite seulement, CORS."], ["Que fait <code>dd($x)</code> ?", ["Supprime <code>$x</code>", "Affiche <code>$x</code> et arrête le programme", "Double <code>$x</code>"], 1, "À enlever après le test."]],
    cartes: [["405, que vérifier ?", "La <b>méthode HTTP</b> : l'adresse existe, mais pas avec celle-ci."], ["200 mais écran vide ?", "L'API va bien : cherche dans <b>React</b>."]]
  }
  ].concat([
    {
      id: 'ch09-03', titre: 'Examen blanc 1 : la bibliothèque', court: 'Examen blanc 1',
      resume: "Routes, contrôleur, validation et affichage. Une heure, sans notes.",
      motsCles: 'examen blanc sujet bibliotheque livres exercice corrige',
      essentiel: ["Lis <strong>tout le sujet</strong> avant d'écrire.", "Commence par ce que tu sais faire.", "Relis : <code>return</code>, <code>;</code>, guillemets, singulier et pluriel."],
      clair: "Un match d'entraînement : mêmes règles que le vrai, mais perdre ne coûte rien. Tu découvres ce qu'il faut travailler.",
      carte: ['react', 'route', 'controleur', 'json'],
      sujet: "Une bibliothèque gère des <strong>livres</strong>. Un livre a un <code>titre</code> et un nombre de <code>pages</code>. L'API est utilisée par React.",
      bareme: [["Questions de cours", 5], ["Exercice 1 : routes", 3], ["Exercice 2 : contrôleur", 7], ["Exercice 3 : React", 5]],
      schema: PIPE({ titre: 'Le sujet en image', sous: "Repère quelle question porte sur quelle étape.",
        b: [['r', 'Exercice 1', 'les routes'], ['c', 'Exercice 2', 'store et validation'], ['db', 'Table livres', '', 'data', 1]],
        onglets: [HTTP],
        scenarios: [{ nom: 'Le trajet', steps: [["<b>Exercice 3</b> : React envoie et affiche.", null, { url: '/', page: '<em>[ Antigone ]</em>', req: 'POST', v: { db: '(vide)' }, out: '> POST /api/livres' }], ["<b>Exercice 1</b> : la bonne route.", 'nav>r'], ["<b>Exercice 2</b> : valider, puis créer.", 'r>c, c>db', { v: { db: '1 · Antigone' } }], ["Retour en JSON.", 'c>nav', { req: '201', page: 'Antigone', out: '< 201 Created' }]] }] }),
      code: H`<p>Avant de commencer, vérifie que tu sais compléter ces formes :</p>${PHP('À savoir par cœur')`
        Route::METHODE('/adresse', [Controleur::class, 'methode']);

        $data = $request->validate(['champ' => 'regle|regle']);

        return response()->json($objet, CODE);
      `}`,
      ecrire: [{ titre: 'Exercice 1', fichier: 'routes/api.php', consigne: H`<p>Écris <strong>trois routes séparées</strong> vers <code>LivreController</code> : lister (<code>index</code>), montrer un livre (<code>show</code>, paramètre <code>{livre}</code>), ajouter (<code>store</code>).</p>`, indices: ["Deux <code>GET</code> et un <code>POST</code>."],
        solution: `
        Route::get('/livres', [LivreController::class, 'index']);
        Route::get('/livres/{livre}', [LivreController::class, 'show']);
        Route::post('/livres', [LivreController::class, 'store']);`,
        attendus: [["Lister", "Route::get('/livres', [LivreController::class, 'index']);", "<code>GET /livres</code> vers <code>index</code>."], ["Montrer", "Route::get('/livres/{livre}', [LivreController::class, 'show']);", "<code>GET /livres/{livre}</code> vers <code>show</code>."], ["Ajouter", "Route::post('/livres', [LivreController::class, 'store']);", "<code>POST /livres</code> vers <code>store</code>."]] },
        { titre: 'Exercice 2', fichier: 'LivreController.php', consigne: H`<p>Écris <code>show</code> (avec la liaison de modèle) et <code>store</code>. Règles : <code>titre</code> obligatoire, 120 au maximum ; <code>pages</code> obligatoire, entier, au minimum 1. Réponse : le livre créé, code 201.</p>`, indices: ["<code>show(Livre $livre)</code>", "Sépare les règles par <code>|</code>, sans espace."],
        solution: `
        public function show(Livre $livre)
        {
            return $livre;
        }

        public function store(Request $request)
        {
            $data = $request->validate([
                'titre' => 'required|max:120',
                'pages' => 'required|integer|min:1',
            ]);

            $livre = Livre::create($data);

            return response()->json($livre, 201);
        }`,
        attendus: [["<code>show</code> avec la liaison de modèle", 'function show(Livre $livre) { return $livre;', "Écris <code>show(Livre $livre)</code>, puis <code>return $livre;</code>."], ["La méthode <code>store</code>", 'public function store(Request $request) {', "Écris <code>public function store(Request $request)</code>."], ["Les règles du titre", ["'titre' => 'required|max:120'", "'titre' => 'required|string|max:120'", "'titre' => ['required', 'max:120']"], "<code>titre</code> : <code>required|max:120</code>."], ["Les règles des pages", ["'pages' => 'required|integer|min:1'", "'pages' => ['required', 'integer', 'min:1']"], "<code>pages</code> : <code>required|integer|min:1</code>."], ["La création avec les données validées", ['$_d = $request->validate(…); … Livre::create($_d)', 'Livre::create($request->validate('], "Écris <code>Livre::create($data)</code>."], ["La réponse 201", 'return response()->json(…, 201);', "Réponds avec <code>201</code>."]] },
        { titre: 'Exercice 3', lang: 'js', fichier: 'LivreList.js', consigne: H`<p>Écris le composant <code>LivreList</code> complet, sans les <code>import</code> : état <code>livres</code>, chargement unique de <code>/livres</code>, liste des <code>titre</code>.</p>`, indices: ["Fonction, état, effet, <code>return</code>."],
        solution: `
        function LivreList() {
          const [livres, setLivres] = useState([]);

          useEffect(() => {
            api.get('/livres').then(res => setLivres(res.data));
          }, []);

          return (
            <ul>
              {livres.map(livre => <li key={livre.id}>{livre.titre}</li>)}
            </ul>
          );
        }`,
        attendus: [["Le composant", 'function LivreList() {', "Commence par <code>function LivreList() {</code>."], ["L'état", 'const [livres, setLivres] = useState([])', "Une liste vide au départ."], ["Le chargement", "useEffect(() => { … api.get('/livres')", "Appelle l'API dans <code>useEffect</code>."], ["La réponse rangée", 'setLivres(_r.data)', "Range <code>res.data</code>."], ["Une seule fois", 'useEffect(() => { … }, [])', "Ajoute <code>, []</code>."], ["La clé", 'key={_l.id}', "Ajoute une <code>key</code>."], ["Le titre", '{_l.titre}', "Affiche le <code>titre</code>."]] }],
      bug: { titre: "Bonus : cette méthode répond 200 au lieu de 201 et accepte tout. Quelle ligne est la plus dangereuse ?", code: H`
        public function store(Request $request)
        {
            $livre = new Livre;
            $livre->forceFill($request->all())->save();
            return response()->json($livre, 200);
        }`, lignes: [4], indice: "Quelles données sont enregistrées ?", expl: "<code>forceFill</code> ignore <code>$fillable</code>, et <code>all()</code> contient tout ce que l'utilisateur envoie. Il faut valider, puis <code>Livre::create($data)</code>." },
      examen: [["(1 pt) Quel est le rôle d'une route ?", "<p>Relier une méthode HTTP et une adresse à une action.</p>"], ["(1 pt) Quelle est la différence entre <code>web.php</code> et <code>api.php</code> ?", "<p><code>api.php</code> : préfixe <code>/api</code>, sans session ni jeton CSRF. <code>web.php</code> : pages, session, jeton CSRF.</p>"], ["(1 pt) Que renvoie Laravel si la validation échoue dans une API ?", "<p>Le code 422 et un JSON avec <code>message</code> et <code>errors</code>.</p>"], ["(1 pt) Pourquoi met-on <code>[]</code> à la fin de <code>useEffect</code> ?", "<p>Pour exécuter l'effet une seule fois, après le premier affichage.</p>"], ["(1 pt) Qu'est-ce qu'un middleware ?", "<p>Un filtre qui examine la requête avant le contrôleur et peut la laisser passer ou l'arrêter.</p>"]],
      quiz: [["Quelle route montre un seul livre ?", ["<code>GET /livres</code>", "<code>GET /livres/{livre}</code>", "<code>POST /livres/{livre}</code>"], 1, "Il faut le numéro."], ["<code>pages</code> vaut <code>\"abc\"</code>. Quelle règle échoue ?", ["<code>required</code>", "<code>integer</code>", "Aucune"], 1, "« abc » n'est pas un entier."], ["Que contient <code>res.data</code> pour <code>GET /livres</code> ?", ["Un livre", "La liste des livres", "Le code 200"], 1, "Le code est dans <code>res.status</code>."]],
      cartes: [["Avant de rendre ta copie, que relis-tu ?", "<code>return</code>, <code>;</code>, guillemets, singulier / pluriel."]]
    },
    {
      id: 'ch09-04', titre: 'Examen blanc 2 : le club de sport', court: 'Examen blanc 2',
      resume: "Base de données, relations, requêtes et React. Une heure, sans notes.",
      motsCles: 'examen blanc sujet club sport equipe joueur relation eloquent corrige',
      essentiel: ["Dessine les tables et les liens <strong>avant</strong> d'écrire.", "Cherche qui porte la clé : c'est lui qui « appartient ».", "Une relation affichée dans React demande un <code>with</code> dans Laravel."],
      clair: "Un plan de quartier avant de partir. Deux minutes de dessin t'évitent dix minutes d'erreurs.",
      carte: ['modele', 'base', 'json', 'react'],
      sujet: "Un club a des <strong>équipes</strong>. Une équipe a plusieurs <strong>joueurs</strong>, et un joueur appartient à une seule équipe. Un joueur a un <code>nom</code> et un <code>age</code>.",
      bareme: [["Questions de cours", 5], ["Exercice 1 : migration", 4], ["Exercice 2 : modèles et relations", 4], ["Exercice 3 : requêtes", 4], ["Exercice 4 : React", 3]],
      schema: SCENE({ titre: 'Le sujet en image', sous: "Fais ce dessin au brouillon avant d'écrire.", h: 370,
        objets: [{ id: 'e', type: 'data', x: 2, y: 22, w: 36, h: 46, t: 'equipes', s: 'id · nom' }, { id: 'j', type: 'data', x: 56, y: 14, w: 42, h: 62, t: 'joueurs', s: 'nom · age · equipe_id' }],
        scenarios: [{ nom: 'Le lien', steps: [["Deux tables. Question : une équipe a combien de joueurs ?", null, { v: { e: '1 · Lions<br>2 · Aigles', j: 'Ali · 17 · ?<br>Sara · 20 · ?<br>Omar · 19 · ?' } }], ["<b>Plusieurs.</b> Et un joueur a <b>une</b> équipe : c'est une relation 1–N.", 'e>j'], ["La clé va du côté « plusieurs » : <code>equipe_id</code> dans <code>joueurs</code>.", 'j>e', { v: { j: 'Ali · 17 · 1<br>Sara · 20 · 1<br>Omar · 19 · 2' }, st: { j: 'ok' } }]] }] }),
      code: H`<p>Avant de commencer, vérifie que tu sais compléter ces formes :</p>${PHP('À savoir par cœur')`
        $table->foreignId('…_id')->constrained();

        return $this->hasMany(Classe::class);      // possède plusieurs
        return $this->belongsTo(Classe::class);    // appartient à

        Classe::with('relation')->where('colonne', 'signe', valeur)->get();
      `}`,
      ecrire: [{ titre: 'Exercice 1', fichier: 'create_joueurs_table.php', consigne: H`<p>Écris le <code>Schema::create</code> de <code>joueurs</code> : identifiant, clé étrangère vers l'équipe, <code>nom</code>, <code>age</code>, dates.</p>`, indices: ["La clé s'appelle <code>equipe_id</code>."],
        solution: `
        Schema::create('joueurs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('equipe_id')->constrained();
            $table->string('nom');
            $table->integer('age');
            $table->timestamps();
        });`,
        attendus: [["La table", "Schema::create('joueurs',", "Commence par <code>Schema::create('joueurs', …)</code>."], ["L'identifiant", '$table->id();', "Ajoute <code>$table-&gt;id();</code>."], ["La clé étrangère", "$table->foreignId('equipe_id')->constrained()", "Ajoute <code>foreignId('equipe_id')-&gt;constrained()</code>."], ["Le nom", "$table->string('nom'", "Ajoute <code>nom</code>."], ["L'âge", ["$table->integer('age')", "$table->unsignedInteger('age')", "$table->tinyInteger('age')", "$table->unsignedTinyInteger('age')", "$table->smallInteger('age')"], "Ajoute <code>age</code>, un entier."], ["Les dates", '$table->timestamps();', "Ajoute <code>$table-&gt;timestamps();</code>."]] },
        { titre: 'Exercice 2', fichier: 'Equipe.php et Joueur.php', consigne: H`<p>Écris les deux classes, avec leurs colonnes autorisées et leurs relations <code>joueurs</code> et <code>equipe</code>. Pour <code>Equipe</code>, la seule colonne autorisée est <code>nom</code>.</p>`, indices: ["<code>joueurs</code> au pluriel, <code>equipe</code> au singulier."],
        solution: `
        class Equipe extends Model
        {
            protected $fillable = ['nom'];

            public function joueurs()
            {
                return $this->hasMany(Joueur::class);
            }
        }

        class Joueur extends Model
        {
            protected $fillable = ['equipe_id', 'nom', 'age'];

            public function equipe()
            {
                return $this->belongsTo(Equipe::class);
            }
        }`,
        attendus: [["La classe <code>Equipe</code> et sa colonne", "class Equipe extends Model { … protected $fillable = ['nom'];", "Écris <code>Equipe</code> avec <code>$fillable = ['nom']</code>."], ["Une équipe a plusieurs joueurs", 'function joueurs() { return $this->hasMany(Joueur::class);', "Utilise <code>hasMany(Joueur::class)</code>."], ["La classe <code>Joueur</code>", 'class Joueur extends Model {', "Écris <code>class Joueur extends Model</code>."], ["Les colonnes du joueur", ["$fillable = ['equipe_id', 'nom', 'age'];", "$fillable = ['nom', 'age', 'equipe_id'];", "$fillable = ['nom', 'equipe_id', 'age'];", "$fillable = ['age', 'nom', 'equipe_id'];", "$fillable = ['equipe_id', 'age', 'nom'];", "$fillable = ['age', 'equipe_id', 'nom'];"], "Autorise <code>equipe_id</code>, <code>nom</code> et <code>age</code>."], ["Un joueur appartient à une équipe", 'function equipe() { return $this->belongsTo(Equipe::class);', "Utilise <code>belongsTo(Equipe::class)</code>."]] },
        { titre: 'Exercice 3', fichier: 'Requêtes', consigne: H`<p>Écris trois requêtes :</p><ol><li>les joueurs de 18 ans ou plus, avec leur équipe ;</li><li>les équipes avec leur nombre de joueurs ;</li><li>les équipes qui ont au moins un joueur.</li></ol>`, indices: ["1 : <code>with</code> et <code>where</code>. 2 : <code>withCount</code>. 3 : <code>has</code>."],
        solution: `
        Joueur::with('equipe')->where('age', '>=', 18)->get();

        Equipe::withCount('joueurs')->get();

        Equipe::has('joueurs')->get();`,
        attendus: [["1. Joueurs majeurs avec leur équipe", ["Joueur::with('equipe')->where('age', '>=', 18)->get();", "Joueur::where('age', '>=', 18)->with('equipe')->get();"], "Combine <code>with('equipe')</code>, <code>where('age', '&gt;=', 18)</code> et <code>get()</code>."], ["2. Nombre de joueurs", "Equipe::withCount('joueurs')->get();", "Utilise <code>withCount('joueurs')</code>, puis <code>get()</code>."], ["3. Équipes non vides", ["Equipe::has('joueurs')->get();", "Equipe::whereHas('joueurs')->get();"], "Utilise <code>has('joueurs')</code>, puis <code>get()</code>."]] },
        { titre: 'Exercice 4', lang: 'js', fichier: 'JoueurList.js', consigne: H`<p>L'état <code>joueurs</code> est chargé, avec l'équipe de chacun. Écris le <code>map</code> qui affiche, dans un <code>&lt;li&gt;</code> avec une clé, le nom du joueur puis le nom de son équipe.</p>`, indices: ["L'équipe est un objet dans le joueur."],
        solution: `
        {joueurs.map(j => (
          <li key={j.id}>{j.nom} : {j.equipe.nom}</li>
        ))}`,
        attendus: [["Le parcours", '{joueurs.map(', "Commence par <code>{joueurs.map(</code>."], ["La clé", 'key={_j.id}', "Ajoute <code>key={j.id}</code>."], ["Le nom du joueur", '{_j.nom}', "Affiche <code>{j.nom}</code>."], ["Le nom de l'équipe", ['{_j.equipe.nom}', '{_j.equipe?.nom}'], "Affiche <code>{j.equipe.nom}</code>."]] }],
      bug: { titre: "Bonus : le JSON des joueurs ne contient pas leur équipe. Quelle ligne corriger ?", code: H`
        public function index()
        {
            $joueurs = Joueur::orderBy('nom')->get();
            return response()->json($joueurs);
        }`, lignes: [3], indice: "A-t-on demandé l'équipe ?", expl: "Il faut <code>Joueur::with('equipe')-&gt;orderBy('nom')-&gt;get()</code>." },
      examen: [["(1 pt) Qu'est-ce qu'une migration ?", "<p>Un fichier PHP qui décrit un changement de la structure de la base, avec <code>up</code> et <code>down</code>.</p>"], ["(1 pt) À quoi sert <code>$fillable</code> ?", "<p>À lister les colonnes qu'on peut remplir en une fois, pour ignorer les données non prévues.</p>"], ["(1 pt) À quoi sert <code>with('equipe')</code> ?", "<p>À ajouter l'équipe de chaque joueur dans le résultat, donc dans la réponse JSON.</p>"], ["(1 pt) Quand faut-il une table pivot ?", "<p>Pour une relation plusieurs à plusieurs, comme utilisateurs et rôles.</p>"], ["(1 pt) Quelle est la différence entre <code>find</code> et <code>findOrFail</code> ?", "<p>Si la ligne n'existe pas : <code>null</code> pour <code>find</code>, réponse 404 pour <code>findOrFail</code>.</p>"]],
      quiz: [["Un joueur peut maintenant avoir plusieurs équipes. Que faut-il ?", ["Une table pivot", "Une deuxième colonne <code>equipe_id</code>", "Rien"], 0, "La relation devient N–N : <code>belongsToMany</code>."], ["Où est la clé de la relation équipe–joueurs ?", ["<code>equipes.joueur_id</code>", "<code>joueurs.equipe_id</code>", "Les deux"], 1, "Du côté « plusieurs »."], ["<code>j.equipe</code> est <code>undefined</code> dans React. Que manque-t-il ?", ["<code>with('equipe')</code>", "<code>key</code>", "<code>migrate</code>"], 0, "La relation n'a pas été chargée."]],
      cartes: [["Avant d'écrire les modèles, que dessines-tu ?", "Les <b>tables</b>, les <b>liens</b>, et qui porte la <b>clé</b>."]]
    }
  ].map(function (n) {
    n.devine = ["quelle question du sujet te semble la plus difficile ?", "<p>Commence par les autres. Tu y reviendras avec plus de temps et moins de stress.</p>"];
    n.definition = '<h4>Le sujet</h4><p>' + n.sujet + '</p><h4>Barème sur 20</h4><div class="table-wrap"><table><tr><th>Partie</th><th>Points</th></tr>' + n.bareme.map(function (b) { return '<tr><td>' + b[0] + '</td><td>' + b[1] + '</td></tr>'; }).join('') + '</table></div><p><strong>Durée conseillée : 1 heure.</strong> Les exercices sont dans « À vous d\'écrire ». Les questions de cours sont dans « Questions d\'examen ».</p>';
    n.racine = '<h4>Comment faire</h4><ol><li>Écris d\'abord <strong>sur papier</strong>, sans ouvrir les indices.</li><li>Recopie ta réponse dans l\'éditeur et clique sur Vérifier.</li><li>Compare avec la correction, puis note tes points.</li></ol><h4>Après l\'examen</h4><p>Pour chaque erreur, retourne à la notion et refais <strong>son</strong> exercice. Puis recommence l\'examen dans quelques jours.</p><p>Ce sujet est un entraînement inventé pour ce site. Le vrai examen peut avoir une autre forme.</p>';
    n.erreurs = CALL('warn', 'Rester bloqué dix minutes', '<p>Laisse un espace et passe à la suite. Trois exercices presque justes valent plus qu\'un seul parfait.</p>') + CALL('warn', 'Rendre sans relire', '<p>Cinq minutes suffisent pour trouver un <code>return</code> oublié ou un nom mal écrit.</p>');
    n.prerequis = '<a href="#ch09-01">9.1</a>';
    delete n.sujet; delete n.bareme;
    return n;
  }))
});
})();
