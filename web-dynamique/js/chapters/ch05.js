/* Chapitre 05 — Envoyer et valider des données (Laravel 13, sans React) */
(function () {
var HTTP = JR.HTTP;
var regles = H`
        public function store(Request $request)
        {
            $data = $request->validate([
                'title' => 'required|max:100',
            ]);

            return response()->json($data, 201);
        }`;
JR.registerChapter({
  id: 'ch05',
  workflow: [
    { t: 'Envoyer', d: "Un outil de test envoie des données à l'API. Pas besoin d'interface.", n: ['ch05-01'] },
    { t: 'Recevoir', d: "Laravel lit les données dans <code>$request</code>.", n: ['ch05-02'] },
    { t: 'Vérifier', d: "Des <strong>règles</strong>. Si une seule échoue : code 422.", n: ['ch05-03', 'ch05-04', 'ch05-05'] },
    { t: 'Protéger', d: "Comprendre l'attaque CSRF.", n: ['ch05-06'] },
    { t: 'Pratiquer', d: "Un sujet complet, question par question.", n: ['ch05-07'] }
  ],
  intro: H`<p>La règle du chapitre : <strong>on ne fait jamais confiance aux données qui arrivent sur le serveur</strong>.</p>
    <p>Ici, <strong>tout se fait dans Laravel</strong>. Le formulaire à l'écran viendra plus tard, au chapitre 8.</p>`,
  notions: [
  {
    id: 'ch05-01', titre: "Envoyer des données à l'API", court: 'Envoyer (POST)',
    resume: "Faire un POST sans formulaire, avec un outil de test.",
    motsCles: 'post put corps body json postman insomnia curl client http tester envoyer accept content-type',
    essentiel: ["Pour envoyer des données, on utilise <strong>POST</strong> (créer) ou <strong>PUT</strong> (modifier).", "Les données sont dans le <strong>corps</strong> de la requête, en JSON.", "Un outil comme <strong>Postman</strong> remplace le formulaire pendant qu'on construit l'API."],
    clair: "Envoyer un colis. La <strong>méthode</strong> est le service choisi, l'<strong>adresse</strong> dit où il va, et le <strong>corps</strong> est ce qu'il y a dans le carton.",
    devine: ["peut-on envoyer un <code>POST</code> en tapant l'adresse dans le navigateur ?", "<p>Non. La barre d'adresse envoie toujours un <code>GET</code>, sans corps. Il faut un outil de test.</p>"],
    carte: ['route', 'json'],
    definition: H`<p>Une requête qui envoie des données a <strong>quatre parties</strong> :</p>
      <div class="table-wrap"><table><tr><th>Partie</th><th>Exemple</th></tr><tr><td>Méthode</td><td><code>POST</code></td></tr><tr><td>Adresse</td><td><code>http://localhost:8000/api/posts</code></td></tr><tr><td>En-têtes</td><td><code>Accept: application/json</code></td></tr><tr><td>Corps</td><td><code>{ "title": "Salut" }</code></td></tr></table></div>
      <p>Un <strong>en-tête</strong> est une information sur la requête. <code>Accept: application/json</code> veut dire : « réponds-moi en JSON ».</p>
      <p>Le <strong>client</strong> est le programme qui envoie : Postman aujourd'hui, une interface plus tard. Pour Laravel, c'est pareil.</p>`,
    racine: H`<h4>Pourquoi sans formulaire ?</h4><p>On apprend une seule chose à la fois. Si l'API marche avec l'outil de test, elle marchera avec n'importe quelle interface.</p>
      <h4>Pourquoi le corps et pas l'adresse ?</h4><p>L'adresse est limitée en longueur et reste dans l'historique du navigateur. Un mot de passe ne doit jamais y apparaître.</p>`,
    schema: PIPE({ titre: 'Le voyage des données', sous: "Le client peut être n'importe quel programme.",
      b: [['r', 'Route', 'POST /posts'], ['q', '$request', '', 'data', 0.9], ['c', 'store()', 'PostController']],
      onglets: [HTTP],
      scenarios: [{ nom: 'POST avec un corps', steps: [
        ["Dans l'outil de test, on choisit <b>POST</b>, l'adresse et le corps.", null, { url: '/api/posts', page: '<em>title : Salut</em><mark>Envoyer</mark>', req: 'POST', out: ['> POST /api/posts', 'Accept: application/json', '{"title":"Salut"}'] }],
        ["La méthode et l'adresse choisissent la <b>route</b>.", 'nav>r'],
        ["Laravel lit le corps et le range dans <code>$request</code>.", 'r>q', { v: { q: 'title : Salut' } }],
        ["La méthode <code>store</code> peut utiliser la donnée.", 'q>c'],
        ["La réponse revient dans l'outil.", 'c>nav', { req: '201', page: '<b>201</b><em>title : Salut</em>', out: ['< 201 Created', '{"title":"Salut"}'] }] ] },
      { nom: 'GET par erreur', steps: [
        ["On a oublié de changer la méthode : elle est restée sur <b>GET</b>.", null, { url: '/api/posts', page: '<em>title : Salut</em><mark>Envoyer</mark>', req: 'GET', out: '> GET /api/posts' }],
        ["La seule route est un POST. L'adresse existe, mais pas avec cette méthode.", 'nav>r', { st: { r: 'bad', q: 'off', c: 'off' } }],
        ["Réponse <b>405</b>. Vérifie la méthode dans l'outil.", 'r>nav', { req: '405', page: '<big>405</big>', out: '! 405 Method Not Allowed' }] ] }] }),
    code: H`<p>La route qui reçoit :</p>${PHP('routes/api.php')`
        Route::post('/posts', [PostController::class, 'store']);
      `}<p>Dans Postman : méthode <code>POST</code>, adresse, puis <strong>Body → raw → JSON</strong> et le texte :</p>${JS('Corps de la requête')`
        { "title": "Salut" }
      `}<p>La même chose dans un terminal, avec <code>curl</code> :</p>${O`
        $ curl -X POST http://localhost:8000/api/posts -H "Accept: application/json" -H "Content-Type: application/json" -d '{"title":"Salut"}'
      `}<p><code>-X</code> : la méthode. <code>-H</code> : un en-tête. <code>-d</code> : le corps.</p>`,
    ecrire: [{ fichier: 'routes/api.php', consigne: H`<p>Écris les deux routes de <code>FilmController</code> : <strong>créer</strong> un film (<code>/films</code> → <code>store</code>) et <strong>modifier</strong> un film (<code>/films/{film}</code> → <code>update</code>).</p>`, indices: ["Créer : <code>post</code>. Modifier : <code>put</code>.", "On n'écrit pas <code>/api</code>."],
      solution: `
        Route::post('/films', [FilmController::class, 'store']);
        Route::put('/films/{film}', [FilmController::class, 'update']);`,
      attendus: [["Créer", "Route::post('/films', [FilmController::class, 'store']);", "<code>POST /films</code> vers <code>store</code>."], ["Modifier", ["Route::put('/films/{film}', [FilmController::class, 'update']);", "Route::patch('/films/{film}', [FilmController::class, 'update']);"], "<code>PUT /films/{film}</code> vers <code>update</code>."]] },
      { lang: 'js', fichier: 'Corps de la requête (JSON)', consigne: H`<p>Écris le corps JSON pour créer un film : <code>titre</code> vaut <code>Dune</code>, <code>duree</code> vaut <code>155</code> (un nombre).</p>`, indices: ["Accolades, puis des clés entre guillemets doubles."], solution: '{\n    "titre": "Dune",\n    "duree": 155\n}',
      attendus: [["Les accolades", '{ … }', "Mets le tout entre <code>{ }</code>."], ["Le titre", '"titre": "Dune"', "Écris <code>\"titre\": \"Dune\"</code>."], ["La durée, un nombre", '"duree": 155', "Écris <code>\"duree\": 155</code>, sans guillemets autour du nombre."], ["La virgule", ['"Dune",', '155,'], "Sépare les deux lignes par une virgule."]] }],
    erreurs: CALL('warn', 'Oublier Accept: application/json', H`<p>Si la validation échoue, Laravel peut répondre par une redirection au lieu du JSON.</p>`) + CALL('warn', 'Oublier de choisir JSON dans Postman', H`<p>Si le corps est envoyé comme du simple texte, <code>$request</code> reste vide. Choisis <strong>JSON</strong> dans la liste à côté de « raw ».</p>`),
    prerequis: '<a href="#ch02-02">2.2</a> <a href="#ch03-01">3.1</a>',
    bug: { titre: "On envoie un POST pour créer un avis, et on reçoit 405. Trouve la ligne.", code: H`
        use App\Http\Controllers\AvisController;
        use Illuminate\Support\Facades\Route;

        Route::get('/avis/{id}', [AvisController::class, 'show']);
        Route::get('/avis', [AvisController::class, 'store']);`, lignes: [5], indice: "Quelle méthode HTTP sert à créer ?", expl: "Il faut <code>Route::post('/avis', …)</code>." },
    examen: [["Quelles sont les quatre parties d'une requête qui envoie des données ?", "<p>La méthode, l'adresse, les en-têtes et le corps.</p>"], ["Pourquoi teste-t-on une API avec un outil comme Postman ?", "<p>Il envoie toutes les méthodes HTTP avec un corps. On vérifie l'API seule, avant de construire l'interface.</p>"]],
    quiz: [["Où sont les données d'un POST ?", ["Dans le corps de la requête", "Dans la base", "Dans <code>.env</code>"], 0, "En JSON pour notre API."], ["Quelle méthode pour modifier ?", ["<code>GET</code>", "<code>PUT</code>", "<code>DELETE</code>"], 1, "<code>PATCH</code> existe aussi."], ["Que demande <code>Accept: application/json</code> ?", ["Une réponse en JSON", "Un mot de passe", "Une page HTML"], 0, "C'est une information pour le serveur."]],
    cartes: [["Les 4 parties d'une requête ?", "<b>Méthode, adresse, en-têtes, corps.</b>"]]
  },
  {
    id: 'ch05-02', titre: 'Lire les données reçues', court: 'Lire $request',
    resume: "Retrouver dans Laravel ce que le client a envoyé.",
    motsCles: 'request input all only query has null json body donnees recues',
    essentiel: ["<code>$request-&gt;input('title')</code> lit une donnée.", "Le nom doit être <strong>exactement</strong> celui envoyé par le client.", "Une donnée absente vaut <code>null</code>, sans erreur."],
    clair: "<code>$request</code> est un <strong>colis</strong> avec des objets étiquetés. Tu demandes « l'objet étiqueté title ». Si l'étiquette est différente, tu ne trouves rien.",
    devine: ["le client envoie <code>{ titre: 'Salut' }</code>. Laravel lit <code>input('title')</code>. Résultat ?", "<p><code>null</code>. Les deux noms sont différents, et <strong>aucune erreur</strong> ne le signale.</p>"],
    carte: ['controleur'],
    definition: H`<div class="table-wrap"><table><tr><th>Écriture</th><th>Résultat</th></tr><tr><td><code>$request-&gt;input('title')</code></td><td>Une donnée, ou <code>null</code></td></tr><tr><td><code>$request-&gt;input('page', 1)</code></td><td>Une donnée, ou 1 si elle manque</td></tr><tr><td><code>$request-&gt;only(['title'])</code></td><td>Un tableau avec les clés choisies</td></tr><tr><td><code>$request-&gt;all()</code></td><td>Tout ce qui a été envoyé</td></tr></table></div>
      <p>Les données peuvent venir du <strong>corps</strong> de la requête (POST, PUT) ou de l'<strong>adresse</strong> après le <code>?</code>, comme <code>/posts?page=2</code>. <code>input</code> lit les deux.</p>`,
    racine: H`<h4>Pourquoi un objet Request ?</h4><p>Il réunit tout ce qui arrive : données, en-têtes, méthode, adresse. Laravel lit lui-même le JSON envoyé.</p><h4>Pourquoi se méfier de all() ?</h4><p>Un utilisateur peut ajouter des données que tu n'attends pas, comme <code>is_admin: true</code>. Préfère les données <strong>validées</strong>, vues dans la notion suivante.</p>`,
    schema: PIPE({ titre: 'Le nom fait tout', sous: "Compare la clé envoyée et la clé lue.",
      b: [['q', '$request', '', 'data'], ['c', 'store()', "input('title')"], ['r', 'Résultat', '']],
      onglets: [{ t: 'PostController', code: H`
        public function store(Request $request)
        {
            $title = $request->input('title');

            return ['recu' => $title];
        }` }, HTTP],
      scenarios: [{ nom: 'Même nom', steps: [
        ["Le client envoie une donnée nommée <code>title</code>.", null, { url: '/api/posts', page: '<em>title : Salut</em>', req: 'POST', out: ['> POST /api/posts', '{"title":"Salut"}'] }],
        ["Laravel la range dans <code>$request</code>.", 'nav>q', { v: { q: 'title : Salut' } }],
        ["Le contrôleur demande <code>title</code>.", 'q>c', { hl: [3] }],
        ["Il l'obtient.", 'c>r', { v: { r: '"Salut"' }, st: { r: 'ok' }, hl: [5], out: ['< 200 OK', '{"recu":"Salut"}'] }] ] },
      { nom: 'Noms différents', steps: [
        ["Le client envoie <code>titre</code>, en français.", null, { url: '/api/posts', page: '<em>title : Salut</em>', req: 'POST', out: ['> POST /api/posts', '{"titre":"Salut"}'] }],
        ["La donnée arrive bien.", 'nav>q', { v: { q: 'titre : Salut' } }],
        ["Mais le contrôleur demande <code>title</code>.", 'q>c', { hl: [3], st: { q: 'bad' } }],
        ["Il reçoit <code>null</code>. Aucun message d'erreur !", 'c>r', { v: { r: 'null' }, st: { r: 'bad' }, hl: [5], out: ['< 200 OK', '{"recu":null}'] }] ] }] }),
    code: H`${PHP('app/Http/Controllers/PostController.php')`
        public function store(Request $request)
        {
            $title = $request->input('title');        // une donnée
            $page  = $request->input('page', 1);      // avec une valeur par défaut
            $deux  = $request->only(['title', 'body']); // plusieurs, choisies

            return response()->json(['titre_recu' => $title]);
        }
      `}<p>Pour voir ce qui arrive vraiment, renvoie tout pendant tes essais : <code>return $request-&gt;all();</code></p>`,
    ecrire: [{ fichier: 'app/Http/Controllers/FilmController.php', consigne: H`<p>Le client envoie <code>{ titre: 'Dune', note: 9 }</code>. Écris la méthode <code>store</code> : lis <code>titre</code> dans <code>$titre</code>, lis <code>note</code> dans <code>$note</code> avec <strong>0 par défaut</strong>, puis renvoie les deux dans un tableau avec les mêmes clés.</p>`, indices: ["La méthode demande <code>Request $request</code>.", "La valeur par défaut est le deuxième élément de <code>input</code>."],
      solution: `
        public function store(Request $request)
        {
            $titre = $request->input('titre');
            $note = $request->input('note', 0);

            return ['titre' => $titre, 'note' => $note];
        }`,
      attendus: [["La requête injectée", 'function store(Request $request)', "Écris <code>store(Request $request)</code>."], ["Le titre lu", ["$titre = $request->input('titre');", "$titre = $request->titre;"], "Écris <code>$titre = $request-&gt;input('titre');</code>."], ["La note, avec 0 par défaut", ["$note = $request->input('note', 0);", "$note = $request->note ?? 0;", "$note = $request->input('note') ?? 0;"], "Ajoute la valeur par défaut : <code>input('note', 0)</code>."], ["Le tableau renvoyé", ["return … 'titre' => $titre, 'note' => $note", "return … 'note' => $note, 'titre' => $titre"], "Renvoie <code>['titre' =&gt; …, 'note' =&gt; …]</code>."]] }],
    erreurs: CALL('warn', 'Enregistrer $request->all()', H`<p>Tu enregistres alors tout ce que l'utilisateur a voulu envoyer. Choisis les champs, ou utilise les données validées.</p>`),
    prerequis: '<a href="#ch04-04">4.4</a> <a href="#ch05-01">5.1</a>',
    bug: { titre: "$prix vaut toujours null. Le client envoie { nom: 'Stylo', prix: 5 }. Trouve la ligne.", code: H`
        public function store(Request $request)
        {
            $nom = $request->input('nom');
            $prix = $request->input('price');

            return ['nom' => $nom, 'prix' => $prix];
        }`, lignes: [4], indice: "Compare les clés envoyées et les clés lues.", expl: "Le client envoie <code>prix</code>, pas <code>price</code>." },
    examen: [["Comment lire la donnée <code>nom</code> envoyée par le client ?", "<p><code>$request-&gt;input('nom')</code>, dans une méthode qui reçoit <code>Request $request</code>.</p>"], ["Quelle est la différence entre <code>all()</code> et <code>only([...])</code> ?", "<p><code>all()</code> renvoie tout ce qui a été envoyé. <code>only()</code> renvoie seulement les clés demandées : c'est plus sûr.</p>"]],
    quiz: [["Que renvoie <code>input('x')</code> si <code>x</code> n'a pas été envoyé ?", ["Une erreur 500", "<code>null</code>", "<code>0</code>"], 1, "Sans erreur : à surveiller."], ["Comment lire <code>page</code> avec 1 par défaut ?", ["<code>input('page', 1)</code>", "<code>input('page' = 1)</code>", "<code>input(1, 'page')</code>"], 0, "Le deuxième élément est la valeur par défaut."], ["Pourquoi éviter d'enregistrer <code>all()</code> ?", ["C'est lent", "Il peut contenir des données non prévues", "Il ne lit pas le JSON"], 1, "L'utilisateur peut ajouter ce qu'il veut."]],
    cartes: [["Lire <code>title</code> dans la requête ?", "<code>$request-&gt;input('title')</code>. Absent : <code>null</code>."]]
  },
  {
    id: 'ch05-03', titre: 'Valider avec <code>validate</code>', court: 'validate et 422',
    resume: "Des règles côté serveur. Une erreur arrête tout avec un code 422.",
    motsCles: 'validation validate regles required max min email integer between alpha bail unique 422 errors',
    essentiel: ["<code>$data = $request-&gt;validate(['title' =&gt; 'required|max:100']);</code>", "Règle non respectée : Laravel s'arrête et répond <strong>422</strong> avec les messages.", "<code>$data</code> contient <strong>seulement</strong> les champs validés."],
    clair: "Le contrôle des bagages à l'aéroport. Chaque valise doit respecter des règles. Une seule valise refusée : <strong>tu ne montes pas</strong>, et on te dit laquelle et pourquoi.",
    devine: ["le titre est vide. La ligne qui crée le post, juste après <code>validate</code>, s'exécute-t-elle ?", "<p>Non. <code>validate</code> <strong>arrête la méthode</strong>. Laravel répond 422 tout seul.</p>"],
    carte: ['controleur'],
    definition: H`<p><strong>Valider</strong>, c'est vérifier que les données respectent des règles. Les règles d'un champ sont séparées par <code>|</code>.</p>
      <div class="table-wrap"><table><tr><th>Règle</th><th>Sens</th></tr><tr><td><code>required</code></td><td>Obligatoire</td></tr><tr><td><code>string</code>, <code>integer</code></td><td>Un texte, un nombre entier</td></tr><tr><td><code>max:100</code>, <code>min:3</code></td><td>Limite. Pour un texte : des caractères. Pour un <code>integer</code> : la valeur</td></tr><tr><td><code>between:5,20</code></td><td>Entre 5 et 20</td></tr><tr><td><code>alpha</code></td><td>Des lettres seulement</td></tr><tr><td><code>email</code></td><td>Une adresse e-mail</td></tr><tr><td><code>unique:users</code></td><td>Pas déjà présent dans la table</td></tr><tr><td><code>nullable</code></td><td>Peut être vide</td></tr><tr><td><code>bail</code></td><td>S'arrêter à la première erreur du champ</td></tr></table></div>`,
    racine: H`<h4>Pourquoi côté serveur ?</h4><p>On peut appeler ton API sans passer par ton formulaire, avec Postman par exemple. Les contrôles de la page n'existent alors plus.</p><h4>Pourquoi 422 et pas 200 ?</h4><p>La demande est bien écrite, mais ses données sont refusées. Avec 422, le client sait tout de suite que ses données sont à corriger.</p>`,
    schema: PIPE({ titre: 'La barrière validate', sous: "Regarde jusqu'où va chaque titre.",
      b: [['v', 'validate', 'required|max:100'], ['s', 'La suite de store()', 'enregistrer'], ['db', 'Table posts', '', 'data', 1.1]],
      onglets: [{ t: 'PostController', code: regles }, HTTP],
      scenarios: [{ nom: 'Titre correct', steps: [
        ["Le client envoie un titre.", null, { url: '/api/posts', page: '<em>title : Salut</em>', req: 'POST', v: { db: '(vide)' }, out: ['> POST /api/posts', '{"title":"Salut"}'] }],
        ["<code>required</code> : présent. <code>max:100</code> : 5 caractères. Tout est bon.", 'nav>v', { hl: [3, 4], st: { v: 'ok' } }],
        ["La méthode continue avec <code>$data</code>.", 'v>s', { hl: [7] }],
        ["Le post est enregistré.", 's>db', { v: { db: '1 · Salut' }, st: { db: 'ok' } }],
        ["Réponse 201.", 's>nav', { req: '201', page: 'Ajouté', out: ['< 201 Created', '{"title":"Salut"}'] }] ] },
      { nom: 'Titre vide', steps: [
        ["Le client envoie un titre vide.", null, { url: '/api/posts', page: '<em>title : (vide)</em>', req: 'POST', v: { db: '(vide)' }, out: ['> POST /api/posts', '{"title":""}'] }],
        ["<code>required</code> échoue. <b>Stop.</b>", 'nav>v', { hl: [4], st: { v: 'bad', s: 'off', db: 'off' } }],
        ["Laravel répond <b>422</b> avec le champ et le message. La ligne 7 n'a jamais été exécutée.", 'v>nav', { req: '422', page: 'Titre obligatoire', out: ['! 422 Unprocessable Content', '{"message":"The title field is required.",', ' "errors":{"title":["The title field is required."]}}'] }] ] }] }),
    code: H`${PHP('app/Http/Controllers/PostController.php')`
        public function store(Request $request)
        {
            $data = $request->validate([
                'title' => 'required|string|max:100',
                'body'  => 'nullable|string',
            ]);

            // ici, les données sont sûres
            return response()->json($data, 201);
        }
      `}<p>La réponse d'erreur a toujours la même forme :</p>${JS('Réponse 422')`
        {
          "message": "The title field is required.",
          "errors": {
            "title": ["The title field is required."]
          }
        }
      `}<p>On peut écrire ses propres messages, en deuxième élément :</p>${PHP('Messages en français')`
        $request->validate(
            ['title' => 'required'],
            ['title.required' => 'Le titre est obligatoire.']
        );
      `}${CALL('info', 'Tu reçois une redirection au lieu du JSON ?', H`<p>Pour une API, Laravel doit savoir que le client veut du JSON. Avec Postman, ajoute l'en-tête <code>Accept: application/json</code>.</p>`)}`,
    ecrire: [{ fichier: 'app/Http/Controllers/ProduitController.php', consigne: H`<p>Dans <code>store</code>, valide dans <code>$data</code> :</p><ul><li><code>nom</code> : obligatoire, 50 caractères au maximum ;</li><li><code>prix</code> : obligatoire, nombre entier, au minimum 1.</li></ul><p>Puis renvoie <code>$data</code> en JSON avec le code 201.</p>`, depart: `
        public function store(Request $request)
        {

        }`, indices: ["<code>$data = $request-&gt;validate([ … ]);</code>", "Un champ par ligne : <code>'nom' =&gt; 'regle|regle'</code>.", "Nombre entier : <code>integer</code>. Au minimum : <code>min:1</code>."],
      solution: `
        public function store(Request $request)
        {
            $data = $request->validate([
                'nom' => 'required|max:50',
                'prix' => 'required|integer|min:1',
            ]);

            return response()->json($data, 201);
        }`,
      verifs: function (V, c) {
        var T = c.T, i = T.findIndex(function (t) { return t.v === 'validate'; }), a = i >= 0 && T[i + 1] && T[i + 1].v === '(' ? V.chaine([{ k: 'nom', v: 'X' }, { k: 'op', v: '::' }].concat(T.slice(i))) : null;
        var t = a && V.tableau(a.appels[0].args[0]);
        function R(k) { if (!t || !t[k]) return null; var s = V.texte(t[k]); if (s !== null) return s.split('|'); var l = V.tableau(t[k]); return l ? Object.keys(l).map(function (x) { return V.texte(l[x]); }) : null; }
        var n = R('nom'), p = R('prix'), src = T.map(function (x) { return x.k === 'str' ? "'" : x.v; }).join(' ');
        function regle(L, champ, r, txt) { return V.item(L && L.indexOf(r) >= 0, '<code>' + champ + '</code> : ' + txt, !L ? 'Ajoute le champ <code>' + champ + '</code> dans <code>validate</code>.' : 'Il manque la règle « ' + txt + ' » pour <code>' + champ + '</code>.'); }
        return [V.item(/\$data = \$request -> validate \(/.test(src), 'Le résultat de <code>validate</code> dans <code>$data</code>', 'Écris <code>$data = $request-&gt;validate([ … ]);</code>'),
          regle(n, 'nom', 'required', 'obligatoire'), regle(n, 'nom', 'max:50', '50 caractères au maximum'), regle(p, 'prix', 'required', 'obligatoire'), regle(p, 'prix', 'integer', 'nombre entier'), regle(p, 'prix', 'min:1', 'au minimum 1'),
          V.item(/return response \( \) -> json \( \$data , 201 \) ;/.test(src), 'La réponse JSON avec 201', 'Finis par <code>return response()-&gt;json($data, 201);</code>')];
      } }],
    erreurs: CALL('warn', 'Mettre des espaces dans les règles', H`<p><code>'required | max:100'</code> est faux. On écrit sans espace : <code>'required|max:100'</code>.</p>`) + CALL('warn', 'Oublier integer avec min et max', H`<p>Sans <code>integer</code> ou <code>numeric</code>, <code>max:100</code> peut compter les <strong>caractères</strong> au lieu de la valeur.</p>`),
    prerequis: '<a href="#ch05-02">5.2</a>',
    bug: { titre: "Un prix négatif est accepté. Trouve la ligne à corriger.", code: H`
        $data = $request->validate([
            'nom' => 'required|max:50',
            'prix' => 'required|integer',
            'email' => 'required|email',
        ]);`, lignes: [3], indice: "Quelle règle fixe une valeur minimale ?", expl: "Il manque une limite : <code>'required|integer|min:0'</code>." },
    examen: [["Expliquez les règles <code>bail|required|between:5,20|alpha</code>.", "<p><code>bail</code> : s'arrêter à la première erreur. <code>required</code> : obligatoire. <code>between:5,20</code> : entre 5 et 20 caractères. <code>alpha</code> : des lettres uniquement. « Ali » est donc refusé : 3 caractères.</p>"], ["Pourquoi valider côté serveur si la page valide déjà ?", "<p>Le contrôle du navigateur peut être contourné : une requête peut être envoyée sans le formulaire. Seul le serveur protège vraiment.</p>"], ["Que se passe-t-il quand la validation échoue dans une API ?", "<p>La méthode s'arrête. Laravel renvoie le code 422 avec un JSON contenant <code>message</code> et <code>errors</code>.</p>"]],
    quiz: [["« Ali » respecte-t-il <code>between:5,20</code> ?", ["Oui", "Non, trop court", "Non, trop long"], 1, "3 caractères, il en faut au moins 5."], ["Quel code reçoit le client si la validation échoue ?", ["404", "422", "500"], 1, "422 : données refusées."], ["Que contient <code>$data</code> après <code>validate</code> ?", ["Tout ce qui a été envoyé", "Seulement les champs validés", "Les erreurs"], 1, "C'est ce qui le rend sûr."]],
    cartes: [["Que fait <code>validate</code> si une règle échoue ?", "Il <b>arrête</b> la méthode et répond <b>422</b> avec les erreurs."], ["Que veut dire <code>bail</code> ?", "S'arrêter à la <b>première</b> erreur du champ."]]
  },
  {
    id: 'ch05-04', titre: 'Les règles utiles, une par une', court: 'Les règles',
    resume: "Chaque règle avec un exemple accepté et un exemple refusé.",
    motsCles: 'regles required string integer numeric boolean email unique exists max min between in date after before confirmed regex image nullable liste',
    essentiel: ["Pose trois questions : <strong>obligatoire ? quel type ? quelle limite ?</strong>", "Exemple : <code>required|integer|min:1</code>.", "<code>unique</code> et <code>exists</code> regardent <strong>dans la base</strong>."],
    clair: "Les conditions d'une inscription : nom obligatoire, âge en chiffres, 18 ans minimum, une adresse e-mail pas déjà utilisée. Chaque condition est <strong>une règle</strong>.",
    devine: ["<code>'age' =&gt; 'integer|min:18'</code>, et on n'envoie pas d'âge. Accepté ou refusé ?", "<p><strong>Accepté.</strong> Sans <code>required</code>, un champ absent n'est pas vérifié. Pense toujours à la première question.</p>"],
    carte: ['controleur'],
    definition: H`<div class="table-wrap"><table><tr><th>Règle</th><th>Accepte</th><th>Refuse</th></tr>
      <tr><td><code>required</code></td><td><code>"Ali"</code></td><td>vide ou absent</td></tr>
      <tr><td><code>string</code></td><td><code>"Ali"</code></td><td><code>25</code></td></tr>
      <tr><td><code>integer</code></td><td><code>25</code></td><td><code>2.5</code></td></tr>
      <tr><td><code>numeric</code></td><td><code>2.5</code></td><td><code>"abc"</code></td></tr>
      <tr><td><code>boolean</code></td><td><code>true</code>, <code>0</code></td><td><code>"oui"</code></td></tr>
      <tr><td><code>email</code></td><td><code>"a@b.ma"</code></td><td><code>"a.ma"</code></td></tr>
      <tr><td><code>date</code></td><td><code>"2026-05-20"</code></td><td><code>"bientôt"</code></td></tr>
      <tr><td><code>in:petit,grand</code></td><td><code>"petit"</code></td><td><code>"moyen"</code></td></tr></table></div>
      <h4>Les limites</h4>
      <div class="table-wrap"><table><tr><th>Règle</th><th>Sens</th></tr><tr><td><code>min:3</code>, <code>max:50</code></td><td>Texte : nombre de caractères. Avec <code>integer</code> ou <code>numeric</code> : la valeur</td></tr><tr><td><code>after:today</code></td><td>Une date après aujourd'hui</td></tr><tr><td><code>after:debut</code></td><td>Une date après celle du champ <code>debut</code></td></tr><tr><td><code>confirmed</code></td><td><code>password</code> doit être identique à <code>password_confirmation</code></td></tr></table></div>
      <h4>Celles qui regardent la base</h4>
      <div class="table-wrap"><table><tr><th>Règle</th><th>Sens</th></tr><tr><td><code>unique:users,email</code></td><td>Cette valeur n'est <strong>pas encore</strong> dans la table</td></tr><tr><td><code>exists:users,id</code></td><td>Cette valeur <strong>est</strong> dans la table</td></tr></table></div>`,
    racine: H`<h4>Pourquoi des règles déjà écrites ?</h4><p>Vérifier un e-mail à la main demande beaucoup de code. Laravel l'a déjà écrit et testé.</p>
      <h4>Pourquoi l'ordre obligatoire, type, limite ?</h4><p>La limite dépend du type. <code>min:18</code> sur un texte veut dire « 18 caractères ». Avec <code>integer</code>, il veut dire « au moins 18 ».</p>`,
    schema: SCENE({ titre: 'Trois questions pour un âge', sous: "Règle : required|integer|min:18", h: 400,
      objets: [{ id: 'd', x: 2, y: 34, w: 32, h: 28, t: 'age', s: 'valeur reçue' }, { id: 'a', x: 50, y: 4, w: 47, h: 18, t: 'required', s: 'présent ?' }, { id: 'b', x: 50, y: 28, w: 47, h: 18, t: 'integer', s: 'nombre entier ?' }, { id: 'c', x: 50, y: 52, w: 47, h: 18, t: 'min:18', s: 'au moins 18 ?' }, { id: 'f', x: 50, y: 77, w: 47, h: 18, t: 'Résultat' }],
      scenarios: [['20', 'ok', 'ok', 'ok'], ['"abc"', 'ok', 'bad', 'bad'], ['15', 'ok', 'ok', 'bad'], ['(rien)', 'bad', 'off', 'off']].map(function (x) {
        var bon = x[1] === 'ok' && x[2] === 'ok' && x[3] === 'ok', S = [
          ["On reçoit <code>age</code> = <b>" + x[0] + "</b>. Que vont dire les trois règles ?", null, { v: { d: x[0] }, st: { d: 'on' } }],
          [x[1] === 'ok' ? "<code>required</code> : une valeur est là." : "<code>required</code> : rien n'a été envoyé. <b>Refusé.</b> Les règles suivantes ne sont pas examinées.", 'd>a', { st: { d: '', a: x[1], b: x[1] === 'ok' ? '' : 'off', c: x[1] === 'ok' ? '' : 'off' } }]];
        if (x[1] === 'ok') {
          S.push([x[2] === 'ok' ? "<code>integer</code> : c'est un nombre entier." : "<code>integer</code> : « abc » n'est pas un nombre. <b>Refusé.</b>", 'a>b', { st: { b: x[2] } }]);
          S.push([x[3] === 'ok' ? "<code>min:18</code> : 20 est au moins 18." : x[2] === 'ok' ? "<code>min:18</code> : 15 est trop petit. <b>Refusé.</b>" : "<code>min:18</code> est aussi examiné : Laravel continue. Le champ aura <b>deux messages</b>. Avec <code>bail</code>, il s'arrêterait à la première erreur.", 'b>c', { st: { c: x[3] } }]);
        }
        S.push([bon ? "Tout est bon : la méthode continue." : "Une règle a échoué : réponse <b>422</b>.", (x[1] === 'ok' ? 'c' : 'a') + '>f', { v: { f: bon ? 'accepté' : '422' }, st: { f: bon ? 'ok' : 'bad' } }]);
        S[0][2].hl = [];
        S.slice(1, -1).forEach(function (e, k) { e[2].hl = [4 + k]; });
        S[S.length - 1][2].hl = [];
        S[S.length - 1][2].out = bon ? '< accepté' : '! 422 : ' + (x[1] !== 'ok' ? 'âge obligatoire' : x[2] !== 'ok' ? '2 messages pour age' : 'âge trop petit');
        return { nom: x[0], onglets: [{ t: 'PHP', code: "$request->validate([\n    'age' => [\n        // dans l'ordre :\n        'required',\n        'integer',\n        'min:18',\n    ],\n]);" }, HTTP], steps: S };
      }) }),
    code: H`<p>Une règle par champ, en répondant aux trois questions :</p>${PHP('Inscription')`
        $data = $request->validate([
            'nom'       => 'required|string|max:50',
            'email'     => 'required|email|unique:users,email',
            'age'       => 'required|integer|min:18',
            'taille'    => 'required|in:S,M,L',
            'naissance' => 'required|date|before:today',
            'telephone' => 'nullable|string|max:20',        // peut être vide
            'password'  => 'required|min:8|confirmed',      // + password_confirmation
        ]);
      `}<p>On peut écrire les règles dans un tableau. C'est plus lisible quand il y en a beaucoup :</p>${PHP('Même chose')`
        $request->validate([
            'age' => ['required', 'integer', 'min:18'],
        ]);
      `}<p>Et choisir ses messages, avec <code>champ.regle</code> :</p>${PHP('Messages en français')`
        $request->validate(
            ['age' => 'required|integer|min:18'],
            [
                'age.required' => "L'âge est obligatoire.",
                'age.min' => 'Il faut avoir au moins 18 ans.',
            ]
        );
      `}`,
    ecrire: [{ fichier: 'Règle 1 : un produit', consigne: H`<p>Écris la validation dans <code>$data</code> :</p><ul><li><code>nom</code> : obligatoire, texte, 60 caractères au maximum ;</li><li><code>prix</code> : obligatoire, nombre (les décimales sont permises), au minimum 0.</li></ul>`, indices: ["<code>$data = $request-&gt;validate([ … ]);</code>", "Entier : <code>integer</code>. Avec décimales : <code>numeric</code>."],
      solution: `
        $data = $request->validate([
            'nom' => 'required|string|max:60',
            'prix' => 'required|numeric|min:0',
        ]);`,
      attendus: [["La validation dans <code>$data</code>", '$data = $request->validate([…]);', "Écris <code>$data = $request-&gt;validate([ … ]);</code>."], { champ: 'nom', regles: ['required', 'string', 'max:60'] }, { champ: 'prix', regles: ['required', 'numeric', 'min:0'] }] },
      { fichier: 'Règle 2 : un compte', consigne: H`<p>Écris la validation dans <code>$data</code> :</p><ul><li><code>email</code> : obligatoire, adresse e-mail, pas déjà dans la colonne <code>email</code> de <code>clients</code> ;</li><li><code>password</code> : obligatoire, 8 caractères au minimum, confirmé ;</li><li><code>role</code> : obligatoire, seulement <code>client</code> ou <code>vendeur</code>.</li></ul>`, indices: ["Pas déjà présent : <code>unique:table,colonne</code>.", "Liste de valeurs : <code>in:a,b</code>, sans espace."],
      solution: `
        $data = $request->validate([
            'email' => 'required|email|unique:clients,email',
            'password' => 'required|min:8|confirmed',
            'role' => 'required|in:client,vendeur',
        ]);`,
      attendus: [["La validation dans <code>$data</code>", '$data = $request->validate([…]);', "Écris <code>$data = $request-&gt;validate([ … ]);</code>."], { champ: 'email', regles: ['required', 'email', ['unique:clients,email', 'unique:clients']] }, { champ: 'password', regles: ['required', 'min:8', 'confirmed'] }, { champ: 'role', regles: ['required', 'in:client,vendeur'] }] },
      { fichier: 'Règle 3 : un voyage', consigne: H`<p>Écris la validation dans <code>$data</code> :</p><ul><li><code>depart</code> : obligatoire, date, après aujourd'hui ;</li><li><code>retour</code> : obligatoire, date, après <code>depart</code> ;</li><li><code>note</code> : peut être vide, texte.</li></ul>`, indices: ["Aujourd'hui s'écrit <code>today</code>.", "Peut être vide : <code>nullable</code>."],
      solution: `
        $data = $request->validate([
            'depart' => 'required|date|after:today',
            'retour' => 'required|date|after:depart',
            'note' => 'nullable|string',
        ]);`,
      attendus: [["La validation dans <code>$data</code>", '$data = $request->validate([…]);', "Écris <code>$data = $request-&gt;validate([ … ]);</code>."], { champ: 'depart', regles: ['required', 'date', 'after:today'] }, { champ: 'retour', regles: ['required', 'date', 'after:depart'] }, { champ: 'note', regles: ['nullable', 'string'] }] }],
    erreurs: CALL('warn', 'Oublier required', H`<p><code>'age' =&gt; 'integer|min:18'</code> accepte une requête <strong>sans âge</strong>. Si la donnée est nécessaire, écris <code>required</code>.</p>`) + CALL('warn', 'Utiliser min sans type', H`<p>Pour comparer une valeur, ajoute <code>integer</code> ou <code>numeric</code>. Sinon, <code>min:18</code> peut compter les caractères.</p>`),
    prerequis: '<a href="#ch05-03">5.3</a>',
    bug: { titre: "Un prix de 12.50 est refusé. Trouve la ligne.", code: H`
        $data = $request->validate([
            'nom' => 'required|string|max:60',
            'prix' => 'required|integer|min:0',
            'stock' => 'required|integer|min:0',
        ]);`, lignes: [3], indice: "12.50 est-il un entier ?", expl: "<code>integer</code> refuse les décimales. Il faut <code>numeric</code>." },
    examen: [["Donnez les règles d'un champ <code>age</code> obligatoire, entier, entre 18 et 60.", "<p><code>required|integer|between:18,60</code>, ou <code>required|integer|min:18|max:60</code>.</p>"], ["Quelle est la différence entre <code>unique</code> et <code>exists</code> ?", "<p><code>unique</code> refuse une valeur déjà présente dans la table. <code>exists</code> refuse une valeur absente de la table.</p>"], ["À quoi sert <code>confirmed</code> ?", "<p>À vérifier qu'un champ est identique à son double, par exemple <code>password</code> et <code>password_confirmation</code>.</p>"]],
    quiz: [["Quelle règle accepte 2.5 ?", ["<code>integer</code>", "<code>numeric</code>", "<code>boolean</code>"], 1, "<code>integer</code> veut un nombre entier."], ["Un e-mail ne doit pas être utilisé deux fois. Quelle règle ?", ["<code>exists:users,email</code>", "<code>unique:users,email</code>", "<code>confirmed</code>"], 1, "Unique : pas encore dans la table."], ["Seulement S, M ou L :", ["<code>in:S,M,L</code>", "<code>max:3</code>", "<code>between:S,L</code>"], 0, "<code>in</code> donne la liste des valeurs."], ["<code>'age' =&gt; 'integer'</code>, sans âge envoyé :", ["Refusé", "Accepté", "Erreur 500"], 1, "Il manque <code>required</code>."]],
    cartes: [["Les 3 questions pour choisir les règles ?", "<b>Obligatoire ? Quel type ? Quelle limite ?</b>"], ["<code>unique</code> ou <code>exists</code> ?", "<b>unique</b> : pas encore dans la table. <b>exists</b> : déjà dans la table."]]
  },
  {
    id: 'ch05-05', titre: 'La requête de formulaire (<em>Form Request</em>)', court: 'Form Request',
    resume: "Sortir les règles du contrôleur et les ranger dans leur propre classe.",
    motsCles: 'form request make:request authorize rules validated contactrequest 403 classe',
    essentiel: ["<code>php artisan make:request PostRequest</code> crée la classe.", "<code>authorize()</code> : a-t-on le droit ? <code>rules()</code> : quelles règles ?", "On remplace <code>Request</code> par <code>PostRequest</code>. La validation se fait <strong>avant</strong> la méthode."],
    clair: "Au lieu de vérifier les billets dans la salle, on place un <strong>contrôleur de billets à l'entrée</strong>. Ceux qui sont dans la salle ont déjà un billet valable.",
    devine: ["la classe vient d'être créée et <code>authorize()</code> renvoie <code>false</code>. Que reçoit le client ?", "<p>Un <strong>403</strong>, même avec des données parfaites. Il faut mettre <code>true</code>.</p>"],
    carte: ['controleur'],
    definition: H`<p>Une <strong>requête de formulaire</strong> est une classe qui contient la validation. Elle a deux méthodes :</p><ul><li><code>authorize()</code> : renvoie <code>true</code> ou <code>false</code>. <code>false</code> donne <strong>403</strong> ;</li><li><code>rules()</code> : renvoie le tableau des règles.</li></ul><p>Dans le contrôleur, <code>$request-&gt;validated()</code> donne les données acceptées.</p>`,
    racine: H`<h4>Pourquoi une classe de plus ?</h4><p>Pour ajouter et pour modifier un post, les règles sont souvent les mêmes. Une seule classe sert aux deux méthodes. Le contrôleur reste court.</p><h4>Quand l'utiliser ?</h4><p>Deux règles et une seule méthode : <code>validate</code> suffit. Beaucoup de règles, ou les mêmes à deux endroits : une Form Request.</p>`,
    schema: PIPE({ titre: 'Deux questions avant ta méthode', sous: "Le droit, puis les règles.",
      b: [['a', 'authorize()', 'a-t-on le droit ?'], ['r', 'rules()', 'données correctes ?'], ['c', 'store(PostRequest)', 'le contrôleur']],
      scenarios: [['Tout est bon', 'true'], ['authorize à false', 'false']].map(function (x, k) {
        return { nom: x[0], onglets: [{ t: 'PostRequest', code: 'public function authorize(): bool\n{\n    return ' + x[1] + ';\n}\n\npublic function rules(): array\n{\n    return [\n        \'title\' => \'required|max:100\',\n    ];\n}' }, { t: 'PostController', code: 'public function store(PostRequest $request)\n{\n    return $request->validated();\n}' }, HTTP],
          steps: [["Le client envoie un titre correct.", null, { url: '/api/posts', page: '<em>title : Salut</em>', req: 'POST', out: ['> POST /api/posts', '{"title":"Salut"}'] }],
            [k ? "La classe vient d'être créée : <code>authorize()</code> renvoie <b>false</b>." : "Question 1 : a-t-on le droit ? <b>true</b>, on continue.", 'nav>a', { hl: [3], st: { a: k ? 'bad' : 'ok' } }]].concat(k ? [
            ["<b>403</b>. Les règles n'ont même pas été lues.", 'a>nav', { req: '403', page: '<big>403</big>', st: { a: 'bad', r: 'off', c: 'off' }, out: '! 403 This action is unauthorized.' }],
            ["Solution : écrire <code>return true;</code> à la ligne 3.", null, { hl: [3] }]] : [
            ["Question 2 : les règles sont-elles respectées ? Oui.", 'a>r', { hl: [9], st: { r: 'ok' } }],
            ["<b>Seulement maintenant</b>, la méthode s'exécute.", 'r>c', { hl: { 1: [1, 3] } }],
            ["Réponse.", 'c>nav', { req: '200', page: 'Ajouté', out: ['< 200 OK', '{"title":"Salut"}'] }]]) };
      }) }),
    code: H`${O`
        $ php artisan make:request PostRequest
      `}${PHP('app/Http/Requests/PostRequest.php')`
        <?php

        namespace App\Http\Requests;

        use Illuminate\Foundation\Http\FormRequest;

        class PostRequest extends FormRequest
        {
            public function authorize(): bool
            {
                return true;                      // tout le monde a le droit
            }

            public function rules(): array
            {
                return [
                    'title' => 'required|string|max:100',
                ];
            }
        }
      `}${PHP('app/Http/Controllers/PostController.php')`
        use App\Http\Requests\PostRequest;

        public function store(PostRequest $request)
        {
            $data = $request->validated();        // déjà vérifiées

            return response()->json($data, 201);
        }
      `}`,
    ecrire: [{ fichier: 'app/Http/Requests/ContactRequest.php', consigne: H`<p>Écris la classe <code>ContactRequest</code>. Tout le monde a le droit. Règles : <code>email</code> est obligatoire et doit être une adresse e-mail ; <code>message</code> est obligatoire, 250 caractères au maximum.</p>`, indices: ["La classe hérite de <code>FormRequest</code>.", "<code>authorize</code> doit renvoyer <code>true</code>.", "<code>rules</code> renvoie un tableau, comme celui de <code>validate</code>."],
      solution: `
        class ContactRequest extends FormRequest
        {
            public function authorize(): bool
            {
                return true;
            }

            public function rules(): array
            {
                return [
                    'email' => 'required|email',
                    'message' => 'required|max:250',
                ];
            }
        }`,
      attendus: [["La classe et l'héritage", 'class ContactRequest extends FormRequest {', "Écris <code>class ContactRequest extends FormRequest</code>."], ["<code>authorize</code> autorise tout le monde", 'function authorize() { return true; }', "La méthode <code>authorize</code> doit contenir <code>return true;</code>."], ["<code>rules</code> renvoie un tableau", 'function rules() { return [', "Écris <code>public function rules(): array</code>, avec <code>return [ … ];</code>."], ["Les règles de <code>email</code>", ["'email' => 'required|email'", "'email' => ['required', 'email']", "'email' => 'bail|required|email'"], "<code>email</code> a deux règles : obligatoire, et adresse e-mail."], ["Les règles de <code>message</code>", ["'message' => 'required|max:250'", "'message' => ['required', 'max:250']", "'message' => 'required|string|max:250'", "'message' => 'bail|required|max:250'"], "<code>message</code> a deux règles : obligatoire, et 250 au maximum."]] }],
    erreurs: CALL('warn', 'Laisser authorize à false', H`<p>C'est la valeur par défaut. Tout est refusé avec un 403, même les bonnes données.</p>`) + CALL('warn', 'Garder Request dans le contrôleur', H`<p>Avec <code>store(Request $request)</code>, tes règles ne sont <strong>jamais</strong> lues. Il faut écrire <code>store(PostRequest $request)</code>.</p>`),
    prerequis: '<a href="#ch04-04">4.4</a> <a href="#ch05-03">5.3</a>',
    bug: { titre: "Toutes les données sont acceptées, même vides. FilmRequest est pourtant correcte. Trouve la ligne.", code: H`
        use App\Http\Requests\FilmRequest;

        public function store(Request $request)
        {
            return Film::create($request->only(['titre']));
        }`, lignes: [3], indice: "Quelle classe Laravel doit-il fournir ?", expl: "Il faut demander <code>FilmRequest $request</code>. Sinon, Laravel ne lit pas ses règles." },
    examen: [["Quel est le rôle des méthodes <code>authorize</code> et <code>rules</code> ?", "<p><code>authorize</code> dit si l'utilisateur a le droit d'envoyer la requête (sinon 403). <code>rules</code> renvoie les règles de validation (sinon 422).</p>"], ["Quel est l'avantage d'une Form Request ?", "<p>Le contrôleur reste court, les règles sont rangées dans une classe et réutilisables dans plusieurs méthodes.</p>"]],
    quiz: [["Quelle commande crée une requête de formulaire ?", ["<code>make:form</code>", "<code>make:request</code>", "<code>make:rules</code>"], 1, "<code>php artisan make:request PostRequest</code>."], ["<code>authorize()</code> renvoie <code>false</code>. Quel code ?", ["403", "404", "422"], 0, "Interdit."], ["Quand la validation se fait-elle ?", ["Après la méthode du contrôleur", "Avant la méthode du contrôleur", "Dans la base"], 1, "Si elle échoue, la méthode n'est pas exécutée."]],
    cartes: [["Les deux méthodes d'une Form Request ?", "<code>authorize()</code> (le droit) et <code>rules()</code> (les règles)."]]
  },
  {
    id: 'ch05-06', titre: "L'attaque CSRF et le jeton", court: 'CSRF',
    resume: "Un faux envoi en ton nom, et pourquoi ton API n'a pas de jeton ici.",
    motsCles: 'csrf jeton token cookie session 419 attaque web api sanctum',
    essentiel: ["<strong>CSRF</strong> : un autre site envoie une requête <strong>en ton nom</strong>, grâce à ton cookie.", "Dans <code>web.php</code>, Laravel exige un <strong>jeton</strong> secret. Absent : <strong>419</strong>.", "Dans <code>api.php</code>, pas de session ni de cookie : ce jeton n'est <strong>pas demandé</strong>."],
    clair: "Quelqu'un envoie une lettre à ta banque <strong>en imitant ta signature</strong>. La banque demande donc un code secret, connu de toi seul. Sans le code, la lettre va à la poubelle.",
    devine: ["pourquoi le site piégé peut-il agir en ton nom sans connaître ton mot de passe ?", "<p>Parce que le navigateur <strong>ajoute ton cookie tout seul</strong> à la requête. La banque croit que c'est toi.</p>"],
    carte: ['middleware'],
    definition: H`<ul><li><strong>Cookie</strong> : un petit texte que le navigateur garde et renvoie automatiquement au site.</li><li><strong>Session</strong> : la mémoire du serveur sur toi. Le cookie dit quelle session est la tienne.</li><li><strong>CSRF</strong> (<em>Cross-Site Request Forgery</em>) : une fausse requête envoyée depuis un autre site.</li><li><strong>Jeton</strong> : un texte secret, différent pour chaque session.</li></ul>`,
    racine: H`<h4>Pourquoi le jeton protège ?</h4><p>Le site piégé peut faire partir ton cookie, mais il ne peut pas <strong>lire</strong> le jeton de ta page. Sa requête est donc refusée.</p><h4>Pourquoi rien dans une API sans état ?</h4><p>L'attaque utilise le cookie de session. Sans session, il n'y a rien à voler de cette façon.</p><h4>Et pour connecter les utilisateurs ?</h4><p>Avec <strong>Sanctum</strong>, on peut utiliser un jeton d'accès envoyé dans un en-tête, ou des cookies. Avec les cookies, la protection CSRF revient. C'est hors de ce chapitre.</p>`,
    schema: SCENE({ titre: 'La fausse requête', sous: "Même attaque, trois situations.", h: 400,
      objets: [{ id: 'p', type: 'nav', x: 2, y: 8, w: 40, h: 36 }, { id: 'ck', x: 2, y: 64, w: 40, h: 24, t: 'Ton navigateur', s: 'garde ton cookie' }, { id: 'f', x: 56, y: 8, w: 41, h: 26, t: 'Contrôle' }, { id: 'c', x: 56, y: 62, w: 41, h: 26, t: 'Virement', s: 'POST /virement' }, { id: 'req', type: 'tok', at: 'p' }],
      scenarios: [{ nom: 'Sans protection', onglets: [HTTP], steps: [
        ["Tu es connecté à ta banque. Tu ouvres un <b>site piégé</b> dans un autre onglet.", null, { v: { 'p.url': 'piege.com', 'p.page': '<mark>Gagne un téléphone</mark>', ck: 'cookie : toi', f: 'aucun' }, req: 'clic', st: { f: 'off' } }],
        ["Son bouton cache un envoi vers ta banque.", 'p>ck', { req: 'POST', out: ['> POST banque.ma/virement', 'vers=voleur'] }],
        ["Ton navigateur ajoute <b>ton cookie</b> tout seul. La banque croit que c'est toi.", 'ck>c', { st: { c: 'bad', req: 'bad' }, out: ['Cookie: session=toi', '! 200 Virement effectué'] }] ] },
      { nom: 'web.php + jeton', onglets: [HTTP], steps: [
        ["Même piège, mais la banque utilise le jeton de Laravel.", null, { v: { 'p.url': 'piege.com', 'p.page': '<mark>Gagne un téléphone</mark>', ck: 'cookie : toi', f: 'jeton exigé' }, req: 'POST', out: ['> POST banque.ma/virement', 'vers=voleur'] }],
        ["Le cookie part toujours.", 'p>ck', { out: 'Cookie: session=toi' }],
        ["Laravel cherche le <b>jeton</b>. Le site piégé ne le connaît pas.", 'ck>f', { st: { f: 'bad' } }],
        ["<b>419</b>. Le virement n'est pas fait.", 'f>p', { req: '419', st: { p: '', c: 'off' }, out: '! 419 Page Expired' }] ] },
      { nom: 'api.php', onglets: [HTTP], steps: [
        ["Ici, la banque a une API <b>sans session</b>.", null, { v: { 'p.url': 'piege.com', 'p.page': '<mark>Gagne un téléphone</mark>', ck: 'aucun cookie de session', f: 'qui es-tu ?' }, req: 'POST', out: ['> POST banque.ma/api/virement', 'vers=voleur'] }],
        ["Aucun cookie ne dit que c'est toi.", 'p>ck'],
        ["Une route protégée demande un <b>jeton d'accès</b>, que le client envoie lui-même. Le site piégé ne l'a pas.", 'ck>f', { st: { f: 'bad' } }],
        ["<b>401</b> : non connecté. L'attaque ne marche pas.", 'f>p', { req: '401', st: { p: '', c: 'off' }, out: '! 401 Unauthorized' }] ] }] }),
    code: H`<p>Avec ton API, tu n'as <strong>rien à écrire</strong> :</p>${JS('Corps envoyé à POST /api/posts')`
        { "title": "Salut" }
      `}<p>Pour comprendre le cours : dans un site classique, le formulaire HTML contient le jeton dans un champ caché. Laravel compare les deux.</p>${PHP('Où est la différence ?')`
        // routes/web.php : session + jeton CSRF vérifié
        Route::post('/contact', [ContactController::class, 'store']);

        // routes/api.php : sans session, sans jeton CSRF
        Route::post('/contact', [ContactController::class, 'store']);
      `}${CALL('version', 'Le nom de la classe change', H`<p>Le middleware s'appelait <code>VerifyCsrfToken</code>. Dans Laravel 13, il s'appelle <code>PreventRequestForgery</code>. Le rôle est le même.</p>`)}`,
    ecrire: [{ fichier: 'routes/api.php', consigne: H`<p>Le client reçoit <strong>419</strong> en envoyant un message, car la route est dans <code>web.php</code>. Écris la bonne route pour <code>routes/api.php</code> : <code>POST /messages</code> → méthode <code>store</code> de <code>MessageController</code>.</p>`, indices: ["L'écriture de la route est la même dans les deux fichiers.", "N'écris pas <code>/api</code> : Laravel l'ajoute."], solution: "Route::post('/messages', [MessageController::class, 'store']);",
      attendus: [["La route <code>POST /messages</code>", "Route::post('/messages',", "Écris une route <code>post</code> pour <code>/messages</code>, sans <code>/api</code>."], ["Le contrôleur et la méthode", "[MessageController::class, 'store']);", "L'action est <code>[MessageController::class, 'store']</code>, puis <code>);</code>."]], note: H`<p>L'adresse à appeler devient <code>/api/messages</code>.</p>` }],
    erreurs: CALL('warn', 'Recevoir 419 depuis Postman', H`<p>Ta route est sûrement dans <code>web.php</code>. Déplace-la dans <code>api.php</code>.</p>`) + CALL('warn', 'Croire que « pas de jeton CSRF » veut dire « protégé »', H`<p>Une route d'API sans contrôle est ouverte à tous. Pour la réserver aux utilisateurs connectés, il faut un middleware d'authentification.</p>`),
    prerequis: '<a href="#ch03-01">3.1</a> <a href="#ch04-05">4.5</a>',
    bug: { titre: "POST /api/avis répond 419. Trouve la ligne à déplacer dans api.php.", code: H`
        // routes/web.php
        Route::get('/', function () {
            return view('welcome');
        });
        Route::post('/api/avis', [AvisController::class, 'store']);`, lignes: [5], indice: "Dans quel fichier le jeton est-il exigé ?", expl: "Cette route est dans <code>web.php</code>, donc le jeton est vérifié. Dans <code>api.php</code>, elle s'écrit <code>Route::post('/avis', …)</code>." },
    examen: [["Expliquez l'attaque CSRF et la protection de Laravel.", "<p>Un site piégé fait envoyer une requête par le navigateur de la victime. Le cookie de session part automatiquement, donc le serveur croit que c'est elle. Laravel exige un jeton secret lié à la session. L'autre site ne le connaît pas : la requête est refusée avec le code 419.</p>"], ["Pourquoi les routes de <code>api.php</code> n'utilisent-elles pas ce jeton ?", "<p>Elles sont sans état : pas de session ni de cookie de session. L'attaque CSRF s'appuie sur ce cookie.</p>"]],
    quiz: [["Que veut dire le code 419 dans Laravel ?", ["Page introuvable", "Jeton CSRF absent ou expiré", "Données invalides"], 1, "Souvent : la route est dans <code>web.php</code>."], ["Que vole l'attaque CSRF ?", ["Ton mot de passe", "Rien : elle utilise ta session ouverte", "Ta base de données"], 1, "Le cookie part tout seul avec la requête."], ["Où le jeton CSRF est-il vérifié par défaut ?", ["<code>routes/web.php</code>", "<code>routes/api.php</code>", "Partout"], 0, "Le groupe <code>api</code> n'a pas ce contrôle."]],
    cartes: [["Que veut dire 419 ?", "Jeton <b>CSRF</b> absent ou expiré. Pour une API : la route est sans doute dans <code>web.php</code>."]]
  },
  JR.pratique({
    id: 'ch05-07', titre: 'Exercice complet : réserver une chambre', court: 'Exercice : réservation',
    resume: "Un sujet, quatre questions : route, validation, Form Request, messages.",
    motsCles: 'exercice pratique complet validation reservation chambre hotel form request sujet questions',
    clair: "Un vrai sujet, comme à l'examen. Tu reçois un énoncé, et tu écris les fichiers <strong>un par un</strong>.",
    devine: ["quelles colonnes de la réservation sont envoyées par le client ?", "<p>Toutes, sauf <code>id</code> et les dates automatiques : Laravel les remplit.</p>"],
    carte: ['route', 'controleur', 'json'],
    sujet: H`<p>Un petit hôtel reçoit des <strong>réservations</strong> par son API. Il n'y a pas d'écran : on teste avec Postman. Dans ce chapitre, on <strong>vérifie</strong> seulement les données. L'enregistrement dans la base est au chapitre 6.</p>`,
    tables: 'reservations(id, nom, email, arrivee, depart, personnes)',
    questions: ["Écrire la route qui reçoit une réservation.", "Écrire <code>store</code> avec la validation.", "Déplacer les règles dans <code>ReservationRequest</code>.", "Utiliser cette classe dans le contrôleur."],
    schema: PIPE({ titre: 'Le sujet en image', sous: "Chaque question correspond à une boîte.",
      b: [['r', 'Question 1', 'la route'], ['v', 'Questions 2 et 3', 'les règles'], ['c', 'Question 4', 'store()']],
      onglets: [HTTP],
      scenarios: [{ nom: 'Bonne réservation', steps: [
        ["Une réservation arrive.", null, { url: '/api/reservations', page: '<em>nom : Sara</em><em>personnes : 2</em>', req: 'POST', out: ['> POST /api/reservations', '{"nom":"Sara","personnes":2, …}'] }],
        ["<b>Question 1</b> : la route la reçoit.", 'nav>r'], ["<b>Questions 2 et 3</b> : les règles acceptent.", 'r>v', { st: { v: 'ok' } }], ["<b>Question 4</b> : la méthode a des données sûres.", 'v>c'],
        ["Réponse 201.", 'c>nav', { req: '201', page: '<b>201</b>', out: '< 201 Created' }] ] },
      { nom: '0 personne', steps: [
        ["Cette fois, <code>personnes</code> vaut 0.", null, { url: '/api/reservations', page: '<em>nom : Sara</em><em>personnes : 0</em>', req: 'POST', out: ['> POST /api/reservations', '{"nom":"Sara","personnes":0, …}'] }],
        ["La route est bonne.", 'nav>r'], ["<code>min:1</code> refuse.", 'r>v', { st: { v: 'bad', c: 'off' } }],
        ["Réponse 422 : le client sait quel champ corriger.", 'v>nav', { req: '422', page: '<b>422</b>', out: ['! 422', '{"errors":{"personnes":["…"]}}'] }] ] }] }),
    code: H`<p>Pas de correction ici : seulement les <strong>formes</strong> dont tu as besoin.</p>${PHP('Rappel')`
        Route::post('/adresse', [NomController::class, 'store']);

        $data = $request->validate(['champ' => 'regle|regle']);

        return response()->json($data, 201);
      `}<p>Et la commande de la question 3 :</p>${O`
        $ php artisan make:request ReservationRequest
      `}`,
    ecrire: [{ fichier: 'Question 1 · routes/api.php', consigne: H`<p><strong>Question 1.</strong> Écris la route <code>POST /reservations</code> vers la méthode <code>store</code> de <code>ReservationController</code>.</p>`, indices: ["Deux éléments entre crochets : la classe, puis la méthode."], solution: "Route::post('/reservations', [ReservationController::class, 'store']);",
      attendus: [["La méthode et l'adresse", "Route::post('/reservations',", "Commence par <code>Route::post('/reservations', …)</code>."], ["L'action", "[ReservationController::class, 'store']);", "L'action est <code>[ReservationController::class, 'store']</code>, puis <code>);</code>."]] },
      { fichier: 'Question 2 · ReservationController.php', consigne: H`<p><strong>Question 2.</strong> Écris <code>store</code>. Tous les champs sont obligatoires :</p><ul><li><code>nom</code> : texte, 80 caractères au maximum ;</li><li><code>email</code> : adresse e-mail ;</li><li><code>arrivee</code> : date, après aujourd'hui ;</li><li><code>depart</code> : date, après <code>arrivee</code> ;</li><li><code>personnes</code> : entier, entre 1 et 4.</li></ul><p>Renvoie les données validées avec le code 201.</p>`, indices: ["Pour chaque champ : obligatoire ? type ? limite ?", "Entre 1 et 4 : <code>between:1,4</code>."],
      solution: `
        public function store(Request $request)
        {
            $data = $request->validate([
                'nom' => 'required|string|max:80',
                'email' => 'required|email',
                'arrivee' => 'required|date|after:today',
                'depart' => 'required|date|after:arrivee',
                'personnes' => 'required|integer|between:1,4',
            ]);

            return response()->json($data, 201);
        }`,
      attendus: [["La méthode <code>store</code>", 'public function store(Request $request) {', "Écris <code>public function store(Request $request)</code>."], ["Le résultat de <code>validate</code> gardé", '$_d = $request->validate([…]);', "Écris <code>$data = $request-&gt;validate([ … ]);</code>."], { champ: 'nom', regles: ['required', 'string', 'max:80'] }, { champ: 'email', regles: ['required', 'email'] }, { champ: 'arrivee', regles: ['required', 'date', 'after:today'] }, { champ: 'depart', regles: ['required', 'date', 'after:arrivee'] }, { champ: 'personnes', regles: ['required', 'integer', ['between:1,4', 'min:1&max:4']] }, ["La réponse 201", ['$_d = $request->validate(…); … return response()->json($_d, 201);', '$_d = $request->validate(…); … return response()->json([…], 201);'], "Finis par <code>return response()-&gt;json($data, 201);</code>."]], note: H`<p><code>min:1|max:4</code> est aussi juste que <code>between:1,4</code>.</p>` },
      { fichier: 'Question 3 · ReservationRequest.php', consigne: H`<p><strong>Question 3.</strong> Écris la classe <code>ReservationRequest</code>. Tout le monde a le droit. Pour ne pas tout recopier, mets seulement les règles de <code>nom</code> et <code>personnes</code>.</p>`, indices: ["La classe hérite de <code>FormRequest</code>.", "Deux méthodes : <code>authorize</code> et <code>rules</code>."],
      solution: `
        class ReservationRequest extends FormRequest
        {
            public function authorize(): bool
            {
                return true;
            }

            public function rules(): array
            {
                return [
                    'nom' => 'required|string|max:80',
                    'personnes' => 'required|integer|between:1,4',
                ];
            }
        }`,
      attendus: [["La classe", 'class ReservationRequest extends FormRequest {', "Écris <code>class ReservationRequest extends FormRequest</code>."], ["Le droit", 'public function authorize() { return true; }', "<code>authorize</code> doit renvoyer <code>true</code>."], ["Les règles dans <code>rules</code>", 'public function rules() { return [', "Écris <code>rules()</code> avec <code>return [ … ];</code>."], { champ: 'nom', regles: ['required', 'string', 'max:80'] }, { champ: 'personnes', regles: ['required', 'integer', ['between:1,4', 'min:1&max:4']] }] },
      { fichier: 'Question 4 · ReservationController.php', consigne: H`<p><strong>Question 4.</strong> Réécris <code>store</code> avec <code>ReservationRequest</code>. Récupère les données validées, puis renvoie-les avec le code 201.</p>`, indices: ["Change le type entre les parenthèses.", "Les données acceptées : <code>$request-&gt;validated()</code>."],
      solution: `
        public function store(ReservationRequest $request)
        {
            $data = $request->validated();

            return response()->json($data, 201);
        }`,
      attendus: [["La bonne classe", 'public function store(ReservationRequest $request) {', "Écris <code>store(ReservationRequest $request)</code>."], ["Les données validées et le code 201", ['$_d = $request->validated(); … return response()->json($_d, 201);', 'return response()->json($request->validated(), 201);'], "Utilise <code>$request-&gt;validated()</code>, puis réponds avec <code>201</code>."]] }],
    erreurs: CALL('warn', 'Oublier la limite', H`<p>Avec <code>required|integer</code>, une réservation pour <strong>-3 personnes</strong> est acceptée.</p>`) + CALL('warn', 'Comparer les dates à la main', H`<p>Pas besoin d'un <code>if</code> : <code>after:arrivee</code> compare déjà les deux champs.</p>`),
    prerequis: '<a href="#ch05-03">5.3</a> <a href="#ch05-04">5.4</a> <a href="#ch05-05">5.5</a>',
    bug: { titre: "Un départ avant l'arrivée est accepté. Trouve la ligne.", code: H`
        $data = $request->validate([
            'nom' => 'required|string|max:80',
            'arrivee' => 'required|date|after:today',
            'depart' => 'required|date|after:today',
        ]);`, lignes: [4], indice: "Avec quoi faut-il comparer le départ ?", expl: "Le départ doit être après l'arrivée : <code>after:arrivee</code>." },
    examen: [["Écrivez les règles d'un champ <code>note</code> obligatoire, entier, entre 0 et 20.", "<p><code>'note' =&gt; 'required|integer|between:0,20'</code></p>"], ["Donnez les deux codes possibles si une Form Request refuse, et leur cause.", "<p>403 : <code>authorize()</code> renvoie <code>false</code>. 422 : une règle de <code>rules()</code> n'est pas respectée.</p>"]],
    quiz: [["<code>personnes</code> vaut 5 avec <code>between:1,4</code>. Quel code ?", ["201", "403", "422"], 2, "La règle échoue."], ["Quelle règle compare <code>depart</code> à <code>arrivee</code> ?", ["<code>after:arrivee</code>", "<code>min:arrivee</code>", "<code>in:arrivee</code>"], 0, "On donne le nom de l'autre champ."], ["Que renvoie <code>$request-&gt;validated()</code> ?", ["Les erreurs", "Les données acceptées", "<code>true</code>"], 1, "Seulement les champs qui ont des règles."]],
    cartes: [["Par quoi commencer devant un sujet de validation ?", "Une ligne par champ : <b>obligatoire, type, limite</b>."]]
  })
  ]
});
})();
