/* ==========================================================================
   widgets.js — ateliers animés (flows), 100 % hors ligne, sans bibliothèque.

   TRACE({ titre, sous?, code, steps })   exécution pas à pas : mémoire | code
     code  : H`...` (le code Java, dé-indenté automatiquement)
     steps : [{ l: 3 | [3,4],                       ligne(s) surlignée(s), à partir de 1
                pile: { main: [['a','5'], ['p','@1']] },   frames (la dernière = en cours)
                tas:  [{ id:'1', type:'Point', champs:[['x','1']] },
                       { id:'t', type:'int[]', cases:['0','0'] }, { …, gc:true }],
                statiques: { Voiture: [['nb','2']] },        attributs static
                tampon: { txt:'20\nAli\n', pos: 2 },          tampon clavier
                out: 'texte affiché',                         ligne ajoutée à la console
                note: H`explication de l'étape` }]
     Valeurs : '@id' = référence (flèche vers l'objet id), '?' = vide, 'null'.

   FLOW({ titre, sous?, sens: 'h' | 'v', noeuds: [{ t, s, via, kind, note }] })
     un nœud = une étape ; « via » = étiquette de la flèche qui arrive sur le nœud ;
     kind : 'file' | 'tool' | 'jvm' | 'out'.
   ========================================================================== */
