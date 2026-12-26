/* ==========================================================================
   Chapitre 02 — les schémas animés (format SCENE : voir js/widgets.js)
   Un schéma par notion, avec plusieurs scénarios à comparer.
   ========================================================================== */
(function () {
  'use strict';
  var S = JR.schemas, HTTP = { t: 'Échange HTTP', http: true };
  var attend = '<em>en attente…</em>', err = function (c, t) { return '<big>' + c + '</big>' + t; };
  function nav(x, y, w, h) { return { id: 'nav', type: 'nav', x: x, y: y, w: w, h: h }; }
  function req(at) { return { id: 'req', type: 'tok', at: at || 'nav' }; }

  /* ------------------------------------------------ 2.1 trajet d'une requête */
  var bonjour = [{ t: 'routes/web.php', code: H`
      use Illuminate\Support\Facades\Route;

      Route::get('/bonjour', function () {
          return ['message' => 'Bienvenue'];
      });
    ` }, HTTP];
  S['ch02-01'] = SCENE({
    titre: 'Le voyage d\'une requête', sous: 'Suis la capsule : elle part du navigateur et revient avec la réponse.', h: 420,
    objets: [nav(3, 24, 39, 48), { id: 'srv', type: 'zone', x: 49, y: 3, w: 48, h: 94, t: 'Serveur · Laravel' },
      { id: 'index', x: 53, y: 11, w: 40, h: 16, t: 'Entrée', s: 'public/index.php' },
      { id: 'rout', x: 53, y: 38, w: 40, h: 16, t: 'Routeur', s: 'routes/web.php' },
      { id: 'vue', x: 53, y: 65, w: 40, h: 18, t: 'Action', s: 'function () { … }' }, req()],
    liens: ['nav>index', 'index>rout', 'rout>vue', 'vue>nav'], onglets: bonjour,
    scenarios: [{ nom: 'La page existe', steps: [
      { v: { 'nav.url': '/bonjour', 'nav.page': attend, req: 'GET' }, st: { req: 'on' }, note: 'Le visiteur tape <code>/bonjour</code>. Le navigateur prépare une <b>requête</b> : la méthode <code>GET</code> et l\'adresse.', out: ['> GET /bonjour'] },
      { pos: { req: 'index' }, st: { index: 'on' }, on: ['nav>index'], note: 'Toutes les requêtes entrent par <code>public/index.php</code>. Ce fichier <b>démarre Laravel</b>.' },
      { pos: { req: 'rout' }, st: { index: '', rout: 'on' }, on: ['index>rout'], hl: { 0: [3] }, note: 'Le <b>routeur</b> compare la méthode et l\'adresse avec les routes. Celle-ci correspond.' },
      { pos: { req: 'vue' }, st: { rout: 'ok', vue: 'on' }, on: ['rout>vue'], hl: { 0: [4] }, note: 'La fonction de la route s\'exécute. Elle prépare les <b>données</b> à renvoyer.' },
      { pos: { req: 'nav' }, v: { req: '200' }, st: { vue: 'ok', req: 'ok' }, on: ['vue>nav'], out: ['< 200 OK', 'Content-Type: application/json', '{"message":"Bienvenue"}'], note: 'La <b>réponse</b> repart avec le code <b>200</b> : tout va bien.' },
      { v: { 'nav.page': '<big>Bienvenue</big>' }, st: { nav: 'ok' }, note: 'Les données sont arrivées. Avec React, c\'est lui qui les met en page. Le voyage est fini.' }
    ] }, { nom: 'La page n\'existe pas', steps: [
      { v: { 'nav.url': '/bidule', 'nav.page': attend, req: 'GET' }, st: { req: 'on' }, out: ['> GET /bidule'], note: 'Cette fois, le visiteur demande <code>/bidule</code>.' },
      { pos: { req: 'index' }, st: { index: 'on' }, on: ['nav>index'], note: 'Même entrée : <code>public/index.php</code> démarre Laravel.' },
      { pos: { req: 'rout' }, st: { index: '', rout: 'on' }, on: ['index>rout'], hl: { 0: [3] }, note: 'Le routeur cherche <code>/bidule</code>. Il ne trouve que <code>/bonjour</code>.' },
      { st: { rout: 'bad', req: 'bad', vue: 'off' }, v: { req: '404' }, note: 'Aucune route ne correspond. L\'action n\'est <b>jamais</b> atteinte.' },
      { pos: { req: 'nav' }, v: { 'nav.page': err(404, 'Page introuvable') }, st: { nav: 'bad' }, out: ['! 404 Not Found'], note: 'Le navigateur reçoit le code <b>404</b> : page introuvable.' }
    ] }]
  });

  /* ------------------------------------------------ 2.2 méthodes HTTP */
  var p1 = '1 · Salut', p2 = '2 · Cours', p3 = '3 · Exam';
  function lignes() { return Array.prototype.join.call(arguments, '<br>'); }
  var rt = function (id, y, t, s) { return { id: id, x: 40, y: y, w: 26, h: 15, t: t, s: s }; };
  S['ch02-02'] = SCENE({
    titre: 'Une méthode, une intention', sous: 'Choisis une méthode et regarde ce qui change dans la base.', h: 420,
    objets: [nav(3, 28, 29, 42), { id: 'z', type: 'zone', x: 36.5, y: 3, w: 33, h: 94, t: 'Routes' },
      rt('get', 11, 'get', '/posts'), rt('post', 32, 'post', '/posts'), rt('put', 53, 'put', '/posts/{id}'), rt('del', 74, 'delete', '/posts/{id}'),
      { id: 'db', type: 'data', x: 74, y: 17, w: 25, h: 64, t: 'Posts' }, req()],
    liens: ['nav>get', 'nav>post', 'nav>put', 'nav>del', 'get>db', 'post>db', 'put>db', 'del>db'],
    onglets: [{ t: 'routes/web.php', code: H`
      Route::get('/posts', function () {
          // lire la liste
      });
      Route::post('/posts', function () {
          // créer un post
      });
      Route::put('/posts/{id}', function ($id) {
          // remplacer le post
      });
      Route::delete('/posts/{id}', function ($id) {
          // supprimer le post
      });
    ` }, HTTP],
    scenarios: [{ nom: 'GET', steps: [
      { v: { 'nav.url': '/posts', 'nav.page': attend, req: 'GET', db: lignes(p1, p2) }, st: { req: 'on' }, out: ['> GET /posts'], note: 'On veut <b>lire</b> la liste. La base contient deux posts.' },
      { pos: { req: 'get' }, st: { get: 'on', post: 'off', put: 'off', del: 'off' }, on: ['nav>get'], hl: { 0: [1] }, note: 'La route <code>get</code> correspond : même méthode, même adresse.' },
      { pos: { req: 'db' }, st: { db: 'on' }, on: ['get>db'], hl: { 0: [2] }, note: 'Le code lit les posts. Il ne change <b>rien</b>.' },
      { pos: { req: 'nav' }, st: { req: 'ok', nav: 'ok', db: '' }, v: { req: '200', 'nav.page': lignes(p1, p2) }, out: ['< 200 OK'], note: 'La liste s\'affiche. La base est identique : <code>GET</code> lit sans modifier.' }
    ] }, { nom: 'POST ×2', steps: [
      { v: { 'nav.url': '/posts', 'nav.page': '<em>titre : Exam</em><mark>Ajouter</mark>', req: 'POST', db: lignes(p1, p2) }, st: { req: 'on' }, out: ['> POST /posts', 'titre=Exam'], note: 'On veut <b>créer</b> un post. L\'adresse ne contient pas de numéro : le serveur le choisira.' },
      { pos: { req: 'post' }, st: { post: 'on', get: 'off', put: 'off', del: 'off' }, on: ['nav>post'], hl: { 0: [4] }, note: 'Même adresse que la liste, mais la méthode est <code>POST</code> : c\'est cette route qui répond.' },
      { pos: { req: 'db' }, v: { db: lignes(p1, p2, p3) }, st: { db: 'ok' }, on: ['post>db'], hl: { 0: [5] }, note: 'Un nouveau post est créé. Il reçoit le numéro <b>3</b>.' },
      { pos: { req: 'nav' }, st: { db: '' }, out: ['> POST /posts', 'titre=Exam'], note: 'Le visiteur clique une deuxième fois : la <b>même</b> requête repart.' },
      { pos: { req: 'db' }, v: { db: lignes(p1, p2, p3, '<u>4 · Exam</u>') }, st: { db: 'bad', req: 'bad' }, on: ['nav>post', 'post>db'], hl: { 0: [5] }, note: 'Un <b>doublon</b> apparaît. <code>POST</code> n\'est <b>pas idempotent</b> : répéter change le résultat.' }
    ] }, { nom: 'PUT ×2', steps: [
      { v: { 'nav.url': '/posts/2', 'nav.page': '<em>titre : Projet</em><mark>Modifier</mark>', req: 'PUT', db: lignes(p1, p2) }, st: { req: 'on' }, out: ['> PUT /posts/2', 'titre=Projet'], note: 'On veut <b>remplacer</b> le post 2. Son numéro est dans l\'adresse.' },
      { pos: { req: 'put' }, st: { put: 'on', get: 'off', post: 'off', del: 'off' }, on: ['nav>put'], hl: { 0: [7] }, note: 'La route <code>put</code> correspond. <code>{id}</code> vaut <code>2</code>.' },
      { pos: { req: 'db' }, v: { db: lignes(p1, '2 · Projet') }, st: { db: 'ok' }, on: ['put>db'], hl: { 0: [8] }, note: 'Le post 2 est remplacé. Il y a toujours <b>deux</b> posts.' },
      { pos: { req: 'nav' }, st: { db: '' }, out: ['> PUT /posts/2', 'titre=Projet'], note: 'La même requête repart une deuxième fois, par exemple après une coupure.' },
      { pos: { req: 'db' }, st: { db: 'ok', req: 'ok' }, on: ['nav>put', 'put>db'], hl: { 0: [8] }, note: 'Le résultat est <b>identique</b>. <code>PUT</code> est <b>idempotent</b> : répéter ne change rien de plus.' }
    ] }, { nom: 'DELETE', steps: [
      { v: { 'nav.url': '/posts/1', 'nav.page': '<mark>Supprimer</mark>', req: 'DELETE', db: lignes(p1, p2) }, st: { req: 'on' }, out: ['> DELETE /posts/1'], note: 'On veut <b>supprimer</b> le post 1. Son numéro est dans l\'adresse.' },
      { pos: { req: 'del' }, st: { del: 'on', get: 'off', post: 'off', put: 'off' }, on: ['nav>del'], hl: { 0: [10] }, note: 'La route <code>delete</code> correspond.' },
      { pos: { req: 'db' }, v: { db: p2 }, st: { db: 'ok', req: 'ok' }, on: ['del>db'], hl: { 0: [11] }, note: 'Le post 1 disparaît de la base.' }
    ] }, { nom: 'Erreur 405', steps: [
      { v: { 'nav.url': '/posts', 'nav.page': attend, req: 'DELETE', db: lignes(p1, p2) }, st: { req: 'on' }, out: ['> DELETE /posts'], note: 'On envoie <code>DELETE</code> vers <code>/posts</code>, <b>sans numéro</b>.' },
      { pos: { req: 'get' }, st: { get: 'bad' }, on: ['nav>get'], hl: { 0: [1] }, note: 'L\'adresse <code>/posts</code> est connue, mais ici la méthode est <code>get</code>.' },
      { pos: { req: 'post' }, st: { post: 'bad' }, on: ['nav>post'], hl: { 0: [4] }, note: 'Ici, c\'est <code>post</code>. Toujours pas <code>delete</code>.' },
      { pos: { req: 'del' }, st: { put: 'off', del: 'bad' }, on: ['nav>del'], hl: { 0: [10] }, note: 'Cette route accepte <code>delete</code>, mais son adresse demande un numéro.' },
      { pos: { req: 'nav' }, v: { req: '405', 'nav.page': err(405, 'Méthode non autorisée') }, st: { req: 'bad', nav: 'bad' }, out: ['! 405 Method Not Allowed'], note: 'Réponse <b>405</b> : l\'adresse existe, mais <b>pas avec cette méthode</b>. La base n\'a pas bougé.' }
    ] }]
  });

  /* ------------------------------------------------ 2.3 première route */
  var accueil = [{ t: 'routes/web.php', code: H`
      Route::get('/', function () {
          return "Je suis la page d'accueil !";
      });
    ` }, HTTP];
  S['ch02-03'] = SCENE({
    titre: 'Une route = deux questions, une action', sous: 'La méthode est-elle bonne ? L\'adresse est-elle bonne ? Alors l\'action s\'exécute.', h: 400,
    objets: [nav(3, 24, 38, 46), { id: 'z', type: 'zone', x: 48, y: 3, w: 49, h: 94, t: 'La route' },
      { id: 'm', x: 53, y: 11, w: 39, h: 17, t: '1. Méthode ?', s: 'get' }, { id: 'a', x: 53, y: 39, w: 39, h: 17, t: '2. Adresse ?', s: '\'/\'' },
      { id: 'f', x: 53, y: 67, w: 39, h: 19, t: '3. Action' }, req()],
    liens: ['nav>m', 'm>a', 'a>f', 'f>nav'], onglets: accueil,
    scenarios: [{ nom: 'GET /', steps: [
      { v: { 'nav.url': '/', 'nav.page': attend, req: 'GET /', f: 'return "…"' }, st: { req: 'on' }, out: ['> GET /'], note: 'Le visiteur ouvre le site. L\'adresse <code>/</code> est la page d\'accueil.' },
      { pos: { req: 'm' }, st: { m: 'ok' }, on: ['nav>m'], hl: { 0: [1] }, note: '<b>Question 1</b> : la méthode est-elle <code>get</code> ? Oui.' },
      { pos: { req: 'a' }, st: { a: 'ok' }, on: ['m>a'], hl: { 0: [1] }, note: '<b>Question 2</b> : l\'adresse est-elle <code>/</code> ? Oui.' },
      { pos: { req: 'f' }, st: { f: 'on' }, on: ['a>f'], hl: { 0: [2] }, note: 'Deux oui : la fonction s\'exécute. Le texte après <code>return</code> devient la réponse.' },
      { pos: { req: 'nav' }, v: { req: '200', 'nav.page': 'Je suis la page d\'accueil !' }, st: { req: 'ok', f: 'ok', nav: 'ok' }, on: ['f>nav'], out: ['< 200 OK', 'Je suis la page d\'accueil !'], note: 'La réponse arrive avec le code <b>200</b>.' }
    ] }, { nom: 'GET /menu', steps: [
      { v: { 'nav.url': '/menu', 'nav.page': attend, req: 'GET /menu', f: 'return "…"' }, st: { req: 'on' }, out: ['> GET /menu'], note: 'Le visiteur demande <code>/menu</code>.' },
      { pos: { req: 'm' }, st: { m: 'ok' }, on: ['nav>m'], hl: { 0: [1] }, note: 'Question 1 : la méthode est <code>get</code>. Oui.' },
      { pos: { req: 'a' }, st: { a: 'bad', req: 'bad', f: 'off' }, on: ['m>a'], hl: { 0: [1] }, note: 'Question 2 : <code>/menu</code> est-il égal à <code>/</code> ? <b>Non</b>. L\'action ne s\'exécute pas.' },
      { pos: { req: 'nav' }, v: { req: '404', 'nav.page': err(404, 'Page introuvable') }, st: { nav: 'bad' }, out: ['! 404 Not Found'], note: 'Aucune autre route : réponse <b>404</b>.' }
    ] }, { nom: 'Sans return', onglets: [{ t: 'routes/web.php', code: H`
      Route::get('/', function () {
          "Je suis la page d'accueil !";
      });
    ` }, HTTP], steps: [
      { v: { 'nav.url': '/', 'nav.page': attend, req: 'GET /', f: '"…" (sans return)' }, st: { req: 'on' }, out: ['> GET /'], hl: { 0: [2] }, note: 'Même route, mais on a <b>oublié</b> <code>return</code>. Regarde la ligne 2.' },
      { pos: { req: 'a' }, st: { m: 'ok', a: 'ok' }, on: ['nav>m', 'm>a'], hl: { 0: [1] }, note: 'Méthode et adresse sont bonnes : deux oui.' },
      { pos: { req: 'f' }, st: { f: 'bad' }, on: ['a>f'], hl: { 0: [2] }, note: 'La fonction s\'exécute, mais elle ne <b>donne rien</b> à Laravel.' },
      { pos: { req: 'nav' }, v: { req: '200', 'nav.page': '<em>(page blanche)</em>' }, st: { req: 'wait', nav: 'bad' }, on: ['f>nav'], out: ['< 200 OK', '(contenu vide)'], note: 'Piège : le code est <b>200</b>, sans message d\'erreur, mais la page est <b>blanche</b>.' }
    ] }]
  });

  /* ------------------------------------------------ 2.4 paramètres et where */
  function param(val, ok, une) {
    var P = [
      { v: { u2: val, val: val, w: une && ok === false && val === '12' ? '[0-9]' : '[0-9]+' }, show: { val: false }, st: { u2: 'on' }, out: ['> GET /page/' + val], note: 'Le visiteur demande <code>/page/' + val + '</code>. Laravel découpe l\'adresse en morceaux.' },
      { st: { u1: 'ok', m1: 'ok' }, on: ['u1>m1'], hl: { 0: [1] }, note: 'Premier morceau : <code>page</code> est égal à <code>page</code>. Oui.' },
      { st: { m2: 'on' }, show: { val: true }, pos: { val: 'm2' }, on: ['u2>m2'], hl: { 0: [1] }, note: 'Deuxième morceau : <code>{n}</code> est la partie variable. Il <b>capture</b> <code>' + val + '</code>.' },
      { pos: { val: 'w' }, st: { w: ok ? 'ok' : 'bad', val: ok ? 'ok' : 'bad' }, on: ['m2>w'], hl: { 0: [3] }, note: ok ? 'Contrôle <code>where</code> : <code>' + val + '</code> est fait uniquement de chiffres. <b>Accepté</b>.' : 'Contrôle <code>where</code> : ' + une }
    ];
    return P.concat(ok ? [
      { pos: { val: 'v' }, v: { v: '"' + val + '"' }, st: { v: 'on' }, on: ['w>v'], hl: { 0: [1] }, note: 'La valeur entre dans la variable <code>$n</code>. C\'est un <b>texte</b>, car une adresse est un texte.' },
      { v: { r: 'Page ' + val }, show: { val: false }, st: { v: '', r: 'ok' }, on: ['v>r'], hl: { 0: [2] }, out: ['< 200 OK', 'Page ' + val], note: 'Entre guillemets <b>doubles</b>, PHP remplace <code>$n</code> par sa valeur.' }
    ] : [
      { v: { r: '404' }, st: { v: 'off', r: 'bad' }, out: ['! 404 Not Found'], note: 'La route ne correspond pas et la fonction n\'est <b>jamais</b> exécutée. Réponse <b>404</b>.' }
    ]);
  }
  S['ch02-04'] = SCENE({
    titre: 'Du morceau d\'adresse à la variable $n', sous: 'La valeur traverse le contrôle where avant d\'entrer dans la fonction.', h: 420,
    objets: [{ id: 'zu', type: 'zone', x: 3, y: 3, w: 94, h: 24, t: 'Adresse demandée' }, { id: 'zm', type: 'zone', x: 3, y: 33, w: 94, h: 25, t: 'Adresse de la route' },
      { id: 'u1', x: 45, y: 10, w: 22, h: 13, s: 'page' }, { id: 'u2', x: 72, y: 10, w: 21, h: 13 },
      { id: 'm1', x: 45, y: 41, w: 22, h: 13, s: 'page' }, { id: 'm2', x: 72, y: 41, w: 21, h: 13, s: '{n}' },
      { id: 'w', x: 68, y: 71, w: 29, h: 18, t: 'where' }, { id: 'v', x: 39, y: 71, w: 21, h: 18, t: '$n' }, { id: 'r', x: 3, y: 71, w: 27, h: 18, t: 'Réponse' },
      { id: 'val', type: 'tok', c: 'val', at: 'u2' }],
    liens: ['u1>m1', 'u2>m2', 'm2>w', 'w>v', 'v>r'],
    onglets: [{ t: 'routes/web.php', code: H`
      Route::get('/page/{n}', function ($n) {
          return "Page $n";
      })->where('n', '[0-9]+');
    ` }, HTTP],
    scenarios: [
      { nom: '/page/2', steps: param('2', true) }, { nom: '/page/12', steps: param('12', true) },
      { nom: '/page/abc', steps: param('abc', false, '<code>abc</code> contient des lettres. <b>Refusé</b>.') },
      { nom: 'Sans le +', onglets: [{ t: 'routes/web.php', code: H`
      Route::get('/page/{n}', function ($n) {
          return "Page $n";
      })->where('n', '[0-9]');
    ` }, HTTP], steps: param('12', false, 'ici le modèle est <code>[0-9]</code>, sans <code>+</code>. Il accepte <b>un seul</b> chiffre, or <code>12</code> en a deux. <b>Refusé</b>.') }]
  });

  /* ------------------------------------------------ 2.5 ordre des routes */
  var gen = "Route::get('/{n}', function ($n) {\n    return 'Je suis la page ' . $n . ' !';\n});", pre = "Route::get('/contact', function () {\n    return \"C'est moi le contact.\";\n});";
  function ordre(a, b) {
    return [nav(3, 26, 37, 46), { id: 'z', type: 'zone', x: 47, y: 3, w: 50, h: 94, t: 'Lecture de haut en bas ↓' },
      { id: 'r1', x: 52, y: 14, w: 40, h: 25, t: '1. ' + a[0], s: a[1] }, { id: 'r2', x: 52, y: 60, w: 40, h: 25, t: '2. ' + b[0], s: b[1] }, req()];
  }
  var G = ['Générale', '/{n}'], C = ['Précise', '/contact'];
  S['ch02-05'] = SCENE({
    titre: 'La première route qui correspond gagne', sous: 'Compare le mauvais ordre et le bon ordre pour la même adresse.', h: 400,
    liens: ['nav>r1', 'r1>r2'],
    scenarios: [{ nom: '✗ Générale d\'abord', objets: ordre(G, C), onglets: [{ t: 'routes/web.php', code: gen + '\n' + pre }, HTTP], steps: [
      { v: { 'nav.url': '/contact', 'nav.page': attend, req: 'GET' }, st: { req: 'on' }, out: ['> GET /contact'], note: 'Le visiteur veut la page de contact.' },
      { pos: { req: 'r1' }, st: { r1: 'on' }, on: ['nav>r1'], hl: { 0: [1] }, note: 'Laravel commence en haut. <code>/{n}</code> accepte <b>n\'importe quel mot</b>, donc aussi « contact ».' },
      { st: { r1: 'ok', r2: 'off' }, v: { r1: '$n = "contact"' }, hl: { 0: [2] }, note: 'La route 1 est choisie. Laravel <b>s\'arrête là</b> : la route 2 n\'est pas regardée.' },
      { pos: { req: 'nav' }, v: { req: '200', 'nav.page': 'Je suis la page contact !' }, st: { req: 'wait', nav: 'bad' }, out: ['< 200 OK', 'Je suis la page contact !'], note: 'Mauvaise page, mais code <b>200</b> : <b>aucune erreur</b> ne prévient. Ce bug est difficile à voir.' }
    ] }, { nom: '✓ Précise d\'abord', objets: ordre(C, G), onglets: [{ t: 'routes/web.php', code: pre + '\n' + gen }, HTTP], steps: [
      { v: { 'nav.url': '/contact', 'nav.page': attend, req: 'GET' }, st: { req: 'on' }, out: ['> GET /contact'], note: 'Même demande. Cette fois, la route précise est en premier.' },
      { pos: { req: 'r1' }, st: { r1: 'ok', r2: 'off' }, on: ['nav>r1'], hl: { 0: [1, 2] }, note: '<code>/contact</code> correspond exactement. C\'est la bonne route.' },
      { pos: { req: 'nav' }, v: { req: '200', 'nav.page': 'C\'est moi le contact.' }, st: { req: 'ok', nav: 'ok' }, out: ['< 200 OK', 'C\'est moi le contact.'], note: 'Bonne page.' },
      { v: { 'nav.url': '/3', 'nav.page': attend, req: 'GET' }, st: { req: 'on', nav: '', r1: '', r2: '' }, out: ['> GET /3'], note: 'Et les autres adresses ? Essayons <code>/3</code>.' },
      { pos: { req: 'r1' }, st: { r1: 'bad' }, on: ['nav>r1'], hl: { 0: [1] }, note: '<code>/3</code> n\'est pas <code>/contact</code>. Laravel <b>continue</b> vers le bas.' },
      { pos: { req: 'r2' }, st: { r2: 'ok' }, v: { r2: '$n = "3"' }, on: ['r1>r2'], hl: { 0: [4, 5] }, note: 'La route générale prend ce qui reste.' },
      { pos: { req: 'nav' }, v: { req: '200', 'nav.page': 'Je suis la page 3 !' }, st: { req: 'ok', nav: 'ok' }, out: ['< 200 OK', 'Je suis la page 3 !'], note: 'Les deux adresses marchent : <b>précise avant générale</b>.' }
    ] }, { nom: '✓ Avec where', objets: ordre(['Limitée', '/{n} + [0-9]+'], C), onglets: [{ t: 'routes/web.php', code: gen.replace(/;$/, "->where('n', '[0-9]+');") + '\n' + pre }, HTTP], steps: [
      { v: { 'nav.url': '/contact', 'nav.page': attend, req: 'GET' }, st: { req: 'on' }, out: ['> GET /contact'], note: 'Autre solution : garder l\'ordre, mais limiter <code>{n}</code> aux nombres.' },
      { pos: { req: 'r1' }, st: { r1: 'bad' }, on: ['nav>r1'], hl: { 0: [3] }, note: '« contact » n\'est pas un nombre : <code>where</code> refuse. Laravel <b>continue</b>.' },
      { pos: { req: 'r2' }, st: { r2: 'ok' }, on: ['r1>r2'], hl: { 0: [4, 5] }, note: 'La route <code>/contact</code> est enfin atteinte.' },
      { pos: { req: 'nav' }, v: { req: '200', 'nav.page': 'C\'est moi le contact.' }, st: { req: 'ok', nav: 'ok' }, out: ['< 200 OK', 'C\'est moi le contact.'], note: 'Bonne page. Le plus sûr : le bon ordre <b>et</b> la contrainte.' }
    ] }]
  });

  /* ------------------------------------------------ 2.6 routes nommées */
  var lien = function (id, y) { return { id: id, x: 3, y: y, w: 37, h: 22 }; };
  S['ch02-06'] = SCENE({
    titre: 'Le nom reste, l\'adresse peut changer', sous: 'D\'abord fabriquer une adresse, puis voir pourquoi c\'est utile.', h: 400,
    scenarios: [{ nom: 'Fabriquer l\'adresse', objets: [
      { id: 'l', x: 3, y: 8, w: 40, h: 26, t: 'Dans ton code', s: 'route(\'page\', [\'n\' => 2])' }, { id: 'n', x: 57, y: 8, w: 40, h: 26, t: 'Nom de la route' },
      { id: 'm', x: 57, y: 60, w: 40, h: 26, t: 'Son adresse' }, { id: 'u', x: 3, y: 60, w: 40, h: 26, t: 'Adresse finale' }, { id: 'val', type: 'tok', c: 'val', at: 'l', t: 'n = 2' }],
      liens: ['l>n', 'n>m', 'm>u'], onglets: [{ t: 'routes/web.php', code: H`
        Route::get('/page/{n}', function ($n) {
            return "Page $n";
        })->name('page');
      ` }, { t: 'Ton code', code: H`
        $lien = route('page', ['n' => 2]);
      ` }], steps: [
        { st: { l: 'on' }, hl: { 1: [1] }, note: 'Quelque part dans Laravel, on demande l\'adresse de la route <b>nommée</b> <code>page</code>, avec <code>n</code> égal à <code>2</code>.' },
        { pos: { val: 'n' }, st: { l: '', n: 'on' }, v: { n: '\'page\'' }, on: ['l>n'], hl: { 0: [3] }, note: 'Laravel cherche la route qui porte le nom <code>page</code>.' },
        { pos: { val: 'm' }, st: { n: 'ok', m: 'on' }, v: { m: '/page/{n}' }, on: ['n>m'], hl: { 0: [1] }, note: 'Il lit son adresse : <code>/page/{n}</code>. Il reste un trou à remplir.' },
        { pos: { val: 'u' }, st: { m: '', u: 'ok', val: 'ok' }, v: { u: 'localhost:8000<br>/page/2' }, on: ['m>u'], hl: { 1: [1] }, note: 'Il remplace <code>{n}</code> par <code>2</code>. <code>$lien</code> contient l\'adresse complète.' }
      ] },
    { nom: 'L\'adresse change', objets: [lien('a', 5), lien('b', 38), lien('c', 71),
      { id: 'n', x: 57, y: 14, w: 40, h: 22, t: 'Nom', s: '\'contact\'' }, { id: 'u', x: 57, y: 62, w: 40, h: 24, t: 'Adresse' }],
      liens: ['a>n', 'b>n', 'n>u', 'c>u'], onglets: [{ t: 'Avant', code: H`
        Route::get('/contact', function () {
            return "C'est moi le contact.";
        })->name('contact');
      ` }, { t: 'Après', code: H`
        Route::get('/nous-ecrire', function () {
            return "C'est moi le contact.";
        })->name('contact');
      ` }], steps: [
        { v: { a: 'route(\'contact\')', b: 'route(\'contact\')', c: 'href="/contact"', u: '/contact' }, hl: { 0: [1, 3] }, note: 'Trois endroits ont un lien. Les deux premières utilisent le <b>nom</b>. La troisième recopie l\'<b>adresse</b>.' },
        { st: { a: 'ok', b: 'ok', c: 'ok' }, on: ['a>n', 'b>n', 'n>u', 'c>u'], hl: { 0: [1] }, note: 'Aujourd\'hui, les trois liens marchent.' },
        { v: { u: '/nous-ecrire' }, st: { a: '', b: '', c: '', u: 'on' }, hl: { 1: [1] }, note: 'On change l\'adresse dans <code>routes/web.php</code>. Le nom <code>contact</code> ne change <b>pas</b>.' },
        { st: { a: 'ok', b: 'ok' }, on: ['a>n', 'b>n', 'n>u'], hl: { 1: [3] }, note: 'Les liens qui utilisent le nom suivent tout seuls.' },
        { st: { c: 'bad' }, v: { c: 'href="/contact"<br><u>404</u>' }, hl: { 1: [1] }, note: 'Le lien recopié à la main pointe vers l\'ancienne adresse : <b>404</b>. Il faut le corriger soi-même.' }
      ] }]
  });

  /* ------------------------------------------------ 2.7 réponses */
  function reponse(code) {
    return { objets: [{ id: 'f', x: 3, y: 6, w: 38, h: 22, t: 'La route', s: code }, { id: 'z', type: 'zone', x: 49, y: 3, w: 48, h: 94, t: 'Réponse HTTP' },
      { id: 's', x: 53, y: 11, w: 40, h: 19, t: 'Code de statut' }, { id: 'h', x: 53, y: 38, w: 40, h: 19, t: 'Content-Type' }, { id: 'c', x: 53, y: 65, w: 40, h: 25, t: 'Contenu' }, nav(3, 48, 38, 45)],
      liens: ['f>s', 'c>nav'] };
  }
  function rep(nom, sous, url, code, type, contenu, page, notes) {
    var R = reponse(sous); R.nom = nom;
    R.onglets = [{ t: 'routes/web.php', code: code }, HTTP];
    R.steps = [
      { v: { 'nav.url': url, 'nav.page': attend }, st: { f: 'on' }, out: ['> GET ' + url], hl: { 0: [2] }, note: notes[0] },
      { v: { s: '<big>200</big>' }, st: { f: '', s: 'ok' }, on: ['f>s'], out: ['< 200 OK'], note: 'Laravel ajoute le <b>code de statut</b>. Ici 200 : succès.' },
      { v: { h: type }, st: { s: '', h: 'on' }, out: ['Content-Type: ' + type], note: notes[1] },
      { v: { c: JR.esc(contenu) }, st: { h: '', c: 'on' }, out: [contenu], note: notes[2] },
      { v: { 'nav.page': page }, st: { c: '', nav: 'ok' }, on: ['c>nav'], note: notes[3] }];
    return R;
  }
  S['ch02-07'] = SCENE({
    titre: 'Une réponse = un code + un type + un contenu', sous: 'Change de scénario : la forme de la réponse change, pas sa structure.', h: 420,
    scenarios: [
      rep('JSON', '[\'nom\' => \'Rami\']', '/etudiant', "Route::get('/etudiant', function () {\n    return response()->json(['nom' => 'Rami']);\n});", 'application/json', '{"nom":"Rami"}', '<code>{"nom":"Rami"}</code>',
        ['La route renvoie un <b>tableau PHP</b> en JSON.', 'Le type est <code>application/json</code> : ce sont des données, pas une page.', 'Le tableau PHP est devenu un texte <b>JSON</b>.', 'Une application, par exemple en React, peut lire ces données.']),
      rep('Texte', '\'un test\'', '/test', "Route::get('/test', function () {\n    return 'un test';\n});", 'text/html', 'un test', 'un test',
        ['La route renvoie un simple <b>texte</b>.', 'Pour un texte, Laravel choisit le type <code>text/html</code> : une page.', 'Le <b>contenu</b> est le texte, tel quel.', 'Le navigateur affiche le texte.']),
      rep('Vue (pour comprendre)', 'view(\'welcome\')', '/', "Route::get('/', function () {\n    return view('welcome');\n});", 'text/html', '<h1>Laravel</h1>…', '<big>Laravel</big>',
        ['Laravel ouvre un fichier HTML : une <b>vue</b>.', 'Le type est <code>text/html</code> : une page déjà prête.', 'Le contenu est du HTML, plus des données.', 'La page vient de Laravel. Avec React, on n\'utilise pas cette forme.'])
    ]
  });

  /* ------------------------------------------------ 2.8 redirections */
  var form = '<em>titre : Exam</em><mark>Ajouter</mark>';
  S['ch02-08'] = SCENE({
    titre: 'Une redirection, c\'est deux requêtes', sous: 'Regarde la barre d\'adresse et le nombre de requêtes.', h: 410,
    scenarios: [{ nom: 'Page déplacée', objets: [nav(3, 24, 38, 46), { id: 'z', type: 'zone', x: 49, y: 3, w: 48, h: 94, t: 'Serveur · Laravel' },
      { id: 'a', x: 53, y: 14, w: 40, h: 24, t: '/ancienne', s: 'redirect(\'/facture\')' }, { id: 'b', x: 53, y: 60, w: 40, h: 24, t: '/facture', s: 'return \'Facture\'' }, { id: 'nb', x: 3, y: 82, w: 38, h: 13 }, req()],
      liens: ['nav>a', 'a>nav', 'nav>b', 'b>nav'], onglets: [{ t: 'routes/web.php', code: H`
        Route::get('/ancienne', function () {
            return redirect('/facture');
        });

        Route::get('/facture', function () {
            return 'Facture';
        });
      ` }, HTTP], steps: [
        { v: { 'nav.url': '/ancienne', 'nav.page': attend, req: 'GET', nb: 'Requêtes : 0' }, st: { req: 'on' }, note: 'Le visiteur utilise un vieux lien : <code>/ancienne</code>.' },
        { pos: { req: 'a' }, st: { a: 'on' }, v: { nb: 'Requêtes : 1' }, on: ['nav>a'], hl: { 0: [1, 2] }, out: ['> GET /ancienne'], note: '<b>Requête 1</b>. La route ne prépare pas de page : elle renvoie une <b>redirection</b>.' },
        { pos: { req: 'nav' }, v: { req: '302', 'nav.page': '<em>« va à /facture »</em>' }, st: { a: '', req: 'mv' }, on: ['a>nav'], out: ['~ 302 Found', 'Location: /facture'], note: 'La réponse <b>302</b> ne contient pas de page. L\'en-tête <code>Location</code> donne la nouvelle adresse.' },
        { v: { 'nav.url': '/facture', req: 'GET' }, st: { req: 'on' }, note: 'Le navigateur obéit <b>tout seul</b>. L\'adresse change dans la barre.' },
        { pos: { req: 'b' }, st: { b: 'on' }, v: { nb: 'Requêtes : 2' }, on: ['nav>b'], hl: { 0: [5, 6] }, out: ['> GET /facture'], note: '<b>Requête 2</b>, vers la nouvelle adresse.' },
        { pos: { req: 'nav' }, v: { req: '200', 'nav.page': 'Facture' }, st: { b: '', req: 'ok', nav: 'ok' }, on: ['b>nav'], out: ['< 200 OK', 'Facture'], note: 'Cette fois, la page arrive. Deux requêtes ont suffi.' }
      ] },
    { nom: 'Site classique ✗', objets: [nav(3, 24, 38, 46), { id: 'p', x: 53, y: 10, w: 42, h: 24, t: 'POST /posts', s: 'return \'Ajouté\'' }, { id: 'db', type: 'data', x: 53, y: 56, w: 42, h: 36, t: 'Posts' }, req()],
      liens: ['nav>p', 'p>db'], onglets: [{ t: 'routes/web.php', code: H`
        Route::post('/posts', function () {
            // … enregistrer le post
            return 'Ajouté';
        });
      ` }, HTTP], steps: [
        { v: { 'nav.url': '/posts', 'nav.page': form, req: 'POST', db: '1 · Salut' }, st: { req: 'on' }, note: 'Un formulaire ajoute un post. Ici, la route répond <b>sans redirection</b>.' },
        { pos: { req: 'p' }, st: { p: 'on' }, v: { db: '1 · Salut<br>2 · Exam' }, on: ['nav>p', 'p>db'], hl: { 0: [2, 3] }, out: ['> POST /posts', 'titre=Exam'], note: 'Le post est enregistré. La route renvoie directement un texte.' },
        { pos: { req: 'nav' }, v: { req: '200', 'nav.page': 'Ajouté' }, st: { p: '', req: 'ok' }, out: ['< 200 OK', 'Ajouté'], note: 'Tout semble bon. Mais la <b>dernière requête</b> du navigateur est un <code>POST</code>.' },
        { v: { 'nav.page': 'Ajouté<mark>↻ actualiser</mark>', req: 'POST' }, st: { req: 'wait' }, out: ['> POST /posts', 'titre=Exam'], note: 'Le visiteur actualise la page et confirme : le navigateur <b>renvoie le POST</b>.' },
        { pos: { req: 'p' }, v: { db: '1 · Salut<br>2 · Exam<br><u>3 · Exam</u>' }, st: { p: 'bad', db: 'bad', req: 'bad' }, on: ['nav>p', 'p>db'], hl: { 0: [2] }, note: 'Le post est ajouté <b>deux fois</b>.' }
      ] },
    { nom: 'Site classique ✓', objets: [nav(3, 24, 36, 46), { id: 'p', x: 49, y: 6, w: 48, h: 23, t: 'POST /posts', s: 'return redirect(\'/posts\')' }, { id: 'g', x: 49, y: 39, w: 48, h: 20, t: 'GET /posts', s: 'la liste' }, { id: 'db', type: 'data', x: 49, y: 69, w: 48, h: 28, t: 'Posts' }, req()],
      liens: ['nav>p', 'nav>g'], onglets: [{ t: 'routes/web.php', code: H`
        Route::post('/posts', function () {
            // … enregistrer le post
            return redirect('/posts');
        });

        Route::get('/posts', function () {
            // … afficher la liste
        });
      ` }, HTTP], steps: [
        { v: { 'nav.url': '/posts', 'nav.page': form, req: 'POST', db: '1 · Salut' }, st: { req: 'on' }, note: 'Même formulaire, mais la route <code>POST</code> finit par une <b>redirection</b>.' },
        { pos: { req: 'p' }, st: { p: 'on', db: 'ok' }, v: { db: '1 · Salut<br>2 · Exam' }, on: ['nav>p'], hl: { 0: [2] }, out: ['> POST /posts', 'titre=Exam'], note: 'Le post est enregistré.' },
        { pos: { req: 'nav' }, v: { req: '302', 'nav.page': '<em>« va à /posts »</em>' }, st: { p: '', db: '', req: 'mv' }, hl: { 0: [3] }, out: ['~ 302 Found', 'Location: /posts'], note: 'Au lieu d\'une page, la réponse dit : « va à <code>/posts</code> ».' },
        { pos: { req: 'g' }, v: { req: 'GET' }, st: { g: 'on', req: 'on' }, on: ['nav>g'], hl: { 0: [6] }, out: ['> GET /posts'], note: 'Le navigateur demande la liste avec un <code>GET</code>.' },
        { pos: { req: 'nav' }, v: { req: '200', 'nav.page': '1 · Salut<br>2 · Exam<mark>↻ actualiser</mark>' }, st: { g: '', req: 'ok', nav: 'ok' }, out: ['< 200 OK'], note: 'La dernière requête est maintenant un <code>GET</code>.' },
        { pos: { req: 'g' }, v: { req: 'GET' }, st: { g: 'ok', db: 'ok' }, on: ['nav>g'], hl: { 0: [6] }, out: ['> GET /posts'], note: 'Actualiser relit seulement la liste. <b>Aucun doublon</b>.' }
      ] },
    PIPE({ titre: '', sous: '', b: [['p', 'POST /api/posts', 'json($post, 201)'], ['db', 'Posts', '', 'data']], onglets: [{ t: 'React', lang: 'js', code: H`
        api.post('/posts', data)
            .then(() => navigate('/'));
      ` }, HTTP], scenarios: [{ steps: [
        ['Avec React, on est sur la page <code>/ajouter</code>.', null, { url: '/ajouter', page: form, req: 'POST', v: { db: '1 · Salut' } }],
        ['React envoie les données à l\'<b>API</b>. La page ne se recharge pas.', 'nav>p', { hl: [1], out: ['> POST /api/posts', '{"title":"Exam"}'] }],
        ['Le post est enregistré.', 'p>db', { v: { db: '1 · Salut<br>2 · Exam' } }],
        ['L\'API répond <b>201</b> avec du JSON. <b>Pas de redirection</b>.', 'p>nav', { req: '201', out: ['< 201 Created', '{"id":2,"title":"Exam"}'] }],
        ['<b>React</b> change la page lui-même avec <code>navigate</code>. Aucune page n\'est demandée à Laravel.', null, { url: '/', page: '1 · Salut<br>2 · Exam', hl: [2] }]
      ] }] }, 'Avec React')]
  });
})();
