/* ==========================================================================
   TEIL 7b: LERNSPIEL (Belohnung nach einer Übungsrunde mit 100 %)
   Wer in einem Kapitel alle Aufgaben richtig hat, schaltet ein kleines Lernspiel zum
   gleichen Thema frei. Es läuft SPIEL_MINUTEN Minuten, ab dem Druck auf „Spiel starten“. Alle Spiele benutzen die
   Abfragekarten (`karten`) des Kapitels, passen also immer zum Thema. Gespeichert wird nur in localStorage
   (prog.spiele: frei / bis, prog.spielBest: beste Punkte). Keine Töne, keine Spracherkennung.
   ========================================================================== */
const SPIEL_MINUTEN = 4;
const SPIEL_FREI_STUNDEN = 24;       /* ein freigeschaltetes Spiel bleibt so lange bereit */

const spielMoeglich = t => !!(t && verfuegbar(t) && t.karten && t.karten.length >= 8);   /* gilt für jedes Kapitel */
function spielStatus(id) {
  const s = (prog.spiele || {})[id];
  if (!s) return 'gesperrt';
  if (s.bis) { if (s.bis > Date.now()) return 'laeuft'; delete prog.spiele[id]; saveProg(); return 'gesperrt'; }
  if (s.frei && s.frei > Date.now()) return 'bereit';
  delete prog.spiele[id]; saveProg(); return 'gesperrt';
}
function spielFreischalten(id) {
  prog.spiele = prog.spiele || {};
  prog.spiele[id] = { frei: Date.now() + SPIEL_FREI_STUNDEN * 3600000, bis: null };
  saveProg();
}
const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const artikelWeg = s => s.replace(/^(the|a|an|to)\s+/i, '');

/* Abschnitt „Zusatzlevel“ auf der Kapitelseite (wie in den Lernpfaden Deutsch und Digitale Grundbildung: immer sichtbar, gesperrt oder freigeschaltet) */
function spielHinweis(id) {
  const t = BY[id];
  if (!spielMoeglich(t)) return null;
  const st = spielStatus(id);
  const p = prog.themen[id];
  const knopf = txt => h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/spiel/' + id }, txt));
  const inhalt = st === 'bereit' ? [h('p', null, '🎮 ', h('strong', null, 'Freigeschaltet! '), `Du hast es dir mit 100 % verdient: ${SPIEL_MINUTEN} Minuten Spielzeit.`), knopf('Zum Zusatzlevel')]
    : st === 'laeuft' ? [h('p', null, '🎮 Dein Lernspiel läuft gerade noch.'), knopf('Weiterspielen')]
    : [h('p', null, '🔒 ', h('strong', null, 'Noch gesperrt. '), `Hast du beim Üben alle Aufgaben richtig (100 %), warten hier Spiele zu diesem Thema auf dich: ${SPIEL_MINUTEN} Minuten Spielzeit.` + (p && p.best != null ? ` Dein bestes Ergebnis: ${Math.round(p.best * 100)} %.` : ''))];
  return h('section', { class: 'abschnitt' }, h('h2', null, 'Zusatzlevel'), h('div', { class: 'zusatz' + (st === 'gesperrt' ? ' gesperrt' : '') }, ...inhalt));
}

