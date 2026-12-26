/* ==========================================================================
   widgets.js — schémas animés, dans l'esprit du module Temps réel :
   une scène (éléments + jetons qui se déplacent), des scénarios, des onglets
   (code, échange HTTP) qui suivent l'étape en cours. 100 % hors ligne.

   SCENE({ titre, sous, h?, scenarios: [{ nom, objets, liens, onglets, steps }] })
     (ce qui est commun à tous les scénarios peut être écrit à côté de « titre »)

   objets : { id, type, x, y, w, h (en % de la scène), t: titre, s: sous-titre }
     zone  cadre pointillé · box  élément · data  liste de données · nav  mini-navigateur
     tok   jeton (requête, valeur…) ; at: 'id' = posé au bas de cet élément
   liens  : ['a>b', …]  flèches entre éléments
   onglets: { t, lang, code } ou { t, http: true } (échange HTTP)
   steps  : { note,
     pos: { jeton: 'id' | [x, y] }, st: { id: 'on'|'ok'|'bad'|'wait'|'off'|'' },
     v: { id: html, 'nav.url': …, 'nav.page': … }, 'id.t' / 'id.s' : titre et sous-titre d'une boîte, show: { id: bool },      ← cumulatifs
     on: ['a>b'], hl: { indexOnglet: [lignes] },                            ← cette étape seulement
     out: ['> requête', '< succès', '~ redirection', '! erreur', 'texte'] } ← s'ajoutent

   Écriture courte d'une étape : [note, 'a>b', { url, page, req, v, st, hl: [lignes] | {…}, out }]
     'a>b' (ou 'a>b, b>c') : la flèche s'allume, le jeton « req » va sur b, b s'allume.
   PIPE({ titre, sous, b: [[id, titre, sous, type?, poids?], …], onglets, scenarios })
     navigateur React à gauche + pile d'éléments à droite ; les flèches viennent des étapes.
   ========================================================================== */
