/* Chapitre 01 — Introduction : qui fait quoi, installer, se repérer (Laravel 13, React 19) */
JR.registerChapter({
  id: 'ch01',
  workflow: [
    { t: 'Comprendre les rôles', d: "<strong>React</strong> affiche. <strong>Laravel</strong> travaille sur les données. Une <strong>API</strong> les relie.", n: ['ch01-01', 'ch01-02'] },
    { t: 'Lancer les projets', d: "Deux projets, deux terminaux, deux adresses.", n: ['ch01-03'] },
    { t: 'Se repérer', d: "Savoir dans quel dossier écrire, et garder les secrets dans <code>.env</code>.", n: ['ch01-04'] }
  ],
  intro: H`<p>Ce module suit le cours, avec le montage que tu utilises : <strong>Laravel pour l'API, React pour l'interface</strong>.</p>
    <ul><li><strong>Versions</strong> : Laravel 13 (PHP 8.3 ou plus) et React 19.</li>
    <li>Tu dois connaître les bases de PHP et de JavaScript : variables, fonctions, tableaux.</li>
    <li>Sur chaque notion, la ligne « <strong>Tu es ici</strong> » montre l'étape du trajet que tu étudies.</li></ul>`,
  notions: [
  {
    id: 'ch01-01', titre: 'Front, back et API', court: 'Front, back, API',
    resume: "Pourquoi il y a deux programmes, et comment ils se parlent.",
    motsCles: 'frontend backend api spa mpa statique dynamique client serveur ajax framework react laravel',
    essentiel: [
      "Le <strong>frontend</strong> (React) est ce que l'utilisateur voit. Il tourne dans le navigateur.",
      "Le <strong>backend</strong> (Laravel) vérifie et garde les données. Il tourne sur le serveur.",
      "L'<strong>API</strong> est la liste des demandes que React peut faire à Laravel. Les réponses sont en JSON."
    ],
    clair: "Un restaurant. La <strong>salle</strong> est le frontend : le client y voit le menu. La <strong>cuisine</strong> est le backend : on y prépare les plats. Le <strong>serveur</strong> qui porte les commandes est l'API. Le client n'entre jamais en cuisine.",
    devine: ["tu cliques sur « Ajouter » dans une application React. La page entière se recharge-t-elle ?", "<p>Non. React envoie une petite demande en arrière-plan et change <strong>seulement la partie utile</strong>. Compare les deux scénarios.</p>"],
    carte: ['react', 'json'],
    definition: H`
      <p>Un site <strong>statique</strong> est une série de fichiers HTML. Tout le monde voit la même chose.</p>
      <p>Un site <strong>dynamique</strong> change selon les données : ton compte, tes messages, tes posts.</p>
      <ul>
        <li><strong>Frontend</strong> : pages, boutons, formulaires. Langages : HTML, CSS, JavaScript.</li>
        <li><strong>Backend</strong> : règles, sécurité, base de données. Ici en PHP.</li>
        <li><strong>API</strong> : un ensemble d'adresses qui renvoient des <strong>données</strong>, pas des pages.</li>
        <li><strong>Framework</strong> : un cadre avec une organisation et des outils prêts. Laravel est un framework PHP.</li>
      </ul>
      <p>Une <strong>SPA</strong> (application monopage) charge une seule page au début. Ensuite, JavaScript demande les données et met la page à jour. React sert à faire cela.</p>`,
    racine: H`
      <h4>Pourquoi séparer en deux ?</h4>
      <ul><li><strong>Plus rapide</strong> : on ne recharge pas toute la page à chaque clic.</li>
      <li><strong>Réutilisable</strong> : la même API peut servir un site React et une application mobile.</li>
      <li><strong>Plus sûr</strong> : la base de données reste cachée derrière Laravel.</li></ul>
      <h4>La règle à ne jamais oublier</h4>
      <p>Tout ce qui est dans le navigateur peut être modifié par l'utilisateur. Donc le backend <strong>vérifie toujours</strong> ce qu'il reçoit.</p>
      <h4>Les limites d'une SPA</h4>
      <p>Le référencement dans Google est plus difficile. Le bouton « retour » demande un outil spécial, comme React Router.</p>`,
    schema: SCENE({
      titre: 'Site classique ou React + API', sous: 'Même clic, deux façons de répondre.', h: 390,
      objets: [{ id: 'nav', type: 'nav', x: 2, y: 20, w: 42, h: 56 }, { id: 'srv', x: 60, y: 10, w: 36, h: 28, t: 'Laravel', s: 'le serveur' }, { id: 'db', type: 'data', x: 60, y: 58, w: 36, h: 32, t: 'Base' }, { id: 'req', type: 'tok', at: 'nav' }],
      scenarios: [
        { nom: 'Site classique', onglets: [JR.HTTP], steps: [
          ["La page affiche un menu et la liste des posts.", null, { url: '/posts', page: '<em>menu</em>Salut<em>pied de page</em>', req: 'GET', v: { db: 'Salut<br>Cours' } }],
          ["On clique sur « Actualiser ». Le navigateur demande <b>toute la page</b>.", 'nav>srv', { page: '<em>page blanche…</em>', out: '> GET /posts' }],
          ["Laravel lit les données.", 'srv>db'],
          ["Il fabrique une <b>page HTML complète</b> et la renvoie.", 'srv>nav', { req: '200', page: '<em>menu</em>Salut<br>Cours<em>pied de page</em>', out: ['< 200 OK', '<html> menu + liste + pied de page </html>'] }]
        ] },
        { nom: 'React + API', onglets: [JR.HTTP], steps: [
          ["Même page, mais fabriquée par <b>React</b> dans le navigateur.", null, { url: '/posts', page: '<em>menu</em>Salut<em>pied de page</em>', req: 'GET', v: { db: 'Salut<br>Cours' } }],
          ["On clique. React demande <b>seulement les données</b>. La page reste affichée.", 'nav>srv', { out: '> GET /api/posts' }],
          ["Laravel lit les données.", 'srv>db'],
          ["Il renvoie un petit texte JSON.", 'srv>nav', { req: '200', out: ['< 200 OK', '[{"title":"Salut"},{"title":"Cours"}]'] }],
          ["React change <b>uniquement la liste</b>. Le menu n'a pas bougé.", null, { page: '<em>menu</em>Salut<br><mark>Cours</mark><em>pied de page</em>' }]
        ] }]
    }),
    code: H`
      <p>Les deux côtés d'une même demande. D'abord <strong>Laravel</strong>, qui répond :</p>
      ${PHP('Backend · routes/api.php')`
        Route::get('/etudiant', function () {
            return ['nom' => 'Rami', 'age' => 23];   // des données
        });
      `}
      <p>Puis ce qui voyage sur le réseau, du <strong>JSON</strong> :</p>
      ${JS('Réponse JSON')`
        { "nom": "Rami", "age": 23 }
      `}
      <p>Enfin <strong>React</strong>, qui l'affiche :</p>
      ${JS('Frontend · React')`
        <h2>Salut {etudiant.nom}</h2>
      `}
      <p>Ne cherche pas à tout comprendre maintenant : retiens seulement <strong>qui fait quoi</strong>.</p>`,
    ecrire: [{
      lang: 'js', fichier: 'film.json',
      consigne: H`<p>Écris en JSON un film : <code>titre</code> vaut <code>Dune</code> (un texte) et <code>annee</code> vaut <code>2021</code> (un nombre).</p>`,
      indices: ["Le tout est entre accolades <code>{ }</code>.", "Chaque clé est entre guillemets <b>doubles</b>, suivie de deux-points.", "Un nombre s'écrit sans guillemets."],
      solution: '{\n    "titre": "Dune",\n    "annee": 2021\n}',
      attendus: [["Les accolades autour", '{ … }', "Commence par <code>{</code> et finis par <code>}</code>."],
        ["<code>titre</code> vaut <code>Dune</code>", '"titre": "Dune"', "Écris la clé <code>\"titre\"</code>, puis <code>:</code>, puis le texte entre guillemets."],
        ["<code>annee</code> vaut 2021, sans guillemets", '"annee": 2021', "Un nombre n'a pas de guillemets."],
        ["Une virgule entre les deux", ['"Dune",', '2021,'], "Sépare les deux lignes par une virgule."]]
    }],
    erreurs: CALL('warn', 'Vérifier seulement dans React', H`<p>Un contrôle fait dans la page peut être contourné. Il aide l'utilisateur, mais il ne protège rien. Laravel doit contrôler aussi.</p>`) +
      CALL('warn', 'Croire que React parle à la base de données', H`<p>React ne touche jamais la base. Il demande à Laravel, et c'est Laravel qui lit ou écrit.</p>`),
    prerequis: '',
    bug: { titre: "Ce JSON est refusé. Trouve la ligne fausse.", lang: 'js', code: H`
        {
            "nom": "Amal",
            age: 21,
            "ville": "Agadir"
        }`, lignes: [3], indice: "Compare les clés entre elles.", expl: "En JSON, <strong>toutes les clés</strong> sont entre guillemets doubles : <code>\"age\": 21</code>." },
    examen: [["Quelle est la différence entre frontend et backend ?", "<p>Le <strong>frontend</strong> est la partie visible, dans le navigateur. Le <strong>backend</strong> est la partie cachée, sur le serveur : il applique les règles, protège et gère les données.</p>"],
      ["Comparez une SPA et une application multi-pages (MPA).", "<p><strong>MPA</strong> : chaque clic recharge une page complète depuis le serveur. <strong>SPA</strong> : une seule page est chargée, puis JavaScript demande les données (Ajax) et met à jour une partie de la page. La SPA est plus fluide, mais son référencement est plus difficile.</p>"],
      ["Pourquoi utiliser un framework ?", "<p>Il donne une organisation et des outils prêts. On développe plus vite, on travaille mieux en équipe et la maintenance est plus simple.</p>"]],
    quiz: [["Où s'exécute le code React ?", ["Dans le navigateur", "Dans la base de données", "Dans PHP"], 0, "React est du JavaScript exécuté dans le navigateur."],
      ["Que renvoie une API à React ?", ["Une page HTML complète", "Des données JSON", "Du code PHP"], 1, "React fabrique la page lui-même."],
      ["Qui doit vérifier les données reçues ?", ["Seulement React", "Personne", "Toujours Laravel"], 2, "Un contrôle dans le navigateur peut être contourné."]],
    cartes: [["Qui affiche ? Qui garde les données ?", "<b>React</b> affiche. <b>Laravel</b> vérifie et garde les données."], ["Qu'est-ce qu'une API ?", "Un ensemble d'adresses qui renvoient des <b>données</b> (JSON), pas des pages."]]
  },
  {
    id: 'ch01-02', titre: 'MVC : un rôle par fichier', court: 'MVC',
    resume: "Modèle, Vue, Contrôleur : qui fait quoi, et où est la vue quand on utilise React.",
    motsCles: 'mvc modele vue controleur poo classe objet heritage injection patron',
    essentiel: [
      "<strong>Modèle</strong> : les données. <strong>Contrôleur</strong> : la logique. <strong>Vue</strong> : l'affichage.",
      "Avec une API, <strong>la vue est React</strong>. Laravel renvoie du JSON à la place.",
      "Un fichier = un seul rôle. On sait où chercher quand il y a un problème."
    ],
    clair: "Au restaurant : le <strong>contrôleur</strong> est le chef qui organise la commande, le <strong>modèle</strong> est le garde-manger, la <strong>vue</strong> est l'assiette présentée au client.",
    devine: ["avec React, quelle lettre de MVC n'est plus dans Laravel ?", "<p>Le <strong>V</strong>. La vue est maintenant React. Laravel garde le M et le C.</p>"],
    carte: ['controleur', 'modele', 'react'],
    definition: H`
      <p><strong>MVC</strong> est une façon de ranger le code en trois rôles.</p>
      <div class="table-wrap"><table><tr><th>Rôle</th><th>Question</th><th>Fichier</th></tr>
      <tr><td><strong>Modèle</strong></td><td>Quelles données ?</td><td><code>app/Models/Post.php</code></td></tr>
      <tr><td><strong>Contrôleur</strong></td><td>Que faut-il faire ?</td><td><code>app/Http/Controllers/PostController.php</code></td></tr>
      <tr><td><strong>Vue</strong></td><td>Que montrer ?</td><td>Un composant React</td></tr></table></div>
      <p>Laravel utilise la <strong>programmation orientée objet</strong> :</p>
      <ul><li><strong>Classe</strong> : un moule. Exemple : <code>Post</code>.</li>
      <li><strong>Objet</strong> : ce qu'on fabrique avec le moule. Exemple : le post n° 3.</li>
      <li><strong>Méthode</strong> : une action de l'objet.</li>
      <li><strong>Héritage</strong> : une classe reprend ce que sait faire une autre, avec <code>extends</code>.</li></ul>`,
    racine: H`
      <h4>Le problème</h4><p>En PHP simple, un même fichier mélange souvent les requêtes SQL, les calculs et le HTML. Changer une chose peut en casser une autre.</p>
      <h4>La solution</h4><p>On sépare. La liste est fausse ? Regarde le modèle. La mauvaise action s'exécute ? Le contrôleur. L'affichage est cassé ? React.</p>
      <h4>Et les vues de Laravel ?</h4><p>Laravel sait aussi fabriquer des pages HTML, dans <code>resources/views</code>. C'est utile pour un site sans React. Ici, on n'en a pas besoin.</p>`,
    schema: PIPE({
      titre: 'MVC avec React', sous: "Chacun fait une seule chose, puis passe la main.",
      b: [['c', 'Contrôleur', 'PostController'], ['m', 'Modèle', 'Post'], ['db', 'Table posts', '', 'data', 1.1]],
      onglets: [{ t: 'Contrôleur', code: H`
        class PostController extends Controller
        {
            public function index()
            {
                return Post::all();
            }
        }` }, JR.HTTP],
      scenarios: [{ nom: 'Lire les posts', steps: [
        ["L'utilisateur ouvre la liste. <b>React</b> a besoin des données.", null, { url: '/', page: '<em>chargement…</em>', req: 'GET', v: { db: '1 · Salut<br>2 · Cours' }, out: '> GET /api/posts' }],
        ["Le <b>contrôleur</b> reçoit la demande. Il décide quoi faire.", 'nav>c', { hl: [3] }],
        ["Il ne parle pas à la base lui-même. Il demande au <b>modèle</b>.", 'c>m', { hl: [5] }],
        ["Le modèle lit la <b>table</b>.", 'm>db'],
        ["Le contrôleur renvoie les données en JSON.", 'c>nav', { req: '200', out: ['< 200 OK', '[{"id":1,"title":"Salut"}, …]'] }],
        ["<b>React est la vue</b> : il transforme les données en page.", null, { page: 'Salut<br>Cours' }]
      ] }, { nom: 'Où chercher une panne ?', steps: [
        ["L'écran est cassé. Où est l'erreur ? On remonte le trajet.", null, { url: '/', page: '<em>rien ne s\'affiche</em>', req: '?', v: { db: '1 · Salut' } }],
        ["La réponse JSON est bonne mais l'écran est vide : l'erreur est dans <b>React</b>.", null, { st: { nav: 'bad' } }],
        ["La réponse est une erreur 500 : lis le message, souvent dans le <b>contrôleur</b>.", 'nav>c', { req: '500', st: { nav: '', c: 'bad' } }],
        ["Les données sont fausses ou vides : regarde le <b>modèle</b> et la <b>table</b>.", 'c>m, m>db', { req: '?', st: { c: '', db: 'bad' } }]
      ] }] }),
    code: H`
      ${PHP('app/Http/Controllers/PostController.php')`
        class PostController extends Controller   // hérite de Controller
        {
            public function index()               // une méthode = une action
            {
                return Post::all();               // demande les données au modèle
            }
        }
      `}
      <ul><li><code>extends Controller</code> : PostController est la classe <strong>enfant</strong>, Controller la classe <strong>parente</strong>.</li>
      <li><code>Post::all()</code> : « donne-moi tous les posts ».</li>
      <li>Aucun HTML ici : l'affichage est le travail de React.</li></ul>`,
    ecrire: [{
      fichier: 'app/Http/Controllers/LivreController.php',
      consigne: H`<p>Écris la classe <code>LivreController</code>. Elle hérite de <code>Controller</code> et a une méthode publique <code>index</code>, qui renvoie tous les livres avec <code>Livre::all()</code>.</p>`,
      indices: ["Une classe s'écrit <code>class Nom extends Parent { … }</code>.", "Une méthode s'écrit <code>public function nom() { … }</code>, à l'intérieur de la classe.", "N'oublie pas <code>return</code>."],
      solution: `
        class LivreController extends Controller
        {
            public function index()
            {
                return Livre::all();
            }
        }`,
      attendus: [["La classe <code>LivreController</code>", 'class LivreController', "Commence par <code>class</code> et le nom exact."],
        ["L'héritage de <code>Controller</code>", 'class LivreController extends Controller {', "Ajoute <code>extends Controller</code> après le nom."],
        ["La méthode publique <code>index</code>", 'public function index() {', "Écris <code>public function index()</code> dans la classe."],
        ["Le <code>return</code> de tous les livres", 'function index() { … return Livre::all();', "La méthode doit renvoyer <code>Livre::all()</code>, avec <code>;</code> à la fin."]]
    }],
    erreurs: CALL('warn', 'Confondre classe et objet', H`<p><code>Post</code> n'est pas un article. C'est le <strong>moule</strong>. Un article précis est un <strong>objet</strong> de la classe Post.</p>`) +
      CALL('warn', 'Tout mettre dans la route', H`<p>Une route de cinquante lignes est difficile à lire. Elle doit seulement désigner la bonne méthode du contrôleur.</p>`),
    prerequis: '<a href="#ch01-01">1.1</a>',
    bug: { titre: "Laravel affiche une erreur : la classe n'a pas les outils de base du contrôleur. Quelle ligne corriger ?", code: H`
        class FilmController
        {
            public function index()
            {
                return Film::all();
            }
        }`, lignes: [1], indice: "De quelle classe doit hériter un contrôleur du cours ?", expl: "Il manque <code>extends Controller</code>. Sans héritage, la classe ne reprend pas ce que contient <code>Controller</code>." },
    examen: [["Expliquez le patron MVC.", "<p><strong>Modèle</strong> : gère les données. <strong>Vue</strong> : met en forme pour l'utilisateur. <strong>Contrôleur</strong> : reçoit la demande et coordonne les deux autres.</p>"],
      ["Dans une application Laravel + React, qui joue le rôle de la vue ?", "<p>React. Laravel renvoie du JSON, et les composants React construisent l'affichage.</p>"],
      ["Quelle est la différence entre une classe et un objet ?", "<p>La classe est le moule : elle décrit. L'objet est un exemplaire précis fabriqué avec ce moule.</p>"]],
    quiz: [["Quel rôle a le modèle ?", ["Afficher la page", "Gérer les données", "Choisir la route"], 1, "Le modèle correspond en général à une table."],
      ["Que veut dire <code>PostController extends Controller</code> ?", ["PostController hérite de Controller", "Controller hérite de PostController", "Les deux sont identiques"], 0, "L'enfant est à gauche, le parent à droite."],
      ["La réponse JSON est correcte, mais rien ne s'affiche. Où chercher ?", ["Dans la base", "Dans le modèle", "Dans React"], 2, "Les données sont bien arrivées : le problème est dans l'affichage."]],
    cartes: [["Que veut dire MVC ?", "<b>Modèle</b> (données), <b>Vue</b> (affichage), <b>Contrôleur</b> (logique)."], ["Avec une API, où est la vue ?", "Dans <b>React</b>."]]
  },
  {
    id: 'ch01-03', titre: 'Créer et lancer les deux projets', court: 'Installer et lancer',
    resume: "Un projet Laravel, un projet React, deux terminaux ouverts.",
    motsCles: 'installer composer create-project artisan serve npm npx create-react-app vite node port terminal 8000 3000',
    essentiel: [
      "<strong>Composer</strong> installe les outils PHP. <strong>npm</strong> installe les outils JavaScript.",
      "Laravel : <code>php artisan serve</code> → port <strong>8000</strong>. React : <code>npm start</code> → port <strong>3000</strong>.",
      "Il faut <strong>deux terminaux ouverts</strong> en même temps."
    ],
    clair: "Tu ouvres deux magasins dans la même rue. Même rue (<code>localhost</code>, ton ordinateur), mais deux <strong>numéros de porte</strong> : 8000 pour Laravel, 3000 pour React. Si tu fermes un terminal, tu fermes le magasin.",
    devine: ["tu fermes le terminal de Laravel. La page React s'affiche-t-elle encore ?", "<p>Oui, la page s'affiche, mais <strong>sans données</strong> : l'API ne répond plus. Regarde le deuxième scénario.</p>"],
    carte: ['react', 'route'],
    definition: H`
      <ul><li><strong>PHP 8.3 ou plus</strong> : exécute le code du serveur.</li>
      <li><strong>Composer</strong> : télécharge Laravel et les bibliothèques PHP.</li>
      <li><strong>Artisan</strong> : l'outil de Laravel en ligne de commande.</li>
      <li><strong>Node.js et npm</strong> : font tourner les outils de React.</li></ul>
      <p>Un <strong>port</strong> est un numéro qui permet à plusieurs programmes de répondre sur le même ordinateur.</p>`,
    racine: H`
      <h4>Pourquoi deux projets ?</h4><p>Ce sont deux programmes différents, dans deux langages. Chacun a son dossier, ses bibliothèques et son serveur de développement.</p>
      <h4>Pourquoi un serveur ?</h4><p>Le navigateur ne sait lire ni PHP ni JSX. Le serveur Laravel exécute PHP. Celui de React traduit le JSX en JavaScript et recharge la page quand tu enregistres.</p>`,
    schema: SCENE({
      titre: 'Deux terminaux, deux ports', sous: 'Lance les deux, puis vois ce qui arrive si un seul tourne.', h: 390,
      objets: [{ id: 'nav', type: 'nav', x: 2, y: 22, w: 40, h: 52 }, { id: 'r', x: 56, y: 8, w: 41, h: 30, t: 'React', s: 'localhost:3000' }, { id: 'l', x: 56, y: 58, w: 41, h: 30, t: 'Laravel', s: 'localhost:8000' }, { id: 'req', type: 'tok', at: 'nav' }],
      onglets: [{ t: 'Terminal 1', lang: 'console', code: "$ cd mon-api\n$ php artisan serve\n# http://127.0.0.1:8000" }, { t: 'Terminal 2', lang: 'console', code: "$ cd mon-front\n$ npm start\n# http://localhost:3000" }],
      scenarios: [{ nom: 'Tout est lancé', steps: [
        ["Rien ne tourne encore.", null, { url: '', page: '<em>rien</em>', req: '…', v: { r: 'arrêté', l: 'arrêté' }, st: { r: 'off', l: 'off' } }],
        ["<b>Terminal 1</b> : on lance l'API Laravel.", null, { v: { l: 'en marche' }, st: { l: 'ok' }, hl: { 0: [2, 3] } }],
        ["<b>Terminal 2</b> : on lance React. Le premier terminal reste ouvert.", null, { v: { r: 'en marche' }, st: { r: 'ok' }, hl: { 1: [2, 3] } }],
        ["On ouvre le port 3000. React envoie sa page.", 'nav>r', { url: 'localhost:3000', req: 'GET', page: '<em>chargement…</em>' }],
        ["La page demande les données au port <b>8000</b>.", 'nav>l'],
        ["Laravel répond. Tout s'affiche.", 'l>nav', { req: '200', page: 'Salut<br>Cours' }]
      ] }, { nom: 'Laravel est arrêté', steps: [
        ["React tourne, mais le terminal de Laravel est fermé.", null, { url: 'localhost:3000', page: '<em>chargement…</em>', req: 'GET', v: { r: 'en marche', l: 'arrêté' }, st: { r: 'ok', l: 'off' }, hl: { 0: [2] } }],
        ["La page s'affiche : elle vient de React.", 'nav>r'],
        ["Mais personne ne répond sur le port 8000.", 'nav>l', { st: { l: 'bad' } }],
        ["React reçoit une <b>erreur réseau</b> (<i>Network Error</i>). Premier réflexe : regarder si <code>php artisan serve</code> tourne.", null, { page: 'Network Error', st: { nav: 'bad' } }]
      ] }] }),
    code: H`
      <p><strong>1. L'API Laravel</strong> :</p>
      ${O`
        $ php -v                                          # vérifier : 8.3 ou plus
        $ composer create-project laravel/laravel mon-api
        $ cd mon-api
        $ php artisan serve
      `}
      <p><strong>2. Le frontend React</strong>, dans un autre terminal :</p>
      ${O`
        $ npx create-react-app mon-front
        $ cd mon-front
        $ npm install axios react-router-dom
        $ npm start
      `}
      <ul><li><code>axios</code> : envoie des requêtes HTTP.</li><li><code>react-router-dom</code> : gère plusieurs pages dans React.</li></ul>
      ${CALL('version', 'create-react-app ou Vite ?', H`<p>Le cours utilise <code>create-react-app</code>. Il marche, mais il n'est plus conseillé pour un nouveau projet depuis 2025. L'outil actuel est <strong>Vite</strong> : <code>npm create vite@latest mon-front</code>, puis <code>npm install</code> et <code>npm run dev</code>. Le port est alors <strong>5173</strong>. Le code React ne change pas.</p>`)}`,
    ecrire: [{
      lang: 'terminal',
      consigne: H`<p>Écris les <strong>trois commandes</strong>, une par ligne : créer un projet Laravel dans le dossier <code>biblio</code>, entrer dans ce dossier, lancer le serveur.</p>`,
      indices: ["C'est Composer qui crée le projet, avec <code>create-project</code>.", "Le paquet s'appelle <code>laravel/laravel</code>. Le nom du dossier vient à la fin.", "On entre dans un dossier avec <code>cd</code>."],
      solution: 'composer create-project laravel/laravel biblio\ncd biblio\nphp artisan serve',
      attendus: [["Créer le projet <code>biblio</code>", /^composer create-project laravel\/laravel biblio$/, "Forme attendue : <code>composer create-project</code>, le paquet, puis le nom du dossier."],
        ["Entrer dans le dossier", /^cd (\.\/)?biblio\/?$/, "Utilise <code>cd</code> suivi du nom du dossier."],
        ["Lancer le serveur", /^php artisan serve( --(port|host)=\S+)*$/, "Artisan lance le serveur avec le mot « servir » en anglais."]]
    }],
    erreurs: CALL('warn', 'Lancer la commande dans le mauvais dossier', H`<p><code>Could not open input file: artisan</code> veut dire : tu n'es pas dans le dossier du projet Laravel. Fais <code>cd</code> d'abord.</p>`) +
      CALL('warn', 'Fermer le terminal', H`<p>Le serveur vit dans son terminal. Le fermer, ou faire <kbd>Ctrl</kbd> <kbd>C</kbd>, l'arrête.</p>`),
    prerequis: '<a href="#ch01-01">1.1</a>',
    bug: { titre: "Terminal : « Could not open input file: artisan ». Quelle ligne est au mauvais moment ?", lang: 'console', code: "$ composer create-project laravel/laravel boutique\n$ php artisan serve\n$ cd boutique", lignes: [2], indice: "Où se trouve le fichier artisan ?", expl: "Le fichier <code>artisan</code> est dans le dossier <code>boutique</code>. Il faut faire <code>cd boutique</code> <strong>avant</strong> <code>php artisan serve</code>." },
    examen: [["À quoi servent Composer et npm ?", "<p><strong>Composer</strong> gère les bibliothèques PHP. <strong>npm</strong> gère les bibliothèques JavaScript et lance les scripts du projet React.</p>"],
      ["Quelles commandes créent puis lancent un projet Laravel ?", "<p><code>composer create-project laravel/laravel monprojet</code>, puis <code>cd monprojet</code>, puis <code>php artisan serve</code>.</p>"]],
    quiz: [["Quel port utilise <code>php artisan serve</code> par défaut ?", ["3000", "8000", "5173"], 1, "3000 : create-react-app. 5173 : Vite."],
      ["Combien de terminaux faut-il pour travailler avec React et Laravel ?", ["Un", "Deux", "Aucun"], 1, "Chaque serveur occupe son terminal."],
      ["React affiche « Network Error ». Que vérifier d'abord ?", ["Que Laravel est lancé", "Le CSS", "Le nom du projet"], 0, "Personne ne répond sur le port de l'API."]],
    cartes: [["Les ports par défaut de Laravel et de React ?", "Laravel : <b>8000</b>. React : <b>3000</b> (create-react-app) ou <b>5173</b> (Vite)."], ["Commande pour créer un projet Laravel ?", "<code>composer create-project laravel/laravel nom</code>"]]
  },
  {
    id: 'ch01-04', titre: 'Les dossiers et le fichier <code>.env</code>', court: 'Dossiers et .env',
    resume: "Savoir où écrire chaque chose, et où cacher les mots de passe.",
    motsCles: 'structure dossier app routes config database public vendor env app_key db_connection sqlite mysql secret gitignore',
    essentiel: [
      "Tu écris surtout dans <strong>4 endroits</strong> : <code>routes/</code>, <code>app/Http/Controllers</code>, <code>app/Models</code>, <code>database/migrations</code>.",
      "<code>.env</code> contient les réglages <strong>secrets</strong> de ta machine. On ne le publie jamais.",
      "On ne modifie jamais <code>vendor/</code> : Composer le remplit."
    ],
    clair: "Une cuisine avec des tiroirs étiquetés. Tu ne cherches pas les couteaux dans le four : chaque chose a <strong>son tiroir</strong>. Et <code>.env</code> est le petit carnet des codes secrets, rangé à part.",
    devine: ["un ami télécharge ton projet depuis GitHub. A-t-il ton fichier <code>.env</code> ?", "<p>Non, et c'est voulu. Le fichier <code>.gitignore</code> l'exclut. Il crée le sien à partir de <code>.env.example</code>.</p>"],
    carte: ['route', 'controleur', 'modele', 'base'],
    definition: H`
      <div class="table-wrap"><table><tr><th>Je veux…</th><th>J'écris dans…</th></tr>
      <tr><td>une adresse de l'API</td><td><code>routes/api.php</code></td></tr>
      <tr><td>la logique d'une action</td><td><code>app/Http/Controllers/</code></td></tr>
      <tr><td>un modèle</td><td><code>app/Models/</code></td></tr>
      <tr><td>une table</td><td><code>database/migrations/</code></td></tr>
      <tr><td>un mot de passe, une adresse de base</td><td><code>.env</code></td></tr>
      <tr><td>un réglage général</td><td><code>config/</code></td></tr></table></div>
      <p>Les autres : <code>public/</code> (la seule partie visible du web), <code>storage/</code> (fichiers temporaires), <code>bootstrap/</code> (démarrage et middlewares), <code>vendor/</code> (bibliothèques).</p>`,
    racine: H`
      <h4>Pourquoi un fichier .env ?</h4><p>Ta base de données n'a pas le même mot de passe sur ton ordinateur et sur le vrai serveur. Le code est identique, seul <code>.env</code> change.</p>
      <h4>Pourquoi le cacher ?</h4><p>Il contient des mots de passe et <code>APP_KEY</code>, la clé qui protège les données chiffrées. Publié sur GitHub, tout le monde peut les lire.</p>`,
    schema: SCENE({
      titre: 'Où ranger quoi ?', sous: "Suis une question jusqu'au bon dossier.", h: 420,
      objets: [{ id: 'q', x: 2, y: 34, w: 36, h: 26, t: 'Je veux…' }, { id: 'r', x: 54, y: 3, w: 43, h: 14, t: 'routes/', s: 'api.php' }, { id: 'c', x: 54, y: 23, w: 43, h: 14, t: 'Controllers/', s: 'app/Http' }, { id: 'm', x: 54, y: 43, w: 43, h: 14, t: 'Models/', s: 'app' }, { id: 'd', x: 54, y: 63, w: 43, h: 14, t: 'migrations/', s: 'database' }, { id: 'e', x: 54, y: 83, w: 43, h: 13, t: '.env', s: 'secrets' }],
      scenarios: [{ nom: 'Mes fichiers', onglets: [{ t: 'Le projet', lang: 'console', code: "app/\n  Http/Controllers/\n  Models/\nconfig/\ndatabase/migrations/\npublic/\nroutes/\n  api.php\n  web.php\n.env\nvendor/" }], steps: [
        ["Je veux une <b>nouvelle adresse</b> pour l'API : dossier <code>routes</code>.", 'q>r', { v: { q: 'une adresse' }, hl: [7, 8] }],
        ["Je veux <b>dire quoi faire</b> à cette adresse : un contrôleur.", 'q>c', { v: { q: 'une action' }, hl: [2] }],
        ["Je veux <b>manipuler des posts</b> en PHP : un modèle.", 'q>m', { v: { q: 'des données' }, hl: [3] }],
        ["Je veux <b>créer une table</b> : une migration.", 'q>d', { v: { q: 'une table' }, hl: [5] }],
        ["Je veux régler le <b>mot de passe</b> de la base : <code>.env</code>.", 'q>e', { v: { q: 'un secret' }, hl: [10] }]
      ] }] }),
    code: H`
      ${ENVF`
        APP_NAME=Laravel
        APP_KEY=base64:...        # créée automatiquement, à garder secrète
        APP_DEBUG=true            # affiche le détail des erreurs (false sur le vrai site)

        DB_CONNECTION=mysql
        DB_HOST=127.0.0.1
        DB_PORT=3306
        DB_DATABASE=ma_base
        DB_USERNAME=root
        DB_PASSWORD=
      `}
      <p>Le plus simple pour apprendre est <strong>SQLite</strong> : toute la base tient dans un fichier, sans mot de passe. Une seule ligne suffit : <code>DB_CONNECTION=sqlite</code>.</p>
      ${CALL('version', 'Selon la version', H`<p>Depuis Laravel 11, un nouveau projet utilise <strong>SQLite</strong> par défaut. Avant, c'était MySQL, comme dans le support.</p>`)}
      <p>Un projet cloné n'a pas de <code>.env</code>. On le crée ainsi :</p>
      ${O`
        $ composer install
        $ cp .env.example .env
        $ php artisan key:generate
      `}`,
    ecrire: [{
      lang: 'terminal', fichier: '.env',
      consigne: H`<p>Écris les <strong>trois lignes</strong> pour une base MySQL nommée <code>cinema</code>, avec l'utilisateur <code>root</code>.</p>`,
      depart: 'DB_CONNECTION=\nDB_DATABASE=\nDB_USERNAME=',
      indices: ["La forme est <code>CLE=valeur</code>, sans espace autour du signe égal.", "<code>DB_CONNECTION</code> est le type de base, en minuscules."],
      solution: 'DB_CONNECTION=mysql\nDB_DATABASE=cinema\nDB_USERNAME=root',
      attendus: [["Le type de base", /^DB_CONNECTION=["']?mysql["']?$/, "<code>DB_CONNECTION</code> doit valoir <code>mysql</code>."], ["Le nom de la base", /^DB_DATABASE=["']?cinema["']?$/, "<code>DB_DATABASE</code> doit valoir <code>cinema</code>."], ["L'utilisateur", /^DB_USERNAME=["']?root["']?$/, "<code>DB_USERNAME</code> doit valoir <code>root</code>."]]
    }],
    erreurs: CALL('warn', 'Publier .env', H`<p>Vérifie que <code>.env</code> est dans <code>.gitignore</code>. S'il a déjà été publié, change les mots de passe : le retirer ne suffit pas, il reste dans l'historique Git.</p>`) +
      CALL('warn', 'Modifier .env sans effet', H`<p>Le serveur a peut-être gardé les anciens réglages. Relance <code>php artisan serve</code>. Si besoin : <code>php artisan config:clear</code>.</p>`),
    prerequis: '<a href="#ch01-03">1.3</a>',
    bug: { titre: "Laravel ne trouve pas la base « cinema ». Quelle ligne corriger ?", lang: 'env', code: "DB_CONNECTION=mysql\nDB_HOST=127.0.0.1\nDB_DATABASE=laravel\nDB_USERNAME=root", lignes: [3], indice: "Quel est le nom de la base demandée ?", expl: "<code>DB_DATABASE</code> contient encore la valeur par défaut. Il faut <code>DB_DATABASE=cinema</code>." },
    examen: [["Quel est le rôle du fichier <code>.env</code> ? Pourquoi ne pas le publier ?", "<p>Il contient les réglages propres à chaque machine : base de données, clé, mots de passe. Le publier donnerait ces secrets à tout le monde.</p>"],
      ["Donnez le rôle des dossiers app, routes, database, public et vendor.", "<p><code>app</code> : contrôleurs et modèles. <code>routes</code> : les adresses. <code>database</code> : migrations. <code>public</code> : la partie visible du web. <code>vendor</code> : les bibliothèques installées par Composer.</p>"]],
    quiz: [["Où écrit-on les contrôleurs ?", ["<code>app/Http/Controllers</code>", "<code>routes</code>", "<code>vendor</code>"], 0, "Les modèles sont juste à côté, dans <code>app/Models</code>."],
      ["Quel dossier ne faut-il jamais modifier à la main ?", ["<code>routes</code>", "<code>vendor</code>", "<code>app</code>"], 1, "Composer le remplit et peut l'écraser."],
      ["Quelle commande crée la clé <code>APP_KEY</code> ?", ["<code>php artisan serve</code>", "<code>php artisan key:generate</code>", "<code>composer key</code>"], 1, "Utile après avoir cloné un projet."]],
    cartes: [["Quatre endroits où l'on écrit le plus ?", "<code>routes/</code>, <code>app/Http/Controllers</code>, <code>app/Models</code>, <code>database/migrations</code>"], ["Que contient <code>.env</code> ?", "Les réglages <b>secrets</b> de la machine. Jamais sur GitHub."]]
  }
  ]
});
