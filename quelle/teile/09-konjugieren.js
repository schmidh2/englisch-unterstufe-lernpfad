/* ==========================================================================
   TEIL 9: VERBTRAINER (Present Simple, Present Progressive, Present Perfect, unregelmäßige Verben)
   Tabelle zum Lernen und Training mit Wiederholung in Abständen je Verb und Form (prog.konj).
   Verbtabellen mit Personen (I, you, he …) und unregelmäßige Verben (Simple Past, Past Participle) laufen im selben Trainer.
   ========================================================================== */
const konjKey = (v, p) => v.id + ':' + p;
const alleFragen = v => v.fragen || v.formen.map((_, i) => i);
function gewaehlteVerben() {
  const g = (prog.einst.konjVerben || ['be|Present Simple', 'have got|Present Simple', 'like|Present Simple', 'play|Present Simple']).filter(x => VERB_BY[x]);
  return g.length ? g : ['be|Present Simple'];
}
/* Form mit hervorgehobener Endung (-s, -es, -ies, -ing) */
function formHtml(v, i) {
  const f = v.formen[i], hl = v.hl && v.hl[i];
  if (!hl || !f.endsWith(hl)) return esc(f);
  return esc(f.slice(0, f.length - hl.length)) + '<span class="endung">' + esc(hl) + '</span>';
}
const ZEILEN = v => v.labels || PERSONEN;
function sprechText(v, i) { return v.labels ? v.formen[i].split(' / ')[0] : PERS_KURZ[i] + ' ' + v.formen[i]; }
function konjTabelle(v) {
  const dform = deutscheFormen(v) || PERS_DE;
  return h('div', { class: 'tablewrap' }, h('table', { class: 'reg konj' },
    h('caption', null, h('strong', { lang: 'en-GB' }, v.inf), ' = ' + v.de + ` · ${v.zeit}` +
      (v.typ === 'unregelmäßig' ? ' (unregelmäßig: diese Formen musst du lernen)' : v.zeit === 'Present Simple' && v.hl ? ' (regelmäßig: bei he / she / it kommt ein -s dazu)' : v.zeit === 'Present Progressive' ? ' (am / are / is + Verb mit -ing)' : v.zeit === 'Present Perfect' ? ' (have / has + Past Participle)' : v.zeit === 'Past Perfect' ? ' (had + Past Participle)' : '')),
    h('tr', null, h('th', null, v.labels ? 'Form' : 'Person'), h('th', null, 'English'), h('th', null, 'Deutsch'), h('th', { 'aria-label': 'Vorlesen' }, '🔊')),
    ZEILEN(v).map((pe, i) => h('tr', null, h('td', { lang: 'en-GB' }, pe), h('td', { lang: 'en-GB', class: 'form', html: formHtml(v, i) }), h('td', null, dform[i]),
      h('td', null, h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + sprechText(v, i), onclick: () => sprich(sprechText(v, i)) }, '🔊'))))));
}
/* Alle unregelmäßigen Verben auf einen Blick */
function irrTabelle() {
  const liste = VERBEN.filter(v => v.zeit === 'Irregular verbs');
  return h('div', { class: 'tablewrap' }, h('table', { class: 'reg wort konj' },
    h('tr', null, h('th', null, 'Infinitive'), h('th', null, 'Simple Past'), h('th', null, 'Past Participle'), h('th', null, 'Deutsch'), h('th', { 'aria-label': 'Vorlesen' }, '🔊')),
    liste.map(v => h('tr', null, h('td', { lang: 'en-GB' }, v.inf), h('td', { lang: 'en-GB' }, v.formen[0]), h('td', { lang: 'en-GB' }, v.formen[1]), h('td', null, v.de),
      h('td', null, h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + v.inf, onclick: () => sprich(v.inf + ', ' + v.formen[0].split(' / ')[0] + ', ' + v.formen[1]) }, '🔊'))))));
}

