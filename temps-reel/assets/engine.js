/* =====================================================================
   Moteur des schémas animés — partagé par toutes les pages
   API : window.PTR = { Demo, Gantt, DLGraph, Quiz, Flashcards, store, esc }
   ===================================================================== */
(function () {
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const store = {
  get(k, d) { try { const v = localStorage.getItem('ptr:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ptr:' + k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const raf2 = fn => requestAnimationFrame(() => requestAnimationFrame(fn));
const slug = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);

const S = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
const ICON = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.8v14.4a1 1 0 0 0 1.5.86l11.6-7.2a1 1 0 0 0 0-1.72L8.5 3.94A1 1 0 0 0 7 4.8z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4.2" height="15" rx="1"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1"/></svg>',
  prev: '<svg viewBox="0 0 24 24" ' + S + '><path d="M15 18l-6-6 6-6"/></svg>',
  next: '<svg viewBox="0 0 24 24" ' + S + '><path d="M9 18l6-6-6-6"/></svg>',
  reset: '<svg viewBox="0 0 24 24" ' + S + '><path d="M3 12a9 9 0 1 0 2.6-6.4"/><path d="M3 4v5h5"/></svg>',
  full: '<svg viewBox="0 0 24 24" ' + S + '><path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3"/></svg>',
  copy: '<svg viewBox="0 0 24 24" ' + S + '><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/></svg>',
  check: '<svg viewBox="0 0 24 24" ' + S + '><path d="M5 13l4 4L19 7"/></svg>',
  flip: '<svg viewBox="0 0 24 24" ' + S + '><path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M20 4v5h-5M4 20v-5h5"/></svg>'
};

/* ---------------- Thème ---------------- */
function initTheme() {
  $$('[data-theme-toggle]').forEach(b => b.addEventListener('click', () => {
    const r = document.documentElement;
    const cur = r.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    r.dataset.theme = cur === 'dark' ? 'light' : 'dark';
    store.set('theme', r.dataset.theme);
    try { localStorage.setItem('jr-theme', r.dataset.theme); } catch (e) { /* stockage indisponible */ }
  }));
}

/* ---------------- Barre de lecture ---------------- */
function initReadbar() {
  const bar = $('.readbar i'); if (!bar) return;
  let ticking = false;
  const f = () => {
    const h = document.documentElement;
    bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, h.scrollTop / ((h.scrollHeight - h.clientHeight) || 1))) + ')';
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(f); } }, { passive: true });
  f();
}

/* ---------------- Tiroir mobile ---------------- */
function initDrawer() {
  $$('[data-drawer]').forEach(b => b.addEventListener('click', () => document.body.classList.toggle('drawer')));
  const ov = $('.overlay'); if (ov) ov.addEventListener('click', () => document.body.classList.remove('drawer'));
  addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('drawer'); });
  $$('.nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('drawer')));
}

/* ---------------- Rail droit : « Dans cette section » ---------------- */
let railIO = null;
function updateRail(section) {
  const ul = $('#rail-toc'); if (!ul || !section) return;
  const items = $$('.h3, figure.demo, [data-rail]', section).map(el => {
    const isDemo = el.matches('figure.demo') || el.hasAttribute('data-rail');
    let label = el.dataset.rail;
    if (!label && isDemo) label = (($('.demo-h .dt>b', el) || {}).textContent || 'Schéma');
    if (!label) { const c = el.cloneNode(true); $$('.sn', c).forEach(x => x.remove()); label = c.textContent; }
    if (!el.id) el.id = slug(section.id + '-' + label);
    return { el, label: label.trim(), isDemo };
  });
  const title = ($('h2', section) || {}).textContent || '';
  const tEl = $('#rail-sec'); if (tEl) tEl.textContent = title;
  ul.innerHTML = items.length ? items.map(it => '<li><a href="#' + it.el.id + '" class="' + (it.isDemo ? 'is-demo' : '') + '">' + esc(it.label) + '</a></li>').join('')
    : '<li><a href="#' + section.id + '">' + esc(title) + '</a></li>';
  if (railIO) railIO.disconnect();
  if (!('IntersectionObserver' in window)) return;
  const links = $$('a', ul);
  railIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-25% 0px -60% 0px' });
  items.forEach(it => railIO.observe(it.el));
}

