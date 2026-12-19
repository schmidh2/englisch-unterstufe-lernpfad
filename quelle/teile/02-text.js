/* ==========================================================================
   TEIL 2: TEXTWERKZEUGE (ohne Browser-Zugriff, in Node testbar)
   Tolerante Prüfung: Groß-/Kleinschreibung und Satzzeichen zählen nicht, Kurz- und Langformen (I’m = I am) sind gleichwertig; fehlt nur ein Apostroph oder ist es amerikanisch geschrieben, heißt es „fast richtig“.
   ========================================================================== */

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const round2 = x => Math.round(x * 100) / 100;
const pct = x => Math.round(x * 100);

function hashStr(s) {
  let x = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++) { x = Math.imul(x ^ s.charCodeAt(i), 3432918353); x = (x << 13) | (x >>> 19); }
  return x >>> 0;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle(arr, r) {
  r = r || Math.random;
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* Grundform: Unicode normalisieren, Leerzeichen vereinheitlichen, Satzzeichen weglassen (? ! . , ; : „ “ " … ( ) und ähnliche).
   Der Apostroph bleibt erhalten (alle Formen werden zu '), nur Anführungs-Apostrophe am Wortrand fallen weg. */
function grundform(s, cs) {
  s = String(s).normalize('NFC').replace(/[‘’´`ʼ]/g, "'").replace(/[“”„«»"‹›.,;:!?…()¡¿]/g, ' ').replace(/(^|\s)'+/g, '$1').replace(/'+(?=\s|$)/g, '').replace(/\s+/g, ' ').trim();
  return cs ? s : s.toLowerCase();
}
const ohneApostroph = s => s.replace(/'/g, '');
/* Kurzformen ausschreiben (gleichwertig): I'm = I am, isn't = is not, he's got = he has got. Wird auf kleingeschriebene Grundformen angewendet. */
function langform(s) {
  return s.replace(/\bcan't\b/g, 'cannot').replace(/\bcan not\b/g, 'cannot').replace(/\bwon't\b/g, 'will not')
    .replace(/\b(\w+)n't\b/g, '$1 not').replace(/\bi'm\b/g, 'i am')
    .replace(/\blet's\b/g, 'let us')
    .replace(/\b(he|she|it|that|there|here|what|who|where|how|when|why)'s(?= got\b)/g, '$1 has')
    .replace(/\b(he|she|it|that|there|here|what|who|where|how|when|why)'s\b/g, '$1 is')
    .replace(/\b(\w+)'re\b/g, '$1 are').replace(/\b(\w+)'ve\b/g, '$1 have').replace(/\b(\w+)'ll\b/g, '$1 will')
    .replace(/\b(i|you|he|she|it|we|they)'d\b/g, '$1 would');
}
/* Amerikanische Schreibung (wird in der Britisch-Seite als „fast richtig“ gewertet) */
const AME = { color: 'colour', colors: 'colours', colored: 'coloured', favorite: 'favourite', favorites: 'favourites', center: 'centre', neighbor: 'neighbour', neighbors: 'neighbours', gray: 'grey', mom: 'mum', math: 'maths', theater: 'theatre', realize: 'realise', organize: 'organise' };
const britisch = s => s.split(' ').map(w => AME[w] || w).join(' ');

/* Vergleicht eine Eingabe mit den gültigen Lösungen.
   Rückgabe: { stufe: 'richtig' | 'fast' | 'falsch', soll: <Schreibweise, die gemeint ist>, was: 'apostroph' | 'brit' | null }
   exakt = true: Kurz- und Langform sind nicht gleichwertig (zum Beispiel bei „Schreibe die Kurzform“). */
function pruefeAntwort(eingabe, loesungen, cs, streng, exakt) {
  const liste = [].concat(loesungen);
  const e = grundform(eingabe, cs);
  if (!e) return { stufe: 'falsch', soll: liste[0], was: null };
  const g = liste.map(l => grundform(l, cs));
  for (let i = 0; i < liste.length; i++) if (g[i] === e) return { stufe: 'richtig', soll: liste[i], was: null };
  if (!exakt) { const le = langform(e); for (let i = 0; i < liste.length; i++) if (langform(g[i]) === le) return { stufe: 'richtig', soll: liste[i], was: null }; }
  if (streng) return { stufe: 'falsch', soll: liste[0], was: null };
  const ea = ohneApostroph(e);
  for (let i = 0; i < liste.length; i++) if (ohneApostroph(g[i]) === ea) return { stufe: 'fast', soll: liste[i], was: 'apostroph' };
  const eb = britisch(e);
  if (eb !== e) {
    for (let i = 0; i < liste.length; i++) if (g[i] === eb || (!exakt && langform(g[i]) === langform(eb))) return { stufe: 'fast', soll: liste[i], was: 'brit' };
  }
  return { stufe: 'falsch', soll: liste[0], was: null };
}
/* Text für die Stimme vorbereiten: Zeichen und deutsche Zusätze, die sonst falsch vorgelesen würden (Schrägstrich, Pfeil, „+ Infinitiv“ …). */
function ttsText(t) {
  return String(t)
    .replace(/\(oder\s+([^)]*)\)/g, ', $1')
    .replace(/\([^)]*(Ich |ich |ohne Nomen|m²)[^)]*\)/g, '')
    .replace(/\+\s*(Infinitiv|Zeitpunkt|Zeitspanne|Zeit|Präsens)(?!\p{L})/gu, '')
    .replace(/\(n\)/g, '')
    .replace(/\s*→\s*/g, ', ')
    .replace(/(\D)\s*\/\s*-?(?=\D)/g, '$1, ')
    .replace(/(^|[\s(,])-(?=\p{L})/gu, '$1')
    .replace(/[()*]/g, '')
    .replace(/\+/g, ' ')
    .replace(/\s{2,}/g, ' ').replace(/\s+([.,!?])/g, '$1').trim();
}

const FAST_PUNKTE = 0.5;
function fastHinweis(r) {
  if (r.stufe !== 'fast') return '';
  return r.was === 'brit'
    ? `Das ist amerikanisch geschrieben. Im britischen Englisch schreibst du: ${r.soll}. `
    : `Dir fehlt nur der Apostroph (’): ${r.soll}. `;
}

/* Alternativen für Vokabeln: „the dog / der Hund“: Eingaben mit und ohne Artikel (bzw. „to“) gelten; mehrere Bedeutungen mit / ; , getrennt. */
const ARTIKEL_EN = /^(the|a|an|to)\s+/i;
const ARTIKEL_DE = /^(der|die|das|ein|eine|einen|einem|einer|sich)\s+/i;
/* „er/sie sprach“ → „er sprach“, „sie sprach“; „Lehrer/in“ → „Lehrer“, „Lehrerin“ (nicht „in“ allein) */
function schraegstrich(s) {
  let out = [''];
  for (const wort of s.split(' ')) {
    const [a, b, ...mehr] = wort.split('/');
    const formen = !a || !b || mehr.length || b[0] === '-' ? [wort, a || wort] : /^(in|innen|r|s|n|e)[.,!?]?$/.test(b) && a.length > 3 ? [a, a + b, wort] : [a, b, wort];
    out = out.flatMap(x => formen.map(w => (x ? x + ' ' : '') + w));
  }
  return out;
}
/* Karten wie „red · blue · green = rot · blau · grün“ einzeln abfragen */
function kartenEinzeln(karten) {
  return (karten || []).flatMap(([a, b]) => {
    const x = a.split(' · '), y = b.split(' · ');
    return x.length > 1 && x.length === y.length ? x.map((w, i) => [w, y[i]]) : [[a, b]];
  });
}
function alternativen(text, sprache) {
  const roh = String(text), satz = /[.!?]\s*$/.test(roh);              /* ganze Sätze nicht am Beistrich zerlegen */
  const trenner = satz ? /\s+\/\s*|\s*\/\s+|\s*[;|]\s*/ : /\s+\/\s*|\s*\/\s+|\s*[;|]\s*|\s*,\s*(?![^()]*\))/;
  const ohne = x => x.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  const teile = roh.split(trenner).flatMap(x => [ohne(x), ohne(x.replace(/(\p{L})\((\p{L}{1,3})\)/gu, '$1$2'))]).flatMap(schraegstrich).filter(Boolean);
  const re = sprache === 'en' ? ARTIKEL_EN : ARTIKEL_DE;
  const out = new Set();
  for (const t of teile) { out.add(t); const o = t.replace(re, ''); if (o && o !== t) out.add(o); }
  /* auch der ganze Text selbst (falls die Bedeutung ein Komma enthält) */
  out.add(ohne(roh)); out.add(roh);
  return [...out];
}