function konjugierenPage() {
  document.title = 'Verben – Englisch-Lernpfad';
  const gew = new Set(gewaehlteVerben());
  const tabBox = h('div');
  let aktiv = [...gew][0];
  const zeigeTab = id => {
    aktiv = id; const v = VERB_BY[id];
    tabBox.replaceChildren(konjTabelle(v), h('p', { class: 'small' }, 'Beispielsatz: ', h('span', { lang: 'en-GB' }, v.bsp[0]), ' ', h('button', { type: 'button', class: 'spk', 'aria-label': 'Beispielsatz vorlesen', onclick: () => sprich(v.bsp[0]) }, '🔊')));
  };
  const chips = h('div');
  const speichere = () => { prog.einst.konjVerben = [...gew]; saveProg(); };
  ZEITEN.forEach(z => {
    const liste = VERBEN.filter(v => v.zeit === z);
    if (!liste.length) return;
    const box = h('div', { class: 'checks verbwahl' });
    const cbs = [];
    liste.forEach(v => {
      const cb = h('input', { type: 'checkbox', checked: gew.has(v.id), onchange: () => { if (cb.checked) gew.add(v.id); else gew.delete(v.id); if (!gew.size) { gew.add(v.id); cb.checked = true; } speichere(); } });
      cbs.push([cb, v]);
      box.append(h('label', { class: 'verbchip' }, cb, h('span', null, h('strong', { lang: 'en-GB' }, v.inf), ' ', h('span', { class: 'small' }, v.de))));
    });
    const alle = h('button', { type: 'button', class: 'btn sec klein', onclick: () => { cbs.forEach(([cb, v]) => { cb.checked = true; gew.add(v.id); }); speichere(); } }, 'Alle auswählen');
    const keine = h('button', { type: 'button', class: 'btn sec klein', onclick: () => { cbs.forEach(([cb, v]) => { cb.checked = false; gew.delete(v.id); }); if (!gew.size) { gew.add(liste[0].id); cbs[0][0].checked = true; } speichere(); } }, 'Keine');
    chips.append(h('h3', null, z), h('p', { class: 'small' }, ZEIT_INFO[z]), h('p', null, alle, ' ', keine), box);
  });
  const zeigeSel = h('select', { 'aria-label': 'Verb und Zeit für die Tabelle', onchange: e => zeigeTab(e.target.value) }, ZEITEN.map(z => h('optgroup', { label: z }, VERBEN.filter(v => v.zeit === z).map(v => h('option', { value: v.id }, v.inf + ' – ' + v.de)))));
  zeigeTab(aktiv); zeigeSel.value = aktiv;
  app.append(h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Verben'),
      h('p', { class: 'lead' }, 'Verbformen lernen und trainieren: Present Simple (be, have got, go …), Present Progressive, Present Perfect, Past Perfect und die unregelmäßigen Verben mit Simple Past und Past Participle. Groß- und Kleinschreibung zählt nicht, I’m und I am sind gleich gut.')),
    h('section', { class: 'card' }, h('h2', null, 'Tabelle ansehen'),
      h('div', { class: 'field' }, h('label', null, 'Verb'), zeigeSel), tabBox),
    h('section', { class: 'card' }, h('h2', null, 'Present Simple: das -s bei he / she / it'),
      h('div', { html: tab(['Verb endet auf …', 'he / she / it', 'Beispiel'], [
        ['fast alle Verben', E('+ s'), V('play → plays', 'play, plays') + ' · ' + V('like → likes', 'like, likes')],
        ['s, sh, ch, x, o', E('+ es'), V('watch → watches', 'watch, watches') + ' · ' + V('go → goes', 'go, goes')],
        ['Konsonant + y', E('y → ies'), V('study → studies', 'study, studies') + ' · ' + V('fly → flies', 'fly, flies')],
        ['Sonderfall', E('have → has'), V('He has a dog.')]]) })),
    h('section', { class: 'card' }, h('h2', null, 'Unregelmäßige Verben auf einen Blick'),
      h('p', { class: 'small' }, 'Tippe auf 🔊, dann hörst du die drei Formen nacheinander. Ziel: Du kennst alle drei Formen auswendig.'),
      h('details', null, h('summary', null, 'Alle ' + VERBEN.filter(v => v.zeit === 'Irregular verbs').length + ' Verben anzeigen'), irrTabelle())),
    h('section', { class: 'card' }, h('h2', null, 'Training'),
      h('p', null, 'Wähle die Verben und Zeiten, die du üben willst. Die Auswahl wird gemerkt.'), chips,
      h('div', { class: 'btnrow' }, h('a', { class: 'btn', href: '#/konjugieren/ueben' }, 'Training starten (12 Fragen)'))));
}