/* ---------------- Sommaire : section active + sections vues ---------------- */
function initToc() {
  const page = document.body.dataset.page;
  const links = $$('.toc a[href^="#"]');
  if (!links.length) return;
  const map = new Map();
  links.forEach(a => { const s = document.getElementById(a.getAttribute('href').slice(1)); if (s) map.set(s, a); });
  const seen = new Set(page ? store.get('seen:' + page, []) : []);
  if (page) store.set('total:' + page, map.size);
  const mark = () => {
    links.forEach(a => a.classList.toggle('seen', seen.has(a.getAttribute('href').slice(1))));
    const n = [...map.keys()].filter(s => seen.has(s.id)).length, pct = (100 * n / map.size) + '%';
    $$('.nav-prog i, .rail-card .bar i').forEach(i => { i.style.width = pct; });
    $$('[data-seen]').forEach(e => { e.textContent = n; });
    $$('[data-total]').forEach(e => { e.textContent = map.size; });
  };
  mark();
  const first = map.keys().next().value;
  updateRail(first);
  if (!('IntersectionObserver' in window)) return;
  let current = first;
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      const a = map.get(e.target);
      links.forEach(x => x.classList.toggle('active', x === a));
      if (current !== e.target) { current = e.target; updateRail(e.target); }
      if (page && !seen.has(e.target.id)) { seen.add(e.target.id); store.set('seen:' + page, [...seen]); }
      mark();
      if (a && a.scrollIntoView && document.body.classList.contains('drawer') === false) {
        const nav = a.closest('.nav'); if (nav) { const r = a.getBoundingClientRect(), nr = nav.getBoundingClientRect(); if (r.top < nr.top + 60 || r.bottom > nr.bottom - 40) nav.scrollTop += r.top - nr.top - nr.height / 3; }
      }
    });
  }, { rootMargin: '-30% 0px -62% 0px' });
  map.forEach((a, s) => io.observe(s));
}

/* ---------------- Apparition au défilement ---------------- */
function initReveal() {
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window) || reduce) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -5% 0px' });
  els.forEach(e => io.observe(e));
}

/* ---------------- Quiz : score dans le rail ---------------- */
function initScores() {
  $$('[data-best]').forEach(el => {
    const k = el.dataset.best, b = store.get('quiz:' + k, null);
    el.textContent = b == null ? '—' : b + ' / ' + (el.dataset.of || '?');
  });
}

/* ---------------- Coloration syntaxique C ----------------
   <pre class="code" data-title="..."> contient du code brut.
   Un marqueur ⟦cle⟧ en fin de ligne donne data-k="cle" à la ligne. */
const KW = /^(int|void|return|if|else|while|for|struct|const|break|continue|unsigned|long|char|static|sizeof|do|switch|case|default)$/;
const RE = /(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*")|(^\s*#\s*\w+.*$)|\b(pthread_\w+_t|pthread_t|sem_t|atomic_int|size_t|timespec)\b|\b([A-Za-z_]\w*)\b(?=\s*\()|\b([A-Z][A-Z0-9_]{2,})\b|\b(\d+)\b|\b([A-Za-z_]\w*)\b/g;
function hlLine(src) {
  let out = '', last = 0, m;
  RE.lastIndex = 0;
  while ((m = RE.exec(src))) {
    out += esc(src.slice(last, m.index));
    const t = esc(m[0]);
    let cls = '';
    if (m[1]) cls = 'c'; else if (m[2]) cls = 's'; else if (m[3]) cls = 'p'; else if (m[4]) cls = 't';
    else if (m[5]) cls = KW.test(m[5]) ? 'k' : 'f';
    else if (m[6]) cls = 'm'; else if (m[7]) cls = 'n';
    else if (m[8]) cls = KW.test(m[8]) ? 'k' : (m[8] === 'NULL' ? 'm' : '');
    out += cls ? '<span class="tk-' + cls + '">' + t + '</span>' : t;
    last = RE.lastIndex;
    if (!m[0].length) RE.lastIndex++;
  }
  return out + esc(src.slice(last));
}
function copyText(txt, btn) {
  const done = () => { const o = btn.innerHTML; btn.innerHTML = ICON.check + '<span>Copié</span>'; setTimeout(() => { btn.innerHTML = o; }, 1400); };
  const fb = () => {
    const ta = document.createElement('textarea'); ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* copie impossible */ }
    ta.remove();
  };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fb); else fb();
}
function initCode(root) {
  $$('pre.code', root || document).forEach(pre => {
    if (pre.dataset.done) return;
    pre.dataset.done = '1';
    let lines = pre.textContent.replace(/^\n+/, '').replace(/\s+$/, '').split('\n');
    const ind = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
    lines = lines.map(l => l.slice(ind));
    const plain = [];
    const html = lines.map(l => {
      let k = '';
      l = l.replace(/\s*⟦([\w-]+)⟧\s*$/, (_, key) => { k = key; return ''; });
      plain.push(l);
      return '<span class="l"' + (k ? ' data-k="' + k + '"' : '') + '>' + (hlLine(l) || ' ') + '</span>';
    }).join('');
    pre._plain = plain.join('\n');
    pre.innerHTML = '<div class="code-bar"><span>' + esc(pre.dataset.title || 'C') + '</span>' +
      '<button class="copy" type="button" aria-label="Copier le code">' + ICON.copy + '<span>Copier</span></button></div>' +
      '<div class="code-body">' + html + '</div>';
    const btn = $('.copy', pre);
    btn.addEventListener('click', () => copyText(pre._plain, btn));
  });
}

