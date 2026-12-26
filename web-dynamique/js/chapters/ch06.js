/* Chapitre 06 — Migrations et modèles Eloquent (Laravel 13) */
(function () {
var HTTP = JR.HTTP;
JR.registerChapter({
  id: 'ch06',
  workflow: [
    { t: 'Créer la table', d: "Une <strong>migration</strong> décrit la table en PHP.", n: ['ch06-01'] },
    { t: 'Créer le modèle', d: "Une classe pour parler à cette table.", n: ['ch06-02'] },
    { t: 'Lire', d: "Tout, un seul, ou avec une condition.", n: ['ch06-03'] },
    { t: 'Écrire', d: "Créer, modifier, supprimer.", n: ['ch06-04', 'ch06-05'] },
    { t: 'Pratiquer', d: "Un CRUD complet, question par question.", n: ['ch06-06'] }
  ],
  intro: H`<p><strong>Eloquent</strong> est l'outil de Laravel pour travailler avec la base <strong>sans écrire de SQL</strong>. Une classe correspond à une table, un objet correspond à une ligne.</p>`,
  notions: [
  {
    id: 'ch06-01', titre: 'Les migrations', court: 'Migrations',
    resume: "Créer et modifier les tables avec des fichiers PHP.",
    motsCles: 'migration migrate schema blueprint create table up down rollback fresh foreignid constrained timestamps colonne sqlite',
    essentiel: ["Une <strong>migration</strong> décrit une table. <code>php artisan migrate</code> la crée vraiment.", "<code>up()</code> fait le changement, <code>down()</code> l'annule.", "Nom de table au <strong>pluriel</strong> : <code>posts</code>."],
    clair: "Le <strong>plan</strong> d'une maison. Écrire le plan ne construit rien. C'est <code>migrate</code> qui envoie les ouvriers. Et avec le plan, ton ami peut construire <strong>la même maison</strong> chez lui.",
    devine: ["tu écris une migration et tu l'enregistres. La table existe-t-elle dans la base ?", "<p>Non, pas encore. Il faut lancer <code>php artisan migrate</code>.</p>"],
    carte: ['base'],
    definition: H`<p>Une <strong>base de données</strong> range les données dans des tables. Une <strong>colonne</strong> est un type d'information, une <strong>ligne</strong> est un élément.</p>
      <div class="table-wrap"><table><tr><th>Écriture</th><th>Colonne créée</th></tr><tr><td><code>$table-&gt;id()</code></td><td><code>id</code>, numéro automatique et unique</td></tr><tr><td><code>$table-&gt;string('title')</code></td><td>Texte court</td></tr><tr><td><code>$table-&gt;text('body')</code></td><td>Texte long</td></tr><tr><td><code>$table-&gt;integer('age')</code></td><td>Nombre entier</td></tr><tr><td><code>$table-&gt;boolean('actif')</code></td><td>Vrai ou faux</td></tr><tr><td><code>$table-&gt;foreignId('user_id')</code></td><td>Le numéro d'un utilisateur</td></tr><tr><td><code>$table-&gt;timestamps()</code></td><td><code>created_at</code> et <code>updated_at</code></td></tr></table></div>
      <p>On peut ajouter <code>-&gt;nullable()</code> (peut être vide), <code>-&gt;unique()</code> (pas de doublon) ou <code>-&gt;default(0)</code> (valeur par défaut).</p>`,
    racine: H`<h4>Le problème</h4><p>Tu ajoutes une colonne à la main dans ta base. Ton ami prend ton code : sa base n'a pas cette colonne, et tout casse.</p><h4>La solution</h4><p>Le changement est écrit dans un fichier, partagé avec Git. Chacun lance <code>migrate</code> et obtient la même base.</p><h4>Comment Laravel sait-il ce qui est fait ?</h4><p>Il garde la liste des migrations exécutées dans une table nommée <code>migrations</code>. Une migration n'est lancée qu'une fois.</p>`,
    schema: SCENE({ titre: 'Du fichier à la table', sous: "Le plan, puis la construction.", h: 390,
      objets: [{ id: 'f', x: 2, y: 10, w: 40, h: 26, t: 'Migration', s: 'create_posts_table' }, { id: 'a', x: 2, y: 60, w: 40, h: 26, t: 'php artisan', s: 'le terminal' }, { id: 't', type: 'data', x: 55, y: 6, w: 43, h: 42, t: 'Table posts' }, { id: 'h', type: 'data', x: 55, y: 60, w: 43, h: 28, t: 'Table migrations' }],
      scenarios: [{ nom: 'migrate', onglets: [{ t: 'Migration', code: H`
        public function up(): void
        {
            Schema::create('posts', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->timestamps();
            });
        }

        public function down(): void
        {
            Schema::dropIfExists('posts');
        }` }], steps: [
        ["On a écrit le fichier. La base est encore <b>vide</b>.", null, { v: { t: "n'existe pas", h: '(vide)' }, st: { t: 'off', f: 'on' }, hl: [3, 4, 5, 6] }],
        ["On lance <code>migrate</code>. Laravel cherche les migrations pas encore faites.", 'a>h', { v: { a: 'migrate' }, out: '> php artisan migrate' }],
        ["Il exécute <code>up()</code>.", 'a>f', { hl: [1, 3], st: { h: '' } }],
        ["La table est créée, colonne par colonne.", 'f>t', { v: { t: 'id<br>title<br>created_at<br>updated_at' }, st: { t: 'ok' }, hl: [4, 5, 6] }],
        ["Il note que c'est fait. Un second <code>migrate</code> ne refera rien.", 'a>h', { v: { h: 'create_posts ✓' }, st: { h: 'ok' }, out: '< Nothing to migrate (la prochaine fois)' }] ] },
      { nom: 'rollback', onglets: [{ t: 'Migration', code: H`
        public function up(): void
        {
            Schema::create('posts', function (Blueprint $table) {
                $table->id();
                $table->string('title');
                $table->timestamps();
            });
        }

        public function down(): void
        {
            Schema::dropIfExists('posts');
        }` }], steps: [
        ["La table existe. On veut <b>annuler</b>.", null, { v: { t: 'id<br>title<br>created_at<br>updated_at', h: 'create_posts ✓' } }],
        ["<code>migrate:rollback</code> regarde la dernière série exécutée.", 'a>h', { v: { a: 'migrate:rollback' }, out: '> php artisan migrate:rollback' }],
        ["Il exécute <code>down()</code>.", 'a>f', { hl: [10, 12], st: { h: '' } }],
        ["La table est supprimée, <b>avec ses données</b>.", 'f>t', { v: { t: "n'existe plus", h: '(vide)' }, st: { t: 'bad' }, hl: [12] }] ] }] }),
    code: H`${O`
        $ php artisan make:migration create_posts_table
      `}${PHP('database/migrations/2026_01_10_120000_create_posts_table.php')`
        public function up(): void
        {
            Schema::create('posts', function (Blueprint $table) {
                $table->id();
                $table->foreignId('user_id')->constrained();   // lié à la table users
                $table->string('title');
                $table->timestamps();
            });
        }

        public function down(): void
        {
            Schema::dropIfExists('posts');
        }
      `}<ul><li><code>constrained()</code> : la base <strong>refuse</strong> un <code>user_id</code> qui n'existe pas dans <code>users</code>. C'est une <strong>clé étrangère</strong>.</li></ul>${O`
        $ php artisan migrate            # créer les tables
        $ php artisan migrate:rollback   # annuler la dernière série
        $ php artisan migrate:fresh      # tout supprimer et tout recréer
      `}${CALL('warn', 'migrate:fresh efface toutes les données', H`<p>Pratique pendant l'apprentissage. À ne jamais lancer sur un vrai site.</p>`)}`,
    ecrire: [{ fichier: 'create_films_table.php', consigne: H`<p>Écris la méthode <code>up</code> qui crée la table <code>films</code> : un identifiant, un <code>titre</code> (texte court), une <code>duree</code> (entier) et les deux dates automatiques.</p>`, indices: ["Commence par <code>Schema::create('films', function (Blueprint $table) { … });</code>", "Chaque colonne est une ligne <code>$table-&gt;…</code>.", "Les deux dates viennent d'une seule ligne : <code>timestamps</code>."],
      solution: `
        public function up(): void
        {
            Schema::create('films', function (Blueprint $table) {
                $table->id();
                $table->string('titre');
                $table->integer('duree');
                $table->timestamps();
            });
        }`,
      attendus: [["La méthode <code>up</code>", 'public function up() {', "Commence par <code>public function up(): void</code>."], ["La création de <code>films</code>", "Schema::create('films', function (Blueprint $table) {", "Écris <code>Schema::create('films', function (Blueprint $table) {</code>."], ["L'identifiant", ['$table->id();', '$table->bigIncrements('], "Ajoute <code>$table-&gt;id();</code>."], ["Le titre", "$table->string('titre'", "Un texte court : <code>$table-&gt;string('titre');</code>"], ["La durée", ["$table->integer('duree')", "$table->unsignedInteger('duree')", "$table->smallInteger('duree')", "$table->unsignedSmallInteger('duree')"], "Un entier : <code>$table-&gt;integer('duree');</code>"], ["Les dates automatiques", '$table->timestamps();', "Ajoute <code>$table-&gt;timestamps();</code>."], ["La fermeture", '}); }', "Ferme par <code>});</code>, puis l'accolade de la méthode."]] },
      { lang: 'terminal', consigne: H`<p>Écris les deux commandes : <strong>créer</strong> la migration <code>create_films_table</code>, puis <strong>exécuter</strong> les migrations.</p>`, indices: ["Fabriquer : <code>make:migration</code>.", "Exécuter : un seul mot après <code>php artisan</code>."], solution: 'php artisan make:migration create_films_table\nphp artisan migrate',
      attendus: [["Créer la migration", /^php artisan make:migration create_films_table\b/, "Forme : <code>php artisan make:migration</code>, puis le nom."], ["Exécuter les migrations", /^php artisan migrate$/, "Écris <code>php artisan migrate</code>."]] }],
    erreurs: CALL('warn', 'Modifier une migration déjà exécutée', H`<p>Laravel ne la relance pas : rien ne change. Pendant l'apprentissage, fais <code>migrate:fresh</code>. En équipe, crée une <strong>nouvelle</strong> migration.</p>`) + CALL('warn', 'Créer les tables dans le mauvais ordre', H`<p>Si <code>posts</code> a une clé vers <code>users</code>, la table <code>users</code> doit être créée <strong>avant</strong>. L'ordre suit la date dans le nom du fichier.</p>`),
    prerequis: '<a href="#ch01-04">1.4</a>',
    bug: { titre: "Erreur plus tard : « table avis has no column named updated_at ». Quelle ligne corriger ?", code: H`
        Schema::create('avis', function (Blueprint $table) {
            $table->id();
            $table->text('texte');
            $table->timestamp('created_at');
        });`, lignes: [4], indice: "Eloquent remplit deux dates.", expl: "Il faut <code>$table-&gt;timestamps();</code>, au pluriel. Cette ligne crée <code>created_at</code> <strong>et</strong> <code>updated_at</code>." },
    examen: [["Qu'est-ce qu'une migration ? Quel est son intérêt ?", "<p>Un fichier PHP qui décrit un changement de la structure de la base. Toute l'équipe obtient la même base, et le changement peut être annulé.</p>"], ["Quel est le rôle de <code>up</code> et de <code>down</code> ?", "<p><code>up</code> applique le changement (avec <code>migrate</code>). <code>down</code> l'annule (avec <code>migrate:rollback</code>).</p>"], ["Que fait <code>$table-&gt;foreignId('user_id')-&gt;constrained();</code> ?", "<p>Elle crée la colonne <code>user_id</code> et une clé étrangère vers la colonne <code>id</code> de la table <code>users</code>.</p>"]],
    quiz: [["Quelle commande crée les tables ?", ["<code>php artisan serve</code>", "<code>php artisan migrate</code>", "<code>php artisan make:migration</code>"], 1, "<code>make:migration</code> crée seulement le fichier."], ["Que crée <code>timestamps()</code> ?", ["Une colonne", "Deux colonnes : <code>created_at</code> et <code>updated_at</code>", "Une table"], 1, "Laravel les remplit tout seul."], ["Que fait <code>migrate:fresh</code> ?", ["Il supprime toutes les tables puis les recrée", "Il ajoute une ligne", "Il lance le serveur"], 0, "Toutes les données sont perdues."]],
    cartes: [["Différence entre <code>make:migration</code> et <code>migrate</code> ?", "Le premier crée le <b>fichier</b>, le second crée la <b>table</b>."], ["À quoi sert <code>constrained()</code> ?", "À créer une <b>clé étrangère</b> : la base refuse un numéro qui n'existe pas."]]
  },
  {
    id: 'ch06-02', titre: 'Le modèle et <code>$fillable</code>', court: 'Modèle',
    resume: "Une classe PHP qui représente une table.",
    motsCles: 'modele model eloquent orm fillable hidden casts table convention mass assignment make:model',
    essentiel: ["Classe <code>Post</code> (singulier) ↔ table <code>posts</code> (pluriel). Le lien est <strong>automatique</strong>.", "<code>$fillable</code> : les colonnes qu'on accepte de remplir en une fois.", "<code>$hidden</code> : les colonnes qui n'apparaissent <strong>jamais</strong> dans le JSON."],
    clair: "Un <strong>formulaire papier</strong> avec quelques cases à remplir et une zone « réservé à l'administration ». <code>$fillable</code> est la liste des cases que le visiteur peut remplir. Le reste est ignoré.",
    devine: ["un utilisateur ajoute <code>is_admin: true</code> à sa requête. Devient-il administrateur ?", "<p>Non, si <code>is_admin</code> n'est pas dans <code>$fillable</code> : Laravel <strong>ignore</strong> cette donnée.</p>"],
    carte: ['modele', 'base'],
    definition: H`<p><strong>Eloquent</strong> est un <strong>ORM</strong> : un outil qui relie des classes à des tables.</p><div class="table-wrap"><table><tr><th>En PHP</th><th>Dans la base</th></tr><tr><td>La classe <code>Post</code></td><td>La table <code>posts</code></td></tr><tr><td>Un objet <code>$post</code></td><td>Une ligne</td></tr><tr><td><code>$post-&gt;title</code></td><td>La colonne <code>title</code> de cette ligne</td></tr></table></div>
      <p>Réglages utiles :</p><ul><li><code>$fillable</code> : colonnes autorisées ;</li><li><code>$hidden</code> : colonnes cachées dans le JSON, comme <code>password</code> ;</li><li><code>$casts</code> : conversion automatique, par exemple en booléen ;</li><li><code>$table</code> : nom de la table, s'il ne suit pas l'habitude ;</li><li><code>$timestamps = false</code> : si la table n'a pas les deux dates.</li></ul>`,
    racine: H`<h4>Pourquoi un ORM ?</h4><p>Tu écris <code>Post::all()</code> au lieu de <code>SELECT * FROM posts</code>. C'est plus court, et Eloquent protège contre l'<strong>injection SQL</strong> : un texte piégé de l'utilisateur n'est pas exécuté comme une commande.</p><h4>Pourquoi $fillable ?</h4><p>Remplir plusieurs colonnes d'un coup s'appelle l'<strong>assignation de masse</strong>. C'est pratique, mais dangereux si l'utilisateur choisit les colonnes. Laravel t'oblige donc à donner la liste.</p>`,
    schema: SCENE({ titre: 'Le filtre $fillable', sous: "Regarde quelles données entrent dans la table.", h: 390,
      objets: [{ id: 'd', x: 2, y: 30, w: 34, h: 34, t: 'Données reçues' }, { id: 'm', x: 47, y: 4, w: 50, h: 24, t: 'Modèle User', s: '$fillable' }, { id: 't', type: 'data', x: 47, y: 56, w: 50, h: 36, t: 'Table users' }, { id: 'req', type: 'tok', c: 'val', at: 'd', t: 'create' }],
      scenarios: [{ nom: 'Avec $fillable', onglets: [{ t: 'Modèle', code: H`
        class User extends Model
        {
            protected $fillable = ['name', 'email'];
        }` }, { t: 'Contrôleur', code: 'User::create($request->all());' }], steps: [
        ["Un utilisateur malin ajoute <code>is_admin</code> à sa requête.", null, { v: { d: 'name : Ali<br>email : a@a.ma<br><u>is_admin : 1</u>', t: '(vide)' }, hl: { 1: [1] } }],
        ["Le modèle compare avec sa liste.", 'd>m', { hl: [3] }],
        ["<code>name</code> et <code>email</code> passent. <code>is_admin</code> est <b>ignoré</b>.", 'm>t', { v: { t: 'name : Ali<br>email : a@a.ma<br>is_admin : 0' }, st: { t: 'ok' } }] ] },
      { nom: 'Sans $fillable', onglets: [{ t: 'Modèle', code: "class User extends Model\n{\n    // rien\n}" }, { t: 'Contrôleur', code: 'User::create($request->all());' }], steps: [
        ["On a oublié la liste.", null, { v: { d: 'name : Ali<br>email : a@a.ma', t: '(vide)' }, hl: { 0: [3], 1: [1] } }],
        ["Par sécurité, Laravel <b>refuse</b> : <code>MassAssignmentException</code>.", 'd>m', { st: { m: 'bad', t: 'off', req: 'bad' }, out: '! Add [name] to fillable property' }] ] },
      { nom: 'De la classe à la table', onglets: [{ t: 'Modèle', code: "class Post extends Model\n{\n}" }], steps: [
        ["La classe s'appelle <code>Post</code>.", null, { v: { 'm.t': 'Modèle Post', 'm.s': 'singulier', d: 'Post::all()', 't.t': 'Table posts', t: '1 · Salut<br>2 · Cours' }, req: 'all', hl: [1] }],
        ["Laravel met en minuscules et au pluriel : <code>posts</code>. Rien à écrire.", 'd>m, m>t', { st: { t: 'ok' } }] ] }] }),
    code: H`${O`
        $ php artisan make:model Post -m      # le modèle ET sa migration
      `}${PHP('app/Models/Post.php')`
        <?php

        namespace App\Models;

        use Illuminate\Database\Eloquent\Model;

        class Post extends Model
        {
            protected $fillable = ['user_id', 'title'];
        }
      `}<p>Les lettres après le tiret se combinent : <code>-m</code> migration, <code>-c</code> contrôleur, <code>-r</code> contrôleur avec les méthodes du CRUD. Exemple : <code>make:model Post -mcr</code>.</p>
      <p>Pour cacher et convertir :</p>${PHP('Exemple avec un utilisateur')`
        protected $hidden = ['password'];             // absent du JSON
        protected $casts  = ['is_admin' => 'boolean']; // 1 devient true
      `}${CALL('version', 'Selon la version', H`<p>Dans Laravel 13, le modèle <code>User</code> fourni utilise une autre écriture : <code>#[Fillable(['name', 'email'])]</code> et <code>#[Hidden(['password'])]</code> au-dessus de la classe. Le sens est le même, et <code>protected $fillable</code> marche toujours.</p>`)}`,
    ecrire: [{ fichier: 'app/Models/Client.php', consigne: H`<p>Écris le modèle <code>Client</code>. On peut remplir <code>nom</code> et <code>email</code>. La colonne <code>code_secret</code> ne doit jamais apparaître dans le JSON.</p>`, indices: ["La classe hérite de <code>Model</code>.", "Deux réglages : <code>$fillable</code> et <code>$hidden</code>.", "Chaque réglage est un tableau, précédé de <code>protected</code>."],
      solution: `
        class Client extends Model
        {
            protected $fillable = ['nom', 'email'];

            protected $hidden = ['code_secret'];
        }`,
      attendus: [["La classe et l'héritage", 'class Client extends Model {', "Écris <code>class Client extends Model</code>, au singulier."], ["Les colonnes autorisées", ["protected $fillable = ['nom', 'email'];", "protected $fillable = ['email', 'nom'];"], "Écris <code>protected $fillable = [ … ];</code> avec <code>nom</code> et <code>email</code> seulement."], ["La colonne cachée", "protected $hidden = ['code_secret'];", "Écris <code>protected $hidden = ['code_secret'];</code>."]] },
      { lang: 'terminal', consigne: H`<p>Écris <strong>une seule commande</strong> qui crée le modèle <code>Client</code>, sa migration et son contrôleur.</p>`, indices: ["Commence par <code>php artisan make:model</code>.", "Deux lettres après le tiret : m et c."], solution: 'php artisan make:model Client -mc',
      attendus: [["Le modèle <code>Client</code>", /^php artisan make:model .*\bClient\b/, "Écris <code>php artisan make:model Client</code>."], ["La migration", /\s-[a-z]*m[a-z]*\b|--migration\b|--all\b|\s-a\b/, "Ajoute la lettre <code>m</code> après le tiret."], ["Le contrôleur", /\s-[a-z]*[cr][a-z]*\b|--controller\b|--all\b|\s-a\b/, "Ajoute la lettre <code>c</code> après le tiret."]] }],
    erreurs: CALL('warn', 'Nommer le modèle au pluriel', H`<p>On écrit <code>Post</code>, pas <code>Posts</code>. La table, elle, est au pluriel.</p>`) + CALL('warn', 'Oublier une colonne dans $fillable', H`<p>Avec <code>create</code>, une colonne absente de la liste est ignorée <strong>sans message</strong>. Elle reste vide, ou la base se plaint.</p>`),
    prerequis: '<a href="#ch01-02">1.2</a> <a href="#ch06-01">6.1</a>',
    bug: { titre: "Le prix n'est jamais enregistré par Produit::create(…). Trouve la ligne.", code: H`
        class Produit extends Model
        {
            protected $fillable = ['nom', 'stock'];

            protected $casts = ['prix' => 'integer'];
        }`, lignes: [3], indice: "Quelles colonnes a-t-on le droit de remplir ?", expl: "<code>prix</code> manque dans <code>$fillable</code>. Laravel l'ignore donc." },
    examen: [["Qu'est-ce qu'un ORM ? Citez celui de Laravel.", "<p>Un outil qui relie des classes à des tables et des objets à des lignes. Celui de Laravel est <strong>Eloquent</strong>.</p>"], ["À quoi sert <code>$fillable</code> ?", "<p>À donner la liste des colonnes qu'on peut remplir en une fois. Elle protège contre l'ajout de données non prévues par l'utilisateur.</p>"], ["Quelle table correspond au modèle <code>Comment</code> ?", "<p><code>comments</code> : en minuscules et au pluriel.</p>"]],
    quiz: [["Quel modèle correspond à la table <code>films</code> ?", ["<code>Films</code>", "<code>Film</code>", "<code>film_model</code>"], 1, "Singulier avec une majuscule."], ["Comment cacher <code>password</code> dans le JSON ?", ["<code>$fillable</code>", "<code>$casts</code>", "<code>$hidden</code>"], 2, "La colonne reste dans la base, mais n'est pas envoyée."], ["Que fait <code>make:model Post -m</code> ?", ["Crée le modèle et la migration", "Crée le modèle et le middleware", "Supprime le modèle"], 0, "<code>-m</code> : migration."]],
    cartes: [["Quelle table pour le modèle <code>Post</code> ?", "<code>posts</code> : minuscules et pluriel, automatiquement."], ["<code>$fillable</code> et <code>$hidden</code> ?", "<b>$fillable</b> : ce qu'on peut remplir. <b>$hidden</b> : ce qu'on ne montre jamais."]]
  },
  {
    id: 'ch06-03', titre: 'Lire des données', court: 'Lire',
    resume: "Tout récupérer, trouver une ligne, filtrer, compter.",
    motsCles: 'all find findorfail first where get count orderby wherebetween latest collection null chunk paginate',
    essentiel: ["<code>all()</code> : tout. <code>find(3)</code> : le n° 3, ou <code>null</code>. <code>findOrFail(3)</code> : le n° 3, ou <strong>404</strong>.", "<code>where('ville', 'Agadir')-&gt;get()</code> : ceux qui respectent la condition.", "Sans <code>get()</code> ou <code>first()</code>, la requête <strong>n'est pas envoyée</strong>."],
    clair: "Tu parles à un bibliothécaire. <code>where</code> : « je voudrais les romans… », <code>orderBy</code> : « …par ordre alphabétique… ». Il note. Il ne va dans les rayons que quand tu dis « <strong>allez-y</strong> » : c'est <code>get()</code>.",
    devine: ["<code>Post::find(99)</code>, mais ce post n'existe pas. Erreur ou <code>null</code> ?", "<p><code>null</code>, sans erreur. L'erreur arrive juste après, quand on écrit <code>$post-&gt;title</code>.</p>"],
    carte: ['modele', 'base'],
    definition: H`<div class="table-wrap"><table><tr><th>Écriture</th><th>Résultat</th></tr><tr><td><code>Post::all()</code></td><td>Tous les posts</td></tr><tr><td><code>Post::find(3)</code></td><td>Le post 3 ou <code>null</code></td></tr><tr><td><code>Post::findOrFail(3)</code></td><td>Le post 3 ou une réponse 404</td></tr><tr><td><code>Post::where(…)-&gt;get()</code></td><td>Une liste, peut-être vide</td></tr><tr><td><code>Post::where(…)-&gt;first()</code></td><td>Le premier, ou <code>null</code></td></tr><tr><td><code>Post::count()</code></td><td>Un nombre</td></tr></table></div><p>Une <strong>collection</strong> est la liste renvoyée par Eloquent. On la parcourt avec <code>foreach</code>, et Laravel la transforme en JSON.</p>`,
    racine: H`<h4>Pourquoi where n'envoie-t-il rien ?</h4><p>Il prépare la question. On peut ainsi ajouter une condition, un tri, une limite. Une seule requête SQL part à la fin.</p><h4>Pourquoi éviter all() puis filtrer en PHP ?</h4><p>Avec un million de lignes, <code>all()</code> remplit la mémoire. Laisse la base filtrer : c'est son métier.</p>`,
    schema: SCENE({ titre: 'La requête se construit, puis part', sous: "Compare la phrase PHP et le SQL.", h: 400,
      objets: [{ id: 'p', x: 2, y: 8, w: 43, h: 26, t: 'Ton code', s: 'Eloquent' }, { id: 'q', x: 2, y: 60, w: 43, h: 30, t: 'SQL préparé' }, { id: 't', type: 'data', x: 56, y: 6, w: 41, h: 40, t: 'Table clients' }, { id: 'r', x: 56, y: 62, w: 41, h: 28, t: 'Résultat' }],
      scenarios: [{ nom: 'where + get', onglets: [{ t: 'PHP', code: "$clients = Client::where('ville', 'Agadir')\n    ->orderBy('nom')\n    ->get();" }], steps: [
        ["Trois clients dans la table.", null, { v: { t: 'Zineb · Agadir<br>Omar · Rabat<br>Ali · Agadir', q: '', r: '' } }],
        ["<code>where</code> ajoute une condition. <b>Rien ne part encore.</b>", 'p>q', { v: { q: "WHERE ville = 'Agadir'" }, hl: [1] }],
        ["<code>orderBy</code> ajoute un tri. Toujours rien.", 'p>q', { v: { q: "WHERE ville = 'Agadir'<br>ORDER BY nom" }, hl: [2] }],
        ["<code>get()</code> : la requête part.", 'q>t', { hl: [3], out: "> SELECT * FROM clients WHERE ville = 'Agadir' ORDER BY nom" }],
        ["Deux clients, triés par nom.", 't>r', { v: { r: 'Ali<br>Zineb' }, st: { r: 'ok' } }] ] },
      { nom: 'find ou findOrFail', onglets: [{ t: 'PHP', code: "$a = Client::find(99);\n\n$b = Client::findOrFail(99);" }], steps: [
        ["On cherche le client 99. Il n'existe pas.", 'p>q', { v: { t: '1 · Zineb<br>2 · Omar', q: 'WHERE id = 99', r: '' }, hl: [1] }],
        ["La base ne trouve rien.", 'q>t'],
        ["<code>find</code> renvoie <b>null</b>. À toi de vérifier.", 't>r', { v: { r: 'null' }, hl: [1] }],
        ["<code>findOrFail</code> arrête tout et répond <b>404</b>. Idéal pour une API.", 't>r', { v: { r: '404' }, st: { r: 'bad' }, hl: [3], out: '! 404 Not Found' }] ] }] }),
    code: H`${PHP('Lire')`
        Client::all();                                    // tous
        Client::find(3);                                  // le 3, ou null
        Client::findOrFail(3);                            // le 3, ou 404

        Client::where('ville', 'Agadir')->get();          // condition d'égalité
        Client::where('age', '>=', 18)->get();            // autre comparaison
        Client::where('ville', 'Agadir')->first();        // seulement le premier
        Client::whereBetween('age', [18, 25])->get();     // entre deux valeurs

        Client::orderBy('nom')->get();                    // tri de A à Z
        Client::latest()->take(5)->get();                 // les 5 plus récents
        Client::where('ville', 'Agadir')->count();        // combien ?
      `}<p>Dans un contrôleur d'API, on renvoie directement :</p>${PHP('ClientController.php')`
        public function index()
        {
            return Client::orderBy('nom')->get();
        }
      `}${CALL('info', 'Beaucoup de lignes ?', H`<p><code>Client::paginate(20)</code> renvoie 20 lignes par page. <code>Client::chunk(200, function ($clients) { … })</code> traite les lignes par paquets de 200, sans remplir la mémoire.</p>`)}`,
    ecrire: [{ fichier: 'app/Http/Controllers/LivreController.php', consigne: H`<p>Écris la méthode <code>index</code>. Elle renvoie les livres dont le <code>prix</code> est <strong>inférieur ou égal à 100</strong>, triés par <code>titre</code>.</p>`, indices: ["Une comparaison a trois éléments : <code>where('colonne', 'signe', valeur)</code>.", "Le tri : <code>orderBy</code>.", "N'oublie pas ce qui envoie la requête."],
      solution: `
        public function index()
        {
            return Livre::where('prix', '<=', 100)
                ->orderBy('titre')
                ->get();
        }`,
      attendus: [["La condition sur le prix", "where('prix', '<=', 100)", "Écris <code>where('prix', '&lt;=', 100)</code>."], ["Le tri par titre", ["->orderBy('titre')", "::orderBy('titre')", "orderBy('titre', 'asc')"], "Ajoute <code>-&gt;orderBy('titre')</code>."], ["L'envoi de la requête", '->get();', "Termine par <code>-&gt;get();</code> : sans lui, rien n'est envoyé."], ["La méthode qui renvoie le résultat", ['function index() { … return Livre::', 'function index() { … $_l = Livre::…; … return $_l;'], "Écris <code>return Livre::…</code> dans <code>index</code>."]] }],
    erreurs: CALL('warn', 'Oublier get()', H`<p>La variable contient alors une question, pas des clients. Souvent, l'erreur apparaît plus loin dans le code.</p>`) + CALL('warn', 'Utiliser find sans vérifier', H`<p><code>Client::find(99)-&gt;nom</code> échoue si le client n'existe pas. Dans une API, préfère <code>findOrFail</code> ou la liaison de modèle.</p>`),
    prerequis: '<a href="#ch06-02">6.2</a>',
    bug: { titre: "On veut la liste des films de 2024, mais on obtient un seul film. Trouve la ligne.", code: H`
        public function index()
        {
            return Film::where('annee', 2024)
                ->orderBy('titre')
                ->first();
        }`, lignes: [5], indice: "Que renvoie <code>first()</code> ?", expl: "<code>first()</code> renvoie seulement le premier. Pour une liste, il faut <code>get()</code>." },
    examen: [["Quelle est la différence entre <code>find</code> et <code>findOrFail</code> ?", "<p>Si la ligne n'existe pas, <code>find</code> renvoie <code>null</code>, et <code>findOrFail</code> provoque une réponse 404.</p>"], ["Écrivez la requête Eloquent des clients d'Agadir, triés par nom.", "<p><code>Client::where('ville', 'Agadir')-&gt;orderBy('nom')-&gt;get();</code></p>"], ["À quoi sert <code>chunk</code> ?", "<p>À traiter beaucoup de lignes par petits paquets, pour ne pas remplir la mémoire.</p>"]],
    quiz: [["Que renvoie <code>Post::where('id', 1)</code> sans rien après ?", ["Le post 1", "Une requête pas encore envoyée", "<code>null</code>"], 1, "Il manque <code>get()</code> ou <code>first()</code>."], ["Quelle écriture donne un nombre ?", ["<code>Post::all()</code>", "<code>Post::count()</code>", "<code>Post::first()</code>"], 1, "La base compte elle-même."], ["Pour une API, que choisir si le post peut manquer ?", ["<code>find</code>", "<code>findOrFail</code>", "<code>all</code>"], 1, "Le 404 est automatique."]],
    cartes: [["<code>get()</code> ou <code>first()</code> ?", "<b>get()</b> : une liste. <b>first()</b> : un seul élément ou <code>null</code>."], ["<code>find(99)</code> et <code>findOrFail(99)</code> si rien n'existe ?", "<code>null</code> et <b>404</b>."]]
  },
  {
    id: 'ch06-04', titre: 'Créer une ligne', court: 'Créer',
    resume: "Enregistrer une nouvelle ligne de deux façons.",
    motsCles: 'create new save firstorcreate firstornew insert 201 validated enregistrer',
    essentiel: ["<code>Post::create([...])</code> : crée <strong>et enregistre</strong> en une fois.", "<code>new Post</code>, puis <code>save()</code> : sans <code>save()</code>, rien n'est enregistré.", "<code>firstOrCreate</code> : cherche d'abord, crée seulement si absent."],
    clair: "<code>new Post</code> : tu écris une lettre sur ton bureau. <code>save()</code> : tu la postes. <code>create()</code> : tu écris et tu postes d'un seul geste.",
    devine: ["on lance deux fois le même <code>firstOrCreate</code>. Combien de lignes sont créées ?", "<p><strong>Une seule.</strong> La deuxième fois, Laravel trouve la ligne et la renvoie.</p>"],
    carte: ['modele', 'base'],
    definition: H`<ul><li><code>create([...])</code> : utilise <code>$fillable</code> et renvoie le nouvel objet, avec son <code>id</code> ;</li><li><code>new</code> + <code>save()</code> : on remplit les colonnes une par une ;</li><li><code>firstOrCreate(recherche, complément)</code> : trouve, sinon crée et enregistre ;</li><li><code>firstOrNew(recherche)</code> : trouve, sinon prépare un objet <strong>sans l'enregistrer</strong>.</li></ul>`,
    racine: H`<h4>Pourquoi deux façons ?</h4><p><code>create</code> est rapide quand les données sont déjà validées. <code>new</code> + <code>save</code> est utile si on doit calculer une valeur entre les deux.</p><h4>À quoi sert firstOrCreate ?</h4><p>À éviter les doublons, par exemple pour un utilisateur de test.</p><h4>Quel code renvoyer ?</h4><p><strong>201</strong>. Si tu renvoies directement un modèle qui vient d'être créé, Laravel met 201 tout seul.</p>`,
    schema: SCENE({ titre: "Quand la ligne est-elle dans la base ?", sous: "Regarde la table à chaque instruction.", h: 380,
      objets: [{ id: 'c', x: 2, y: 12, w: 40, h: 26, t: 'Ton code' }, { id: 'o', x: 2, y: 62, w: 40, h: 28, t: 'Objet $post', s: 'en mémoire' }, { id: 't', type: 'data', x: 57, y: 24, w: 40, h: 42, t: 'Table posts' }],
      scenarios: [{ nom: 'new + save', onglets: [{ t: 'PHP', code: "$post = new Post;\n$post->title = 'Salut';\n$post->save();" }], steps: [
        ["Un objet vide est créé <b>en mémoire</b>.", 'c>o', { hl: [1], v: { o: '(vide)', t: '(vide)' } }],
        ["On remplit le titre. La table est toujours vide.", 'c>o', { hl: [2], v: { o: "title : Salut" } }],
        ["<code>save()</code> : maintenant, la ligne est dans la base.", 'o>t', { hl: [3], v: { t: '1 · Salut', o: 'id : 1<br>title : Salut' }, st: { t: 'ok' } }] ] },
      { nom: 'create', onglets: [{ t: 'PHP', code: "$post = Post::create(['title' => 'Salut']);" }], steps: [
        ["Une seule instruction.", null, { hl: [1], v: { o: '', t: '(vide)' }, st: { c: 'on' } }],
        ["La ligne est enregistrée…", 'c>t', { v: { t: '1 · Salut' }, st: { t: 'ok' } }],
        ["… et l'objet revient, avec son <code>id</code>.", 't>o', { v: { o: 'id : 1<br>title : Salut' } }] ] },
      { nom: 'firstOrCreate', onglets: [{ t: 'PHP', code: "$u = User::firstOrCreate(\n    ['email' => 'test@test.com'],\n    ['name' => 'Test', 'password' => 'secret123']\n);" }], steps: [
        ["Premier appel. Laravel <b>cherche</b> cet e-mail.", 'c>t', { v: { 't.t': 'Table users', 'o.t': 'Objet $u', o: '', t: '(vide)' }, hl: [2] }],
        ["Rien. Il <b>crée</b> la ligne avec les deux tableaux réunis.", 'c>t', { hl: [2, 3], v: { t: '1 · test@test.com' }, st: { t: 'ok' } }],
        ["Deuxième appel : l'e-mail existe. Il <b>renvoie</b> la ligne, sans doublon.", 't>o', { hl: [2], v: { o: 'id : 1' }, st: { t: '' } }] ] }] }),
    code: H`${PHP('Dans une API')`
        public function store(Request $request)
        {
            $data = $request->validate([
                'title' => 'required|max:100',
            ]);

            $post = Post::create($data);

            return response()->json($post, 201);
        }
      `}${PHP('Les autres façons')`
        $post = new Post;
        $post->title = 'Salut';
        $post->save();

        $user = User::firstOrCreate(
            ['email' => 'test@test.com'],                  // ce qu'on cherche
            ['name' => 'Test', 'password' => 'secret123']  // ajouté si on doit créer
        );
      `}<p>Le modèle <code>User</code> de Laravel transforme tout seul le mot de passe en texte illisible (« haché ») avant de l'enregistrer.</p>`,
    ecrire: [{ fichier: 'app/Http/Controllers/TacheController.php', consigne: H`<p>Écris <code>store</code> pour des tâches : valide <code>nom</code> (obligatoire, 80 caractères au maximum), crée la tâche avec les données validées, puis renvoie-la avec le code 201.</p>`, indices: ["Trois étapes : valider, créer, répondre.", "<code>validate</code> renvoie les données sûres. Garde-les dans une variable.", "<code>Tache::create( … )</code>, puis <code>response()-&gt;json( … , 201)</code>."],
      solution: `
        public function store(Request $request)
        {
            $data = $request->validate([
                'nom' => 'required|max:80',
            ]);

            $tache = Tache::create($data);

            return response()->json($tache, 201);
        }`,
      attendus: [["La requête injectée", 'function store(Request $request)', "Écris <code>store(Request $request)</code>."], ["Les règles de <code>nom</code>", ["$request->validate(['nom' => 'required|max:80']", "$request->validate(['nom' => 'required|string|max:80']", "$request->validate(['nom' => ['required', 'max:80']]"], "<code>nom</code> a deux règles : obligatoire et 80 au maximum."], ["Le résultat validé gardé", ['$_d = $request->validate(', 'Tache::create($request->validate('], "Garde le résultat : <code>$data = $request-&gt;validate(…)</code>."], ["La création avec ces données", ['$_d = $request->validate(…); … Tache::create($_d)', 'Tache::create($request->validate('], "Utilise la variable validée : <code>Tache::create($data)</code>. Évite <code>$request-&gt;all()</code>."], ["La réponse 201", ['return response()->json($_t, 201);', 'return response()->json(Tache::create(…), 201);', 'return Tache::create('], "Renvoie la tâche avec le code <code>201</code>."]] }],
    erreurs: CALL('warn', 'Oublier save()', H`<p>Aucune erreur, mais rien dans la base. C'est un oubli très fréquent.</p>`) + CALL('warn', 'Mettre tout dans le premier tableau de firstOrCreate', H`<p>Le premier tableau sert à <strong>chercher</strong>. Mets-y seulement ce qui identifie la ligne, comme l'e-mail.</p>`),
    prerequis: '<a href="#ch05-03">5.3</a> <a href="#ch06-02">6.2</a>',
    bug: { titre: "Ce code peut enregistrer des données non prévues. Trouve la ligne dangereuse.", code: H`
        public function store(Request $request)
        {
            $data = $request->validate(['nom' => 'required']);

            $client = Client::create($request->all());

            return response()->json($client, 201);
        }`, lignes: [5], indice: "Les données validées sont-elles utilisées ?", expl: "On valide, puis on ignore le résultat. Il faut <code>Client::create($data)</code>." },
    examen: [["Donnez deux façons de créer une ligne avec Eloquent.", "<p>1. <code>Post::create(['title' =&gt; 'Salut']);</code> 2. <code>$post = new Post; $post-&gt;title = 'Salut'; $post-&gt;save();</code></p>"], ["Quelle est la différence entre <code>firstOrCreate</code> et <code>firstOrNew</code> ?", "<p>Si la ligne n'existe pas, <code>firstOrCreate</code> l'enregistre tout de suite. <code>firstOrNew</code> prépare l'objet : il faut appeler <code>save()</code>.</p>"]],
    quiz: [["Quelle méthode enregistre immédiatement ?", ["<code>new Post</code>", "<code>Post::create()</code>", "<code>firstOrNew()</code>"], 1, "Les deux autres demandent <code>save()</code>."], ["Quel code après une création ?", ["200", "201", "404"], 1, "201 : créé."], ["<code>create()</code> a besoin de…", ["<code>$fillable</code>", "<code>$hidden</code>", "<code>$timestamps</code>"], 0, "Sinon : <code>MassAssignmentException</code>."]],
    cartes: [["<code>create()</code> ou <code>new</code> + <code>save()</code> ?", "Même résultat. <b>create</b> en une étape, l'autre en plusieurs."], ["Que fait <code>firstOrCreate</code> ?", "Il <b>cherche</b>. Si rien n'existe, il <b>crée</b>."]]
  },
  {
    id: 'ch06-05', titre: 'Modifier et supprimer', court: 'Modifier, supprimer',
    resume: "Changer une ligne, la supprimer, ou la mettre à la corbeille.",
    motsCles: 'update save delete destroy updateorcreate softdeletes restore withtrashed 204 supprimer modifier where',
    essentiel: ["Modifier : trouver, puis <code>$post-&gt;update([...])</code>.", "Supprimer : <code>$post-&gt;delete()</code>.", "Avec un <code>where</code>, <strong>toutes</strong> les lignes trouvées sont touchées."],
    clair: "Pour corriger une fiche dans un classeur : tu <strong>sors la bonne fiche</strong>, puis tu la corriges. Si tu dis « corrigez toutes les fiches » sans préciser, tout le classeur change.",
    devine: ["<code>Post::where('user_id', 1)-&gt;delete()</code> supprime combien de posts ?", "<p><strong>Tous</strong> ceux de l'utilisateur 1. Regarde le deuxième scénario.</p>"],
    carte: ['modele', 'base'],
    definition: H`<ul><li><code>$post-&gt;update([...])</code> : change des colonnes et enregistre ;</li><li><code>updateOrCreate(recherche, valeurs)</code> : modifie si la ligne existe, sinon la crée ;</li><li><code>$post-&gt;delete()</code> : supprime cette ligne ;</li><li><code>Post::destroy([1, 2])</code> : supprime par numéros ;</li><li><strong>Suppression douce</strong> (<em>soft delete</em>) : la ligne reste, avec une date dans <code>deleted_at</code>. Elle devient invisible.</li></ul>`,
    racine: H`<h4>Pourquoi une suppression douce ?</h4><p>Un utilisateur supprime une commande par erreur. Avec une corbeille, on peut la récupérer.</p><h4>Que renvoyer après une suppression ?</h4><p>Il n'y a plus rien à montrer. On répond souvent <strong>204</strong> : réussi, sans contenu.</p>`,
    schema: SCENE({ titre: 'Une ligne, plusieurs lignes, ou la corbeille', sous: "Regarde quelles lignes changent.", h: 380,
      objets: [{ id: 'c', x: 2, y: 30, w: 38, h: 30, t: 'Ton code' }, { id: 't', type: 'data', x: 54, y: 8, w: 43, h: 78, t: 'Table posts', s: 'id · titre · auteur' }],
      scenarios: [{ nom: 'Modifier', onglets: [{ t: 'PHP', code: "$post = Post::findOrFail(2);\n$post->update(['title' => 'Examen']);" }], steps: [
        ["On trouve le post 2.", 'c>t', { hl: [1], v: { t: '1 · Salut · 1<br><mark>2 · Cours · 1</mark><br>3 · Bravo · 2' } }],
        ["On change son titre. Les autres ne bougent pas.", 'c>t', { hl: [2], v: { t: '1 · Salut · 1<br><mark>2 · Examen · 1</mark><br>3 · Bravo · 2' }, st: { t: 'ok' } }] ] },
      { nom: 'Supprimer avec where', onglets: [{ t: 'PHP', code: "Post::where('user_id', 1)->delete();" }], steps: [
        ["La condition trouve <b>deux</b> lignes.", 'c>t', { hl: [1], v: { t: '<mark>1 · Salut · 1</mark><br><mark>2 · Cours · 1</mark><br>3 · Bravo · 2' } }],
        ["Les deux sont supprimées. Vérifie toujours la condition avant.", null, { v: { t: '3 · Bravo · 2' }, st: { t: 'bad' } }] ] },
      { nom: 'Corbeille', onglets: [{ t: 'PHP', code: "$post->delete();\n\nPost::all();\n\nPost::withTrashed()->find(2)->restore();" }], steps: [
        ["Le modèle utilise <code>SoftDeletes</code>. On supprime le post 2.", 'c>t', { hl: [1], v: { 't.s': 'id · titre · deleted_at', t: '1 · Salut · –<br><u>2 · Cours · 12/01</u><br>3 · Bravo · –' } }],
        ["La ligne est encore là, mais <code>all()</code> ne la montre plus.", 'c>t', { hl: [3], v: { c: 'reçoit : 1 et 3' } }],
        ["<code>restore()</code> efface la date : le post revient.", 'c>t', { hl: [5], v: { c: '', t: '1 · Salut · –<br><mark>2 · Cours · –</mark><br>3 · Bravo · –' }, st: { t: 'ok' } }] ] }] }),
    code: H`${PHP('Dans une API')`
        public function update(Request $request, Post $post)
        {
            $data = $request->validate(['title' => 'required|max:100']);

            $post->update($data);

            return $post;                       // le post modifié, code 200
        }

        public function destroy(Post $post)
        {
            $post->delete();

            return response()->noContent();     // code 204
        }
      `}${PHP('Les autres façons')`
        $post->title = 'Examen';                        // changer
        $post->save();                                  // puis enregistrer

        Post::where('user_id', 1)->update(['title' => 'Archive']);
        Post::updateOrCreate(['id' => 5], ['title' => 'Examen']);
        Post::destroy([1, 2]);
      `}<p>Pour la <strong>suppression douce</strong>, deux ajouts :</p>${PHP('Migration, puis modèle')`
        $table->softDeletes();                          // colonne deleted_at

        use Illuminate\Database\Eloquent\SoftDeletes;

        class Post extends Model
        {
            use SoftDeletes;
        }
      `}`,
    ecrire: [{ fichier: 'app/Http/Controllers/TacheController.php', consigne: H`<p>La route est <code>/taches/{tache}</code>. Écris deux méthodes, avec la liaison de modèle :</p><ul><li><code>update</code> : valide <code>nom</code> (obligatoire), modifie la tâche, la renvoie ;</li><li><code>destroy</code> : supprime la tâche et répond sans contenu.</li></ul>`, indices: ["<code>update</code> a besoin de deux objets : la requête <b>et</b> la tâche.", "Modifier : <code>$tache-&gt;update( … )</code>.", "Réponse vide : <code>response()-&gt;noContent()</code>."],
      solution: `
        public function update(Request $request, Tache $tache)
        {
            $data = $request->validate(['nom' => 'required']);

            $tache->update($data);

            return $tache;
        }

        public function destroy(Tache $tache)
        {
            $tache->delete();

            return response()->noContent();
        }`,
      attendus: [["<code>update</code> reçoit la requête et la tâche", 'function update(Request $request, Tache $tache)', "Écris <code>update(Request $request, Tache $tache)</code>."], ["La validation du nom", ["$request->validate(['nom' => 'required']", "$request->validate(['nom' => 'required|string']", "$request->validate(['nom' => 'required|max:80']", "$request->validate(['nom' => ['required']"], "Valide <code>nom</code> avec <code>required</code>."], ["La modification avec les données validées", ['$_d = $request->validate(…); … $tache->update($_d);', '$tache->update($request->validate('], "Écris <code>$tache-&gt;update($data);</code>."], ["La tâche renvoyée", ['return $tache; }', 'return response()->json($tache'], "Finis <code>update</code> par <code>return $tache;</code>."], ["<code>destroy</code> supprime la tâche", 'function destroy(Tache $tache) { … $tache->delete();', "Dans <code>destroy(Tache $tache)</code> : <code>$tache-&gt;delete();</code>"], ["Une réponse sans contenu", ['return response()->noContent();', 'return response()->json(null, 204);', "return response(null, 204);"], "Réponds avec <code>response()-&gt;noContent()</code>."]] }],
    erreurs: CALL('warn', 'Supprimer sans condition', H`<p><code>Post::query()-&gt;delete()</code> vide la table. Avant un <code>delete</code>, teste la même condition avec <code>get()</code>.</p>`) + CALL('warn', 'Modifier sans enregistrer', H`<p><code>$post-&gt;title = 'X';</code> change seulement l'objet en mémoire. Il faut <code>$post-&gt;save();</code>.</p>`),
    prerequis: '<a href="#ch04-04">4.4</a> <a href="#ch06-03">6.3</a>',
    bug: { titre: "Le titre change dans la réponse, mais pas dans la base. Après quelle ligne manque-t-il quelque chose ?", aide: "Clique sur la ligne qui précède l'instruction oubliée.", code: H`
        public function update(Request $request, Film $film)
        {
            $film->titre = $request->input('titre');
            return $film;
        }`, lignes: [3], indice: "L'objet est modifié. Et la base ?", expl: "Il manque <code>$film-&gt;save();</code> après cette ligne." },
    examen: [["Donnez deux façons de modifier le titre du post 1.", "<p>1. <code>$post = Post::find(1); $post-&gt;title = 'X'; $post-&gt;save();</code> 2. <code>Post::where('id', 1)-&gt;update(['title' =&gt; 'X']);</code></p>"], ["Qu'est-ce que la suppression douce ?", "<p>La ligne n'est pas effacée : une date est écrite dans <code>deleted_at</code>. Elle disparaît des lectures normales et peut être restaurée avec <code>restore()</code>.</p>"]],
    quiz: [["Que fait <code>updateOrCreate</code> ?", ["Modifie, ou crée si absent", "Modifie deux fois", "Supprime puis crée"], 0, "Le premier tableau sert à chercher."], ["Que veut dire 204 ?", ["Erreur", "Réussi, sans contenu", "Créé"], 1, "Souvent utilisé après une suppression."], ["Avec <code>SoftDeletes</code>, que fait <code>delete()</code> ?", ["Efface la ligne", "Écrit une date dans <code>deleted_at</code>", "Vide la table"], 1, "La ligne reste dans la base."]],
    cartes: [["Modifier un post déjà trouvé ?", "<code>$post-&gt;update(['title' =&gt; 'X']);</code>"], ["Suppression douce ?", "La ligne reste, avec une date dans <code>deleted_at</code>. <code>restore()</code> la fait revenir."]]
  },
  JR.pratique({
    id: 'ch06-06', titre: 'Exercice complet : la pharmacie', court: 'Exercice : pharmacie',
    resume: "Une table, cinq questions : de la migration au CRUD.",
    motsCles: 'exercice pratique complet crud migration modele controleur route pharmacie medicament',
    clair: "Un sujet entier, comme à l'examen : <strong>une table au départ, une API à la fin</strong>.",
    devine: ["dans quel ordre écris-tu : contrôleur, migration, modèle ?", "<p>Migration, modèle, puis contrôleur. On part toujours des données.</p>"],
    carte: ['route', 'controleur', 'modele', 'base'],
    sujet: H`<p>Une pharmacie veut gérer ses <strong>médicaments</strong> avec une API. On doit pouvoir les lister, en ajouter, les modifier et les supprimer.</p>`,
    tables: 'medicaments(id, nom, prix, stock)',
    questions: ["Écrire la migration.", "Écrire le modèle.", "Écrire les routes.", "Écrire <code>index</code> et <code>store</code>.", "Écrire <code>update</code> et <code>destroy</code>."],
    schema: PIPE({ titre: 'Le sujet en image', sous: "Chaque question remplit une boîte.",
      b: [['r', 'Question 3', 'les routes'], ['c', 'Questions 4 et 5', 'le contrôleur'], ['m', 'Question 2', 'le modèle'], ['t', 'Question 1', '', 'data', 1.1]],
      onglets: [HTTP],
      scenarios: [{ nom: 'Ajouter', steps: [
        ["Un médicament arrive.", null, { url: '/api/medicaments', page: '<em>nom : Sirop</em><em>prix : 35</em>', req: 'POST', v: { t: '(vide)' }, out: ['> POST /api/medicaments', '{"nom":"Sirop","prix":35,"stock":10}'] }],
        ["La route choisit <code>store</code>.", 'nav>r, r>c'], ["Le contrôleur valide, puis passe par le modèle.", 'c>m'], ["La ligne est créée.", 'm>t', { v: { t: '1 · Sirop · 35 · 10' }, st: { t: 'ok' } }],
        ["Réponse 201.", 'c>nav', { req: '201', page: '<b>201</b>', out: '< 201 Created' }] ] },
      { nom: 'Supprimer', steps: [
        ["On veut supprimer le médicament 1.", null, { url: '/api/medicaments/1', page: '<mark>Supprimer</mark>', req: 'DELETE', v: { t: '1 · Sirop · 35 · 10' }, out: '> DELETE /api/medicaments/1' }],
        ["La route choisit <code>destroy</code>.", 'nav>r, r>c'], ["Laravel a déjà trouvé le médicament 1. On le supprime.", 'c>m, m>t', { v: { t: '(vide)' } }],
        ["Réponse 204 : réussi, rien à montrer.", 'c>nav', { req: '204', page: '<b>204</b>', out: '< 204 No Content' }] ] }] }),
    code: H`<p>Pas de correction ici : seulement les <strong>formes</strong> dont tu as besoin.</p>${PHP('Rappel')`
        Modele::orderBy('colonne')->get();      // lister
        Modele::create($data);                  // créer
        $objet->update($data);                  // modifier
        $objet->delete();                       // supprimer
      `}<p>Tu peux tout préparer avec une commande :</p>${O`
        $ php artisan make:model Medicament -mc
      `}`,
    ecrire: [{ fichier: 'Question 1 · create_medicaments_table.php', consigne: H`<p><strong>Question 1.</strong> Écris le <code>Schema::create</code> : identifiant, <code>nom</code> (texte court), <code>prix</code> (nombre décimal : <code>decimal('prix', 8, 2)</code>), <code>stock</code> (entier, 0 par défaut), dates.</p>`, indices: ["Valeur par défaut : <code>-&gt;default(0)</code>."],
      solution: `
        Schema::create('medicaments', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->decimal('prix', 8, 2);
            $table->integer('stock')->default(0);
            $table->timestamps();
        });`,
      attendus: [["La table", "Schema::create('medicaments', function (Blueprint $table) {", "Commence par <code>Schema::create('medicaments', function (Blueprint $table) {</code>."], ["L'identifiant", '$table->id();', "Ajoute <code>$table-&gt;id();</code>."], ["Le nom", "$table->string('nom'", "Ajoute <code>$table-&gt;string('nom');</code>."], ["Le prix", "$table->decimal('prix', 8, 2)", "Ajoute <code>$table-&gt;decimal('prix', 8, 2);</code>."], ["Le stock, 0 par défaut", ["$table->integer('stock')->default(0)", "$table->unsignedInteger('stock')->default(0)"], "Ajoute <code>$table-&gt;integer('stock')-&gt;default(0);</code>."], ["Les dates", '$table->timestamps();', "Ajoute <code>$table-&gt;timestamps();</code>."]], note: H`<p><code>decimal('prix', 8, 2)</code> : 8 chiffres en tout, dont 2 après la virgule.</p>` },
      { fichier: 'Question 2 · app/Models/Medicament.php', consigne: H`<p><strong>Question 2.</strong> Écris le modèle avec ses trois colonnes autorisées, dans l'ordre de la table.</p>`, indices: ["Au singulier, avec une majuscule."],
      solution: `
        class Medicament extends Model
        {
            protected $fillable = ['nom', 'prix', 'stock'];
        }`,
      attendus: [["La classe", 'class Medicament extends Model {', "Écris <code>class Medicament extends Model</code>."], ["Les colonnes", "protected $fillable = ['nom', 'prix', 'stock'];", "Écris <code>protected $fillable = ['nom', 'prix', 'stock'];</code>."]] },
      { fichier: 'Question 3 · routes/api.php', consigne: H`<p><strong>Question 3.</strong> Écris, en une seule ligne, toutes les routes de <code>medicaments</code> avec <code>MedicamentController</code>.</p>`, indices: ["Une ligne qui crée cinq routes : notion 4.3."], solution: "Route::apiResource('medicaments', MedicamentController::class);",
      attendus: [["Les routes", "Route::apiResource('medicaments', MedicamentController::class);", "Écris <code>Route::apiResource('medicaments', MedicamentController::class);</code>."]] },
      { fichier: 'Question 4 · MedicamentController.php', consigne: H`<p><strong>Question 4.</strong> Écris <code>index</code> (triés par <code>nom</code>) et <code>store</code>. Règles : <code>nom</code> obligatoire, 100 au maximum ; <code>prix</code> obligatoire, nombre, au minimum 0 ; <code>stock</code> obligatoire, entier, au minimum 0. Réponse : le médicament, code 201.</p>`, indices: ["Prix avec décimales : <code>numeric</code>.", "Valider, créer, répondre."],
      solution: `
        public function index()
        {
            return Medicament::orderBy('nom')->get();
        }

        public function store(Request $request)
        {
            $data = $request->validate([
                'nom' => 'required|max:100',
                'prix' => 'required|numeric|min:0',
                'stock' => 'required|integer|min:0',
            ]);

            $medicament = Medicament::create($data);

            return response()->json($medicament, 201);
        }`,
      attendus: [["La liste triée", "function index() { return Medicament::orderBy('nom')->get();", "Dans <code>index</code> : <code>return Medicament::orderBy('nom')-&gt;get();</code>"], ["La méthode <code>store</code>", 'public function store(Request $request) {', "Écris <code>public function store(Request $request)</code>."], { champ: 'nom', regles: ['required', 'max:100'] }, { champ: 'prix', regles: ['required', 'numeric', 'min:0'] }, { champ: 'stock', regles: ['required', 'integer', 'min:0'] }, ["La création avec les données validées", ['$_d = $request->validate(…); … Medicament::create($_d)', 'Medicament::create($request->validate('], "Écris <code>Medicament::create($data)</code>."], ["La réponse 201", 'return response()->json(…, 201);', "Réponds avec le code <code>201</code>."]] },
      { fichier: 'Question 5 · MedicamentController.php', consigne: H`<p><strong>Question 5.</strong> Écris <code>update</code> (seul <code>stock</code> peut changer : obligatoire, entier, au minimum 0) et <code>destroy</code>. Utilise la liaison de modèle. <code>update</code> renvoie le médicament, <code>destroy</code> répond sans contenu.</p>`, indices: ["<code>update(Request $request, Medicament $medicament)</code>", "Réponse vide : <code>response()-&gt;noContent()</code>."],
      solution: `
        public function update(Request $request, Medicament $medicament)
        {
            $data = $request->validate(['stock' => 'required|integer|min:0']);

            $medicament->update($data);

            return $medicament;
        }

        public function destroy(Medicament $medicament)
        {
            $medicament->delete();

            return response()->noContent();
        }`,
      attendus: [["<code>update</code> et ses deux objets", 'function update(Request $request, Medicament $medicament) {', "Écris <code>update(Request $request, Medicament $medicament)</code>."], { champ: 'stock', regles: ['required', 'integer', 'min:0'] }, ["La modification", ['$_d = $request->validate(…); … $medicament->update($_d);', '$medicament->update($request->validate('], "Écris <code>$medicament-&gt;update($data);</code>."], ["Le médicament renvoyé", ['return $medicament;', 'return response()->json($medicament'], "Finis par <code>return $medicament;</code>."], ["La suppression", 'function destroy(Medicament $medicament) { … $medicament->delete();', "Dans <code>destroy(Medicament $medicament)</code> : <code>$medicament-&gt;delete();</code>"], ["La réponse vide", ['return response()->noContent();', 'return response()->json(null, 204);'], "Réponds avec <code>response()-&gt;noContent()</code>."]] }],
    erreurs: CALL('warn', 'Sauter une étape', H`<p>Sans <code>$fillable</code>, la question 4 échoue avec <code>MassAssignmentException</code>. Chaque question prépare la suivante.</p>`) + CALL('warn', 'Mélanger les noms', H`<p>Table et adresse : <code>medicaments</code>. Modèle : <code>Medicament</code>. Variable : <code>$medicament</code>. Sans accent dans le code.</p>`),
    prerequis: '<a href="#ch04-03">4.3</a> <a href="#ch06-04">6.4</a> <a href="#ch06-05">6.5</a>',
    bug: { titre: "Le stock n'est jamais enregistré à la création. Trouve la ligne.", code: H`
        class Medicament extends Model
        {
            protected $table = 'medicaments';

            protected $fillable = ['nom', 'prix'];
        }`, lignes: [5], indice: "Quelles colonnes a-t-on le droit de remplir ?", expl: "Il manque <code>stock</code> : <code>['nom', 'prix', 'stock']</code>." },
    examen: [["Donnez les fichiers à écrire pour une API CRUD de <code>medicaments</code>.", "<p>La migration, le modèle <code>Medicament</code>, <code>MedicamentController</code> et une ligne dans <code>routes/api.php</code>.</p>"], ["Quels codes renvoient <code>store</code>, <code>update</code> et <code>destroy</code> quand tout va bien ?", "<p>201, 200 et 204.</p>"]],
    quiz: [["Quelle colonne pour un prix avec deux décimales ?", ["<code>integer('prix')</code>", "<code>decimal('prix', 8, 2)</code>", "<code>string('prix')</code>"], 1, "Un entier perdrait les décimales."], ["<code>PUT /api/medicaments/99</code>, mais le 99 n'existe pas :", ["200", "404", "422"], 1, "La liaison de modèle répond 404."], ["Que faut-il lancer après la question 1 ?", ["<code>php artisan migrate</code>", "<code>npm start</code>", "<code>composer update</code>"], 0, "Pour créer vraiment la table."]],
    cartes: [["Les 4 instructions du CRUD ?", "<code>get()</code>, <code>create()</code>, <code>update()</code>, <code>delete()</code>"]]
  })
  ]
});
})();
