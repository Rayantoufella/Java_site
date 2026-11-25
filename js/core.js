/* ==========================================================================
   core.js — registre des chapitres + « tags » d'écriture du contenu
   --------------------------------------------------------------------------
   Les fichiers de chapitre sont des .js (et non du JSON chargé par fetch)
   pour que le site marche en file:// (double-clic sur index.html).

   Tags disponibles dans les fichiers de chapitre :
     H`...`   prose HTML brute (les antislashs \n, \u… restent littéraux)
     J`...`   bloc de code Java   (échappé + dé-indenté automatiquement)
     O`...`   terminal (commandes / sortie)
     B`...`   bytecode
     D`...`   schéma ASCII
     EX(q, r) exercice + correction masquée
     CALL(type, titre, html)  encadré : 'warn' | 'info' | 'prof' | 'c' | 'ok'

   Fichiers de pratique (chXX.pratique.js) : JR.registerPractice(id, {
     cartes: [{ k, q, a }],                              cartes de révision
     notions: { 'ch02-01': {
        bug:  { titre, aide, code, lignes: [n], expl },  « Trouve l'erreur »
        quiz: [{ q, code?, opts: [...], a: index, e }] } } })
   ========================================================================== */
(function () {
  'use strict';

  window.JR = { chapters: {}, practice: {}, ateliers: {}, plan: [] };
  JR.registerChapter = function (ch) { JR.chapters[ch.id] = ch; };
  // Ateliers type TP (chXX.atelier.js) : JR.registerAtelier('ch02', [ { id, titre, sujet, duree, notions,
  //   fichiers, rappel: [[q, r]], parties: [{ t, intro?, etapes: [{ q, indice?, sol }] }], retenir: [...] } ])
  JR.registerAtelier = function (id, list) { JR.ateliers[id] = list; };
  // Page « Le TP » (chXX.tp.js) : captures de l'énoncé + indices progressifs, JAMAIS de correction.
  // JR.registerTP('ch02', { tp: 'TP1', sections: [{ t, notions, images: ['img/tp/…png'], but: H``, demarche: [{ t, h }] }] })
  JR.tps = {};
  JR.registerTP = function (id, d) { JR.tps[id] = d; };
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
  window.J = block('java', 'Java', 'java');
  window.O = block('console', 'Terminal', 'console');
  window.B = block('bytecode', 'Bytecode', 'bytecode');
  window.D = function (strings) {
    var vals = Array.prototype.slice.call(arguments, 1);
    return '<div class="diag"><pre><code class="lang-diagram">' + esc(dedent(raw(strings, vals))) + '</code></pre></div>';
  };

  window.EX = function (question, correction) {
    return '<div class="exercise"><div class="ex-q"><span class="ex-tag"></span>' +
      question + '</div><details><summary>Voir la correction</summary><div class="ex-a">' +
      correction + '</div></details></div>';
  };

  var CALL_LABEL = { warn: 'Piège', info: 'À retenir', prof: 'Remarque sur le support du cours', c: 'Comparaison C / C++', ok: 'Bonne pratique' };
  window.CALL = function (type, title, html) {
    return '<aside class="callout ' + type + '"><div class="callout-title">' +
      (title || CALL_LABEL[type] || '') + '</div>' + html + '</aside>';
  };
})();
