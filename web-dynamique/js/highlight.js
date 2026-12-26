/* highlight.js — coloration syntaxique hors ligne : PHP, JavaScript / React, Blade / HTML, .env, terminal. */
(function () {
  'use strict';
  var KW = new Set(('abstract and array as break case catch class clone const continue declare default do echo else elseif empty enum extends final ' +
    'finally fn for foreach function global if implements include instanceof interface isset match namespace new or print private protected ' +
    'public readonly require require_once return static switch throw trait try unset use while yield true false null').split(' '));
  var TYPES = new Set('int string bool float void mixed iterable callable object self parent'.split(' '));
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function span(cls, t) { return '<span class="t-' + cls + '">' + esc(t) + '</span>'; }

  // 1 commentaire · 2 chaîne · 3 variable · 4 nombre · 5 balise PHP · 6 nom
  var RE_PHP = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|#(?!\[)[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(\$[A-Za-z_]\w*)|(\b\d+(?:\.\d+)?\b)|(<\?php|<\?=|\?>)|([A-Za-z_\u00C0-\u024F][\w\u00C0-\u024F]*)/g;
  function php(src) {
    var re = new RegExp(RE_PHP.source, 'g'), out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      var t = m[0], cls = null;
      if (m[1]) cls = 'com';
      else if (m[2]) {
        // "texte $variable" : la variable garde sa couleur dans les guillemets doubles
        if (t[0] === '"') { out += t.split(/(\{?\$\w+\}?)/).map(function (x, i) { return x ? span(i % 2 ? 'var' : 'str', x) : ''; }).join(''); last = re.lastIndex; continue; }
        cls = 'str';
      }
      else if (m[3]) cls = 'var';
      else if (m[4]) cls = 'num';
      else if (m[5]) cls = 'ann';
      else {
        var suite = src.slice(re.lastIndex, re.lastIndex + 3);
        if (KW.has(t)) cls = 'kw';
        else if (TYPES.has(t)) cls = 'kwt';
        else if (/^\s*\(/.test(suite)) cls = 'fn';
        else if (/^[A-Z]/.test(t)) cls = 'typ';
      }
      out += cls ? span(cls, t) : esc(t);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  // 1 commentaire · 2-3 {{ }} / {!! !!} · 4 directive (+ parenthèses) · 5 balise HTML
  var RE_BLADE = /(\{\{--[\s\S]*?--\}\}|<!--[\s\S]*?-->)|(\{\{|\{!!)([\s\S]*?)(?:\}\}|!!\})|(@[a-zA-Z]+)(\s*\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))?|(<\/?[a-zA-Z!][^<>{]*(?:\{\{[\s\S]*?\}\}[^<>{]*)*>)/g;
  function tag(t) {
    var re = /(\{\{[\s\S]*?\}\})|("[^"{]*"|'[^'{]*')|(<\/?!?[a-zA-Z][\w-]*|\/?>)/g, out = '', last = 0, m;
    while ((m = re.exec(t))) {
      out += esc(t.slice(last, m.index));
      out += m[1] ? span('ann', '{{') + php(m[1].slice(2, -2)) + span('ann', '}}') : span(m[2] ? 'str' : 'kwt', m[0]);
      last = re.lastIndex;
    }
    return out + esc(t.slice(last));
  }
  function blade(src) {
    var re = new RegExp(RE_BLADE.source, 'g'), out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      if (m[1]) out += span('com', m[0]);
      else if (m[2]) out += span('ann', m[2]) + php(m[3]) + span('ann', m[0].slice(m[2].length + m[3].length));
      else if (m[4]) out += span('kw', m[4]) + (m[5] ? php(m[5]) : '');
      else out += tag(m[6]);
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  // 1 commentaire · 2 chaîne · 3 balise JSX · 4 nombre · 5 nom
  var KWJ = new Set('import from export default const let var function return if else for of in new async await try catch finally throw class extends this true false null undefined typeof'.split(' '));
  function js(src) {
    var re = /(\/\*[\s\S]*?\*\/|(?<!:)\/\/[^\n]*)|("[^"\n]*"|'[^'\n]*'|`[^`]*`)|(<\/?[A-Za-z][\w.]*|<\/?>|\/>)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/g, out = '', last = 0, m;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      var t = m[0];
      if (m[2] && t[0] === '`') out += t.split(/(\$\{[^}]*\})/).map(function (x, i) { return x ? span(i % 2 ? 'var' : 'str', x) : ''; }).join('');
      else {
        var c = m[1] ? 'com' : m[2] ? 'str' : m[3] ? 'kwt' : m[4] ? 'num' : KWJ.has(t) ? 'kw' : /^\s*\(/.test(src.slice(re.lastIndex, re.lastIndex + 3)) ? 'fn' : null;
        out += c ? span(c, t) : esc(t);
      }
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }

  function env(src) {
    return src.split('\n').map(function (l) {
      if (/^\s*#/.test(l)) return span('com', l);
      var i = l.indexOf('=');
      return i < 0 ? esc(l) : span('typ', l.slice(0, i)) + '=' + span('str', l.slice(i + 1));
    }).join('\n');
  }
  function consoleHl(src) {
    return src.split('\n').map(function (l) {
      if (/^\s*\$\s/.test(l)) return span('prompt', l);
      if (/^\s*#/.test(l)) return span('com', l);
      return esc(l);
    }).join('\n');
  }

  var LANGS = { php: php, js: js, blade: blade, env: env, console: consoleHl };
  window.JRHighlight = function (root) {
    Object.keys(LANGS).forEach(function (k) {
      root.querySelectorAll('code.lang-' + k).forEach(function (el) { el.innerHTML = LANGS[k](el.textContent); });
    });
  };
  Object.keys(LANGS).forEach(function (k) { window.JRHighlight[k] = LANGS[k]; });
})();