/* ---------------- Atelier pas-à-pas ----------------
   Étape (cumulatif sauf mention) :
     pos {jeton:[x%,y%]} · st {jeton:'run'|'wait'|'blocked'|'sleep'|'woken'|'paused'|'done'|'bug'}
     lab {jeton:'texte'} (étape seule) · v {cle:texte} · show {cle:bool} · c {cle:'etat'}
     hl ['cle'] (étape seule) · out ['ligne'] ('!' erreur, '#' note, '+' succès, '$' commande)
     cursor true · txt 'html'
   La disposition est construite automatiquement : schéma + commandes à gauche,
   étape + onglets (les enfants de .extras) à droite. */
const LABELS = { run: 'actif', wait: 'attend', blocked: 'bloqué', done: 'terminé', woken: 'réveillé', paused: 'en pause', bug: 'erreur', sleep: 'sleep', idle: '' };
let hovered = null;
function Demo(id, steps, opt) {
  opt = opt || {};
  const root = document.getElementById(id);
  if (!root) { console.warn('Schéma introuvable :', id); return null; }
  if (opt.scenarios) steps = opt.scenarios[0].steps;
  const body = $('.demo-body', root), stage = $('.stage', root);
  root.tabIndex = 0;
  root.setAttribute('aria-label', (($('.demo-h b', root) || {}).textContent || 'Schéma') + ' — flèches gauche/droite pour naviguer, Espace pour lire');

  /* --- construction de la disposition --- */
  const paneEls = [];
  $$('.extras', root).forEach(x => { [...x.children].forEach(c => paneEls.push(c)); x.remove(); });
  const canvas = document.createElement('div'); canvas.className = 'demo-canvas';
  stage.before(canvas); canvas.appendChild(stage);
  const ctrl = document.createElement('div'); ctrl.className = 'ctrl';
  ctrl.innerHTML = '<div class="ctrl-l">' +
      '<button class="ib" type="button" data-a="reset" title="Recommencer" aria-label="Recommencer">' + ICON.reset + '</button>' +
      '<button class="ib" type="button" data-a="prev" title="Étape précédente (←)" aria-label="Étape précédente">' + ICON.prev + '</button>' +
      '<button class="ib play" type="button" data-a="play" title="Lecture / pause (Espace)">' + ICON.play + '<span>Lecture</span></button>' +
      '<button class="ib" type="button" data-a="next" title="Étape suivante (→)" aria-label="Étape suivante">' + ICON.next + '</button>' +
    '</div><div class="ctrl-r">' +
      '<button class="ib sp" type="button" data-a="speed" title="Vitesse de lecture">1×</button>' +
      '<button class="ib" type="button" data-a="full" title="Plein écran" aria-label="Plein écran">' + ICON.full + '</button></div>';
  canvas.appendChild(ctrl);
  const panel = document.createElement('div'); panel.className = 'demo-panel';
  const listMode = !paneEls.length;
  panel.innerHTML = '<div class="panel-in"><div class="step-head' + (listMode ? ' sep' : '') + '"><span class="step-n"></span>' + (listMode ? '' : '<div class="stepper" role="group" aria-label="Étapes"></div>') + '</div>' +
    '<div class="cap-t' + (listMode ? ' sr-only' : '') + '" aria-live="polite"></div>' +
    (listMode ? '<ol class="steplist"></ol>' : '<div class="ptabs" role="tablist"></div><div class="panes"></div>') + '</div>';
  body.appendChild(panel);

  const cap = $('.cap-t', panel), stepN = $('.step-n', panel), stepper = $('.stepper', panel) || $('.steplist', panel);
  const playBtn = $('[data-a=play]', ctrl), spBtn = $('[data-a=speed]', ctrl);
  const panesEl = $('.panes', panel), tabsEl = $('.ptabs', panel);
  const panes = [], tabs = [];
  let follow = true, curTab = 0;
  if (paneEls.length) {
    paneEls.forEach((el, k) => {
      const label = el.dataset.tab || (el.matches('pre.code') ? (el.dataset.title || 'Code') : el.matches('.console') ? 'Terminal' : el.matches('.tw') ? 'Tableau' : 'Détails');
      const p = document.createElement('div'); p.className = 'pane' + (k === 0 ? ' on' : ''); p.setAttribute('role', 'tabpanel');
      if (!el.matches('pre.code,.console')) p.classList.add('pane-light-wrap');
      p.appendChild(el); panesEl.appendChild(p); panes.push(p);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'pt' + (k === 0 ? ' on' : ''); b.setAttribute('role', 'tab'); b.textContent = label;
      b.addEventListener('click', () => { follow = false; followIn.checked = false; showTab(k); });
      tabsEl.appendChild(b); tabs.push(b);
    });
    if (panes.some(p => !p.querySelector('pre.code,.console'))) panesEl.style.background = 'var(--surface)';
    const tools = document.createElement('div'); tools.className = 'tools';
    tools.innerHTML = '<label class="follow" title="Basculer automatiquement vers le code exécuté"><input type="checkbox" checked> suivre</label>' +
      '<button class="copy" type="button" aria-label="Copier le code de l’onglet">' + ICON.copy + '</button>';
    tabsEl.appendChild(tools);
    var followIn = $('input', tools);
    followIn.addEventListener('change', () => { follow = followIn.checked; if (follow) autoFollow(true); });
    $('.copy', tools).addEventListener('click', e => {
      const pre = $('pre.code', panes[curTab]);
      const txt = pre ? pre._plain : (panes[curTab].innerText || '');
      copyText(txt, e.currentTarget);
    });
  }
  function showTab(k) {
    curTab = k;
    panes.forEach((p, j) => p.classList.toggle('on', j === k));
    tabs.forEach((b, j) => b.classList.toggle('on', j === k));
    scrollToHl(true);
  }
  function scrollToHl(instant) {
    if (!panesEl) return;
    const p = panes[curTab]; if (!p) return;
    const l = $('.l.hl, tr.hl, .con-b > div:last-child', p);
    if (!l) { if (instant) panesEl.scrollTop = 0; return; }
    const top = l.getBoundingClientRect().top - panesEl.getBoundingClientRect().top + panesEl.scrollTop;
    const vis = top > panesEl.scrollTop + 10 && top < panesEl.scrollTop + panesEl.clientHeight - 30;
    if (!vis) panesEl.scrollTo({ top: Math.max(0, top - panesEl.clientHeight / 3), behavior: instant || reduce ? 'auto' : 'smooth' });
    const con = $('.con-b', p); if (con) panesEl.scrollTop = panesEl.scrollHeight;
  }
  function autoFollow(force) {
    if (!panes.length) return;
    const act = panes.map(p => !!$('.l.hl, tr.hl', p));
    const fresh = panes.map(p => !!$('.con-b .new', p));
    tabs.forEach((b, k) => b.classList.toggle('act', (act[k] || fresh[k]) && k !== curTab));
    if (!follow) return;
    if (act[curTab] && !force) { scrollToHl(); return; }
    let k = act.indexOf(true);
    if (k < 0) k = fresh.indexOf(true);
    if (k >= 0 && k !== curTab) { showTab(k); tabs.forEach((b, j) => b.classList.toggle('act', (act[j] || fresh[j]) && j !== curTab)); }
    else scrollToHl();
  }

  const SPEEDS = [1, 1.5, 2, 0.5];
  let i = 0, timer = null, first = true, speed = 1;
  function buildStepper() {
    stepper.innerHTML = '';
    steps.forEach((s, k) => {
      const b = document.createElement(listMode ? 'li' : 'button');
      if (listMode) { b.innerHTML = '<span class="sn2">' + (k + 1) + '</span><span>' + s.txt + '</span>'; b.tabIndex = -1; }
      else { b.type = 'button'; b.textContent = k + 1; b.setAttribute('aria-label', 'Aller à l’étape ' + (k + 1)); }
      b.addEventListener('click', () => { stop(); go(k); });
      stepper.appendChild(b);
    });
  }
  function stateAt(n) {
    const s = { pos: {}, st: {}, v: {}, show: {}, c: {} }, out = [];
    for (let k = 0; k <= n; k++) {
      const st = steps[k];
      for (const key in s) if (st[key]) Object.assign(s[key], st[key]);
      if (st.out) st.out.forEach(l => out.push([l, k === n]));
    }
    s.out = out;
    return s;
  }
  function render() {
    const s = stateAt(i), step = steps[i], lab = step.lab || {};
    $$('[data-tok]', root).forEach(el => {
      const n = el.dataset.tok, p = s.pos[n];
      if (p) { el.style.left = p[0] + '%'; el.style.top = p[1] + '%'; }
      const st = s.st[n] || 'idle';
      el.dataset.state = st;
      el.dataset.label = lab[n] || LABELS[st] || '';
    });
    $$('[data-v]', root).forEach(el => {
      const k = el.dataset.v; if (!(k in s.v)) return;
      const nv = String(s.v[k]);
      if (el.textContent !== nv) {
        el.textContent = nv;
        if (!first) { el.classList.remove('flash'); void el.getBoundingClientRect(); el.classList.add('flash'); }
      }
    });
    $$('[data-s]', root).forEach(el => el.classList.toggle('hidden', !s.show[el.dataset.s]));
    $$('[data-c]', root).forEach(el => { el.dataset.state = s.c[el.dataset.c] || ''; });
    const hl = step.hl || [];
    $$('[data-k]', root).forEach(el => el.classList.toggle('hl', hl.includes(el.dataset.k)));
    $$('[data-console] .con-b', root).forEach(con => {
      con.innerHTML = s.out.map(([l, isNew]) => {
        const c = l[0], cls = c === '!' ? 'err' : c === '#' ? 'dim' : c === '+' ? 'okl' : c === '$' ? 'prompt' : '';
        const txt = '!#+$'.includes(c) ? (c === '$' ? '$ ' : '') + l.slice(1) : l;
        return '<div class="' + cls + (isNew && !first ? ' new' : '') + '">' + esc(txt) + '</div>';
      }).join('') + (step.cursor ? '<div class="cur"></div>' : '');
      con.scrollTop = con.scrollHeight;
    });
    stepN.textContent = 'Étape ' + String(i + 1).padStart(2, '0') + ' / ' + String(steps.length).padStart(2, '0');
    cap.innerHTML = step.txt;
    if (!first) { cap.classList.remove('swap'); void cap.offsetWidth; cap.classList.add('swap'); }
    [...stepper.children].forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
    if (listMode) {
      const li = stepper.children[i];
      if (li) { const t = li.offsetTop - stepper.offsetTop; if (t < stepper.scrollTop || t + li.offsetHeight > stepper.scrollTop + stepper.clientHeight) stepper.scrollTo({ top: Math.max(0, t - 12), behavior: first || reduce ? 'auto' : 'smooth' }); }
    }
    $('[data-a=prev]', ctrl).disabled = i === 0;
    $('[data-a=next]', ctrl).disabled = i === steps.length - 1;
    if (opt.onRender) opt.onRender(i, root, step);
    autoFollow(first);
    if (timer) { root.classList.remove('playing'); void root.offsetWidth; root.classList.add('playing'); }
  }
  function go(n) { i = Math.max(0, Math.min(steps.length - 1, n)); render(); }
  const dur = () => (opt.speed || 3800) / speed;
  function stop() { clearTimeout(timer); timer = null; root.classList.remove('playing'); playBtn.innerHTML = ICON.play + '<span>Lecture</span>'; }
  function tick() { timer = setTimeout(() => { go(i + 1); if (i >= steps.length - 1) { stop(); return; } tick(); }, dur()); }
  function play() {
    if (timer) { stop(); return; }
    if (i === steps.length - 1) go(0);
    root.style.setProperty('--dur', dur() + 'ms');
    playBtn.innerHTML = ICON.pause + '<span>Pause</span>';
    tick();
    root.classList.remove('playing'); void root.offsetWidth; root.classList.add('playing');
  }
  function setSpeed() {
    speed = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    spBtn.textContent = speed + '×';
    root.style.setProperty('--dur', dur() + 'ms');
    if (timer) { clearTimeout(timer); tick(); root.classList.remove('playing'); void root.offsetWidth; root.classList.add('playing'); }
  }
  function full() {
    if (document.fullscreenElement === root) { if (document.exitFullscreen) document.exitFullscreen(); return; }
    if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
  }
  ctrl.addEventListener('click', e => {
    const a = e.target.closest('[data-a]'); if (!a) return;
    const act = a.dataset.a;
    if (act === 'play') return play();
    if (act === 'speed') return setSpeed();
    if (act === 'full') return full();
    stop();
    if (act === 'next') go(i + 1); else if (act === 'prev') go(i - 1); else if (act === 'reset') go(0);
  });
  const ctl = {
    key(e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); stop(); go(i + 1); return true; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stop(); go(i - 1); return true; }
      if (e.key === ' ' && e.target.tagName !== 'BUTTON') { e.preventDefault(); play(); return true; }
      if (e.key === 'Home') { e.preventDefault(); stop(); go(0); return true; }
      return false;
    }
  };
  root.addEventListener('keydown', e => { if (!e.target.closest('input,textarea,select')) ctl.key(e); });
  root.addEventListener('mouseenter', () => { hovered = ctl; });
  root.addEventListener('mouseleave', () => { if (hovered === ctl) hovered = null; });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting && timer) stop(); })).observe(root);
  if (opt.scenarios) {
    const sb = $$('.scen button', root);
    sb.forEach((b, k) => b.addEventListener('click', () => {
      stop();
      sb.forEach(x => x.classList.toggle('on', x === b));
      steps = opt.scenarios[k].steps;
      buildStepper(); i = 0;
      root.classList.add('noanim'); first = true; render(); first = false;
      raf2(() => root.classList.remove('noanim'));
    }));
  }
  buildStepper();
  root.classList.add('noanim'); render(); first = false;
  raf2(() => root.classList.remove('noanim'));
  return { go, play, stop };
}
document.addEventListener('keydown', e => {
  const a = document.activeElement;
  if (hovered && (!a || a === document.body)) hovered.key(e);
});

