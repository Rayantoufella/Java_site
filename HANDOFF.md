# Mission : terminer le site de référence Java « Java · POO — schémas animés »

Tu reprends un projet en cours. Dossier : /home/rayan/Documents/S5/java/prepa
Lis d'abord, dans cet ordre : CLAUDE.md, ROADMAP.md, puis les fichiers listés en §3.
Réponds-moi toujours en français. Je suis étudiant, DÉBUTANT en Java.

## 1. Règles absolues (ne jamais les enfreindre)
- Niveau DÉBUTANT : phrases courtes, peu de mots nouveaux, chaque mot nouveau expliqué en une
  ligne. Pas de détails avancés (pas d'invokestatic, constant pool, IEEE-754, JIT détaillé…).
  Garder « mécanisme + pourquoi », mais en mots simples.
- JAMAIS d'exemple, de classe, de code ou de solution tirés des TP (Sources/Tp/*.pdf).
  Les TP servent seulement à savoir QUOI faire observer. Exemples autorisés : ceux des SLIDES
  du cours (Sources/Cours/*.pdf), ou des exemples NOUVEAUX et simples (Livre, Lampe, Etudiant,
  Thermostat, Panier, Compteur…).
  Classes interdites car utilisées dans les TP : TP2 = Point, Rectangle, Roue ;
  TP3 = Compte, CompteEpargne, ComptePayant, Employe et ses sous-types ;
  TP4 = Vehicule/Voiture/Camion/Autocar du parc, Motorisation, Decapotable, Carburant, Parc, parc.txt.
  Vérifie toi-même les classes de chaque TP avec pdftotext avant d'écrire.
- Chaque notion a obligatoirement un FLOW ANIMÉ (TRACE ou FLOW) dès qu'il y a un flux, des
  étapes, de la mémoire, un héritage, un polymorphisme, une exception, une pile d'appels, etc.
- Format de chaque notion, dans l'ordre : definition → racine (« Pourquoi », découpée en <h4>)
  → schema (flow animé) → code → tp (« Dans le TP » : 1 à 3 lignes, quoi pratiquer et quoi
  observer, sans code) → exercice (2-3 EX avec correction) → prerequis. En plus, dans le
  fichier de pratique : 1 « Trouve l'erreur » + un quiz de 4 questions par notion.
- Avancer chapitre par chapitre (ordre de ROADMAP.md). NE JAMAIS passer au chapitre suivant
  sans ma validation. Mettre à jour le statut dans ROADMAP.md.
- Signaler (encadré CALL('prof', …) en tête de chapitre + dans ta réponse) toute erreur ou
  terminologie inhabituelle dans les slides du prof. Ne jamais inventer si le PDF n'est pas clair : me demander.
- Ne rien ajouter hors programme sans me demander.
- Site 100 % statique, sans build ni framework, doit marcher en double-cliquant index.html
  (file://). Pas de fetch : le contenu est dans des fichiers .js.

## 2. Design (déjà en place — à conserver)
Inspiré de /home/rayan/Documents/S5/ProgTmpreel/Cours/Schemas_Animes (néo-brutaliste) :
fond crème, bordures noires 2px, ombres décalées dures, pastilles jaune/rose/bleu/vert/violet,
polices Space Grotesk / Inter / JetBrains Mono (Google Fonts + repli système), thème clair
par défaut et thème sombre via le bouton (tokens CSS dans :root et [data-theme] ; @media
prefers-color-scheme conservé en secours si data-theme est absent).
Mise en page 3 colonnes : sommaire gauche (#nav), contenu (#content), rail droit (#rail).

## 3. Architecture des fichiers
- index.html : coquille + ordre des scripts : core.js → widgets.js → plan.js →
  chapters/chXX.js + chapters/chXX.pratique.js (pour chaque chapitre) → highlight.js →
  practice.js → app.js. Pour ajouter un chapitre : ajouter ses 2 balises <script>.
- css/style.css : tout le design system. css/code.css : couleurs de coloration (code sur fond sombre).
- js/core.js : registre JR + tags d'écriture :
  H`…` prose HTML brute (String.raw : les \n restent littéraux) ;
  J`…` bloc Java ; O`…` terminal ; B`…` bytecode ; D`…` schéma ASCII ;
  EX(questionHtml, correctionHtml) ; CALL(type, titre, html) avec type 'warn'|'info'|'prof'|'c'|'ok'.
  JR.registerChapter({...}) et JR.registerPractice(id, {...}).
- js/plan.js : liste des chapitres (id, num, titre, court, tp, couleur y|p|b|g|v,
  titreHtml avec <mark>, desc, topics). Ch04–Ch06 y sont déjà ; Ch07 locked.
- js/widgets.js : ateliers animés.
  TRACE({ titre, sous?, code: H`…`, steps: [{ l: 3 | [3,4], pile: { main: [['a','5'], ['p','@1']] },
     tas: [{ id:'1', type:'Voiture', champs:[['x','1']] }, { id:'t', type:'int[]', cases:['0','0'] }, {…, gc:true}],
     statiques: { Voiture: [['nb','2']] }, tampon: { txt:'20\nAli\n', pos:2 }, out: 'ligne console',
     note: H`explication` }] })
     Valeurs : '@id' = référence (flèche vers l'objet), '?' = vide, 'null'. Frame la plus récente = dernière clé de pile.
  FLOW({ titre, sous?, sens: 'h'|'v', noeuds: [{ t, s, via, kind:'file'|'tool'|'jvm'|'out', note: H`…` }] })
- js/practice.js : JRPractice.bug / quiz (options mélangées à chaque affichage, score en
  anneau, meilleur score) / cards (cartes à retourner).
- js/app.js : routeur par hash : #accueil, #ch03 (page chapitre : workflow, « À savoir »,
  notions, révision), #ch03-04 (notion : 8 onglets Définition, Pourquoi, Flow animé, Code,
  Dans le TP, Pratique, Prérequis, Quiz), #ch03-cartes, #ch03-quiz (12 questions au hasard).
  localStorage : jr-progress, jr-ex, jr-seen, jr-step, jr-mode, jr-last, jr-quiz, jr-bug, jr-theme.
- js/highlight.js : coloration Java maison (JRHighlight, JRHighlight.java).
- js/brouillon.js + css/brouillon.css (2026-11-25) : page #brouillon (route vide dans go() d'app.js, page fixe
  dessinée par brouillon.js). Tableau blanc SVG : outils V/H/P/R/O/Z/T/A/E, blocs mémoire (frame, obj, arr, cls,
  out, code, uml) en foreignObject, valeurs '@id' = flèches de référence auto + marquage GC, flèches UML,
  étapes + note + lecture, undo/redo, zoom/pan, export/import JSON, impression. Bouton « ✎ Brouillon » dans
  .top-actions et dans le .ctrl-r de chaque TRACE (import de l'étape). localStorage 'jr-brouillon' format v2
  { clé: { v:2, titre, cur, t, view:{x,y,z}, steps:[{ items:[…], note }] } } ; l'ancien format est converti.
  API de test : JRBrouillon._test (attendre DOMContentLoaded).
- UX (2026-11-25, app.js + bloc « UX+ » en fin de style.css) : palette de recherche Ctrl+K ou « / »
  (openPalette), aide des raccourcis « ? » (openHelp), mode focus F (html[data-focus], jr-focus),
  thème T, dans une notion ← → / 1-8 / M (ignorés si un flow survolé a déjà géré la touche :
  e.defaultPrevented), toasts (toast()), tableau de bord de l'accueil (dashboard(), série de jours
  jr-days), scène mémoire animée de l'accueil (heroScene(), CSS seul .hm-*), barre .pprog des étapes
  vues, bouton .totop. En capture headless, les animations CSS peuvent être saisies en plein milieu :
  pour vérifier, figer avec el.getAnimations().forEach(a => { a.pause(); a.currentTime = T; }).

### Format d'un chapitre (js/chapters/chXX.js) — copier le modèle de ch03.js
JR.registerChapter({ id:'ch04', workflow: [{ t, d, n:['ch04-01',…] }] (6 étapes),
  intro: H`… + CALL('prof','Petites erreurs dans le support du cours', …)`,
  notions: [{ id:'ch04-01', court:'titre court sommaire', resume:'1 phrase',
    essentiel:['3 phrases HTML'], titre:'…', motsCles:'mots pour la recherche',
    definition:H`…`, racine:H`<h4>…</h4><p>…</p>…`, schema:H`${TRACE({…})}`, code:H`${J`…`}`,
    tp:H`<p><strong>TP3 §…</strong> : …</p><p><strong>À observer :</strong> …</p>`,
    exercice:H`${EX(H`…`,H`…`)}…`, prerequis:H`<p><a href="#ch03-07">3.7</a> — …</p>` }] })

### Ateliers type TP (js/chapters/chXX.atelier.js) — à faire pour CHAQUE chapitre (demande du 2026-11-25)
Exercices du même genre que ceux du TP (mêmes compétences, même forme : « crée », « constate »,
« conclusion ? », versions successives), mais AUTRES sujets et autre rédaction, inspirés d'exercices
classiques de TD trouvés sur le web. Jamais les classes/solutions du TP. Suivre l'ordre des sections du TP.
Balise <script> après chXX.pratique.js. Toutes les notions du chapitre doivent être couvertes.
Page d'un atelier (demande du 2026-11-25) : ① ÉNONCÉ COMPLET (tout le problème + diagramme, aucune aide) →
② « Tu bloques ? » indices PROGRESSIFS (demarche : comment réfléchir — noms → classes → attributs →
diagramme complété → relations → méthodes → ordre de codage → test ; un indice débloque le suivant) +
indices par question → ③ RÉSULTAT en bas (corrections + programme complet et sa sortie).
Chaque chapitre doit finir par un PROBLÈME DE SYNTHÈSE : énoncé en texte seul, sans diagramme (cf. ch03 'club').
JR.registerAtelier('ch04', [{ id, titre, sujet, duree:'40 min', notions:['ch04-01',…], fichiers:['A.java'],
  enonce?:H`texte du problème`, demarche:[{ t:'titre de l\'indice', h:H`…` }], resultat?:H`programme complet + sortie`,
  rappel:[['question de mémoire','réponse'],…] (2-3, échauffement), parties:[{ t:'I. …', intro?:H`…`,
  etapes:[{ q:H`énoncé`, indice?:H`…`, sol:H`correction (J`…`)` }] }], retenir:['…'] }])
Compiler les corrections avec javac (dans le scratchpad) avant de livrer.
Pages ajoutées : #chXX-ateliers, #chXX-atelier-N, #chXX-memo (fiche mémo = les « essentiel »),
#revision (cartes en répétition espacée Leitner jr-srs, quiz mélangé pondéré, ateliers à refaire après 7 j).

### Page « Le TP » (js/chapters/chXX.tp.js) + captures — ajouté le 2026-11-25, validé par l'utilisateur
- Captures de l'ÉNONCÉ du TP (img/tp/tpN-sK-i.png, 150 dpi, découpées par section avec
  pdftotext -bbox-layout pour trouver les titres, puis pdftoppm + PIL trim/quantize) + indices
  progressifs. JAMAIS de correction ni de code de solution du TP (règle dans CLAUDE.md).
  JR.registerTP('ch04', { tp:'TP3', sections:[{ t, notions:[…], but:H``, images:['img/tp/…'], demarche:[{t,h}] }] })
  Route #chXX-tp ; lien depuis l'onglet « Dans le TP » de chaque notion listée dans une section.
- Ateliers : champ captures:[{ src:'img/enonces/web-….png', alt, source, url }] = énoncé trouvé
  sur le web (TD/examens d'autres universités), source citée. Solutions écrites et compilées par nous.

### Brouillon mémoire (js/brouillon.js + css/brouillon.css) — ajouté le 2026-11-25
Panneau latéral pour dessiner soi-même pile / tas / zone static / console, avec les classes CSS des flows
(.mem, .frame, .var, .obj, .cells, .ref, flèches SVG). Un brouillon par page (clé = hash) + « Brouillon général »,
plusieurs étapes, annuler, détection automatique des objets sans flèche (GC). Ouverture : bouton « ✎ Brouillon »
(.top-actions), touche B, ou bouton « ✎ Brouillon » ajouté dans le .ctrl-r de chaque TRACE (copie l'étape affichée
en lisant le DOM du widget). localStorage 'jr-brouillon'. Autonome : ne dépend pas d'app.js ni de widgets.js
(si on change le DOM des TRACE : .mem-stack/.mem-heap/.mem-static/.frame-n/.var/.vn/.vv/.ref[data-ref]/.obj[data-obj]/.obj-t/.cells/.cv/.mem-out .ob, adapter readTrace()).

### Format de la pratique (js/chapters/chXX.pratique.js) — copier ch03.pratique.js
JR.registerPractice('ch04', { cartes:[{ k:'4.1', q, a }] (au moins 1 par notion),
  notions: { 'ch04-01': {
    bug: { titre, aide?, code:H`…`, lignes:[n] (lignes fautives, à partir de 1), indice, expl:H`…` },
    quiz: [{ q, code?:H`…`, opts:['…','…','…'], a: indexBonneRéponse, e:'explication' }] (4 questions) } } })

## 4. État actuel
- Ch02 et Ch03 : validés (✅ dans ROADMAP.md). Ch04 : en cours de rédaction.
- Ch02 et Ch03 sont complets : chapitre + pratique (28 notions, 39 flows, 112 questions,
  33 cartes, 28 « Trouve l'erreur »), données vérifiées par script (0 erreur).
- Captures déjà vérifiées : accueil, page chapitre, notion + atelier TRACE, FLOW, Pratique, Quiz.
- Interactions testées le 2026-11-24 (Firefox headless) : Trouve l'erreur, quiz notion et
  chapitre, cartes, thème sombre, mobile 420 px, vitesse, clavier, recherche, Tout voir,
  persistance après relance du navigateur.

## 5. Tâches restantes, dans l'ordre
1. ✅ Correctif ligatures appliqué ET rendu effectif (2026-11-24). La première règle était
   annulée par les raccourcis `font:` plus bas dans style.css (ils remettent
   font-feature-settings à normal). Règle finale, au même endroit après
   « /* ---------- Base ---------- */ » : sélecteurs d'origine + `.code-body *`, `.tr-code *`,
   `.bug-code *`, `.cell *`, `.frame-n *`, `.obj-t *`, `.mem-out .ob`, `.bc`, `.uml`, avec
   `!important` sur `font-variant-ligatures:none` et `font-feature-settings:"liga" 0,"calt" 0`.
   Vérifié par getComputedStyle : `none` et `"calt" 0, "liga" 0`.
2. ✅ Tests d'interactions effectués (2026-11-24, Firefox headless 155 ; captures supprimées) :
   - Trouve l'erreur : mauvaise ligne (rouge) puis bonne (verte), indice après 2 essais,
     « Voir la réponse » après 3, état enregistré dans jr-bug.
   - Quiz notion : 4/4, anneau plein, « Recommencer » remet à zéro, « Marquer comme
     maîtrisée » met à jour jr-progress. Quiz chapitre : 12 questions, score, meilleur score,
     « Recommencer » tire une nouvelle série.
   - Cartes : retourner, tout retourner, tout remettre face, mélanger.
   - Thème sombre (persisté), mobile 420 px (drawer), vitesse 2×/0.5×/1×, clavier
     ← → Espace Début, recherche « / » + Entrée, « Tout voir », persistance après relance.
   - Plein écran : bouton présent, clic sans erreur ; non accordé en headless (pas de geste
     réel). JetBrains Mono absente hors ligne : ligatures contrôlées par computed style.
   Méthode de capture (à recréer au besoin ; fichiers DANS le projet) :
   mkdir -p _shots/prof ; copier index.html en _shots/i.html en remplaçant href="css/ → href="../css/
   et src="js/ → src="../js/ ; puis :
   firefox --headless --no-remote --profile "$PWD/_shots/prof" --window-size=1440,1500 \
     --screenshot "$PWD/_shots/x.png" "file://$PWD/_shots/i.html#ch03-11"
   Pour atteindre un état, injecter avant app.js un script qui écrit localStorage (jr-step),
   et après app.js un script qui fait des .click(). Supprimer _shots à la fin.
3. Présenter Ch03 pour validation. Ensuite seulement : Ch04 (Héritage, TP3), puis Ch05, Ch06,
   chacun en 2 fichiers (chXX.js + chXX.pratique.js) + balises <script> dans index.html.
   Pour chaque chapitre :
   - pdftotext -layout "Sources/Cours/Ch0X ….pdf" - pour le cours ;
   - pdftotext sur le TP correspondant UNIQUEMENT pour la partie « Dans le TP » ;
   - couvrir TOUTES les sous-tâches de ROADMAP.md (ne rien oublier) ;
   - exemples du cours imposés par ROADMAP quand ce sont des slides :
     Ch04 Voiture/VehiculePrioritaire/Ambulance, l'exemple A → B → C des constructeurs ;
     Ch05 Point/Pointcol (affiche, identifie), Forme[] + Stockage.afficherForme(),
     VoitureElectrique, Demarrable (Voiture, Ordinateur, Personne) ;
     Ch06 ErrConst, lireFichier().
     Ne les utiliser que s'ils viennent des SLIDES, jamais des TP.
   - flows indispensables : chaîne d'héritage, ordre d'exécution des constructeurs
     (super() implicite), liaison dynamique (2 colonnes : ce que voit le compilateur vs
     l'objet réel), propagation d'une exception dans la pile d'appels, try/catch/finally,
     sérialisation (objet → octets → fichier → objet reconstruit).
4. Après chaque chapitre, valider les données avec ce script node
   (adapter la liste des fichiers et des chapitres) :
   const fs=require('fs'),vm=require('vm');const ctx={console,String,Array,Math,JSON,Object,Set,setTimeout,document:{addEventListener(){}}};ctx.window=ctx;vm.createContext(ctx);
   for(const f of ['js/core.js','js/widgets.js','js/plan.js','js/chapters/ch04.js','js/chapters/ch04.pratique.js'])vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});
   // puis vérifier : chaque notion a court, resume, essentiel(3), les 7 champs ; une entrée de
   // pratique avec bug (lignes dans le code) et 4 questions (a < opts.length) ; workflow → ids existants.
   Vérifier aussi la syntaxe : node -e "new Function(require('fs').readFileSync('js/app.js','utf8'))".

## 6. Pièges déjà rencontrés
- Les textes « note » d'un TRACE doivent s'écrire H`…`. Bug déjà rencontré : écrire
  H<code>… au lieu de H`<code>…`.
- Dans H`…`, échapper < et > en &lt; &gt; dans la prose. Ne jamais écrire ${ dans du code Java.
  Les apostrophes dans des chaînes '…' doivent s'écrire \'.
- Les blocs de code et les tableaux contiennent du HTML : vérifier que tout s'affiche.
- La bonne réponse ne doit pas toujours être à la même position (le mélange est automatique,
  mais rédige des options plausibles et de même longueur).
- Pas d'emoji dans le contenu pédagogique, pas de longs paragraphes : 2 à 4 phrases par <h4>.
- Après une modification de widgets.js, vérifier que les flèches pile → tas s'affichent
  (et tas → tas : boucle à gauche).

## 7. Ce que tu me rends à la fin de chaque chapitre
Un court résumé : nombre de notions, flows, questions, erreurs relevées dans le support du
prof, ce que tu as vérifié en captures, et ce qui reste à valider. Puis tu t'arrêtes et tu
attends ma validation.
