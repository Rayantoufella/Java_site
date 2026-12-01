/* ==========================================================================
   brouillon.js — Le Brouillon : une page entière (#brouillon), un tableau
   blanc où l'on peut TOUT dessiner :
     - dessin libre : crayon, rectangle, ellipse, zone, texte, flèche, gomme ;
     - blocs mémoire : méthode (pile), objet, tableau, classe static, console,
       code Java, classe UML ; les valeurs '@id' dessinent les flèches de
       référence toutes seules, et un objet sans flèche est marqué « GC » ;
     - flèches UML (héritage, composition, agrégation, pointillé) ;
     - étapes (comme les flows animés), note par étape, lecture automatique ;
     - annuler / rétablir, zoom, déplacement, export / import, impression.
   Ouvrir : bouton « ✎ Brouillon » en haut, touche B, ou « ✎ Brouillon » sur
   un flow animé (copie l'étape affichée en blocs mémoire).
   Stockage : localStorage 'jr-brouillon' (format v2 ; l'ancien format est
   converti automatiquement). Fichier autonome.
   ========================================================================== */
(function () {
  'use strict';
  var KEY = 'jr-brouillon', MAX_UNDO = 80;
  var NS = 'http://www.w3.org/2000/svg';
  var COLORS = ['ink', 'yellow', 'pink', 'blue', 'green', 'orange', 'purple', 'red'];
  var COLOR_NAMES = { ink: 'Noir', yellow: 'Jaune', pink: 'Rose', blue: 'Bleu', green: 'Vert', orange: 'Orange', purple: 'Violet', red: 'Rouge' };
  var CARD = {
    frame: { lab: 'Méthode (pile)', w: 250, col: 'orange' },
    obj:   { lab: 'Objet (tas)', w: 250, col: 'blue' },
    arr:   { lab: 'Tableau (tas)', w: 270, col: 'blue' },
    cls:   { lab: 'Classe (static)', w: 250, col: 'purple' },
    out:   { lab: 'Console', w: 300, col: 'ink' },
    code:  { lab: 'Code Java', w: 340, col: 'ink' },
    uml:   { lab: 'Classe UML', w: 230, col: 'yellow' }
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var r1 = function (n) { return Math.round(n * 10) / 10; };

  /* ================================================================ données */
  var DB = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  var saveTimer = null;
  function isBlank(d) { return d.steps.length === 1 && !d.steps[0].items.length && !d.steps[0].note && !/^b-/.test(d._k || ''); }
  function persist() {
    var out = {};
    Object.keys(DB).forEach(function (k) { DB[k]._k = k; if (!isBlank(DB[k])) out[k] = DB[k]; delete DB[k]._k; });
    try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) { /* stockage plein ou bloqué */ }
  }
  function saveSoon() { clearTimeout(saveTimer); saveTimer = setTimeout(persist, 300); }

  var uid = 0;
  function newId(p) { uid++; return (p || 'i') + Date.now().toString(36).slice(-4) + uid.toString(36); }
  function emptyStep() { return { items: [], note: '' }; }

  // Ancien format (pile / tas en formulaire) → blocs placés sur le tableau
  function memToItems(M) {
    var items = [], idmap = {}, y = 20;
    (M.heap || []).forEach(function (o) { idmap[o.id] = 'h' + String(o.id).replace(/[^\w]/g, ''); });
    function ref(v) { v = String(v == null ? '' : v); return v.charAt(0) === '@' && idmap[v.slice(1)] ? '@' + idmap[v.slice(1)] : v; }
    function rows(list) { return (list || []).map(function (p) { return [String(p[0]), ref(p[1])]; }); }
    function est(n) { return 46 + 31 * Math.max(1, n) + 34; }
    var sx = 20;
    (M.stat || []).forEach(function (c, i) {
      items.push({ id: 's' + i + newId(''), k: 'cls', x: sx, y: 20, w: 240, t: c.n, rows: rows(c.v) });
      sx += 260;
    });
    if ((M.stat || []).length) y = 20 + Math.max.apply(null, M.stat.map(function (c) { return est(c.v.length); })) + 30;
    var fy = y;
    (M.frames || []).slice().reverse().forEach(function (f, i) {
      items.push({ id: 'f' + i + newId(''), k: 'frame', x: 20, y: fy, w: 260, t: f.n, rows: rows(f.v) });
      fy += est(f.v.length) + 18;
    });
    var hy = y;
    (M.heap || []).forEach(function (o) {
      if (o.k === 'arr') { items.push({ id: idmap[o.id], k: 'arr', x: 400, y: hy, w: 280, t: o.t, cells: (o.c || []).map(ref) }); hy += 120; }
      else { items.push({ id: idmap[o.id], k: 'obj', x: 400, y: hy, w: 260, t: o.t, rows: rows(o.f) }); hy += est((o.f || []).length) + 18; }
    });
    if (M.out) items.push({ id: newId('c'), k: 'out', x: 20, y: Math.max(fy, hy) + 10, w: 320, txt: M.out });
    return { items: items, note: M.note || '' };
  }
  function migrate(d) {
    if (d.v === 2) return d;
    var steps = (d.steps || []).map(function (m) { return m && m.items ? m : memToItems(m || {}); });
    return { v: 2, titre: d.titre || 'Brouillon', cur: Math.min(d.cur || 0, Math.max(0, steps.length - 1)), t: d.t || Date.now(), steps: steps.length ? steps : [emptyStep()], view: { x: 40, y: 30, z: 1 } };
  }
  Object.keys(DB).forEach(function (k) { if (DB[k] && typeof DB[k] === 'object') DB[k] = migrate(DB[k]); else delete DB[k]; });

  /* ================================================================ état */
  var key = 'general';
  var S = {
    tool: 'select', color: 'ink', width: 3,
    sel: null, editing: null, linking: null,
    undo: {}, redo: {},
    playing: null, help: false
  };
  var H = {};                 // hauteur mesurée des blocs (id → px)
  var page, svg, world, layer, arrowsG, tmpG, ctxBar, statusEl;

  function titleFor(k) {
    if (k === 'general') return 'Brouillon général';
    var t = (document.title || '').replace(/ · Java S5$/, '').replace(/ — schémas animés$/, '');
    return t && !/^Brouillon/.test(t) ? t : k;
  }
  function doc() {
    if (!DB[key]) DB[key] = { v: 2, titre: titleFor(key), cur: 0, t: Date.now(), steps: [emptyStep()], view: { x: 40, y: 30, z: 1 } };
    return DB[key];
  }
  function step() { var d = doc(); return d.steps[d.cur]; }
  function items() { return step().items; }
  function byId(id) { var l = items(); for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i]; return null; }
  function touch() { doc().t = Date.now(); saveSoon(); }
  function snap() {
    var u = S.undo[key] || (S.undo[key] = []);
    u.push(JSON.stringify(doc().steps) + '\u0001' + doc().cur);
    if (u.length > MAX_UNDO) u.shift();
    S.redo[key] = [];
    updUndo();
  }
  function restore(from, to) {
    var a = S[from][key]; if (!a || !a.length) return;
    (S[to][key] || (S[to][key] = [])).push(JSON.stringify(doc().steps) + '\u0001' + doc().cur);
    var s = a.pop().split('\u0001');
    doc().steps = JSON.parse(s[0]); doc().cur = +s[1];
    S.sel = null; S.editing = null; S.linking = null;
    touch(); render();
  }
  function updUndo() {
    if (!page) return;
    page.querySelector('[data-a="undo"]').disabled = !(S.undo[key] && S.undo[key].length);
    page.querySelector('[data-a="redo"]').disabled = !(S.redo[key] && S.redo[key].length);
  }

  /* ================================================================ géométrie */
  function view() { return doc().view || (doc().view = { x: 40, y: 30, z: 1 }); }
  function toBoard(e) {
    var R = svg.getBoundingClientRect(), v = view();
    return { x: (e.clientX - R.left - v.x) / v.z, y: (e.clientY - R.top - v.y) / v.z };
  }
  function screenToBoard(x, y) { var R = svg.getBoundingClientRect(), v = view(); return { x: (x - R.left - v.x) / v.z, y: (y - R.top - v.y) / v.z }; }
  function bbox(it) {
    if (it.k === 'pen') {
      var p = it.pts, x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (var i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); }
      return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    }
    if (it.k === 'arrow') { var A = endPts(it); return { x: Math.min(A[0].x, A[1].x), y: Math.min(A[0].y, A[1].y), w: Math.abs(A[0].x - A[1].x), h: Math.abs(A[0].y - A[1].y) }; }
    var dx = drag && drag.id === it.id ? drag.dx : 0, dy = drag && drag.id === it.id ? drag.dy : 0;
    return { x: it.x + dx, y: it.y + dy, w: it.w, h: it.h || H[it.id] || 60 };
  }
  function center(b) { return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; }
  function edgeToward(b, p) {          // point du bord du rectangle b dans la direction de p
    var c = center(b), dx = p.x - c.x, dy = p.y - c.y;
    if (!dx && !dy) return c;
    var sx = dx ? (b.w / 2) / Math.abs(dx) : Infinity, sy = dy ? (b.h / 2) / Math.abs(dy) : Infinity, s = Math.min(sx, sy);
    return { x: c.x + dx * s, y: c.y + dy * s };
  }
  function endPts(a) {
    function raw(e) { var t = e.ref && byId(e.ref); return t ? center(bbox(t)) : { x: e.x, y: e.y }; }
    var dA = drag && drag.id === a.id ? drag : null;
    var pa = raw(a.a), pb = raw(a.b);
    if (dA) { if (!a.a.ref) { pa = { x: pa.x + dA.dx, y: pa.y + dA.dy }; } if (!a.b.ref) { pb = { x: pb.x + dA.dx, y: pb.y + dA.dy }; } }
    var ta = a.a.ref && byId(a.a.ref), tb = a.b.ref && byId(a.b.ref);
    var A = ta ? edgeToward(bbox(ta), pb) : pa, B = tb ? edgeToward(bbox(tb), pa) : pb;
    return [A, B];
  }
  function inBox(p, b, pad) { pad = pad || 0; return p.x >= b.x - pad && p.x <= b.x + b.w + pad && p.y >= b.y - pad && p.y <= b.y + b.h + pad; }
  function segDist(p, a, b) {
    var dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy, t = L ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / L : 0;
    t = Math.max(0, Math.min(1, t));
    var x = a.x + t * dx - p.x, y = a.y + t * dy - p.y; return Math.sqrt(x * x + y * y);
  }
  function hitItem(p, opt) {           // l'élément le plus en avant sous le point p
    opt = opt || {}; var l = items(), tol = 7 / view().z;
    for (var i = l.length - 1; i >= 0; i--) {
      var it = l[i];
      if (opt.noArrow && it.k === 'arrow') continue;
      if (opt.noPen && it.k === 'pen') continue;
      if (opt.noZone && it.k === 'zone') continue;
      if (it.k === 'pen') { for (var j = 2; j < it.pts.length; j += 2) if (segDist(p, { x: it.pts[j - 2], y: it.pts[j - 1] }, { x: it.pts[j], y: it.pts[j + 1] }) < tol + it.w / 2) return it; if (it.pts.length === 2 && segDist(p, { x: it.pts[0], y: it.pts[1] }, { x: it.pts[0], y: it.pts[1] }) < tol + it.w) return it; continue; }
      if (it.k === 'arrow') { var A = endPts(it); if (segDist(p, A[0], A[1]) < tol) return it; continue; }
      if (it.k === 'zone') { var b = bbox(it); if (inBox(p, b, tol) && !inBox(p, { x: b.x + 12, y: b.y + 30, w: b.w - 24, h: b.h - 42 })) return it; continue; }
      if (inBox(p, bbox(it))) return it;
    }
    return null;
  }

  /* ================================================================ rendu */
  function el(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function col(c) { return 'var(--' + (c === 'ink' ? 'line' : c) + ')'; }
  function soft(c) { return c === 'ink' ? 'var(--surface)' : 'var(--' + c + '-soft)'; }
  function txtCol(c) { return c === 'ink' || c === 'yellow' ? 'var(--ink)' : 'var(--' + c + ')'; }

  function reachable() {
    var l = items(), roots = l.filter(function (it) { return it.k === 'frame' || it.k === 'cls'; });
    if (!roots.length) return null;
    var seen = {}, todo = [];
    function push(v) { v = String(v); if (v.charAt(0) === '@') { var t = byId(v.slice(1)); if (t && !seen[t.id]) { seen[t.id] = 1; todo.push(t); } } }
    roots.forEach(function (r) { (r.rows || []).forEach(function (p) { push(p[1]); }); });
    while (todo.length) { var o = todo.pop(); (o.rows || []).forEach(function (p) { push(p[1]); }); (o.cells || []).forEach(push); }
    return seen;
  }
  function valHtml(v, f) {
    v = String(v == null ? '' : v);
    var t = v.charAt(0) === '@' && byId(v.slice(1));
    return (t
      ? '<span class="bw-ref" data-ref="' + esc(v.slice(1)) + '" title="Référence vers ' + esc(t.t || 'l\'objet') + '">réf → ' + esc(shortId(t)) + '</span><button type="button" class="bw-ic" data-c="unlink" data-f="' + f + '" title="Couper la flèche (devient null)">✕</button>'
      : '<input class="bw-in vv" data-f="' + f + '" value="' + esc(v) + '" placeholder="valeur" spellcheck="false" aria-label="valeur">') +
      '<button type="button" class="bw-ic lk" data-c="link" data-f="' + f + '" title="Flèche vers un objet : clique ici, puis sur l\'objet ou le tableau visé">🔗</button>';
  }
  function shortId(t) { var l = items().filter(function (x) { return x.k === 'obj' || x.k === 'arr'; }); return '#' + (l.indexOf(t) + 1); }
  function rowsHtml(it, what) {
    var rows = it.rows || [];
    var h = rows.length ? rows.map(function (p, j) {
      return '<div class="bw-row"><input class="bw-in vn" data-f="rows.' + j + '.0" value="' + esc(p[0]) + '" placeholder="nom" spellcheck="false" aria-label="nom">' +
        '<span class="bw-val">' + valHtml(p[1], 'rows.' + j + '.1') + '</span>' +
        '<button type="button" class="bw-ic del" data-c="del-row" data-j="' + j + '" title="Supprimer la ligne">−</button></div>';
    }).join('') : '<div class="bw-none">(vide)</div>';
    return h + '<button type="button" class="bw-add" data-c="add-row">+ ' + what + '</button>';
  }
  function cardHtml(it, dead) {
    var C = CARD[it.k], h = '';
    var head = function (pre, title, extra) {
      return '<div class="bw-h"><span class="bw-grip" title="Glisser pour déplacer">⠿</span>' + (pre ? '<span class="bw-pre">' + pre + '</span>' : '') +
        '<input class="bw-in bw-t" data-f="t" value="' + esc(title) + '" spellcheck="false" aria-label="titre">' + (extra || '') +
        '<button type="button" class="bw-ic del" data-c="del-item" title="Supprimer le bloc">✕</button></div>';
    };
    if (it.k === 'frame') h = head('', it.t, '') + rowsHtml(it, 'variable');
    else if (it.k === 'cls') h = head('classe', it.t, '') + rowsHtml(it, 'attribut static');
    else if (it.k === 'obj') h = head('', it.t, '<span class="bw-id">' + shortId(it) + '</span>') + rowsHtml(it, 'attribut');
    else if (it.k === 'arr') {
      h = head('', it.t, '<span class="bw-id">' + shortId(it) + '</span>') + '<div class="bw-cells">' +
        (it.cells.length ? it.cells.map(function (c, n) { return '<div class="bw-cell"><span class="bw-ci">[' + n + ']</span><span class="bw-val">' + valHtml(c, 'cells.' + n) + '</span></div>'; }).join('') : '<div class="bw-none">(0 case)</div>') +
        '</div><div class="bw-foot"><button type="button" class="bw-add" data-c="add-cell">+ case</button>' + (it.cells.length ? '<button type="button" class="bw-add" data-c="del-cell">− case</button>' : '') + '<span class="bw-len">length ' + it.cells.length + '</span></div>';
    }
    else if (it.k === 'out') h = head('', it.t || 'Console', '') + '<textarea class="bw-ta mono dark" data-f="txt" rows="' + Math.max(2, (it.txt || '').split('\n').length) + '" placeholder="Ce que le programme affiche…" spellcheck="false">' + esc(it.txt || '') + '</textarea>';
    else if (it.k === 'code') h = head('', it.t || 'Code Java', '') + '<textarea class="bw-ta mono dark" data-f="txt" rows="' + Math.max(3, (it.txt || '').split('\n').length) + '" placeholder="Écris ou colle ton code Java…" spellcheck="false">' + esc(it.txt || '') + '</textarea>';
    else if (it.k === 'uml') h = head('', it.t, '') +
      '<textarea class="bw-ta mono" data-f="attrs" rows="' + Math.max(2, (it.attrs || '').split('\n').length) + '" placeholder="- attribut : type" spellcheck="false">' + esc(it.attrs || '') + '</textarea>' +
      '<textarea class="bw-ta mono" data-f="meths" rows="' + Math.max(2, (it.meths || '').split('\n').length) + '" placeholder="+ methode() : type" spellcheck="false">' + esc(it.meths || '') + '</textarea>';
    return '<div class="bw-card k-' + it.k + (dead ? ' gc' : '') + '" style="--cc:' + col(it.c || C.col) + ';--cs:' + soft(it.c || C.col) + '">' + h +
      (dead ? '<div class="bw-gc">plus aucune flèche → le GC pourra le supprimer</div>' : '') + '</div>';
  }

  function render() {
    if (!page || page.hidden) return;
    var v = view();
    world.setAttribute('transform', 'translate(' + v.x + ',' + v.y + ') scale(' + v.z + ')');
    svg.style.setProperty('--gs', (22 * v.z) + 'px');
    svg.style.backgroundPosition = v.x + 'px ' + v.y + 'px';
    layer.innerHTML = '';
    var reach = reachable();
    items().forEach(function (it) {
      if (it.k === 'arrow') return;
      var g = el('g', { 'data-id': it.id, 'class': 'bw-it k-' + it.k + (S.sel === it.id ? ' sel' : '') }, layer);
      if (it.k === 'pen') {
        el('path', { d: penPath(it.pts), 'class': 'bw-pen', style: 'stroke:' + col(it.c) + ';stroke-width:' + it.w }, g);
        return;
      }
      g.setAttribute('transform', 'translate(' + it.x + ',' + it.y + ')');
      if (it.k === 'box' || it.k === 'ell' || it.k === 'zone') {
        if (it.k === 'ell') el('ellipse', { cx: it.w / 2, cy: it.h / 2, rx: it.w / 2, ry: it.h / 2, 'class': 'bw-shape', style: 'fill:' + soft(it.c) + ';stroke:' + col(it.c) }, g);
        else if (it.k === 'zone') el('rect', { width: it.w, height: it.h, rx: 14, 'class': 'bw-zone', style: 'stroke:' + col(it.c) + ';fill:' + soft(it.c) }, g);
        else el('rect', { width: it.w, height: it.h, rx: 10, 'class': 'bw-shape', style: 'fill:' + soft(it.c) + ';stroke:' + col(it.c) }, g);
        var fo = el('foreignObject', { width: it.w, height: it.k === 'zone' ? 40 : it.h, 'class': 'fo' }, g);
        var edit = S.editing === it.id;
        fo.innerHTML = '<div xmlns="http://www.w3.org/1999/xhtml" class="bw-txt ' + (it.k === 'zone' ? 'zone-t' : 'box-t') + (edit ? ' editing' : '') + '"' + (edit ? ' contenteditable="true"' : '') + ' data-f="txt" style="color:' + txtCol(it.c) + '">' + esc(it.txt || '') + '</div>';
      } else if (it.k === 'text') {
        var fo2 = el('foreignObject', { width: it.w, height: H[it.id] || 40, 'class': 'fo' }, g);
        var ed = S.editing === it.id;
        fo2.innerHTML = '<div xmlns="http://www.w3.org/1999/xhtml" class="bw-txt free-t' + (ed ? ' editing' : '') + '"' + (ed ? ' contenteditable="true"' : '') + ' data-f="txt" style="color:' + txtCol(it.c) + ';font-size:' + (it.fs || 18) + 'px">' + (esc(it.txt || '') || (ed ? '' : '<span class="ph">Texte</span>')) + '</div>';
      } else if (CARD[it.k]) {
        var fo3 = el('foreignObject', { width: it.w, height: H[it.id] || 120, 'class': 'fo' }, g);
        fo3.innerHTML = '<div xmlns="http://www.w3.org/1999/xhtml" class="bw-wrap">' + cardHtml(it, reach && (it.k === 'obj' || it.k === 'arr') && !reach[it.id]) + '</div>';
      }
      if (S.sel === it.id && it.k !== 'pen') {
        var hh = it.h || H[it.id] || 60;
        el('rect', { x: -5, y: -5, width: it.w + 10, height: hh + 10, rx: 12, 'class': 'bw-selbox' }, g);
        el('rect', { x: it.w - 6, y: hh - 6, width: 14, height: 14, rx: 3, 'class': 'bw-rs', 'data-rs': '1' }, g);
      }
    });
    measure();
    if (S.editing) {
      var ed2 = layer.querySelector('[data-id="' + S.editing + '"] [contenteditable]');
      if (ed2) { ed2.focus(); placeCaretEnd(ed2); }
    }
    drawArrows();
    renderChrome();
  }
  function placeCaretEnd(n) {
    try { var r = document.createRange(); r.selectNodeContents(n); r.collapse(false); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); } catch (e) { /* ignore */ }
  }
  function measure() {
    layer.querySelectorAll('g[data-id]').forEach(function (g) {
      var it = byId(g.dataset.id); if (!it || it.k === 'pen' || it.k === 'box' || it.k === 'ell' || it.k === 'zone') return;
      var fo = g.querySelector('foreignObject'); if (!fo || !fo.firstChild) return;
      var h = Math.ceil(fo.firstChild.offsetHeight) || 40;
      if (H[it.id] !== h) { H[it.id] = h; fo.setAttribute('height', h); }
      var sb = g.querySelector('.bw-selbox'), rs = g.querySelector('.bw-rs');
      if (sb) sb.setAttribute('height', h + 10);
      if (rs) rs.setAttribute('y', h - 6);
    });
  }
  function penPath(p) {
    if (p.length <= 2) return 'M' + p[0] + ' ' + p[1] + ' l0.01 0';
    var d = 'M' + p[0] + ' ' + p[1];
    for (var i = 2; i < p.length - 2; i += 2) {
      var mx = (p[i] + p[i + 2]) / 2, my = (p[i + 1] + p[i + 3]) / 2;
      d += ' Q' + p[i] + ' ' + p[i + 1] + ' ' + r1(mx) + ' ' + r1(my);
    }
    return d + ' L' + p[p.length - 2] + ' ' + p[p.length - 1];
  }

  var markers = {};
  function marker(type, c) {
    var id = 'bwm-' + type + '-' + c;
    if (markers[id]) return 'url(#' + id + ')';
    var defs = svg.querySelector('defs');
    var m = el('marker', { id: id, viewBox: '0 0 20 20', refX: type === 'dia' || type === 'odia' ? 19 : 18, refY: 10, markerWidth: type === 'arrow' ? 9 : 13, markerHeight: type === 'arrow' ? 9 : 13, orient: 'auto-start-reverse', markerUnits: 'userSpaceOnUse' }, defs);
    m.setAttribute('markerWidth', type === 'arrow' ? 14 : 20); m.setAttribute('markerHeight', type === 'arrow' ? 14 : 20);
    var path = type === 'arrow' ? 'M2 3 L18 10 L2 17 z' : type === 'tri' || type === 'otri' ? 'M2 2 L18 10 L2 18 z' : 'M1 10 L10 4 L19 10 L10 16 z';
    var fill = type === 'arrow' || type === 'dia' ? col(c) : 'var(--stage)';
    el('path', { d: path, style: 'fill:' + fill + ';stroke:' + col(c) + ';stroke-width:1.6;stroke-linejoin:round' }, m);
    markers[id] = 1;
    return 'url(#' + id + ')';
  }
  function drawArrows() {
    arrowsG.innerHTML = '';
    // 1. flèches de référence (valeurs '@id' dans les blocs)
    var R = svg.getBoundingClientRect();
    layer.querySelectorAll('.bw-ref[data-ref]').forEach(function (src) {
      var tgt = byId(src.dataset.ref), g = src.closest('g[data-id]'); if (!tgt || !g) return;
      if (g.dataset.id === tgt.id) return;
      var a = src.getBoundingClientRect(); if (!a.width) return;
      var s1 = screenToBoard(a.left, a.top + a.height / 2), s2 = screenToBoard(a.right, a.top + a.height / 2);
      var tb = bbox(tgt), tc = center(tb), right = tc.x >= s2.x;
      var sp = right ? s2 : s1, gb = bbox(byId(g.dataset.id));
      if (right) sp = { x: Math.max(s2.x, gb.x + gb.w) - 2, y: s2.y };
      var tp = right ? { x: tb.x, y: Math.min(Math.max(sp.y, tb.y + 16), tb.y + tb.h - 12) } : { x: tb.x + tb.w, y: Math.min(Math.max(sp.y, tb.y + 16), tb.y + tb.h - 12) };
      if (!right && tc.x > gb.x) { tp = { x: tb.x + Math.min(30, tb.w / 2), y: tb.y }; sp = { x: s1.x, y: s1.y }; }
      var dx = Math.max(40, Math.abs(tp.x - sp.x) / 2) * (right ? 1 : -1);
      var d = 'M' + r1(sp.x) + ' ' + r1(sp.y) + ' C' + r1(sp.x + dx) + ' ' + r1(sp.y) + ',' + r1(tp.x - dx) + ' ' + r1(tp.y) + ',' + r1(tp.x) + ' ' + r1(tp.y);
      if (tp.y === tb.y) d = 'M' + r1(sp.x) + ' ' + r1(sp.y) + ' C' + r1(sp.x - 60) + ' ' + r1(sp.y) + ',' + r1(tp.x) + ' ' + r1(tp.y - 60) + ',' + r1(tp.x) + ' ' + r1(tp.y);
      el('path', { d: d, 'class': 'bw-refarr', 'marker-end': marker('arrow', 'blue') }, arrowsG);
      el('circle', { cx: r1(sp.x), cy: r1(sp.y), r: 3.5, 'class': 'bw-refdot' }, arrowsG);
    });
    // 2. flèches dessinées
    items().forEach(function (it) {
      if (it.k !== 'arrow') return;
      var P = endPts(it), g = el('g', { 'data-id': it.id, 'class': 'bw-it k-arrow' + (S.sel === it.id ? ' sel' : '') }, arrowsG);
      var d = 'M' + r1(P[0].x) + ' ' + r1(P[0].y) + ' L' + r1(P[1].x) + ' ' + r1(P[1].y);
      el('path', { d: d, 'class': 'bw-hit' }, g);
      var head = it.head || 'arrow', ln = el('path', { d: d, 'class': 'bw-arr' + (it.dash ? ' dash' : ''), style: 'stroke:' + col(it.c) + ';stroke-width:' + (it.w || 2.5) }, g);
      if (head === 'arrow' || head === 'tri') ln.setAttribute('marker-end', marker(head, it.c));
      if (head === 'dia' || head === 'odia') ln.setAttribute('marker-start', marker(head, it.c));
      if (head === 'both') { ln.setAttribute('marker-end', marker('arrow', it.c)); ln.setAttribute('marker-start', marker('arrow', it.c)); }
      if (it.lbl) {
        var t = el('text', { x: r1((P[0].x + P[1].x) / 2), y: r1((P[0].y + P[1].y) / 2 - 8), 'class': 'bw-lbl', style: 'fill:' + txtCol(it.c) }, g);
        t.textContent = it.lbl;
      }
      if (S.sel === it.id) {
        el('circle', { cx: P[0].x, cy: P[0].y, r: 7, 'class': 'bw-end', 'data-end': 'a' }, g);
        el('circle', { cx: P[1].x, cy: P[1].y, r: 7, 'class': 'bw-end', 'data-end': 'b' }, g);
      }
    });
    void R;
  }

  /* ---------------------------------------------------------------- barres */
  function renderChrome() {
    var d = doc();
    // sélecteur de brouillons
    var keys = Object.keys(DB).sort(function (a, b) { return (DB[b].t || 0) - (DB[a].t || 0); });
    if (keys.indexOf('general') < 0) keys.push('general');
    page.querySelector('.bp-sel').innerHTML = keys.map(function (k) {
      return '<option value="' + esc(k) + '"' + (k === key ? ' selected' : '') + '>' + esc(DB[k] ? DB[k].titre : titleFor(k)) + '</option>';
    }).join('');
    // outils
    page.querySelectorAll('[data-tool]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.tool === S.tool); });
    page.querySelectorAll('[data-col]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.col === S.color); });
    page.querySelectorAll('[data-w]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.w === S.width); });
    svg.setAttribute('class', 'bp-svg t-' + S.tool + (S.linking ? ' linking' : ''));
    // étapes
    var st = page.querySelector('.bp-steps');
    st.querySelector('.bp-sn').innerHTML = 'Étape <b>' + (d.cur + 1) + '</b> / ' + d.steps.length;
    st.querySelector('[data-a="prev"]').disabled = d.cur === 0;
    st.querySelector('[data-a="next"]').disabled = d.cur >= d.steps.length - 1;
    st.querySelector('[data-a="del-step"]').disabled = d.steps.length < 2;
    st.querySelector('[data-a="play"]').textContent = S.playing ? '■ Stop' : '▶ Lire';
    st.querySelector('[data-a="play"]').disabled = d.steps.length < 2;
    st.querySelector('.bp-dots').innerHTML = d.steps.map(function (s, i) { return '<button type="button" class="bp-dot' + (i === d.cur ? ' on' : '') + '" data-a="goto" data-i="' + i + '" title="Étape ' + (i + 1) + '">' + (i + 1) + '</button>'; }).join('');
    var note = page.querySelector('.bp-note');
    if (document.activeElement !== note) note.value = step().note || '';
    page.querySelector('.bp-zoom').textContent = Math.round(view().z * 100) + ' %';
    statusEl.textContent = S.linking ? 'Clique sur l\'objet ou le tableau visé par la flèche (Échap pour annuler).' : '';
    statusEl.hidden = !S.linking;
    page.querySelector('.bp-help').hidden = !S.help;
    page.querySelector('.bp-empty').hidden = items().length > 0;
    renderCtx();
    updUndo();
  }
  function renderCtx() {
    var it = S.sel && byId(S.sel);
    if (!it) { ctxBar.hidden = true; return; }
    var h = '<span class="bp-ctx-t">' + kindName(it) + '</span><span class="bp-cols">' + COLORS.map(function (c) {
      return '<button type="button" class="bp-col" data-setc="' + c + '" style="--c:' + col(c) + '" title="' + COLOR_NAMES[c] + '" aria-pressed="' + ((it.c || (CARD[it.k] && CARD[it.k].col)) === c) + '"></button>';
    }).join('') + '</span>';
    if (it.k === 'arrow') {
      h += '<span class="bp-grp">' + [['arrow', '→', 'Flèche simple'], ['tri', '▷', 'Héritage (triangle vide)'], ['dia', '◆', 'Composition (losange plein)'], ['odia', '◇', 'Agrégation (losange vide)'], ['both', '↔', 'Deux sens'], ['none', '—', 'Sans pointe']].map(function (x) {
        return '<button type="button" class="bp-mini" data-head="' + x[0] + '" title="' + x[2] + '" aria-pressed="' + ((it.head || 'arrow') === x[0]) + '">' + x[1] + '</button>';
      }).join('') + '<button type="button" class="bp-mini" data-c2="dash" title="Pointillés (ex. implémente une interface)" aria-pressed="' + !!it.dash + '">┄</button></span>' +
        '<input class="bp-lbl" data-c2="lbl" value="' + esc(it.lbl || '') + '" placeholder="texte (ex. extends, 1..*)" aria-label="Texte de la flèche">';
    }
    if (it.k === 'text') h += '<span class="bp-grp"><button type="button" class="bp-mini" data-c2="fs-" title="Plus petit">A−</button><button type="button" class="bp-mini" data-c2="fs+" title="Plus grand">A+</button></span>';
    if (it.k === 'pen') h += '<span class="bp-grp">' + [2, 4, 8].map(function (w) { return '<button type="button" class="bp-mini" data-pw="' + w + '" aria-pressed="' + (it.w === w) + '">' + (w === 2 ? 'fin' : w === 4 ? 'moyen' : 'épais') + '</button>'; }).join('') + '</span>';
    h += '<span class="bp-grp"><button type="button" class="bp-mini" data-c2="dup" title="Dupliquer (Ctrl+D)">Dupliquer</button><button type="button" class="bp-mini" data-c2="front" title="Mettre devant">Devant</button><button type="button" class="bp-mini" data-c2="back" title="Mettre derrière">Derrière</button><button type="button" class="bp-mini del" data-c2="del" title="Supprimer (Suppr)">Supprimer</button></span>';
    ctxBar.innerHTML = h; ctxBar.hidden = false;
  }
  function kindName(it) {
    return CARD[it.k] ? CARD[it.k].lab : { pen: 'Trait', box: 'Rectangle', ell: 'Ellipse', zone: 'Zone', text: 'Texte', arrow: 'Flèche' }[it.k] || 'Élément';
  }

  /* ================================================================ ajout d'éléments */
  function visibleCenter() {
    var R = svg.getBoundingClientRect(); return screenToBoard(R.left + R.width / 2, R.top + R.height / 2);
  }
  function freeSpot(w) {
    var c = visibleCenter(), x = c.x - w / 2, y = c.y - 80, l = items(), k = 0;
    while (k < 30 && l.some(function (it) { return it.x != null && Math.abs(it.x - x) < 12 && Math.abs(it.y - y) < 12; })) { x += 26; y += 26; k++; }
    return { x: r1(x), y: r1(y) };
  }
  function addCard(k, extra) {
    snap();
    var C = CARD[k], p = freeSpot(C.w), it = { id: newId(k.charAt(0)), k: k, x: p.x, y: p.y, w: C.w };
    if (k === 'frame') { it.t = items().some(function (x) { return x.k === 'frame'; }) ? 'methode()' : 'main()'; it.rows = it.t === 'main()' ? [] : [['this', 'null']]; }
    if (k === 'obj') { it.t = 'Voiture'; it.rows = [['vitesse', '0']]; }
    if (k === 'arr') { it.t = 'int[]'; it.cells = ['0', '0', '0']; }
    if (k === 'cls') { it.t = 'Voiture'; it.rows = [['nbVoitures', '0']]; }
    if (k === 'out') { it.t = 'Console'; it.txt = ''; }
    if (k === 'code') { it.t = 'Code Java'; it.txt = ''; }
    if (k === 'uml') { it.t = 'Voiture'; it.attrs = '- vitesse : int'; it.meths = '+ demarre() : void'; }
    for (var e in extra) it[e] = extra[e];
    items().push(it); S.sel = it.id; S.tool = 'select';
    touch(); render();
    return it;
  }
  function addTemplate() {
    snap();
    var c = visibleCenter(), x = r1(c.x - 470), y = r1(c.y - 230);
    var l = items();
    l.push({ id: newId('z'), k: 'zone', x: x, y: y, w: 920, h: 110, c: 'purple', txt: 'STATIC (zone des classes)' });
    l.push({ id: newId('z'), k: 'zone', x: x, y: y + 130, w: 380, h: 330, c: 'orange', txt: 'PILE (une boîte par méthode)' });
    l.push({ id: newId('z'), k: 'zone', x: x + 400, y: y + 130, w: 520, h: 330, c: 'blue', txt: 'TAS (les objets créés par new)' });
    l.push({ id: newId('f'), k: 'frame', x: x + 30, y: y + 180, w: 300, t: 'main()', rows: [] });
    l.push({ id: newId('c'), k: 'out', x: x, y: y + 480, w: 380, t: 'Console', txt: '' });
    S.tool = 'select'; touch(); render();
  }

  /* ================================================================ interactions sur le tableau */
  var drag = null;          // { kind, id, sx, sy, dx, dy, ... }
  var swallow = false;      // ignore le clic qui suit une liaison
  var spaceDown = false;

  function isField(t) { return t && t.closest && t.closest('input,textarea,select,button,[contenteditable="true"],.bw-ref'); }

  function onDown(e) {
    if (e.button === 2) return;
    var p = toBoard(e), tool = S.tool;
    if (e.button === 1 || tool === 'hand' || spaceDown) { startPan(e); return; }
    if (S.linking) {
      var tgt = hitItem(p, { noArrow: true, noPen: true, noZone: true });
      if (tgt && (tgt.k === 'obj' || tgt.k === 'arr' || tgt.k === 'uml' || tgt.k === 'box' || tgt.k === 'ell')) {
        snap(); setField(byId(S.linking.id), S.linking.f, '@' + tgt.id); S.linking = null; swallow = true; touch(); render();
      } else if (!isField(e.target)) { S.linking = null; render(); }
      e.preventDefault(); return;
    }
    if (tool === 'select') {
      if (e.target.closest('[data-rs]')) { var g0 = e.target.closest('g[data-id]'), it0 = byId(g0.dataset.id); drag = { kind: 'resize', id: it0.id, sx: p.x, sy: p.y, w: it0.w, h: it0.h || H[it0.id] || 60, snapped: false }; capture(e); return; }
      if (e.target.closest('[data-end]')) { var ga = e.target.closest('g[data-id]'); drag = { kind: 'end', id: ga.dataset.id, end: e.target.getAttribute('data-end'), snapped: false }; capture(e); return; }
      if (isField(e.target)) return;
      var g = e.target.closest('g[data-id]'), it = g ? byId(g.dataset.id) : hitItem(p);
      if (it) {
        if (S.editing && S.editing !== it.id) stopEdit();
        if (S.sel !== it.id) { S.sel = it.id; renderSelOnly(); }
        drag = { kind: 'move', id: it.id, sx: p.x, sy: p.y, dx: 0, dy: 0, snapped: false };
        capture(e); e.preventDefault(); return;
      }
      if (S.editing) stopEdit();
      if (S.sel) { S.sel = null; render(); }
      startPan(e); return;
    }
    if (tool === 'pen') {
      var pen = { id: newId('p'), k: 'pen', pts: [r1(p.x), r1(p.y)], c: S.color, w: S.width };
      drag = { kind: 'pen', it: pen, path: el('path', { d: penPath(pen.pts), 'class': 'bw-pen', style: 'stroke:' + col(pen.c) + ';stroke-width:' + pen.w }, tmpG) };
      capture(e); e.preventDefault(); return;
    }
    if (tool === 'box' || tool === 'ell' || tool === 'zone') {
      drag = { kind: 'shape', sx: p.x, sy: p.y, x: p.x, y: p.y, w: 0, h: 0, shape: el(tool === 'ell' ? 'ellipse' : 'rect', { 'class': 'bw-tmp' }, tmpG) };
      capture(e); e.preventDefault(); return;
    }
    if (tool === 'text') {
      if (isField(e.target)) return;
      snap();
      var t = { id: newId('t'), k: 'text', x: r1(p.x), y: r1(p.y - 14), w: 260, txt: '', c: S.color, fs: 18 };
      items().push(t); S.sel = t.id; S.editing = t.id; S.tool = 'select'; touch(); render();
      e.preventDefault(); return;
    }
    if (tool === 'arrow') {
      var h0 = hitItem(p, { noArrow: true, noPen: true, noZone: true });
      drag = { kind: 'arrow', a: h0 ? { ref: h0.id } : { x: r1(p.x), y: r1(p.y) }, p0: p, line: el('path', { 'class': 'bw-tmp line', 'marker-end': marker('arrow', S.color), style: 'stroke:' + col(S.color) }, tmpG) };
      capture(e); e.preventDefault(); return;
    }
    if (tool === 'eraser') {
      drag = { kind: 'erase', snapped: false };
      eraseAt(p); capture(e); e.preventDefault(); return;
    }
  }
  function capture(e) { try { svg.setPointerCapture(e.pointerId); } catch (x) { /* ignore */ } }
  function startPan(e) { var v = view(); drag = { kind: 'pan', sx: e.clientX, sy: e.clientY, vx: v.x, vy: v.y }; svg.classList.add('panning'); capture(e); e.preventDefault(); }

  var raf = 0;
  function onMove(e) {
    if (!drag) return;
    var p = toBoard(e);
    if (drag.kind === 'pan') {
      var v = view(); v.x = drag.vx + e.clientX - drag.sx; v.y = drag.vy + e.clientY - drag.sy;
      world.setAttribute('transform', 'translate(' + v.x + ',' + v.y + ') scale(' + v.z + ')');
      svg.style.backgroundPosition = v.x + 'px ' + v.y + 'px';
      return;
    }
    if (drag.kind === 'move') {
      drag.dx = p.x - drag.sx; drag.dy = p.y - drag.sy;
      if (!drag.snapped && Math.abs(drag.dx) + Math.abs(drag.dy) > 2 / view().z) { snap(); drag.snapped = true; }
      if (!drag.snapped) return;
      var it = byId(drag.id), g = layer.querySelector('g[data-id="' + drag.id + '"]') || arrowsG.querySelector('g[data-id="' + drag.id + '"]');
      if (it.k === 'pen' || it.k === 'arrow') { if (g) g.setAttribute('transform', 'translate(' + drag.dx + ',' + drag.dy + ')'); }
      else if (g) g.setAttribute('transform', 'translate(' + (it.x + drag.dx) + ',' + (it.y + drag.dy) + ')');
      if (it.k !== 'arrow') queueArrows(); return;
    }
    if (drag.kind === 'resize') {
      if (!drag.snapped) { snap(); drag.snapped = true; }
      var r = byId(drag.id);
      r.w = Math.max(CARD[r.k] ? 170 : 40, r1(drag.w + p.x - drag.sx));
      if (r.h != null) r.h = Math.max(30, r1(drag.h + p.y - drag.sy));
      render(); return;
    }
    if (drag.kind === 'end') {
      if (!drag.snapped) { snap(); drag.snapped = true; }
      var a = byId(drag.id), h = hitItem(p, { noArrow: true, noPen: true, noZone: true });
      a[drag.end] = h ? { ref: h.id } : { x: r1(p.x), y: r1(p.y) };
      queueArrows(); return;
    }
    if (drag.kind === 'pen') {
      var pts = drag.it.pts, lx = pts[pts.length - 2], ly = pts[pts.length - 1];
      if (Math.abs(p.x - lx) + Math.abs(p.y - ly) < 1.5 / view().z) return;
      pts.push(r1(p.x), r1(p.y)); drag.path.setAttribute('d', penPath(pts)); return;
    }
    if (drag.kind === 'shape') {
      var x = Math.min(drag.sx, p.x), y = Math.min(drag.sy, p.y), w = Math.abs(p.x - drag.sx), hh = Math.abs(p.y - drag.sy);
      if (e.shiftKey) { w = hh = Math.max(w, hh); }
      drag.x = x; drag.y = y; drag.w = w; drag.h = hh;
      if (drag.shape.tagName === 'ellipse') { drag.shape.setAttribute('cx', x + w / 2); drag.shape.setAttribute('cy', y + hh / 2); drag.shape.setAttribute('rx', w / 2); drag.shape.setAttribute('ry', hh / 2); }
      else { drag.shape.setAttribute('x', x); drag.shape.setAttribute('y', y); drag.shape.setAttribute('width', w); drag.shape.setAttribute('height', hh); }
      return;
    }
    if (drag.kind === 'arrow') {
      var a0 = drag.a.ref ? center(bbox(byId(drag.a.ref))) : drag.a, ht = hitItem(p, { noArrow: true, noPen: true, noZone: true }), end = p;
      if (ht && ht.id !== drag.a.ref) end = edgeToward(bbox(ht), a0);
      var st = drag.a.ref ? edgeToward(bbox(byId(drag.a.ref)), end) : a0;
      drag.line.setAttribute('d', 'M' + st.x + ' ' + st.y + ' L' + end.x + ' ' + end.y); return;
    }
    if (drag.kind === 'erase') eraseAt(p);
  }
  function queueArrows() { if (raf) return; raf = requestAnimationFrame(function () { raf = 0; drawArrows(); }); }

  function onUp(e) {
    if (!drag) return;
    var d = drag, p = toBoard(e); drag = null;
    svg.classList.remove('panning');
    if (d.kind === 'pan') { touch(); return; }
    if (d.kind === 'move') {
      if (!d.snapped) return;
      var it = byId(d.id);
      if (it.k === 'pen') for (var i = 0; i < it.pts.length; i += 2) { it.pts[i] = r1(it.pts[i] + d.dx); it.pts[i + 1] = r1(it.pts[i + 1] + d.dy); }
      else if (it.k === 'arrow') { ['a', 'b'].forEach(function (k) { if (!it[k].ref) { it[k].x = r1(it[k].x + d.dx); it[k].y = r1(it[k].y + d.dy); } }); }
      else { it.x = r1(it.x + d.dx); it.y = r1(it.y + d.dy); }
      touch(); render(); return;
    }
    if (d.kind === 'resize' || d.kind === 'end') { if (d.snapped) { touch(); render(); } return; }
    if (d.kind === 'pen') {
      tmpG.innerHTML = ''; snap(); items().push(d.it); touch(); render(); return;
    }
    if (d.kind === 'shape') {
      tmpG.innerHTML = '';
      var tool = S.tool, w = d.w, h = d.h, x = d.x, y = d.y;
      if (w < 8 && h < 8) { w = tool === 'zone' ? 360 : tool === 'ell' ? 150 : 170; h = tool === 'zone' ? 260 : tool === 'ell' ? 90 : 70; x = p.x - w / 2; y = p.y - h / 2; }
      snap();
      var s = { id: newId('b'), k: tool, x: r1(x), y: r1(y), w: r1(Math.max(w, 20)), h: r1(Math.max(h, 20)), c: S.color, txt: tool === 'zone' ? 'Zone' : '' };
      items().push(s); S.sel = s.id; S.editing = tool === 'zone' ? null : s.id; S.tool = 'select'; touch(); render(); return;
    }
    if (d.kind === 'arrow') {
      tmpG.innerHTML = '';
      var h2 = hitItem(p, { noArrow: true, noPen: true, noZone: true }), b = h2 ? { ref: h2.id } : { x: r1(p.x), y: r1(p.y) };
      if (b.ref && b.ref === d.a.ref) return;
      if (!b.ref && !d.a.ref && Math.abs(p.x - d.p0.x) + Math.abs(p.y - d.p0.y) < 10) return;
      snap();
      var ar = { id: newId('a'), k: 'arrow', a: d.a, b: b, c: S.color, w: 2.5, head: 'arrow' };
      items().push(ar); S.sel = ar.id; touch(); render(); return;
    }
    if (d.kind === 'erase') { if (d.snapped) { touch(); render(); } }
  }
  function eraseAt(p) {
    var it = hitItem(p); if (!it) return;
    if (!drag.snapped) { snap(); drag.snapped = true; }
    removeItem(it.id); render();
  }
  function removeItem(id) {
    var l = items(), i = l.findIndex(function (x) { return x.id === id; }); if (i < 0) return;
    l.splice(i, 1);
    // les flèches accrochées deviennent libres, les références deviennent null
    for (var j = l.length - 1; j >= 0; j--) {
      var it = l[j];
      if (it.k === 'arrow') ['a', 'b'].forEach(function (k) { if (it[k].ref === id) { l.splice(j, 1); } });
      (it.rows || []).forEach(function (r) { if (r[1] === '@' + id) r[1] = 'null'; });
      if (it.cells) it.cells = it.cells.map(function (c) { return c === '@' + id ? 'null' : c; });
    }
    if (S.sel === id) S.sel = null;
    if (S.editing === id) S.editing = null;
  }
  function renderSelOnly() { render(); }

  function setField(it, f, v) {
    var parts = f.split('.'), o = it;
    for (var i = 0; i < parts.length - 1; i++) o = o[parts[i]];
    o[parts[parts.length - 1]] = v;
  }
  function stopEdit() {
    var id = S.editing; S.editing = null;
    var it = byId(id), n = layer.querySelector('g[data-id="' + id + '"] [contenteditable]');
    if (it && n) it.txt = n.innerText.replace(/\n$/, '');
    if (it && it.k === 'text' && !it.txt.trim()) removeItem(id);
    touch(); render();
  }

  function onWheel(e) {
    e.preventDefault();
    var v = view();
    if (e.ctrlKey || e.metaKey) {
      var R = svg.getBoundingClientRect(), mx = e.clientX - R.left, my = e.clientY - R.top;
      zoomAt(mx, my, Math.exp(-e.deltaY * 0.0022));
    } else { v.x -= e.deltaX; v.y -= e.deltaY; render(); touch(); }
  }
  function zoomAt(mx, my, f) {
    var v = view(), z = Math.min(3, Math.max(0.25, v.z * f));
    v.x = mx - (mx - v.x) * (z / v.z); v.y = my - (my - v.y) * (z / v.z); v.z = z;
    render(); touch();
  }
  function fit() {
    var l = items(), v = view(), R = svg.getBoundingClientRect();
    if (!l.length) { v.x = 40; v.y = 30; v.z = 1; render(); return; }
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    l.forEach(function (it) { var b = bbox(it); x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y); x1 = Math.max(x1, b.x + b.w); y1 = Math.max(y1, b.y + b.h); });
    var z = Math.min(1.5, Math.max(0.25, Math.min((R.width - 80) / (x1 - x0 || 1), (R.height - 80) / (y1 - y0 || 1))));
    v.z = z; v.x = (R.width - (x1 - x0) * z) / 2 - x0 * z; v.y = (R.height - (y1 - y0) * z) / 2 - y0 * z;
    render(); touch();
  }

  /* ================================================================ actions (boutons) */
  function act(a, b) {
    var d = doc();
    switch (a) {
      case 'back': close(); return;
      case 'undo': restore('undo', 'redo'); return;
      case 'redo': restore('redo', 'undo'); return;
      case 'zin': { var R = svg.getBoundingClientRect(); zoomAt(R.width / 2, R.height / 2, 1.2); return; }
      case 'zout': { var R2 = svg.getBoundingClientRect(); zoomAt(R2.width / 2, R2.height / 2, 1 / 1.2); return; }
      case 'zfit': fit(); return;
      case 'help': S.help = !S.help; renderChrome(); return;
      case 'prev': if (d.cur > 0) { stopPlay(); d.cur--; S.sel = null; touch(); render(); } return;
      case 'next': if (d.cur < d.steps.length - 1) { stopPlay(); d.cur++; S.sel = null; touch(); render(); } return;
      case 'goto': stopPlay(); d.cur = +b.dataset.i; S.sel = null; touch(); render(); return;
      case 'new-step': stopPlay(); snap(); var cp = clone(step()); cp.note = ''; d.steps.splice(d.cur + 1, 0, cp); d.cur++; S.sel = null; touch(); render(); toast('Nouvelle étape : modifie le dessin pour montrer la suite.'); return;
      case 'blank-step': stopPlay(); snap(); d.steps.splice(d.cur + 1, 0, emptyStep()); d.cur++; S.sel = null; touch(); render(); return;
      case 'del-step': if (d.steps.length < 2) return; if (!window.confirm('Supprimer l\'étape ' + (d.cur + 1) + ' ?')) return; stopPlay(); snap(); d.steps.splice(d.cur, 1); d.cur = Math.max(0, d.cur - 1); touch(); render(); return;
      case 'play': if (S.playing) stopPlay(); else { if (d.cur >= d.steps.length - 1) d.cur = 0; S.sel = null; render(); S.playing = setInterval(function () { var dd = doc(); if (dd.cur >= dd.steps.length - 1) { stopPlay(); return; } dd.cur++; render(); }, 1600); renderChrome(); } return;
      case 'clear': if (!items().length) return; if (!window.confirm('Effacer tout le dessin de cette étape ?')) return; snap(); step().items = []; S.sel = null; touch(); render(); return;
      case 'new-doc': {
        var n = window.prompt('Nom du nouveau brouillon :', 'Mon brouillon'); if (n == null) return;
        var k = 'b-' + Date.now().toString(36); key = k; doc().titre = n.trim() || 'Brouillon'; S.sel = null; touch(); persist(); render(); setTimeout(fit, 0); return;
      }
      case 'rename': { var t = window.prompt('Nouveau nom :', d.titre); if (t == null) return; d.titre = t.trim() || d.titre; touch(); render(); return; }
      case 'del-doc': {
        if (!window.confirm('Supprimer définitivement le brouillon « ' + d.titre + ' » (toutes ses étapes) ?')) return;
        delete DB[key]; S.undo[key] = []; S.redo[key] = []; key = 'general'; S.sel = null; persist(); render(); return;
      }
      case 'export': {
        var blob = new Blob([JSON.stringify({ app: 'jr-brouillon', v: 2, doc: d }, null, 1)], { type: 'application/json' });
        var a2 = document.createElement('a'); a2.href = URL.createObjectURL(blob); a2.download = (d.titre || 'brouillon').replace(/[^\w\-]+/g, '_') + '.brouillon.json';
        document.body.appendChild(a2); a2.click(); setTimeout(function () { URL.revokeObjectURL(a2.href); a2.remove(); }, 500); return;
      }
      case 'import': page.querySelector('.bp-file').click(); return;
      case 'print': S.sel = null; render(); setTimeout(function () { window.print(); }, 50); return;
      case 'tpl': addTemplate(); return;
      default:
        if (a.indexOf('add-') === 0) addCard(a.slice(4));
    }
  }
  function stopPlay() { if (S.playing) { clearInterval(S.playing); S.playing = null; if (page) renderChrome(); } }
  function toast(msg) {
    if (!page) return;
    var t = page.querySelector('.bp-toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 2600);
  }

  // clics à l'intérieur des blocs (boutons des cartes)
  function cardCmd(c, btn) {
    var g = btn.closest('g[data-id]'), it = g && byId(g.dataset.id); if (!it) return;
    if (c === 'link') { S.linking = { id: it.id, f: btn.dataset.f }; S.sel = null; render(); return; }
    snap();
    if (c === 'unlink') setField(it, btn.dataset.f, 'null');
    else if (c === 'del-row') it.rows.splice(+btn.dataset.j, 1);
    else if (c === 'add-row') it.rows.push(it.k === 'frame' ? ['variable', '0'] : ['attribut', '0']);
    else if (c === 'add-cell') it.cells.push('0');
    else if (c === 'del-cell') it.cells.pop();
    else if (c === 'del-item') removeItem(it.id);
    touch(); render();
  }
  function ctxCmd(btn) {
    var it = S.sel && byId(S.sel); if (!it) return;
    if (btn.dataset.setc) { snap(); it.c = btn.dataset.setc; S.color = it.c; touch(); render(); return; }
    if (btn.dataset.head) { snap(); it.head = btn.dataset.head; touch(); render(); return; }
    if (btn.dataset.pw) { snap(); it.w = +btn.dataset.pw; touch(); render(); return; }
    var c = btn.dataset.c2;
    if (c === 'dash') { snap(); it.dash = !it.dash; }
    else if (c === 'fs+' || c === 'fs-') { snap(); it.fs = Math.max(11, Math.min(64, (it.fs || 18) + (c === 'fs+' ? 4 : -4))); }
    else if (c === 'dup') return duplicate();
    else if (c === 'front' || c === 'back') { snap(); var l = items(), i = l.indexOf(it); l.splice(i, 1); if (c === 'front') l.push(it); else l.unshift(it); }
    else if (c === 'del') { snap(); removeItem(it.id); }
    else return;
    touch(); render();
  }
  function duplicate() {
    var it = S.sel && byId(S.sel); if (!it) return;
    snap();
    var n = clone(it); n.id = newId(it.k.charAt(0));
    if (n.pts) n.pts = n.pts.map(function (v) { return r1(v + 24); });
    else if (n.k === 'arrow') { ['a', 'b'].forEach(function (k) { if (!n[k].ref) { n[k].x += 24; n[k].y += 24; } }); }
    else { n.x += 24; n.y += 24; }
    items().push(n); S.sel = n.id; touch(); render();
  }

  /* ================================================================ import depuis un flow animé */
  function readTrace(demo) {
    var M = { frames: [], heap: [], stat: [], out: '', note: '' };
    function txt(e) { return e ? e.textContent.trim() : ''; }
    function val(vv) {
      if (!vv) return '';
      var r = vv.querySelector('.ref'); if (r) return '@' + r.dataset.ref;
      if (vv.querySelector('.vide')) return '?';
      return txt(vv);
    }
    function rows(box) {
      return Array.prototype.map.call(box.querySelectorAll(':scope > .var:not(.none)'), function (v) { return [txt(v.querySelector('.vn')), val(v.querySelector('.vv'))]; });
    }
    function fname(fr) { var n = fr.querySelector('.frame-n').cloneNode(true); var em = n.querySelector('em'); if (em) em.remove(); return n.textContent.trim(); }
    Array.prototype.slice.call(demo.querySelectorAll('.mem-stack > .frame:not(.empty)')).reverse()
      .forEach(function (fr) { M.frames.push({ n: fname(fr), v: rows(fr) }); });
    demo.querySelectorAll('.mem-static > .frame.cls').forEach(function (fr) { M.stat.push({ n: fname(fr).replace(/^classe\s+/, ''), v: rows(fr) }); });
    demo.querySelectorAll('.mem-heap > .obj').forEach(function (o) {
      var t = o.querySelector('.obj-t').cloneNode(true), sp = t.querySelector('span'); if (sp) sp.remove();
      var cells = o.querySelector('.cells');
      if (cells) M.heap.push({ id: o.dataset.obj, t: t.textContent.trim(), k: 'arr', c: Array.prototype.map.call(cells.querySelectorAll('.cv'), val) });
      else M.heap.push({ id: o.dataset.obj, t: t.textContent.trim(), k: 'obj', f: rows(o) });
    });
    var ob = demo.querySelector('.mem-out .ob');
    if (ob && !ob.querySelector('.wait')) M.out = ob.textContent;
    var title = txt(demo.querySelector('.demo-h b')), stp = txt(demo.querySelector('.step-n'));
    M.note = 'Copié depuis le flow « ' + title + ' »' + (stp ? ' (' + stp + ')' : '') + '. À toi : dessine l\'étape suivante.';
    if (!M.frames.length) M.frames.push({ n: 'main()', v: [] });
    return M;
  }
  function addImportButtons(scope) {
    (scope || document).querySelectorAll('.widget .demo').forEach(function (demo) {
      if (!demo.querySelector('.mem-stack') || demo.querySelector('.bro-import')) return;
      var bar = demo.querySelector('.ctrl-r'); if (!bar) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ib bro-import'; b.textContent = '✎ Brouillon';
      b.title = 'Copier cette étape dans ton brouillon, pour continuer toi-même';
      b.addEventListener('click', function () {
        var from = curHash(); key = from && from !== 'accueil' ? from : 'general';
        var d = doc(), conv = memToItems(readTrace(demo));
        var cur = d.steps[d.cur];
        if (d.steps.length === 1 && !cur.items.length && !cur.note) d.steps[0] = conv; else { d.steps.push(conv); d.cur = d.steps.length - 1; }
        d.view = null; touch(); persist();
        open(from, true);
      });
      bar.insertBefore(b, bar.firstChild);
    });
  }

  /* ================================================================ la page */
  function btn(a, label, title, cls) { return '<button type="button" class="bp-b' + (cls ? ' ' + cls : '') + '" data-a="' + a + '" title="' + esc(title) + '">' + label + '</button>'; }
  function toolBtn(t, icon, label, k) { return '<button type="button" class="bp-tool" data-tool="' + t + '" title="' + label + ' (' + k + ')" aria-label="' + label + '"><span class="ti">' + icon + '</span><span class="tl">' + label + '</span></button>'; }
  var ICON = {
    select: '<svg viewBox="0 0 24 24"><path d="M5 3l13 7-6 1.5L9 18z"/></svg>',
    hand: '<svg viewBox="0 0 24 24"><path d="M8 12V6a1.5 1.5 0 013 0v5V4.5a1.5 1.5 0 013 0V11V6a1.5 1.5 0 013 0v8c0 4-2.5 7-6.5 7S5 19 4 16l-1.5-4a1.4 1.4 0 012.5-1.2L7 14"/></svg>',
    pen: '<svg viewBox="0 0 24 24"><path d="M4 20l3.5-1 11-11-2.5-2.5-11 11zM14.5 6.5l2.5 2.5"/></svg>',
    box: '<svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12" rx="2"/></svg>',
    ell: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="9" ry="6.5"/></svg>',
    zone: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3" stroke-dasharray="3 2.5"/><path d="M6 8h6"/></svg>',
    text: '<svg viewBox="0 0 24 24"><path d="M5 6V4h14v2M12 4v16M9 20h6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24"><path d="M4 20L19 5M11 5h8v8"/></svg>',
    eraser: '<svg viewBox="0 0 24 24"><path d="M8 20h12M4.5 15.5l9-9 6 6-7 7H9z"/></svg>'
  };
  function build() {
    page = document.createElement('section');
    page.className = 'bro-page'; page.hidden = true; page.setAttribute('aria-label', 'Brouillon');
    page.innerHTML =
      '<header class="bp-top">' +
        btn('back', '← Retour', 'Revenir à la page précédente (B ou Échap)', 'back') +
        '<div class="bp-doc"><span class="bp-logo">✎</span><select class="bp-sel" aria-label="Choisir un brouillon"></select>' +
          btn('rename', 'Renommer', 'Renommer ce brouillon', 'sm') + btn('new-doc', '+ Nouveau', 'Créer un nouveau brouillon vide', 'sm') + btn('del-doc', 'Supprimer', 'Supprimer ce brouillon', 'sm del') + '</div>' +
        '<span class="bp-sp"></span>' +
        '<div class="bp-grp2">' + btn('undo', '↶', 'Annuler (Ctrl+Z)', 'ic') + btn('redo', '↷', 'Rétablir (Ctrl+Y)', 'ic') + '</div>' +
        '<div class="bp-grp2">' + btn('zout', '−', 'Dézoomer (−)', 'ic') + '<button type="button" class="bp-b bp-zoom" data-a="zfit" title="Tout voir (0)">100 %</button>' + btn('zin', '+', 'Zoomer (+)', 'ic') + '</div>' +
        '<div class="bp-grp2">' + btn('export', 'Exporter', 'Télécharger ce brouillon (.json)', 'sm') + btn('import', 'Importer', 'Ouvrir un brouillon exporté', 'sm') + btn('print', 'Imprimer', 'Imprimer ou enregistrer en PDF', 'sm') + '</div>' +
        btn('help', '?', 'Aide et raccourcis', 'ic') +
        '<input type="file" class="bp-file" accept=".json,application/json" hidden>' +
      '</header>' +
      '<div class="bp-main">' +
        '<aside class="bp-tools" aria-label="Outils">' +
          toolBtn('select', ICON.select, 'Sélection', 'V') + toolBtn('hand', ICON.hand, 'Main', 'H') + toolBtn('pen', ICON.pen, 'Crayon', 'P') +
          toolBtn('box', ICON.box, 'Rectangle', 'R') + toolBtn('ell', ICON.ell, 'Ellipse', 'O') + toolBtn('zone', ICON.zone, 'Zone', 'Z') +
          toolBtn('text', ICON.text, 'Texte', 'T') + toolBtn('arrow', ICON.arrow, 'Flèche', 'A') + toolBtn('eraser', ICON.eraser, 'Gomme', 'E') +
          '<div class="bp-sep"></div><div class="bp-palette">' + COLORS.map(function (c) { return '<button type="button" class="bp-col" data-col="' + c + '" style="--c:' + col(c) + '" title="' + COLOR_NAMES[c] + '" aria-label="' + COLOR_NAMES[c] + '"></button>'; }).join('') + '</div>' +
          '<div class="bp-widths">' + [2, 3, 6].map(function (w) { return '<button type="button" class="bp-w" data-w="' + w + '" title="Épaisseur du crayon"><i style="height:' + w + 'px"></i></button>'; }).join('') + '</div>' +
        '</aside>' +
        '<div class="bp-stagewrap">' +
          '<div class="bp-add" aria-label="Ajouter un bloc"><span class="bp-add-l">Ajouter :</span>' +
            btn('add-frame', '+ Méthode', 'Une boîte de la pile (un appel de méthode)', 'o') + btn('add-obj', '+ Objet', 'Un objet dans le tas (new)', 'b') +
            btn('add-arr', '+ Tableau', 'Un tableau dans le tas', 'b') + btn('add-cls', '+ Classe static', 'Les attributs static d\'une classe', 'v') +
            btn('add-out', '+ Console', 'Ce que le programme affiche', 'k') + btn('add-code', '+ Code', 'Un bloc de code Java', 'k') +
            btn('add-uml', '+ Classe UML', 'Une classe UML (nom, attributs, méthodes)', 'y') + btn('tpl', 'Modèle Pile / Tas', 'Dessine les zones static, pile et tas + main() + console', 'g') +
            btn('clear', 'Effacer', 'Effacer le dessin de cette étape', 'sm del') +
          '</div>' +
          '<div class="bp-ctx" hidden></div>' +
          '<div class="bp-status" role="status" hidden></div>' +
          '<svg class="bp-svg t-select" tabindex="-1" aria-label="Tableau de dessin"><defs></defs><g class="bp-world"><g class="bp-layer"></g><g class="bp-arrows"></g><g class="bp-tmp"></g></g></svg>' +
          '<div class="bp-empty"><b>Ton tableau est vide.</b> Choisis un outil à gauche (crayon, rectangle, flèche…), ajoute un bloc mémoire au-dessus, ou clique sur <b>Modèle Pile / Tas</b>. Sur un flow animé, le bouton <b>✎ Brouillon</b> copie l\'étape ici.</div>' +
          '<div class="bp-help" hidden>' +
            '<h3>Comment ça marche</h3><ul>' +
            '<li><b>Outils</b> : <kbd>V</kbd> sélection, <kbd>H</kbd> main, <kbd>P</kbd> crayon, <kbd>R</kbd> rectangle, <kbd>O</kbd> ellipse, <kbd>Z</kbd> zone, <kbd>T</kbd> texte, <kbd>A</kbd> flèche, <kbd>E</kbd> gomme.</li>' +
            '<li><b>Déplacer</b> : outil sélection, glisse un élément (ou la poignée ⠿ d\'un bloc). Le coin en bas à droite le redimensionne. <b>Double-clic</b> sur un rectangle ou un texte pour écrire dedans.</li>' +
            '<li><b>Flèche</b> : glisse d\'un élément vers un autre : elle reste accrochée quand tu les déplaces. Sélectionne-la pour choisir sa pointe (héritage ▷, composition ◆, agrégation ◇), les pointillés et un texte.</li>' +
            '<li><b>Blocs mémoire</b> : 🔗 à côté d\'une valeur puis clic sur un objet = une <b>référence</b> (flèche bleue). Un objet que plus rien ne désigne est marqué « GC ».</li>' +
            '<li><b>Étapes</b> : « + Étape » copie le dessin pour montrer la ligne suivante, comme les flows animés. « ▶ Lire » les rejoue.</li>' +
            '<li><b>Vue</b> : molette = défiler, <kbd>Ctrl</kbd> + molette = zoom, glisser le fond = se déplacer (ou <kbd>Espace</kbd> + glisser). <kbd>0</kbd> = tout voir.</li>' +
            '<li><kbd>Ctrl</kbd>+<kbd>Z</kbd> / <kbd>Ctrl</kbd>+<kbd>Y</kbd> annuler / rétablir · <kbd>Suppr</kbd> supprimer · <kbd>Ctrl</kbd>+<kbd>D</kbd> dupliquer · <kbd>Échap</kbd> désélectionner · <kbd>B</kbd> fermer.</li>' +
            '<li>Tout est enregistré <b>sur cet appareil</b>, un brouillon par page du cours. « Exporter » pour le garder ailleurs.</li></ul>' +
            btn('help', 'Fermer l\'aide', 'Fermer l\'aide', 'sm') + '</div>' +
          '<div class="bp-toast" hidden></div>' +
        '</div>' +
      '</div>' +
      '<footer class="bp-steps">' +
        btn('prev', '◀', 'Étape précédente', 'ic') + '<span class="bp-sn"></span>' + btn('next', '▶', 'Étape suivante', 'ic') +
        '<div class="bp-dots"></div>' +
        btn('new-step', '+ Étape', 'Copier ce dessin dans une nouvelle étape (pour dessiner la suite)', 'y') +
        btn('blank-step', '+ Vide', 'Nouvelle étape vide', 'sm') + btn('del-step', 'Supprimer l\'étape', 'Supprimer cette étape', 'sm del') + btn('play', '▶ Lire', 'Rejouer les étapes', 'sm') +
        '<textarea class="bp-note" rows="1" placeholder="Ce qui se passe à cette étape, avec tes mots…" aria-label="Note de l\'étape"></textarea>' +
      '</footer>';
    document.body.appendChild(page);
    svg = page.querySelector('.bp-svg'); world = svg.querySelector('.bp-world'); layer = svg.querySelector('.bp-layer');
    arrowsG = svg.querySelector('.bp-arrows'); tmpG = svg.querySelector('.bp-tmp');
    ctxBar = page.querySelector('.bp-ctx'); statusEl = page.querySelector('.bp-status');

    page.addEventListener('click', function (e) {
      var t = e.target;
      if (swallow) { swallow = false; if (svg.contains(t)) return; }
      var c = t.closest('[data-c]'); if (c && svg.contains(c)) { cardCmd(c.dataset.c, c); return; }
      var a = t.closest('[data-a]'); if (a && !a.disabled) { act(a.dataset.a, a); return; }
      var tb = t.closest('[data-tool]'); if (tb) { setTool(tb.dataset.tool); return; }
      var cb = t.closest('[data-col]'); if (cb) { S.color = cb.dataset.col; var s = S.sel && byId(S.sel); if (s) { snap(); s.c = S.color; touch(); render(); } else renderChrome(); return; }
      var wb = t.closest('[data-w]'); if (wb) { S.width = +wb.dataset.w; renderChrome(); return; }
      if (ctxBar.contains(t)) { var cc = t.closest('button'); if (cc) ctxCmd(cc); }
    });
    page.addEventListener('dblclick', function (e) {
      if (S.tool !== 'select') return;
      var g = e.target.closest && e.target.closest('g[data-id]'); if (!g) return;
      var it = byId(g.dataset.id);
      if (it && (it.k === 'box' || it.k === 'ell' || it.k === 'zone' || it.k === 'text')) { snap(); S.sel = it.id; S.editing = it.id; render(); }
    });
    // saisie dans les blocs : on modifie les données sans tout redessiner
    var editSnap = null;
    page.addEventListener('focusin', function (e) { editSnap = null; void e; });
    page.addEventListener('input', function (e) {
      var t = e.target;
      if (t.classList.contains('bp-note')) { if (editSnap !== 'note') { snap(); editSnap = 'note'; } step().note = t.value; touch(); return; }
      if (t.dataset.c2 === 'lbl') { var it0 = byId(S.sel); if (it0) { if (editSnap !== 'lbl') { snap(); editSnap = 'lbl'; } it0.lbl = t.value; touch(); queueArrows(); } return; }
      var g = t.closest && t.closest('g[data-id]'), f = t.dataset && t.dataset.f; if (!g || !f) return;
      var it = byId(g.dataset.id); if (!it) return;
      if (editSnap !== it.id + f) { snap(); editSnap = it.id + f; }
      if (t.isContentEditable) { it.txt = t.innerText; } else setField(it, f, t.value);
      if (t.tagName === 'TEXTAREA') t.rows = Math.max(it.k === 'code' ? 3 : 2, t.value.split('\n').length);
      touch();
      requestAnimationFrame(function () { measure(); drawArrows(); });
    });
    page.addEventListener('change', function (e) {
      if (e.target.classList.contains('bp-sel')) { switchDoc(e.target.value); return; }
      if (e.target.classList.contains('bp-file')) { importFile(e.target.files[0]); e.target.value = ''; return; }
      if (e.target.dataset && e.target.dataset.f && /^(rows|cells)/.test(e.target.dataset.f)) render();
    });
    page.addEventListener('focusout', function (e) {
      if (S.editing && e.target.isContentEditable) setTimeout(function () { if (S.editing && !(document.activeElement && document.activeElement.isContentEditable)) stopEdit(); }, 0);
    });
    svg.addEventListener('pointerdown', onDown);
    svg.addEventListener('pointermove', onMove);
    svg.addEventListener('pointerup', onUp);
    svg.addEventListener('pointercancel', onUp);
    svg.addEventListener('wheel', onWheel, { passive: false });
    svg.addEventListener('contextmenu', function (e) { if (S.tool !== 'select') e.preventDefault(); });
    window.addEventListener('resize', function () { if (!page.hidden) drawArrows(); });
  }
  function setTool(t) {
    if (S.editing) stopEdit();
    S.tool = t; S.linking = null; if (t !== 'select') S.sel = null; render();
  }
  function switchDoc(k) { stopPlay(); key = k; S.sel = null; S.editing = null; S.linking = null; doc(); render(); if (!DB[k].view) setTimeout(fit, 0); }
  function importFile(file) {
    if (!file) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var o = JSON.parse(r.result), d = o && o.doc ? o.doc : o;
        if (!d || !d.steps) throw new Error('format');
        d = migrate(d); var k = 'b-' + Date.now().toString(36);
        DB[k] = d; d.titre = (d.titre || 'Brouillon') + ' (importé)'; d.t = Date.now(); key = k; persist(); render(); setTimeout(fit, 0);
        toast('Brouillon importé.');
      } catch (e) { toast('Ce fichier n\'est pas un brouillon exporté.'); }
    };
    r.readAsText(file);
  }

  /* ================================================================ ouverture / fermeture */
  var lastFrom = null;
  function curHash() { return decodeURIComponent(location.hash.slice(1)) || 'accueil'; }
  function open(from, force) {
    from = from || curHash();
    if (from !== 'brouillon') { lastFrom = from; try { sessionStorage.setItem('jr-bro-from', from); } catch (e) { /* ignore */ } }
    if (!force) key = from && from !== 'accueil' && from !== 'brouillon' ? from : 'general';
    if (curHash() === 'brouillon') show(); else location.hash = 'brouillon';
  }
  function close() {
    var f = lastFrom; try { f = f || sessionStorage.getItem('jr-bro-from'); } catch (e) { /* ignore */ }
    location.hash = f && f !== 'brouillon' ? f : 'accueil';
  }
  function show() {
    if (!page) build();
    if (!lastFrom) { try { lastFrom = sessionStorage.getItem('jr-bro-from'); } catch (e) { /* ignore */ } }
    page.hidden = false;
    document.documentElement.classList.add('bro-open');
    var bt = document.getElementById('bro-btn'); if (bt) bt.setAttribute('aria-pressed', 'true');
    document.title = 'Brouillon · Java S5';
    doc();
    var needFit = !doc().view;
    render();
    if (needFit) setTimeout(fit, 30);
    setTimeout(function () { measure(); drawArrows(); }, 60);   // polices chargées
  }
  function hide() {
    stopPlay();
    if (S.editing) stopEdit();
    if (page) page.hidden = true;
    document.documentElement.classList.remove('bro-open');
    var bt = document.getElementById('bro-btn'); if (bt) bt.setAttribute('aria-pressed', 'false');
    persist();
  }
  function isOpen() { return page && !page.hidden; }

  /* ================================================================ clavier */
  document.addEventListener('keydown', function (e) {
    var ae = document.activeElement || {}, tag = ae.tagName || '';
    var typing = /input|textarea|select/i.test(tag) || ae.isContentEditable;
    if (!isOpen()) {
      if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'b' || e.key === 'B')) { e.preventDefault(); open(); }
      return;
    }
    e.stopPropagation();
    if (e.key === 'Escape') {
      if (typing) { ae.blur(); if (S.editing) stopEdit(); return; }
      if (S.linking) { S.linking = null; render(); return; }
      if (S.help) { S.help = false; renderChrome(); return; }
      if (S.sel) { S.sel = null; render(); return; }
      if (S.tool !== 'select') { setTool('select'); return; }
      close(); return;
    }
    if (typing) return;
    var mod = e.ctrlKey || e.metaKey;
    if (mod && (e.key === 'z' || e.key === 'Z')) { e.preventDefault(); if (e.shiftKey) restore('redo', 'undo'); else restore('undo', 'redo'); return; }
    if (mod && (e.key === 'y' || e.key === 'Y')) { e.preventDefault(); restore('redo', 'undo'); return; }
    if (mod && (e.key === 'd' || e.key === 'D')) { e.preventDefault(); duplicate(); return; }
    if (mod || e.altKey) return;
    if ((e.key === 'Delete' || e.key === 'Backspace') && S.sel) { e.preventDefault(); snap(); removeItem(S.sel); touch(); render(); return; }
    if (e.key === ' ') { spaceDown = true; svg.classList.add('space'); e.preventDefault(); return; }
    var map = { v: 'select', h: 'hand', p: 'pen', r: 'box', o: 'ell', z: 'zone', t: 'text', a: 'arrow', e: 'eraser' };
    var k = e.key.toLowerCase();
    if (map[k]) { e.preventDefault(); setTool(map[k]); return; }
    if (k === 'b') { e.preventDefault(); close(); return; }
    if (e.key === '+' || e.key === '=') { act('zin'); return; }
    if (e.key === '-') { act('zout'); return; }
    if (e.key === '0') { fit(); return; }
    if (e.key === '?') { act('help'); return; }
    if (e.key === 'ArrowLeft') { act('prev'); return; }
    if (e.key === 'ArrowRight') { act('next'); return; }
  }, true);
  document.addEventListener('keyup', function (e) { if (e.key === ' ') { spaceDown = false; if (svg) svg.classList.remove('space'); } });

  /* ================================================================ branchements */
  function topButton() {
    var bar = document.querySelector('.top-actions');
    if (!bar || document.getElementById('bro-btn')) return;
    var b = document.createElement('button');
    b.id = 'bro-btn'; b.type = 'button'; b.className = 'btn sm bro-top'; b.setAttribute('aria-pressed', 'false');
    b.title = 'Brouillon : une page pour dessiner librement (touche B)';
    b.innerHTML = '<span aria-hidden="true">✎</span><span class="bro-txt"> Brouillon</span>'; b.setAttribute('aria-label', 'Brouillon');
    b.addEventListener('click', function () { if (isOpen()) close(); else open(); });
    var q = document.getElementById('quiz-btn');
    bar.insertBefore(b, q || bar.firstChild);
  }
  window.addEventListener('hashchange', function () {
    if (curHash() === 'brouillon') show(); else if (isOpen()) hide();
    addImportButtons();
    setTimeout(function () { addImportButtons(); }, 60);
  });
  window.addEventListener('beforeunload', persist);
  function init() {
    topButton();
    addImportButtons();
    var content = document.getElementById('content');
    if (content && 'MutationObserver' in window) new MutationObserver(function () { addImportButtons(content); }).observe(content, { childList: true, subtree: true });
    if (curHash() === 'brouillon') show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  window.JRBrouillon = {
    open: function () { open(); }, close: close, show: show, hide: hide, isOpen: isOpen,
    _test: { DB: function () { return DB; }, items: items, addCard: addCard, addTemplate: addTemplate, render: render, setTool: setTool, fit: fit, doc: doc, sel: function (id) { S.sel = id; render(); } }
  };
})();
