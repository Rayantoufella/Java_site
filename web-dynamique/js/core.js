/* ==========================================================================
   core.js — registre des chapitres + « tags » d'écriture du contenu (adapté du module Java).
   Les chapitres sont des .js (pas du JSON chargé par fetch) pour marcher en file://.

     H`...`                      prose HTML brute
     PHP('routes/web.php')`...`  bloc PHP (échappé + dé-indenté), titre = nom du fichier
     BLADE('fichier')`...`       bloc Blade / HTML
     JS('src/api.js')`...`       bloc JavaScript / React
     ENVF`...`                   fichier .env
     O`...`                      terminal
     CALL(type, titre, html)     encadré : 'warn' | 'info' | 'version' | 'ok'

   Un chapitre : JR.registerChapter({ id, workflow, intro, notions: [{ id, titre, court, resume,
     essentiel, motsCles, definition, racine, schema, code, ecrire: [exercices], erreurs, prerequis }] })
     clair (image simple), devine: [question, réponse] avant le schéma, carte: ['route', …] stations allumées.
     ecrire : voir js/verif.js. schema : JR.schemas['ch02-01'], écrit dans chXX.schemas.js (voir js/widgets.js).
   La pratique peut être écrite DANS la notion : cartes: [[q, a]], bug, examen, quiz: [[q, [opts], a, e]].
   Ou à part : JR.registerPractice(id, { cartes: [{ k, q, a }], notions: { 'ch02-01': {
     bug: { titre, aide, code, lignes, indice, expl }, examen: [[question, réponse]],
     quiz: [{ q, code?, opts, a, e }] } } })
   ========================================================================== */
(function () {
  'use strict';

  window.JR = { HTTP: { t: 'Échange HTTP', http: true }, chapters: {}, practice: {}, schemas: {}, plan: [] };
  JR.registerChapter = function (ch) {
    JR.chapters[ch.id] = ch;
    if (!ch.notions.some(function (n) { return n.quiz; })) return;
    var P = { cartes: [], notions: {} };
    ch.notions.forEach(function (n) {
      var num = parseInt(ch.id.slice(2), 10) + '.' + parseInt(n.id.slice(-2), 10);
      (n.cartes || []).forEach(function (c) { P.cartes.push({ k: num, q: c[0], a: c[1] }); });
      P.notions[n.id] = { bug: n.bug, examen: n.examen, quiz: n.quiz.map(function (q) { return { q: q[0], opts: q[1], a: q[2], e: q[3], code: q[4] }; }) };
    });
    JR.practice[ch.id] = P;
  };
  JR.registerPractice = function (id, p) { JR.practice[id] = p; };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function dedent(s) {
    s = s.replace(/^[ \t]*\n/, '').replace(/\s+$/, '');
    var lines = s.split('\n');
    var ind = Infinity;
    lines.forEach(function (l) {
      if (l.trim()) ind = Math.min(ind, l.match(/^ */)[0].length);
    });
    if (!isFinite(ind)) ind = 0;
    return lines.map(function (l) { return l.slice(ind); }).join('\n');
  }
  JR.esc = esc;
  JR.dedent = dedent;

  function raw(strings, vals) { return String.raw.apply(null, [strings].concat(vals)); }
  function block(kind, label, lang) {
    return function (strings) {
      var vals = Array.prototype.slice.call(arguments, 1);
      return '<div class="code ' + kind + '"><div class="code-bar"><span>' + label + '</span></div>' +
        '<pre class="code-body"><code class="lang-' + lang + '">' + esc(dedent(raw(strings, vals))) + '</code></pre></div>';
    };
  }

  window.H = function (strings) { return raw(strings, Array.prototype.slice.call(arguments, 1)); };
  window.PHP = function (f) { return block('php', f || 'PHP', 'php'); };
  window.BLADE = function (f) { return block('blade', f || 'Blade', 'blade'); };
  window.JS = function (f) { return block('js', f || 'React', 'js'); };
  window.ENVF = block('env', '.env', 'env');
  window.O = block('console', 'Terminal', 'console');
  var CALL_LABEL = { warn: 'Piège', info: 'À retenir', version: 'Selon la version', ok: 'Bonne pratique' };
  window.CALL = function (type, title, html) {
    return '<aside class="callout ' + type + '"><div class="callout-title">' +
      (title || CALL_LABEL[type] || '') + '</div>' + html + '</aside>';
  };
})();

/* Notion « exercice complet » : un sujet, ses tables, des questions à faire dans l'ordre. */
JR.pratique = function (o) {
  o.pratique = true;
  o.essentiel = ['Lis <strong>tout</strong> le sujet avant d\'écrire.', 'Fais les questions <strong>dans l\'ordre</strong> : chacune s\'appuie sur la précédente.', 'Essaie d\'abord. Ouvre un indice seulement si tu es bloqué.'];
  o.definition = '<h4>Le sujet</h4>' + o.sujet + '<h4>Les tables</h4><pre class="ascii">' + o.tables + '</pre><h4>Les questions</h4><ol>' + o.questions.map(function (q) { return '<li>' + q + '</li>'; }).join('') + '</ol><p>Écris tes réponses dans « <strong>À vous d\'écrire</strong> » : un exercice par question.</p>';
  o.racine = '<h4>Pourquoi un exercice complet ?</h4><p>Une notion seule est facile. Le jour de l\'examen, il faut les <strong>enchaîner</strong> : lire des tables, puis écrire chaque fichier.</p><h4>Comment lire les tables</h4><p><code>chambres(id, numero, prix)</code> veut dire : une table <code>chambres</code> avec trois colonnes. Une colonne qui finit par <code>_id</code> est un lien vers une autre table.</p>';
  delete o.sujet; delete o.tables; delete o.questions;
  return o;
};
