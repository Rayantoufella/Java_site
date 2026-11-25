/* ==========================================================================
   practice.js — composants de pratique (aucune dépendance)
     JRPractice.bug(el, bug, state, onSolve)     « Trouve l'erreur » : cliquer la ligne fautive
     JRPractice.quiz(el, questions, opts)        QCM avec explications, score en anneau
     JRPractice.cards(el, cards)                 cartes de révision à retourner
   ========================================================================== */
(function () {
  'use strict';
  var esc = function (s) { return JR.esc(s); };
  var LETTRES = 'ABCDE';

  function codeBlock(src) {
    var c = JR.dedent(src);
    var hl = (window.JRHighlight && JRHighlight.java) ? JRHighlight.java(c) : esc(c);
    return '<div class="code java"><div class="code-bar"><span>Java</span></div><pre class="code-body"><code>' + hl + '</code></pre></div>';
  }

  /* ------------------------------------------------ Trouve l'erreur */
  function bug(el, b, solved, onSolve) {
    var code = JR.dedent(b.code);
    var hl = (window.JRHighlight && JRHighlight.java) ? JRHighlight.java(code) : esc(code);
    var good = b.lignes || [b.ligne];
    var tries = 0;
    el.innerHTML = '<div class="bug' + (solved ? ' solved' : '') + '">' +
      '<div class="bug-h"><span class="bug-ic">?</span><div><b>' + b.titre + '</b><small>' +
      (b.aide || 'Clique sur la ligne qui pose problème.') + '</small></div></div>' +
      '<div class="bug-code">' + hl.split('\n').map(function (l, k) {
        return '<button type="button" class="bug-line' + (solved && good.indexOf(k + 1) >= 0 ? ' right' : '') + '" data-l="' + (k + 1) + '">' +
          '<span class="ln">' + (k + 1) + '</span><span>' + (l || ' ') + '</span></button>';
      }).join('') + '</div>' +
      '<div class="bug-fb' + (solved ? ' ok' : '') + '" aria-live="polite">' +
      (solved ? '<span class="tag ok">Trouvé</span>' + b.expl : '<span class="muted">Lis le code ligne par ligne, puis clique.</span>') + '</div></div>';
    var box = el.firstChild, fb = box.querySelector('.bug-fb');
    box.addEventListener('click', function (e) {
      var btn = e.target.closest('.bug-line');
      if (!btn || box.classList.contains('solved')) return;
      var n = +btn.dataset.l;
      if (good.indexOf(n) >= 0) {
        btn.classList.add('right');
        box.classList.add('solved');
        fb.className = 'bug-fb ok';
        fb.innerHTML = '<span class="tag ok">Bien vu</span>' + b.expl;
        if (onSolve) onSolve();
      } else {
        tries++;
        btn.classList.remove('wrong'); void btn.offsetWidth; btn.classList.add('wrong');
        fb.className = 'bug-fb ko';
        fb.innerHTML = '<span class="tag bad">Pas cette ligne</span>' + (tries >= 2 && b.indice ? b.indice : 'Cette ligne est correcte. Cherche encore.') +
          (tries >= 3 ? ' <button type="button" class="btn sm" data-reveal style="margin-left:6px">Voir la réponse</button>' : '');
      }
    });
    box.addEventListener('click', function (e) {
      if (!e.target.closest('[data-reveal]')) return;
      var btn = box.querySelector('.bug-line[data-l="' + good[0] + '"]');
      if (btn) btn.click();
    });
  }

  /* ------------------------------------------------ Quiz */
  // Mélange l'ordre des réponses à chaque affichage (la bonne réponse ne doit pas toujours être au même endroit)
  function shuffleOpts(q) {
    var idx = q.opts.map(function (_, k) { return k; });
    for (var i = idx.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    var c = {}; for (var key in q) c[key] = q[key];
    c.opts = idx.map(function (k) { return q.opts[k]; });
    c.a = idx.indexOf(q.a);
    return c;
  }

  function quiz(el, Q0, o) {
    o = o || {};
    var Q = Q0.map(shuffleOpts);
    var C = 2 * Math.PI * 30;
    var answered = 0, score = 0;
    var box = document.createElement('div');
    el.innerHTML = '';
    el.appendChild(box);
    box.innerHTML = '<div class="quiz-head"><div class="ring"><svg viewBox="0 0 78 78"><circle class="bg" cx="39" cy="39" r="30"/>' +
      '<circle class="fg" cx="39" cy="39" r="30" stroke-dasharray="' + C + '" stroke-dashoffset="' + C + '"/></svg><b class="qs">0</b></div>' +
      '<div class="qh-t"><b>' + (o.titre || 'Vérifie que tu as compris') + '</b><span class="qbest"></span></div>' +
      '<span class="tag y">' + Q.length + ' questions</span></div>' +
      Q.map(function (q, n) {
        return '<div class="q" data-q="' + n + '"><p class="qq"><span class="qn">' + (n + 1) + '</span><span>' + q.q + '</span></p>' +
          (q.code ? codeBlock(q.code) : '') +
          '<div class="opts">' + q.opts.map(function (t, k) {
            return '<button type="button" class="opt" data-k="' + k + '"><span class="ol">' + LETTRES[k] + '</span><span>' + t + '</span></button>';
          }).join('') + '</div><div class="expl"></div></div>';
      }).join('') +
      '<div class="quiz-end" hidden></div>';
    var ring = box.querySelector('.ring .fg'), qs = box.querySelector('.qs'), end = box.querySelector('.quiz-end');
    function showBest() {
      var b = o.getBest ? o.getBest() : null;
      box.querySelector('.qbest').textContent = b == null ? 'Réponds à chaque question : l\'explication s\'affiche tout de suite.'
        : 'Ton meilleur score : ' + b + ' / ' + Q.length;
    }
    showBest();
    box.addEventListener('click', function (e) {
      var opt = e.target.closest('.opt');
      if (!opt || opt.disabled) return;
      var qEl = opt.closest('.q'), q = Q[+qEl.dataset.q], k = +opt.dataset.k;
      qEl.querySelectorAll('.opt').forEach(function (b) {
        b.disabled = true;
        if (+b.dataset.k === q.a) b.classList.add('good');
      });
      var ok = k === q.a;
      if (!ok) opt.classList.add('wrong'); else score++;
      answered++;
      var ex = qEl.querySelector('.expl');
      ex.innerHTML = '<span class="tag ' + (ok ? 'ok' : 'bad') + '">' + (ok ? 'Juste' : 'Pas tout à fait') + '</span> ' + (q.e || '') +
        (q.lien ? ' <a href="#' + q.lien + '">Revoir la notion ' + (q.lienNum || '') + ' →</a>' : '');
      ex.classList.add('show');
      qs.textContent = score;
      ring.style.strokeDashoffset = C * (1 - score / Q.length);
      if (answered === Q.length) {
        if (o.setBest) o.setBest(score);
        showBest();
        var parfait = score === Q.length;
        end.hidden = false;
        end.innerHTML = '<span class="tag ' + (parfait ? 'ok' : 'warn') + '">' + score + ' / ' + Q.length + '</span>' +
          '<span>' + (parfait ? 'Parfait, tu maîtrises cette partie.' : score >= Q.length / 2 ? 'Pas mal. Relis les explications en rouge puis recommence.' : 'Revois la notion, puis recommence.') + '</span>' +
          '<button type="button" class="btn sm" data-redo>Recommencer</button>' +
          (parfait && o.onPerfect ? '<button type="button" class="btn sm green" data-perfect>Marquer comme maîtrisée</button>' : '');
      }
    });
    box.addEventListener('click', function (e) {
      if (e.target.closest('[data-redo]')) { quiz(el, o.reshuffle ? o.reshuffle() : Q0, o); el.scrollIntoView({ block: 'start' }); }
      if (e.target.closest('[data-perfect]')) { o.onPerfect(); e.target.closest('[data-perfect]').textContent = '✓ Maîtrisée'; }
    });
  }

  /* ------------------------------------------------ Cartes de révision */
  function cards(el, list) {
    el.innerHTML = '<div class="fc-tools"><button type="button" class="btn sm" data-fall>Tout retourner</button>' +
      '<button type="button" class="btn sm" data-shuffle>Mélanger</button>' +
      '<span class="muted small">Lis la question, réponds dans ta tête, puis clique sur la carte.</span></div><div class="fc-grid"></div>';
    var grid = el.querySelector('.fc-grid');
    function draw(L) {
      grid.innerHTML = L.map(function (c) {
        return '<button type="button" class="fc"><div class="fc-in"><div class="fc-f"><span class="fk">' + (c.k || 'Question') + '</span>' +
          '<span class="fq">' + c.q + '</span><span class="fhint">↻ retourner</span></div>' +
          '<div class="fc-b"><span class="fk">Réponse</span><span class="fa">' + c.a + '</span></div></div></button>';
      }).join('');
    }
    draw(list);
    el.addEventListener('click', function (e) {
      var fc = e.target.closest('.fc');
      if (fc) { fc.classList.toggle('flip'); return; }
      if (e.target.closest('[data-fall]')) {
        var all = grid.querySelectorAll('.fc'), anyBack = grid.querySelector('.fc:not(.flip)');
        all.forEach(function (f) { f.classList.toggle('flip', !!anyBack); });
      }
      if (e.target.closest('[data-shuffle]')) draw(list.slice().sort(function () { return Math.random() - 0.5; }));
    });
  }

  window.JRPractice = { bug: bug, quiz: quiz, cards: cards };
})();
