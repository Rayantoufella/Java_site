/* ==========================================================================
   verif.js — « À vous d'écrire » : éditeur + vérification des éléments attendus.
   Le code PHP n'est JAMAIS exécuté : on le découpe en petits morceaux (jetons),
   puis on cherche les éléments attendus. Espaces, commentaires et type de
   guillemets ne comptent pas.

   Un exercice : { consigne, fichier, lang?: 'php' | 'js' | 'terminal', depart?, indices: [html],
                   solution: 'code', note?: html, verifs: function (V, c) → [V.item(…), …] }
     À la place de verifs : attendus: [[titre, motif | [motifs], message si absent], …]
       ou { champ: 'nom', regles: ['required', 'max:50'] } pour une règle de validation
       motif = un bout de code ; « … » = n'importe quoi, $_x ou _x = un nom libre (le même partout),
       « ! » devant = ne doit pas apparaître. En terminal, le motif est une expression régulière.
     c.routes : routes lues dans le code · c.lignes : lignes de commande (terminal)
   ========================================================================== */
(function () {
  'use strict';
  var esc = function (s) { return JR.esc(s); };

  /* ---------------------------------------------------------------- jetons */
  var RE_JS = /(\s+)|(\0)|(\/\*[\s\S]*?\*\/|(?<!:)\/\/[^\n]*)|('[^'\n]*'|"[^"\n]*"|`[^`]*`)|(\$_\w+)|(\d+(?:\.\d+)?)|([A-Za-z_$][\w$]*)|(=>|[\s\S])/g;
  function lire(src, js) {
    var T = [], i = 0, ligne = 1, m, erreur = null;
    var re = /(\s+)|(<\?php|\?>)|(\/\*[\s\S]*?\*\/|\/\/[^\n]*|#(?!\[)[^\n]*)|('(?:\\[\s\S]|[^'\\])*'|"(?:\\[\s\S]|[^"\\])*")|(\$[A-Za-z_]\w*)|(\d+(?:\.\d+)?)|(\\?[A-Za-z_][\w\\]*)|(->|::|=>|\?->|[\s\S])/g;
    if (js) re = new RegExp(RE_JS.source, 'g');
    while (i < src.length) {
      re.lastIndex = i; m = re.exec(src);
      var t = m[0], k = m[4] ? 'str' : m[5] ? 'var' : m[6] ? 'num' : m[7] ? 'nom' : m[8] ? 'op' : '';
      if (k === 'op' && !js && (t === '"' || t === "'") && !erreur) erreur = 'Un guillemet ouvert ligne ' + ligne + ' n\'est pas fermé.';
      if (k) T.push({ k: k, v: t, l: ligne });
      ligne += t.split('\n').length - 1;
      i = re.lastIndex;
    }
    if (!erreur) {
      var pile = [], F = { ')': '(', ']': '[', '}': '{' };
      T.forEach(function (x) {
        if (erreur || x.k !== 'op') return;
        if ('([{'.indexOf(x.v) >= 0) pile.push(x);
        else if (F[x.v]) {
          var o = pile.pop();
          if (!o) erreur = 'Le « ' + x.v + ' » de la ligne ' + x.l + ' ne ferme rien.';
          else if (o.v !== F[x.v]) erreur = 'Le « ' + o.v + ' » ouvert ligne ' + o.l + ' est fermé par « ' + x.v + ' » ligne ' + x.l + '.';
        }
      });
      if (!erreur && pile.length) erreur = 'Le « ' + pile[pile.length - 1].v + ' » ouvert ligne ' + pile[pile.length - 1].l + ' n\'est pas fermé.';
    }
    return { T: T, erreur: erreur };
  }
  function est(t, v) { return !!t && t.k !== 'str' && t.v === v; }
  function fin(T, i) { // indice du fermant de T[i]
    var n = 0;
    for (; i < T.length; i++) if (T[i].k === 'op') { if ('([{'.indexOf(T[i].v) >= 0) n++; else if (')]}'.indexOf(T[i].v) >= 0 && --n === 0) return i; }
    return T.length;
  }
  function couper(T, sep) { // découpe au premier niveau seulement
    var R = [], cur = [], n = 0;
    T.forEach(function (t) {
      if (t.k === 'op') { if ('([{'.indexOf(t.v) >= 0) n++; else if (')]}'.indexOf(t.v) >= 0) n--; }
      if (!n && est(t, sep)) { R.push(cur); cur = []; } else cur.push(t);
    });
    if (cur.length) R.push(cur);
    return R;
  }

  /* ---------------------------------------------------------------- valeurs */
  // Texte produit par une expression ('a' . $n, "a $n", e($n)…) ; null si on ne sait pas le calculer
  function texte(T, vars) {
    vars = vars || {};
    if (!T || !T.length) return null;
    var P = couper(T, '.');
    if (P.length > 1) return P.reduce(function (s, p) { var v = texte(p, vars); return s === null || v === null ? null : s + v; }, '');
    var t = T[0];
    if (T.length === 1) {
      if (t.k === 'num') return t.v;
      if (t.k === 'var') return vars[t.v] === undefined ? null : vars[t.v];
      if (t.k !== 'str') return null;
      var b = t.v.slice(1, -1);
      if (t.v[0] === "'") return b.replace(/\\(['\\])/g, '$1');
      var ok = true;
      b = b.replace(/\\([\s\S])|\{(\$\w+)\}|(\$\w+)/g, function (_, e, v1, v2) {
        if (e) return e === 'n' ? '\n' : '"\\$'.indexOf(e) >= 0 ? e : '\\' + e;
        var v = vars[v1 || v2]; if (v === undefined) ok = false; return v;
      });
      return ok ? b : null;
    }
    if (est(t, '(') && fin(T, 0) === T.length - 1) return texte(T.slice(1, -1), vars);
    if (est(t, 'e') && est(T[1], '(') && fin(T, 1) === T.length - 1) return texte(T.slice(2, -1), vars);
    return null;
  }
  // ['a' => x, …] ou array('a' => x) → { a: jetons } ; null si ce n'est pas un tableau
  function tableau(T) {
    if (!T || !T.length) return null;
    var i = est(T[0], '[') ? 0 : est(T[0], 'array') && est(T[1], '(') ? 1 : -1;
    if (i < 0 || fin(T, i) !== T.length - 1) return null;
    var R = {}, n = 0;
    couper(T.slice(i + 1, -1), ',').forEach(function (p) {
      var kv = couper(p, '=>');
      if (kv.length === 2) R[texte(kv[0])] = kv[1]; else R[n++] = p;
    });
    return R;
  }
  // nom(...)->nom(...)… ou Classe::nom(...)->… → { base, appels: [{ nom, args }], suite: indice après la chaîne }
  function chaine(T, i) {
    i = i || 0;
    if (!T || !T[i] || T[i].k !== 'nom') return null;
    var base = T[i].v.replace(/^.*\\/, ''), A = [], j = i;
    if (est(T[i + 1], '::')) j = i + 2;
    while (T[j] && T[j].k === 'nom' && est(T[j + 1], '(')) {
      var f = fin(T, j + 1);
      A.push({ nom: T[j].v, args: couper(T.slice(j + 2, f), ',') });
      j = f + 1;
      if (est(T[j], '->')) j++; else break;
    }
    return A.length ? { base: base, appels: A, suite: j } : null;
  }
  // function ($n) { return …; } ou fn ($n) => … → { params, retour }
  function fonction(T) {
    if (!T) return null;
    var i = est(T[0], 'static') ? 1 : 0;
    if (!T[i] || !/^(function|fn)$/i.test(T[i].v) || !est(T[i + 1], '(')) return null;
    var f = fin(T, i + 1), court = /^fn$/i.test(T[i].v);
    var R = { params: T.slice(i + 2, f).filter(function (t) { return t.k === 'var'; }).map(function (t) { return t.v; }), retour: null, pv: true };
    for (var j = f + 1; j < T.length; j++) {
      if (court && est(T[j], '=>')) { R.retour = T.slice(j + 1); break; }
      if (!court && est(T[j], '{')) {
        var C = T.slice(j + 1, fin(T, j)), r = C.findIndex(function (t) { return est(t, 'return'); });
        if (r >= 0) {
          var S = couper(C.slice(r + 1), ';');
          R.retour = S[0] || null;
          R.pv = !!S[0] && est(C[r + 1 + S[0].length], ';');
        }
        break;
      }
    }
    return R;
  }

  /* ---------------------------------------------------------------- routes */
  var VERBES = ['get', 'post', 'put', 'patch', 'delete', 'options', 'any', 'match'];
  function url(u) { return '/' + String(u == null ? '' : u).replace(/^\/+|\/+$/g, ''); }
  function routes(T) {
    var R = [];
    for (var i = 0; i < T.length; i++) {
      if (!(est(T[i], 'Route') && est(T[i + 1], '::'))) continue;
      var c = chaine(T, i);
      if (!c) continue;
      var v = c.appels.filter(function (a) { return VERBES.indexOf(a.nom) >= 0; })[0];
      if (v) {
        var a = v.args.slice(), verbes = [v.nom];
        if (v.nom === 'match') { var L = tableau(a.shift()) || {}; verbes = Object.keys(L).map(function (k) { return String(texte(L[k])).toLowerCase(); }); }
        var nom = c.appels.filter(function (x) { return x.nom === 'name'; })[0];
        var u = texte(a[0]);
        R.push({ verbes: verbes, uri: u === null ? null : url(u), fn: fonction(a[1]), action: a[1], appels: c.appels,
          nom: nom ? texte(nom.args[0]) : null, pv: est(T[c.suite], ';'), l: T[i].l });
      }
      i = c.suite - 1;
    }
    return R;
  }
  // Texte renvoyé par la route quand ses paramètres d'adresse valent vals
  function rendu(r, vals) {
    if (!r || !r.fn || !r.fn.retour) return null;
    return texte(r.fn.retour, env(r, vals));
  }
  function env(r, vals) { // Laravel donne les paramètres d'adresse à la fonction dans l'ordre
    var e = {};
    r.fn.params.forEach(function (p, i) { if (vals && vals[i] !== undefined) e[p] = vals[i]; });
    return e;
  }
  // La contrainte du paramètre p accepte-t-elle exactement les nombres ?
  function nombres(r, p) {
    if (!r) return false;
    return r.appels.some(function (a) {
      if (a.nom === 'whereNumber') { var l = tableau(a.args[0]); return l ? Object.keys(l).some(function (k) { return texte(l[k]) === p; }) : texte(a.args[0]) === p; }
      if (a.nom !== 'where') return false;
      var tb = tableau(a.args[0]), x = tb ? texte(tb[p]) : texte(a.args[0]) === p ? texte(a.args[1]) : null;
      if (x === null) return false;
      try {
        var re = new RegExp('^(?:' + x + ')$');
        return ['0', '7', '42', '2024'].every(function (s) { return re.test(s); }) && !['abc', '2a', 'a2', '', '-1'].some(function (s) { return re.test(s); });
      } catch (e) { return false; }
    });
  }

  /* ---------------------------------------------------------------- motifs */
  // Jetons comparables : guillemets, virgule finale et type de retour ne comptent pas
  function simple(T) {
    var R = [];
    for (var i = 0; i < T.length; i++) {
      var t = T[i];
      if (est(t, ',') && T[i + 1] && T[i + 1].k === 'op' && ')]}'.indexOf(T[i + 1].v) >= 0) continue;
      if (est(t, ':') && est(T[i - 1], ')')) { var j = i + 1; while (T[j] && (T[j].k === 'nom' || est(T[j], '?') || est(T[j], '|'))) j++; if (j > i + 1 && est(T[j], '{')) { i = j - 1; continue; } }
      R.push(t.k === 'str' ? { k: 'str', v: t.v.slice(1, -1).replace(/^\/+|\/+$/g, '') } : t);
    }
    return R;
  }
  function trouve(T, motif, js) {
    var P = simple(lire(motif, js).T);
    function va(i, j, E) {
      if (i === P.length) return true;
      var p = P[i];
      if (est(p, '…')) {
        for (var n = 0, k = j; k <= T.length; k++) {
          if (va(i + 1, k, E)) return true;
          if (T[k] && T[k].k === 'op') { if ('([{'.indexOf(T[k].v) >= 0) n++; else if (')]}'.indexOf(T[k].v) >= 0 && --n < 0) return false; }
        }
        return false;
      }
      var t = T[j];
      if (!t) return false;
      if (/^\$?_\w+$/.test(p.v) && p.k !== 'str') {
        if (t.k !== p.k || (E[p.v] !== undefined && E[p.v] !== t.v)) return false;
        var F = Object.assign({}, E); F[p.v] = t.v; return va(i + 1, j + 1, F);
      }
      return t.k === p.k && (t.v === p.v || (p.k === 'str' && p.v === '…')) && va(i + 1, j + 1, E);
    }
    for (var s = 0; s < T.length; s++) if (va(0, s, {})) return true;
    return false;
  }
  // { champ: 'nom', regles: ['required', …] } : 'a|b' ou ['a', 'b'], dans n'importe quel ordre
  function regles(T, a) {
    var L = null;
    T.forEach(function (t, i) {
      if (L || t.k !== 'str' || texte([t]) !== a.champ || !est(T[i + 1], '=>')) return;
      var v = T[i + 2], tb = est(v, '[') ? tableau(T.slice(i + 2, fin(T, i + 2) + 1)) : null;
      if (tb) L = Object.keys(tb).map(function (k) { return texte(tb[k]); });
      else if (v && v.k === 'str') L = String(texte([v])).split('|');
    });
    return a.regles.map(function (alt) {               // une règle, ou ['between:1,4', 'min:1&max:4']
      var r = [].concat(alt)[0];
      var ok = L && [].concat(alt).some(function (x) { return x.split('&').every(function (y) { return L.indexOf(y) >= 0; }); });
      return item(ok, '<code>' + a.champ + '</code> : règle <code>' + esc(r) + '</code>', L ? 'La règle <code>' + esc(r) + '</code> manque pour <code>' + a.champ + '</code>. J\'ai lu : <code>' + esc(L.join('|')) + '</code>.' : 'Ajoute le champ <code>' + a.champ + '</code> avec ses règles.');
    });
  }
  function attendus(L, c, js) {
    var T = c.lignes ? null : simple(c.T);
    return L.reduce(function (out, a) {
      if (a.champ) return out.concat(regles(c.T, a));
      var ok = [].concat(a[1]).some(function (m) {
        if (c.lignes) return c.lignes.some(function (l) { return m.test(l); });
        return m[0] === '!' ? !trouve(T, m.slice(1), js) : trouve(T, m, js);
      });
      return out.concat(item(ok, a[0], a[2] || 'Je ne trouve pas cet élément. Relis la consigne ou ouvre un indice.'));
    }, []);
  }

  /* ---------------------------------------------------------------- outils des exercices */
  function item(ok, t, manque) { return { ok: !!ok, t: t, m: manque }; }
  var V = {
    item: item, texte: texte, tableau: tableau, chaine: chaine, rendu: rendu, env: env, nombres: nombres,
    // Cherche la route VERBE + adresse ; renvoie { r, items }
    route: function (c, verbe, adresse) {
      var U = url(adresse), v = verbe.toLowerCase(), code = function (x) { return '<code>' + esc(x) + '</code>'; };
      var memeUrl = c.routes.filter(function (r) { return r.uri === U; });
      var r = memeUrl.filter(function (x) { return x.verbes.indexOf(v) >= 0; })[0];
      var approx = r || memeUrl.filter(function (x) { return !c.pris || c.pris.indexOf(x) < 0; })[0] || c.routes.filter(function (x) { return x.verbes.indexOf(v) >= 0; })[0];
      var titre = 'La route ' + code(verbe + ' ' + U), m;
      if (!c.routes.length) m = 'Aucune route trouvée. Une route commence par ' + code('Route::' + v + '(') + ', avec un R majuscule et deux fois « : ».';
      else if (!r && memeUrl.length) m = 'L\'adresse est bonne, mais la méthode est ' + code(memeUrl[0].verbes.join(', ')) + '. Il faut ' + code(v) + '.';
      else if (!r) m = 'Je ne trouve pas de route ' + code(v) + ' pour l\'adresse ' + code(U) + (approx && approx.uri ? '. J\'ai lu ' + code(approx.uri) : '') + '.';
      var L = [item(r, titre, m)];
      if (r) { (c.pris = c.pris || []).push(r); L.push(item(r.pv, 'Le point-virgule à la fin de cette route', 'Il manque <code>;</code> juste après la dernière parenthèse de la route ' + code(U) + '.')); }
      return { r: r || null, items: L };
    },
    // La route contient une fonction qui fait return
    retourne: function (r) {
      var f = r && r.fn;
      return item(f && f.retour && f.pv, 'Une fonction avec <code>return</code>', !r ? 'Il faut d\'abord la bonne route.' : !f ? 'Le deuxième élément de la route doit être une fonction : <code>function () { … }</code>.' :
        !f.retour ? 'La fonction ne renvoie rien : ajoute <code>return</code>.' : 'Il manque <code>;</code> à la fin de la ligne <code>return</code>.');
    },
    nom: function (r, n) {
      return item(r && r.nom === n, 'Le nom <code>' + n + '</code>', !r ? 'Il faut d\'abord la bonne route.' : r.nom === null ? 'Ajoute <code>-&gt;name(\'' + n + '\')</code> après la parenthèse de la route.' : 'La route s\'appelle <code>' + esc(r.nom) + '</code> au lieu de <code>' + n + '</code>.');
    },
    commande: function (c, attendu, titre, manque) {
      return item(c.lignes.some(function (l) { return typeof attendu === 'string' ? l === attendu : attendu.test(l); }), titre, manque);
    }
  };

  // JSX : null s'il n'y a aucune balise, '' si tout est fermé, sinon le message
  function balises(src) {
    var P = [], vu = false, re = /<(\/?)([A-Za-z][\w.]*)(?=[\s>\/])/g, m;
    while ((m = re.exec(src))) {
      vu = true;
      if (m[1]) {
        var o = P.pop();
        if (o !== m[2]) return o ? 'La balise <code>&lt;' + o + '&gt;</code> n\'est pas fermée avant <code>&lt;/' + m[2] + '&gt;</code>.' : '<code>&lt;/' + m[2] + '&gt;</code> ferme une balise qui n\'est pas ouverte.';
        continue;
      }
      for (var i = re.lastIndex, n = 0; i < src.length; i++) { // fin de la balise, sans compter les { … }
        if (src[i] === '{') n++; else if (src[i] === '}') n--; else if (src[i] === '>' && !n) break;
      }
      if (src[i - 1] !== '/') P.push(m[2]);
      re.lastIndex = i;
    }
    return !vu ? null : P.length ? 'Il manque <code>&lt;/' + P[P.length - 1] + '&gt;</code>.' : '';
  }

  function verifier(ex, src) {
    var c = { src: src };
    if (!src.trim()) return [item(false, 'Du code', 'L\'éditeur est vide.')];
    if (ex.lang === 'terminal') {
      c.lignes = src.split('\n').map(function (l) { return l.replace(/^\s*[$>]\s*/, '').trim().replace(/\s+/g, ' '); }).filter(Boolean);
      return ex.attendus ? attendus(ex.attendus, c) : ex.verifs(V, c);
    }
    var js = ex.lang === 'js', x = lire(src, js);
    c.T = x.T; if (!js) c.routes = routes(x.T);
    var R = [item(!x.erreur, 'Parenthèses, accolades et guillemets bien fermés', x.erreur)], b = js ? balises(src) : null;
    if (b !== null) R.push(item(!b, 'Chaque balise ouverte est fermée', b));
    // les lignes importantes données au départ doivent rester
    var Tj = simple(x.T), sol = JR.dedent(ex.solution).split('\n').map(function (l) { return l.trim(); });
    (ex.depart ? JR.dedent(ex.depart).split('\n') : []).forEach(function (l) {
      l = l.trim();
      if (sol.indexOf(l) >= 0 && /^(const \[|import |public function |return '|api\.|\.then|'\w+' =>)/.test(l) && !trouve(Tj, l.replace(/[{;,]$/, ''), js))
        R.push(item(false, 'Le code donné au départ', 'Cette ligne a disparu ou a changé : <code>' + esc(l) + '</code>'));
    });
    return R.concat(ex.attendus ? attendus(ex.attendus, c, js) : ex.verifs(V, c));
  }

  /* ---------------------------------------------------------------- interface */
  function mount(host, list, st) {
    host.innerHTML = list.map(function (ex, i) {
      var term = ex.lang === 'terminal', bloc = term ? O : (ex.lang === 'js' ? JS : PHP)(ex.fichier);
      return '<section class="ecr' + (st.ok(i) ? ' fait' : '') + '" data-i="' + i + '"><div class="ecr-h"><span class="tag y">Exercice ' + (i + 1) + '</span><span class="ecr-etat">' + (st.ok(i) ? '✓ complet' : '') + '</span></div>' +
        '<div class="ecr-q" id="ecr-q' + i + '">' + ex.consigne + '</div>' +
        '<div class="ed"><div class="code-bar"><span>' + (ex.fichier || 'Terminal') + '</span><button type="button" class="copy" data-reset>Recommencer</button></div>' +
        '<div class="ed-b"><pre aria-hidden="true"><code></code></pre><textarea aria-labelledby="ecr-q' + i + '" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" placeholder="' + (term ? 'Tape ta commande ici' : 'Écris ton code ici') + '"></textarea></div></div>' +
        '<div class="btns ecr-b"><button type="button" class="btn primary" data-verif>Vérifier</button><span class="muted small"><kbd>Ctrl</kbd> <kbd>Entrée</kbd> · <kbd>Tab</kbd> décale, <kbd>Échap</kbd> puis <kbd>Tab</kbd> sort de l\'éditeur</span></div>' +
        '<div class="ecr-r" role="status"></div>' +
        '<h4>Besoin d\'aide ?</h4><ol class="dm">' + ex.indices.map(function (d, k) {
          return '<li class="dm-step' + (k ? ' locked' : '') + '"><button type="button" class="dm-b" aria-expanded="false"' + (k ? ' aria-disabled="true"' : '') + '><span class="dm-k">Indice ' + (k + 1) + ' / ' + ex.indices.length + '</span></button><div class="dm-body" hidden>' + d + '</div></li>';
        }).join('') + '</ol>' +
        '<details class="rc hint"><summary>Voir la correction</summary><div>' + bloc({ raw: [ex.solution] }) + (ex.note || '') + '</div></details></section>';
    }).join('');

    host.querySelectorAll('.ecr').forEach(function (box) {
      var i = +box.dataset.i, ex = list[i], ta = box.querySelector('textarea'), pre = box.querySelector('.ed pre'), cd = pre.firstChild, res = box.querySelector('.ecr-r'), libre = false;
      var depart = ex.depart ? JR.dedent(ex.depart) : '', hl = ex.lang === 'terminal' ? esc : JRHighlight[ex.lang || 'php'];
      function peindre() { cd.innerHTML = hl(ta.value) + '\n'; ta.rows = Math.max(ex.lang === 'terminal' ? 3 : 6, ta.value.split('\n').length + 1); pre.scrollLeft = ta.scrollLeft; }
      function lancer() {
        var L = verifier(ex, ta.value), ko = L.filter(function (x) { return !x.ok; });
        res.innerHTML = '<div class="ecr-res ' + (ko.length ? 'ko' : 'ok') + '"><b>' + (ko.length ? 'Il manque ' + ko.length + ' élément' + (ko.length > 1 ? 's' : '') + ' sur ' + L.length : 'Ton code contient les éléments attendus.') + '</b><ul>' +
          L.map(function (x) { return '<li class="' + (x.ok ? 'ok' : 'ko') + '"><span class="ec-i">' + (x.ok ? '✓' : '✗') + '</span><div>' + x.t + (x.ok ? '' : '<small>' + x.m + '</small>') + '</div></li>'; }).join('') + '</ul>' +
          '<p class="muted small">' + (ko.length ? 'Corrige, puis vérifie encore.' : 'Compare avec la correction.') + ' Le site n\'exécute pas ton code : essaie-le dans un vrai projet.</p></div>';
        if (!ko.length) { box.classList.add('fait'); box.querySelector('.ecr-etat').textContent = '✓ complet'; if (!st.ok(i)) st.onOk(i); }
      }
      ta.value = st.get(i) != null ? st.get(i) : depart; peindre();
      ta.addEventListener('input', function () { st.set(i, ta.value); peindre(); });
      ta.addEventListener('scroll', function () { pre.scrollLeft = ta.scrollLeft; });
      ta.addEventListener('blur', function () { libre = false; });
      ta.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); lancer(); }
        else if (e.key === 'Escape') libre = true;
        else if (e.key === 'Tab' && !e.shiftKey && !libre) {
          e.preventDefault();
          ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input'));
        }
      });
      box.addEventListener('click', function (e) {
        if (e.target.closest('[data-verif]')) lancer();
        else if (e.target.closest('[data-reset]')) { ta.value = depart; st.set(i, null); peindre(); res.innerHTML = ''; ta.focus(); }
        var b = e.target.closest('.dm-b'); if (!b) return;
        var li = b.parentNode, nx = li.nextElementSibling; if (li.classList.contains('locked')) return;
        var body = li.querySelector('.dm-body'); body.hidden = !body.hidden;
        li.classList.toggle('open', !body.hidden); b.setAttribute('aria-expanded', !body.hidden);
        if (nx) { nx.classList.remove('locked'); nx.firstChild.removeAttribute('aria-disabled'); }
      });
    });
  }

  window.JRVerif = { mount: mount, verifier: verifier };
})();
