/* ==========================================================================
   app.js — application d'une seule page (adaptée du module Java), routée sur le hash :
     #accueil · #ch02 · #ch02-04 (notion) · #ch02-cartes · #ch02-quiz · #ch02-memo · #revision
   État local (localStorage, préfixe « wd- », séparé des autres modules) :
     wd-progress notions maîtrisées · wd-ex exercices de code complets · wd-code code écrit
     wd-seen étapes ouvertes · wd-step dernière étape · wd-mode 'steps'|'all'
     wd-last dernière notion · wd-quiz meilleurs scores · wd-bug erreurs trouvées
     wd-srs boîtes des cartes (Leitner) · wd-days jours de travail
     wd-summary résumé lu par la page d'accueil. Le thème (wd-theme) est commun au site.
   ========================================================================== */
(function () {
  'use strict';

  var PARTS = [
    { key: 'definition', label: 'Définition',   kind: 'comprendre' },
    { key: 'racine',     label: 'Pourquoi',     kind: 'comprendre' },
    { key: 'schema',     label: 'Schéma animé', kind: 'voir' },
    { key: 'code',       label: 'Code',         kind: 'coder' },
    { key: 'ecrire',     label: 'À vous d\'écrire', kind: 'pratiquer' },
    { key: 'erreurs',    label: 'Erreurs',      kind: 'tp' },
    { key: 'examen',     label: 'Examen',       kind: 'quiz' }
  ];
  var QUIZ_CHAPITRE = 12;
  var BACKUP_KEYS = ['wd-progress', 'wd-ex', 'wd-seen', 'wd-step', 'wd-mode', 'wd-last', 'wd-quiz', 'wd-bug', 'wd-code', 'wd-srs', 'wd-days'];

  /* ---------- stockage ---------- */
  function load(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } }
  var S = {
    done: load('wd-progress', {}), ex: load('wd-ex', {}), seen: load('wd-seen', {}),
    step: load('wd-step', {}), mode: load('wd-mode', 'steps'), last: load('wd-last', null),
    quiz: load('wd-quiz', {}), bug: load('wd-bug', {}),
    code: load('wd-code', {}), srs: load('wd-srs', {}),
    days: load('wd-days', [])   // jours où le site a été ouvert (série de jours)
  };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var content = $('#content'), nav = $('#nav'), rail = $('#rail');
  function norm(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  function strip(h) { var d = document.createElement('div'); d.innerHTML = h; return d.textContent; }
  function plural(n, w) { return n + ' ' + w + (n > 1 ? 's' : ''); }

  /* ---------- index ---------- */
  var NOTIONS = [], BYID = {}, PLAN = {};
  JR.plan.forEach(function (c) {
    PLAN[c.id] = c;
    var ch = JR.chapters[c.id];
    if (!ch) return;
    var pr = (JR.practice[c.id] || {}).notions || {};
    c._flows = 0; c._q = 0; c._ex = 0;
    ch.notions.forEach(function (n, i) {
      n._num = parseInt(c.num, 10) + '.' + (i + 1);
      n._ch = c; n._i = i;
      n._exCount = (n.ecrire || []).length;
      n._flows = (n.schema.match(/class="widget"/g) || []).length;
      n._p = pr[n.id] || {};
      n._quiz = (n._p.quiz || []).length;
      c._flows += n._flows; c._q += n._quiz; c._ex += n._exCount;
      NOTIONS.push(n); BYID[n.id] = n;
    });
  });
  var BUILT = JR.plan.filter(function (c) { return JR.chapters[c.id]; });

  /* ---------- dates (révision espacée) ---------- */
  function today(off) {
    var d = new Date(); d.setDate(d.getDate() + (off || 0));
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function daysSince(iso) { return Math.round((new Date(today()) - new Date(iso)) / 864e5); }

  function exStats(n) {
    var ok = 0;
    for (var i = 0; i < n._exCount; i++) if (S.ex[n.id + '#' + i] === 'ok') ok++;
    return ok;
  }
  function status(n) {
    if (S.done[n.id]) return 'done';
    if ((S.seen[n.id] && S.seen[n.id].length > 1) || S.quiz[n.id] != null || S.bug[n.id]) return 'progress';
    return 'todo';
  }
  var ST = { done: 'Maîtrisée', progress: 'En cours', todo: 'À découvrir' };
  function chStats(id) {
    var ns = JR.chapters[id].notions, d = ns.filter(function (n) { return S.done[n.id]; }).length;
    return { done: d, total: ns.length, pct: Math.round(100 * d / ns.length) };
  }
  function bar(p) { return '<div class="bar"><i style="width:' + p + '%"></i></div>'; }
  function best(k, total) { return S.quiz[k] == null ? '—' : S.quiz[k] + ' / ' + total; }
  function firstTodo(chId) {
    var ns = chId ? JR.chapters[chId].notions : NOTIONS;
    return ns.filter(function (n) { return !S.done[n.id]; })[0] || ns[0];
  }

  /* ======================================================================
     VUES
     ====================================================================== */
  /* ---------- série de jours ---------- */
  function markToday() {
    var t = today();
    if (S.days[S.days.length - 1] !== t) { S.days.push(t); S.days = S.days.slice(-60); save('wd-days', S.days); }
  }
  function streak() {
    var n = 0;
    while (S.days.indexOf(today(-n)) >= 0) n++;
    return n;
  }

  /* ---------- accueil : tableau de bord ---------- */
  function dashboard() {
    var done = NOTIONS.filter(function (n) { return S.done[n.id]; }).length, pct = Math.round(100 * done / NOTIONS.length);
    var C = 188.5, nx = firstTodo(), sk = streak();
    var parfaits = NOTIONS.filter(function (n) { return n._quiz && S.quiz[n.id] === n._quiz; }).length, avecQuiz = NOTIONS.filter(function (n) { return n._quiz; }).length;
    var week = '';
    for (var i = 6; i >= 0; i--) week += '<i' + (S.days.indexOf(today(-i)) >= 0 ? ' class="on"' : '') + ' title="' + today(-i) + '"></i>';
    var allDone = done === NOTIONS.length;
    return '<section class="sec" id="s-dash"><div class="dash">' +
      '<div class="card dash-next"><div class="ring"><svg viewBox="0 0 78 78"><circle class="bg" cx="39" cy="39" r="30"/><circle class="fg" cx="39" cy="39" r="30" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - pct / 100)).toFixed(1) + '"/></svg><b>' + pct + '%</b></div>' +
      '<div class="dn"><small>' + (allDone ? 'Tout est maîtrisé' : 'Prochaine notion à maîtriser') + '</small><b>' + (allDone ? 'Passe à la révision du jour' : nx._num + ' · ' + (nx.court || strip(nx.titre))) + '</b>' +
      '<a class="btn sm primary" href="#' + (allDone ? 'revision' : nx.id) + '">' + (allDone ? 'Réviser' : 'Ouvrir ' + nx._num) + ' →</a></div></div>' +
      '<div class="card tile"><span class="tic" style="background:var(--green)">✓</span><div class="tv">' + done + '<small>/ ' + NOTIONS.length + '</small></div><div class="tl">notions maîtrisées</div></div>' +
      '<div class="card tile"><span class="tic" style="background:var(--orange)">J</span><div class="tv">' + sk + '<small>' + (sk > 1 ? 'jours' : 'jour') + '</small></div><div class="tl">d\'affilée · 7 derniers jours</div><div class="week">' + week + '</div></div>' +
      '<div class="card tile"><span class="tic" style="background:var(--yellow)">?</span><div class="tv">' + parfaits + '<small>/ ' + avecQuiz + '</small></div><div class="tl">quiz de notion à 100&nbsp;%</div></div>' +
      '</div></section>';
  }

  function viewHome() {
    var total = NOTIONS.length, flows = 0, qs = 0;
    BUILT.forEach(function (c) { flows += c._flows; qs += c._q; });
    var resume = S.last && BYID[S.last] ? BYID[S.last] : firstTodo();
    var h = '<header class="page-head"><div>' +
      '<div class="crumbs">Web dynamique <span>/</span> Laravel <span>/</span> S5</div>' +
      '<h1>API Laravel <mark>+ React</mark></h1>' +
      '<p class="lead">Construis une API Laravel et affiche-la dans React. Pour chaque notion : une image simple, un schéma animé, du code expliqué, puis c\'est toi qui écris.</p>' +
      '<div class="meta"><span class="pill"><b>' + BUILT.length + '</b> chapitre' + (BUILT.length > 1 ? 's' : '') + '</span><span class="pill"><b>' + total + '</b> notions</span>' +
      '<span class="pill"><b>' + flows + '</b> schémas animés</span><span class="pill"><b>' + qs + '</b> questions</span></div>' +
      '<div class="btns"><a class="btn primary" href="#' + resume.id + '">' + (S.last ? 'Reprendre ' : 'Commencer ') + resume._num + ' →</a>' +
      '<button type="button" class="btn" data-pal title="Raccourci : Ctrl+K">Chercher une notion</button>' +
      '</div></div>' +
      '<div class="art home-art">' + [['React', 'Que veut l\'utilisateur ?', 'purple'], ['Route', 'Qui doit répondre ?', 'yellow'], ['Contrôleur', 'Que faut-il faire ?', 'pink'], ['Modèle + base', 'Quelles données ?', 'blue'], ['JSON', 'Que renvoyer à React ?', 'green']].map(function (x, k) {
        return '<div class="ha pulse" style="--i:' + k + '"><span class="ic" style="background:var(--' + x[2] + ')">' + (k + 1) + '</span><div><b>' + x[0] + '</b><small>' + x[1] + '</small></div></div>';
      }).join('') + '</div></header>';

    h += dashboard(resume);
    var rv = revisionCount();
    h += '<section class="sec" id="s-rev-day"><a class="card rev-banner" href="#revision"><span class="idx" style="background:var(--green)">↻</span>' +
      '<div><h4>Révision du jour' + (rv.due ? ' · <span class="tag ok">' + plural(rv.due, 'carte') + ' à revoir</span>' : '') + '</h4>' +
      '<p>' + (rv.eligible ? 'Quelques minutes par jour : les cartes reviennent juste avant que tu les oublies, plus un quiz qui mélange les chapitres.'
        : 'Ouvre une notion : ses cartes entreront ensuite dans ta révision du jour.') + '</p></div><span class="go">→</span></a></section>';
    h += '<section class="sec" id="s-chap"><div class="sec-head"><span class="sec-num">Chapitres</span><h2>Choisis ton chapitre</h2>' +
      '<p class="lead">Ta progression (notions maîtrisées, meilleurs scores aux quiz) est enregistrée automatiquement sur cet appareil.</p></div><div class="grid g2">';
    JR.plan.forEach(function (c) {
      var ch = JR.chapters[c.id];
      if (!ch) {
        h += '<div class="card chap locked"><div class="chap-top"><span class="cn">' + c.num + '</span><span class="tag">' + (c.locked ? 'support à venir' : 'bientôt') + '</span></div>' +
          '<div class="chap-b"><h3>' + c.titre + '</h3><p>' + (c.desc || '') + '</p></div><div class="chap-f">' + (c.locked ? 'Verrouillé' : 'À venir') + '</div></div>';
        return;
      }
      var st = chStats(c.id);
      h += '<a class="card chap c-' + c.couleur + '" href="#' + c.id + '"><div class="chap-top"><span class="cn">' + c.num + '</span>' +
        '<span class="tag">' + plural(st.total, 'notion') + ' · ' + c._q + ' questions</span></div><div class="chap-b"><h3>' + c.titre + '</h3><p>' + c.desc + '</p>' +
        '<div class="chips">' + c.topics.map(function (t) { return '<span class="chip">' + t + '</span>'; }).join('') + '</div>' + bar(st.pct) +
        '<div class="chap-stats"><span>' + st.done + ' / ' + st.total + ' maîtrisées</span><span>Quiz : ' + best(c.id, QUIZ_CHAPITRE) + '</span></div></div>' +
        '<div class="chap-f">Ouvrir le chapitre <span>→</span></div></a>';
    });
    h += '</div></section>';

    var how = [
      ['1', 'var(--yellow)', 'Lis l\'essentiel', 'Trois phrases à retenir, et la ligne « Tu es ici » qui montre l\'étape du trajet.'],
      ['2', 'var(--purple)', 'Devine, puis lance le schéma', 'Réponds à la question avant de regarder. Survole-le puis <kbd>←</kbd> <kbd>→</kbd> pour avancer, <kbd>Espace</kbd> pour la lecture.'],
      ['3', 'var(--pink)', 'Écris le code', 'Le bouton Vérifier dit ce qui est présent et ce qui manque. Il n\'exécute pas le code.'],
      ['4', 'var(--orange)', 'Trouve l\'erreur', 'Un code contient une erreur classique : clique sur la bonne ligne.'],
      ['5', 'var(--green)', 'Prépare l\'examen', 'Des questions ouvertes avec réponses, puis un QCM.'],
      ['6', 'var(--blue)', 'Révise chaque jour', 'Révision du jour : cartes espacées et quiz mélangé, pour ne pas oublier.']
    ];
    h += '<section class="sec how" id="s-how"><div class="sec-head"><span class="sec-num">Mode d\'emploi</span><h2>Comment utiliser ces pages</h2>' +
      '<p class="lead">Chaque notion suit le même parcours en 7 étapes. Puis, pour chaque chapitre : cartes, quiz et fiche mémo.</p></div><div class="grid g3">' +
      how.map(function (x) { return '<div class="card"><span class="idx" style="--k:' + x[1] + '">' + x[0] + '</span><h4>' + x[2] + '</h4><p>' + x[3] + '</p></div>'; }).join('') +
      '</div></section><p class="footnote">Fonctionne hors ligne · ta progression reste sur cet appareil.</p>';
    return h;
  }

  function viewChapter(id) {
    var c = PLAN[id], ch = JR.chapters[id], st = chStats(id), start = firstTodo(id);
    var wf = ch.workflow || [];
    var h = '<header class="page-head"><div><div class="crumbs"><a href="#accueil">Accueil</a><span>/</span>Chapitre ' + c.num + '</div>' +
      '<h1>' + (c.titreHtml || c.titre) + '</h1><p class="lead">' + c.desc + '</p>' +
      '<div class="meta"><span class="pill"><b>' + st.total + '</b> notions</span><span class="pill"><b>' + c._flows + '</b> schémas animés</span>' +
      '<span class="pill"><b>' + c._ex + '</b> codes à écrire</span><span class="pill"><b>' + c._q + '</b> questions</span></div>' +
      '<div class="btns"><a class="btn primary" href="#' + start.id + '">' + (st.done ? 'Continuer ' : 'Commencer ') + start._num + ' →</a>' +
      '<a class="btn" href="#' + id + '-quiz">Quiz du chapitre</a></div></div>' +
      '<div class="art home-art">' + wf.slice(0, 3).map(function (w, k) {
        return '<div class="ha pulse" style="--i:' + k + '"><span class="ic" style="background:var(--yellow)">' + (k + 1) + '</span><div><b>' + w.t + '</b><small>' + strip(w.d).slice(0, 46) + '…</small></div></div>';
      }).join('') + '</div></header>';

    if (wf.length) {
      h += '<section class="sec" id="s-flow"><div class="sec-head"><span class="sec-num">Vue d\'ensemble</span><h2>Le parcours du chapitre</h2>' +
        '<p class="lead">Tout le chapitre tient en ' + wf.length + ' étapes. Clique sur une notion pour l\'ouvrir.</p></div><div class="flow">' +
        wf.map(function (w, k) {
          return '<div class="fnode" style="--i:' + k + '"><span class="fn">' + (k + 1) + '</span><div><h4>' + w.t + '</h4><p>' + w.d + '</p><div class="chips">' +
            (w.n || []).map(function (nid) { var n = BYID[nid]; return n ? '<a class="chip st-' + status(n) + '" href="#' + nid + '"><b>' + n._num + '</b>' + (n.court || strip(n.titre).split(/[:(—]/)[0].trim()) + '</a>' : ''; }).join('') +
            '</div></div></div>';
        }).join('') + '</div></section>';
    }
    if (ch.intro) {
      h += '<section class="sec" id="s-avant"><div class="sec-head"><span class="sec-num">Avant de commencer</span><h2>À savoir</h2></div><div class="panel" style="padding:0">' + ch.intro + '</div></section>';
    }
    h += '<section class="sec" id="s-notions"><div class="sec-head"><span class="sec-num">Notions</span><h2>Les ' + st.total + ' notions</h2>' +
      '<p class="lead">' + st.done + ' / ' + st.total + ' maîtrisées. Chaque carte indique ce qui t\'attend.</p></div><div class="grid g3">' +
      ch.notions.map(function (n) {
        var s = status(n);
        return '<a class="card ncard st-' + s + '" href="#' + n.id + '"><div class="ncard-top"><span class="ncard-num">' + n._num + '</span><span class="tag ' + (s === 'done' ? 'ok' : s === 'progress' ? 'warn' : '') + '">' + ST[s] + '</span></div>' +
          '<h4>' + n.titre + '</h4><p>' + (n.resume || '') + '</p><div class="ncard-f"><span>▶ ' + plural(n._flows, 'schéma') + '</span><span>' + plural(n._exCount, 'code') + ' à écrire' + '</span>' +
          (n._quiz ? '<span>Quiz ' + best(n.id, n._quiz) + '</span>' : '') + '</div></a>';
      }).join('') + '</div></section>';
    h += revisionSection(id);
    return h;
  }

  function revisionSection(id) {
    var p = JR.practice[id] || {}, c = PLAN[id];
    return '<section class="sec" id="s-rev"><div class="sec-head"><span class="sec-num">Révision</span><h2>Réviser le chapitre</h2>' +
      '<p class="lead">Quand toutes les notions sont vues : les cartes pour mémoriser, le quiz pour vérifier.</p></div><div class="grid g2">' +
      '<a class="card c-pink" href="#' + id + '-cartes"><span class="idx" style="background:var(--pink)">↻</span><h4>Cartes de révision</h4><p>' +
      plural((p.cartes || []).length, 'carte') + ' à retourner : une question, puis la réponse.</p></a>' +
      '<a class="card c-blue" href="#' + id + '-quiz"><span class="idx" style="background:var(--blue)">?</span><h4>Quiz du chapitre</h4><p>' +
      QUIZ_CHAPITRE + ' questions tirées au hasard parmi les ' + c._q + '. Meilleur score : ' + best(id, QUIZ_CHAPITRE) + '.</p></a>' +
      '<a class="card c-yellow" href="#' + id + '-memo"><span class="idx">≡</span><h4>Fiche mémo</h4><p>L\'essentiel des ' + JR.chapters[id].notions.length +
      ' notions sur une seule page. À relire la veille de l\'examen (imprimable).</p></a>' +
      '<a class="card c-green" href="#revision"><span class="idx" style="background:var(--green)">↻</span><h4>Révision du jour</h4><p>Cartes espacées de tous les chapitres déjà ouverts + quiz mélangé.</p></a></div></section>';
  }

  // Le trajet complet : les stations de la notion sont allumées
  var STATIONS = [['react', 'React', 'ch03'], ['route', 'Route', 'ch02'], ['middleware', 'Middleware', 'ch04'], ['controleur', 'Contrôleur', 'ch04'], ['modele', 'Modèle', 'ch06'], ['base', 'Base', 'ch06'], ['json', 'Réponse JSON', 'ch03']];
  function trajet(L, sansReact) {
    return !L ? '' : '<nav class="trajet" aria-label="Où se place cette notion"><span class="tj-l">Tu es ici</span>' + STATIONS.map(function (s) {
      var on = L.indexOf(s[0]) >= 0;
      return '<a href="#' + s[2] + '" class="' + (on ? 'on' : '') + '"' + (on ? ' aria-current="step"' : '') + '>' + (sansReact && s[0] === 'react' ? 'Client' : s[1]) + '</a>';
    }).join('<i aria-hidden="true">→</i>') + '</nav>';
  }

  function viewNotion(n) {
    var c = n._ch, idx = NOTIONS.indexOf(n), prev = NOTIONS[idx - 1], next = NOTIONS[idx + 1];
    var step = Math.min(S.step[n.id] || 0, PARTS.length - 1), seen = S.seen[n.id] || [];
    var pre = [], re = /href="#(ch\d\d-\d\d)"/g, m;
    while ((m = re.exec(n.prerequis))) if (BYID[m[1]] && pre.indexOf(m[1]) < 0) pre.push(m[1]);
    var h = '<header class="page-head"><div><div class="crumbs"><a href="#accueil">Cours</a><span>/</span><a href="#' + c.id + '">Ch' + c.num + ' · ' + c.titre + '</a><span>/</span>' + n._num + '</div>' +
      '<h1 class="sm">' + n.titre + '</h1>' + (n.resume ? '<p class="lead">' + n.resume + '</p>' : '') +
      '<div class="meta"><span class="pill"><b>' + n._num + '</b> ' + c.court + '</span><span class="pill">▶ <b>' + n._flows + '</b> schéma' + (n._flows > 1 ? 's' : '') + '</span>' +
      (n._p.bug ? '<span class="pill">🔍 <b>1</b> erreur à trouver</span>' : '') + (n._quiz ? '<span class="pill">? <b>' + n._quiz + '</b> questions</span>' : '') + '</div>' +
      '<div class="btns"><button type="button" class="btn ' + (S.done[n.id] ? 'green' : '') + '" data-done="' + n.id + '">' + (S.done[n.id] ? '✓ Maîtrisée' : 'Marquer comme maîtrisée') + '</button>' +
      (n._quiz ? '<button type="button" class="btn sm" data-goto="6">Aller au quiz →</button>' : '') + '</div>' +
      (pre.length ? '<div class="chips" style="margin-top:16px"><span class="muted small" style="align-self:center">S\'appuie sur</span>' + pre.map(function (p) {
        return '<a class="chip st-' + status(BYID[p]) + '" href="#' + p + '" title="' + strip(BYID[p].titre).replace(/"/g, '&quot;') + '"><b>' + BYID[p]._num + '</b></a>';
      }).join('') + '</div>' : '') + '</div>' +
      (n.essentiel ? '<div class="key"><span class="kt">L\'essentiel</span><ul>' + n.essentiel.map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ul></div>' : '') +
      '</header>' + trajet(n.carte, /^ch0[24567]$/.test(n._ch.id));
    h += '<div class="parts-bar"><div class="parts" role="tablist">' + PARTS.map(function (p, k) {
      var cnt = p.key === 'examen' && n._quiz ? ' <span class="cnt">' + best(n.id, n._quiz) + '</span>' : '';
      return '<button type="button" role="tab" class="part-b k-' + p.kind + (seen.indexOf(k) >= 0 ? ' seen' : '') + '" data-step="' + k + '" aria-selected="' + (k === step) + '">' +
        '<span class="pn">' + (k + 1) + '</span>' + p.label + cnt + '</button>';
    }).join('') + '<button type="button" class="part-b k-base" data-mode title="Afficher toutes les étapes à la suite (pratique pour Ctrl+F)" style="margin-left:auto">' +
      (S.mode === 'all' ? 'Par étapes' : 'Tout voir') + '</button></div>' +
      '<div class="parts-meta"><span class="pm-t"></span><span class="kb"><kbd>←</kbd><kbd>→</kbd> étape · <kbd>F</kbd> focus · <kbd>?</kbd> raccourcis</span></div>' +
      '<div class="pprog"><i style="width:0%"></i></div></div>';
    h += '<div class="panels' + (S.mode === 'all' ? ' all' : '') + '">' + PARTS.map(function (p, k) {
      var body;
      if (p.key === 'ecrire') body = '<p class="muted">Écris le code de mémoire, puis clique sur <b>Vérifier</b>. Bloqué ? Ouvre un indice à la fois.</p><div class="ecrire-host"></div>';
      else if (p.key === 'erreurs') body = (n.erreurs || '') + (n._p.bug ? '<h4>Trouve l\'erreur</h4><div class="bug-host"></div>' : '');
      else if (p.key === 'examen') body = '<h4>Questions ouvertes</h4><p class="muted">Réponds à l\'écrit ou à voix haute, comme à l\'examen. Ouvre ensuite la réponse.</p>' +
        (n._p.examen || []).map(function (x) { return '<details class="rc exq"><summary>' + x[0] + '</summary><div>' + x[1] + '</div></details>'; }).join('') +
        (n._quiz ? '<h4>QCM</h4><div class="quiz-host"></div>' : '');
      else body = n[p.key] || '';
      if (p.key === 'definition' && n.clair) body = '<div class="clair"><b>Imagine</b><p>' + n.clair + '</p></div>' + body;
      if (p.key === 'schema' && n.devine) body = '<details class="rc devine"><summary>Devine d\'abord : ' + n.devine[0] + '</summary><div>' + n.devine[1] + '</div></details>' + body;
      return '<section class="panel k-' + p.kind + ' part-' + p.key + '" data-panel="' + k + '"' + (S.mode !== 'all' && k !== step ? ' hidden' : '') + '>' +
        '<div class="panel-h"><span class="sec-num">Étape ' + (k + 1) + ' / ' + PARTS.length + '</span><h2>' + p.label  + '</h2></div>' + body + '</section>';
    }).join('') + '</div><div class="step-foot"></div>';
    h += '<nav class="pager">' +
      (prev ? '<a class="card" href="#' + prev.id + '"><span>← ' + prev._num + '</span>' + prev.titre + '</a>' : '<span></span>') +
      (next ? '<a class="card nx" href="#' + next.id + '"><span>' + next._num + ' →</span>' + next.titre + '</a>' : '<a class="card nx" href="#' + c.id + '-quiz"><span>Fin du chapitre →</span>Quiz du chapitre</a>') + '</nav>';
    return h;
  }

  function viewCartes(id) {
    var c = PLAN[id], p = JR.practice[id] || {};
    return '<header class="page-head solo"><div><div class="crumbs"><a href="#accueil">Cours</a><span>/</span><a href="#' + id + '">Ch' + c.num + ' · ' + c.titre + '</a><span>/</span>Cartes</div>' +
      '<h1 class="sm">Cartes de <mark>révision</mark></h1><p class="lead">Une carte par notion. Réponds à voix haute avant de retourner : c\'est ça qui fait retenir.</p></div></header>' +
      '<section class="sec" style="padding-top:28px"><div class="cards-host"></div>' +
      '<div class="btns" style="margin-top:26px"><a class="btn primary" href="#' + id + '-quiz">Passer au quiz du chapitre →</a></div></section>';
  }
  function viewQuiz(id) {
    var c = PLAN[id];
    return '<header class="page-head solo"><div><div class="crumbs"><a href="#accueil">Cours</a><span>/</span><a href="#' + id + '">Ch' + c.num + ' · ' + c.titre + '</a><span>/</span>Quiz</div>' +
      '<h1 class="sm">Quiz du <mark>chapitre ' + c.num + '</mark></h1><p class="lead">' + QUIZ_CHAPITRE + ' questions tirées au hasard parmi les ' + c._q +
      ' du chapitre. Chaque explication renvoie à la notion à revoir. « Recommencer » tire une nouvelle série.</p></div></header>' +
      '<section class="sec" style="padding-top:28px"><div class="quiz-host"></div></section>';
  }

  function viewMemo(id) {
    var c = PLAN[id], ch = JR.chapters[id];
    return '<header class="page-head solo"><div><div class="crumbs"><a href="#accueil">Cours</a><span>/</span><a href="#' + id + '">Ch' + c.num + ' · ' + c.titre + '</a><span>/</span>Fiche mémo</div>' +
      '<h1 class="sm">Fiche <mark>mémo</mark> · chapitre ' + c.num + '</h1><p class="lead">Tout le chapitre en ' + ch.notions.length +
      ' blocs. Astuce : cache le texte d\'un bloc avec la main et essaie de le redire avant de le lire.</p>' +
      '<div class="btns"><button type="button" class="btn sm" data-print>Imprimer</button><a class="btn sm" href="#' + id + '-cartes">Cartes</a><a class="btn sm" href="#' + id + '-quiz">Quiz</a></div></div></header>' +
      '<section class="sec memo" style="padding-top:28px">' + ch.notions.map(function (n) {
        return '<div class="memo-b"><a class="memo-t" href="#' + n.id + '"><b>' + n._num + '</b>' + n.titre + '</a><ul>' +
          (n.essentiel || []).map(function (e) { return '<li>' + e + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</section>';
  }

  /* ---------- révision du jour (répétition espacée, boîtes de Leitner) ---------- */
  var INTERVALLE = [0, 1, 3, 7, 14, 30]; // jours avant de revoir une carte, selon sa boîte (1 à 5)
  var NOUVELLES_PAR_JOUR = 10;
  function allCards() {
    var L = [];
    BUILT.forEach(function (c) {
      ((JR.practice[c.id] || {}).cartes || []).forEach(function (cd, i) {
        var n = NOTIONS.filter(function (x) { return x._ch === c && x._num === cd.k; })[0];
        L.push({ key: c.id + '#' + i, card: cd, n: n, ch: c });
      });
    });
    return L;
  }
  function eligible(x) { return x.n && (S.done[x.n.id] || (S.seen[x.n.id] && S.seen[x.n.id].length)); }
  function revisionQueue() {
    var t = today(), due = [], fresh = [];
    allCards().forEach(function (x) {
      var r = S.srs[x.key];
      if (r) { if (r.d <= t) due.push(x); }
      else if (eligible(x)) fresh.push(x);
    });
    var introduits = Object.keys(S.srs).filter(function (k) { return S.srs[k].i === t; }).length;
    return due.concat(fresh.slice(0, Math.max(0, NOUVELLES_PAR_JOUR - introduits)));
  }
  function revisionCount() {
    var q = revisionQueue();
    return { due: q.length, eligible: allCards().some(function (x) { return S.srs[x.key] || eligible(x); }) };
  }

  function viewRevision() {
    var boxes = [0, 0, 0, 0, 0, 0];
    Object.keys(S.srs).forEach(function (k) { boxes[S.srs[k].b]++; });
    return '<header class="page-head solo"><div><div class="crumbs"><a href="#accueil">Cours</a><span>/</span>Révision du jour</div>' +
      '<h1 class="sm">Révision <mark>du jour</mark></h1><p class="lead">10 minutes par jour suffisent. Une carte que tu sais revient plus tard (1, 3, 7, 14 puis 30 jours). Une carte ratée revient demain.</p>' +
      '<div class="boxes">' + [1, 2, 3, 4, 5].map(function (b) {
        return '<div class="box-b"><b>' + boxes[b] + '</b><small>boîte ' + b + '<br>' + (b === 1 ? 'demain' : 'dans ' + INTERVALLE[b] + ' j') + '</small></div>';
      }).join('') + '</div></div></header>' +
      '<section class="sec" style="padding-top:28px"><div class="sec-head"><span class="sec-num" style="background:var(--green)">1 · Cartes</span><h2>Les cartes du jour</h2>' +
      '<p class="lead">Réponds <b>avant</b> de retourner la carte. Sois honnête : « Pas su » n\'est pas une punition, la carte reviendra juste plus vite.</p></div><div class="srs-host"></div></section>' +
      '<section class="sec"><div class="sec-head"><span class="sec-num" style="background:var(--blue)">2 · Quiz mélangé</span><h2>Questions de tous les chapitres</h2>' +
      '<p class="lead">10 questions mélangées, surtout sur les notions pas encore maîtrisées. Mélanger les sujets oblige ton cerveau à choisir la bonne règle : c\'est plus dur, et c\'est pour ça que ça marche.</p></div><div class="quiz-host"></div></section>';
  }

  function enhanceRevision() {
    enhanceCommon();
    var host = $('.srs-host', content), queue = revisionQueue(), fait = 0;
    function show() {
      if (!queue.length) {
        host.innerHTML = '<div class="srs-end"><span class="tag ok">Terminé</span> ' + (fait ? plural(fait, 'carte') + ' révisée' + (fait > 1 ? 's' : '') + ' aujourd\'hui. Reviens demain.' :
          allCards().some(eligible) ? 'Aucune carte à revoir aujourd\'hui. Reviens demain.' : 'Ouvre d\'abord quelques notions : leurs cartes arriveront ici.') + '</div>';
        return;
      }
      var x = queue[0];
      host.innerHTML = '<div class="srs"><div class="srs-top"><span class="tag y">Ch' + x.ch.num + ' · ' + x.card.k + '</span><span class="muted small">' + plural(queue.length, 'carte') + ' restante' + (queue.length > 1 ? 's' : '') + '</span></div>' +
        '<div class="srs-q">' + x.card.q + '</div><div class="srs-a" hidden>' + x.card.a + (x.n ? ' <a href="#' + x.n.id + '">Revoir la notion →</a>' : '') + '</div>' +
        '<div class="srs-btns"><button type="button" class="btn primary" data-srs="show">Voir la réponse <kbd>Espace</kbd></button></div></div>';
    }
    function answer(ok) {
      var x = queue.shift(), r = S.srs[x.key] || { b: 1, i: today() };
      if (ok) { r.b = Math.min(5, (S.srs[x.key] ? r.b + 1 : 2)); r.d = today(INTERVALLE[r.b]); }
      else { r.b = 1; r.d = today(1); queue.push(x); } // ratée : revue encore une fois aujourd'hui, puis demain
      S.srs[x.key] = r; save('wd-srs', S.srs);
      fait++; show(); refreshNav();
    }
    host.addEventListener('click', function (e) {
      var b = e.target.closest('[data-srs]'); if (!b) return;
      if (b.dataset.srs === 'show') {
        $('.srs-a', host).hidden = false;
        $('.srs-btns', host).innerHTML = '<button type="button" class="btn" data-srs="ko">✗ Pas su <kbd>1</kbd></button><button type="button" class="btn green" data-srs="ok">✓ Je savais <kbd>2</kbd></button>';
      } else answer(b.dataset.srs === 'ok');
    });
    function onKey(e) {
      if (route !== 'revision' || /input|textarea/i.test((document.activeElement || {}).tagName || '')) return;
      var b = e.key === ' ' ? $('[data-srs="show"]', host) : e.key === '1' ? $('[data-srs="ko"]', host) : e.key === '2' ? $('[data-srs="ok"]', host) : null;
      if (b) { e.preventDefault(); b.click(); }
    }
    document.addEventListener('keydown', onKey);
    window.addEventListener('hashchange', function off() { document.removeEventListener('keydown', onKey); window.removeEventListener('hashchange', off); });
    show();
    // quiz mélangé : tirage pondéré (notions pas maîtrisées ou mal réussies = plus de chances)
    var pool = [];
    BUILT.forEach(function (c) { chapterPool(c.id).forEach(function (q) {
      var n = BYID[q.lien], w = S.done[n.id] ? 1 : 3;
      if (S.quiz[n.id] != null && S.quiz[n.id] < n._quiz) w += 2;
      q.w = w; q.lienNum = n._num; pool.push(q);
    }); });
    function tirage() {
      var p = pool.slice(), out = [];
      while (out.length < 10 && p.length) {
        var tot = p.reduce(function (s, q) { return s + q.w; }, 0), r = Math.random() * tot, k = 0;
        while ((r -= p[k].w) > 0) k++;
        out.push(p.splice(k, 1)[0]);
      }
      return out;
    }
    JRPractice.quiz($('.quiz-host', content), tirage(), {
      titre: 'Quiz mélangé', getBest: function () { return S.quiz.mix; },
      setBest: function (s) { if (S.quiz.mix == null || s > S.quiz.mix) { S.quiz.mix = s; save('wd-quiz', S.quiz); } },
      reshuffle: tirage
    });
  }

  /* ---------- post-traitements ---------- */
  function enhanceCommon() {
    if (window.JRHighlight) JRHighlight(content);
    $$('.code', content).forEach(function (box) {
      var bar = $('.code-bar', box);
      if (!bar || $('.copy', bar)) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'copy'; b.textContent = 'Copier';
      b.addEventListener('click', function () {
        var txt = $('code', box).textContent;
        var ok = function () { b.textContent = 'Copié ✓'; setTimeout(function () { b.textContent = 'Copier'; }, 1300); };
        var fallback = function () {
          var r = document.createRange(); r.selectNodeContents($('code', box));
          var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
          try { document.execCommand('copy'); ok(); } catch (err) { /* sélection laissée visible */ }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, fallback); else fallback();
      });
      bar.appendChild(b);
    });
  }

  function enhanceNotion(n) {
    enhanceCommon();
    if (window.JRWidgets) JRWidgets.mount(content);
    // Pourquoi : chaque sous-titre devient une fiche repliable
    $$('.part-racine', content).forEach(function (panel) {
      var cur = null;
      Array.prototype.slice.call(panel.childNodes).forEach(function (node) {
        if (node.nodeType === 1 && node.tagName === 'H4') {
          cur = document.createElement('details'); cur.className = 'topic'; cur.open = true;
          var sum = document.createElement('summary'); sum.innerHTML = node.innerHTML; cur.appendChild(sum);
          var body = document.createElement('div'); body.className = 'topic-body'; cur.appendChild(body);
          panel.replaceChild(cur, node);
        } else if (cur && !(node.nodeType === 1 && node.classList.contains('panel-h'))) {
          cur.lastChild.appendChild(node);
        }
      });
    });
    // À vous d'écrire : éditeurs vérifiés
    var eh = $('.ecrire-host', content);
    if (eh) JRVerif.mount(eh, n.ecrire || [], {
      get: function (i) { return S.code[n.id + '#' + i]; },
      set: function (i, v) { if (v == null) delete S.code[n.id + '#' + i]; else S.code[n.id + '#' + i] = v; save('wd-code', S.code); },
      ok: function (i) { return S.ex[n.id + '#' + i] === 'ok'; },
      onOk: function (i) { S.ex[n.id + '#' + i] = 'ok'; save('wd-ex', S.ex); refreshNav(); }
    });
    enhanceCommon();                          // colore aussi les corrections
    // Trouve l'erreur
    var bh = $('.bug-host', content);
    if (bh && n._p.bug) JRPractice.bug(bh, n._p.bug, !!S.bug[n.id], function () { S.bug[n.id] = true; save('wd-bug', S.bug); refreshNav(); toast('✓', 'Erreur trouvée !', 'Lis l\'explication, puis passe aux questions d\'examen.', 't-p'); });
    // Quiz de la notion
    var qh = $('.quiz-host', content);
    if (qh && n._quiz) JRPractice.quiz(qh, n._p.quiz, {
      titre: 'Quiz · notion ' + n._num,
      getBest: function () { return S.quiz[n.id]; },
      setBest: function (s) { if (S.quiz[n.id] == null || s > S.quiz[n.id]) { S.quiz[n.id] = s; save('wd-quiz', S.quiz); } updatePartsCount(n); refreshNav(); renderRail(); },
      onPerfect: function () { setDone(n.id, true); }
    });
  }

  function chapterPool(id) {
    var pool = [];
    JR.chapters[id].notions.forEach(function (n) {
      (n._p.quiz || []).forEach(function (q) {
        pool.push({ q: q.q, code: q.code, opts: q.opts, a: q.a, e: q.e, lien: n.id, lienNum: n._num });
      });
    });
    return pool;
  }
  function draw(pool, k) {
    var a = pool.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a.slice(0, k);
  }

  function updatePartsCount(n) {
    var b = $('.part-b[data-step="6"] .cnt', content);
    if (b) b.textContent = best(n.id, n._quiz);
  }

  function renderStepFoot(n) {
    var foot = $('.step-foot', content);
    if (!foot) return;
    if (S.mode === 'all') { foot.innerHTML = ''; return; }
    var k = S.step[n.id] || 0, h = '';
    h += k > 0 ? '<button type="button" class="btn" data-goto="' + (k - 1) + '">← ' + PARTS[k - 1].label + '</button>' : '<span></span>';
    if (k < PARTS.length - 1) h += '<button type="button" class="btn primary" data-goto="' + (k + 1) + '">' + PARTS[k + 1].label + ' →</button>';
    else {
      var next = NOTIONS[NOTIONS.indexOf(n) + 1];
      h += !S.done[n.id] ? '<button type="button" class="btn green" data-done="' + n.id + '">✓ Marquer comme maîtrisée</button>'
        : next ? '<a class="btn primary" href="#' + next.id + '">Notion suivante : ' + next._num + ' →</a>'
        : '<a class="btn primary" href="#' + n._ch.id + '-quiz">Quiz du chapitre →</a>';
    }
    foot.innerHTML = h;
  }

  function setStep(n, k, scroll) {
    k = Math.max(0, Math.min(PARTS.length - 1, k));
    S.step[n.id] = k; save('wd-step', S.step);
    var seen = S.seen[n.id] || (S.seen[n.id] = []);
    if (seen.indexOf(k) < 0) { seen.push(k); save('wd-seen', S.seen); }
    $$('.part-b[data-step]', content).forEach(function (b) {
      var bk = +b.dataset.step;
      b.classList.toggle('on', bk === k);
      b.setAttribute('aria-selected', bk === k);
      b.classList.toggle('seen', seen.indexOf(bk) >= 0);
    });
    var pp = $('.pprog i', content), pm = $('.pm-t', content);
    if (pp) pp.style.width = Math.round(100 * seen.length / PARTS.length) + '%';
    if (pm) pm.textContent = seen.length + ' / ' + PARTS.length + ' étapes vues' + (S.done[n.id] ? ' · notion maîtrisée ✓' : '');
    if (S.mode !== 'all') {
      $$('.panel', content).forEach(function (p) {
        var vis = +p.dataset.panel === k;
        p.hidden = !vis;
        if (vis && scroll) { p.classList.remove('anim'); void p.offsetWidth; p.classList.add('anim'); }
      });
      if (scroll) {
        var barEl = $('.parts-bar', content);
        var top = barEl.getBoundingClientRect().top + window.scrollY - 64;
        if (window.scrollY > top) window.scrollTo(0, top);
      }
      var on = $('.part-b.on', content);
      if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    } else if (scroll) {
      var panel = $('.panel[data-panel="' + k + '"]', content);
      if (panel) panel.scrollIntoView({ block: 'start' });
    }
    renderStepFoot(n);
    refreshNav();
    renderRail();
    if (window.JRWidgets) requestAnimationFrame(function () { JRWidgets.refresh(content); });
  }

  function setDone(id, v) {
    if (v) S.done[id] = true; else delete S.done[id];
    save('wd-progress', S.done);
    $$('[data-done="' + id + '"]', content).forEach(function (b) {
      if (b.closest('.step-foot')) return;
      b.classList.toggle('green', !!S.done[id]);
      b.textContent = S.done[id] ? '✓ Maîtrisée' : 'Marquer comme maîtrisée';
    });
    if (current) { renderStepFoot(current); var pm = $('.pm-t', content); if (pm) setStep(current, S.step[current.id] || 0, false); }
    refreshNav(); renderRail(); renderTop();
    var n = BYID[id];
    if (v && n) {
      var st = chStats(n._ch.id);
      if (st.done === st.total) toast('★', 'Chapitre ' + n._ch.num + ' terminé !', 'Toutes les notions sont maîtrisées. Passe le quiz du chapitre.', 't-y');
      else toast('✓', 'Notion ' + n._num + ' maîtrisée', st.done + ' / ' + st.total + ' dans le chapitre ' + n._ch.num + '. Ses cartes entrent dans la révision du jour.');
    }
  }

  /* ---------- toasts (retour visuel court) ---------- */
  var toastBox = null;
  function toast(ic, titre, sous, cls) {
    if (!toastBox) { toastBox = document.createElement('div'); toastBox.className = 'toasts'; toastBox.setAttribute('aria-live', 'polite'); document.body.appendChild(toastBox); }
    var t = document.createElement('div');
    t.className = 'toast ' + (cls || '');
    t.innerHTML = '<span class="ti">' + ic + '</span><div>' + titre + (sous ? '<small>' + sous + '</small>' : '') + '</div>';
    toastBox.appendChild(t);
    while (toastBox.children.length > 3) toastBox.removeChild(toastBox.firstChild);
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 320); }, 3600);
  }

  /* ======================================================================
     NAVIGATION, BARRE DU HAUT, RAIL
     ====================================================================== */
  var route = 'accueil', current = null, curCh = null, query = '', plis = {};   // plis : chapitres ouverts / fermés à la main

  function renderNav() {
    var h = '<label class="search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input id="search" type="search" placeholder="Chercher une notion…  /" autocomplete="off" value="' + query.replace(/"/g, '&quot;') + '"></label>' +
      '<div class="nav-label">Cours</div><div class="nav-group"><a class="nav-chap' + (route === 'accueil' ? ' on' : '') + '" href="#accueil"><span class="nc">⌂</span>Accueil</a>' +
      '<a class="nav-chap' + (route === 'revision' ? ' on' : '') + '" href="#revision"><span class="nc">↻</span>Révision du jour<span class="cnt">' + (revisionCount().due || '') + '</span></a></div>';
    JR.plan.forEach(function (c) {
      var ch = JR.chapters[c.id];
      var plie = function (ouvert) {
        return '<button type="button" class="nav-plus" data-pli="' + c.id + '" aria-expanded="' + ouvert + '" aria-label="' + (ouvert ? 'Replier' : 'Déplier') + ' le chapitre ' + c.num + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button>';
      };
      if (!ch) {
        if (query) return;
        h += '<div class="nav-group"><div class="nav-row"><span class="nav-chap locked" title="Chapitre à venir"><span class="nc">' + c.num + '</span>' + c.court + '<span class="cnt">à venir</span></span>' + plie(!!plis[c.id]) + '</div>' +
          (plis[c.id] ? '<ul class="toc avenir">' + c.sous.map(function (t, i) { return '<li><span><span class="tn">' + parseInt(c.num, 10) + '.' + (i + 1) + '</span>' + t + '</span></li>'; }).join('') + '</ul>' : '') + '</div>';
        return;
      }
      var st = chStats(c.id), open = !!query || (plis[c.id] === undefined ? curCh === c.id || (!curCh && firstTodo()._ch === c) : plis[c.id]);
      var q = norm(query).split(/\s+/).filter(Boolean);
      var items = ch.notions.filter(function (n) {
        if (!q.length) return true;
        var hay = norm(n._num + ' ' + strip(n.titre) + ' ' + (n.motsCles || '') + ' ' + (n.resume || ''));
        return q.every(function (w) { return hay.indexOf(w) >= 0; });
      });
      if (query && !items.length) return;
      h += '<div class="nav-group"><div class="nav-row"><a class="nav-chap' + (curCh === c.id && !current && route === c.id ? ' on' : curCh === c.id ? ' on' : '') + '" href="#' + c.id + '"><span class="nc">' + c.num + '</span>' + c.court +
        '<span class="cnt">' + st.done + '/' + st.total + '</span></a>' + plie(open) + '</div>';
      if (open) {
        h += '<div class="nav-prog"><i style="width:' + st.pct + '%"></i></div><ul class="toc">' + items.map(function (n) {
          return '<li><a href="#' + n.id + '" class="st-' + status(n) + (current === n ? ' active' : '') + '"><span class="tn">' + n._num + '</span><span>' +
            (n.court || strip(n.titre)) + '</span></a></li>';
        }).join('') + (query ? '' : '<li class="sub"><a href="#' + c.id + '-cartes"' + (route === c.id + '-cartes' ? ' class="active"' : '') + '><span class="tn">↻</span><span>Cartes de révision</span></a></li>' +
          '<li class="sub"><a href="#' + c.id + '-quiz"' + (route === c.id + '-quiz' ? ' class="active"' : '') + '><span class="tn">?</span><span>Quiz du chapitre</span></a></li>' +
          '<li class="sub"><a href="#' + c.id + '-memo"' + (route === c.id + '-memo' ? ' class="active"' : '') + '><span class="tn">≡</span><span>Fiche mémo</span></a></li>') + '</ul>';
      }
      h += '</div>';
    });
    h += '<div class="nav-foot"><kbd>Ctrl</kbd> <kbd>K</kbd> chercher partout · <a href="javascript:void 0" data-help>tous les raccourcis <kbd>?</kbd></a><br><a href="javascript:void 0" data-backup>Sauvegarder ma progression</a><br>Survole un schéma animé puis <kbd>←</kbd> <kbd>→</kbd> pour avancer, <kbd>Espace</kbd> pour la lecture.<br>Fonctionne hors ligne. Ta progression reste sur cet appareil.</div>';
    nav.innerHTML = h;
    var inp = $('#search', nav);
    inp.addEventListener('input', function () {
      query = inp.value; var pos = inp.selectionStart;
      renderNav();
      var ni = $('#search', nav); ni.focus(); try { ni.setSelectionRange(pos, pos); } catch (e) { /* ignoré */ }
    });
    $$('[data-pli]', nav).forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.dataset.pli, y = nav.scrollTop;
        plis[id] = b.getAttribute('aria-expanded') !== 'true';
        renderNav(); nav.scrollTop = y;
        var nb = $('[data-pli="' + id + '"]', nav); if (nb) nb.focus();
      });
    });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { var a = $('.toc a', nav); if (a) { location.hash = a.getAttribute('href'); inp.blur(); } }
      if (e.key === 'Escape') { query = ''; renderNav(); }
    });
    var act = $('.toc a.active', nav);
    if (act) {
      var r = act.getBoundingClientRect(), s = nav.getBoundingClientRect();
      if (r.top < s.top + 60 || r.bottom > s.bottom - 30) act.scrollIntoView({ block: 'center' });
    }
  }
  function refreshNav() {
    var y = nav.scrollTop;
    var focused = document.activeElement && document.activeElement.id === 'search';
    if (focused) return;
    renderNav(); nav.scrollTop = y;
  }

  function renderTop() {
    $('#toptabs').innerHTML = '<a href="#accueil"' + (route === 'accueil' ? ' class="on"' : '') + '>Accueil</a>' +
      BUILT.map(function (c) { return '<a href="#' + c.id + '"' + (curCh === c.id ? ' class="on"' : '') + '><span>' + c.num + '</span>' + c.court + '</a>'; }).join('');
    var done = NOTIONS.filter(function (n) { return S.done[n.id]; }).length;
    $('#gprog').innerHTML = bar(Math.round(100 * done / NOTIONS.length)) + done + ' / ' + NOTIONS.length;
    $('#quiz-btn').setAttribute('href', '#' + (curCh || BUILT[0].id) + '-quiz');
    saveSummary(done);
  }

  /* Résumé lu par la page d'accueil des modules (../index.html) */
  function saveSummary(done) {
    var last = S.last && BYID[S.last];
    save('wd-summary', {
      done: done, total: NOTIONS.length, streak: streak(), days: S.days.slice(-7),
      chapters: BUILT.map(function (c) {
        var ns = NOTIONS.filter(function (n) { return n._ch.id === c.id; });
        return { id: c.id, num: c.num, titre: c.titre, total: ns.length,
          done: ns.filter(function (n) { return S.done[n.id]; }).length };
      }),
      last: last ? { id: last.id, num: last._num, titre: strip(last.titre), chapitre: last._ch.titre } : null
    });
  }

  function renderRail() {
    var h = '';
    if (current) {
      var n = current, k = S.step[n.id] || 0;
      h += '<div class="rail-box"><div class="rail-t">Sur cette page</div><ul class="rail-toc">' + PARTS.map(function (p, i) {
        return '<li><a data-goto="' + i + '"' + (i === k && S.mode !== 'all' ? ' class="on"' : '') + '>' + (i + 1) + '. ' + p.label + '</a></li>';
      }).join('') + '</ul></div>';
    } else if (curCh && route === curCh) {
      h += '<div class="rail-box"><div class="rail-t">Dans ce chapitre</div><ul class="rail-toc">' +
        [['s-flow', 'Le parcours du chapitre'], ['s-avant', 'À savoir'], ['s-notions', 'Les notions'], ['s-rev', 'Réviser']].filter(function (x) { return document.getElementById(x[0]); })
          .map(function (x) { return '<li><a data-scroll="' + x[0] + '">' + x[1] + '</a></li>'; }).join('') + '</ul></div>';
    } else if (route === 'accueil') {
      h += '<div class="rail-box"><div class="rail-t">Sur cette page</div><ul class="rail-toc"><li><a data-scroll="s-dash">Tableau de bord</a></li><li><a data-scroll="s-chap">Choisis ton chapitre</a></li><li><a data-scroll="s-how">Mode d\'emploi</a></li></ul></div>';
    }
    var cid = curCh || BUILT[0].id, st = chStats(cid), c = PLAN[cid];
    h += '<div class="rail-box"><div class="rail-t">Progression · Ch' + c.num + '</div><div class="rail-card"><div class="big">' + st.done + '<small>/ ' + st.total + ' notions</small></div>' +
      bar(st.pct) + '<p>' + (current && current._quiz ? 'Quiz de la notion : ' + best(current.id, current._quiz) + '<br>' : '') + 'Quiz du chapitre : ' + best(cid, QUIZ_CHAPITRE) + '</p></div>' +
      '<div class="rail-links"><a class="c-pink" href="#' + cid + '-cartes">Cartes de révision <span>→</span></a><a href="#' + cid + '-quiz">Quiz du chapitre <span>→</span></a>' +
      '<a href="#revision">Révision du jour <span>→</span></a></div></div>';
    rail.innerHTML = h;
  }

  /* ======================================================================
     ROUTEUR
     ====================================================================== */
  function go() {
    var id = decodeURIComponent(location.hash.slice(1)) || 'accueil';
    if (window.JRWidgets) JRWidgets.stopAll();
    current = null; curCh = null;
    var m = id.match(/^(ch\d\d)-(cartes|quiz|memo)$/);
    if (id === 'revision') {
      content.innerHTML = viewRevision(); enhanceRevision();
      document.title = 'Révision du jour · Laravel S5';
    } else if (m && JR.chapters[m[1]] && m[2] === 'memo') {
      curCh = m[1];
      content.innerHTML = viewMemo(curCh); enhanceCommon();
      document.title = 'Fiche mémo · Ch' + PLAN[curCh].num;
    } else if (BYID[id]) {
      current = BYID[id]; curCh = current._ch.id;
      S.last = id; save('wd-last', id);
      content.innerHTML = viewNotion(current);
      enhanceNotion(current);
      setStep(current, S.step[id] || 0, false);
      document.title = current._num + ' ' + strip(current.titre) + ' · Laravel S5';
    } else if (m && JR.chapters[m[1]]) {
      curCh = m[1];
      if (m[2] === 'cartes') {
        content.innerHTML = viewCartes(curCh); enhanceCommon();
        JRPractice.cards($('.cards-host', content), (JR.practice[curCh] || {}).cartes || []);
        document.title = 'Cartes de révision · Ch' + PLAN[curCh].num;
      } else {
        content.innerHTML = viewQuiz(curCh); enhanceCommon();
        var pool = chapterPool(curCh), chId = curCh;
        JRPractice.quiz($('.quiz-host', content), draw(pool, QUIZ_CHAPITRE), {
          titre: 'Quiz du chapitre ' + PLAN[chId].num,
          getBest: function () { return S.quiz[chId]; },
          setBest: function (s) { if (S.quiz[chId] == null || s > S.quiz[chId]) { S.quiz[chId] = s; save('wd-quiz', S.quiz); } renderRail(); },
          reshuffle: function () { return draw(pool, QUIZ_CHAPITRE); }
        });
        document.title = 'Quiz · Ch' + PLAN[chId].num;
      }
    } else if (JR.chapters[id]) {
      curCh = id;
      content.innerHTML = viewChapter(id); enhanceCommon();
      document.title = 'Ch' + PLAN[id].num + ' · ' + PLAN[id].titre;
    } else {
      id = 'accueil';
      content.innerHTML = viewHome();
      document.title = 'Web dynamique · Laravel';
    }
    route = id;
    window.scrollTo(0, 0);
    content.classList.remove('enter'); void content.offsetWidth; content.classList.add('enter');
    document.body.classList.remove('drawer');
    renderNav(); renderTop(); renderRail(); readbar();
  }
  window.addEventListener('hashchange', function () { closeModal(); go(); });

  /* ======================================================================
     INTERACTIONS
     ====================================================================== */
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-print]')) { window.print(); return; }
    var t = e.target.closest('[data-step],[data-goto],[data-done],[data-mode],[data-scroll]');
    if (!t) return;
    if (t.dataset.scroll) { var s = document.getElementById(t.dataset.scroll); if (s) s.scrollIntoView({ behavior: 'smooth' }); return; }
    if (!current) return;
    if (t.dataset.step !== undefined) setStep(current, +t.dataset.step, true);
    else if (t.dataset.goto !== undefined) setStep(current, +t.dataset.goto, true);
    else if (t.dataset.done) setDone(t.dataset.done, !S.done[t.dataset.done]);
    else if (t.hasAttribute('data-mode')) { S.mode = S.mode === 'all' ? 'steps' : 'all'; save('wd-mode', S.mode); var y = window.scrollY; go(); window.scrollTo(0, y); }
  });

  /* ---------- palette de recherche (Ctrl+K ou /) ---------- */
  var modal = null;
  function closeModal() {
    if (!modal) return;
    var m = modal; modal = null;
    if (m.parentNode) m.parentNode.removeChild(m);
    if (m._ret && document.body.contains(m._ret)) m._ret.focus();
  }
  function openModal(html) {
    closeModal();
    modal = document.createElement('div');
    modal.className = 'modal-back';
    modal._ret = document.activeElement;
    modal.innerHTML = html;
    modal.addEventListener('mousedown', function (e) { if (e.target === modal) closeModal(); });
    document.body.appendChild(modal);
    return modal;
  }

  function palItems() {
    var L = [], resume = S.last && BYID[S.last];
    if (resume) L.push({ g: 'Reprendre', h: resume.id, n: resume._num, t: strip(resume.titre), s: 'Dernière notion ouverte', st: status(resume) });
    NOTIONS.forEach(function (n) {
      L.push({ g: 'Notions', h: n.id, n: n._num, t: strip(n.titre), s: 'Ch' + n._ch.num + ' · ' + strip(n.resume || ''), k: (n.court || '') + ' ' + (n.motsCles || ''), st: status(n) });
    });
    BUILT.forEach(function (c) {
      L.push({ g: 'Chapitres', h: c.id, n: c.num, t: c.titre, s: c.desc, k: (c.topics || []).join(' ') });
    });
    BUILT.forEach(function (c) {
      L.push({ g: 'Réviser', h: c.id + '-quiz', n: '?', t: 'Quiz du chapitre ' + c.num, s: c.titre + ' · ' + QUIZ_CHAPITRE + ' questions au hasard', k: 'quiz test' });
      L.push({ g: 'Réviser', h: c.id + '-cartes', n: '↻', t: 'Cartes de révision · Ch' + c.num, s: c.titre, k: 'flashcards cartes' });
      L.push({ g: 'Réviser', h: c.id + '-memo', n: '≡', t: 'Fiche mémo · Ch' + c.num, s: 'L\'essentiel du chapitre sur une page', k: 'resume fiche imprimer' });
    });
    L.push({ g: 'Réviser', h: 'revision', n: '↻', t: 'Révision du jour', s: 'Cartes espacées + quiz mélangé', k: 'srs leitner' });
    L.push({ g: 'Pages', h: 'accueil', n: '⌂', t: 'Accueil', s: 'Tableau de bord et chapitres', k: 'home' });
    return L;
  }
  function hlText(txt, words) {
    var out = txt.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    if (!words.length) return out;
    var n = norm(txt), marks = [];
    words.forEach(function (w) { var i = n.indexOf(w); if (i >= 0) marks.push([i, i + w.length]); });
    if (!marks.length) return out;
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var r = '', p = 0;
    marks.forEach(function (m) { if (m[0] < p) return; r += esc(txt.slice(p, m[0])) + '<mark>' + esc(txt.slice(m[0], m[1])) + '</mark>'; p = m[1]; });
    return r + esc(txt.slice(p));
    function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  }
  function openPalette(q0) {
    var all = palItems(), sel = 0, shown = [];
    var m = openModal('<div class="pal" role="dialog" aria-modal="true" aria-label="Recherche"><label class="pal-in">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input type="text" placeholder="Une notion, un mot-clé (where, 404, redirect…), un quiz…" autocomplete="off" spellcheck="false" aria-controls="pal-list"><kbd>Échap</kbd></label>' +
      '<ul class="pal-list" id="pal-list" role="listbox"></ul>' +
      '<div class="pal-foot"><span><kbd>↑</kbd><kbd>↓</kbd> choisir</span><span><kbd>Entrée</kbd> ouvrir</span><span class="r"><kbd>?</kbd> tous les raccourcis</span></div></div>');
    var inp = $('input', m), list = $('.pal-list', m);
    function render() {
      var words = norm(inp.value).split(/\s+/).filter(Boolean);
      shown = all.filter(function (it) {
        if (!words.length) return it.g !== 'Notions' || (curCh ? it.h.indexOf(curCh) === 0 : it.h.indexOf(BUILT[0].id) === 0);
        if (it.g === 'Reprendre') return false;
        var hay = norm(it.n + ' ' + it.t + ' ' + (it.s || '') + ' ' + (it.k || ''));
        return words.every(function (w) { return hay.indexOf(w) >= 0; });
      });
      if (words.length) shown.forEach(function (it) {
        var t = norm(it.n + ' ' + it.t); it._sc = words.reduce(function (s, w) { return s + (t.indexOf(w) >= 0 ? 2 : 0) + (norm(it.n) === w ? 5 : 0); }, 0);
      });
      if (words.length) shown = shown.map(function (it, i) { return [it, i]; }).sort(function (a, b) { return (b[0]._sc - a[0]._sc) || (a[1] - b[1]); }).map(function (x) { return x[0]; });
      // regrouper en gardant l'ordre du meilleur élément de chaque groupe
      var groups = [], byG = {};
      shown.forEach(function (it) { if (!byG[it.g]) { byG[it.g] = []; groups.push(it.g); } byG[it.g].push(it); });
      shown = [];
      groups.forEach(function (g) { shown = shown.concat(byG[g].slice(0, words.length ? 8 : 40)); });
      sel = Math.min(sel, Math.max(0, shown.length - 1));
      var h = '', lastG = '';
      shown.forEach(function (it, i) {
        if (it.g !== lastG) { h += '<li class="pal-g" role="presentation">' + (it.g === 'Notions' && !words.length ? 'Notions · chapitre ' + PLAN[curCh || BUILT[0].id].num : it.g) + '</li>'; lastG = it.g; }
        h += '<li class="pal-i' + (i === sel ? ' on' : '') + '" role="option" data-i="' + i + '" aria-selected="' + (i === sel) + '"><span class="pal-n">' + it.n + '</span>' +
          '<span class="pal-t"><b>' + hlText(it.t, words) + '</b>' + (it.s ? '<small>' + hlText(it.s, words) + '</small>' : '') + '</span>' +
          (it.st && it.st !== 'todo' ? '<span class="pal-st ' + it.st + '">' + ST[it.st] + '</span>' : '') + '<span class="pal-go">↵</span></li>';
      });
      list.innerHTML = h || '<li class="pal-empty">Aucun résultat pour « ' + inp.value.replace(/</g, '&lt;') + ' ». Essaie un autre mot (ex. : route, paramètre, 404).</li>';
    }
    function move(d) {
      if (!shown.length) return;
      sel = (sel + d + shown.length) % shown.length;
      $$('.pal-i', list).forEach(function (li) { var on = +li.dataset.i === sel; li.classList.toggle('on', on); li.setAttribute('aria-selected', on); if (on) li.scrollIntoView({ block: 'nearest' }); });
    }
    function open(i) { var it = shown[i]; if (!it) return; closeModal(); if (location.hash.slice(1) === it.h) go(); else location.hash = it.h; }
    inp.addEventListener('input', function () { sel = 0; render(); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); open(sel); }
      else if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
    });
    list.addEventListener('mousemove', function (e) { var li = e.target.closest('.pal-i'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; move(0); } });
    list.addEventListener('click', function (e) { var li = e.target.closest('.pal-i'); if (li) open(+li.dataset.i); });
    inp.value = q0 || '';
    render();
    inp.focus();
  }

  /* ---------- aide : raccourcis clavier ---------- */
  function openHelp() {
    var k = function (a) { return '<span>' + a.map(function (x) { return '<kbd>' + x + '</kbd>'; }).join('') + '</span>'; };
    var m = openModal('<div class="pal" role="dialog" aria-modal="true" aria-label="Raccourcis clavier"><div class="help-h"><b>Raccourcis clavier</b><button type="button" class="x-btn" data-close aria-label="Fermer">×</button></div><div class="help-b">' +
      '<h5>Partout</h5><div class="keys">' +
      k(['Ctrl', 'K']) + '<span>Chercher une notion, un quiz, une page (ou <kbd>/</kbd>)</span>' +
      k(['F']) + '<span>Mode focus : cacher le sommaire et le rail</span>' +
      k(['T']) + '<span>Thème clair / sombre</span>' +
      k(['?']) + '<span>Afficher cette aide</span>' +
      k(['Échap']) + '<span>Fermer une fenêtre ou le menu</span></div>' +
      '<h5>Dans une notion</h5><div class="keys">' +
      k(['←', '→']) + '<span>Étape précédente / suivante (Définition → … → Examen)</span>' +
      k(['1', '…', '7']) + '<span>Aller directement à une étape</span>' +
      k(['M']) + '<span>Marquer la notion comme maîtrisée</span></div>' +
      '<h5>Sur un schéma animé (souris dessus)</h5><div class="keys">' +
      k(['←', '→']) + '<span>Pas précédent / suivant</span>' +
      k(['Espace']) + '<span>Lecture / pause</span>' +
      k(['Début']) + '<span>Revenir au début</span></div>' +
      '<h5>Révision du jour</h5><div class="keys">' +
      k(['Espace']) + '<span>Voir la réponse</span>' + k(['1']) + '<span>Pas su</span>' + k(['2']) + '<span>Je savais</span></div>' +
      '</div></div>');
    $('[data-close]', m).addEventListener('click', closeModal);
    $('[data-close]', m).focus();
  }

  function exportProgress() {
    var data = {};
    BACKUP_KEYS.forEach(function (k) {
      var v = null;
      try { v = localStorage.getItem(k); } catch (e) {}
      if (v != null) {
        try { data[k] = JSON.parse(v); } catch (e) { data[k] = v; }
      }
    });
    var payload = { app: 'web-dynamique-progression', version: 1, exportedAt: new Date().toISOString(), data: data };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'web-dynamique-progression-' + today() + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast('↓', 'Progression exportée', 'Garde ce fichier pour la restaurer sur un autre appareil.', 't-b');
  }

  function importProgress(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var obj = null;
      try { obj = JSON.parse(reader.result); } catch (e) { obj = null; }
      if (!obj || obj.app !== 'web-dynamique-progression' || !obj.data || typeof obj.data !== 'object') {
        toast('!', 'Sauvegarde illisible', 'Choisis un fichier exporté par ce site.', 't-p');
        return;
      }
      var keys = BACKUP_KEYS.filter(function (k) { return Object.prototype.hasOwnProperty.call(obj.data, k) && obj.data[k] !== undefined; });
      if (!keys.length) {
        toast('!', 'Sauvegarde vide', 'Ce fichier ne contient aucune progression.', 't-p');
        return;
      }
      if (!window.confirm('Remplacer les données de progression de ce navigateur par cette sauvegarde ?\n\n' + keys.length + ' groupes de données seront restaurés.')) return;
      try {
        keys.forEach(function (k) { localStorage.setItem(k, JSON.stringify(obj.data[k])); });
      } catch (e) {
        toast('!', 'Stockage indisponible', 'Le navigateur refuse d\'écrire les données.', 't-p');
        return;
      }
      closeModal();
      toast('✓', 'Progression restaurée', 'La page va se recharger.', 't-y');
      setTimeout(function () { location.reload(); }, 700);
    };
    reader.onerror = function () { toast('!', 'Lecture impossible', 'Réessaie avec un autre fichier.', 't-p'); };
    reader.readAsText(file);
  }

  function openBackup() {
    var stats = [
      [Object.keys(S.done).length + ' / ' + NOTIONS.length, 'notions'],
      [Object.keys(S.quiz).length, 'quiz'],
      [Object.keys(S.srs).length, 'cartes'],
      [Object.keys(S.ex).length, 'codes complets']
    ];
    var m = openModal('<div class="pal" role="dialog" aria-modal="true" aria-label="Sauvegarde de la progression"><div class="help-h"><b>Sauvegarde de la progression</b><button type="button" class="x-btn" data-close aria-label="Fermer">×</button></div><div class="help-b">' +
      '<p class="sv-intro">Ta progression est enregistrée uniquement dans ce navigateur. Exporte un fichier pour la retrouver sur un autre appareil, ou importe une sauvegarde.</p>' +
      '<div class="sv-stats">' + stats.map(function (x) { return '<div class="sv-stat"><b>' + x[0] + '</b><small>' + x[1] + '</small></div>'; }).join('') + '</div>' +
      '<div class="sv-actions"><button type="button" class="btn primary" data-sv-export>Exporter ma progression</button>' +
      '<label class="btn" for="sv-file">Importer une sauvegarde</label><input id="sv-file" type="file" accept=".json,application/json" hidden></div>' +
      '<p class="sv-note">L\'import ne modifie que les données présentes dans le fichier. Le thème et l\'affichage ne changent pas.</p>' +
      '</div></div>');
    $('[data-close]', m).addEventListener('click', closeModal);
    $('[data-sv-export]', m).addEventListener('click', exportProgress);
    $('#sv-file', m).addEventListener('change', function () { if (this.files && this.files[0]) importProgress(this.files[0]); this.value = ''; });
    $('[data-sv-export]', m).focus();
  }

  /* ---------- mode focus, thème ---------- */
  function setFocus(on) {
    var root = document.documentElement;
    if (on) root.dataset.focus = '1'; else delete root.dataset.focus;
    $('#focus-btn').setAttribute('aria-pressed', !!on);
    try { localStorage.setItem('wd-focus', on ? '1' : '0'); } catch (err) { /* ignoré */ }
    if (window.JRWidgets) requestAnimationFrame(function () { JRWidgets.refresh(content); });
  }
  function toggleTheme() {
    var root = document.documentElement;
    var cur = root.dataset.theme === 'dark' ? 'dark' : 'light';
    var nx = cur === 'dark' ? 'light' : 'dark';
    root.dataset.theme = nx;
    try { localStorage.setItem('jr-theme', nx); } catch (err) { /* ignoré */ }
    if (window.JRWidgets) requestAnimationFrame(function () { JRWidgets.refresh(content); });
  }

  document.addEventListener('keydown', function (e) {
    if (modal) {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); }
      return;
    }
    if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); openPalette(); return; }
    var tag = (document.activeElement || {}).tagName || '';
    if (e.key === 'Escape') { document.body.classList.remove('drawer'); return; }
    if (/input|textarea|select/i.test(tag) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.defaultPrevented) return; // déjà géré par un flow animé survolé
    var k = e.key;
    if (k === '/') { e.preventDefault(); openPalette(); }
    else if (k === '?') { e.preventDefault(); openHelp(); }
    else if (k === 'f' || k === 'F') setFocus(!document.documentElement.dataset.focus);
    else if (k === 't' || k === 'T') toggleTheme();
    else if (current && route !== 'revision') {
      var st = S.step[current.id] || 0;
      if (k === 'ArrowRight' && st < PARTS.length - 1) { e.preventDefault(); setStep(current, st + 1, true); }
      else if (k === 'ArrowLeft' && st > 0) { e.preventDefault(); setStep(current, st - 1, true); }
      else if (/^[1-7]$/.test(k) && !e.shiftKey) setStep(current, +k - 1, true);
      else if (k === 'm' || k === 'M') setDone(current.id, !S.done[current.id]);
    }
  });

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-pal]')) { openPalette(); return; }
    if (e.target.closest('[data-help]')) { openHelp(); return; }
    if (e.target.closest('[data-backup]')) { openBackup(); return; }
    if (e.target.closest('[data-skip]')) { content.setAttribute('tabindex', '-1'); content.focus(); return; }
  });
  $('#kbar-btn').addEventListener('click', function () { openPalette(); });
  var backupBtn = $('#backup-btn');
  if (backupBtn) backupBtn.addEventListener('click', openBackup);
  $('#focus-btn').addEventListener('click', function () { setFocus(!document.documentElement.dataset.focus); });
  $('#focus-btn').setAttribute('aria-pressed', !!document.documentElement.dataset.focus);
  $('#theme-btn').addEventListener('click', toggleTheme);

  /* ---------- retour en haut ---------- */
  var totop = document.createElement('button');
  totop.type = 'button'; totop.className = 'totop'; totop.setAttribute('aria-label', 'Revenir en haut de la page'); totop.title = 'Revenir en haut';
  totop.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  totop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  document.body.appendChild(totop);
  $('#menu-btn').addEventListener('click', function () { document.body.classList.toggle('drawer'); });
  $('#scrim').addEventListener('click', function () { document.body.classList.remove('drawer'); });

  function readbar() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    $('.readbar i').style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
    totop.classList.toggle('show', window.scrollY > 900);
  }
  window.addEventListener('scroll', readbar, { passive: true });

  markToday();
  go();
})();