(function () {
  'use strict';
  var REG = [], PLAYERS = [];
  var esc = function (s) { return JR.esc(s); };

  function reg(kind, o) { o.kind = kind; REG.push(o); return '<div class="widget" data-w="' + (REG.length - 1) + '"></div>'; }
  function etapes(L) {
    var avant = null;
    return L.map(function (s) {
      if (!Array.isArray(s)) return s;
      var x = s[2] || {}, r = { note: s[0], pos: Object.assign({}, x.pos), st: {}, v: Object.assign({}, x.v), show: x.show, on: [] };
      if (x.url !== undefined) r.v['nav.url'] = x.url;
      if (x.page !== undefined) r.v['nav.page'] = x.page;
      if (x.req !== undefined) { r.v.req = x.req; r.st.req = /^[45]\d\d/.test(x.req) ? 'bad' : /^2\d\d/.test(x.req) ? 'ok' : /^3\d\d/.test(x.req) ? 'mv' : 'on'; }
      if (s[1]) {
        r.on = s[1].split(/,\s*/);
        var b = r.on[r.on.length - 1].split('>')[1];
        r.pos.req = b;
        if (avant) r.st[avant] = '';
        r.st[b] = b === 'nav' ? (r.st.req === 'bad' ? 'bad' : 'ok') : 'on';
        avant = b;
      }
      Object.assign(r.st, x.st);
      if (x.hl) r.hl = Array.isArray(x.hl) ? { 0: x.hl } : x.hl;
      if (x.out) r.out = [].concat(x.out);
      return r;
    });
  }
  window.SCENE = function (o) {
    (o.scenarios || [o]).forEach(function (sc) {
      sc.steps = etapes(sc.steps);
      var L = (sc.liens || o.liens || []).slice();
      sc.steps.forEach(function (s) { (s.on || []).forEach(function (l) { if (L.indexOf(l) < 0) L.push(l); }); });
      sc.liens = L;
    });
    return reg('scene', o);
  };
  window.PIPE = function (o, nom) { // avec un nom : renvoie un scénario à mettre dans une autre SCENE
    var P = o.b.map(function (b) { return b[4] || 1; }), tot = P.reduce(function (a, b) { return a + b; }, 0), y = 3, esp = 7;
    var u = (94 - esp * o.b.length) / tot;
    o.h = o.h || Math.max(370, Math.round(88 * tot + 32 * o.b.length));
    o.objets = [{ id: 'nav', type: 'nav', x: 2, y: 24, w: 38, h: 48 }].concat(o.b.map(function (b, i) {
      var r = { id: b[0], t: b[1], s: b[2], type: b[3], x: 48, y: y, w: 49, h: u * P[i] }; y += r.h + esp; return r;
    }), [{ id: 'req', type: 'tok', at: 'nav' }]);
    return nom ? { nom: nom, objets: o.objets, onglets: o.onglets, steps: o.scenarios[0].steps } : SCENE(o);
  };

  var I = {
    restart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/></svg>'
  };

  function controls() {
    return '<div class="ctrl"><div class="ctrl-l">' +
      '<button type="button" class="ib" data-a="first" title="Revenir au début (Début)" aria-label="Revenir au début">' + I.restart + '</button>' +
      '<button type="button" class="ib" data-a="prev" title="Étape précédente (←)" aria-label="Étape précédente">' + I.prev + '</button>' +
      '<button type="button" class="ib play" data-a="play" title="Lecture / pause (Espace)" aria-pressed="false">' + I.play + 'Lecture</button>' +
      '<button type="button" class="ib" data-a="next" title="Étape suivante (→)" aria-label="Étape suivante">' + I.next + '</button>' +
      '</div><div class="ctrl-r">' +
      '<button type="button" class="ib sp" data-a="speed" title="Vitesse de lecture">1×</button>' +
      '<button type="button" class="ib" data-a="full" title="Plein écran" aria-label="Plein écran">' + I.full + '</button>' +
      '</div></div>';
  }
  function stepHead(n) {
    var s = '';
    for (var k = 0; k < n; k++) s += '<button type="button" data-go="' + k + '" aria-label="Étape ' + (k + 1) + '">' + (k + 1) + '</button>';
    return '<div class="step-head"><span class="step-n"></span><div class="stepper">' + s + '</div></div>';
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* lecteur commun : étapes, lecture automatique, vitesse, plein écran, clavier */
  var SPEEDS = [1, 1.5, 2, 0.5];
  function player(box, total, show) {
    var i = 0, timer = null, sp = 0;
    var playBtn = box.querySelector('[data-a="play"]');
    function dur() { return Math.round(3600 / SPEEDS[sp]); }
    function go(k) {
      i = Math.max(0, Math.min(total - 1, k));
      show(i);
      box.querySelector('.step-n').textContent = 'Étape ' + pad(i + 1) + ' / ' + pad(total);
      box.querySelectorAll('.stepper button').forEach(function (b, n) {
        b.classList.toggle('on', n === i); b.classList.toggle('done', n < i);
      });
      box.querySelector('[data-a="prev"]').disabled = i === 0;
      box.querySelector('[data-a="next"]').disabled = i === total - 1;
      if (timer) restartFill();
    }
    function restartFill() {
      var on = box.querySelector('.stepper button.on');
      if (on) { on.classList.remove('on'); void on.offsetWidth; on.classList.add('on'); }
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      box.classList.remove('playing');
      playBtn.innerHTML = I.play + 'Lecture'; playBtn.setAttribute('aria-pressed', 'false');
    }
    function play() {
      if (i === total - 1) go(0);
      box.style.setProperty('--dur', dur() + 'ms');
      box.classList.add('playing');
      timer = setInterval(function () { if (i >= total - 1) { stop(); return; } go(i + 1); }, dur());
      playBtn.innerHTML = I.pause + 'Pause'; playBtn.setAttribute('aria-pressed', 'true');
      restartFill();
    }
    function act(a) {
      if (a === 'play') { if (timer) stop(); else play(); return; }
      if (a === 'speed') {
        sp = (sp + 1) % SPEEDS.length;
        box.querySelector('[data-a="speed"]').textContent = SPEEDS[sp] + '×';
        if (timer) { stop(); play(); }
        return;
      }
      if (a === 'full') {
        try {
          if (document.fullscreenElement) document.exitFullscreen();
          else if (box.requestFullscreen) box.requestFullscreen().catch(function () {});
        } catch (e) { /* plein écran refusé */ }
        return;
      }
      stop();
      if (a === 'first') go(0); else if (a === 'prev') go(i - 1); else if (a === 'next') go(i + 1);
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.a) act(b.dataset.a);
      else if (b.dataset.go !== undefined) { stop(); go(+b.dataset.go); }
    });
    box.addEventListener('click', function (e) {
      var li = e.target.closest('[data-li]');
      if (li) { stop(); go(+li.dataset.li); }
    });
    go(0);
    var p = { box: box, act: act, stop: stop };
    PLAYERS.push(p);
    return p;
  }

  // Clavier : agit sur l'atelier survolé ou qui a le focus
  document.addEventListener('keydown', function (e) {
    if (/input|textarea|select/i.test((document.activeElement || {}).tagName || '')) return;
    var p = PLAYERS.filter(function (x) {
      return document.body.contains(x.box) && (x.box.matches(':hover') || x.box.contains(document.activeElement));
    })[0];
    if (!p) return;
    var map = { ArrowRight: 'next', ArrowLeft: 'prev', ' ': 'play', Home: 'first' };
    if (map[e.key]) { e.preventDefault(); p.act(map[e.key]); }
  });

  /* ---------------------------------------------------------------- SCENE */
  function objet(o) {
    var css = o.type === 'tok' ? '' : ' style="left:' + o.x + '%;top:' + o.y + '%;width:' + o.w + '%;height:' + o.h + '%"';
    var a = ' data-o="' + o.id + '"' + css + '>';
    if (o.type === 'zone') return '<div class="sc-zone"' + a + '<span>' + o.t + '</span></div>';
    if (o.type === 'tok') return '<div class="sc-tok ' + (o.c || '') + '"' + a + '<span data-v="' + o.id + '">' + (o.t || '') + '</span></div>';
    if (o.type === 'nav') return '<div class="sc-nav"' + a + '<div class="sc-bar"><i></i><i></i><i></i><span data-v="' + o.id + '.url"></span></div><div class="sc-page" data-v="' + o.id + '.page"></div></div>';
    return '<div class="sc-' + (o.type || 'box') + '"' + a + (o.t ? '<b data-v="' + o.id + '.t">' + o.t + '</b>' : '') + (o.s ? '<small data-v="' + o.id + '.s">' + o.s + '</small>' : '') + '<div class="sc-v" data-v="' + o.id + '"></div></div>';
  }
  function mountScene(el, o, choix) {
    var L = o.scenarios || [{}], sc = {}, k;
    for (k in o) sc[k] = o[k];
    for (k in L[choix]) sc[k] = L[choix][k];
    var O = {}, tabs = sc.onglets || [], steps = sc.steps, cur = 0, suivre = true;
    var sorties = steps.reduce(function (l, x) { return l.concat(x.out || []); }, []);
    if (sorties.length && !tabs.some(function (t) { return t.http; })) // les sorties ont toujours un onglet
      tabs = tabs.concat({ t: /SELECT/.test(sorties.join()) ? 'SQL envoyé' : 'Résultat', http: true });
    sc.objets.forEach(function (x) { O[x.id] = x; });
    el.innerHTML = '<div class="demo sc" tabindex="0" role="group" aria-label="' + strip(o.titre) + '"><div class="demo-h"><span class="demo-ic">▶</span><div class="dt"><b>' + o.titre + '</b><small>' + (o.sous || '') + '</small></div>' +
      (L.length > 1 ? '<div class="scen" role="group" aria-label="Scénario">' + L.map(function (x, n) { return '<button type="button" data-sc="' + n + '" aria-pressed="' + (n === choix) + '"' + (n === choix ? ' class="on"' : '') + '>' + x.nom + '</button>'; }).join('') + '</div>' : '') + '</div>' +
      '<div class="demo-body"><div class="demo-canvas"><div class="stage noanim" style="height:' + (sc.h || 380) + 'px"><svg class="sc-liens" aria-hidden="true"></svg>' + sc.objets.map(objet).join('') + '</div>' + controls() + '</div>' +
      '<div class="demo-panel"><div class="panel-in">' + stepHead(steps.length) + '<div class="cap-t" aria-live="polite"></div>' +
      '<div class="ptabs">' + tabs.map(function (t, n) { return '<button type="button" class="pt" data-tab="' + n + '">' + t.t + '</button>'; }).join('') +
      '<label class="follow" title="Montrer automatiquement l\'onglet utile"><input type="checkbox" checked> suivre</label></div><div class="panes">' +
      tabs.map(function (t) {
        if (t.http) return '<div class="pane http"></div>';
        return '<pre class="pane tr-code"><code>' + JRHighlight[t.lang || 'php'](JR.dedent(t.code)).split('\n').map(function (l, n) {
          return '<span class="tr-line" data-l="' + (n + 1) + '"><span class="tr-ln">' + (n + 1) + '</span>' + (l || ' ') + '</span>';
        }).join('') + '</code></pre>';
      }).join('') + '</div></div></div></div></div>';

    var box = el.firstChild, stage = box.querySelector('.stage'), svg = box.querySelector('.sc-liens'), panes = box.querySelectorAll('.pane'), pts = box.querySelectorAll('.pt'), actifs = [], premier = true;
    function onglet(n) {
      cur = n;
      panes.forEach(function (p, m) { p.classList.toggle('on', m === n); });
      pts.forEach(function (p, m) { p.classList.toggle('on', m === n); if (m === n) p.classList.remove('act'); });
      montrer();
    }
    function montrer() { // fait défiler l'onglet jusqu'à la ligne active
      var p = panes[cur], l = p && (p.querySelector('.tr-line.on') || p.querySelector('.new')), z = box.querySelector('.panes');
      if (!l) return;
      var y = l.getBoundingClientRect().top - z.getBoundingClientRect().top + z.scrollTop;
      if (y < z.scrollTop + 10 || y > z.scrollTop + z.clientHeight - 40) z.scrollTop = Math.max(0, y - z.clientHeight / 3);
    }
    function etat(i) {
      var s = { pos: {}, st: {}, v: {}, show: {} }, out = [];
      sc.objets.forEach(function (x) { if (x.at) s.pos[x.id] = x.at; });
      for (var n = 0; n <= i; n++) {
        for (var c in s) for (var q in steps[n][c] || {}) s[c][q] = steps[n][c][q];
        (steps[n].out || []).forEach(function (l) { out.push([l, n === i]); });
      }
      s.out = out; return s;
    }
    function show(i) {
      var s = etat(i), step = steps[i], hl = step.hl || {};
      stage.querySelectorAll('[data-o]').forEach(function (e) {
        var id = e.dataset.o, p = s.pos[id];
        e.dataset.state = s.st[id] || '';
        e.classList.toggle('cache', s.show[id] === false);
        if (p) {
          var b = typeof p === 'string' ? O[p] : null;
          e.style.left = (b ? b.x + b.w / 2 : p[0]) + '%'; e.style.top = (b ? b.y + b.h : p[1]) + '%';
        }
      });
      stage.querySelectorAll('[data-v]').forEach(function (e) {
        var n = s.v[e.dataset.v], o = O[e.dataset.v];
        if (n === undefined) { var ch = /^(.*)\.([ts])$/.exec(e.dataset.v); n = ch ? O[ch[1]][ch[2]] : o && o.type === 'tok' ? o.t || '' : ''; } // on recule : l'ancienne valeur s'efface
        if (e._v !== n) { e._v = n; e.innerHTML = n; if (!premier) { e.classList.remove('flash'); void e.offsetWidth; e.classList.add('flash'); } }
      });
      actifs = step.on || []; liens();
      var cap = box.querySelector('.cap-t');
      cap.innerHTML = step.note; cap.classList.remove('swap'); void cap.offsetWidth; cap.classList.add('swap');
      var vise = -1;
      panes.forEach(function (p, n) {
        var utile;
        if (tabs[n].http) {
          utile = !!step.out;
          p.innerHTML = s.out.length ? s.out.map(function (l) {
            var c = { '>': 'req', '<': 'ok', '~': 'mv', '!': 'err' }[l[0][0]];
            return '<div class="' + (c || '') + (l[1] && !premier ? ' new' : '') + '">' + esc(c ? l[0].slice(1).trim() : l[0]) + '</div>';
          }).join('') : '<div class="vide">(rien n\'a encore circulé)</div>';
        } else {
          utile = !!hl[n];
          p.querySelectorAll('.tr-line').forEach(function (l) { l.classList.toggle('on', (hl[n] || []).indexOf(+l.dataset.l) >= 0); });
        }
        pts[n].classList.toggle('act', utile && n !== cur);
        if (utile && (vise < 0 || (tabs[vise].http && !tabs[n].http))) vise = n;
      });
      if (suivre && vise >= 0) onglet(vise); else onglet(cur);
      premier = false;
    }
    function liens() {
      var R = stage.getBoundingClientRect(), h = '';
      if (!R.width) return;
      (sc.liens || []).forEach(function (id) {
        var ab = id.split('>'), A = stage.querySelector('[data-o="' + ab[0] + '"]'), B = stage.querySelector('[data-o="' + ab[1] + '"]');
        if (A.classList.contains('cache') || B.classList.contains('cache')) return;
        // positions sans l'animation en cours : calculées depuis la définition
        var r = function (e) { return { l: e.offsetLeft, t: e.offsetTop, r: e.offsetLeft + e.offsetWidth, b: e.offsetTop + e.offsetHeight }; };
        var a = r(A), b = r(B), double = sc.liens.indexOf(ab[1] + '>' + ab[0]) >= 0, x1, y1, x2, y2, d;
        var ch = Math.max(a.t, b.t), cb = Math.min(a.b, b.b), cl = Math.max(a.l, b.l), cr = Math.min(a.r, b.r);
        if (b.l >= a.r || a.l >= b.r) { // côte à côte
          var va = b.l >= a.r; x1 = va ? a.r : a.l; x2 = va ? b.l - 3 : b.r + 3;
          y1 = y2 = (ch + cb) / 2 + (double ? (va ? -11 : 11) : 0);
          if (cb - ch < 24) { y1 = (a.t + a.b) / 2; y2 = (b.t + b.b) / 2; y1 = Math.min(Math.max(y2, a.t + 14), a.b - 14); }
          var m = (x2 - x1) / 2; d = 'M' + x1 + ' ' + y1 + ' C' + (x1 + m) + ' ' + y1 + ' ' + (x2 - m) + ' ' + y2 + ' ' + x2 + ' ' + y2;
        } else { // l'un au-dessus de l'autre
          var bas = b.t >= a.b; y1 = bas ? a.b : a.t; y2 = bas ? b.t - 3 : b.b + 3;
          x1 = x2 = (cl + cr) / 2 + (double ? (bas ? 14 : -14) : 0); d = 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2;
        }
        var on = actifs.indexOf(id) >= 0;
        h += '<path class="sc-l' + (on ? ' on' : '') + '" d="' + d + '" marker-end="url(#sc-' + (on ? 'b' : 'a') + ')"/>';
      });
      svg.innerHTML = '<defs>' + ['a', 'b'].map(function (n) { return '<marker id="sc-' + n + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="' + (n === 'a' ? 6 : 4.5) + '" markerHeight="' + (n === 'a' ? 6 : 4.5) + '" orient="auto"><path class="sc-p' + n + '" d="M0 0L10 5L0 10z"/></marker>'; }).join('') + '</defs>' + h;
    }
    var pl = player(box, steps.length, show);
    requestAnimationFrame(function () { requestAnimationFrame(function () { stage.classList.remove('noanim'); }); });
    box._liens = liens;
    box.addEventListener('click', function (e) {
      var s = e.target.closest('[data-sc]'), t = e.target.closest('[data-tab]');
      if (t) { suivre = box.querySelector('.follow input').checked = false; onglet(+t.dataset.tab); }
      if (s) { pl.stop(); mountScene(el, o, +s.dataset.sc); el.querySelector('[data-sc="' + s.dataset.sc + '"]').focus({ preventScroll: true }); }
    });
    box.querySelector('.follow input').addEventListener('change', function () { suivre = this.checked; });
    if ('ResizeObserver' in window) new ResizeObserver(liens).observe(stage);
  }
  function strip(h) { return h.replace(/<[^>]*>/g, '').replace(/"/g, '&quot;'); }

  window.JRWidgets = {
    mount: function (root) {
      root.querySelectorAll('.widget[data-w]').forEach(function (el) {
        if (el.dataset.mounted) return;
        el.dataset.mounted = '1';
        mountScene(el, REG[+el.dataset.w], 0);
      });
    },
    refresh: function (root) { root.querySelectorAll('.demo.sc').forEach(function (b) { b._liens(); }); },
    stopAll: function () {
      PLAYERS.forEach(function (p) { p.stop(); });
      PLAYERS = PLAYERS.filter(function (p) { return document.body.contains(p.box); });
    }
  };
})();