function spielPage(id) {
  const t = BY[id];
  if (!spielMoeglich(t)) return themaPage(id);
  document.title = 'Lernspiel: ' + t.titel;
  const wrap = h('div', { class: 'b-sp' });
  app.append(wrap);
  wrap.append(h('p', { class: 'crumb' }, h('a', { href: '#/thema/' + id }, '← ' + t.titel)), h('h1', null, '🎮 Lernspiel: ' + t.titel));
  let st = spielStatus(id);
  if (st === 'gesperrt') {
    wrap.append(h('div', { class: 'card' },
      h('p', null, h('strong', null, 'Das Lernspiel ist noch gesperrt. ')),
      h('p', null, `Mach die Übungsrunde zu diesem Kapitel und beantworte alle Aufgaben richtig (100 %). Dann schaltest du das Spiel frei und darfst ${SPIEL_MINUTEN} Minuten spielen. Das Spiel benutzt die Wörter und Sätze aus diesem Kapitel.`),
      h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/ueben/' + id }, 'Üben starten'), h('a', { class: 'btn sec', href: '#/thema/' + id }, 'Zum Kapitel'))));
    return;
  }
  if (st === 'bereit') {
    wrap.append(h('div', { class: 'card' },
      h('p', null, h('strong', null, 'Congratulations! '), `Alle Aufgaben richtig. Du hast ${SPIEL_MINUTEN} Minuten Spielzeit zu diesem Thema. Die Zeit läuft ab dem Druck auf „Spiel starten“ und hält nicht an.`),
      h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: () => {
        prog.spiele[id].bis = Date.now() + SPIEL_MINUTEN * 60000; saveProg(); route();
      } }, `▶ Spiel starten (${SPIEL_MINUTEN} Minuten)`), h('a', { class: 'btn sec', href: '#/thema/' + id }, 'Später'))));
    return;
  }
  spielLaeuft(t, wrap, prog.spiele[id].bis);
}