async function konjUeben() {
  document.title = 'Verben üben – Englisch-Lernpfad';
  await ttsWarten(600);
  const verben = gewaehlteVerben().map(i => VERB_BY[i]);
  const t = heute();
  const paare = verben.flatMap(v => alleFragen(v).map(p => ({ v, p, k: prog.konj[konjKey(v, p)] })));
  const faellig = shuffle(paare.filter(x => !x.k || x.k.faellig <= t));
  const rest = shuffle(paare.filter(x => x.k && x.k.faellig > t));
  const queue = faellig.concat(rest).slice(0, 12).map(x => Object.assign({ retry: false }, x));
  const head = h('p', { class: 'crumb' }, h('a', { href: '#/konjugieren' }, '← Verben'));
  const summe = queue.length, stat = { richtig: 0, fast: 0, falsch: 0 };
  let i = 0;
  const wrap = h('div', { class: 'runner' });
  app.append(wrap);
  function fertig() {
    saveProg();
    wrap.replaceChildren(head, h('div', { class: 'card' },
      begleiter(stat.falsch === 0 ? 'Perfect! Alle Formen gewusst.' : 'Gut gemacht! Die Formen, die noch nicht sitzen, kommen bald wieder.', stat.falsch === 0 ? 'jubel' : null),
      h('h2', null, 'Runde geschafft'),
      h('p', null, `✓ ${stat.richtig} richtig · ≈ ${stat.fast} fast richtig · ✗ ${stat.falsch} falsch (von ${summe} Fragen).`),
      h('div', { class: 'btnrow' },
        h('a', { class: 'btn', href: '#/konjugieren/ueben', onclick: () => setTimeout(route, 0) }, 'Noch eine Runde'),
        h('a', { class: 'btn sec', href: '#/konjugieren' }, 'Zur Tabelle'),
        h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad'))));
  }
  function step() {
    if (i >= queue.length) return fertig();
    const k = queue[i], v = k.v, p = k.p;
    const f = enFeld({ label: 'Verbform', klasse: 'gap breit', size: 18 });
    const fb = h('div', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
    const hint = h('p', { class: 'hint', 'aria-live': 'polite' });
    let geprueft = false;
    const key = konjKey(v, p);
    const btn = h('button', { type: 'button', class: 'btn', onclick: () => {
      if (geprueft) { i++; return step(); }
      if (!f.inp.value.trim()) { hint.textContent = 'Tippe zuerst die Verbform ein.'; return; }
      geprueft = true;
      const r = pruefeAntwort(f.inp.value, v.loes ? v.loes[p] : v.formen[p], false);
      f.inp.disabled = true;
      f.inp.classList.add(r.stufe === 'richtig' ? 'ok' : r.stufe === 'fast' ? 'part' : 'bad');
      const c = prog.konj[key] = prog.konj[key] || { box: 0, faellig: heute(), ok: 0, fa: 0 };
      if (!k.retry) {
        if (r.stufe === 'richtig') { c.box = Math.min(5, c.box + 1); c.faellig = heute() + INTERVALL[c.box]; c.ok++; stat.richtig++; }
        else if (r.stufe === 'fast') { c.faellig = heute() + 1; c.ok++; stat.fast++; }
        else { c.box = 0; c.faellig = heute(); c.fa++; stat.falsch++; queue.push({ v, p, retry: true }); }
      } else if (r.stufe === 'falsch') queue.push({ v, p, retry: true });
      saveProg();
      fb.className = 'feedback ' + (r.stufe === 'richtig' ? 'ok' : r.stufe === 'fast' ? 'part' : 'bad');
      fb.replaceChildren(h('span', { class: 'fb-av', 'aria-hidden': 'true' }, avatarNode(avCfg(), 46, r.stufe === 'richtig' ? 'jubel' : r.stufe === 'falsch' ? 'trost' : 'denk', true)),
        h('strong', null, r.stufe === 'richtig' ? '✓ Richtig! ' : r.stufe === 'fast' ? '≈ Fast richtig. ' : '✗ Nicht ganz. '),
        r.stufe === 'fast' ? fastHinweis(r) : '', h('span', { lang: 'en-GB' }, 'Richtig: ', h('strong', null, v.formen[p]), '. '),
        v.typ === 'unregelmäßig' ? h('span', { class: 'small' }, 'Dieses Verb ist unregelmäßig. ') : '',
        h('span', { lang: 'en-GB' }, v.bsp[p]), ' ', sprechKnoepfe(v.bsp[p], true));
      btn.textContent = i + 1 >= queue.length ? 'Fertig' : 'Weiter';
      btn.focus();
    } }, 'Prüfen');
    f.inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); btn.click(); } });
    const de = (deutscheFormen(v) || PERS_DE)[p];
    const frageText = v.labels ? v.inf + ' → ' + ZEILEN(v)[p] : (p === 2 ? 'he / she / it' : PERS_KURZ[p]) + ' + ' + v.inf;
    wrap.replaceChildren(head,
      h('div', { class: 'runner-head' }, h('strong', null, `Frage ${Math.min(i + 1, summe)} von ${summe}`), k.retry ? h('span', { class: 'small' }, 'noch einmal') : null),
      h('div', { class: 'bar' }, h('span', { style: `width:${(Math.min(i, summe) / summe) * 100}%` })),
      h('div', { class: 'ex' },
        h('p', { class: 'ex-frage' }, v.labels ? 'Welche Form ist richtig?' : 'Welche Form ist richtig? Zeit: ' + v.zeit),
        h('p', { class: 'vok-frage' }, h('span', { lang: 'en-GB' }, frageText), h('span', { class: 'small' }, v.labels ? ` (${v.de}: ${de})` : ` (${de} · ${v.zeit})`)),
        f.inp, f.leiste, fb),
      hint, h('div', { class: 'btnrow' }, btn));
    if (window.matchMedia('(hover:hover)').matches) f.inp.focus();
  }
  step();
}