/* ---------------- Chronogramme ---------------- */
function Gantt(id, data) {
  const root = document.getElementById(id); if (!root) return null;
  const g = $('.gantt', root);
  g.style.gridTemplateColumns = '54px repeat(' + data.n + ',1fr)';
  let h = '<div class="gh" style="grid-row:1;grid-column:1">t</div>';
  for (let t = 0; t < data.n; t++) h += '<div class="gh" style="grid-row:1;grid-column:' + (t + 2) + '">' + t + '</div>';
  data.rows.forEach((r, ri) => {
    h += '<div class="gr" style="grid-row:' + (ri + 2) + ';grid-column:1">' + r.id + '<i>' + r.p + '</i></div>';
    for (let t = 0; t < data.n; t++) h += '<div class="gbg" style="grid-row:' + (ri + 2) + ';grid-column:' + (t + 2) + '"></div>';
  });
  (data.bands || []).forEach(b => {
    h += '<div class="gband ' + (b.cls || '') + '" data-from="' + b.step + '" style="grid-row:1/' + (data.rows.length + 2) + ';grid-column:' + (b.from + 2) + '/' + (b.to + 3) + '"><span>' + b.label + '</span></div>';
  });
  data.cells.forEach(c => {
    const [r, t, kind, step, lab] = c, ri = data.rows.findIndex(x => x.id === r);
    h += '<div class="gc ' + kind + '" data-from="' + step + '" style="grid-row:' + (ri + 2) + ';grid-column:' + (t + 2) + ';--c:' + data.rows[ri].c + '">' + (lab || '') + '</div>';
  });
  g.innerHTML = h;
  return Demo(id, data.steps, { onRender: i => $$('[data-from]', g).forEach(el => el.classList.toggle('show', +el.dataset.from <= i)) });
}

