/* highlight.js — coloration syntaxique minimale, 100 % hors ligne.
   Java : commentaires, chaînes, caractères, nombres, annotations, mots-clés,
   types (Majuscule), constantes (MAJUSCULES), appels de méthode.            */
(function () {
  'use strict';
  var KW = ('abstract assert break case catch class const continue default do else enum extends final ' +
    'finally for goto if implements import instanceof interface native new package private protected ' +
    'public return static strictfp super switch synchronized this throw throws transient try volatile while ' +
    'var true false null').split(' ');
  var PRIM = 'boolean byte char short int long float double void'.split(' ');
  var kw = new Set(KW), prim = new Set(PRIM);

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function span(cls, t) { return '<span class="t-' + cls + '">' + esc(t) + '</span>'; }

  var RE_JAVA = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|("(?:\\.|[^"\\\n])*")|('(?:\\.|[^'\\\n])+')|(\b\d[\d_]*(?:\.[\d_]*)?(?:[eE][+-]?\d+)?[lLfFdD]?|\.\d+[fFdD]?)|(@[A-Za-z]\w*)|([A-Za-z_$\u00C0-\u024F][\w$\u00C0-\u024F]*)/g;

  function java(src) {
    var out = '', last = 0, m;
    RE_JAVA.lastIndex = 0;
    while ((m = RE_JAVA.exec(src))) {
      out += esc(src.slice(last, m.index));
      var t = m[0], cls = null;
      if (m[1]) cls = t.indexOf('/**') === 0 ? 'doc' : 'com';
      else if (m[2]) cls = 'str';
      else if (m[3]) cls = 'chr';
      else if (m[4]) cls = 'num';
      else if (m[5]) cls = 'ann';
      else if (m[6]) {
        if (prim.has(t)) cls = 'kwt';
        else if (kw.has(t)) cls = 'kw';
        else if (/^[A-Z][A-Z0-9_]+$/.test(t)) cls = 'cst';
        else if (/^[A-Z]/.test(t)) cls = 'typ';
        else if (/^\s*\(/.test(src.slice(RE_JAVA.lastIndex, RE_JAVA.lastIndex + 3))) cls = 'fn';
      }
      out += cls ? span(cls, t) : esc(t);
      last = RE_JAVA.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function consoleHl(src) {
    return src.split('\n').map(function (l) {
      if (/^\s*(\$|>|C:\\>)\s/.test(l)) return span('prompt', l);
      if (/^\s*#/.test(l)) return span('com', l);
      if (/(Exception|Error|error:|erreur)/.test(l)) return span('err', l);
      return esc(l);
    }).join('\n');
  }

  function bytecode(src) {
    return src.split('\n').map(function (l) {
      var i = l.indexOf('//');
      var head = i >= 0 ? l.slice(0, i) : l, tail = i >= 0 ? l.slice(i) : '';
      head = esc(head).replace(/^(\s*\d+:\s*)([a-z_0-9]+)/, function (_, a, b) {
        return a + '<span class="t-kw">' + b + '</span>';
      });
      return head + (tail ? span('com', tail) : '');
    }).join('\n');
  }

  window.JRHighlight = function (root) {
    root.querySelectorAll('code.lang-java').forEach(function (el) { el.innerHTML = java(el.textContent); });
    root.querySelectorAll('code.lang-console').forEach(function (el) { el.innerHTML = consoleHl(el.textContent); });
    root.querySelectorAll('code.lang-bytecode').forEach(function (el) { el.innerHTML = bytecode(el.textContent); });
  };
  window.JRHighlight.java = java;
})();
