/* Chapitre 07 — Relations entre tables (Laravel 13) */
(function () {
var HTTP = JR.HTTP;
JR.registerChapter({
  id: 'ch07',
  workflow: [
    { t: 'Relier deux tables', d: "Un numéro (une <strong>clé étrangère</strong>) dit à qui appartient une ligne.", n: ['ch07-01', 'ch07-02'] },
    { t: 'Plusieurs à plusieurs', d: "Il faut une <strong>table du milieu</strong>.", n: ['ch07-03'] },
    { t: 'Répondre avec la relation', d: "Ajouter l'auteur dans le JSON avec <code>with</code>.", n: ['ch07-04'] },
    { t: 'Chercher à travers les tables', d: "<code>whereHas</code>, <code>withCount</code> et les jointures.", n: ['ch07-05'] },
    { t: 'Pratiquer', d: "Un schéma de tables, puis cinq questions.", n: ['ch07-06'] }
  ],
  intro: H`<p>Pour choisir une relation, pose toujours <strong>deux questions</strong> : « un A a combien de B ? », puis « un B a combien de A ? ».</p><div class="table-wrap"><table><tr><th>Réponses</th><th>Relation</th><th>Exemple</th></tr><tr><td>un / un</td><td>1–1</td><td>Utilisateur et téléphone</td></tr><tr><td>plusieurs / un</td><td>1–N</td><td>Utilisateur et posts</td></tr><tr><td>plusieurs / plusieurs</td><td>N–N</td><td>Utilisateurs et rôles</td></tr></table></div>`,
  notions: [
  {
    id: 'ch07-01', titre: 'Un à un : <code>hasOne</code>', court: 'Un à un',
    resume: "Un utilisateur a un téléphone, un téléphone a un utilisateur.",
    motsCles: 'relation un a un one to one hasone belongsto cle etrangere user_id phone',
    essentiel: ["La table qui <strong>appartient</strong> porte la clé : <code>phones.user_id</code>.", "Le propriétaire : <code>hasOne</code>. Celui qui appartient : <code>belongsTo</code>.", "On lit sans parenthèses : <code>$user-&gt;phone</code>."],
    clair: "Une <strong>valise avec une étiquette</strong>. L'étiquette est sur la valise, pas sur le voyageur. La valise (<code>phone</code>) porte le numéro de son propriétaire (<code>user_id</code>).",
    devine: ["dans quelle table met-on la clé étrangère : <code>users</code> ou <code>phones</code> ?", "<p><code>phones</code>. C'est le téléphone qui <strong>appartient à</strong> l'utilisateur.</p>"],
    carte: ['modele', 'base'],
    definition: H`<ul><li><strong>Clé primaire</strong> : le numéro unique d'une ligne, <code>id</code>.</li><li><strong>Clé étrangère</strong> : une colonne qui contient l'<code>id</code> d'une ligne d'une autre table, ici <code>user_id</code>.</li><li><strong><code>hasOne</code></strong> : « possède un ».</li><li><strong><code>belongsTo</code></strong> : « appartient à ». Il se met dans le modèle dont la table porte la clé.</li></ul>`,
    racine: H`<h4>Pourquoi deux tables ?</h4><p>On pourrait mettre le téléphone dans <code>users</code>. On le sépare quand il a ses propres informations, comme la marque ou le code, ou quand tout le monde n'en a pas.</p><h4>Pourquoi écrire la relation dans le modèle ?</h4><p>Eloquent sait alors quelle requête faire. Tu écris <code>$user-&gt;phone-&gt;number</code> comme une phrase.</p>`,
    schema: SCENE({ titre: 'Suivre la clé', sous: "Le même lien se lit dans les deux sens.", h: 370,
      objets: [{ id: 'u', type: 'data', x: 2, y: 22, w: 38, h: 48, t: 'users', s: 'id · name' }, { id: 'p', type: 'data', x: 58, y: 22, w: 40, h: 48, t: 'phones', s: 'id · number · user_id' }],
      scenarios: [{ nom: '$user->phone', onglets: [{ t: 'PHP', code: "$user = User::find(2);\n$user->phone->number;" }, { t: 'User.php', code: "public function phone()\n{\n    return $this->hasOne(Phone::class);\n}" }], steps: [
        ["On part de l'utilisateur <b>2</b>, Sara.", null, { hl: [1], v: { u: '1 · Ali<br><mark>2 · Sara</mark>', p: '1 · 0611 · 2<br>2 · 0622 · 1' }, st: { u: 'on' } }],
        ["<code>hasOne</code> cherche dans <code>phones</code> la ligne où <code>user_id</code> vaut <b>2</b>.", 'u>p', { hl: { 0: [2], 1: [3] }, st: { u: '' }, out: '> SELECT * FROM phones WHERE user_id = 2' }],
        ["Le téléphone de Sara est <b>0611</b>.", null, { v: { p: '<mark>1 · 0611 · 2</mark><br>2 · 0622 · 1' }, st: { p: 'ok' }, out: '< 0611' }] ] },
      { nom: '$phone->user', onglets: [{ t: 'PHP', code: "$phone = Phone::find(2);\n$phone->user->name;" }, { t: 'Phone.php', code: "public function user()\n{\n    return $this->belongsTo(User::class);\n}" }], steps: [
        ["On part du téléphone <b>2</b>. Son <code>user_id</code> vaut <b>1</b>.", null, { hl: [1], v: { u: '1 · Ali<br>2 · Sara', p: '1 · 0611 · 2<br><mark>2 · 0622 · 1</mark>' }, st: { p: 'on' } }],
        ["<code>belongsTo</code> cherche l'utilisateur dont l'<code>id</code> vaut <b>1</b>.", 'p>u', { hl: { 0: [2], 1: [3] }, st: { p: '' }, out: '> SELECT * FROM users WHERE id = 1' }],
        ["C'est <b>Ali</b>.", null, { v: { u: '<mark>1 · Ali</mark><br>2 · Sara' }, st: { u: 'ok' }, out: '< Ali' }] ] }] }),
    code: H`${PHP('Migration de phones')`
        $table->id();
        $table->string('number');
        $table->foreignId('user_id')->constrained();   // l'étiquette
      `}${PHP('app/Models/User.php')`
        public function phone()
        {
            return $this->hasOne(Phone::class);         // possède un
        }
      `}${PHP('app/Models/Phone.php')`
        public function user()
        {
            return $this->belongsTo(User::class);       // appartient à
        }
      `}${PHP('Utilisation')`
        $user->phone->number;      // du propriétaire vers le téléphone
        $phone->user->name;        // du téléphone vers le propriétaire
        $user->phone?->number;     // null si l'utilisateur n'a pas de téléphone
      `}`,
    ecrire: [{ fichier: 'app/Models/Pays.php et Capitale.php', consigne: H`<p>Un pays a <strong>une</strong> capitale. La table <code>capitales</code> contient <code>pays_id</code>. Écris les deux méthodes de relation : <code>capitale</code> (dans <code>Pays</code>), puis <code>pays</code> (dans <code>Capitale</code>).</p>`, indices: ["Qui porte la clé étrangère ? Celui-là « appartient à ».", "Chaque méthode renvoie <code>$this-&gt;…(Classe::class)</code>."],
      solution: `
        // Pays.php
        public function capitale()
        {
            return $this->hasOne(Capitale::class);
        }

        // Capitale.php
        public function pays()
        {
            return $this->belongsTo(Pays::class);
        }`,
      attendus: [["Le pays possède une capitale", 'function capitale() { return $this->hasOne(Capitale::class);', "Dans <code>capitale()</code> : <code>return $this-&gt;hasOne(Capitale::class);</code>"], ["La capitale appartient à un pays", 'function pays() { return $this->belongsTo(Pays::class);', "<code>capitales</code> porte la clé : utilise <code>belongsTo(Pays::class)</code>."]] }],
    erreurs: CALL('warn', 'Inverser hasOne et belongsTo', H`<p>Question simple : quelle table a la colonne <code>…_id</code> ? Son modèle utilise <code>belongsTo</code>.</p>`) + CALL('warn', 'Lire une relation vide', H`<p>Si l'utilisateur n'a pas de téléphone, <code>$user-&gt;phone</code> vaut <code>null</code>. <code>?-&gt;</code> évite l'erreur.</p>`),
    prerequis: '<a href="#ch06-01">6.1</a> <a href="#ch06-02">6.2</a>',
    bug: { titre: "Erreur : la colonne passeport_id n'existe pas dans voyageurs. La clé voyageur_id est dans passeports. Trouve la ligne.", code: H`
        class Voyageur extends Model
        {
            public function passeport()
            {
                return $this->belongsTo(Passeport::class);
            }
        }`, lignes: [5], indice: "Quelle table porte la clé ?", expl: "<code>passeports</code> porte la clé, donc le voyageur <strong>possède</strong> : <code>$this-&gt;hasOne(Passeport::class)</code>." },
    examen: [["Quelle est la différence entre <code>hasOne</code> et <code>belongsTo</code> ?", "<p><code>belongsTo</code> se place dans le modèle dont la table contient la clé étrangère. <code>hasOne</code> se place dans l'autre modèle, le propriétaire.</p>"], ["Écrivez la relation 1–1 entre <code>User</code> et <code>Phone</code>.", "<p>Dans <code>User</code> : <code>return $this-&gt;hasOne(Phone::class);</code>. Dans <code>Phone</code> : <code>return $this-&gt;belongsTo(User::class);</code>. La table <code>phones</code> contient <code>user_id</code>.</p>"]],
    quiz: [["Où est la clé d'une relation « un téléphone appartient à un utilisateur » ?", ["<code>users.phone_id</code>", "<code>phones.user_id</code>", "Dans une troisième table"], 1, "Celui qui appartient porte l'étiquette."], ["Le modèle dont la table a <code>user_id</code> utilise…", ["<code>hasOne</code>", "<code>belongsTo</code>", "<code>hasMany</code>"], 1, "« Appartient à »."], ["Comment lire le numéro ?", ["<code>$user-&gt;phone-&gt;number</code>", "<code>$user.phone.number</code>", "<code>User::number()</code>"], 0, "Sans parenthèses après <code>phone</code>."]],
    cartes: [["Comment choisir <code>belongsTo</code> ?", "C'est le modèle dont la table porte la colonne <code>…_id</code>."]]
  },
  {
    id: 'ch07-02', titre: 'Un à plusieurs : <code>hasMany</code>', court: 'Un à plusieurs',
    resume: "Un utilisateur a plusieurs posts, un post a un seul auteur.",
    motsCles: 'relation un a plusieurs one to many hasmany belongsto posts user create collection',
    essentiel: ["<code>User</code> : <code>posts()</code> avec <code>hasMany</code>. <code>Post</code> : <code>user()</code> avec <code>belongsTo</code>.", "La clé est du côté « plusieurs » : <code>posts.user_id</code>.", "<code>$user-&gt;posts()-&gt;create([...])</code> remplit <code>user_id</code> <strong>tout seul</strong>."],
    clair: "Une mère et ses enfants. Chaque enfant a <strong>une</strong> mère, écrite sur sa carte. La mère n'a pas besoin d'une carte avec tous les noms : on cherche les enfants qui portent le sien.",
    devine: ["pourquoi ne pas mettre une colonne <code>post_id</code> dans <code>users</code> ?", "<p>Une colonne contient <strong>une seule</strong> valeur. L'utilisateur n'aurait qu'un post.</p>"],
    carte: ['modele', 'base'],
    definition: H`<p>C'est la relation la plus fréquente. Côté « un », on utilise <code>hasMany</code> : « possède plusieurs ». Côté « plusieurs », <code>belongsTo</code>.</p><div class="table-wrap"><table><tr><th>Écriture</th><th>Ce que tu obtiens</th></tr><tr><td><code>$user-&gt;posts</code></td><td>La <strong>liste</strong> de ses posts</td></tr><tr><td><code>$user-&gt;posts()</code></td><td>La <strong>question</strong>, à compléter : <code>-&gt;where(…)-&gt;get()</code></td></tr></table></div>`,
    racine: H`<h4>Pourquoi la clé est-elle du côté « plusieurs » ?</h4><p>Chaque post a un seul auteur : une colonne suffit. L'inverse demanderait une liste dans une case, ce qu'une table fait mal.</p><h4>Pourquoi créer par la relation ?</h4><p>On ne peut pas oublier l'auteur. Et on ne lit jamais <code>user_id</code> dans la requête, que l'utilisateur pourrait falsifier.</p>`,
    schema: SCENE({ titre: 'Un auteur, plusieurs posts', sous: "Lire, puis créer par la relation.", h: 380,
      objets: [{ id: 'u', type: 'data', x: 2, y: 22, w: 36, h: 46, t: 'users', s: 'id · name' }, { id: 'p', type: 'data', x: 56, y: 14, w: 42, h: 62, t: 'posts', s: 'id · title · user_id' }],
      scenarios: [{ nom: 'Lire', onglets: [{ t: 'PHP', code: "$user = User::find(1);\n\nforeach ($user->posts as $post) {\n    echo $post->title;\n}" }], steps: [
        ["On part d'Ali, l'utilisateur <b>1</b>.", null, { hl: [1], v: { u: '<mark>1 · Ali</mark><br>2 · Sara', p: '1 · Salut · 1<br>2 · Bravo · 2<br>3 · Cours · 1' }, st: { u: 'on' } }],
        ["Eloquent cherche <b>tous</b> les posts où <code>user_id</code> vaut 1.", 'u>p', { hl: [3], out: '> SELECT * FROM posts WHERE user_id = 1' }],
        ["Il en trouve deux.", null, { v: { p: '<mark>1 · Salut · 1</mark><br>2 · Bravo · 2<br><mark>3 · Cours · 1</mark>' }, hl: [4], st: { p: 'ok' }, out: ['< Salut', '< Cours'] }] ] },
      { nom: 'Créer', onglets: [{ t: 'PHP', code: "$user = User::find(2);\n\n$user->posts()->create([\n    'title' => 'Examen',\n]);" }], steps: [
        ["On part de Sara, l'utilisatrice <b>2</b>.", null, { hl: [1], v: { u: '1 · Ali<br><mark>2 · Sara</mark>', p: '1 · Salut · 1<br>2 · Bravo · 2' }, st: { u: 'on' } }],
        ["<code>posts()</code> avec parenthèses : on travaille <b>sur la relation</b>. On donne seulement le titre.", 'u>p', { hl: [3, 4] }],
        ["Eloquent ajoute <code>user_id = 2</code> <b>tout seul</b>.", null, { v: { p: '1 · Salut · 1<br>2 · Bravo · 2<br><mark>3 · Examen · 2</mark>' }, st: { p: 'ok' } }] ] }] }),
    code: H`${PHP('app/Models/User.php')`
        public function posts()                       // pluriel : plusieurs
        {
            return $this->hasMany(Post::class);
        }
      `}${PHP('app/Models/Post.php')`
        public function user()                        // singulier : un seul
        {
            return $this->belongsTo(User::class);
        }
      `}${PHP('Utilisation')`
        $user->posts;                                 // la liste
        $user->posts()->where('title', 'Salut')->get(); // la liste filtrée
        $user->posts()->create(['title' => 'Salut']);   // un nouveau post
        $post->user->name;                            // l'auteur
      `}`,
    ecrire: [{ fichier: 'app/Models/Livre.php et Avis.php', consigne: H`<p>Un livre a <strong>plusieurs</strong> avis. La table <code>avis</code> contient <code>livre_id</code>. Écris :</p><ol><li>la méthode <code>avis</code> (dans <code>Livre</code>) ;</li><li>la méthode <code>livre</code> (dans <code>Avis</code>) ;</li><li>la ligne qui crée un avis, avec <code>texte</code> égal à <code>Super</code>, pour l'objet <code>$livre</code>, par la relation.</li></ol>`, indices: ["Le côté « plusieurs » porte la clé : il « appartient à ».", "Pour créer, utilise la relation <b>avec</b> parenthèses."],
      solution: `
        // Livre.php
        public function avis()
        {
            return $this->hasMany(Avis::class);
        }

        // Avis.php
        public function livre()
        {
            return $this->belongsTo(Livre::class);
        }

        // Créer un avis
        $livre->avis()->create(['texte' => 'Super']);`,
      attendus: [["Le livre possède plusieurs avis", 'function avis() { return $this->hasMany(Avis::class);', "Dans <code>avis()</code> : <code>return $this-&gt;hasMany(Avis::class);</code>"], ["L'avis appartient à un livre", 'function livre() { return $this->belongsTo(Livre::class);', "Dans <code>livre()</code> : <code>return $this-&gt;belongsTo(Livre::class);</code>"], ["La création par la relation", "$livre->avis()->create(['texte' => 'Super']);", "Écris <code>$livre-&gt;avis()-&gt;create([ … ]);</code>, avec les parenthèses après <code>avis</code>."]], note: H`<p>« avis » se termine déjà par un s. Le nom de table choisi par Laravel peut surprendre avec des mots français : fixe-le avec <code>protected $table = 'avis';</code>.</p>` }],
    erreurs: CALL('warn', 'Oublier les parenthèses pour créer', H`<p><code>$user-&gt;posts-&gt;create(…)</code> appelle <code>create</code> sur une liste : erreur. Il faut <code>posts()</code>.</p>`) + CALL('warn', 'Accepter user_id envoyé par le client', H`<p>N'importe qui pourrait publier au nom d'un autre. L'auteur est décidé par le serveur.</p>`),
    prerequis: '<a href="#ch07-01">7.1</a>',
    bug: { titre: "Erreur : « Method create does not exist » sur une collection. Trouve la ligne.", code: H`
        $user = User::findOrFail(1);

        $nombre = $user->posts->count();

        $user->posts->create(['title' => 'Salut']);`, lignes: [5], indice: "Liste ou relation ?", expl: "Pour créer, il faut la relation : <code>$user-&gt;posts()-&gt;create(…)</code>." },
    examen: [["Quelle est la différence entre <code>$user-&gt;posts</code> et <code>$user-&gt;posts()</code> ?", "<p>Sans parenthèses : la liste des posts, déjà chargée. Avec parenthèses : la relation, qu'on peut compléter (<code>where</code>, <code>create</code>…).</p>"], ["Dans une relation 1–N, où se trouve la clé étrangère ?", "<p>Du côté « plusieurs » : <code>posts.user_id</code>.</p>"]],
    quiz: [["Un livre a plusieurs avis. Dans <code>Livre</code>, on écrit…", ["<code>hasMany(Avis::class)</code>", "<code>belongsTo(Avis::class)</code>", "<code>hasOne(Avis::class)</code>"], 0, "« Possède plusieurs »."], ["Que remplit <code>$user-&gt;posts()-&gt;create([...])</code> tout seul ?", ["<code>title</code>", "<code>user_id</code>", "<code>email</code>"], 1, "La relation connaît l'utilisateur."], ["Que renvoie <code>$user-&gt;posts</code> ?", ["Un seul post", "Une liste de posts", "Un nombre"], 1, "Peut-être vide, mais toujours une liste."]],
    cartes: [["<code>$user-&gt;posts</code> ou <code>$user-&gt;posts()</code> ?", "Sans parenthèses : la <b>liste</b>. Avec : la <b>question</b> à compléter."]]
  },
  {
    id: 'ch07-03', titre: 'Plusieurs à plusieurs : <code>belongsToMany</code>', court: 'Plusieurs à plusieurs',
    resume: "Un étudiant suit plusieurs cours, un cours a plusieurs étudiants.",
    motsCles: 'relation plusieurs a plusieurs many to many belongstomany pivot table attach detach sync etudiant cours role',
    essentiel: ["Il faut une <strong>troisième table</strong>, la table pivot, avec les deux numéros.", "<code>belongsToMany</code> des <strong>deux</strong> côtés.", "<code>attach</code> ajoute, <code>detach</code> enlève, <code>sync</code> remplace la liste."],
    clair: "La <strong>feuille d'inscription</strong>. Elle ne décrit ni l'étudiant ni le cours. Chaque ligne dit seulement : « l'étudiant 1 est inscrit au cours 3 ».",
    devine: ["Ali suit les cours 1 et 2. On fait <code>sync([2, 3])</code>. Quels cours suit-il ?", "<p>Les cours <strong>2 et 3</strong>. <code>sync</code> remplace la liste : il enlève le 1, garde le 2, ajoute le 3.</p>"],
    carte: ['modele', 'base'],
    definition: H`<p>La <strong>table pivot</strong> relie deux tables. Chaque ligne contient deux clés étrangères.</p><p>Nom attendu par Laravel : les deux modèles, au <strong>singulier</strong>, dans l'<strong>ordre alphabétique</strong>, séparés par <code>_</code>. Pour <code>User</code> et <code>Role</code> : <code>role_user</code>.</p><div class="table-wrap"><table><tr><th>Méthode</th><th>Effet</th></tr><tr><td><code>attach(3)</code></td><td>Ajoute le lien</td></tr><tr><td><code>detach(3)</code></td><td>Enlève le lien</td></tr><tr><td><code>sync([2, 3])</code></td><td>La liste devient exactement 2 et 3</td></tr></table></div>`,
    racine: H`<h4>Pourquoi une troisième table ?</h4><p>Une colonne <code>cours_id</code> chez l'étudiant donne un seul cours. Une colonne <code>etudiant_id</code> chez le cours donne un seul étudiant. Aucune des deux ne suffit.</p><h4>Pourquoi sync ?</h4><p>Un formulaire avec des cases à cocher envoie la <strong>liste complète</strong>. <code>sync</code> fait les ajouts et les retraits à ta place.</p>`,
    schema: SCENE({ titre: 'La table du milieu', sous: "Seule la table du milieu change.", h: 390,
      objets: [{ id: 'e', type: 'data', x: 1, y: 22, w: 27, h: 46, t: 'etudiants', s: 'id · nom' }, { id: 'p', type: 'data', x: 36, y: 14, w: 28, h: 62, t: 'pivot', s: 'etudiant · cours' }, { id: 'c', type: 'data', x: 72, y: 22, w: 27, h: 46, t: 'cours', s: 'id · nom' }],
      scenarios: [{ nom: 'Lire', onglets: [{ t: 'PHP', code: "$ali = Etudiant::find(1);\n\n$ali->cours;" }], steps: [
        ["On veut les cours d'Ali, l'étudiant <b>1</b>.", null, { hl: [1], v: { e: '<mark>1 · Ali</mark><br>2 · Sara', p: '1 · 1<br>1 · 2<br>2 · 2', c: '1 · PHP<br>2 · Java<br>3 · SQL' }, st: { e: 'on' } }],
        ["Dans la table du milieu, on garde les lignes de l'étudiant 1.", 'e>p', { hl: [3], v: { p: '<mark>1 · 1</mark><br><mark>1 · 2</mark><br>2 · 2' } }],
        ["Elles donnent les cours 1 et 2 : <b>PHP</b> et <b>Java</b>.", 'p>c', { v: { c: '<mark>1 · PHP</mark><br><mark>2 · Java</mark><br>3 · SQL' }, st: { c: 'ok' }, out: '< PHP, Java' }] ] },
      { nom: 'attach, detach, sync', onglets: [{ t: 'PHP', code: "$ali->cours()->attach(3);\n\n$ali->cours()->detach(1);\n\n$ali->cours()->sync([1, 2]);" }], steps: [
        ["Au départ, Ali suit les cours 1 et 2.", null, { v: { e: '<mark>1 · Ali</mark><br>2 · Sara', p: '1 · 1<br>1 · 2<br>2 · 2', c: '1 · PHP<br>2 · Java<br>3 · SQL' } }],
        ["<code>attach(3)</code> ajoute une ligne.", 'e>p', { hl: [1], v: { p: '1 · 1<br>1 · 2<br>2 · 2<br><mark>1 · 3</mark>' } }],
        ["<code>detach(1)</code> enlève le lien. Le cours PHP existe toujours !", 'e>p', { hl: [3], v: { p: '1 · 2<br>2 · 2<br>1 · 3' } }],
        ["<code>sync([1, 2])</code> : la liste devient <b>exactement</b> 1 et 2. Le 3 part, le 1 revient. Sara n'est pas touchée.", 'e>p', { hl: [5], v: { p: '1 · 2<br>2 · 2<br><mark>1 · 1</mark>' }, st: { p: 'ok' } }] ] }] }),
    code: H`${PHP('Migration de la table pivot role_user')`
        Schema::create('role_user', function (Blueprint $table) {
            $table->foreignId('role_id')->constrained();
            $table->foreignId('user_id')->constrained();
        });
      `}${PHP('app/Models/User.php')`
        public function roles()
        {
            return $this->belongsToMany(Role::class);
        }
      `}${PHP('app/Models/Role.php')`
        public function users()
        {
            return $this->belongsToMany(User::class);
        }
      `}${PHP('Utilisation')`
        $user->roles;                      // la liste
        $user->roles()->attach($roleId);   // ajouter
        $user->roles()->detach($roleId);   // enlever
        $user->roles()->sync([1, 3]);      // exactement 1 et 3
      `}`,
    ecrire: [{ fichier: 'app/Models/Film.php et utilisation', consigne: H`<p>Un film a plusieurs acteurs, un acteur joue dans plusieurs films. Écris :</p><ol><li>la méthode <code>acteurs</code> du modèle <code>Film</code> ;</li><li>la ligne qui <strong>ajoute</strong> l'acteur 4 à <code>$film</code> ;</li><li>la ligne qui fixe la liste <strong>exactement</strong> aux acteurs 1 et 2.</li></ol>`, indices: ["La méthode de relation est la même des deux côtés.", "Ajouter : « attacher ». Liste exacte : « synchroniser ».", "Utilise la relation avec parenthèses."],
      solution: `
        public function acteurs()
        {
            return $this->belongsToMany(Acteur::class);
        }

        $film->acteurs()->attach(4);
        $film->acteurs()->sync([1, 2]);`,
      attendus: [["La relation", 'function acteurs() { return $this->belongsToMany(Acteur::class);', "Écris <code>return $this-&gt;belongsToMany(Acteur::class);</code>."], ["Ajouter l'acteur 4", ['$film->acteurs()->attach(4);', '$film->acteurs()->attach([4]);'], "Utilise <code>attach(4)</code> sur <code>$film-&gt;acteurs()</code>."], ["La liste exacte", ['$film->acteurs()->sync([1, 2]);', '$film->acteurs()->sync([2, 1]);'], "Utilise <code>sync([1, 2])</code>."]] },
      { fichier: 'create_acteur_film_table.php', consigne: H`<p>Écris le <code>Schema::create</code> de la table pivot entre <code>Film</code> et <code>Acteur</code>, avec le nom attendu par Laravel et les deux clés étrangères.</p>`, indices: ["Singulier, ordre alphabétique : le A vient avant le F.", "Deux lignes <code>foreignId( … )-&gt;constrained();</code>."],
      solution: `
        Schema::create('acteur_film', function (Blueprint $table) {
            $table->foreignId('acteur_id')->constrained();
            $table->foreignId('film_id')->constrained();
        });`,
      attendus: [["Le nom de la table", "Schema::create('acteur_film',", "Singulier et ordre alphabétique : <code>acteur_film</code>."], ["La clé vers l'acteur", "$table->foreignId('acteur_id')->constrained()", "Ajoute <code>foreignId('acteur_id')-&gt;constrained()</code>."], ["La clé vers le film", "$table->foreignId('film_id')->constrained()", "Ajoute <code>foreignId('film_id')-&gt;constrained()</code>."]] }],
    erreurs: CALL('warn', 'Se tromper de nom pour la table pivot', H`<p>Laravel cherche <code>role_user</code>, pas <code>user_role</code> ni <code>roles_users</code>. On peut aussi donner le nom : <code>belongsToMany(Role::class, 'mes_roles')</code>.</p>`) + CALL('warn', 'Utiliser attach deux fois', H`<p>Deux <code>attach(3)</code> créent deux lignes identiques. <code>syncWithoutDetaching([3])</code> ajoute seulement si le lien manque.</p>`),
    prerequis: '<a href="#ch07-02">7.2</a>',
    bug: { titre: "On veut ajouter le cours 5, mais les autres cours disparaissent. Trouve la ligne.", code: H`
        $etudiant = Etudiant::findOrFail(1);

        $etudiant->cours()->sync([5]);

        return $etudiant->cours;`, lignes: [3], indice: "Ajouter ou remplacer ?", expl: "<code>sync([5])</code> remplace toute la liste. Pour ajouter, il faut <code>attach(5)</code>." },
    examen: [["Qu'est-ce qu'une table pivot ? Donnez son nom pour <code>User</code> et <code>Role</code>.", "<p>Une table qui relie deux tables dans une relation N–N. Elle contient les deux clés étrangères. Nom : <code>role_user</code> (singulier, ordre alphabétique).</p>"], ["Expliquez <code>attach</code>, <code>detach</code> et <code>sync</code>.", "<p><code>attach</code> ajoute un lien, <code>detach</code> l'enlève, <code>sync</code> remplace tous les liens par la liste donnée.</p>"]],
    quiz: [["Quelle table pivot pour <code>Post</code> et <code>Tag</code> ?", ["<code>posts_tags</code>", "<code>post_tag</code>", "<code>tag_post</code>"], 1, "Singulier, ordre alphabétique."], ["Quelle méthode des deux côtés ?", ["<code>hasMany</code>", "<code>belongsTo</code>", "<code>belongsToMany</code>"], 2, "« Appartient à plusieurs »."], ["<code>detach(1)</code> supprime…", ["le cours 1", "l'étudiant", "seulement le lien"], 2, "Seule la ligne de la table pivot disparaît."]],
    cartes: [["Nom de la table pivot entre <code>User</code> et <code>Role</code> ?", "<code>role_user</code> : singulier et ordre alphabétique."], ["<code>attach</code> ou <code>sync</code> ?", "<b>attach</b> ajoute. <b>sync</b> remplace toute la liste."]]
  },
  {
    id: 'ch07-04', titre: 'Ajouter la relation dans la réponse : <code>with</code>', court: 'with',
    resume: "Renvoyer un post avec son auteur dans le même JSON.",
    motsCles: 'with load relation json reponse auteur charger inclure',
    essentiel: ["<code>Post::all()</code> renvoie les posts <strong>sans</strong> leur auteur.", "<code>Post::with('user')-&gt;get()</code> ajoute l'auteur dans chaque post.", "Entre guillemets : le nom de la <strong>méthode de relation</strong>."],
    clair: "Tu demandes un sandwich. Si tu veux aussi la boisson, il faut le dire <strong>en commandant</strong> : « avec boisson ». <code>with</code> veut dire « avec ».",
    devine: ["<code>posts</code> contient <code>user_id</code>. Voit-on le <strong>nom</strong> de l'auteur avec <code>Post::all()</code> ?", "<p>Non, seulement son numéro. Le nom est dans la table <code>users</code>.</p>"],
    carte: ['modele', 'base', 'json'],
    definition: H`<p><code>with</code> demande à Laravel d'ajouter une relation dans le résultat.</p><div class="table-wrap"><table><tr><th>Écriture</th><th>Ce qu'on reçoit pour un post</th></tr><tr><td><code>Post::all()</code></td><td><code>id</code>, <code>title</code>, <code>user_id</code></td></tr><tr><td><code>Post::with('user')-&gt;get()</code></td><td>La même chose, <strong>plus</strong> <code>user</code> avec <code>id</code> et <code>name</code></td></tr></table></div><p><code>load</code> fait la même chose quand tu as déjà l'objet : <code>$post-&gt;load('user')</code>.</p>`,
    racine: H`<h4>Pourquoi ce n'est pas automatique ?</h4><p>Un utilisateur peut avoir des centaines de posts. Laravel ne les ajoute pas sans ton accord : la réponse reste légère.</p><h4>Pourquoi le nom de la méthode ?</h4><p>C'est la méthode <code>user()</code> du modèle qui explique comment trouver l'auteur.</p>`,
    schema: SCENE({ titre: 'Avec ou sans auteur', sous: "Compare la réponse JSON.", h: 380,
      objets: [{ id: 'm', x: 2, y: 30, w: 36, h: 32, t: 'Post', s: 'le modèle' }, { id: 'p', type: 'data', x: 56, y: 6, w: 42, h: 38, t: 'posts', s: 'id · title · user_id' }, { id: 'u', type: 'data', x: 56, y: 56, w: 42, h: 36, t: 'users', s: 'id · name' }],
      scenarios: [{ nom: 'Post::all()', onglets: [{ t: 'PHP', code: "return Post::all();" }, HTTP], steps: [
        ["On demande tous les posts.", null, { hl: [1], v: { p: '1 · Salut · 1<br>2 · Cours · 2', u: '1 · Ali<br>2 · Sara' } }],
        ["Laravel lit la table <code>posts</code>. Il ne regarde pas <code>users</code>.", 'm>p', { hl: [1], st: { u: 'off' } }],
        ["La réponse contient seulement le <b>numéro</b> de l'auteur.", null, { out: ['< 200 OK', '{"id":1,"title":"Salut","user_id":1}'] }] ] },
      { nom: "with('user')", onglets: [{ t: 'PHP', code: "return Post::with('user')->get();" }, HTTP], steps: [
        ["On demande les posts <b>avec</b> leur auteur.", null, { hl: [1], v: { p: '1 · Salut · 1<br>2 · Cours · 2', u: '1 · Ali<br>2 · Sara' } }],
        ["Laravel lit les posts.", 'm>p', { hl: [1] }],
        ["Puis il va chercher leurs auteurs.", 'm>u', { hl: [1] }],
        ["La réponse contient maintenant l'<b>auteur</b>, dans <code>user</code>.", null, { st: { p: 'ok', u: 'ok' }, out: ['< 200 OK', '{"id":1,"title":"Salut","user_id":1,', ' "user":{"id":1,"name":"Ali"}}'] }] ] }] }),
    code: H`${PHP('app/Http/Controllers/PostController.php')`
        public function index()
        {
            return Post::with('user')->get();
        }

        public function show(Post $post)
        {
            return $post->load('user');     // on a déjà le post : load
        }
      `}<p>La réponse :</p>${JS('JSON')`
        [
          { "id": 1, "title": "Salut", "user_id": 1, "user": { "id": 1, "name": "Ali" } }
        ]
      `}<p>On peut combiner avec une condition ou un tri :</p>${PHP('Exemples')`
        Post::with('user')->where('title', 'Salut')->get();
        Post::with(['user', 'tags'])->get();     // deux relations
      `}`,
    ecrire: [{ fichier: 'app/Http/Controllers/CommandeController.php', consigne: H`<p>Le modèle <code>Commande</code> a une relation <code>client</code>. Écris :</p><ol><li><code>index</code> : toutes les commandes avec leur client ;</li><li><code>show</code> : une commande, avec la liaison de modèle, et son client.</li></ol>`, indices: ["<code>all()</code> ne se combine pas avec <code>with</code> : on finit par <code>get()</code>.", "Dans <code>show</code>, tu as déjà l'objet : utilise <code>load</code>."],
      solution: `
        public function index()
        {
            return Commande::with('client')->get();
        }

        public function show(Commande $commande)
        {
            return $commande->load('client');
        }`,
      attendus: [["La liste avec le client", ["function index() { return Commande::with('client')->get();", "function index() { return Commande::with(['client'])->get();"], "Dans <code>index</code> : <code>return Commande::with('client')-&gt;get();</code>"], ["La commande fournie par Laravel", 'function show(Commande $commande) {', "Écris <code>show(Commande $commande)</code>."], ["Son client ajouté", "return $commande->load('client');", "Écris <code>return $commande-&gt;load('client');</code>."]] }],
    erreurs: CALL('warn', 'Mettre le nom de la table', H`<p><code>with('users')</code> échoue si la méthode du modèle s'appelle <code>user()</code>. C'est le nom de la <strong>méthode</strong> qui compte.</p>`) + CALL('warn', 'Écrire Post::all()-&gt;with(…)', H`<p><code>all()</code> donne déjà la liste. Commence par <code>with</code> et termine par <code>get()</code>.</p>`),
    prerequis: '<a href="#ch07-02">7.2</a>',
    bug: { titre: "Le JSON des produits ne contient pas la marque. Trouve la ligne à corriger.", code: H`
        public function index()
        {
            $produits = Produit::orderBy('nom')->get();
            return response()->json($produits);
        }`, lignes: [3], indice: "A-t-on demandé la marque ?", expl: "Il faut <code>Produit::with('marque')-&gt;orderBy('nom')-&gt;get()</code>." },
    examen: [["À quoi sert <code>with('user')</code> ?", "<p>À ajouter la relation <code>user</code> dans chaque résultat, donc dans la réponse JSON.</p>"], ["Quelle est la différence entre <code>with</code> et <code>load</code> ?", "<p><code>with</code> s'écrit avant de récupérer les données. <code>load</code> s'utilise sur un objet déjà récupéré.</p>"]],
    quiz: [["Que met-on dans <code>with()</code> ?", ["Le nom de la table", "Le nom de la méthode de relation", "Le nom de la colonne"], 1, "Exemple : <code>user</code>, si le modèle a <code>user()</code>."], ["Quelle écriture est correcte ?", ["<code>Post::with('user')-&gt;get()</code>", "<code>Post::get('user')</code>", "<code>Post::all('with user')</code>"], 0, "<code>with</code>, puis <code>get</code>."], ["Tu as déjà <code>$post</code>. Comment ajouter l'auteur ?", ["<code>$post-&gt;load('user')</code>", "<code>$post-&gt;get('user')</code>", "<code>Post::user()</code>"], 0, "<code>load</code> : charger."]],
    cartes: [["Ajouter l'auteur dans le JSON des posts ?", "<code>Post::with('user')-&gt;get()</code>"]]
  },
  {
    id: 'ch07-05', titre: 'Filtrer par une relation, et les jointures', court: 'whereHas et join',
    resume: "Chercher dans une table selon une autre, compter, ou assembler deux tables.",
    motsCles: 'wherehas withcount has join leftjoin select jointure posts_count filtrer compter',
    essentiel: ["<code>has('posts')</code> : ceux qui ont au moins un post. <code>whereHas</code> : avec une condition.", "<code>withCount('posts')</code> ajoute un nombre : <code>posts_count</code>.", "<code>join</code> garde les lignes qui ont un lien. <code>leftJoin</code> garde <strong>toutes</strong> celles de gauche."],
    clair: "Deux listes : les élèves et les notes. <code>join</code> : on affiche <strong>seulement</strong> les élèves notés. <code>leftJoin</code> : on affiche <strong>tous</strong> les élèves, avec une case vide pour ceux qui n'ont pas de note.",
    devine: ["Omar n'a aucun post. Apparaît-il avec <code>leftJoin</code> ?", "<p>Oui, avec <code>null</code> à la place du titre. Avec <code>join</code>, il disparaît.</p>"],
    carte: ['modele', 'base'],
    definition: H`<div class="table-wrap"><table><tr><th>Écriture</th><th>Question posée</th></tr><tr><td><code>User::has('posts')</code></td><td>Qui a au moins un post ?</td></tr><tr><td><code>User::whereHas('posts', …)</code></td><td>Qui a un post qui respecte cette condition ?</td></tr><tr><td><code>User::withCount('posts')</code></td><td>Combien de posts pour chacun ?</td></tr><tr><td><code>join</code></td><td>Une seule liste avec des colonnes des deux tables</td></tr></table></div><p>Une <strong>jointure</strong> assemble deux tables avec une condition, par exemple <code>users.id = posts.user_id</code>.</p>`,
    racine: H`<h4>with ou whereHas ?</h4><p><code>with</code> <strong>charge</strong> la relation. <code>whereHas</code> <strong>filtre</strong> avec la relation, sans la charger. On peut utiliser les deux.</p><h4>Relation ou jointure ?</h4><p>La relation est plus simple à lire et donne des objets. La jointure est utile pour trier ou choisir des colonnes de deux tables en une seule requête.</p>`,
    schema: SCENE({ titre: 'join et leftJoin', sous: "Omar n'a aucun post. Que devient-il ?", h: 400,
      objets: [{ id: 'u', type: 'data', x: 2, y: 4, w: 40, h: 36, t: 'users', s: 'id · name' }, { id: 'p', type: 'data', x: 58, y: 4, w: 40, h: 36, t: 'posts', s: 'title · user_id' }, { id: 'r', x: 22, y: 58, w: 56, h: 36, t: 'Résultat', s: 'name · title' }],
      scenarios: [{ nom: 'join', onglets: [{ t: 'PHP', code: "User::join('posts', 'users.id', '=', 'posts.user_id')\n    ->select('users.name', 'posts.title')\n    ->get();" }], steps: [
        ["Deux tables. Le lien : <code>users.id = posts.user_id</code>.", null, { hl: [1], v: { u: '1 · Ali<br>2 · Sara<br>3 · Omar', p: 'Salut · 1<br>Cours · 1<br>Bravo · 2', r: '' } }],
        ["Ali a deux posts : <b>deux lignes</b>. Sara en a un.", 'u>r, p>r', { hl: [2], v: { r: 'Ali · Salut<br>Ali · Cours<br>Sara · Bravo' } }],
        ["Omar n'a aucun lien : il <b>disparaît</b>.", null, { v: { u: '1 · Ali<br>2 · Sara<br><u>3 · Omar</u>' }, st: { r: 'ok' } }] ] },
      { nom: 'leftJoin', onglets: [{ t: 'PHP', code: "User::leftJoin('posts', 'users.id', '=', 'posts.user_id')\n    ->select('users.name', 'posts.title')\n    ->get();" }], steps: [
        ["Mêmes tables. <code>left</code> : la table de <b>gauche</b>, <code>users</code>, est gardée en entier.", null, { hl: [1], v: { u: '1 · Ali<br>2 · Sara<br>3 · Omar', p: 'Salut · 1<br>Cours · 1<br>Bravo · 2', r: '' } }],
        ["Les lignes liées sont assemblées.", 'u>r, p>r', { v: { r: 'Ali · Salut<br>Ali · Cours<br>Sara · Bravo' } }],
        ["Omar <b>reste</b>, avec <code>null</code>.", null, { v: { r: 'Ali · Salut<br>Ali · Cours<br>Sara · Bravo<br><mark>Omar · null</mark>' }, st: { r: 'ok' } }] ] },
      { nom: 'has et withCount', onglets: [{ t: 'PHP', code: "User::has('posts')->get();\n\nUser::withCount('posts')->get();" }], steps: [
        ["<code>has</code> : seulement ceux qui ont un post. <b>Une ligne</b> par personne.", 'u>r, p>r', { hl: [1], v: { u: '1 · Ali<br>2 · Sara<br>3 · Omar', p: 'Salut · 1<br>Cours · 1<br>Bravo · 2', 'r.s': 'des utilisateurs', r: 'Ali<br>Sara' } }],
        ["<code>withCount</code> : tout le monde, avec le nombre de posts.", 'u>r, p>r', { hl: [3], v: { 'r.s': 'name · posts_count', r: 'Ali · 2<br>Sara · 1<br>Omar · 0' }, st: { r: 'ok' } }] ] }] }),
    code: H`${PHP('Avec les relations')`
        User::has('posts')->get();                      // au moins un post
        User::has('posts', '>=', 3)->get();             // au moins trois

        User::whereHas('posts', function ($q) {         // $q : la question sur posts
            $q->where('title', 'Salut');
        })->get();

        $users = User::withCount('posts')->get();
        $users[0]->posts_count;                         // le nombre
      `}${PHP('Avec une jointure')`
        Post::join('users', 'users.id', '=', 'posts.user_id')
            ->select('posts.title', 'users.name')
            ->get();
      `}<p>On écrit <code>table.colonne</code>, car les deux tables ont une colonne <code>id</code>.</p>`,
    ecrire: [{ fichier: 'Requêtes', consigne: H`<p>Le modèle <code>Auteur</code> a une relation <code>livres</code>. Écris deux requêtes :</p><ol><li>les auteurs qui ont au moins un livre dont le <code>prix</code> est supérieur à 200 ;</li><li>tous les auteurs, avec le nombre de leurs livres.</li></ol>`, indices: ["Filtrer avec une condition sur la relation : <code>whereHas</code>.", "La condition s'écrit dans une fonction qui reçoit <code>$q</code>.", "Compter : <code>withCount</code>. Chaque requête finit par <code>get()</code>."],
      solution: `
        Auteur::whereHas('livres', function ($q) {
            $q->where('prix', '>', 200);
        })->get();

        Auteur::withCount('livres')->get();`,
      attendus: [["Le filtre sur la relation", ["Auteur::whereHas('livres', function ($_q) {", "Auteur::whereHas('livres', fn ($_q) =>"], "Commence par <code>Auteur::whereHas('livres', function ($q) {</code>."], ["La condition sur le prix", "$_q->where('prix', '>', 200)", "Dans la fonction : <code>$q-&gt;where('prix', '&gt;', 200);</code>"], ["L'envoi de la première requête", ["200); })->get();", "200))->get();"], "Ajoute <code>-&gt;get();</code> après la parenthèse de <code>whereHas</code>."], ["Le nombre de livres", "Auteur::withCount('livres')->get();", "Écris <code>Auteur::withCount('livres')-&gt;get();</code>."]] },
      { fichier: 'Jointure', consigne: H`<p>Écris une jointure à partir de <code>Livre</code> avec la table <code>auteurs</code>. Le lien : <code>auteurs.id = livres.auteur_id</code>. Garde seulement <code>livres.titre</code> et <code>auteurs.nom</code>.</p>`, indices: ["<code>join(table, colonne, '=', colonne)</code>", "Choisir les colonnes : <code>select( … , … )</code>."],
      solution: `
        Livre::join('auteurs', 'auteurs.id', '=', 'livres.auteur_id')
            ->select('livres.titre', 'auteurs.nom')
            ->get();`,
      attendus: [["La jointure", ["Livre::join('auteurs', 'auteurs.id', '=', 'livres.auteur_id')", "Livre::join('auteurs', 'livres.auteur_id', '=', 'auteurs.id')"], "Écris <code>Livre::join('auteurs', 'auteurs.id', '=', 'livres.auteur_id')</code>."], ["Les deux colonnes", ["->select('livres.titre', 'auteurs.nom')", "->select('auteurs.nom', 'livres.titre')"], "Ajoute <code>select</code> avec les deux colonnes."], ["L'envoi de la requête", '->get();', "Termine par <code>-&gt;get();</code>."]] }],
    erreurs: CALL('warn', 'Oublier select dans une jointure', H`<p>Les deux tables ont une colonne <code>id</code> : l'une remplace l'autre dans le résultat. Choisis toujours tes colonnes.</p>`) + CALL('warn', 'Croire que whereHas charge la relation', H`<p>Il filtre seulement. Pour avoir aussi les posts dans le JSON, ajoute <code>with('posts')</code>.</p>`),
    prerequis: '<a href="#ch06-03">6.3</a> <a href="#ch07-04">7.4</a>',
    bug: { titre: "Les clients sans commande doivent aussi apparaître, mais ils manquent. Trouve la ligne.", code: H`
        Client::join('commandes', 'clients.id', '=', 'commandes.client_id')
            ->select('clients.nom', 'commandes.total')
            ->orderBy('clients.nom')
            ->get();`, lignes: [1], indice: "Quelle jointure garde toute la table de gauche ?", expl: "Il faut <code>leftJoin</code>. Avec <code>join</code>, un client sans commande disparaît." },
    examen: [["Quelle est la différence entre <code>join</code> et <code>leftJoin</code> ?", "<p><code>join</code> garde seulement les lignes liées dans les deux tables. <code>leftJoin</code> garde toutes les lignes de la première table, avec <code>null</code> si aucun lien n'existe.</p>"], ["Écrivez la requête : les utilisateurs qui ont au moins un post.", "<p><code>User::has('posts')-&gt;get();</code></p>"], ["Quelle est la différence entre <code>with</code> et <code>whereHas</code> ?", "<p><code>with</code> charge la relation sans filtrer. <code>whereHas</code> filtre selon la relation sans la charger.</p>"]],
    quiz: [["Comment lire le résultat de <code>withCount('posts')</code> ?", ["<code>$user-&gt;posts_count</code>", "<code>$user-&gt;count</code>", "<code>$user-&gt;posts</code>"], 0, "Le nom de la relation, puis <code>_count</code>."], ["Ali a 2 posts. Combien de lignes pour lui avec <code>join</code> ?", ["1", "2", "0"], 1, "Une ligne par lien."], ["Quelle méthode garde les utilisateurs sans post ?", ["<code>join</code>", "<code>has</code>", "<code>leftJoin</code>"], 2, "La table de gauche est gardée en entier."]],
    cartes: [["<code>join</code> ou <code>leftJoin</code> ?", "<b>join</b> : seulement les lignes liées. <b>leftJoin</b> : toutes celles de gauche."], ["<code>with</code> ou <code>whereHas</code> ?", "<b>with</b> charge. <b>whereHas</b> filtre."]]
  },
  JR.pratique({
    id: 'ch07-06', titre: 'Exercice complet : le festival', court: 'Exercice : festival',
    resume: "Quatre tables, deux relations, cinq questions.",
    motsCles: 'exercice pratique complet relations migrations modeles pivot festival artiste concert salle schema relationnel',
    clair: "Le type d'exercice le plus fréquent : on te donne <strong>les tables</strong>, et tu écris les migrations, les modèles et les requêtes.",
    devine: ["quelle table n'aura pas de modèle à écrire ?", "<p><code>artiste_concert</code>. C'est la table du milieu : <code>belongsToMany</code> s'en occupe.</p>"],
    carte: ['modele', 'base'],
    sujet: H`<p>Un festival organise des <strong>concerts</strong>. Un concert a lieu dans <strong>une</strong> salle, et une salle reçoit plusieurs concerts. Un artiste joue dans <strong>plusieurs</strong> concerts, et un concert a plusieurs artistes.</p>`,
    tables: 'salles(id, nom)\nconcerts(id, titre, salle_id)\nartistes(id, nom)\nartiste_concert(artiste_id, concert_id)',
    questions: ["Écrire la migration de <code>concerts</code>.", "Écrire la migration de <code>artiste_concert</code>.", "Écrire le modèle <code>Concert</code> et ses deux relations.", "Écrire les relations de <code>Salle</code> et <code>Artiste</code>.", "Écrire trois requêtes."],
    schema: SCENE({ titre: 'Lire les tables', sous: "Cherche les colonnes qui finissent par _id.", h: 410,
      objets: [{ id: 's', type: 'data', x: 2, y: 4, w: 40, h: 34, t: 'salles', s: 'id · nom' }, { id: 'c', type: 'data', x: 56, y: 4, w: 42, h: 34, t: 'concerts', s: 'id · titre · salle_id' }, { id: 'a', type: 'data', x: 2, y: 58, w: 40, h: 34, t: 'artistes', s: 'id · nom' }, { id: 'p', type: 'data', x: 56, y: 58, w: 42, h: 34, t: 'artiste_concert', s: 'artiste_id · concert_id' }],
      scenarios: [{ nom: 'Trouver les relations', steps: [
        ["Quatre tables. Commence par chercher les <code>_id</code>.", null, { v: { s: '1 · Atlas', c: '1 · Ouverture · 1<br>2 · Finale · 1', a: '1 · Nour<br>2 · Samy', p: '1 · 1<br>2 · 1<br>1 · 2' } }],
        ["<code>concerts</code> porte <code>salle_id</code> : un concert <b>appartient à</b> une salle.", 'c>s', { st: { c: 'on' } }],
        ["Dans l'autre sens, une salle <b>possède plusieurs</b> concerts.", 's>c', { st: { c: '', s: 'on' } }],
        ["<code>artiste_concert</code> a <b>deux</b> <code>_id</code> : c'est une table du milieu.", 'p>a, p>c', { st: { s: '', p: 'on' } }],
        ["Donc artistes et concerts sont en <b>plusieurs à plusieurs</b> : <code>belongsToMany</code> des deux côtés.", null, { st: { p: '', a: 'ok', c: 'ok' } }] ] }] }),
    code: H`<p>Pas de correction ici : seulement les <strong>formes</strong> à choisir.</p><div class="table-wrap"><table><tr><th>Ce que tu vois</th><th>Ce que tu écris</th></tr><tr><td>Ma table porte <code>x_id</code></td><td><code>belongsTo</code></td></tr><tr><td>L'autre table porte mon <code>_id</code></td><td><code>hasMany</code> ou <code>hasOne</code></td></tr><tr><td>Une table du milieu avec deux <code>_id</code></td><td><code>belongsToMany</code></td></tr></table></div>${PHP('Une clé étrangère')`
        $table->foreignId('autre_id')->constrained();
      `}`,
    ecrire: [{ fichier: 'Question 1 · create_concerts_table.php', consigne: H`<p><strong>Question 1.</strong> Écris le <code>Schema::create</code> de <code>concerts</code> : identifiant, <code>titre</code>, clé vers la salle, dates.</p>`, indices: ["La clé : <code>foreignId('salle_id')</code>."],
      solution: `
        Schema::create('concerts', function (Blueprint $table) {
            $table->id();
            $table->string('titre');
            $table->foreignId('salle_id')->constrained();
            $table->timestamps();
        });`,
      attendus: [["La table", "Schema::create('concerts', function (Blueprint $table) {", "Commence par <code>Schema::create('concerts', function (Blueprint $table) {</code>."], ["L'identifiant", '$table->id();', "Ajoute <code>$table-&gt;id();</code>."], ["Le titre", "$table->string('titre'", "Ajoute <code>$table-&gt;string('titre');</code>."], ["La clé vers la salle", "$table->foreignId('salle_id')->constrained()", "Ajoute <code>foreignId('salle_id')-&gt;constrained()</code>."], ["Les dates", '$table->timestamps();', "Ajoute <code>$table-&gt;timestamps();</code>."]] },
      { fichier: 'Question 2 · create_artiste_concert_table.php', consigne: H`<p><strong>Question 2.</strong> Écris le <code>Schema::create</code> de la table du milieu, avec ses deux clés étrangères.</p>`, indices: ["Le nom est donné dans le sujet.", "Deux lignes <code>foreignId</code>."],
      solution: `
        Schema::create('artiste_concert', function (Blueprint $table) {
            $table->foreignId('artiste_id')->constrained();
            $table->foreignId('concert_id')->constrained();
        });`,
      attendus: [["La table", "Schema::create('artiste_concert',", "Commence par <code>Schema::create('artiste_concert', …)</code>."], ["La clé vers l'artiste", "$table->foreignId('artiste_id')->constrained()", "Ajoute <code>foreignId('artiste_id')-&gt;constrained()</code>."], ["La clé vers le concert", "$table->foreignId('concert_id')->constrained()", "Ajoute <code>foreignId('concert_id')-&gt;constrained()</code>."]] },
      { fichier: 'Question 3 · app/Models/Concert.php', consigne: H`<p><strong>Question 3.</strong> Écris la classe <code>Concert</code> : colonnes autorisées <code>titre</code> et <code>salle_id</code>, relations <code>salle</code> et <code>artistes</code>.</p>`, indices: ["<code>concerts</code> porte <code>salle_id</code>.", "Avec les artistes, il y a une table du milieu."],
      solution: `
        class Concert extends Model
        {
            protected $fillable = ['titre', 'salle_id'];

            public function salle()
            {
                return $this->belongsTo(Salle::class);
            }

            public function artistes()
            {
                return $this->belongsToMany(Artiste::class);
            }
        }`,
      attendus: [["La classe", 'class Concert extends Model {', "Écris <code>class Concert extends Model</code>."], ["Les colonnes autorisées", ["protected $fillable = ['titre', 'salle_id'];", "protected $fillable = ['salle_id', 'titre'];"], "Ajoute <code>$fillable</code> avec <code>titre</code> et <code>salle_id</code>."], ["La salle", 'function salle() { return $this->belongsTo(Salle::class);', "Un concert appartient à une salle : <code>belongsTo(Salle::class)</code>."], ["Les artistes", 'function artistes() { return $this->belongsToMany(Artiste::class);', "Table du milieu : <code>belongsToMany(Artiste::class)</code>."]] },
      { fichier: 'Question 4 · Salle.php et Artiste.php', consigne: H`<p><strong>Question 4.</strong> Écris la méthode <code>concerts</code> de <code>Salle</code>, puis la méthode <code>concerts</code> de <code>Artiste</code>.</p>`, indices: ["Même nom, deux relations différentes.", "Pour chacune : y a-t-il une table du milieu ?"],
      solution: `
        // Salle.php
        public function concerts()
        {
            return $this->hasMany(Concert::class);
        }

        // Artiste.php
        public function concerts()
        {
            return $this->belongsToMany(Concert::class);
        }`,
      attendus: [["Une salle a plusieurs concerts", 'function concerts() { return $this->hasMany(Concert::class);', "Dans <code>Salle</code> : <code>hasMany(Concert::class)</code>."], ["Un artiste a plusieurs concerts, et inversement", 'function concerts() { return $this->belongsToMany(Concert::class);', "Dans <code>Artiste</code> : <code>belongsToMany(Concert::class)</code>."]] },
      { fichier: 'Question 5 · Requêtes', consigne: H`<p><strong>Question 5.</strong> Écris trois instructions :</p><ol><li>tous les concerts avec leur salle ;</li><li>ajouter l'artiste 3 à <code>$concert</code> ;</li><li>créer un concert avec <code>titre</code> égal à <code>Finale</code> pour <code>$salle</code>, par la relation.</li></ol>`, indices: ["1 : <code>with</code>. 2 : <code>attach</code>. 3 : <code>create</code>.", "Pour 2 et 3, la relation prend des parenthèses."],
      solution: `
        Concert::with('salle')->get();

        $concert->artistes()->attach(3);

        $salle->concerts()->create(['titre' => 'Finale']);`,
      attendus: [["1. Les concerts et leur salle", "Concert::with('salle')->get();", "Écris <code>Concert::with('salle')-&gt;get();</code>."], ["2. Ajouter l'artiste", ['$concert->artistes()->attach(3);', '$concert->artistes()->attach([3]);'], "Écris <code>$concert-&gt;artistes()-&gt;attach(3);</code>."], ["3. Créer par la relation", "$salle->concerts()->create(['titre' => 'Finale']);", "Écris <code>$salle-&gt;concerts()-&gt;create([ … ]);</code>."]] }],
    erreurs: CALL('warn', 'Écrire un modèle pour la table du milieu', H`<p>Ici, ce n'est pas nécessaire. <code>belongsToMany</code> lit et remplit <code>artiste_concert</code> tout seul.</p>`) + CALL('warn', 'Migrer dans le mauvais ordre', H`<p><code>salles</code> et <code>artistes</code> d'abord, puis <code>concerts</code>, puis <code>artiste_concert</code>. Une clé ne peut pas viser une table qui n'existe pas encore.</p>`),
    prerequis: '<a href="#ch07-02">7.2</a> <a href="#ch07-03">7.3</a> <a href="#ch07-04">7.4</a>',
    bug: { titre: "Dans le modèle Salle, la relation cherche une colonne concert_id qui n'existe pas. Trouve la ligne.", code: H`
        class Salle extends Model
        {
            protected $fillable = ['nom'];

            public function concerts()
            {
                return $this->belongsTo(Concert::class);
            }
        }`, lignes: [7], indice: "Quelle table porte la clé ?", expl: "<code>concerts</code> porte <code>salle_id</code>. La salle <strong>possède plusieurs</strong> concerts : <code>hasMany(Concert::class)</code>." },
    examen: [["On donne <code>auteurs(id, nom)</code> et <code>livres(id, titre, auteur_id)</code>. Quelles relations écrire ?", "<p>Dans <code>Auteur</code> : <code>hasMany(Livre::class)</code>. Dans <code>Livre</code> : <code>belongsTo(Auteur::class)</code>.</p>"], ["Comment reconnaît-on une relation plusieurs à plusieurs dans un schéma ?", "<p>Une table du milieu contient les deux clés étrangères.</p>"]],
    quiz: [["<code>concerts</code> contient <code>salle_id</code>. Dans <code>Concert</code>, on écrit…", ["<code>hasMany(Salle::class)</code>", "<code>belongsTo(Salle::class)</code>", "<code>belongsToMany(Salle::class)</code>"], 1, "Il porte la clé : il appartient."], ["Quelle migration doit passer en dernier ?", ["<code>salles</code>", "<code>artistes</code>", "<code>artiste_concert</code>"], 2, "Elle vise deux autres tables."], ["<code>attach(3)</code> ajoute une ligne dans…", ["<code>artistes</code>", "<code>artiste_concert</code>", "<code>concerts</code>"], 1, "Seulement le lien."]],
    cartes: [["Ma table porte <code>x_id</code> : quelle relation ?", "<code>belongsTo</code>"]]
  })
  ]
});
})();
