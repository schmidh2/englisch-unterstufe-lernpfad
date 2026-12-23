/* Gebäude, Wegbeschreibung, Präpositionen. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u5'), {
  lp: ['H2a', 'L2b', 'G2a', 'G2b', 'S2a', 'S2c', 'M'],
  inhalt: [
    { h: 'Gebäude und Orte in der Stadt', html: `
      <p>Wer den Weg fragen oder erklären will, braucht zuerst die <b>Orte</b>. Viele Wörter kennst du schon, manche sehen aber ähnlich aus wie im Deutschen und bedeuten etwas anderes – pass auf die Falle bei <i>chemist’s</i> und <i>library</i> auf (Bibliothek, nicht Buchhandlung!).</p>
      ${tab(['English', 'Deutsch'], [
        [V('supermarket') + ' · ' + V('bakery') + ' · ' + V('chemist’s'), 'Supermarkt · Bäckerei · Apotheke (britisch; auch Drogerie)'], [V('post office') + ' · ' + V('bank') + ' · ' + V('library'), 'Postamt · Bank · Bibliothek'],
        [V('bus stop') + ' · ' + V('train station') + ' · ' + V('car park'), 'Bushaltestelle · Bahnhof · Parkplatz'], [V('cinema') + ' · ' + V('museum') + ' · ' + V('swimming pool'), 'Kino · Museum · Schwimmbad'],
        [V('park') + ' · ' + V('church') + ' · ' + V('town hall'), 'Park · Kirche · Rathaus'], [V('street') + ' · ' + V('road') + ' · ' + V('corner'), 'Straße · Straße · Ecke'], [V('traffic lights') + ' · ' + V('bridge') + ' · ' + V('roundabout'), 'Ampel · Brücke · Kreisverkehr']
      ])}
      <p>Beim Ort verwendest du <b>in / at / on</b>: <i>I’m <b>in</b> the park. · I’m <b>at</b> the bus stop. · It’s <b>on</b> Green Street.</i> Mit <i>there is / there are</i> aus ${kap('en4')} beschreibst du, was es in der Stadt gibt: <i>There is a bakery in Park Road. There are two banks in the town centre.</i></p>` },
    { h: 'Den Weg beschreiben: Richtungen', html: `
      <p>Für Wegbeschreibungen verwendest du den <b>Imperativ</b> (die Befehlsform ohne Subjekt – kennst du aus ${kap('en3')}) und <b>Präpositionen der Richtung</b>:</p>
      ${tab(['English', 'Deutsch'], [
        [V('Go straight on.'), 'Gehen Sie / Geh geradeaus.'], [V('Turn left.') + ' · ' + V('Turn right.'), 'Biegen Sie links / rechts ab.'], [V('Take the first road on the left.'), 'Nehmen Sie die erste Straße links.'],
        [V('Go along the river.'), 'Gehen Sie am Fluss entlang.'], [V('Go across the bridge.'), 'Gehen Sie über die Brücke.'], [V('Go past the library.'), 'Gehen Sie an der Bibliothek vorbei.'],
        [V('Go through the park.'), 'Gehen Sie durch den Park.'], [V('At the traffic lights, turn left.'), 'Biegen Sie bei der Ampel links ab.'], [V('Go to the end of the street.'), 'Gehen Sie bis zum Ende der Straße.']
      ])}
      <p>Die Ortsangaben beschreiben, <b>wo etwas ist</b>: ${V('It’s opposite the bank.')} (gegenüber der Bank) · ${V('It’s next to the post office.')} · ${V('It’s between the cinema and the café.')} · ${V('It’s on the corner.')} · ${V('It’s behind the church.')} · ${V('It’s in front of the station.')}</p>
      <p><b>Wichtig:</b> Nach <i>turn</i> steht <b>left / right</b> ohne Präposition (<i>turn left</i>). „Zum Bahnhof“ heißt <i>to the station</i>, aber „am Bahnhof“ <i>at the station</i>. Der Unterschied ist <b>Bewegung</b> (to) gegen <b>Ort</b> (at).</p>` },
    { h: 'Nach dem Weg fragen und höflich bleiben', html: `
      <p>Im Gespräch wirkt es höflich, wenn du mit <b>Excuse me</b> beginnst und <b>please</b> sagst. Auch die Fragen haben feste Formen:</p>
      ${tab(['Fragen', 'Antworten'], [
        [V('Excuse me, where’s the post office, please?'), V('It’s on the left, next to the bank.')],
        [V('Is there a chemist’s near here?'), V('Yes, there is. It’s in Park Road.') + ' · ' + V('Sorry, I don’t know.')],
        [V('How do I get to the station?'), V('Go straight on and turn right at the lights.')],
        [V('How far is it?'), V('It’s about five minutes on foot.') + ' · ' + V('It’s ten minutes by bus.')],
        [V('Can you say that again, please?'), V('Of course. Go straight on …')],
        [V('Do you mean the big building?'), V('Yes, that’s right.')]
      ])}
      <p>Wenn du eine Auskunft <b>nicht ganz verstanden</b> hast, hilft dir: <i>Sorry, I don’t understand. Can you say that again, please? / Do you mean …?</i> Wiederhole die Wegbeschreibung zur Kontrolle: <i>So I go straight on, then turn left?</i> Ein Gespräch (erfunden): <i>– Excuse me, where’s the supermarket? – Go straight on, then take the second road on the right. It’s opposite the church. – Thanks a lot! – You’re welcome.</i></p>` },
    { h: 'Eine Wegbeschreibung schreiben', html: `
      <p>Eine SMS-Wegbeschreibung ist <b>kurz und genau</b>. Mit der richtigen Reihenfolge der Schritte (<i>first, then, after that, at the end</i>) hilfst du dem Leser: <i>Hi Mia! You can find my house easily. From the station go straight on. At the traffic lights turn left. Go past the library and the bakery. My house is the yellow one next to the park. See you at four!</i></p>
      <p>Prüfe deine Wegbeschreibung mit diesen Fragen: <b>(1)</b> Habe ich nach jedem Schritt ein Orientierungsmerkmal (Ampel, Kirche) genannt? <b>(2)</b> Stimmen links und rechts? <b>(3)</b> Steht am Ende, <b>wo genau</b> das Ziel ist (<i>opposite, next to, on the corner</i>)? Eine zweite Person kann deine Beschreibung auf einer Karte nachverfolgen – so merkst du schnell, ob sie verständlich ist.</p>` }
  ],
  merke: `<ul>
    <li><b>Richtungen:</b> <i>Go straight on. Turn left / right. Go along / across / past / through …</i> Nach <i>turn</i> kein <i>to</i>.</li>
    <li><b>Ortsangaben:</b> <i>opposite, next to, between, behind, in front of, on the corner</i>.</li>
    <li><b>Fragen:</b> <i>Excuse me, where’s …? / Is there … near here? / How do I get to …?</i></li>
    <li><b>Nachfragen:</b> <i>Can you say that again, please? Do you mean …?</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('Turn to left.')}</s> → ${E('Turn left.')} · <s>${E('Go straight.')}</s> → ${E('Go straight on.')} · <s>${E('It’s in front the bank.')}</s> → ${E('It’s in front of the bank.')} · <s>${E('I go to the station by foot.')}</s> → ${E('I go to the station on foot.')} · <s>${E('How I come to the station?')}</s> → ${E('How do I get to the station?')} · <s>${E('Where is the library? – There is.')}</s> → ${E('It’s over there.')}</p>`,
  eltern: `<ul>
    <li>Wegbeschreibungen sind ideal für <b>Rollenspiele</b> am Esstisch oder unterwegs: „Frag mich nach dem Weg zur Bäckerei!“ Das Kind erklärt auf Englisch, Sie spielen den Touristen.</li>
    <li>Im Urlaub in einem englischsprachigen Land kann das Kind den Weg erfragen – das motiviert enorm.</li>
    <li>Häufige Fehler: <i>turn to left</i> (nach <i>turn</i> kein <i>to</i>), <i>go straight</i> ohne <i>on</i>, <i>by foot</i> statt <i>on foot</i>.</li>
    <li><i>Chemist’s</i> ist britisch für Apotheke / Drogerie; im Amerikanischen heißt es <i>pharmacy</i> oder <i>drugstore</i>.</li></ul>`,
  karten: [
    ['supermarket', 'Supermarkt'], ['bakery', 'Bäckerei'], ['chemist’s', 'Apotheke, Drogerie'], ['post office', 'Postamt'], ['bank', 'Bank'], ['library', 'Bibliothek'], ['bus stop', 'Bushaltestelle'],
    ['train station', 'Bahnhof'], ['car park', 'Parkplatz'], ['traffic lights', 'Ampel'], ['bridge', 'Brücke'], ['roundabout', 'Kreisverkehr'], ['corner', 'Ecke'],
    ['Go straight on.', 'Gehen Sie geradeaus.'], ['Turn left.', 'Biegen Sie links ab.'], ['Go past the bank.', 'Gehen Sie an der Bank vorbei.'], ['Go across the bridge.', 'Gehen Sie über die Brücke.'],
    ['opposite', 'gegenüber'], ['next to', 'neben'], ['between', 'zwischen'], ['behind', 'hinter'], ['in front of', 'vor (örtlich)'], ['Excuse me, where’s the bank?', 'Entschuldigung, wo ist die Bank?'],
    ['How do I get to the station?', 'Wie komme ich zum Bahnhof?'], ['on foot', 'zu Fuß'], ['Can you say that again?', 'Können Sie das wiederholen?']
  ],
  pool: [
    A('Wie sagst du „Gehen Sie geradeaus“?', ['Go straight on.', 'Go straight.', 'Go right on.', 'Go to straight.'], 0, 'Go straight on.'),
    A('Wie sagst du „Biegen Sie links ab“?', ['Turn left.', 'Turn to left.', 'Turn at left.', 'Turn on left.'], 0, 'Nach turn kein to.'),
    A('Was bedeutet „opposite the bank“?', ['gegenüber der Bank', 'neben der Bank', 'hinter der Bank', 'in der Bank'], 0, 'opposite = gegenüber.'),
    A('Wie fragst du „Wie komme ich zum Bahnhof?“', ['How do I get to the station?', 'How I come to the station?', 'How do I come the station?', 'How get I to the station?'], 0, 'How do I get to …?'),
    A('Was ist die britische Bezeichnung für „Apotheke“?', ['chemist’s', 'pharmacy', 'bakery', 'library'], 0, 'britisch: chemist’s.'),
    A('Was bedeutet „library“?', ['Bibliothek', 'Buchhandlung', 'Bücherei in der Schule', 'Büro'], 0, 'library = Bibliothek (nicht Buchhandlung = bookshop).'),
    A('Wie sagst du „Gehen Sie über die Brücke“?', ['Go across the bridge.', 'Go along the bridge.', 'Go through the bridge.', 'Go past to the bridge.'], 0, 'across = über (quer).'),
    A('Wie sagst du „Gehen Sie am Fluss entlang“?', ['Go along the river.', 'Go across the river.', 'Go over the river.', 'Go to the river along.'], 0, 'along = entlang.'),
    A('Welcher Satz ist richtig?', ['It’s next to the post office.', 'It’s next of the post office.', 'It’s next the post office.', 'It’s nexts to the post office.'], 0, 'next to = neben.'),
    A('Welche Antwort passt auf „Is there a bank near here?“', ['Yes, there is.', 'Yes, it is.', 'Yes, I am.', 'Yes, there are.'], 0, 'Is there …? → Yes, there is.'),
    A('Wie sagst du „zu Fuß“?', ['on foot', 'by foot', 'with foot', 'at foot'], 0, 'on foot.'),
    A('Wie bittest du höflich um Wiederholung?', ['Can you say that again, please?', 'Say that again, I didn’t listen!', 'What?', 'Again, please say.'], 0, 'Can you say that again, please?'),
    A('Welcher Satz ist richtig?', ['The bakery is in front of the church.', 'The bakery is in front the church.', 'The bakery is in front to the church.', 'The bakery is front of the church.'], 0, 'in front of.'),
    A('Wie sagst du „Es ist zwischen dem Kino und dem Café“?', ['It’s between the cinema and the café.', 'It’s between the cinema or the café.', 'It’s between of the cinema and the café.', 'It’s in between the cinema with the café.'], 0, 'between … and ….'),
    A('Welches Wort bedeutet „Ampel“?', ['traffic lights', 'bus stop', 'roundabout', 'bridge'], 0, 'traffic lights.'),
    A('Wie beginnst du höflich, wenn du jemanden ansprichst?', ['Excuse me, …', 'Hey you, …', 'Listen, …', 'Sorry for you, …'], 0, 'Excuse me.'),
    Z('Ordne zu: Richtung oder Ortsangabe?', ['Richtung (Bewegung)', 'Ortsangabe (wo ist es?)'], [['Go past the bank.', 0], ['It’s next to the bank.', 1], ['Turn left.', 0], ['It’s opposite the church.', 1], ['Go across the bridge.', 0], ['It’s behind the library.', 1]], 'Bewegung = Richtung, Lage = Ort.'),
    Z('Ordne die Orte zu.', ['Einkaufen', 'Kultur / Freizeit', 'Verkehr'], [['supermarket', 0], ['bakery', 0], ['cinema', 1], ['museum', 1], ['train station', 2], ['bus stop', 2]], 'Supermarkt, Bäckerei = Einkaufen.'),
    Z('Ordne die Fragen und Antworten zu.', ['Frage', 'Antwort'], [['Where’s the bank?', 0], ['It’s on the corner.', 1], ['How do I get to the park?', 0], ['Go straight on.', 1], ['Is there a cinema near here?', 0], ['Yes, there is.', 1]], 'Fragen stellst du, Antworten gibst du.'),
    Z('Ordne zu: links, rechts, geradeaus.', ['links', 'rechts', 'geradeaus'], [['Turn left.', 0], ['Turn right.', 1], ['Go straight on.', 2], ['It’s on the left.', 0], ['It’s on the right.', 1], ['Keep going.', 2]], 'left / right / straight on.'),
    L('Go ___ on and then turn left. (geradeaus)', ['straight'], 'Go straight on.', 'Setze das fehlende Wort ein.'),
    L('Turn ___ at the traffic lights. (rechts)', ['right'], 'right = rechts.', 'Setze das fehlende Wort ein.'),
    L('The bank is ___ the church. (gegenüber)', ['opposite'], 'opposite = gegenüber.', 'Setze das fehlende Wort ein.'),
    L('The library is ___ to the cinema. (neben)', ['next'], 'next to = neben.', 'Setze das fehlende Wort ein.'),
    L('Go ___ the bridge. (über)', ['across'], 'across = quer über.', 'Setze das fehlende Wort ein.'),
    L('Go ___ the bakery and the post office. (vorbei)', ['past'], 'past = vorbei.', 'Setze das fehlende Wort ein.'),
    L('Excuse ___, where’s the station?', ['me'], 'Excuse me.', 'Setze das fehlende Wort ein.'),
    L('How do I ___ to the museum? (get)', ['get'], 'How do I get to …?', 'Setze das Verb ein.'),
    L('It’s ten minutes ___ foot.', ['on'], 'on foot.', 'Setze das fehlende Wort ein.'),
    L('The café is ___ the bank and the library. (zwischen)', ['between'], 'between = zwischen.', 'Setze das fehlende Wort ein.'),
    L('The bus stop is in ___ of the school. (vor der Schule)', ['front'], 'in front of = vor.', 'Setze das fehlende Wort ein.'),
    L('Is there a chemist’s near here? – Yes, ___ is.', ['there'], 'Yes, there is.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Richtungswörter an.', 'Go *straight* on and turn *left* at the lights then go *past* the bank', 'straight, left, past sind Richtungswörter.'),
    K('Klicke alle Orte an.', 'The *bakery* is next to the *library* and opposite the *cinema*', 'bakery, library, cinema sind Orte.'),
    K('Klicke alle Wörter an, die eine Lage beschreiben.', 'The bank is *opposite* the church and *next* *to* the shop', 'opposite und next to beschreiben die Lage.'),
    K('Klicke alle Verben im Imperativ an.', '*Go* straight on and *turn* left and then *take* the second road', 'Go, turn, take sind Befehlsformen.'),
    S('Ordne die Wörter zu einer Wegbeschreibung.', ['Go', 'straight', 'on', 'and', 'turn', 'left'], 'Go straight on and turn left.', true),
    S('Ordne die Wörter zu einer Frage.', ['How', 'do', 'I', 'get', 'to', 'the', 'station'], 'How do I get to the station?', true),
    S('Ordne die Wörter zu einem Satz.', ['Our', 'bank', 'is', 'opposite', 'the', 'church'], 'Our bank is opposite the church.', true),
    S('Ordne die Wörter zu einer Frage.', ['Excuse', 'me', 'where’s', 'the', 'supermarket'], 'Excuse me, where’s the supermarket?', true),
    S('Ordne die Wörter zu einem Satz.', ['It’s', 'next', 'to', 'the', 'post', 'office'], 'It’s next to the post office.', true),
    H('Go straight on, then take the second road on the right. The library is on the left.', 'Wo ist die Bibliothek?', ['auf der linken Seite', 'auf der rechten Seite', 'geradeaus am Ende', 'hinter dem Bahnhof'], 0, 'on the left = links.'),
    H('Excuse me, where’s the post office? – It’s opposite the bank.', 'Wo ist das Postamt?', ['gegenüber der Bank', 'neben der Bank', 'hinter der Bank', 'in der Bank'], 0, 'opposite = gegenüber.'),
    H('How do I get to the station? – Go along the river and cross the bridge.', 'Wie kommt man zum Bahnhof?', ['am Fluss entlang und über die Brücke', 'mit dem Bus bis zur Endstation fahren', 'durch den Park', 'mit dem Rad'], 0, 'along the river, across the bridge.'),
    H('Is there a chemist’s near here? – Yes, there’s one in Park Road. It’s five minutes on foot.', 'Wie weit ist die Apotheke?', ['fünf Minuten zu Fuß', 'fünf Minuten mit dem Bus', 'zehn Minuten zu Fuß', 'fünfzig Meter'], 0, 'five minutes on foot.'),
    D('Go straight on and turn left.', ['Go straight on and turn left.'], 'Gehen Sie geradeaus und biegen Sie links ab.'),
    D('The bank is opposite the church.', ['The bank is opposite the church.'], 'Die Bank ist gegenüber der Kirche.'),
    D('Excuse me, where’s the supermarket?', ['Excuse me, where’s the supermarket?', 'Excuse me, where is the supermarket?'], 'Entschuldigung, wo ist der Supermarkt?'),
    D('Can you say that again, please?', ['Can you say that again, please?'], 'Können Sie das bitte wiederholen?')
  ]
});