(function () {
  'use strict';
  var REG = [], PLAYERS = [], uid = 0;
  var esc = function (s) { return JR.esc(s); };

  function reg(kind, o) { o.kind = kind; REG.push(o); return '<div class="widget" data-w="' + (REG.length - 1) + '"></div>'; }
  window.TRACE = function (o) { return reg('trace', o); };
  window.FLOW = function (o) { return reg('flow', o); };

  var I = {
    restart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
    full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5"/></svg>'
  };

  function head(ic, titre, sous) {
    return '<div class="demo-h"><span class="demo-ic">' + ic + '</span><div class="dt"><b>' + titre + '</b><small>' + sous + '</small></div></div>';
  }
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
  var SPEEDS = [1, 2, 0.5];
  function player(box, total, show) {
    var i = 0, timer = null, sp = 0;
    var playBtn = box.querySelector('[data-a="play"]');
    function dur() { return Math.round(2600 / SPEEDS[sp]); }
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

  /* ---------------------------------------------------------------- TRACE */
  function val(v) {
    v = String(v);
    if (v.charAt(0) === '@') return '<span class="ref" data-ref="' + esc(v.slice(1)) + '">réf</span>';
    if (v === '?') return '<span class="vide">vide</span>';
    if (v === 'null') return '<span class="nul">null</span>';
    return esc(v);
  }
  function asMap(list) { var m = {}; (list || []).forEach(function (p) { m[p[0]] = String(p[1]); }); return m; }
  function vars(list, old, isFirst) {
    if (!list.length) return '<div class="var none">(aucune variable)</div>';
    return list.map(function (p) {
      var chg = !isFirst && old && old[p[0]] !== String(p[1]);
      return '<div class="var' + (chg ? ' chg' : '') + '"><span class="vn">' + esc(p[0]) + '</span><span class="vv">' + val(p[1]) + '</span></div>';
    }).join('');
  }

  function mountTrace(el, o) {
    var code = JR.dedent(o.code);
    var hl = (window.JRHighlight && JRHighlight.java) ? JRHighlight.java(code) : esc(code);
    var steps = o.steps;
    var has = function (k) { return steps.some(function (s) { return s[k] !== undefined && (!Array.isArray(s[k]) || s[k].length); }); };
    var hasOut = has('out'), hasHeap = has('tas'), hasBuf = has('tampon'), hasStatic = has('statiques');
    var id = 'tr' + (++uid);

    el.innerHTML = '<div class="demo" tabindex="0">' +
      head('▶', o.titre, o.sous || 'Exécution pas à pas : la mémoire à gauche, le code à droite.') +
      '<div class="demo-body"><div class="demo-canvas"><div class="stage"><div class="mem">' +
      (hasBuf ? '<div class="zl buf">Ce que tu as tapé (en attente de lecture)</div><div class="mem-buf buf" style="margin:8px 0 16px"></div>' : '') +
      (hasStatic ? '<div class="zl cls">Zone des classes (static)</div><div class="mem-static" style="display:grid;gap:10px;margin:8px 0 16px"></div>' : '') +
      '<div class="mem-cols"><div class="mem-col"><div class="zl">Pile</div><div class="mem-stack" style="display:grid;gap:10px"></div></div>' +
      (hasHeap ? '<div class="mem-col"><div class="zl heap">Tas</div><div class="mem-heap" style="display:grid;gap:12px"></div></div>' : '') +
      '</div>' +
      (hasOut ? '<div class="mem-out"><div class="pane-lab">Console</div><div class="ob"></div></div>' : '') +
      '<svg class="arrows" aria-hidden="true"></svg></div></div>' + controls() + '</div>' +
      '<div class="demo-panel"><div class="panel-in">' + stepHead(steps.length) +
      '<div class="cap-t" aria-live="polite"></div>' +
      '<div class="pane-lab">Code <i></i></div><pre class="tr-code"><code>' +
      hl.split('\n').map(function (l, k) {
        return '<span class="tr-line" data-l="' + (k + 1) + '"><span class="tr-ln">' + (k + 1) + '</span>' + (l || ' ') + '</span>';
      }).join('') + '</code></pre></div></div></div></div>';

    var box = el.firstChild;
    function show(i) {
      var s = steps[i], prev = steps[i - 1] || {}, first = i === 0;
      // code
      var on = [].concat(s.l || []);
      box.querySelectorAll('.tr-line').forEach(function (ln) { ln.classList.toggle('on', on.indexOf(+ln.dataset.l) >= 0); });
      box.querySelector('.pane-lab i').textContent = on.length ? 'ligne ' + on.join(', ') : '';
      box._cur = on;
      // explication
      var cap = box.querySelector('.cap-t');
      cap.innerHTML = s.note || '';
      cap.classList.remove('swap'); void cap.offsetWidth; cap.classList.add('swap');
      // console
      if (hasOut) {
        var lines = [];
        for (var k = 0; k <= i; k++) if (steps[k].out !== undefined) lines.push(steps[k].out);
        box.querySelector('.ob').innerHTML = lines.length ? lines.map(function (l, n) {
          var cls = (n === lines.length - 1 && s.out !== undefined) ? 'new' : '';
          if (/Exception|Error/.test(l)) cls += ' err';
          return '<span class="' + cls + '">' + esc(l) + '</span>';
        }).join('\n') : '<span class="wait">(rien d\'affiché pour l\'instant)</span>';
      }
      // pile (la frame la plus récente en haut)
      var pile = s.pile || {}, names = Object.keys(pile), pp = prev.pile || {};
      box.querySelector('.mem-stack').innerHTML = names.length ? names.slice().reverse().map(function (fn, k) {
        var isNew = !first && !pp[fn];
        return '<div class="frame' + (k === 0 ? ' top' : '') + (isNew ? ' new' : '') + '"><div class="frame-n">' + esc(fn) +
          (fn.indexOf('(') < 0 ? '()' : '') + (k === 0 && names.length > 1 ? '<em>en cours</em>' : '') + '</div>' +
          vars(pile[fn], asMap(pp[fn]), first || isNew) + '</div>';
      }).join('') : '<div class="frame empty">(vide)</div>';
      // tas
      if (hasHeap) {
        var po = {};
        (prev.tas || []).forEach(function (ob) { po[ob.id] = ob; });
        box.querySelector('.mem-heap').innerHTML = (s.tas || []).map(function (ob) {
          var old = po[ob.id], isNew = !first && !old;
          var cls = 'obj' + (isNew ? ' new' : '') + (ob.gc ? ' gc' : '');
          var gcTag = ob.gc ? '<div class="gc-tag">plus aucune flèche → supprimé par le GC</div>' : '';
          if (ob.cases) {
            return '<div class="' + cls + '" data-obj="' + esc(ob.id) + '"><div class="obj-t">' + esc(ob.type) + ' <span>length ' + ob.cases.length + '</span></div><div class="cells">' +
              ob.cases.map(function (c, n) {
                var chg = !first && old && old.cases && String(old.cases[n]) !== String(c);
                return '<div class="cell' + (chg ? ' chg' : '') + '"><span class="ci">[' + n + ']</span><span class="cv">' + val(c) + '</span></div>';
              }).join('') + '</div>' + gcTag + '</div>';
          }
          return '<div class="' + cls + '" data-obj="' + esc(ob.id) + '"><div class="obj-t">' + esc(ob.type) + '</div>' +
            vars(ob.champs || [], asMap(old && old.champs), first || isNew) + gcTag + '</div>';
        }).join('') || '<div class="frame empty">(aucun objet)</div>';
      }
      // zone static
      if (hasStatic) {
        var st = s.statiques || {}, pst = prev.statiques || {};
        box.querySelector('.mem-static').innerHTML = Object.keys(st).map(function (cn) {
          return '<div class="frame cls"><div class="frame-n">classe ' + esc(cn) + '</div>' + vars(st[cn], asMap(pst[cn]), first) + '</div>';
        }).join('') || '<div class="frame empty">(classe pas encore chargée)</div>';
      }
      // tampon clavier
      if (hasBuf) {
        var b = s.tampon;
        box.querySelector('.mem-buf').innerHTML = b ? b.txt.split('').map(function (c, k) {
          return '<span class="bc' + (k < b.pos ? ' lu' : '') + (k === b.pos ? ' cur' : '') + (c === '\n' ? ' nl' : '') + '">' + (c === '\n' ? '⏎' : esc(c)) + '</span>';
        }).join('') : '';
      }
      scrollCode(box, true);          // après la mémoire : sa hauteur change celle du panneau de code
      drawArrows(box, id);
      requestAnimationFrame(function () { drawArrows(box, id); });
    }
    player(box, steps.length, show);
    if ('ResizeObserver' in window) new ResizeObserver(function () { drawArrows(box, id); }).observe(box.querySelector('.mem'));
    box.dataset.arrows = id;
  }

  /* Fait défiler le code pour montrer les lignes surlignées.
     Les positions sont mesurées par rapport au <pre> (offsetTop dépend d'un autre parent).
     Si toutes les lignes tiennent dans la fenêtre : on les montre toutes ;
     sinon on montre la dernière de s.l (= l'endroit où l'exécution se trouve). */
  function scrollCode(box, smooth) {
    var pre = box.querySelector('.tr-code'), on = box._cur || [];
    if (!pre || !on.length) return;
    var pr = pre.getBoundingClientRect(), view = pre.clientHeight;
    if (!pr.height || !view) return;               // atelier caché : on recommencera à l'affichage
    var top = Infinity, bot = -Infinity, cur = null;
    on.forEach(function (n) {
      var ln = pre.querySelector('.tr-line[data-l="' + n + '"]');
      if (!ln) return;
      var r = ln.getBoundingClientRect();
      var t = r.top - pr.top + pre.scrollTop, b = r.bottom - pr.top + pre.scrollTop;
      top = Math.min(top, t); bot = Math.max(bot, b); cur = { t: t, b: b };
    });
    if (!cur) return;
    var pad = 28, target;
    if (bot - top + 2 * pad <= view) {
      if (top >= pre.scrollTop + pad / 2 && bot <= pre.scrollTop + view - pad / 2) return;   // déjà visible
      target = top - (view - (bot - top)) / 2;
    } else {
      if (cur.t >= pre.scrollTop + pad / 2 && cur.b <= pre.scrollTop + view - pad / 2) return;
      target = cur.t - view / 3;
    }
    target = Math.max(0, Math.min(pre.scrollHeight - view, target));
    if (smooth && pre.scrollTo) pre.scrollTo({ top: target, behavior: 'smooth' }); else pre.scrollTop = target;
  }

  function drawArrows(box, id) {
    var mem = box.querySelector('.mem'), svg = box.querySelector('.arrows');
    if (!mem || !svg) return;
    var R = mem.getBoundingClientRect();
    if (!R.width) return;
    svg.setAttribute('width', R.width); svg.setAttribute('height', R.height);
    svg.setAttribute('viewBox', '0 0 ' + R.width + ' ' + R.height);
    var h = '<defs><marker id="m' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
      '<path d="M0 0L10 5L0 10z" class="arr-h"/></marker></defs>';
    mem.querySelectorAll('[data-ref]').forEach(function (src) {
      var t = mem.querySelector('[data-obj="' + src.dataset.ref + '"]');
      if (!t) return;
      var a = src.getBoundingClientRect(), b = t.getBoundingClientRect(), d;
      var x1 = a.right - R.left, y1 = a.top + a.height / 2 - R.top;
      var bl = b.left - R.left, bt = b.top - R.top, bb = b.bottom - R.top;
      var inHeap = src.closest('.obj');
      if (!inHeap && bl > x1 + 14) {
        // pile → tas
        var x2 = bl - 2, y2 = Math.min(Math.max(y1, bt + 14), bb - 10), dx = (x2 - x1) / 2;
        d = 'M' + x1 + ' ' + y1 + ' C' + (x1 + dx) + ' ' + y1 + ',' + (x2 - dx) + ' ' + y2 + ',' + x2 + ' ' + y2;
      } else if (inHeap) {
        // tas → tas (même colonne) : boucle par la gauche des objets
        var o = inHeap.getBoundingClientRect();
        var sx = o.left - R.left, tx = bl - 2, ty = Math.min(Math.max(y1, bt + 14), bb - 10);
        if (Math.abs(ty - y1) < 4) ty = bt + 14;
        d = 'M' + sx + ' ' + y1 + ' C' + (sx - 32) + ' ' + y1 + ',' + (tx - 32) + ' ' + ty + ',' + tx + ' ' + ty;
      } else {
        // colonnes empilées (écran étroit) : vers le haut de l'objet
        var x3 = bl + 20, y3 = bt - 2;
        x1 = a.left + a.width / 2 - R.left; y1 = a.bottom - R.top;
        d = 'M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + (y1 + 30) + ',' + x3 + ' ' + (y3 - 30) + ',' + x3 + ' ' + y3;
      }
      h += '<path d="' + d + '" class="arr" marker-end="url(#m' + id + ')"/>';
    });
    svg.innerHTML = h;
  }

  /* ----------------------------------------------------------------- FLOW */
  function mountFlow(el, o) {
    var nodes = o.noeuds;
    el.innerHTML = '<div class="demo" tabindex="0">' +
      head('⇢', o.titre, o.sous || 'Flow animé : suis le point d\'une étape à l\'autre.') +
      '<div class="demo-body"><div class="demo-canvas"><div class="stage"><div class="fl fl-' + (o.sens || 'h') + '" style="height:100%"><div class="fl-track">' +
      nodes.map(function (n, k) {
        // flèche horizontale assez longue pour son étiquette (sinon le texte déborde sur les cases)
        var aw = n.via ? Math.max(44, String(n.via).replace(/<[^>]*>/g, '').length * 7 + 14) : 44;
        return (k ? '<div class="fl-arrow" data-a2="' + k + '" style="--aw:' + aw + 'px"><span class="fl-dot"></span>' + (n.via ? '<em>' + n.via + '</em>' : '') + '</div>' : '') +
          '<div class="fl-node' + (n.kind ? ' k-' + n.kind : '') + '" data-n="' + k + '"><b>' + n.t + '</b>' + (n.s ? '<span>' + n.s + '</span>' : '') + '</div>';
      }).join('') + '</div></div></div>' + controls() + '</div>' +
      '<div class="demo-panel"><div class="panel-in">' + stepHead(nodes.length) +
      '<ol class="steplist">' + nodes.map(function (n, k) {
        return '<li data-li="' + k + '"><span class="sn2">' + (k + 1) + '</span><span><b>' + n.t + '</b> — ' + (n.note || '') + '</span></li>';
      }).join('') + '</ol></div></div></div></div>';
    var box = el.firstChild;
    function show(i) {
      box.querySelectorAll('.fl-node').forEach(function (nd) {
        var k = +nd.dataset.n;
        nd.classList.toggle('done', k < i); nd.classList.toggle('on', k === i);
      });
      box.querySelectorAll('.fl-arrow').forEach(function (ar) {
        var k = +ar.dataset.a2;
        ar.classList.toggle('done', k < i);
        ar.classList.remove('go');
        if (k === i) { void ar.offsetWidth; ar.classList.add('go'); }
      });
      box.querySelectorAll('.steplist li').forEach(function (li, k) {
        li.classList.toggle('on', k === i); li.classList.toggle('done', k < i);
      });
      var cur = box.querySelector('.steplist li.on'), list = box.querySelector('.steplist');
      if (cur && list && list.scrollHeight > list.clientHeight) {
        list.scrollTop = Math.max(0, cur.offsetTop - list.clientHeight / 2);
      }
    }
    player(box, nodes.length, show);
    fitFlow(box);
    if ('ResizeObserver' in window) {
      var lastW = 0;
      new ResizeObserver(function () {
        var w = box.querySelector('.stage').clientWidth;
        if (w && w !== lastW) { lastW = w; fitFlow(box); }
      }).observe(box.querySelector('.demo-canvas'));
    }
  }

  // Flow horizontal qui ne tient pas dans sa zone → rendu vertical (.fl-fold), sinon début coupé.
  function fitFlow(box) {
    var fl = box.querySelector('.fl-h'), tr = fl && fl.querySelector('.fl-track');
    if (!tr || !tr.clientWidth) return;           // pas horizontal, ou caché pour l'instant
    fl.classList.remove('fl-fold');
    if (tr.scrollWidth > tr.clientWidth + 1) fl.classList.add('fl-fold');
  }

  window.JRWidgets = {
    mount: function (root) {
      root.querySelectorAll('.widget[data-w]').forEach(function (el) {
        if (el.dataset.mounted) return;
        el.dataset.mounted = '1';
        var o = REG[+el.dataset.w];
        if (o.kind === 'trace') mountTrace(el, o); else mountFlow(el, o);
      });
    },
    refresh: function (root) {
      root.querySelectorAll('.demo[data-arrows]').forEach(function (b) { drawArrows(b, b.dataset.arrows); scrollCode(b, false); });
      root.querySelectorAll('.demo .fl-h').forEach(function (fl) { fitFlow(fl.closest('.demo')); });
    },
    stopAll: function () {
      PLAYERS.forEach(function (p) { p.stop(); });
      PLAYERS = PLAYERS.filter(function (p) { return document.body.contains(p.box); });
    },
    count: function (chId) { return REG.length; }
  };
})();