function spielLaeuft(t, wrap, bis) {
  const id = t.id;
  const paare = t.karten.map(k => ({ en: k[0], de: k[1] }));
  const punkte = { memory: 0, blitz: 0, salat: 0, ballon: 0, wahr: 0, hoer: 0 };
  let ende = false, gen = 0;
  const zeit = h('strong', { class: 'spiel-zeit' }, mmss(bis - Date.now()));
  const kopf = h('div', { class: 'spiel-kopf' }, h('span', null, '⏱ Noch ', zeit), h('span', { class: 'sr', role: 'status', 'aria-live': 'polite', id: 'spiel-ansage' }));
  const buehne = h('div', { class: 'spiel-buehne' });
  wrap.append(kopf, buehne);
  const ansage = txt => { const a = document.getElementById('spiel-ansage'); if (a) a.textContent = txt; };
  let eineMinute = false;
  const tick = setInterval(() => {
    const rest = bis - Date.now();
    if (rest <= 0) return beenden();
    zeit.textContent = mmss(rest);
    if (rest < 60000 && !eineMinute) { eineMinute = true; ansage('Noch eine Minute.'); }
  }, 500);
  cleanup = () => { clearInterval(tick); gen++; };

  function beenden() {
    if (ende) return;
    ende = true; clearInterval(tick); gen++;
    delete prog.spiele[id];
    prog.spielBest = prog.spielBest || {};
    const neu = [];
    Object.keys(punkte).forEach(g => { const k = id + ':' + g; if (punkte[g] > (prog.spielBest[k] || 0)) { prog.spielBest[k] = punkte[g]; if (punkte[g] > 0) neu.push(g); } });
    saveProg();
    zeit.textContent = '0:00'; ansage('Die Zeit ist um.');
    const zeile = (name, p, g) => h('li', null, `${name}: `, h('strong', null, String(p)), (prog.spielBest[id + ':' + g] || 0) > 0 ? ` (Bestwert: ${prog.spielBest[id + ':' + g]})` : '');
    buehne.replaceChildren(h('div', { class: 'card' },
      begleiter('Time’s up! Die Spielzeit ist um. Gut gespielt!', 'jubel'),
      h('h2', null, 'Deine Punkte'),
      h('ul', null, zeile('Paare finden', punkte.memory, 'memory'), zeile('Blitz (richtige Antworten)', punkte.blitz, 'blitz'), zeile('Buchstabensalat (Punkte)', punkte.salat, 'salat'),
        zeile('Ballon-Rätsel (Punkte)', punkte.ballon, 'ballon'), zeile('True or false (richtige Antworten)', punkte.wahr, 'wahr'), zeile('Hör-Blitz (richtige Antworten)', punkte.hoer, 'hoer')),
      h('p', null, 'Um wieder zu spielen, mach noch einmal eine Übungsrunde mit 100 %.'),
      h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/ueben/' + id }, 'Nochmal üben'), h('a', { class: 'btn sec', href: '#/thema/' + id }, 'Zum Kapitel'), h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad'))));
  }
  const nach = (ms, fn) => { const g = gen; setTimeout(() => { if (g === gen && !ende) fn(); }, ms); };
  const punkteAnzeige = h('p', { class: 'spiel-punkte', 'aria-live': 'off' });
  const zeigePunkte = g => { punkteAnzeige.textContent = 'Punkte in diesem Spiel: ' + punkte[g]; };

  /* Menü ------------------------------------------------------------ */
  /* Hat ein Kapitel zu wenige passende Wörter, kommen welche aus den Kapiteln davor dazu (beim ersten Kapitel aus den folgenden). */
  const ergaenzt = bauen => {
    const eigene = bauen(paare);
    if (eigene.length >= 4) return eigene;
    const i = THEMEN.indexOf(t), abstand = x => { const j = THEMEN.indexOf(x); return j < i ? i - j : j - i + THEMEN.length; };
    const liste = eigene.slice(), da = new Set(liste.map(x => x.w.toLowerCase()));
    for (const x of THEMEN.filter(x => x !== t && verfuegbar(x) && x.karten).sort((a, b) => abstand(a) - abstand(b))) {
      for (const n of bauen(x.karten.map(c => ({ en: c[0], de: c[1] })))) if (!da.has(n.w.toLowerCase())) { da.add(n.w.toLowerCase()); liste.push(n); }
      if (liste.length >= 8) break;
    }
    return liste;
  };
  const salatKand = ergaenzt(ps => ps.map(p => ({ w: artikelWeg(p.en).replace(/[?!.]/g, ''), de: p.de })).filter(k => /^[a-z]+$/i.test(k.w) && k.w.length >= 4 && k.w.length <= 12));
  /* Für das Ballon-Rätsel dürfen es auch kurze Wendungen sein (Leerzeichen und Apostroph werden gezeigt) */
  const ballonKand = ergaenzt(ps => ps.map(p => ({ w: artikelWeg(p.en).replace(/[?!.,]/g, '').replace(/[’‘]/g, "'").trim(), de: p.de }))
    .filter(k => /^[a-z' -]+$/i.test(k.w) && k.w.replace(/[^a-z]/gi, '').length >= 4 && k.w.replace(/[^a-z]/gi, '').length <= 16 && k.w.split(' ').length <= 3));
  function menue() {
    gen++;
    buehne.replaceChildren(
      h('p', null, 'Wähle ein Spiel. Du kannst jederzeit wechseln, solange die Zeit läuft.'),
      h('div', { class: 'spiel-menue' },
        h('button', { type: 'button', class: 'opt spiel-wahl', onclick: memory }, h('strong', null, '🃏 Paare finden'), h('span', { class: 'small' }, 'Finde die Paare: englisches Wort und deutsche Bedeutung.')),
        h('button', { type: 'button', class: 'opt spiel-wahl', onclick: blitz }, h('strong', null, '⚡ Blitz'), h('span', { class: 'small' }, 'Wähle schnell die richtige Übersetzung, hin und zurück.')),
        h('button', { type: 'button', class: 'opt spiel-wahl', disabled: ballonKand.length < 4, onclick: ballon }, h('strong', null, '🎈 Ballon-Rätsel'), h('span', { class: 'small' }, ballonKand.length < 4 ? 'Für dieses Thema gibt es zu wenige einzelne Wörter.' : 'Rate Wort oder Wendung Buchstabe für Buchstabe. Sechs Fehler und die Ballons sind weg.')),
        h('button', { type: 'button', class: 'opt spiel-wahl', onclick: wahrfalsch }, h('strong', null, '✅ True or false?'), h('span', { class: 'small' }, 'Stimmt die Übersetzung? Entscheide schnell.')),
        h('button', { type: 'button', class: 'opt spiel-wahl', disabled: !TTS.bereit, onclick: hoerBlitz }, h('strong', null, '🎧 Hör-Blitz'), h('span', { class: 'small' }, TTS.bereit ? 'Hör das englische Wort oder den Satz und wähle die Bedeutung.' : 'Dafür braucht dein Gerät eine englische Stimme (siehe „Vorlesen einstellen“).')),
        h('button', { type: 'button', class: 'opt spiel-wahl', disabled: salatKand.length < 4, onclick: salat }, h('strong', null, '🔤 Buchstabensalat'), h('span', { class: 'small' }, salatKand.length < 4 ? 'Für dieses Thema gibt es zu wenige einzelne Wörter.' : 'Bring die Buchstaben in die richtige Reihenfolge und schreibe das Wort.'))));
  }
  const zurueck = () => h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn sec', onclick: menue }, '← Anderes Spiel'));

  /* Paare finden ---------------------------------------------------------- */
  function memory() {
    gen++;
    const geeignet = shuffle(paare.filter(p => p.en.length <= 24 && p.de.length <= 28));
    const wahl = []; const vEn = new Set(), vDe = new Set();
    for (const p of (geeignet.length >= 4 ? geeignet : shuffle(paare))) { if (vEn.has(p.en) || vDe.has(p.de)) continue; vEn.add(p.en); vDe.add(p.de); wahl.push(p); if (wahl.length === 6) break; }
    const karten = shuffle(wahl.flatMap((p, i) => [{ i, txt: p.en, lang: 'en-GB' }, { i, txt: p.de, lang: 'de' }]));
    let offen = [], sperre = false, gefunden = 0;
    const info = h('p', { role: 'status', 'aria-live': 'polite', class: 'spiel-info' }, 'Tippe zwei Karten an. Gehören sie zusammen?');
    const grid = h('div', { class: 'mem-grid' });
    karten.forEach(k => {
      k.btn = h('button', { type: 'button', class: 'mem-karte', 'aria-label': 'Verdeckte Karte' }, '❓');
      k.btn.onclick = () => klick(k);
      grid.append(k.btn);
    });
    const zeige = k => { k.btn.textContent = k.txt; k.btn.lang = k.lang; k.btn.classList.add('auf'); k.btn.removeAttribute('aria-label'); };
    const verdecke = k => { k.btn.textContent = '❓'; k.btn.removeAttribute('lang'); k.btn.classList.remove('auf'); k.btn.setAttribute('aria-label', 'Verdeckte Karte'); };
    function klick(k) {
      if (ende || sperre || k.fertig || offen.includes(k)) return;
      zeige(k); offen.push(k);
      if (offen.length < 2) return;
      const [a, b] = offen; offen = [];
      if (a.i === b.i) {
        [a, b].forEach(x => { x.fertig = true; x.btn.classList.add('fertig'); x.btn.textContent = '✓ ' + x.txt; x.btn.disabled = true; });
        punkte.memory++; gefunden++; zeigePunkte('memory');
        info.textContent = '✓ Ein Paar: ' + a.txt + ' = ' + b.txt;
        if (gefunden === wahl.length) { info.textContent = '✓ Alle Paare gefunden! Neues Brett …'; nach(1500, memory); }
      } else {
        sperre = true; info.textContent = '✗ Das passt nicht zusammen.';
        nach(1100, () => { verdecke(a); verdecke(b); sperre = false; info.textContent = 'Versuche es weiter.'; });
        setTimeout(() => { if (sperre) { verdecke(a); verdecke(b); sperre = false; } }, 1300);
      }
    }
    zeigePunkte('memory');
    buehne.replaceChildren(h('h2', null, '🃏 Paare finden'), punkteAnzeige, info, grid, zurueck());
  }

  /* Blitz ----------------------------------------------------------- */
  function blitz() {
    gen++;
    let serie = 0;
    const box = h('div');
    function frage() {
      const k = paare[Math.floor(Math.random() * paare.length)];
      const hin = Math.random() < 0.5;                 /* hin: Englisch zeigen, Deutsch wählen */
      const fr = hin ? k.en : k.de, soll = hin ? k.de : k.en;
      const falsch = []; for (const p of shuffle(paare)) { const x = hin ? p.de : p.en; if (x !== soll && !falsch.includes(x)) falsch.push(x); if (falsch.length === 3) break; }
      const opt = shuffle([soll, ...falsch]);
      const fb = h('p', { role: 'status', 'aria-live': 'polite', class: 'spiel-info' });
      const btns = opt.map(o => h('button', { type: 'button', class: 'opt', lang: hin ? 'de' : 'en-GB', onclick: () => {
        if (ende) return;
        btns.forEach(b => b.disabled = true);
        const gut = o === soll;
        btns.forEach(b => { if (b.textContent === soll) b.classList.add('ok'); else if (b.textContent === o) b.classList.add('bad'); });
        if (gut) { punkte.blitz++; serie++; fb.textContent = '✓ Richtig!' + (serie >= 3 ? ` ${serie} in Folge!` : ''); } else { serie = 0; fb.textContent = '✗ Nicht ganz. Richtig ist: ' + soll; }
        zeigePunkte('blitz');
        nach(gut ? 800 : 1900, frage);
      } }, o));
      box.replaceChildren(h('p', { class: 'ex-frage' }, hin ? 'Was heißt das auf Deutsch?' : 'Wie sagst du das auf Englisch?'), h('p', { class: 'blitz-wort', lang: hin ? 'en-GB' : 'de' }, fr), h('div', { class: 'opts' }, btns), fb);
    }
    zeigePunkte('blitz');
    buehne.replaceChildren(h('h2', null, '⚡ Blitz'), punkteAnzeige, box, zurueck());
    frage();
  }

  /* Buchstabensalat --------------------------------------------------- */
  function salat() {
    gen++;
    let vorrat = shuffle(salatKand);
    const box = h('div');
    function neu() {
      if (!vorrat.length) vorrat = shuffle(salatKand);
      const k = vorrat.pop();
      let buch = k.w.toLowerCase().split('');
      for (let n = 0; n < 12; n++) { const m = shuffle(buch); buch = m; if (m.join('') !== k.w.toLowerCase()) break; }
      let tipp = false, fertig = false;
      const { inp, leiste } = enFeld({ size: 14, label: 'Dein Wort' });
      const fb = h('p', { role: 'status', 'aria-live': 'polite', class: 'spiel-info' });
      const weiter = h('button', { type: 'button', class: 'btn', style: 'display:none', onclick: neu }, 'Weiter');
      const pruefen = h('button', { type: 'button', class: 'btn', onclick: () => {
        if (ende || fertig) return;
        const r = pruefeAntwort(inp.value, [k.w], false);
        if (!inp.value.trim()) { fb.textContent = 'Schreibe zuerst dein Wort.'; return; }
        if (r.stufe === 'falsch') { fb.textContent = '✗ Das ist es noch nicht. Versuche es noch einmal oder nimm einen Tipp.'; return; }
        fertig = true; const p = (tipp ? 1 : 2) * (r.stufe === 'richtig' ? 1 : 0.5);
        punkte.salat += p; zeigePunkte('salat');
        fb.textContent = (r.stufe === 'richtig' ? '✓ Richtig! ' : '≈ Fast richtig, achte auf die Schreibung: ') + k.w + ` (+${p})`;
        inp.disabled = true; pruefen.style.display = 'none'; weiter.style.display = ''; weiter.focus();
      } }, 'Prüfen');
      const tippBtn = h('button', { type: 'button', class: 'btn sec', onclick: () => { tipp = true; fb.textContent = `Tipp: Das Wort beginnt mit „${k.w[0]}“ und hat ${k.w.length} Buchstaben.`; } }, 'Tipp (halbe Punkte)');
      const skip = h('button', { type: 'button', class: 'btn sec', onclick: () => { if (fertig) return; fertig = true; fb.textContent = 'Das Wort war: ' + k.w; inp.disabled = true; pruefen.style.display = 'none'; tippBtn.style.display = 'none'; weiter.style.display = ''; weiter.focus(); } }, 'Überspringen');
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); pruefen.click(); } });
      box.replaceChildren(
        h('p', { class: 'ex-frage' }, 'Welches englische Wort ist das? Bedeutung: ', h('strong', { lang: 'de' }, k.de)),
        h('p', { class: 'salat-buchstaben', lang: 'en-GB', 'aria-label': 'Buchstaben: ' + buch.join(', ') }, buch.join(' ').toUpperCase()),
        h('div', null, inp), leiste, h('div', { class: 'btnrow' }, pruefen, tippBtn, skip, weiter), fb);
      if (window.matchMedia('(hover:hover)').matches) inp.focus();
    }
    zeigePunkte('salat');
    buehne.replaceChildren(h('h2', null, '🔤 Buchstabensalat'), punkteAnzeige, box, zurueck());
    neu();
  }

  /* Ballon-Rätsel (wie Galgenmännchen, aber freundlich): Buchstaben raten, sechs Fehler ----------------------- */
  function ballon() {
    gen++;
    let vorrat = shuffle(ballonKand);
    const box = h('div');
    function neu() {
      if (!vorrat.length) vorrat = shuffle(ballonKand);
      const k = vorrat.pop(), wort = k.w.toLowerCase();
      const istBuchstabe = c => /[a-z]/.test(c);
      const geraten = new Set(); let fehler = 0, aus = false;
      const anzeige = h('p', { class: 'ballon-wort', lang: 'en-GB', 'aria-live': 'polite' });
      const ballons = h('p', { class: 'ballon-leben', 'aria-live': 'polite' });
      const fb = h('p', { role: 'status', 'aria-live': 'polite', class: 'spiel-info' });
      const weiter = h('button', { type: 'button', class: 'btn', style: 'display:none', onclick: neu }, 'Nächstes Wort');
      const tasten = h('div', { class: 'tasten', role: 'group', 'aria-label': 'Buchstaben' });
      const zeigen = () => {
        anzeige.replaceChildren(...wort.split(' ').flatMap(teil => [h('span', { class: 'ballon-teil' }, teil.split('').map(c => !istBuchstabe(c) ? (c === ' ' ? '\u00a0\u00a0' : c) : geraten.has(c) ? c.toUpperCase() : '_').join(' ')), ' ']));   /* Wörter nicht mitten durchbrechen */
        ballons.textContent = '🎈'.repeat(6 - fehler) + '💨'.repeat(fehler);
        ballons.setAttribute('aria-label', (6 - fehler) + ' Ballons übrig');
      };
      const knoepfe = 'abcdefghijklmnopqrstuvwxyz'.split('').map(c => h('button', { type: 'button', class: 'taste', 'aria-label': 'Buchstabe ' + c, onclick: ev => {
        if (ende || aus || geraten.has(c)) return;
        geraten.add(c); ev.currentTarget.disabled = true;
        if (wort.includes(c)) ev.currentTarget.classList.add('ok'); else { fehler++; ev.currentTarget.classList.add('bad'); }
        zeigen();
        if (wort.split('').every(x => !istBuchstabe(x) || geraten.has(x))) { aus = true; const p = 6 - fehler; punkte.ballon += p; zeigePunkte('ballon'); fb.textContent = `✓ Richtig: ${wort} (+${p})`; weiter.style.display = ''; weiter.focus(); }
        else if (fehler >= 6) { aus = true; fb.textContent = 'Die Ballons sind weg. Das Wort war: ' + wort; wort.split('').forEach(x => { if (istBuchstabe(x)) geraten.add(x); }); zeigen(); weiter.style.display = ''; weiter.focus(); }
      } }, c.toUpperCase()));
      tasten.append(...knoepfe);
      box.replaceChildren(h('p', { class: 'ex-frage' }, 'Welches englische Wort (oder welche Wendung) ist das? Bedeutung: ', h('strong', { lang: 'de' }, k.de)), ballons, anzeige, tasten, fb, h('div', { class: 'btnrow' }, weiter));
      zeigen();
    }
    zeigePunkte('ballon');
    buehne.replaceChildren(h('h2', null, '🎈 Ballon-Rätsel'), punkteAnzeige, box, zurueck());
    neu();
  }

  /* True or false: Stimmt die Übersetzung? -------------------------------------------------------------------- */
  function wahrfalsch() {
    gen++;
    let serie = 0;
    const box = h('div');
    function frage() {
      const k = paare[Math.floor(Math.random() * paare.length)];
      const stimmt = Math.random() < 0.5;
      let de = k.de;
      if (!stimmt) { const ander = shuffle(paare.filter(p => p.de !== k.de)); de = ander[0].de; }
      const fb = h('p', { role: 'status', 'aria-live': 'polite', class: 'spiel-info' });
      const antwort = a => {
        if (ende) return;
        btns.forEach(b => { b.disabled = true; });
        const gut = a === stimmt;
        if (gut) { punkte.wahr++; serie++; fb.textContent = '✓ Richtig!' + (serie >= 3 ? ` ${serie} in Folge!` : ''); }
        else { serie = 0; fb.textContent = stimmt ? '✗ Doch, das stimmt: ' + k.en + ' = ' + k.de : '✗ Nein, das stimmt nicht. Richtig: ' + k.en + ' = ' + k.de; }
        zeigePunkte('wahr'); nach(gut ? 800 : 2200, frage);
      };
      const btns = [h('button', { type: 'button', class: 'opt', onclick: () => antwort(true) }, '✓ True (stimmt)'), h('button', { type: 'button', class: 'opt', onclick: () => antwort(false) }, '✗ False (stimmt nicht)')];
      box.replaceChildren(h('p', { class: 'ex-frage' }, 'Stimmt diese Übersetzung?'), h('p', { class: 'blitz-wort' }, h('span', { lang: 'en-GB' }, k.en), ' = ', h('span', { lang: 'de' }, de)), h('div', { class: 'opts' }, btns), fb);
    }
    zeigePunkte('wahr');
    buehne.replaceChildren(h('h2', null, '✅ True or false?'), punkteAnzeige, box, zurueck());
    frage();
  }

  /* Hör-Blitz: ein englisches Wort wird vorgelesen, du wählst die Bedeutung -------------------------------- */
  function hoerBlitz() {
    gen++;
    let serie = 0;
    const box = h('div');
    function frage() {
      const k = paare[Math.floor(Math.random() * paare.length)];
      const falsch = []; for (const p of shuffle(paare)) { if (p.de !== k.de && !falsch.includes(p.de)) falsch.push(p.de); if (falsch.length === 3) break; }
      const opt = shuffle([k.de, ...falsch]);
      const fb = h('p', { role: 'status', 'aria-live': 'polite', class: 'spiel-info' });
      const btns = opt.map(o => h('button', { type: 'button', class: 'opt', lang: 'de', onclick: () => {
        if (ende) return;
        btns.forEach(b => b.disabled = true);
        const gut = o === k.de;
        btns.forEach(b => { if (b.textContent === k.de) b.classList.add('ok'); else if (b.textContent === o) b.classList.add('bad'); });
        if (gut) { punkte.hoer++; serie++; fb.textContent = '✓ Richtig! ' + k.en + ' = ' + k.de + (serie >= 3 ? ` (${serie} in Folge!)` : ''); } else { serie = 0; fb.textContent = '✗ Nicht ganz: ' + k.en + ' = ' + k.de; }
        zeigePunkte('hoer'); nach(gut ? 1000 : 2200, frage);
      } }, o));
      box.replaceChildren(h('p', { class: 'ex-frage' }, 'Hör gut zu. Was bedeutet das?'), h('p', null, sprechKnoepfe(k.en)), h('div', { class: 'opts' }, btns), fb);
      sprich(k.en);
    }
    zeigePunkte('hoer');
    buehne.replaceChildren(h('h2', null, '🎧 Hör-Blitz'), punkteAnzeige, box, zurueck());
    frage();
  }

  menue();
}
