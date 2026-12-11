'use strict';
/* Weitere Spiele: Murdoku (Paket 1) und zwei Mini-Escape-Rooms. Keine Töne, keine Punkte. */
(function () {
  const rnd = n => Math.floor(Math.random() * n);
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hiGet = k => { try { return ((S.P.hi || {})[k]) || 0; } catch (e) { return 0; } };
  const hiSet = (k, v) => { try { S.P.hi = S.P.hi || {}; S.P.hi[k] = v; Store.save(S.P); } catch (e) { } };

  /* ================= Murdoku ================= */
  const RAUMFARBEN = ['#ffe3e3', '#e2f0ff', '#e6f7e1', '#fff3c4', '#efe4ff', '#ffe8cf'];
  Spiele.murdoku1 = function (box) {
    const F = MURDOKU_FAELLE;
    function menu() {
      box.replaceChildren(
        h('p', null, 'Ein Mensch steht allein mit dem Opfer in einem Raum. Das ist der Täter. Setze alle Personen aufs Spielfeld und finde ihn.'),
        h('div', { class: 'mu-menu' }, F.map((f, i) => h('button', { type: 'button', class: 'btn' + (hiGet('murdoku' + i) ? '' : ' sec'), onclick: () => fall(i) },
          (hiGet('murdoku' + i) ? '✅ ' : '🔍 ') + 'Fall ' + (i + 1) + ': ' + f.titel.replace('Der Fall ', ''), h('br'), h('span', { class: 'small' }, f.n + ' × ' + f.n + (f.n === 4 ? ' · leicht' : f.n === 5 ? ' · mittel' : ' · schwer'))))));
    }
    function fall(idx) {
      const f = F[idx], n = f.n;
      const pos = Array(n).fill(null); let selP = -1, bad = new Set(), done = false;
      const status = h('p', { class: 'sp-status', 'aria-live': 'polite' }, 'Wähle eine Person und tippe dann auf ein Feld.');
      const board = h('div', { class: 'mu-grid', style: { gridTemplateColumns: `repeat(${n},1fr)` } });
      const tray = h('div', { class: 'mu-tray' });
      const hints = h('ol', { class: 'mu-hints' });
      const ctl = h('div', { class: 'mu-ctl' });
      const struck = new Set();
      const at = (r, c) => pos.findIndex(p => p && p[0] === r && p[1] === c);
      function conflicts() {
        bad = new Set();
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (pos[i] && pos[j] && (pos[i][0] === pos[j][0] || pos[i][1] === pos[j][1])) { bad.add(i); bad.add(j); }
      }
      function draw() {
        conflicts();
        board.replaceChildren(...f.grid.flatMap((row, r) => row.map((rm, c) => {
          const p = at(r, c), cl = ['mu-cell'];
          if (r < n - 1 && f.grid[r + 1][c] !== rm) cl.push('b'); if (c < n - 1 && row[c + 1] !== rm) cl.push('r');
          if (p >= 0 && bad.has(p)) cl.push('bad');
          const first = f.grid.flat().indexOf(rm) === r * n + c;
          return h('button', { type: 'button', class: cl.join(' '), style: { background: RAUMFARBEN[rm % 6] }, disabled: done, 'aria-label': f.raeume[rm] + (p >= 0 ? ', ' + f.personen[p].name : ''), onclick: () => tap(r, c) },
            first ? h('span', { class: 'mu-rn' }, f.raeume[rm]) : null, p >= 0 ? h('span', { class: 'mu-p' }, f.personen[p].icon) : null);
        })));
        tray.replaceChildren(...f.personen.map((p, i) => h('button', { type: 'button', class: 'mu-pers' + (selP === i ? ' sel' : '') + (pos[i] ? ' placed' : '') + (i === f.opfer ? ' opfer' : ''), disabled: done, onclick: () => { selP = selP === i ? -1 : i; draw(); } },
          h('span', { class: 'mu-pi' }, p.icon), h('span', null, p.name + (i === f.opfer ? ' (Opfer)' : '')), pos[i] ? h('span', { class: 'small' }, '✓ gesetzt') : null)));
      }
      function tap(r, c) {
        if (done) return;
        const p = at(r, c);
        if (selP >= 0) { if (p >= 0 && p !== selP) pos[p] = null; pos[selP] = [r, c]; selP = -1; }
        else if (p >= 0) pos[p] = null;
        else { status.textContent = 'Tippe zuerst auf eine Person unten.'; return; }
        status.textContent = bad.size ? '' : 'Weiter so!'; draw();
        if (bad.size) status.textContent = 'In jeder Reihe und jeder Spalte steht genau eine Person. Rot markierte stehen falsch.';
      }
      function pruefen() {
        if (pos.some(p => !p)) { status.textContent = 'Setze zuerst alle ' + n + ' Personen aufs Spielfeld.'; return; }
        if (f.loesung.every((s, i) => pos[i][0] === s[0] && pos[i][1] === s[1])) wer();
        else {
          const wrong = f.loesung.filter((s, i) => pos[i][0] !== s[0] || pos[i][1] !== s[1]).length;
          status.textContent = 'Noch nicht richtig. ' + wrong + ' Person' + (wrong > 1 ? 'en stehen' : ' steht') + ' falsch. Lies die Hinweise noch einmal genau.';
        }
      }
      function tipp() {
        const l = f.loesung.map((s, i) => (!pos[i] || pos[i][0] !== s[0] || pos[i][1] !== s[1]) ? i : -1).filter(i => i >= 0);
        if (!l.length) return; const i = l[rnd(l.length)];
        const q = at(f.loesung[i][0], f.loesung[i][1]); if (q >= 0 && q !== i) pos[q] = null;
        pos[i] = f.loesung[i].slice(); status.textContent = f.personen[i].name + ' steht jetzt am richtigen Platz.'; draw();
      }
      function wer() {
        done = true; draw();
        const ans = f.personen.map((p, i) => i).filter(i => i !== f.opfer);
        status.textContent = '';
        ctl.replaceChildren(h('h3', null, 'Alle stehen richtig. Wer war der Täter?'), h('p', null, 'Wer steht allein mit ' + f.personen[f.opfer].name + ' im Raum „' + f.raeume[f.grid[f.loesung[f.opfer][0]][f.loesung[f.opfer][1]]] + '“?'),
          h('div', { class: 'mu-tray' }, mix(ans).map(i => h('button', { type: 'button', class: 'mu-pers', onclick: () => {
            if (i === f.moerder) { hiSet('murdoku' + idx, 1); ctl.replaceChildren(h('h3', null, '🎉 Fall gelöst!'), h('p', null, f.personen[i].icon + ' ' + f.personen[i].name + ' war es.'), h('button', { class: 'btn', type: 'button', onclick: menu }, 'Nächster Fall')); }
            else status.textContent = f.personen[i].name + ' war es nicht. Schau, wer wirklich allein beim Opfer im Raum steht.';
          } }, h('span', { class: 'mu-pi' }, f.personen[i].icon), h('span', null, f.personen[i].name)))));
      }
      hints.replaceChildren(...f.hinweise.map((t, i) => h('li', { class: 'mu-hint', onclick: e => { e.currentTarget.classList.toggle('x'); } }, t)));
      ctl.replaceChildren(h('button', { class: 'btn', type: 'button', onclick: pruefen }, '✔ Prüfen'), h('button', { class: 'btn sec', type: 'button', onclick: tipp }, '💡 Tipp'), h('button', { class: 'btn sec', type: 'button', onclick: () => fall(idx) }, '🔄 Neu starten'), h('button', { class: 'btn sec', type: 'button', onclick: menu }, 'Andere Fälle'));
      box.replaceChildren(h('h3', null, f.titel), h('p', null, f.intro), h('p', { class: 'small' }, 'Regel: In jeder Reihe und in jeder Spalte steht genau eine Person. Tippe einen Hinweis an, um ihn abzuhaken.'), status, board, tray, h('h4', null, 'Hinweise'), hints, ctl);
      draw();
    }
    menu();
  };

  /* ================= Escape-Rooms ================= */
  const ESC = {
    escape1: {
      titel: 'Der verschlossene Dachboden', wort: 'TRUHE', icon: '🗝️',
      intro: 'Du bist auf Omas Dachboden. Die Tür ist zugefallen! Löse fünf Rätsel. Jedes Rätsel verrät dir einen Buchstaben für das Lösungswort der Tür.',
      st: [
        { ort: '📦 Die Rezeptkiste', typ: 'ord', frage: 'In der Kiste liegen die Zettel eines Backrezepts, aber durcheinander. Bringe sie in die richtige Reihenfolge.', items: ['Mehl und Eier in die Schüssel geben', 'Alles zu einem Teig verrühren', 'Den Teig in die Form füllen', 'Den Kuchen im Ofen backen', 'Den fertigen Kuchen essen'], tipp: 'Was musst du zuerst haben, bevor du etwas verrühren kannst?', buchstabe: 'T' },
        { ort: '🕰️ Die Kuckucksuhr', typ: 'mc', frage: 'Der Kuckuck ruft zu jeder vollen Stunde so oft, wie die Uhr anzeigt. Wie oft ruft er insgesamt um 2 Uhr, um 3 Uhr und um 4 Uhr?', opts: ['9-mal', '4-mal', '24-mal', '1-mal'], richtig: 0, tipp: 'Rechne 2 + 3 + 4.', buchstabe: 'R' },
        { ort: '📖 Das Tagebuch', typ: 'mc', text: 'Oma Hilde schreibt: „Ich habe den Schlüssel für die Truhe gut versteckt. Mimi, meine Katze, schläft am liebsten in der Nähe des Fensters, aber ich habe den Schlüssel nicht dort versteckt. Er liegt in einer Dose mit bunten Knöpfen. Diese Dose steht neben dem alten Spiegel.“', frage: 'Wo liegt der Schlüssel?', opts: ['In der Knopfdose neben dem Spiegel', 'Auf dem Fensterbrett bei der Katze', 'In Omas Handtasche', 'Unter dem Kopfkissen'], richtig: 0, tipp: 'Lies den zweiten und dritten Satz noch einmal genau.', buchstabe: 'U' },
        { ort: '🔐 Das Zahlenschloss', typ: 'code', frage: 'Auf dem Schloss steht: „Ich denke mir eine Zahl, verdopple sie und zähle 6 dazu. Dann erhalte ich 20.“ Welche Zahl ist es? Gib sie ein.', antwort: 7, tipp: 'Rechne rückwärts: erst 6 abziehen, dann halbieren.', buchstabe: 'H' },
        { ort: '🖼️ Die Bilderrahmen', typ: 'zuo', frage: 'Hinter jedem Rahmen steckt ein Gegenstand. Ordne jedem Gegenstand den passenden Oberbegriff zu.', paare: [['Apfel', 'Obst'], ['Hammer', 'Werkzeug'], ['Geige', 'Instrument'], ['Hose', 'Kleidung']], tipp: 'Welcher Oberbegriff passt zu jedem Wort? Fange mit dem einfachsten an.', buchstabe: 'E' }
      ]
    },
    escape2: {
      titel: 'Das Museum bei Nacht', wort: 'MUMIE', icon: '🚪',
      intro: 'Das Museum ist abgeschlossen und der Alarm schaltet sich gleich ein! Nur wer fünf Rätsel löst, kann das Tor öffnen. Jedes Rätsel verrät dir einen Buchstaben.',
      st: [
        { ort: '⏳ Die Zeitreise-Halle', typ: 'ord', frage: 'Die Tafeln der Ausstellung sind umgefallen. Ordne die Zeitalter vom ältesten zum jüngsten.', items: ['Steinzeit', 'Antike (Römer)', 'Mittelalter (Ritter)', 'Neuzeit', 'Gegenwart (heute)'], tipp: 'Die Steinzeit war lange vor den Römern. Ritter gab es nach den Römern.', buchstabe: 'M' },
        { ort: '💎 Die drei Vitrinen', typ: 'mc', text: 'Drei Vitrinen stehen nebeneinander: links die rote, in der Mitte die blaue, rechts die grüne. Der Diamant liegt nicht in der roten Vitrine. Er liegt auch nicht in der blauen Vitrine.', frage: 'In welcher Vitrine liegt der Diamant?', opts: ['In der grünen Vitrine', 'In der roten Vitrine', 'In der blauen Vitrine', 'In keiner Vitrine'], richtig: 0, tipp: 'Streiche zwei Farben durch. Was bleibt übrig?', buchstabe: 'U' },
        { ort: '🔢 Das Zahlenband', typ: 'code', frage: 'An der Wand steht diese Zahlenreihe: 2, 4, 8, 16, … Welche Zahl kommt als Nächstes? Gib sie ein.', antwort: 32, tipp: 'Jede Zahl ist das Doppelte der Zahl davor.', buchstabe: 'M' },
        { ort: '🌍 Die Weltkarte', typ: 'zuo', frage: 'Vor jedem berühmten Bauwerk fehlt das Schild mit dem Land. Ordne zu.', paare: [['Pyramiden von Gizeh', 'Ägypten'], ['Eiffelturm', 'Frankreich'], ['Kolosseum', 'Italien'], ['Freiheitsstatue', 'USA']], tipp: 'Welches Bauwerk kennst du am sichersten? Starte damit.', buchstabe: 'I' },
        { ort: '🎧 Der Audioguide', typ: 'mc', text: 'Der Audioguide sagt: „Die Mumie ist über 3000 Jahre alt. Sie wurde in Tücher gewickelt, damit sie nicht zerfällt. Sie liegt in einem Sarg aus Holz. Der Sarg wurde bunt bemalt. Man darf die Vitrine nicht berühren, weil das Glas sehr empfindlich ist.“', frage: 'Warum darf man die Vitrine nicht berühren?', opts: ['Das Glas ist sehr empfindlich.', 'Die Mumie ist gefährlich.', 'Der Sarg ist aus Gold.', 'Es ist dunkel im Raum.'], richtig: 0, tipp: 'Suche im Text das Wort „weil“.', buchstabe: 'E' }
      ]
    }
  };

  function escape(id) {
    const E = ESC[id];
    return function (box) {
      let zeit0 = 0, cur = 0, got = [];
      const status = h('p', { class: 'sp-status', 'aria-live': 'polite' });
      const bar = h('div', { class: 'es-bar' });
      const main = h('div', { class: 'es-main' });
      function leiste() {
        bar.replaceChildren(...E.st.map((s, i) => h('span', { class: 'es-tile' + (got[i] ? ' on' : '') + (i === cur && !got[i] ? ' cur' : '') }, got[i] ? s.buchstabe : '?')));
      }
      function intro() {
        box.replaceChildren(h('div', { class: 'es-hero' }, h('div', { class: 'es-big' }, E.icon), h('h3', null, E.titel), h('p', null, E.intro), h('p', { class: 'small' }, '5 Rätsel · etwa 10 Minuten · du kannst dir Tipps holen'),
          h('button', { class: 'btn big', type: 'button', onclick: () => { cur = 0; got = []; zeit0 = Date.now(); box.replaceChildren(bar, status, main); station(); } }, '🚪 Los geht’s')));
      }
      function station() {
        leiste(); status.textContent = ''; const s = E.st[cur];
        const kopf = [h('h3', null, s.ort + '  ·  Rätsel ' + (cur + 1) + ' von 5'), s.text ? h('blockquote', { class: 'es-text' }, s.text) : null, h('p', null, h('b', null, s.frage))];
        const tippBtn = h('button', { class: 'btn sec', type: 'button', onclick: () => { status.textContent = '💡 ' + s.tipp; } }, '💡 Tipp');
        let check;
        const body = [];
        if (s.typ === 'mc') {
          const opts = mix(s.opts.map((t, i) => ({ t, ok: i === s.richtig })));
          body.push(h('div', { class: 'es-opts' }, opts.map(o => h('button', { type: 'button', class: 'btn sec es-opt', onclick: e => { if (o.ok) geloest(); else { e.currentTarget.disabled = true; e.currentTarget.classList.add('falsch'); status.textContent = 'Das passt nicht. Probiere eine andere Antwort.'; } } }, o.t))));
        } else if (s.typ === 'ord') {
          let order = mix(s.items.map((t, i) => ({ t, i }))); while (order.every((o, k) => o.i === k)) order = mix(order);
          const list = h('ol', { class: 'es-ord' });
          const draw = () => list.replaceChildren(...order.map((o, k) => h('li', null, h('span', { class: 'es-t' }, o.t),
            h('button', { type: 'button', class: 'es-mv', 'aria-label': 'nach oben', disabled: k === 0, onclick: () => { [order[k - 1], order[k]] = [order[k], order[k - 1]]; draw(); } }, '▲'),
            h('button', { type: 'button', class: 'es-mv', 'aria-label': 'nach unten', disabled: k === order.length - 1, onclick: () => { [order[k + 1], order[k]] = [order[k], order[k + 1]]; draw(); } }, '▼'))));
          draw(); body.push(list);
          check = () => { if (order.every((o, k) => o.i === k)) geloest(); else status.textContent = 'Die Reihenfolge stimmt noch nicht. Überlege, was zuerst passieren muss.'; };
        } else if (s.typ === 'code') {
          let val = '';
          const disp = h('div', { class: 'es-disp' }, '–');
          const upd = () => disp.textContent = val || '–';
          const pad = h('div', { class: 'es-pad' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', 'OK'].map(k => h('button', { type: 'button', class: 'btn sec', onclick: () => {
            if (k === '⌫') val = val.slice(0, -1); else if (k === 'OK') { if (+val === s.antwort && val) return geloest(); status.textContent = 'Der Code öffnet das Schloss nicht. Rechne noch einmal nach.'; val = ''; } else if (val.length < 3) val += k; upd();
          } }, k)));
          body.push(disp, pad);
        } else if (s.typ === 'zuo') {
          const rechts = mix(s.paare.map(p => p[1]));
          const sels = s.paare.map(p => h('select', { class: 'es-sel' }, h('option', { value: '' }, '– wähle –'), ...rechts.map(r => h('option', { value: r }, r))));
          body.push(h('div', { class: 'es-zuo' }, s.paare.map((p, i) => h('label', null, h('span', null, p[0]), sels[i]))));
          check = () => { if (sels.every((sl, i) => sl.value === s.paare[i][1])) geloest(); else { const n = sels.filter((sl, i) => sl.value === s.paare[i][1]).length; status.textContent = n + ' von ' + s.paare.length + ' passen. Prüfe die anderen noch einmal.'; } };
        }
        main.replaceChildren(...kopf.filter(Boolean), ...body, h('div', { class: 'es-ctl' }, ...[check ? h('button', { class: 'btn', type: 'button', onclick: check }, '✔ Prüfen') : null, tippBtn].filter(Boolean)));
      }
      function geloest() {
        got[cur] = true; leiste(); const s = E.st[cur]; status.textContent = '';
        main.replaceChildren(h('div', { class: 'es-hero' }, h('div', { class: 'es-big' }, '✨'), h('h3', null, 'Gelöst!'), h('p', null, 'Du bekommst den Buchstaben:'), h('div', { class: 'es-letter' }, s.buchstabe),
          h('button', { class: 'btn big', type: 'button', onclick: () => { cur++; if (cur < E.st.length) station(); else abschluss(); } }, cur + 1 < E.st.length ? 'Weiter zum nächsten Rätsel' : 'Zum Tor')));
      }
      function abschluss() {
        leiste(); let pick = []; const L = mix(E.wort.split('').map((c, i) => ({ c, i }))); const used = new Set();
        const slots = h('div', { class: 'es-slots' }), tiles = h('div', { class: 'es-tiles' });
        const draw = () => {
          slots.replaceChildren(...E.wort.split('').map((_, k) => h('span', { class: 'es-slot' }, pick[k] != null ? L.find(x => x.i === pick[k]).c : '')));
          tiles.replaceChildren(...L.map(x => h('button', { type: 'button', class: 'es-tile on big', disabled: used.has(x.i), onclick: () => {
            pick.push(x.i); used.add(x.i); draw();
            if (pick.length === E.wort.length) {
              if (pick.map(i => L.find(y => y.i === i).c).join('') === E.wort) win();
              else { status.textContent = 'Das ist nicht das richtige Wort. Es geht von vorn los.'; pick = []; used.clear(); draw(); }
            }
          } }, x.c)));
        };
        function win() {
          const sek = Math.round((Date.now() - zeit0) / 1000), best = hiGet(id);
          if (!best || sek < best) hiSet(id, sek);
          status.textContent = '';
          main.replaceChildren(h('div', { class: 'es-hero' }, h('div', { class: 'es-big' }, '🎉'), h('h3', null, 'Das Tor ist offen!'), h('p', null, 'Das Lösungswort war „' + E.wort + '“.'), h('p', null, 'Deine Zeit: ' + Math.floor(sek / 60) + ' Min. ' + (sek % 60) + ' Sek.' + (best && sek >= best ? '  ·  Bestzeit: ' + Math.floor(best / 60) + ' Min. ' + (best % 60) + ' Sek.' : '  ·  Neue Bestzeit! 🏆')),
            h('button', { class: 'btn big', type: 'button', onclick: intro }, 'Noch einmal spielen')));
        }
        status.textContent = 'Setze die Buchstaben zum Lösungswort zusammen. Tippe sie nacheinander an.';
        main.replaceChildren(h('h3', null, '🚪 Das letzte Schloss'), h('p', null, 'Du hast alle Buchstaben. Bringe sie in die richtige Reihenfolge: Welches Wort passt zur Geschichte?'), slots, tiles);
        draw();
      }
      intro();
    };
  }
  Spiele.escape1 = escape('escape1');
  Spiele.escape2 = escape('escape2');
})();
