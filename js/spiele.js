'use strict';
/* Spiele der Spielelounge: Vier gewinnt, Korb-Fangspiel, Sudoku, Mastermind.
   Jedes Spiel baut sich in einen Kasten (box). Es gibt keine Töne. Punkte gibt es hier nicht. */
const Spiele = {};
(function () {
  const calm = () => document.body.classList.contains('calm');
  const rnd = n => Math.floor(Math.random() * n);
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hiGet = k => { try { return ((S.P.hi || {})[k]) || 0; } catch (e) { return 0; } };
  const hiSet = (k, v) => { try { S.P.hi = S.P.hi || {}; S.P.hi[k] = v; Store.save(S.P); } catch (e) { } };
  const seg = (opts, cur, on) => {
    const wrap = h('div', { class: 'seg sp-seg', role: 'group' });
    const draw = () => wrap.replaceChildren(...opts.map(([k, t]) => h('button', { type: 'button', class: cur === k ? 'on' : '', onclick: () => { cur = k; draw(); on(k); } }, t)));
    draw(); return wrap;
  };

  /* ================= Vier gewinnt ================= */
  Spiele['vier-gewinnt'] = function (box) {
    const W = 7, H = 6, ORDER = [3, 2, 4, 1, 5, 0, 6];
    let mode = null, b, turn, over, win, last, thinking;
    const status = h('p', { class: 'sp-status', 'aria-live': 'polite' });
    const boardEl = h('div', { class: 'vg-board' });
    const ctl = h('div', { class: 'btnrow' });
    const drop = (g, c) => { for (let r = H - 1; r >= 0; r--) if (!g[r * W + c]) return r; return -1; };
    const line = (g, r, c, p) => {
      for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
        const cells = [r * W + c];
        for (const s of [1, -1]) for (let k = 1; k < 4; k++) {
          const rr = r + dr * k * s, cc = c + dc * k * s;
          if (rr < 0 || rr >= H || cc < 0 || cc >= W || g[rr * W + cc] !== p) break;
          cells.push(rr * W + cc);
        }
        if (cells.length >= 4) return cells;
      }
      return null;
    };
    const WINDOWS = (() => {
      const w = [];
      for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
        const er = r + dr * 3, ec = c + dc * 3; if (er < 0 || er >= H || ec < 0 || ec >= W) continue;
        w.push([0, 1, 2, 3].map(k => (r + dr * k) * W + c + dc * k));
      }
      return w;
    })();
    const evalFor = (g, p) => { // Bewertung aus Sicht von p
      let s = 0; const q = 3 - p;
      for (let r = 0; r < H; r++) { if (g[r * W + 3] === p) s += 3; else if (g[r * W + 3] === q) s -= 3; }
      for (const w of WINDOWS) {
        let a = 0, o = 0; for (const i of w) { if (g[i] === p) a++; else if (g[i] === q) o++; }
        if (a && o) continue;
        if (a === 3) s += 6; else if (a === 2) s += 2; else if (o === 3) s -= 7; else if (o === 2) s -= 2;
      }
      return s;
    };
    const nega = (g, p, d, a, be) => {
      if (d === 0) return evalFor(g, p);
      let best = -1e9, any = false;
      for (const c of ORDER) {
        const r = drop(g, c); if (r < 0) continue; any = true;
        g[r * W + c] = p;
        const v = line(g, r, c, p) ? 100000 + d : -nega(g, 3 - p, d - 1, -be, -a);
        g[r * W + c] = 0;
        if (v > best) best = v; if (best > a) a = best; if (a >= be) break;
      }
      return any ? best : 0;
    };
    const pcChoose = () => {
      const stark = mode === 'pc2', depth = stark ? 6 : 2;
      const valid = ORDER.filter(c => drop(b, c) >= 0);
      if (!stark && Math.random() < 0.25) return valid[rnd(valid.length)];
      let bestV = -1e9, bestC = [];
      for (const c of valid) {
        const r = drop(b, c); b[r * W + c] = 2;
        const v = line(b, r, c, 2) ? 1e6 : -nega(b, 1, depth - 1, -1e9, 1e9);
        b[r * W + c] = 0;
        if (v > bestV) { bestV = v; bestC = [c]; } else if (v === bestV) bestC.push(c);
      }
      return bestC[rnd(bestC.length)];
    };
    const name = p => p === 1 ? 'Rot' : 'Gelb';
    function menu() {
      mode = null;
      box.replaceChildren(h('p', { class: 'sp-intro' }, 'Wer zuerst vier Scheiben in einer Reihe hat, gewinnt: waagerecht, senkrecht oder schräg. Tippe auf eine Spalte, um eine Scheibe fallen zu lassen.'),
        h('div', { class: 'sp-menu' },
          h('button', { class: 'btn big', onclick: () => start('pc1') }, '🤖 Gegen den Computer · leicht'),
          h('button', { class: 'btn big', onclick: () => start('pc2') }, '🤖 Gegen den Computer · stark'),
          h('button', { class: 'btn big', onclick: () => start('zwei') }, '👫 Zu zweit an einem Tablet')));
    }
    function start(m) {
      mode = m; b = new Array(W * H).fill(0); turn = 1; over = false; win = new Set(); last = null; thinking = false;
      box.replaceChildren(status, boardEl, ctl); draw();
    }
    function draw() {
      boardEl.replaceChildren(...[...Array(W).keys()].map(c => h('button', {
        type: 'button', class: 'vg-col', 'aria-label': 'Spalte ' + (c + 1), disabled: over || thinking || (mode !== 'zwei' && turn !== 1) || drop(b, c) < 0,
        onclick: () => play(c)
      }, [...Array(H).keys()].map(r => {
        const v = b[r * W + c], isLast = last && last.r === r && last.c === c;
        return h('span', { class: 'vg-cell' + (v ? (v === 1 ? ' r' : ' y') : '') + (win.has(r * W + c) ? ' win' : '') + (isLast ? ' fall' : ''), style: isLast ? { '--fall': `${-(r + 1) * 112}%` } : null });
      }))));
      ctl.replaceChildren(h('button', { class: 'btn', onclick: () => start(mode) }, 'Neues Spiel'), h('button', { class: 'btn sec', onclick: menu }, 'Andere Spielart'));
      if (over) return;
      status.textContent = mode === 'zwei' ? name(turn) + ' ist dran.' : (turn === 1 ? 'Du bist dran (Rot).' : 'Der Computer denkt nach …');
    }
    function play(c, by) {
      if (over || !box.isConnected) return;
      const r = drop(b, c); if (r < 0) return;
      const p = turn; b[r * W + c] = p; last = { r, c };
      const cells = line(b, r, c, p);
      if (cells) { over = true; win = new Set(cells); status.textContent = mode === 'zwei' ? name(p) + ' hat gewonnen! 🎉' : (p === 1 ? 'Du hast gewonnen! 🎉' : 'Der Computer hat gewonnen.'); draw(); return; }
      if (b.every(x => x)) { over = true; status.textContent = 'Unentschieden – das Brett ist voll.'; draw(); return; }
      turn = 3 - p;
      if (mode !== 'zwei' && turn === 2) { thinking = true; draw(); setTimeout(() => { if (!box.isConnected || over) return; thinking = false; play(pcChoose(), 'pc'); }, calm() ? 200 : 450); }
      else draw();
    }
    menu();
  };

  /* ================= Korb-Fangspiel ================= */
  Spiele.korb = function (box) {
    const CW = 480, CH = 600, BY = CH - 56, dpr = Math.min(2, window.devicePixelRatio || 1);
    const cv = h('canvas', { class: 'kb-cv', width: CW * dpr, height: CH * dpr, 'aria-label': 'Spielfeld: Bewege den Korb mit dem Finger' });
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);
    const status = h('p', { class: 'sp-status', 'aria-live': 'off' });
    const ov = h('div', { class: 'kb-ov' });
    const wrap = h('div', { class: 'kb-wrap' }, cv, ov);
    let st = null, raf = 0, last = 0, bx = CW / 2, tx = CW / 2, key = 0;
    const GOOD = ['🍎', '🍐', '🍊', '🍒', '🍋'];
    const setStatus = () => { status.textContent = st ? `Punkte: ${st.score}   ·   Leben: ${'❤️'.repeat(Math.max(0, st.lives))}${'🖤'.repeat(Math.max(0, 3 - st.lives))}` : `Dein Rekord: ${hiGet('korb')}`; };
    function showOv(titel, text, knopf) {
      ov.replaceChildren(h('div', { class: 'kb-box' }, h('h3', null, titel), h('p', null, text), h('button', { class: 'btn big', type: 'button', onclick: start }, knopf)));
      ov.hidden = false;
    }
    function start() {
      st = { score: 0, lives: 3, items: [], spawn: 0.5, over: false }; bx = tx = CW / 2;
      ov.hidden = true; setStatus(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    }
    function step(dt) {
      const f = calm() ? 0.7 : 1;
      tx = Math.max(40, Math.min(CW - 40, tx + key * 430 * dt));
      bx += (tx - bx) * Math.min(1, dt * 14);
      st.spawn -= dt;
      if (st.spawn <= 0) {
        st.spawn = Math.max(0.42, 1.0 - st.score * 0.012) / f;
        const stone = Math.random() < Math.min(0.34, 0.16 + st.score * 0.004), star = !stone && Math.random() < 0.09;
        st.items.push({ x: 30 + Math.random() * (CW - 60), y: -30, v: (150 + Math.min(250, st.score * 5)) * f * (0.85 + Math.random() * 0.3), t: stone ? 'stein' : star ? 'stern' : 'obst', e: stone ? '🪨' : star ? '⭐' : GOOD[rnd(GOOD.length)] });
      }
      for (const it of st.items) it.y += it.v * dt;
      st.items = st.items.filter(it => {
        if (it.y > BY - 26 && it.y < BY + 26 && Math.abs(it.x - bx) < 54) {
          if (it.t === 'stein') { st.lives--; } else st.score += it.t === 'stern' ? 3 : 1;
          setStatus(); return false;
        }
        return it.y < CH + 40;
      });
      if (st.lives <= 0) {
        st.over = true; const alt = hiGet('korb'), neu = st.score > alt; if (neu) hiSet('korb', st.score);
        setStatus(); draw();
        showOv(neu && st.score > 0 ? 'Neuer Rekord! 🎉' : 'Geschafft!', `Du hast ${st.score} Punkte gesammelt.` + (neu ? '' : ` Dein Rekord: ${alt}.`), 'Nochmal spielen');
      }
    }
    function draw() {
      const g = ctx.createLinearGradient(0, 0, 0, CH); g.addColorStop(0, '#dff0ff'); g.addColorStop(1, '#fff4d9');
      ctx.fillStyle = g; ctx.fillRect(0, 0, CW, CH);
      ctx.fillStyle = '#b98c5a'; ctx.fillRect(0, CH - 18, CW, 18);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '38px sans-serif';
      if (st) for (const it of st.items) ctx.fillText(it.e, it.x, it.y);
      ctx.font = '64px sans-serif'; ctx.fillText('🧺', bx, BY);
    }
    function loop(now) {
      if (!cv.isConnected || !st || st.over) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      step(dt); draw();
      if (!st.over) raf = requestAnimationFrame(loop);
    }
    const posX = e => { const r = cv.getBoundingClientRect(); return (e.clientX - r.left) / r.width * CW; };
    cv.addEventListener('pointerdown', e => { tx = Math.max(40, Math.min(CW - 40, posX(e))); try { cv.setPointerCapture(e.pointerId); } catch (x) { } });
    cv.addEventListener('pointermove', e => { if (e.pressure > 0 || e.pointerType === 'mouse') tx = Math.max(40, Math.min(CW - 40, posX(e))); });
    const kd = e => { if (!cv.isConnected) { removeEventListener('keydown', kd); removeEventListener('keyup', ku); return; } if (e.key === 'ArrowLeft') key = -1; if (e.key === 'ArrowRight') key = 1; };
    const ku = e => { if (e.key === 'ArrowLeft' && key < 0 || e.key === 'ArrowRight' && key > 0) key = 0; };
    addEventListener('keydown', kd); addEventListener('keyup', ku);
    box.replaceChildren(status, wrap, h('p', { class: 'small sp-hint' }, 'Schiebe den Korb mit dem Finger hin und her. Fange 🍎 🍐 🍊 und ⭐ (3 Punkte). Weiche den Steinen 🪨 aus!'));
    setStatus(); draw();
    showOv('Korb-Fangspiel', 'Fange das Obst und weiche den Steinen aus. Drei Steine im Korb, und das Spiel ist vorbei.', 'Los geht’s');
  };

  /* ================= Sudoku ================= */
  function sudSolve(g, n, br, bc, limit, rn) {
    const full = (1 << n) - 1, nb = n / bc;
    const rows = new Array(n).fill(0), cols = new Array(n).fill(0), bxs = new Array(n).fill(0);
    const bi = i => Math.floor(Math.floor(i / n) / br) * nb + Math.floor((i % n) / bc);
    const a = g.slice();
    for (let i = 0; i < n * n; i++) if (a[i]) { const m = 1 << (a[i] - 1); rows[Math.floor(i / n)] |= m; cols[i % n] |= m; bxs[bi(i)] |= m; }
    const pc = m => { let k = 0; while (m) { m &= m - 1; k++; } return k; };
    let count = 0, first = null;
    (function rec() {
      let best = -1, bm = 0, bk = 99;
      for (let i = 0; i < n * n; i++) if (!a[i]) {
        const m = full & ~(rows[Math.floor(i / n)] | cols[i % n] | bxs[bi(i)]), k = pc(m);
        if (k === 0) return; if (k < bk) { bk = k; best = i; bm = m; if (k === 1) break; }
      }
      if (best < 0) { count++; if (!first) first = a.slice(); return; }
      let vals = []; for (let v = 0; v < n; v++) if (bm & (1 << v)) vals.push(v);
      if (rn) vals = mix(vals);
      const r = Math.floor(best / n), c = best % n, b2 = bi(best);
      for (const v of vals) {
        const bit = 1 << v; a[best] = v + 1; rows[r] |= bit; cols[c] |= bit; bxs[b2] |= bit;
        rec();
        rows[r] &= ~bit; cols[c] &= ~bit; bxs[b2] &= ~bit; a[best] = 0;
        if (count >= limit) return;
      }
    })();
    return { count, first };
  }
  function sudMake(n, br, bc, givens) {
    const sol = sudSolve(new Array(n * n).fill(0), n, br, bc, 1, true).first;
    const puz = sol.slice(); let rem = n * n - givens;
    for (const i of mix([...Array(n * n).keys()])) {
      if (rem <= 0) break;
      const v = puz[i]; puz[i] = 0;
      if (sudSolve(puz, n, br, bc, 2).count !== 1) puz[i] = v; else rem--;
    }
    return { sol, puz };
  }
  Spiele.sudoku = function (box) {
    const SIZES = { '4': [4, 2, 2], '6': [6, 2, 3], '9': [9, 3, 3] };
    const GIV = { '4': { leicht: 10, mittel: 8, schwer: 6 }, '6': { leicht: 24, mittel: 19, schwer: 15 }, '9': { leicht: 42, mittel: 35, schwer: 29 } };
    let size = '6', lvl = (S.P && S.P.stufe) || 'leicht', n, br, bc, sol, given, g, notes, sel, noteMode, wrong, done;
    const status = h('p', { class: 'sp-status', 'aria-live': 'polite' });
    const gridEl = h('div', { class: 'sd-grid' }), padEl = h('div', { class: 'sd-pad' });
    function neu() {
      [n, br, bc] = SIZES[size];
      const r = sudMake(n, br, bc, GIV[size][lvl]);
      sol = r.sol; g = r.puz.slice(); given = r.puz.map(v => !!v); notes = new Array(n * n).fill(0); sel = -1; noteMode = false; wrong = new Set(); done = false;
      status.textContent = 'Fülle jede Zeile, jede Spalte und jeden dick umrandeten Kasten mit den Zahlen 1 bis ' + n + '. Keine Zahl darf doppelt vorkommen.';
      draw();
    }
    function draw() {
      gridEl.style.gridTemplateColumns = `repeat(${n},1fr)`; gridEl.dataset.n = n;
      const sv = sel >= 0 ? g[sel] : 0;
      gridEl.replaceChildren(...g.map((v, i) => {
        const r = Math.floor(i / n), c = i % n;
        const cls = ['sd-cell', given[i] ? 'given' : '', i === sel ? 'sel' : '', sv && v === sv ? 'same' : '', wrong.has(i) ? 'err' : '',
          (c + 1) % bc === 0 && c < n - 1 ? 'tr' : '', (r + 1) % br === 0 && r < n - 1 ? 'tb' : ''].filter(Boolean).join(' ');
        const inner = v ? String(v) : (notes[i] ? h('span', { class: 'sd-notes' }, [...Array(n).keys()].map(k => h('i', null, notes[i] & (1 << k) ? k + 1 : ''))) : '');
        return h('button', { type: 'button', class: cls, 'aria-label': `Zeile ${r + 1}, Spalte ${c + 1}` + (v ? ', ' + v : ', leer'), onclick: () => { sel = i; draw(); } }, inner);
      }));
      padEl.replaceChildren(
        h('div', { class: 'sd-nums' }, [...Array(n).keys()].map(k => h('button', { type: 'button', class: 'btn sd-num', onclick: () => enter(k + 1) }, k + 1))),
        h('div', { class: 'btnrow' },
          h('button', { type: 'button', class: 'btn sec' + (noteMode ? ' on' : ''), onclick: () => { noteMode = !noteMode; draw(); } }, '✏️ Notizen ' + (noteMode ? 'an' : 'aus')),
          h('button', { type: 'button', class: 'btn sec', onclick: () => enter(0) }, '⌫ Löschen'),
          h('button', { type: 'button', class: 'btn sec', onclick: pruefen }, '✔️ Prüfen'),
          h('button', { type: 'button', class: 'btn sec', onclick: tipp }, '💡 Tipp')));
    }
    function enter(k) {
      if (done || sel < 0 || given[sel]) { if (!done && sel < 0) status.textContent = 'Tippe zuerst auf ein Feld.'; return; }
      wrong = new Set();
      if (k === 0) { g[sel] = 0; notes[sel] = 0; }
      else if (noteMode) { if (g[sel]) g[sel] = 0; notes[sel] ^= 1 << (k - 1); }
      else { g[sel] = g[sel] === k ? 0 : k; notes[sel] = 0; }
      draw(); gewonnen();
    }
    function gewonnen() {
      if (g.every((v, i) => v === sol[i])) { done = true; status.textContent = 'Geschafft! Alle Felder stimmen. 🎉'; draw(); }
      else if (g.every(v => v)) status.textContent = 'Alle Felder sind voll, aber es stimmt noch nicht alles. Tippe auf „Prüfen“.';
    }
    function pruefen() {
      if (done) return;
      wrong = new Set(g.map((v, i) => v && v !== sol[i] ? i : -1).filter(i => i >= 0));
      status.textContent = wrong.size ? `Rot markiert: ${wrong.size} Feld${wrong.size > 1 ? 'er stimmen' : ' stimmt'} nicht.` : 'Bis jetzt stimmt alles. Weiter so!';
      draw();
    }
    function tipp() {
      if (done) return;
      let i = sel >= 0 && !given[sel] && g[sel] !== sol[sel] ? sel : -1;
      if (i < 0) { const l = g.map((v, k) => v !== sol[k] ? k : -1).filter(k => k >= 0); if (!l.length) return; i = l[rnd(l.length)]; }
      g[i] = sol[i]; notes[i] = 0; sel = i; wrong = new Set(); draw(); gewonnen();
    }
    box.replaceChildren(
      h('div', { class: 'sd-opts' },
        h('div', null, h('span', { class: 'small' }, 'Größe'), seg([['4', '4 × 4'], ['6', '6 × 6'], ['9', '9 × 9']], size, k => { size = k; neu(); })),
        h('div', null, h('span', { class: 'small' }, 'Schwierigkeit'), seg([['leicht', 'leicht'], ['mittel', 'mittel'], ['schwer', 'schwer']], lvl, k => { lvl = k; neu(); })),
        h('button', { type: 'button', class: 'btn', onclick: neu }, '🔄 Neues Rätsel')),
      status, gridEl, padEl);
    neu();
  };

  /* ================= Mastermind ================= */
  Spiele.mastermind = function (box) {
    const COL = [['#d63a3a', '●'], ['#f2c200', '▲'], ['#2e9b4a', '■'], ['#2f6fd6', '◆'], ['#8a4bd1', '★'], ['#f08a24', '♥']];
    const LV = { leicht: { len: 4, k: 5, dup: false, max: 10 }, mittel: { len: 4, k: 6, dup: true, max: 10 }, schwer: { len: 5, k: 6, dup: true, max: 12 } };
    let lvl = (S.P && S.P.stufe) || 'leicht', cfg, code, hist, cur, over;
    const status = h('p', { class: 'sp-status', 'aria-live': 'polite' });
    const rowsEl = h('div', { class: 'mm-rows' }), ctl = h('div', { class: 'mm-ctl' });
    const dot = (i, onclick, extra) => h(onclick ? 'button' : 'span', { type: onclick ? 'button' : null, class: 'mm-dot' + (i == null ? ' leer' : '') + (extra ? ' ' + extra : ''), style: i == null ? null : { background: COL[i][0] }, onclick, 'aria-label': i == null ? 'leer' : 'Farbe ' + (i + 1) }, i == null ? '' : COL[i][1]);
    const fb = (c, gu) => {
      let sch = 0; const cc = {}, gc = {};
      gu.forEach((v, i) => { if (v === c[i]) sch++; else { cc[c[i]] = (cc[c[i]] || 0) + 1; gc[v] = (gc[v] || 0) + 1; } });
      let wh = 0; for (const k in gc) wh += Math.min(gc[k], cc[k] || 0);
      return [sch, wh];
    };
    const pegs = ([s, w]) => h('span', { class: 'mm-pegs', 'aria-hidden': 'true' }, [...Array(s).fill('●'), ...Array(w).fill('○')].map(x => h('i', { class: x === '●' ? 'b' : 'w' }, x)));
    const fbText = ([s, w]) => (s || w) ? [s ? `${s} richtig` : '', w ? `${w} nur die Farbe` : ''].filter(Boolean).join(', ') : 'nichts passt';
    function neu() {
      cfg = LV[lvl];
      const pool = [...Array(cfg.k).keys()];
      code = cfg.dup ? Array.from({ length: cfg.len }, () => rnd(cfg.k)) : mix(pool).slice(0, cfg.len);
      hist = []; cur = []; over = false; draw();
    }
    function pruefen() {
      if (cur.length !== cfg.len || over) return;
      const f = fb(code, cur); hist.push({ g: cur.slice(), f }); cur = [];
      if (f[0] === cfg.len) { over = true; status.textContent = `Code geknackt in ${hist.length} Versuch${hist.length > 1 ? 'en' : ''}! 🎉`; }
      else if (hist.length >= cfg.max) { over = true; status.textContent = 'Leider nicht geknackt. Unten siehst du den geheimen Code.'; }
      draw();
    }
    function draw() {
      if (!over) status.textContent = `Versuch ${hist.length + 1} von ${cfg.max}. Geheimer Code: ${cfg.len} Plätze, ${cfg.k} Farben, ${cfg.dup ? 'eine Farbe kann mehrfach vorkommen' : 'jede Farbe höchstens einmal'}.`;
      rowsEl.replaceChildren(...hist.map(r => h('div', { class: 'mm-row' }, h('div', { class: 'mm-g' }, r.g.map(i => dot(i))), pegs(r.f), h('span', { class: 'mm-t' }, fbText(r.f)))));
      if (over) {
        rowsEl.append(h('div', { class: 'mm-row mm-code' }, h('div', { class: 'mm-g' }, code.map(i => dot(i))), h('span', { class: 'mm-t' }, 'geheimer Code')));
        ctl.replaceChildren(h('button', { type: 'button', class: 'btn big', onclick: neu }, 'Neues Spiel'));
        return;
      }
      rowsEl.append(h('div', { class: 'mm-row cur' }, h('div', { class: 'mm-g' }, Array.from({ length: cfg.len }, (_, k) => cur[k] != null ? dot(cur[k], () => { cur.splice(k, 1); draw(); }) : dot(null))), h('span', { class: 'mm-t' }, 'dein Versuch')));
      ctl.replaceChildren(
        h('div', { class: 'mm-pal' }, [...Array(cfg.k).keys()].map(i => dot(i, () => { if (cur.length < cfg.len) { cur.push(i); draw(); } }, 'pal'))),
        h('div', { class: 'btnrow' },
          h('button', { type: 'button', class: 'btn', disabled: cur.length !== cfg.len, onclick: pruefen }, '✔️ Prüfen'),
          h('button', { type: 'button', class: 'btn sec', disabled: !cur.length, onclick: () => { cur = []; draw(); } }, '⌫ Löschen')));
    }
    box.replaceChildren(
      h('div', { class: 'sd-opts' }, h('div', null, h('span', { class: 'small' }, 'Schwierigkeit'), seg([['leicht', 'leicht'], ['mittel', 'mittel'], ['schwer', 'schwer']], lvl, k => { lvl = k; neu(); })),
        h('button', { type: 'button', class: 'btn', onclick: neu }, '🔄 Neues Spiel')),
      h('p', { class: 'sp-intro' }, 'Tippe Farben nacheinander an und dann auf „Prüfen“. Zu jedem Versuch bekommst du Hinweise: ', h('b', null, '●'), ' = richtige Farbe am richtigen Platz, ', h('b', null, '○'), ' = richtige Farbe, aber falscher Platz. Tippe auf eine gesetzte Farbe, um sie wieder zu entfernen.'),
      status, rowsEl, ctl);
    neu();
  };
})();