/* ---------------- Graphe 2 ressources / 2 threads ----------------
   ressources data-c r1/r2 (texte data-v o1/o2) · threads data-c t1/t2 (texte data-v s1/s2)
   flèches data-s : h11 h22 h21 h12 (Ri détenue par Tj) · w12 w21 w11 w22 (Ti attend Rj) · pastilles cyc / ok */
function DLGraph(svg, o) {
  const id = svg.id || ('g' + Math.random().toString(36).slice(2, 8));
  const r1 = o.r[0], r2 = o.r[1], ic = o.icon ? o.icon + ' ' : '';
  const mk = (c, n) => '<marker id="' + id + n + '" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" style="fill:var(--' + c + ')"/></marker>';
  const A = {
    h11: [150, 96, 150, 194, 'détenu par T1', 140, 150, 'end', 'held'],
    h22: [490, 96, 490, 194, 'détenu par T2', 500, 150, 'start', 'held'],
    h21: [436, 98, 186, 214, 'détenu par T1', 404, 126, 'start', 'held'],
    h12: [204, 98, 454, 214, 'détenu par T2', 236, 126, 'end', 'held'],
    w12: [184, 218, 434, 102, 'T1 attend ' + r2, 404, 126, 'start', 'wait'],
    w21: [456, 218, 206, 102, 'T2 attend ' + r1, 236, 126, 'end', 'wait'],
    w11: [150, 198, 150, 100, 'T1 attend ' + r1, 140, 150, 'end', 'wait'],
    w22: [490, 198, 490, 100, 'T2 attend ' + r2, 500, 150, 'start', 'wait']
  };
  let h = '<defs>' + mk('ok', 'o') + mk('bad', 'b') + '</defs>';
  for (const k in A) {
    const [x1, y1, x2, y2, t, tx, ty, an, cl] = A[k];
    h += '<g data-s="' + k + '" class="' + cl + '"><line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" marker-end="url(#' + id + (cl === 'held' ? 'o' : 'b') + ')"/>' +
      '<text x="' + tx + '" y="' + ty + '" class="lab ' + (cl === 'held' ? 'ok' : 'bad') + '" text-anchor="' + an + '">' + esc(t) + '</text></g>';
  }
  [[r1, 150, 1], [r2, 490, 2]].forEach(([n, x, k]) => {
    h += '<g data-c="r' + k + '" class="res"><rect x="' + (x - 86) + '" y="20" width="172" height="74" rx="12"/>' +
      '<text x="' + x + '" y="51" class="rn">' + ic + esc(n) + '</text><text x="' + x + '" y="75" class="sub" data-v="o' + k + '">libre</text></g>';
  });
  [[150, 1], [490, 2]].forEach(([x, k]) => {
    h += '<g data-c="t' + k + '" class="th"><circle class="ring" cx="' + x + '" cy="234" r="40"/><circle class="body" cx="' + x + '" cy="234" r="32" style="fill:var(--t' + k + ')"/>' +
      '<text x="' + x + '" y="240" class="name">T' + k + '</text><text x="' + x + '" y="298" class="st" data-v="s' + k + '"></text></g>';
  });
  h += '<g data-s="cyc" class="pill-bad pulse"><rect x="200" y="258" width="240" height="38" rx="19"/><text x="320" y="282">CYCLE = INTERBLOCAGE</text></g>';
  h += '<g data-s="ok" class="pill-ok"><rect x="214" y="258" width="212" height="38" rx="19"/><text x="320" y="282">' + esc(o.okText || 'AUCUN CYCLE') + '</text></g>';
  svg.setAttribute('viewBox', '34 12 572 298');
  svg.innerHTML = h;
}

