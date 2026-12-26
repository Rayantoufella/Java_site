/* Chapitre 03 — API JSON et React (axios, useState, useEffect, CORS) */
(function () {
var HTTP = JR.HTTP;
JR.registerChapter({
  id: 'ch03',
  workflow: [
    { t: "Préparer l'API", d: "Les routes vont dans <code>routes/api.php</code>. Les données voyagent en JSON.", n: ['ch03-01', 'ch03-02'] },
    { t: "Appeler l'API", d: "React envoie la requête avec <strong>axios</strong>.", n: ['ch03-03'] },
    { t: 'Afficher', d: "<strong>useState</strong> garde les données, <strong>useEffect</strong> les charge, <strong>map</strong> les affiche.", n: ['ch03-04', 'ch03-05'] },
    { t: 'Se faire autoriser', d: "Le navigateur demande à Laravel s'il accepte React : c'est <strong>CORS</strong>.", n: ['ch03-06'] }
  ],
  intro: H`<p>C'est le chapitre qui <strong>relie tout</strong> : à la fin, une liste venue de Laravel s'affiche dans React.</p>
    <p>Dans les exemples, Laravel répond sur <code>http://localhost:8000</code> et React sur <code>http://localhost:3000</code>.</p>`,
  notions: [
  {
    id: 'ch03-01', titre: 'Le fichier <code>routes/api.php</code>', court: 'routes/api.php',
    resume: "Le fichier des routes faites pour React.",
    motsCles: 'api.php install:api prefixe web.php sans etat stateless session sanctum routes',
    essentiel: ["On l'ajoute avec <code>php artisan install:api</code>.", "Laravel met <code>/api</code> devant chaque adresse, <strong>tout seul</strong>.", "Une API est <strong>sans état</strong> : elle ne se souvient pas de la demande d'avant."],
    clair: "Un bâtiment avec deux entrées. <code>web.php</code> est l'entrée des <strong>visiteurs</strong> : on les reconnaît et on leur donne un badge (la session). <code>api.php</code> est l'entrée des <strong>livreurs</strong> : chacun présente son bon à chaque passage.",
    devine: ["dans <code>api.php</code>, on écrit <code>Route::get('/posts', …)</code>. Quelle adresse React doit-il appeler ?", "<p><code>/api/posts</code>. Laravel ajoute <code>/api</code>. Si tu l'écris toi-même dans la route, tu obtiens <code>/api/api/posts</code>.</p>"],
    carte: ['route'],
    definition: H`<p><code>routes/api.php</code> contient les routes de l'API. Elles s'écrivent <strong>exactement comme</strong> dans <code>web.php</code>.</p>
      <div class="table-wrap"><table><tr><th></th><th><code>web.php</code></th><th><code>api.php</code></th></tr>
      <tr><td>Pour qui ?</td><td>Un navigateur qui lit des pages</td><td>React, une application mobile</td></tr>
      <tr><td>Adresse</td><td><code>/posts</code></td><td><code>/api/posts</code></td></tr>
      <tr><td>Session et cookies</td><td>Oui</td><td>Non</td></tr>
      <tr><td>Jeton CSRF vérifié</td><td>Oui</td><td>Non</td></tr>
      <tr><td>Réponse habituelle</td><td>Une page</td><td>Du JSON</td></tr></table></div>
      <p><strong>Session</strong> : la mémoire du serveur sur un visiteur. <strong>Sans état</strong> : sans cette mémoire.</p>`,
    racine: H`<h4>Pourquoi un deuxième fichier ?</h4><p>Une API n'a pas besoin de session ni de cookies. Laravel applique donc moins de filtres à ces routes : c'est plus léger, et adapté à React.</p>
      <h4>Pourquoi /api devant ?</h4><p>On voit tout de suite si une adresse renvoie des données ou une page. Et les deux fichiers peuvent avoir une route <code>/posts</code> sans conflit.</p>`,
    schema: PIPE({ titre: 'Deux entrées pour la même application', sous: "Regarde l'adresse et ce qui revient.",
      b: [['w', 'routes/web.php', 'pages + session'], ['a', 'routes/api.php', '/api + JSON'], ['f', 'Action', 'function () { … }']],
      onglets: [{ t: 'routes/api.php', code: H`
        Route::get('/posts', function () {
            return [['id' => 1, 'title' => 'Salut']];
        });` }, HTTP],
      scenarios: [{ nom: '/api/posts', steps: [
        ["React demande <code>/api/posts</code>.", null, { url: '/api/posts', page: '<em>en attente…</em>', req: 'GET', out: '> GET /api/posts' }],
        ["L'adresse commence par <code>/api</code> : Laravel ouvre <code>api.php</code>.", 'nav>a', { st: { w: 'off' }, hl: [1] }],
        ["Il enlève <code>/api</code> et compare le reste avec <code>/posts</code>. Ça correspond.", 'a>f', { hl: [1, 2] }],
        ["Le tableau PHP repart en JSON.", 'f>nav', { req: '200', page: '<code>[{"id":1,…}]</code>', out: ['< 200 OK', '[{"id":1,"title":"Salut"}]'] }] ] },
      { nom: 'On oublie /api', steps: [
        ["React demande <code>/posts</code>, sans <code>/api</code>.", null, { url: '/posts', page: '<em>en attente…</em>', req: 'GET', out: '> GET /posts' }],
        ["Pas de <code>/api</code> : Laravel cherche dans <code>web.php</code>.", 'nav>w', { st: { a: 'off', f: 'off' } }],
        ["Rien à cette adresse. La route existe pourtant… dans l'autre fichier.", 'w>nav', { req: '404', page: '<big>404</big>', st: { w: 'bad' }, out: '! 404 Not Found' }] ] },
      { nom: '/api en trop', onglets: [{ t: 'routes/api.php', code: H`
        Route::get('/api/posts', function () {
            return [['id' => 1, 'title' => 'Salut']];
        });` }, HTTP], steps: [
        ["Ici, on a écrit <code>/api</code> <b>dans</b> la route.", null, { url: '/api/posts', page: '<em>en attente…</em>', req: 'GET', out: '> GET /api/posts', hl: [1] }],
        ["Laravel ajoute encore <code>/api</code>. La vraie adresse est devenue <code>/api/api/posts</code>.", 'nav>a', { st: { a: 'bad', w: 'off', f: 'off' }, v: { a: '/api/api/posts' } }],
        ["Donc <code>/api/posts</code> n'existe pas.", 'a>nav', { req: '404', page: '<big>404</big>', out: '! 404 Not Found' }] ] }] }),
    code: H`<p>On ajoute le fichier avec une commande :</p>${O`
        $ php artisan install:api
      `}<p>Puis on écrit les routes :</p>${PHP('routes/api.php')`
        <?php

        use Illuminate\Support\Facades\Route;

        Route::get('/posts', function () {           // adresse réelle : /api/posts
            return [
                ['id' => 1, 'title' => 'Salut'],
                ['id' => 2, 'title' => 'Cours'],
            ];
        });
      `}<p>Pour tester un <code>GET</code>, ouvre <code>http://localhost:8000/api/posts</code> dans le navigateur. Pour voir toutes les adresses : <code>php artisan route:list</code>.</p>
      ${CALL('version', 'Selon la version', H`<p>Jusqu'à Laravel 10, <code>api.php</code> était déjà là. <strong>Depuis Laravel 11</strong>, on l'ajoute avec <code>install:api</code>. La commande installe aussi <strong>Sanctum</strong> (connexion des utilisateurs) et propose de lancer les migrations.</p>`)}`,
    ecrire: [{ fichier: 'routes/api.php',
      consigne: H`<p>React appelle <code>http://localhost:8000/api/ville</code>. Écris la route dans <code>api.php</code>. Elle renvoie <code>nom</code> égal à <code>Agadir</code>.</p>`,
      indices: ["Quelle partie de l'adresse Laravel ajoute-t-il tout seul ?", "Renvoie un tableau : <code>['nom' =&gt; …]</code>."],
      solution: `
        Route::get('/ville', function () {
            return ['nom' => 'Agadir'];
        });`,
      attendus: [["La route <code>GET /ville</code>, sans <code>/api</code>", "Route::get('/ville',", "Dans <code>api.php</code>, on n'écrit pas <code>/api</code> : Laravel l'ajoute."],
        ["Les données renvoyées", ["return ['nom' => 'Agadir'];", "return response()->json(['nom' => 'Agadir']);", "=> ['nom' => 'Agadir']", "=> response()->json(['nom' => 'Agadir'])"], "Renvoie un tableau avec la clé <code>nom</code> et la valeur <code>Agadir</code>."],
        ["Le point-virgule final", ["});", "]);", "]));"], "Termine la route par <code>);</code>."]] }],
    erreurs: CALL('warn', 'Écrire /api dans la route', H`<p>Résultat : <code>/api/api/posts</code>. En cas de doute, lance <code>php artisan route:list</code>.</p>`) + CALL('warn', 'Le fichier api.php existe, mais rien ne répond', H`<p>S'il a été créé à la main, Laravel ne le connaît pas. Il doit être déclaré dans <code>bootstrap/app.php</code>. La commande <code>install:api</code> le fait pour toi.</p>`),
    prerequis: '<a href="#ch02-03">2.3</a> <a href="#ch02-07">2.7</a>',
    bug: { titre: "React appelle /api/films et reçoit 404. Trouve la ligne fausse.", aide: "Le fichier est routes/api.php.", code: H`
        use Illuminate\Support\Facades\Route;

        Route::get('/api/films', function () {
            return [['id' => 1, 'titre' => 'Dune']];
        });`, lignes: [3], indice: "Qui ajoute déjà /api ?", expl: "Il faut <code>'/films'</code>. Laravel ajoute <code>/api</code> à toutes les routes de ce fichier." },
    examen: [["Donnez trois différences entre <code>web.php</code> et <code>api.php</code>.", "<p>1. <code>api.php</code> ajoute le préfixe <code>/api</code>. 2. Il n'utilise pas de session. 3. Il ne vérifie pas le jeton CSRF. En général, il renvoie du JSON.</p>"], ["Que veut dire « une API est sans état » ?", "<p>Le serveur ne garde pas de session entre deux requêtes. Chaque requête doit contenir tout ce qu'il faut.</p>"]],
    quiz: [["Dans <code>api.php</code>, <code>Route::get('/livres', …)</code> répond à quelle adresse ?", ["<code>/livres</code>", "<code>/api/livres</code>", "<code>/web/livres</code>"], 1, "Le préfixe <code>/api</code> est automatique."], ["Quelle commande ajoute <code>api.php</code> dans Laravel 13 ?", ["<code>php artisan install:api</code>", "<code>php artisan make:api</code>", "<code>npm install api</code>"], 0, "Depuis Laravel 11, le fichier n'est plus présent au départ."], ["Quel fichier utilise les sessions ?", ["<code>api.php</code>", "<code>web.php</code>", "Aucun"], 1, "L'API est sans état."]],
    cartes: [["Quel préfixe Laravel ajoute-t-il aux routes de <code>api.php</code> ?", "<code>/api</code>. On ne l'écrit pas dans la route."]]
  },
  {
    id: 'ch03-02', titre: 'Le JSON, du PHP au JavaScript', court: 'JSON',
    resume: "Comment un tableau PHP devient un objet JavaScript.",
    motsCles: 'json objet tableau cle valeur conversion serialisation res.data crochets accolades',
    essentiel: ["PHP → <strong>JSON</strong> (un texte) → JavaScript.", "<code>['nom' =&gt; 'Rami']</code> devient <code>{\"nom\":\"Rami\"}</code>, puis <code>etudiant.nom</code>.", "<code>{ }</code> = un objet. <code>[ ]</code> = une liste."],
    clair: "Un Marocain et un Japonais qui se parlent en <strong>anglais</strong>. PHP et JavaScript ne se comprennent pas, mais tous les deux lisent le JSON. Laravel et axios font la traduction.",
    devine: ["en PHP on écrit <code>$e['nom']</code>. Et en JavaScript ?", "<p><code>e.nom</code>, avec un <strong>point</strong>. Même donnée, écriture différente.</p>"],
    carte: ['json', 'react'],
    definition: H`<div class="table-wrap"><table><tr><th>Sens</th><th>PHP</th><th>JSON</th><th>JavaScript</th></tr>
      <tr><td>Un objet</td><td><code>['nom' =&gt; 'Rami']</code></td><td><code>{"nom":"Rami"}</code></td><td><code>e.nom</code></td></tr>
      <tr><td>Une liste</td><td><code>['Bac', 'Master']</code></td><td><code>["Bac","Master"]</code></td><td><code>d[0]</code></td></tr>
      <tr><td>Vide</td><td><code>null</code></td><td><code>null</code></td><td><code>null</code></td></tr></table></div>
      <p>En JSON, les clés et les textes sont entre <strong>guillemets doubles</strong>. Il n'y a ni commentaire, ni virgule finale.</p>`,
    racine: H`<h4>Pourquoi du texte ?</h4><p>Le réseau transporte seulement du texte. Un objet PHP vit dans la mémoire du serveur : il ne peut pas voyager tel quel. On l'écrit donc en texte, puis on le reconstruit à l'arrivée.</p>
      <h4>Qui traduit ?</h4><p><strong>Laravel</strong> traduit à l'aller, dès que tu renvoies un tableau ou un modèle. <strong>axios</strong> traduit à l'arrivée et met le résultat dans <code>res.data</code>.</p>`,
    schema: SCENE({ titre: 'La même donnée, trois écritures', sous: "Suis la valeur « Rami » du serveur à l'écran.", h: 400,
      objets: [{ id: 'php', x: 3, y: 6, w: 42, h: 24, t: '1. PHP' }, { id: 'json', x: 55, y: 6, w: 42, h: 24, t: '2. JSON (texte)' }, { id: 'js', x: 55, y: 60, w: 42, h: 24, t: '3. JavaScript' }, { id: 'nav', type: 'nav', x: 3, y: 50, w: 42, h: 42 }, { id: 'req', type: 'tok', c: 'val', at: 'php', t: 'Rami' }],
      scenarios: [{ nom: 'Un objet', onglets: [{ t: 'Laravel', code: "return ['nom' => 'Rami'];" }, { t: 'React', lang: 'js', code: "api.get('/etudiant').then(res => {\n    console.log(res.data.nom);\n});" }], steps: [
        ["Dans Laravel, la valeur est dans un <b>tableau PHP</b>.", null, { v: { php: "['nom' => 'Rami']" }, st: { php: 'on' }, hl: [1], url: '/', page: '<em>en attente…</em>' }],
        ["Laravel l'écrit en <b>texte JSON</b> pour le réseau.", 'php>json', { v: { json: '{"nom":"Rami"}' }, st: { php: '' } }],
        ["axios relit le texte et refait un <b>objet JavaScript</b>, dans <code>res.data</code>.", 'json>js', { v: { js: 'res.data.nom' }, hl: { 1: [1, 2] } }],
        ["React peut l'afficher.", 'js>nav', { page: 'Salut Rami', show: { req: false } }] ] },
      { nom: 'Une liste', onglets: [{ t: 'Laravel', code: "return [\n    ['id' => 1, 'title' => 'Salut'],\n    ['id' => 2, 'title' => 'Cours'],\n];" }, { t: 'React', lang: 'js', code: "const posts = res.data;\n\nposts[0].title;   // 'Salut'\nposts.length;     // 2" }], steps: [
        ["Une liste de deux posts en PHP : un tableau <b>de</b> tableaux.", null, { v: { php: '[ […], […] ]', req: '2 posts' }, st: { php: 'on' }, hl: [2, 3], url: '/', page: '<em>en attente…</em>' }],
        ["En JSON : des <b>crochets</b> pour la liste, des accolades pour chaque post.", 'php>json', { v: { json: '[ {…}, {…} ]' }, st: { php: '' } }],
        ["En JavaScript : <code>posts[0]</code> est le premier post, <code>posts[0].title</code> son titre.", 'json>js', { v: { js: 'posts[0].title' }, hl: { 1: [3, 4] } }],
        ["React affiche chaque élément.", 'js>nav', { page: 'Salut<br>Cours', show: { req: false } }] ] }] }),
    code: H`${PHP('Laravel')`
        Route::get('/etudiant', function () {
            return [
                'nom' => 'Rami',
                'diplomes' => ['Bac', 'Licence'],   // une liste dans l'objet
            ];
        });
      `}${JS('Ce qui voyage (JSON)')`
        { "nom": "Rami", "diplomes": ["Bac", "Licence"] }
      `}${JS('React')`
        res.data.nom            // 'Rami'
        res.data.diplomes[0]    // 'Bac' : on compte à partir de 0
      `}`,
    ecrire: [{ fichier: 'routes/api.php',
      consigne: H`<p>Écris la route <code>/produits</code> dans <code>api.php</code>. Elle doit produire exactement ce JSON :</p>${JS('Résultat voulu')`
        [{"id":1,"nom":"Stylo"},{"id":2,"nom":"Cahier"}]
      `}`,
      indices: ["Des crochets en JSON : une liste. En PHP, c'est un tableau qui contient deux tableaux.", "Chaque produit : <code>['id' =&gt; 1, 'nom' =&gt; …]</code>."],
      solution: `
        Route::get('/produits', function () {
            return [
                ['id' => 1, 'nom' => 'Stylo'],
                ['id' => 2, 'nom' => 'Cahier'],
            ];
        });`,
      attendus: [["La route <code>GET /produits</code>", "Route::get('/produits',", "Écris une route <code>get</code> pour <code>/produits</code>."], ["Le premier produit", ["['id' => 1, 'nom' => 'Stylo']"], "Un tableau avec <code>id</code> égal à 1, puis <code>nom</code> égal à <code>Stylo</code>."], ["Le deuxième produit", "['id' => 2, 'nom' => 'Cahier']", "Même forme pour le cahier."], ["Les deux dans une liste renvoyée", ["return [['id' => 1, …], [", "return response()->json([['id' => 1, …], [", "=> [['id' => 1, …], ["], "Mets les deux produits dans un grand tableau, séparés par une virgule, après <code>return</code>."], ["Le point-virgule final", ["});", "]);"], "Termine la route par <code>);</code>."]] }],
    erreurs: CALL('warn', 'Lire un nom de clé qui n\'existe pas', H`<p>Laravel envoie <code>title</code>, mais React lit <code>post.titre</code> : JavaScript répond <code>undefined</code> et n'affiche <strong>rien</strong>, sans erreur. Le nom doit être identique des deux côtés.</p>`) + CALL('warn', 'Confondre liste et objet', H`<p><code>res.data.title</code> sur une liste donne <code>undefined</code>. Il faut choisir un élément : <code>res.data[0].title</code>.</p>`),
    prerequis: '<a href="#ch02-07">2.7</a>',
    bug: { titre: "Le titre ne s'affiche pas. L'API envoie {\"id\":1,\"title\":\"Salut\"}.", lang: 'js', code: H`
        api.get('/posts/1').then(res => {
            const post = res.data;
            console.log(post.id);
            console.log(post.titre);
        });`, lignes: [4], indice: "Compare les noms des clés.", expl: "La clé s'appelle <code>title</code>. <code>post.titre</code> vaut <code>undefined</code>." },
    examen: [["Pourquoi utilise-t-on JSON entre Laravel et React ?", "<p>PHP et JavaScript sont deux langages différents. JSON est un format de texte que les deux savent lire. Il peut voyager sur le réseau.</p>"], ["Écrivez en JSON une liste de deux villes, chacune avec un nom.", "<p><code>[{\"nom\":\"Agadir\"},{\"nom\":\"Rabat\"}]</code></p>"]],
    quiz: [["En JSON, que représentent les crochets <code>[ ]</code> ?", ["Une liste", "Un objet", "Un commentaire"], 0, "Les accolades <code>{ }</code> représentent un objet."], ["L'API envoie <code>{\"nom\":\"Rami\"}</code>. Comment lire le nom avec axios ?", ["<code>res.nom</code>", "<code>res.data.nom</code>", "<code>res['data' =&gt; 'nom']</code>"], 1, "axios met le contenu dans <code>data</code>."], ["React lit une clé qui n'existe pas. Que se passe-t-il ?", ["Erreur 404", "La valeur est <code>undefined</code>", "Laravel s'arrête"], 1, "Rien ne s'affiche : c'est un piège fréquent."]],
    cartes: [["Où axios met-il les données reçues ?", "Dans <code>res.data</code>."], ["<code>{ }</code> et <code>[ ]</code> en JSON ?", "<b>{ }</b> : un objet. <b>[ ]</b> : une liste."]]
  },
  {
    id: 'ch03-03', titre: "Appeler l'API avec axios", court: 'axios',
    resume: "Envoyer GET, POST, PUT et DELETE depuis React.",
    motsCles: 'axios create baseurl get post put delete then catch async await promesse promise import export',
    essentiel: ["Un fichier <code>src/api.js</code> contient l'adresse de base, <strong>une seule fois</strong>.", "<code>api.get('/posts')</code> envoie, <code>.then(res =&gt; …)</code> attend la réponse.", "<code>.catch(err =&gt; …)</code> s'exécute si la réponse est une erreur."],
    clair: "Tu envoies un <strong>message</strong> à un ami. Tu ne restes pas figé devant ton téléphone : tu continues ta vie, et tu réagis <strong>quand</strong> la réponse arrive. <code>then</code> veut dire « quand tu auras la réponse, fais ceci ».",
    devine: ["on écrit <code>console.log('fin')</code> juste après <code>api.get(…)</code>. S'affiche-t-il avant ou après la réponse ?", "<p><strong>Avant.</strong> JavaScript n'attend pas : la réponse arrive plus tard. Regarde l'ordre des lignes dans le schéma.</p>"],
    carte: ['react', 'json'],
    definition: H`<p><strong>axios</strong> est une bibliothèque JavaScript qui envoie des requêtes HTTP.</p>
      <p>La réponse n'arrive pas tout de suite. axios renvoie une <strong>promesse</strong> : un objet qui dit « je te donnerai le résultat plus tard ».</p>
      <ul><li><code>.then(res =&gt; …)</code> : quand ça a réussi ;</li><li><code>.catch(err =&gt; …)</code> : quand ça a échoué ;</li><li><code>res =&gt; …</code> est une <strong>fonction fléchée</strong> : à gauche ce qu'elle reçoit, à droite ce qu'elle fait.</li></ul>`,
    racine: H`<h4>Pourquoi ne pas attendre ?</h4><p>Une réponse peut prendre une seconde. Si JavaScript s'arrêtait, la page serait bloquée : plus de clic, plus de défilement. On dit que l'appel est <strong>asynchrone</strong>.</p>
      <h4>Pourquoi un fichier api.js ?</h4><p>L'adresse du serveur changera un jour. Écrite à un seul endroit, elle se corrige en une ligne.</p>`,
    schema: PIPE({ titre: "L'appel part, le code continue", sous: "Surveille l'ordre des lignes allumées.",
      b: [['js', 'Le code React', 'ligne par ligne'], ['a', 'API Laravel', 'GET /api/posts'], ['c', 'Console du navigateur', '', 'data', 1.2]],
      onglets: [{ t: 'React', lang: 'js', code: H`
        api.get('/posts')
            .then(res => console.log(res.data))
            .catch(err => console.log(err.message));

        console.log('fin');` }, HTTP],
      scenarios: [{ nom: 'Réussite', steps: [
        ["Le code démarre. <code>api.get</code> envoie la requête.", 'nav>js', { url: '/', page: '<em>ma page</em>', req: 'GET', hl: [1], out: '> GET /api/posts' }],
        ["La requête voyage vers Laravel.", 'js>a'],
        ["JavaScript <b>n'attend pas</b> : il passe à la ligne 5.", null, { hl: [5], v: { c: 'fin' }, st: { js: 'on', c: 'on' } }],
        ["La réponse arrive : <code>then</code> s'exécute <b>maintenant</b>.", 'a>js', { req: '200', hl: [2], out: ['< 200 OK', '[{"id":1,…}]'], v: { c: 'fin<br>[{id: 1, …}]' }, st: { c: 'ok' } }] ] },
      { nom: 'Échec', steps: [
        ["Même code, mais l'adresse est fausse.", 'nav>js', { url: '/', page: '<em>ma page</em>', req: 'GET', hl: [1], out: '> GET /api/poste' }],
        ["Laravel ne trouve pas la route.", 'js>a', { req: '404', st: { a: 'bad' }, out: '! 404 Not Found' }],
        ["<code>then</code> est <b>sauté</b>. C'est <code>catch</code> qui s'exécute.", 'a>js', { hl: [3], v: { c: 'fin<br>…status code 404' }, st: { js: 'bad', c: 'bad' } }] ] }] }),
    code: H`<p>On règle axios une seule fois :</p>${JS('src/api.js')`
        import axios from 'axios';

        export default axios.create({
          baseURL: 'http://localhost:8000/api',
        });
      `}<p>Puis on l'utilise partout :</p>${JS('Dans un composant')`
        import api from '../api';

        api.get('/posts')                                 // lire
          .then(res => console.log(res.data))
          .catch(err => console.log(err.message));

        api.post('/posts', { title: 'Salut' });           // créer
        api.put('/posts/5', { title: 'Nouveau titre' });  // modifier
        api.delete('/posts/5');                           // supprimer
      `}<p>Le deuxième élément de <code>post</code> et <code>put</code> contient les données envoyées. axios les transforme en JSON.</p>
      ${CALL('info', 'La même chose avec async / await', H`<p>Tu verras aussi cette écriture, comme dans le cours : <code>const res = await api.get('/posts');</code>, dans une fonction <code>async</code>. <code>await</code> veut dire « attends la réponse ici ». Les erreurs se gèrent alors avec <code>try { … } catch (err) { … }</code>.</p>`)}`,
    ecrire: [{ lang: 'js', fichier: 'src/api.js',
      consigne: H`<p>Écris le fichier <code>api.js</code> complet. L'API répond sur le port <strong>8001</strong> : <code>http://localhost:8001/api</code>.</p>`,
      indices: ["Commence par importer axios : <code>import axios from 'axios';</code>", "On crée un axios réglé avec <code>axios.create({ … })</code>.", "La clé s'appelle <code>baseURL</code>, avec URL en majuscules. N'oublie pas <code>export default</code>."],
      solution: `
        import axios from 'axios';

        export default axios.create({
          baseURL: 'http://localhost:8001/api',
        });`,
      attendus: [["L'import d'axios", "import axios from 'axios'", "Commence par importer axios."], ["La création avec <code>axios.create</code>", 'axios.create({', "Utilise <code>axios.create({ … })</code>."], ["L'adresse de base", "baseURL: 'http://localhost:8001/api'", "La clé est <code>baseURL</code>, et l'adresse finit par <code>:8001/api</code>."], ["L'export", ['export default axios.create(', 'export default _n'], "Sans <code>export default</code>, les autres fichiers ne peuvent pas l'utiliser."]] },
      { lang: 'js', fichier: 'Dans un composant',
      consigne: H`<p>Écris l'appel qui <strong>crée</strong> un livre à l'adresse <code>/livres</code>, avec <code>titre</code> égal à <code>Antigone</code>. En cas de réussite, affiche <code>res.data</code> dans la console. En cas d'échec, affiche <code>err.message</code>.</p>`,
      indices: ["Créer : quelle méthode ?", "<code>api.post(adresse, données)</code>, avec les données entre accolades.", "Ajoute <code>.then(res =&gt; …)</code>, puis <code>.catch(err =&gt; …)</code>."],
      solution: `
        api.post('/livres', { titre: 'Antigone' })
          .then(res => console.log(res.data))
          .catch(err => console.log(err.message));`,
      attendus: [["Un <code>POST</code> vers <code>/livres</code>", "api.post('/livres',", "Créer se fait avec <code>api.post</code>."], ["Les données", "'/livres', { titre: 'Antigone' })", "Le deuxième élément est un objet : <code>{ titre: … }</code>."], ["La réussite avec <code>then</code>", [".then(_r => … console.log(_r.data", ".then((_r) => … console.log(_r.data", ".then(function (_r) { … console.log(_r.data"], "Ajoute <code>.then(res =&gt; console.log(res.data))</code>."], ["L'échec avec <code>catch</code>", [".catch(_e => … console.log(_e.message", ".catch((_e) => … console.log(_e.message", ".catch(function (_e) { … console.log(_e.message"], "Ajoute <code>.catch(…)</code> après <code>then</code>."]] }],
    erreurs: CALL('warn', 'Utiliser la réponse trop tôt', H`<p><code>const posts = api.get('/posts');</code> ne contient <strong>pas</strong> les posts : c'est une promesse. Les données existent seulement dans <code>then</code>.</p>`) + CALL('warn', 'Écrire /api deux fois', H`<p>Si <code>baseURL</code> finit par <code>/api</code>, on écrit <code>api.get('/posts')</code>, pas <code>api.get('/api/posts')</code>.</p>`),
    prerequis: '<a href="#ch02-02">2.2</a> <a href="#ch03-02">3.2</a>',
    bug: { titre: "La liste est toujours vide. Trouve la ligne qui utilise la réponse trop tôt.", lang: 'js', code: H`
        let posts = [];

        api.get('/posts').then(res => {
            posts = res.data;
        });

        console.log(posts.length);`, lignes: [7], indice: "Quand la ligne 4 s'exécute-t-elle ?", expl: "La ligne 7 s'exécute <strong>avant</strong> la réponse. Il faut mettre <code>console.log</code> dans <code>then</code>." },
    examen: [["Que veut dire « asynchrone » ?", "<p>Le programme n'attend pas la fin de l'action. Il continue, et une fonction est appelée quand le résultat arrive.</p>"], ["À quoi servent <code>then</code> et <code>catch</code> ?", "<p><code>then</code> reçoit la réponse en cas de réussite. <code>catch</code> reçoit l'erreur : code 4xx, 5xx ou serveur arrêté.</p>"]],
    quiz: [["Où se trouvent les données de la réponse axios ?", ["<code>res.json</code>", "<code>res.data</code>", "<code>res.body</code>"], 1, "Toujours <code>res.data</code>."], ["L'API répond 422. Quelle partie s'exécute ?", ["<code>then</code>", "<code>catch</code>", "Les deux"], 1, "axios traite les codes 4xx et 5xx comme des erreurs."], ["À quoi sert <code>baseURL</code> ?", ["À écrire l'adresse du serveur une seule fois", "À choisir la couleur", "À créer la base de données"], 0, "Chaque appel ajoute sa fin : <code>/posts</code>, <code>/users</code>…"]],
    cartes: [["Appel axios pour créer un post ?", "<code>api.post('/posts', { title: 'Salut' })</code>"], ["Quand <code>then</code> s'exécute-t-il ?", "Quand la réponse <b>arrive</b>, pas tout de suite."]]
  },
  {
    id: 'ch03-04', titre: 'La mémoire du composant : <code>useState</code>', court: 'useState',
    resume: "Garder une valeur et mettre l'écran à jour quand elle change.",
    motsCles: 'usestate etat state setstate composant hook rendu compteur jsx props',
    essentiel: ["Un <strong>composant</strong> est une fonction qui renvoie du JSX.", "<code>const [count, setCount] = useState(0);</code> : la valeur, la fonction pour la changer, la valeur de départ.", "On change <strong>toujours</strong> la valeur avec <code>setCount</code>. C'est ce qui rafraîchit l'écran."],
    clair: "Un <strong>tableau blanc</strong> dans une salle de classe. Tout le monde regarde le tableau. Si tu changes le chiffre dans ta tête, personne ne le voit. Il faut l'écrire au tableau : c'est le rôle de <code>setCount</code>.",
    devine: ["on écrit <code>count = count + 1</code> sans <code>setCount</code>. L'écran change-t-il ?", "<p>Non. React ne sait pas que la valeur a changé. Lance le scénario « Sans setCount ».</p>"],
    carte: ['react'],
    definition: H`<p>Un <strong>composant</strong> est un morceau de page réutilisable. C'est une fonction dont le nom commence par une <strong>majuscule</strong>.</p>
      <p>Le <strong>JSX</strong> est l'écriture qui ressemble à du HTML dans JavaScript. Entre accolades <code>{ }</code>, on met du JavaScript.</p>
      <p>L'<strong>état</strong> (<em>state</em>) est la mémoire du composant. <code>useState</code> la crée. Quand l'état change, React <strong>ré-affiche</strong> le composant.</p>
      <p>Les <strong>props</strong> sont différentes : ce sont des valeurs reçues du composant parent, comme les paramètres d'une fonction.</p>`,
    racine: H`<h4>Pourquoi pas une variable normale ?</h4><p>React exécute la fonction du composant à chaque affichage. Une variable normale repart donc de zéro à chaque fois. L'état, lui, est gardé par React entre deux affichages.</p>
      <h4>Pourquoi une fonction pour changer ?</h4><p>Appeler <code>setCount</code> fait deux choses : garder la nouvelle valeur, <strong>et</strong> prévenir React qu'il faut ré-afficher.</p>`,
    schema: SCENE({ titre: 'Un clic, un nouvel affichage', sous: "Regarde la mémoire de React et l'écran.", h: 380,
      objets: [{ id: 'nav', type: 'nav', x: 2, y: 22, w: 40, h: 50 }, { id: 'f', x: 56, y: 8, w: 41, h: 28, t: 'Compteur()', s: 'le composant' }, { id: 'm', x: 56, y: 58, w: 41, h: 28, t: 'Mémoire de React', s: 'count' }, { id: 'req', type: 'tok', c: 'val', at: 'nav', t: 'clic' }],
      scenarios: [{ nom: 'Avec setCount', onglets: [{ t: 'React', lang: 'js', code: H`
        function Compteur() {
          const [count, setCount] = useState(0);

          return (
            <button onClick={() => setCount(count + 1)}>
              {count}
            </button>
          );
        }` }], steps: [
        ["Premier affichage. React crée la mémoire avec <b>0</b>.", null, { url: '/', page: '<mark>0</mark>', v: { m: '<big>0</big>' }, hl: [2], st: { m: 'on' }, show: { req: false } }],
        ["L'utilisateur clique. La fonction de <code>onClick</code> s'exécute.", 'nav>f', { hl: [5], st: { m: '' }, show: { req: true } }],
        ["<code>setCount(1)</code> écrit <b>1</b> dans la mémoire.", 'f>m', { v: { m: '<big>1</big>' }, hl: [5] }],
        ["React exécute <b>encore</b> la fonction. Cette fois, <code>count</code> vaut 1.", 'm>f', { hl: [1, 2] }],
        ["Le nouvel affichage montre 1.", 'f>nav', { page: '<mark>1</mark>', hl: [6], show: { req: false } }] ] },
      { nom: 'Sans setCount', onglets: [{ t: 'React', lang: 'js', code: H`
        function Compteur() {
          let count = 0;

          return (
            <button onClick={() => { count = count + 1; }}>
              {count}
            </button>
          );
        }` }], steps: [
        ["Ici, <code>count</code> est une variable normale.", null, { url: '/', page: '<mark>0</mark>', v: { m: 'vide' }, hl: [2], st: { m: 'off' }, show: { req: false } }],
        ["On clique. La variable passe bien à 1…", 'nav>f', { hl: [5], show: { req: true }, v: { f: 'count = 1' } }],
        ["… mais React <b>n'est pas prévenu</b>. Il ne ré-affiche rien.", null, { st: { f: 'bad' } }],
        ["L'écran montre toujours <b>0</b>.", null, { st: { nav: 'bad' }, hl: [6] }] ] }] }),
    code: H`${JS('src/components/Compteur.js')`
        import { useState } from 'react';

        function Compteur() {
          const [count, setCount] = useState(0);    // départ : 0

          return (
            <div>
              <h2>Compteur : {count}</h2>
              <button onClick={() => setCount(count + 1)}>+1</button>
              <button onClick={() => setCount(0)}>Reset</button>
            </div>
          );
        }

        export default Compteur;
      `}<ul><li><code>{count}</code> : affiche la valeur.</li><li><code>onClick={() =&gt; …}</code> : la fonction à exécuter <strong>au clic</strong>.</li><li>Les crochets <code>[count, setCount]</code> donnent deux noms : la valeur, puis la fonction. Par habitude, la fonction commence par <code>set</code>.</li></ul>
      <p>La valeur de départ peut être un nombre <code>0</code>, un texte <code>''</code> ou une liste vide <code>[]</code>.</p>`,
    ecrire: [{ lang: 'js', fichier: 'src/components/Likes.js',
      consigne: H`<p>Complète le composant <code>Likes</code> : un état <code>likes</code> qui commence à <code>0</code>, et un bouton qui ajoute 1 à chaque clic et affiche le nombre.</p>`,
      depart: `
        import { useState } from 'react';

        function Likes() {
          // 1. l'état

          return (
            <button>
            </button>
          );
        }`,
      indices: ["L'état : <code>const [ … , … ] = useState( … );</code>", "Le bouton a besoin de <code>onClick={() =&gt; … }</code>.", "Pour afficher la valeur dans le JSX : <code>{likes}</code>."],
      solution: `
        import { useState } from 'react';

        function Likes() {
          const [likes, setLikes] = useState(0);

          return (
            <button onClick={() => setLikes(likes + 1)}>
              {likes}
            </button>
          );
        }`,
      attendus: [["L'état <code>likes</code>, départ 0", 'const [likes, setLikes] = useState(0)', "Écris <code>const [likes, setLikes] = useState(0);</code> : les noms doivent être ceux-là."], ["Le clic", '<button … onClick={', "Ajoute <code>onClick</code> au bouton."], ["Ajouter 1 avec <code>setLikes</code>", ['() => setLikes(likes + 1)', '() => { setLikes(likes + 1)', 'setLikes(_p => _p + 1)'], "Dans <code>onClick</code>, donne une fonction qui appelle <code>setLikes(likes + 1)</code>."], ["Le nombre affiché", '> … {likes} … </button>', "Mets <code>{likes}</code> entre les balises du bouton."]] }],
    erreurs: CALL('warn', 'Appeler la fonction au lieu de la donner', H`<p><code>onClick={setCount(count + 1)}</code> s'exécute <strong>pendant l'affichage</strong>, en boucle. React s'arrête : « Too many re-renders ». Il faut <code>onClick={() =&gt; setCount(count + 1)}</code>.</p>`) + CALL('warn', 'Donner un nom en minuscule au composant', H`<p><code>&lt;compteur /&gt;</code> est lu comme une balise HTML inconnue. Un composant commence par une majuscule.</p>`),
    prerequis: '<a href="#ch01-02">1.2</a>',
    bug: { titre: "Le bouton ne change jamais l'écran. Trouve la ligne.", lang: 'js', code: H`
        function Panier() {
          let [total, setTotal] = useState(0);

          function ajouter() {
            total = total + 1;
          }

          return <button onClick={ajouter}>{total}</button>;
        }`, lignes: [5], indice: "Comment prévient-on React ?", expl: "On ne modifie pas l'état directement. Il faut <code>setTotal(total + 1);</code>" },
    examen: [["Que fait <code>const [count, setCount] = useState(0);</code> ?", "<p>Cela crée un état. <code>count</code> est la valeur, <code>setCount</code> la fonction qui la change et provoque un nouvel affichage, <code>0</code> la valeur de départ.</p>"], ["Quelle est la différence entre props et état ?", "<p>Les <strong>props</strong> viennent du parent et ne se modifient pas. L'<strong>état</strong> appartient au composant, qui peut le changer avec sa fonction <code>set…</code>.</p>"]],
    quiz: [["Que se passe-t-il quand on appelle <code>setCount(5)</code> ?", ["React ré-affiche le composant avec 5", "La page se recharge", "Rien"], 0, "L'état change, donc le composant est ré-affiché."], ["Quelle est la bonne écriture ?", ["<code>onClick={setCount(1)}</code>", "<code>onClick={() =&gt; setCount(1)}</code>", "<code>onClick=\"setCount(1)\"</code>"], 1, "On donne une fonction, on ne l'appelle pas."], ["Quelle valeur de départ pour une liste ?", ["<code>useState(0)</code>", "<code>useState([])</code>", "<code>useState()</code>"], 1, "Une liste vide : <code>map</code> marchera dès le premier affichage."]],
    cartes: [["Les trois parties de <code>const [a, setA] = useState(0)</code> ?", "La <b>valeur</b>, la <b>fonction</b> qui la change, la valeur de <b>départ</b>."]]
  },
  {
    id: 'ch03-05', titre: 'Charger et afficher une liste', court: 'useEffect et map',
    resume: "useEffect charge les données au bon moment, map les transforme en éléments.",
    motsCles: 'useeffect map key liste chargement loading dependances tableau vide effet affichage',
    essentiel: ["<code>useEffect(() =&gt; { … }, [])</code> : exécute le code <strong>une fois</strong>, après le premier affichage.", "<code>posts.map(post =&gt; &lt;li key={post.id}&gt;…&lt;/li&gt;)</code> : un élément par donnée.", "L'ordre : affichage vide → chargement → <code>setPosts</code> → affichage plein."],
    clair: "Tu ouvres ton restaurant. D'abord tu installes les tables (<strong>premier affichage</strong>), ensuite <strong>une seule fois</strong> tu téléphones au fournisseur (<code>useEffect</code>). Quand la livraison arrive, tu remplis les tables (<code>setPosts</code>).",
    devine: ["on oublie les crochets <code>[]</code> à la fin de <code>useEffect</code>. Combien de requêtes partent ?", "<p>Une <strong>infinité</strong>. Chaque réponse ré-affiche, et chaque affichage relance l'appel. Lance « Sans les [] ».</p>"],
    carte: ['react', 'json'],
    definition: H`<p>Un <strong>effet</strong> est une action en plus de l'affichage : appeler une API, par exemple. On l'écrit dans <code>useEffect</code>.</p>
      <p>Le deuxième élément est la <strong>liste des dépendances</strong> : « relance l'effet si une de ces valeurs change ». Une liste vide <code>[]</code> veut dire : une seule fois.</p>
      <p><code>map</code> parcourt une liste et fabrique une nouvelle liste de même taille. <code>key</code> est une étiquette <strong>unique</strong> pour que React reconnaisse chaque élément.</p>`,
    racine: H`<h4>Pourquoi ne pas appeler l'API directement dans le composant ?</h4><p>La fonction du composant s'exécute à <strong>chaque</strong> affichage. L'appel partirait donc à chaque fois. <code>useEffect</code> choisit le bon moment.</p>
      <h4>Pourquoi une liste vide au départ ?</h4><p>Le premier affichage a lieu <strong>avant</strong> la réponse. Avec <code>useState([])</code>, <code>map</code> parcourt zéro élément, sans erreur.</p>`,
    schema: PIPE({ titre: "De l'écran vide à la liste", sous: "Quatre moments, toujours dans le même ordre.",
      b: [['f', 'PostList()', 'le composant'], ['m', 'État posts', '', 'data', 1.2], ['a', 'API Laravel', 'GET /api/posts']],
      scenarios: [{ nom: 'Avec []', onglets: [{ t: 'React', lang: 'js', code: H`
        const [posts, setPosts] = useState([]);

        useEffect(() => {
          api.get('/posts')
            .then(res => setPosts(res.data));
        }, []);

        return (
          <ul>
            {posts.map(p => <li key={p.id}>{p.title}</li>)}
          </ul>
        );` }, HTTP], steps: [
        ["<b>1. Premier affichage.</b> La liste est vide, donc l'écran aussi.", 'f>nav', { url: '/', page: '<em>(liste vide)</em>', req: '…', v: { m: '[ ]' }, hl: [1, 10], st: { nav: '' } }],
        ["<b>2. L'effet démarre</b>, une fois l'écran affiché. L'appel part.", 'f>a', { req: 'GET', hl: [3, 4], out: '> GET /api/posts' }],
        ["<b>3. La réponse arrive.</b> <code>setPosts</code> remplit l'état.", 'a>m', { req: '200', hl: [5], out: ['< 200 OK', '[{"id":1,…},{"id":2,…}]'], v: { m: '1 · Salut<br>2 · Cours' } }],
        ["L'état a changé : React exécute encore le composant.", 'm>f', { req: 'posts', hl: [10] }],
        ["<b>4. Deuxième affichage.</b> <code>map</code> fabrique un <code>&lt;li&gt;</code> par post. L'effet ne repart pas, grâce à <code>[]</code>.", 'f>nav', { page: '• Salut<br>• Cours', hl: [6, 10] }] ] },
      { nom: 'Sans les []', onglets: [{ t: 'React', lang: 'js', code: H`
        const [posts, setPosts] = useState([]);

        useEffect(() => {
          api.get('/posts')
            .then(res => setPosts(res.data));
        });` }, HTTP], steps: [
        ["Il manque <code>, []</code> à la ligne 6. L'effet s'exécute après <b>chaque</b> affichage.", 'f>nav', { url: '/', page: '<em>(liste vide)</em>', req: '…', v: { m: '[ ]' }, hl: [6], st: { nav: '' } }],
        ["Appel n° 1.", 'f>a', { req: 'GET', hl: [4], out: '> GET /api/posts' }],
        ["La réponse change l'état, donc React ré-affiche…", 'a>m, m>f', { v: { m: '1 · Salut' }, hl: [5], out: '< 200 OK' }],
        ["… et l'effet repart. Appel n° 2, puis 3, puis 4…", 'f>a', { hl: [4], out: ['> GET /api/posts', '> GET /api/posts', '> GET /api/posts'], st: { a: 'bad', f: 'bad' } }],
        ["<b>Boucle sans fin.</b> Le serveur est inondé de requêtes.", null, { st: { nav: 'bad' }, hl: [6] }] ] }] }),
    code: H`${JS('src/components/PostList.js')`
        import { useEffect, useState } from 'react';
        import api from '../api';

        function PostList() {
          const [posts, setPosts] = useState([]);
          const [loading, setLoading] = useState(true);

          useEffect(() => {
            api.get('/posts').then(res => {
              setPosts(res.data);
              setLoading(false);
            });
          }, []);

          if (loading) return <p>Chargement…</p>;

          return (
            <ul>
              {posts.map(post => (
                <li key={post.id}>{post.title}</li>
              ))}
            </ul>
          );
        }

        export default PostList;
      `}<ul><li><code>loading</code> : un état vrai ou faux, pour afficher « Chargement… ».</li><li><code>key={post.id}</code> : l'identifiant vient de la base, il est unique.</li></ul>
      ${CALL('info', 'Tu vois deux requêtes en développement ?', H`<p>C'est normal. Le mode strict de React (<code>StrictMode</code>) exécute l'effet deux fois, seulement en développement, pour t'aider à trouver des erreurs.</p>`)}`,
    ecrire: [{ lang: 'js', fichier: 'src/components/FilmList.js',
      consigne: H`<p>Complète <code>FilmList</code> : charge <code>/films</code> <strong>une seule fois</strong>, range la réponse dans <code>films</code>, puis affiche le <code>titre</code> de chaque film dans un <code>&lt;li&gt;</code> avec une clé.</p>`,
      depart: `
        function FilmList() {
          const [films, setFilms] = useState([]);

          // charger les films

          return (
            <ul>
            </ul>
          );
        }`,
      indices: ["Le chargement va dans <code>useEffect(() =&gt; { … }, []);</code>", "Dans <code>then</code> : <code>setFilms(res.data)</code>.", "Dans la liste : <code>{films.map(film =&gt; &lt;li key={…}&gt;…&lt;/li&gt;)}</code>"],
      solution: `
        function FilmList() {
          const [films, setFilms] = useState([]);

          useEffect(() => {
            api.get('/films').then(res => setFilms(res.data));
          }, []);

          return (
            <ul>
              {films.map(film => (
                <li key={film.id}>{film.titre}</li>
              ))}
            </ul>
          );
        }`,
      attendus: [["L'effet", 'useEffect(() => {', "Mets l'appel dans <code>useEffect(() =&gt; { … })</code>."], ["L'appel à <code>/films</code>", "useEffect(() => { … api.get('/films')", "Dans l'effet, appelle <code>api.get('/films')</code>."], ["La réponse rangée dans l'état", ['_r => setFilms(_r.data)', '(_r) => setFilms(_r.data)', '_r => { setFilms(_r.data)', '(_r) => { setFilms(_r.data)'], "Dans <code>then</code>, appelle <code>setFilms(res.data)</code>."], ["La liste de dépendances vide", 'useEffect(() => { … }, [])', "Ajoute <code>, []</code> avant la parenthèse finale : une seule exécution."], ["Le parcours avec <code>map</code>", ['{films.map(', '{ films.map('], "Dans <code>&lt;ul&gt;</code>, écris <code>{films.map( … )}</code>."], ["La clé unique", 'key={_f.id}', "Donne à chaque <code>&lt;li&gt;</code> : <code>key={film.id}</code>."], ["Le titre affiché", '{_f.titre}', "Affiche <code>{film.titre}</code> dans le <code>&lt;li&gt;</code>."]] }],
    erreurs: CALL('warn', 'Oublier key', H`<p>React affiche un avertissement : « Each child in a list should have a unique "key" prop ». Utilise l'<code>id</code> de la base.</p>`) + CALL('warn', '« posts.map is not a function »', H`<p>L'état n'est pas une liste. Vérifie la valeur de départ (<code>[]</code>) et ce que renvoie vraiment l'API avec <code>console.log(res.data)</code>.</p>`),
    prerequis: '<a href="#ch03-03">3.3</a> <a href="#ch03-04">3.4</a>',
    bug: { titre: "Le serveur reçoit des centaines de requêtes. Trouve la ligne.", lang: 'js', code: H`
        const [avis, setAvis] = useState([]);

        useEffect(() => {
          api.get('/avis').then(res => setAvis(res.data));
        });

        return <p>{avis.length} avis</p>;`, lignes: [5], indice: "Combien de fois l'effet doit-il s'exécuter ?", expl: "Il manque la liste de dépendances. Il faut <code>}, []);</code>." },
    examen: [["Expliquez le rôle de <code>[]</code> dans <code>useEffect(…, [])</code>.", "<p>C'est la liste des dépendances. Vide, elle demande d'exécuter l'effet une seule fois, après le premier affichage. Sans elle, l'effet repart après chaque affichage.</p>"], ["Pourquoi faut-il une <code>key</code> dans une liste ?", "<p>Pour que React reconnaisse chaque élément entre deux affichages, et modifie seulement ce qui a changé.</p>"], ["Que fait <code>map</code> ?", "<p>Elle parcourt une liste et renvoie une nouvelle liste de même taille, avec chaque élément transformé.</p>"]],
    quiz: [["Quand s'exécute <code>useEffect(…, [])</code> ?", ["Avant le premier affichage", "Une fois, après le premier affichage", "À chaque clic"], 1, "L'écran s'affiche d'abord, l'effet ensuite."], ["<code>[20, 50].map(x =&gt; x * 3)</code> donne…", ["<code>[60, 150]</code>", "<code>210</code>", "<code>[20, 50, 3]</code>"], 0, "Même taille, chaque valeur transformée."], ["Quelle est la meilleure <code>key</code> ?", ["Le titre", "L'<code>id</code> de la base", "Toujours 1"], 1, "Elle doit être unique et ne pas changer."]],
    cartes: [["Les 4 moments d'un chargement ?", "Affichage vide → appel → <code>setPosts</code> → affichage plein."], ["À quoi sert <code>[]</code> dans <code>useEffect</code> ?", "À exécuter l'effet <b>une seule fois</b>."]]
  },
  {
    id: 'ch03-06', titre: 'CORS : autoriser React', court: 'CORS',
    resume: "Pourquoi le navigateur bloque parfois une réponse pourtant correcte.",
    motsCles: 'cors origine origin port access-control-allow-origin config cors.php config:publish bloque preflight options',
    essentiel: ["Une <strong>origine</strong> = protocole + domaine + port. <code>:3000</code> et <code>:8000</code> sont deux origines.", "C'est le <strong>navigateur</strong> qui bloque, pas Laravel.", "On autorise React dans <code>config/cors.php</code>, côté <strong>Laravel</strong>."],
    clair: "Un vigile garde l'immeuble de l'utilisateur. Un colis arrive d'une autre adresse. Le vigile demande : « l'expéditeur a-t-il <strong>signé une autorisation</strong> pour toi ? » Pas de signature : il garde le colis.",
    devine: ["l'erreur CORS apparaît dans React. Dans quel projet faut-il la corriger ?", "<p>Dans <strong>Laravel</strong>. C'est lui qui doit donner l'autorisation dans sa réponse.</p>"],
    carte: ['react', 'middleware'],
    definition: H`<p><strong>CORS</strong> est une règle de sécurité du navigateur. Une page venue d'une origine ne peut pas lire la réponse d'une autre origine, sauf si celle-ci l'autorise.</p>
      <p>L'autorisation est un en-tête de la réponse : <code>Access-Control-Allow-Origin: http://localhost:3000</code>.</p>`,
    racine: H`<h4>Contre quel danger ?</h4><p>Tu es connecté à ta banque. Tu ouvres un site piégé. Sans cette règle, son JavaScript pourrait lire les données de ta banque avec ton navigateur.</p>
      <h4>Pourquoi ça marche dans l'adresse du navigateur, mais pas dans React ?</h4><p>Quand tu tapes l'adresse toi-même, aucune autre page ne demande la réponse : CORS ne s'applique pas. Avec Postman non plus, car ce n'est pas un navigateur.</p>`,
    schema: PIPE({ titre: "L'autorisation est dans la réponse", sous: "Même requête, un en-tête de différence.",
      b: [['v', 'Le navigateur vérifie', 'origine autorisée ?'], ['a', 'API Laravel', 'localhost:8000'], ['c', 'config/cors.php', '', 'data', 0.9]],
      onglets: [{ t: 'config/cors.php', code: H`
        'paths' => ['api/*'],
        'allowed_origins' => ['http://localhost:3000'],` }, HTTP],
      scenarios: [{ nom: 'Autorisé', steps: [
        ["React tourne sur le port <b>3000</b>. Il appelle le port <b>8000</b> : une autre origine.", null, { url: 'localhost:3000', page: '<em>chargement…</em>', req: 'GET', v: { c: ':3000 autorisé' }, out: ['> GET /api/posts', 'Origin: http://localhost:3000'] }],
        ["La requête part, avec l'origine de React.", 'nav>a'],
        ["Laravel lit sa liste d'origines autorisées.", 'a>c', { hl: [2] }],
        ["Il ajoute l'<b>autorisation</b> à la réponse.", 'a>v', { req: '200', out: ['< 200 OK', 'Access-Control-Allow-Origin: http://localhost:3000'] }],
        ["Le navigateur voit l'autorisation. Il donne la réponse à React.", 'v>nav', { page: 'Salut<br>Cours', st: { v: 'ok' } }] ] },
      { nom: 'Bloqué', onglets: [{ t: 'config/cors.php', code: H`
        'paths' => ['api/*'],
        'allowed_origins' => ['http://localhost:5173'],` }, HTTP], steps: [
        ["Ici, Laravel autorise seulement le port <b>5173</b>. React est sur 3000.", null, { url: 'localhost:3000', page: '<em>chargement…</em>', req: 'GET', v: { c: ':5173 autorisé' }, hl: [2], out: ['> GET /api/posts', 'Origin: http://localhost:3000'] }],
        ["Laravel reçoit la requête et travaille <b>normalement</b>.", 'nav>a'],
        ["La réponse est correcte, mais elle autorise une <b>autre</b> origine.", 'a>v', { req: '200', out: ['< 200 OK', 'Access-Control-Allow-Origin: http://localhost:5173'] }],
        ["Le navigateur <b>garde</b> la réponse. React ne reçoit qu'une erreur.", 'v>nav', { page: 'Network Error', st: { v: 'bad', nav: 'bad', req: 'bad' }, out: '! Blocked by CORS policy' }] ] }] }),
    code: H`<p>Pour modifier le réglage, on copie d'abord le fichier dans le projet :</p>${O`
        $ php artisan config:publish cors
      `}${PHP('config/cors.php')`
        return [
            'paths' => ['api/*'],                               // quelles adresses
            'allowed_methods' => ['*'],                         // GET, POST, PUT…
            'allowed_origins' => ['http://localhost:3000'],     // qui a le droit
            'allowed_headers' => ['*'],
        ];
      `}<p>L'étoile <code>*</code> veut dire « tout ». L'origine s'écrit <strong>sans barre finale</strong>.</p>
      ${CALL('version', 'Et si je ne touche à rien ?', H`<p>Dans Laravel 13, le réglage par défaut accepte <strong>toutes</strong> les origines pour <code>api/*</code>. Tu n'auras donc souvent aucune erreur. Pour un vrai site, écris seulement l'adresse de ton frontend.</p>`)}`,
    ecrire: [{ fichier: 'config/cors.php',
      consigne: H`<p>Ton React tourne avec Vite, sur <code>http://localhost:5173</code>. Complète le réglage pour autoriser <strong>seulement</strong> cette origine, sur les adresses <code>api/*</code>.</p>`,
      depart: `
        return [
            'paths' => [],
            'allowed_methods' => ['*'],
            'allowed_origins' => [],
            'allowed_headers' => ['*'],
        ];`,
      indices: ["<code>paths</code> contient les adresses de l'API.", "<code>allowed_origins</code> contient l'adresse complète de React : protocole, domaine et port."],
      solution: `
        return [
            'paths' => ['api/*'],
            'allowed_methods' => ['*'],
            'allowed_origins' => ['http://localhost:5173'],
            'allowed_headers' => ['*'],
        ];`,
      attendus: [["Les adresses <code>api/*</code>", "'paths' => ['api/*'", "Mets <code>'api/*'</code> dans <code>paths</code>."], ["L'origine de React", "'allowed_origins' => ['http://localhost:5173']", "Mets seulement <code>'http://localhost:5173'</code> dans <code>allowed_origins</code>."], ["Le <code>return</code> du tableau", 'return [ … ];', "Garde <code>return [ … ];</code>."]],
      note: H`<p>Attention : dans le vrai fichier, <code>'http://localhost:5173/'</code> avec une barre à la fin ne marche pas.</p>` }],
    erreurs: CALL('warn', 'Chercher l\'erreur dans React', H`<p>Aucune ligne de React ne peut enlever ce blocage. L'autorisation vient de Laravel.</p>`) + CALL('warn', 'Croire à une erreur CORS alors que Laravel plante', H`<p>Regarde l'onglet <strong>Réseau</strong> du navigateur (F12). Si le code est 500, ou si le serveur est arrêté, corrige d'abord cela.</p>`),
    prerequis: '<a href="#ch03-01">3.1</a> <a href="#ch03-03">3.3</a>',
    bug: { titre: "React tourne sur http://localhost:3000, mais le navigateur bloque. Trouve la ligne.", code: H`
        return [
            'paths' => ['api/*'],
            'allowed_methods' => ['*'],
            'allowed_origins' => ['http://localhost:8000'],
            'allowed_headers' => ['*'],
        ];`, lignes: [4], indice: "Qui doit être autorisé : React ou Laravel ?", expl: "8000 est l'adresse de <strong>Laravel</strong>. Il faut autoriser celle de <strong>React</strong> : <code>'http://localhost:3000'</code>." },
    examen: [["Qu'est-ce qu'une origine ? Donnez un exemple.", "<p>C'est le protocole, le domaine et le port réunis. <code>http://localhost:3000</code> et <code>http://localhost:8000</code> sont deux origines différentes, à cause du port.</p>"], ["Une requête marche dans Postman mais pas dans React. Pourquoi ?", "<p>CORS est appliqué par le navigateur. Postman n'est pas un navigateur, il ne bloque donc rien. Il faut autoriser l'origine de React dans <code>config/cors.php</code>.</p>"]],
    quiz: [["Qui bloque la réponse ?", ["Laravel", "Le navigateur", "La base de données"], 1, "Laravel a répondu, mais sans la bonne autorisation."], ["Où règle-t-on CORS ?", ["<code>src/App.js</code>", "<code>config/cors.php</code>", "<code>package.json</code>"], 1, "Dans le projet Laravel."], ["<code>localhost:3000</code> et <code>localhost:8000</code> ont-ils la même origine ?", ["Oui", "Non, le port est différent", "Seulement avec Vite"], 1, "Un port différent suffit."]],
    cartes: [["Qui bloque avec CORS, et où corrige-t-on ?", "Le <b>navigateur</b> bloque. On corrige dans <b>Laravel</b> : <code>config/cors.php</code>."]]
  }
  ]
});
})();
