/* More! 3, Unit 6: We love London! (Relativsätze, Orte in der Stadt, Tagesausflug planen, E-Mail über einen Ausflug). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u6'), {
  kurz: 'Über Städte und Orte sprechen, Relativsätze mit who, which, that, whose und where bilden, einen Tagesausflug planen und eine E-Mail über einen Ausflug schreiben.',
  voraus: ['en10', 'en12', 'j3u3'],
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Relativsätze: who, which, that, whose, where', html: `
      <p>Mit einem <b>Relativsatz</b> sagst du genauer, <b>wer oder was</b> gemeint ist: <i>The man <b>who</b> lives next door is a teacher.</i> Das Relativpronomen verbindet zwei Sätze.</p>
      ${tab(['Pronomen', 'für', 'Beispiel'], [
        ['<b>who</b>', 'Personen', V('The girl who sits next to me is from London.')],
        ['<b>which</b>', 'Dinge, Tiere', V('The bus which goes to the centre is red.')],
        ['<b>that</b>', 'Personen und Dinge (umgangssprachlich)', V('This is the museum that I told you about.')],
        ['<b>whose</b>', 'wessen (Besitz)', V('That’s the boy whose bike was stolen.')],
        ['<b>where</b>', 'Orte', V('This is the café where we met.')],
        ['<b>when</b>', 'Zeit', V('I remember the day when we arrived.')]
      ])}
      <p><b>Wichtig:</b> Das Relativpronomen <b>ersetzt</b> das Subjekt oder Objekt, es kommt <b>kein zweites</b> dazu (<s>The man who he lives next door</s>). Wenn das Pronomen das <b>Objekt</b> ist, kannst du es weglassen: <i>The book (that) I read was great.</i> Ist es das <b>Subjekt</b>, nicht: <i>The man <b>who</b> lives here …</i>.</p>
      <p><b>Mit oder ohne Komma?</b> Ein Relativsatz, der <b>wichtig</b> ist, um zu wissen, wer gemeint ist (defining), hat <b>kein Komma</b>: <i>The girl who lives next door is nice.</i> Ein Relativsatz mit <b>Zusatzinfo</b> (non-defining) steht <b>in Kommas</b> und braucht <b>who / which</b> (nicht that): <i>Tom, who lives next door, is nice.</i></p>` },
    { h: 'Orte in der Stadt', html: `
      <p>Eine Stadt wie London (oder Wien) hat viele Orte. Wörter für Orte und Wege:</p>
      ${tab(['English', 'Deutsch'], [
        [V('museum') + ' · ' + V('gallery') + ' · ' + V('theatre') + ' · ' + V('cinema') + ' · ' + V('castle') + ' · ' + V('palace'), 'Museum · Galerie · Theater · Kino · Burg · Palast'],
        [V('bridge') + ' · ' + V('tower') + ' · ' + V('square') + ' · ' + V('market') + ' · ' + V('park') + ' · ' + V('river'), 'Brücke · Turm · Platz · Markt · Park · Fluss'],
        [V('underground') + ' · ' + V('tube') + ' · ' + V('bus stop') + ' · ' + V('station') + ' · ' + V('taxi') + ' · ' + V('bike rental'), 'U-Bahn · Londoner U-Bahn · Bushaltestelle · Bahnhof · Taxi · Fahrradverleih'],
        [V('crowded') + ' · ' + V('busy') + ' · ' + V('historic') + ' · ' + V('modern') + ' · ' + V('exciting') + ' · ' + V('noisy'), 'überfüllt · belebt · historisch · modern · aufregend · laut']
      ])}
      <p>Im Gespräch: ${V('How do I get to the museum?')} · ${V('Turn left / right.')} · ${V('Go straight on.')} · ${V('It’s opposite the station.')} · ${V('It’s next to the bridge.')} · ${V('It’s about ten minutes on foot.')} Bekannte Orte in London (nur Namen): <i>Big Ben, Tower Bridge, the London Eye, Hyde Park, the Tube</i>. Für Wien: <i>St Stephen’s Cathedral, Schönbrunn Palace, the Ringstrasse</i>.</p>` },
    { h: 'Einen Tagesausflug planen', html: `
      <p>Beim <b>Planen</b> mit Freundinnen und Freunden klärst du: <b>wohin, wann, wie, was kostet es?</b> Dazu brauchst du Vorschläge und Antworten:</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Vorschlagen', V('Let’s go to the museum.') + ' · ' + V('Why don’t we visit the castle?') + ' · ' + V('How about a boat trip?') + ' · ' + V('We could take the tube.')],
        ['Zustimmen', V('Good idea!') + ' · ' + V('That sounds great.') + ' · ' + V('I’d love to.')],
        ['Ablehnen', V('I’d rather not.') + ' · ' + V('I’m not keen on that.') + ' · ' + V('That’s too expensive.')],
        ['Organisieren', V('What time shall we meet?') + ' · ' + V('Where shall we meet?') + ' · ' + V('How much does it cost?')]
      ])}
      <p>Mini-Plan (erfunden): <i>10:00 – meet at the station · 10:30 – visit the museum, which is free · 13:00 – lunch in the park · 14:30 – boat trip on the river · 17:00 – train home. We’ll take sandwiches, which will save money.</i></p>
      <p>Aussprache: Der Laut <b>/ð/</b> in <i>this, that, the, there</i> (stimmhaft) und <b>/θ/</b> in <i>think, thanks, three</i> (stimmlos): Die Zungenspitze liegt leicht zwischen den Zähnen. Sprich ${V('this and that')} · ${V('I think so, thanks.')} · ${V('three thin things')}.</p>` },
    { h: 'E-Mail über einen Ausflug', html: `
      <p>Die E-Mail über einen Ausflug erzählt, <b>was du gesehen und erlebt hast</b>. Du nutzt Relativsätze, um Orte und Personen zu beschreiben.</p>
      <p>Muster (erfunden): <i>Hi Lena, Last Saturday we went to London, which is much bigger than I expected! We visited a museum where you can touch real dinosaur bones, and we took a boat trip on the River Thames, which was my favourite part. I met a guide who told us lots of funny stories about the city. After that, we had lunch in a park that was full of squirrels. I can’t wait to go again! Write back soon, Max</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Einstieg', V('Thanks for your email.') + ' · ' + V('I’m writing to tell you about …')],
        ['Beschreiben', V('We visited …, which is …') + ' · ' + V('We met a guide who …') + ' · ' + V('a place where you can …')],
        ['Meinung', V('My favourite part was …') + ' · ' + V('The best thing was …')],
        ['Schluss', V('I can’t wait to go again!') + ' · ' + V('Write back soon!')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>who</b> (Personen) · <b>which</b> (Dinge, Tiere) · <b>that</b> (beides) · <b>whose</b> (wessen) · <b>where</b> (Orte) · <b>when</b> (Zeit).</li>
    <li>Kein zweites Pronomen im Relativsatz (<s>the man who he lives</s>).</li>
    <li>Als <b>Objekt</b> kann das Pronomen entfallen (<i>the book I read</i>), als <b>Subjekt</b> nicht.</li>
    <li><b>Ohne Komma</b> bei notwendiger Info; <b>mit Komma</b> (who / which, nicht that) bei Zusatzinfo.</li>
    <li>Vorschlagen: <i>Let’s … / Why don’t we …? / How about …-ing? / We could …</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('The man which lives next door is a teacher.')}</s> → ${E('The man who lives next door is a teacher.')} · <s>${E('The book who I read was good.')}</s> → ${E('The book which / that I read was good.')} · <s>${E('The girl who she sits next to me …')}</s> → ${E('The girl who sits next to me …')} · <s>${E('Tom, that lives next door, is nice.')}</s> → ${E('Tom, who lives next door, is nice.')} · <s>${E('That’s the boy who bike was stolen.')}</s> → ${E('That’s the boy whose bike was stolen.')}</p>`,
  eltern: `<ul>
    <li>Relativsätze kennen Kinder aus dem Deutschen („der Mann, der …“). Die englische Hauptregel: <b>who für Personen, which für Dinge</b>; im Alltag oft <i>that</i>.</li>
    <li>Der Unterschied <b>mit / ohne Komma</b> ist für die 3. Klasse nur ein Hinweis; wichtiger ist das Verständnis, dass das Relativpronomen das Subjekt ersetzt.</li>
    <li>Üben Sie mit Alltagsbeschreibungen: „This is the café where we …“ / „That’s the man who …“.</li>
    <li>Die E-Mail und die Pläne im Kapitel sind erfunden; die genannten Orte sind bekannte Sehenswürdigkeiten.</li></ul>`,
  karten: [
    ['who', 'der / die (Person)'], ['which', 'das (Ding)'], ['whose', 'wessen'], ['where', 'wo (Ort)'], ['museum', 'Museum'], ['gallery', 'Galerie'], ['castle', 'Burg, Schloss'], ['palace', 'Palast'],
    ['bridge', 'Brücke'], ['tower', 'Turm'], ['square', 'Platz'], ['market', 'Markt'], ['underground · tube', 'U-Bahn'], ['crowded', 'überfüllt'], ['historic', 'historisch'], ['noisy', 'laut'],
    ['Let’s go to the museum.', 'Gehen wir ins Museum.'], ['Why don’t we visit the castle?', 'Warum besuchen wir nicht die Burg?'], ['How about a boat trip?', 'Wie wäre es mit einer Bootsfahrt?'], ['Good idea!', 'Gute Idee!'],
    ['I’d rather not.', 'Lieber nicht.'], ['How do I get to …?', 'Wie komme ich zu …?'], ['opposite', 'gegenüber'], ['next to', 'neben']
  ],
  pool: [
    A('Welches Wort passt? The girl ___ sits next to me is from London.', ['who', 'which', 'whose', 'where'], 0, 'Person → who.'),
    A('Welches Wort passt? The bus ___ goes to the centre is red.', ['which', 'who', 'whose', 'where'], 0, 'Ding → which.'),
    A('Welches Wort passt? That’s the boy ___ bike was stolen.', ['whose', 'who', 'which', 'where'], 0, 'wessen → whose.'),
    A('Welches Wort passt? This is the café ___ we met.', ['where', 'who', 'which', 'whose'], 0, 'Ort → where.'),
    A('Welches Wort passt? I remember the day ___ we arrived.', ['when', 'where', 'who', 'whose'], 0, 'Zeit → when.'),
    A('Welcher Satz ist richtig?', ['The man who lives next door is a teacher.', 'The man who he lives next door is a teacher.', 'The man which lives next door is a teacher.', 'The man whose lives next door is a teacher.'], 0, 'who ersetzt he.'),
    A('Welcher Satz ist richtig?', ['The book I read was great.', 'The book I read it was great.', 'The book who I read was great.', 'The book where I read was great.'], 0, 'Objekt kann entfallen.'),
    A('Welcher Satz ist richtig?', ['Tom, who lives next door, is nice.', 'Tom, that lives next door, is nice.', 'Tom who, lives next door is nice.', 'Tom, which lives next door, is nice.'], 0, 'Zusatzinfo: who, mit Kommas.'),
    A('Wie schlägst du etwas vor?', ['Why don’t we visit the castle?', 'Why we don’t visit the castle?', 'Why not we visit the castle?', 'Why do we not visiting the castle?'], 0, 'Why don’t we …?'),
    A('Wie stimmst du zu?', ['That sounds great.', 'I’d rather not.', 'That’s too expensive.', 'I’m not keen on that.'], 0, 'Zustimmung.'),
    A('Wie fragst du nach dem Weg?', ['How do I get to the museum?', 'How I get to the museum?', 'Where do I get the museum?', 'How get I the museum?'], 0, 'How do I get to …?'),
    A('Was bedeutet „opposite“?', ['gegenüber', 'neben', 'hinter', 'unter'], 0, 'opposite = gegenüber.'),
    A('Was bedeutet „crowded“?', ['überfüllt', 'leer', 'ruhig', 'weit'], 0, 'crowded = überfüllt.'),
    A('Was bedeutet „tube“ in London?', ['die U-Bahn', 'die Straßenbahn', 'der Bus', 'das Taxi'], 0, 'the Tube.'),
    A('Wie sprichst du das „th“ in „think“ aus?', ['stimmlos, Zunge zwischen den Zähnen', 'wie „s“', 'wie „d“', 'wie „f“'], 0, '/θ/.'),
    Z('who, which oder where?', ['who', 'which', 'where'], [['the girl ___ lives here', 0], ['the teacher ___ helped me', 0], ['the book ___ I read', 1], ['the car ___ is red', 1], ['the café ___ we met', 2], ['the park ___ we played', 2]], 'who / which / where.'),
    Z('Vorschlag oder Reaktion?', ['Vorschlag', 'Reaktion'], [['Let’s go to the museum.', 0], ['How about a boat trip?', 0], ['Good idea!', 1], ['I’d rather not.', 1]], 'Vorschlag / Reaktion.'),
    Z('Ort oder Verkehrsmittel?', ['Ort', 'Verkehrsmittel'], [['museum', 0], ['bridge', 0], ['market', 0], ['tube', 1], ['taxi', 1], ['bus', 1]], 'Ort / Verkehr.'),
    Z('Zustimmen oder ablehnen?', ['zustimmen', 'ablehnen'], [['That sounds great.', 0], ['I’d love to.', 0], ['I’d rather not.', 1], ['That’s too expensive.', 1]], 'Zustimmen / ablehnen.'),
    L('The girl ___ sits next to me is from London. (who)', ['who', 'that'], 'who.', 'Setze das Relativpronomen ein.'),
    L('The bus ___ goes to the centre is red. (which)', ['which', 'that'], 'which.', 'Setze das Relativpronomen ein.'),
    L('That’s the boy ___ bike was stolen. (whose)', ['whose'], 'whose.', 'Setze das Relativpronomen ein.'),
    L('This is the café ___ we met. (where)', ['where'], 'where.', 'Setze das Relativpronomen ein.'),
    L('The museum, ___ is free, is near the bridge. (which)', ['which'], 'Zusatzinfo: which.', 'Setze das Relativpronomen ein.'),
    L('Let’s ___ to the museum. (go)', ['go'], 'Let’s + Grundform.', 'Setze das fehlende Wort ein.'),
    L('Why don’t ___ visit the castle? (wir)', ['we'], 'Why don’t we?', 'Setze das fehlende Wort ein.'),
    L('How ___ a boat trip? (wie wäre)', ['about'], 'How about?', 'Setze das fehlende Wort ein.'),
    L('How do I ___ to the museum? (komme)', ['get'], 'get to.', 'Setze das fehlende Wort ein.'),
    L('It’s ___ the station. (gegenüber)', ['opposite'], 'opposite.', 'Setze das fehlende Wort ein.'),
    L('It’s about ten minutes ___ foot. (zu)', ['on'], 'on foot.', 'Setze das fehlende Wort ein.'),
    L('We took the ___ to the centre. (U-Bahn)', ['tube', 'underground'], 'tube / underground.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Relativpronomen an.', 'The girl *who* lives here has a bike *which* is red and a friend *whose* brother lives in a house *where* we played', 'who, which, whose, where.'),
    K('Klicke alle Vorschläge an.', '*Let’s* go to the museum and *why* *don’t* *we* visit the castle or *how* *about* a boat trip', 'Let’s, Why don’t we, How about.'),
    K('Klicke alle Orte in der Stadt an.', 'We walked across the *bridge* to the *museum* and then to the *market* and the *castle*', 'bridge, museum, market, castle.'),
    K('Klicke alle Wörter an, die Orte beschreiben.', 'The market was *crowded* and *noisy* but the castle was *quiet* and *historic*', 'crowded, noisy, quiet, historic.'),
    S('Ordne die Wörter zu einem Satz.', ['The', 'man', 'who', 'lives', 'next', 'door', 'is', 'a', 'teacher'], 'The man who lives next door is a teacher.', true),
    S('Ordne die Wörter zu einem Satz.', ['This', 'is', 'the', 'café', 'where', 'we', 'met'], 'This is the café where we met.', true),
    S('Ordne die Wörter zu einem Satz.', ['Why', 'don’t', 'we', 'visit', 'the', 'castle'], 'Why don’t we visit the castle?', true),
    S('Ordne die Wörter zu einer Frage.', ['How', 'do', 'I', 'get', 'to', 'the', 'museum'], 'How do I get to the museum?', true),
    H('This is the café where we met last summer. The girl who works here is my cousin.', 'Wer arbeitet im Café?', ['die Cousine', 'der Bruder', 'die Lehrerin', 'der Vater'], 0, 'cousin.'),
    H('Why don’t we visit the castle? – Good idea! – What time shall we meet? – At ten at the station.', 'Wann treffen sie sich?', ['um zehn', 'um neun', 'um zwölf', 'um fünf'], 0, 'at ten.'),
    H('We took a boat trip on the river, which was my favourite part. After that, we had lunch in a park that was full of squirrels.', 'Was war der Lieblingsteil?', ['die Bootsfahrt', 'das Mittagessen', 'das Museum', 'der Park'], 0, 'boat trip.'),
    D('The girl who sits next to me is from London.', ['The girl who sits next to me is from London.'], 'Das Mädchen, das neben mir sitzt, ist aus London.'),
    D('This is the café where we met.', ['This is the café where we met.', 'This is the cafe where we met.'], 'Das ist das Café, wo wir uns trafen.'),
    D('How about a boat trip?', ['How about a boat trip?'], 'Wie wäre es mit einer Bootsfahrt?')
  ]
});