/* ---------------- Quiz ----------------
   « Recommencer » : toutes les questions (meilleur score enregistré).
   « Refaire mes erreurs » : seulement les questions ratées (score non enregistré). */
function Quiz(boxId, Q, key) {
  const box = document.getElementById(boxId); if (!box) return;
  const C = 2 * Math.PI * 30;
  box.innerHTML =
    '<div class="quiz-head"><div class="ring"><svg viewBox="0 0 78 78"><circle class="bg" cx="39" cy="39" r="30"/><circle class="fg" cx="39" cy="39" r="30" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/></svg><b class="qs">0</b></div>' +
    '<div class="qh-t"><b class="qmsg"></b><span class="qbest"></span></div>' +
    '<button class="btn sm" type="button" data-qwrong hidden>' + ICON.reset + '<span>Refaire mes erreurs</span></button>' +
    '<button class="btn sm" type="button" data-qreset>' + ICON.reset + 'Recommencer</button></div><div class="qlist"></div>';
  const list = $('.qlist', box), fg = $('.fg', box), qs = $('.qs', box), msg = $('.qmsg', box), bestEl = $('.qbest', box), wrongBtn = $('[data-qwrong]', box);
  let score = 0, answered = 0, cur = [], wrong = [], full = true;
  const showBest = () => {
    const b = store.get('quiz:' + key, null);
    bestEl.textContent = (full ? '' : 'Révision de tes erreurs : ce score n\'est pas enregistré. ') +
      (b == null ? 'Ton meilleur score sera enregistré sur cet appareil.' : 'Meilleur score : ' + b + ' / ' + Q.length);
  };
  function upd() {
    const n = cur.length;
    qs.textContent = score;
    fg.style.strokeDashoffset = C * (1 - score / n);
    if (answered === n) {
      const r = score / n;
      msg.textContent = r === 1 ? 'Parfait : ' + score + ' / ' + n + ' !' : r >= .7 ? 'Très bien : ' + score + ' / ' + n : score + ' / ' + n + ' — relis les schémas et réessaie';
      if (full) { const b = store.get('quiz:' + key, null); if (b == null || score > b) store.set('quiz:' + key, score); }
      wrongBtn.hidden = wrong.length === 0;
      $('span', wrongBtn).textContent = 'Refaire mes ' + wrong.length + ' erreur' + (wrong.length > 1 ? 's' : '');
      showBest(); initScores();
    } else msg.textContent = answered + ' / ' + n + ' réponses · ' + score + ' correctes';
  }
  function build(only) {
    full = !only; cur = only || Q.map((_, i) => i);
    score = 0; answered = 0; wrong = []; list.innerHTML = ''; wrongBtn.hidden = true;
    cur.forEach((qi, n) => {
      const it = Q[qi], d = document.createElement('div');
      // Les réponses sont mélangées à chaque tentative : on ne mémorise pas une position (A, B, C).
      const order = it.o.map((_, k) => k);
      for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
      d.className = 'card q';
      d.innerHTML = '<p class="qq"><span class="qn">' + String(n + 1).padStart(2, '0') + '</span><span>' + it.q + '</span></p><div class="opts">' +
        order.map((k, pos) => '<button type="button" class="opt" data-k="' + k + '"><span class="ol">' + 'ABCD'[pos] + '</span><span>' + it.o[k] + '</span></button>').join('') +
        '</div><div class="expl"></div>';
      $('.opts', d).addEventListener('click', e => {
        const b = e.target.closest('.opt'); if (!b) return;
        const k = +b.dataset.k, btns = $$('.opt', d);
        btns.forEach(x => { x.disabled = true; });
        btns.find(x => +x.dataset.k === it.a).classList.add('good');
        const ex = $('.expl', d);
        if (k === it.a) { score++; ex.innerHTML = '<b>Exact.</b> ' + it.e; }
        else { wrong.push(qi); b.classList.add('wrong'); ex.innerHTML = '<b>Non.</b> ' + it.e; }
        ex.classList.add('show'); answered++; upd();
      });
      list.appendChild(d);
    });
    showBest(); upd();
  }
  $('[data-qreset]', box).addEventListener('click', () => build(null));
  wrongBtn.addEventListener('click', () => { build(wrong.slice()); box.scrollIntoView({behavior: 'smooth', block: 'start'}); });
  build(null);
}

/* ---------------- Cartes de révision ---------------- */
function Flashcards(boxId, cards) {
  const box = document.getElementById(boxId); if (!box) return;
  box.innerHTML = '<div class="fc-tools"><button class="btn sm" type="button" data-fall>' + ICON.flip + 'Tout retourner</button><span class="muted small">Clique sur une carte pour voir la réponse.</span></div><div class="fc-grid"></div>';
  const grid = $('.fc-grid', box);
  cards.forEach((c, k) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'fc';
    b.setAttribute('aria-label', 'Carte ' + (k + 1) + ' : ' + c.q.replace(/<[^>]+>/g, ''));
    b.innerHTML = '<div class="fc-in"><div class="fc-f"><span class="fk">' + (c.k || 'Question') + '</span><span class="fq">' + c.q + '</span><span class="fhint">' + ICON.flip.replace('<svg', '<svg width="14" height="14"') + 'retourner</span></div>' +
      '<div class="fc-b"><span class="fk">Réponse</span><span class="fa">' + c.a + '</span></div></div>';
    b.addEventListener('click', () => b.classList.toggle('flip'));
    grid.appendChild(b);
  });
  let all = false;
  $('[data-fall]', box).addEventListener('click', () => { all = !all; $$('.fc', grid).forEach(f => f.classList.toggle('flip', all)); });
}

/* ---------------- Initialisation ---------------- */
initTheme(); initReadbar(); initDrawer(); initCode(); initToc(); initReveal(); initScores();
window.PTR = { Demo, Gantt, DLGraph, Quiz, Flashcards, store, esc, ICON, initCode };
})();
