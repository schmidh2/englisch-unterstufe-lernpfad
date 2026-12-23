/* used to, eine Straße früher und heute, Argumente abwägen, Elf-Wörter-Gedicht. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u14'), {
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'Z4b', 'S4a', 'S4b', 'S4c', 'M'],
  inhalt: [
    { h: 'used to: Das war früher so, ist es aber nicht mehr', html: `
      <p>Mit <b>used to + Grundform</b> sprichst du über <b>frühere Gewohnheiten und Zustände</b>, die es <b>heute nicht mehr gibt</b>: <i>I used to have a scooter. (Früher hatte ich einen Roller.)</i> Es gibt nur eine Form (Past), für alle Personen gleich.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('People used to write more letters.') + '<br>' + V('We used to live in the country.'), 'Früher schrieben die Leute mehr Briefe. Wir wohnten früher auf dem Land.'],
        ['Verneinung', V('I didn’t use to like tea.') + '<br>' + V('She didn’t use to eat fish.'), 'Früher mochte ich keinen Tee. Sie aß früher keinen Fisch.'],
        ['Frage', V('Did you use to walk to school?') + '<br>' + V('Where did you use to live?'), 'Bist du früher zu Fuß zur Schule gegangen? Wo hast du früher gewohnt?'],
        ['Kurzantwort', V('Yes, I did. / No, I didn’t.'), 'Ja. / Nein.']
      ])}
      <p><b>Wichtig:</b> In Verneinung und Frage verschwindet das <i>-d</i> (<i>didn’t <b>use</b> to</i>, <i>Did you <b>use</b> to</i>), weil <i>did</i> schon die Vergangenheit zeigt. Mit <i>used to</i> sagst du <b>keine genaue Zeit</b> und <b>kein einmaliges Ereignis</b> (<s>I used to go to Rome last year</s> → <i>I went to Rome last year.</i>).</p>
      <p><b>Nicht verwechseln:</b> <i>I used to play</i> (früher) ≠ <i>I am used to playing</i> (ich bin es gewohnt: <i>I’m used to getting up early.</i>) ≠ <i>I use a pen</i> (ich benutze).</p>` },
    { h: 'Millstone Lane: eine Straße früher und heute', html: `
      <p>Orte <b>verändern</b> sich. Mit <i>used to</i> kannst du das gut beschreiben. Ein Beispiel ist die (erfundene) Straße <b>Millstone Lane</b>:</p>
      <p><i>My grandma grew up in Millstone Lane. There used to be a tiny cinema at number 4, and a shoemaker used to work next door. The children used to play in the middle of the road, because there were only two cars. People didn’t use to lock their doors. Today the cinema is a car park and the shoemaker’s shop is a gym. But the old chestnut tree is still there, and Grandma still sits under it on warm evenings.</i></p>
      ${tab(['English', 'Deutsch'], [
        [V('shoemaker') + ' · ' + V('corner shop') + ' · ' + V('market stall') + ' · ' + V('workshop'), 'Schuster/in · Greißlerei · Marktstand · Werkstatt'],
        [V('to close down') + ' · ' + V('to knock down') + ' · ' + V('to rebuild') + ' · ' + V('to change'), 'zusperren (für immer) · abreißen · wieder aufbauen · (sich) ändern'],
        [V('traffic') + ' · ' + V('pavement') + ' · ' + V('car park') + ' · ' + V('street lamp'), 'Verkehr · Gehsteig · Parkplatz · Straßenlaterne'],
        [V('nowadays') + ' · ' + V('in those days') + ' · ' + V('no longer') + ' · ' + V('still'), 'heutzutage · damals · nicht mehr · noch immer']
      ])}
      <p>Ob früher alles besser war? Darüber kann man verschiedener Meinung sein. Deshalb brauchst du <b>Argumente</b> und <b>höfliche Gegenargumente</b>: <i>Some people think that …, others say that … In my opinion, the street was quieter in those days, but life was also harder.</i></p>` },
    { h: 'Ein Gedicht aus elf Wörtern schreiben', html: `
      <p>Ein <b>Gedicht</b> (poem) arbeitet mit <b>Klang, Bildern und Rhythmus</b>. Du erkennst oft <b>Reime</b> (<i>street – feet</i>), Wiederholungen und eine <b>Botschaft</b>. Wenn du ein Gedicht liest, frage dich: <i>Who is speaking? How does the poem sound? What is the message?</i></p>
      <p>Ein <b>Elf-Wörter-Gedicht</b> (eleven-word poem) hat <b>fünf Zeilen</b>. Gezählt werden die <b>Wörter</b>: <b>1 – 2 – 3 – 4 – 1</b>. Erfundenes Beispiel:</p>
      <p><i>Cinema<br>red seats<br>Grandma laughed here<br>now cars sleep inside<br>quiet</i></p>
      ${tab(['Zeile', 'Wörter', 'Inhalt'], [
        [V('Cinema'), '1', 'ein Ort oder ein Ding'],
        [V('red seats'), '2', 'wie es aussieht'],
        [V('Grandma laughed here'), '3', 'was dort geschah'],
        [V('now cars sleep inside'), '4', 'was sich geändert hat'],
        [V('quiet'), '1', 'ein Schlusswort']
      ])}
      <p>Tipps: Verwende <b>konkrete Bilder</b> (<i>sound, colour, movement</i>) statt Erklärungen. Du brauchst <b>keinen Reim</b>. Gute Themen sind Orte, die sich verändert haben: <i>the playground, the station, my old room</i>. Lies dein Gedicht laut vor und mach nach jeder Zeile eine Pause.</p>` },
    { h: 'Pro und Kontra: Soll die Straße autofrei werden?', html: `
      <p>In Millstone Lane wird diskutiert: Sollen die Autos wieder verschwinden? Bleibe dabei <b>sachlich und respektvoll</b>. Mit diesen Satzteilen formulierst du <b>Für und Wider</b>:</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Dafür', V('The street should be car-free because …') + ' · ' + V('Children could play outside, so …')],
        ['Dagegen / Einwand', V('On the other hand, …') + ' · ' + V('However, some people argue that …')],
        ['Kompromiss', V('Maybe we could …') + ' · ' + V('We should at least …')],
        ['Eigene Erfahrung', V('When I was little, I used to …') + ' · ' + V('We used to have a …')]
      ])}
      <p>Mini-Dialog (erfunden): <i>– Did you use to play in the street? – Yes, I did, when I was little. But I wouldn’t do it now. – Why not? – There’s too much traffic. I think the street should be car-free at weekends. – I see your point, but the shops need customers with cars, too.</i></p>` }
  ],
  merke: `<ul>
    <li><b>used to + Grundform</b> = früher (heute nicht mehr): <i>I used to have a scooter.</i></li>
    <li><b>Verneinung und Frage:</b> <i>didn’t <b>use</b> to</i>, <i>Did you <b>use</b> to …?</i> (kein -d).</li>
    <li>Nicht für einmalige Ereignisse oder genaue Zeiten (<i>I went to Rome last year.</i>).</li>
    <li><i>be used to + -ing</i> = gewohnt sein ≠ <i>used to</i> = früher.</li>
    <li><b>Elf-Wörter-Gedicht:</b> fünf Zeilen mit 1 – 2 – 3 – 4 – 1 Wörtern, kein Reim nötig.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I didn’t used to like tea.')}</s> → ${E('I didn’t use to like tea.')} · <s>${E('Did you used to walk to school?')}</s> → ${E('Did you use to walk to school?')} · <s>${E('I use to play football when I was ten.')}</s> → ${E('I used to play football when I was ten.')} · <s>${E('We used to go to Rome last year.')}</s> → ${E('We went to Rome last year.')} · <s>${E('I’m used to get up early.')}</s> → ${E('I’m used to getting up early.')}</p>`,
  eltern: `<ul>
    <li><b>used to</b> entspricht dem deutschen „früher“ + Präteritum („Früher hatte ich einen Roller“). Auffällig: In <b>Fragen und Verneinung</b> heißt es <i>use to</i> (ohne d).</li>
    <li>Fragen Sie Ihr Kind: „What did you use to do when you were five?“ Es kann mit <i>I used to …</i> antworten. Sprechen Sie darüber, wie sich vieles geändert hat.</li>
    <li>Fragen Sie Großeltern oder Nachbarn, was es in Ihrer Straße früher gab. Ihr Kind schreibt drei Sätze mit <i>There used to be …</i> Millstone Lane ist erfunden, die Verse im Kapitel sind selbst geschrieben.</li>
    <li>Ein <b>Elf-Wörter-Gedicht</b> gelingt auch Kindern, die ungern schreiben: ein Wort, zwei, drei, vier, und wieder eines.</li></ul>`,
  karten: [
    ['used to', 'früher (Gewohnheit)'], ['I used to have a scooter.', 'Früher hatte ich einen Roller.'], ['I didn’t use to like tea.', 'Früher mochte ich keinen Tee.'], ['Did you use to walk to school?', 'Bist du früher zu Fuß zur Schule gegangen?'],
    ['be used to', 'gewohnt sein'], ['shoemaker', 'Schuster/in'], ['corner shop', 'Greißlerei'], ['market stall', 'Marktstand'], ['close down', 'zusperren (für immer)'], ['knock down', 'abreißen'], ['rebuild', 'wieder aufbauen'],
    ['traffic', 'Verkehr'], ['pavement', 'Gehsteig'], ['car park', 'Parkplatz'], ['nowadays', 'heutzutage'], ['in those days', 'damals'], ['no longer', 'nicht mehr'], ['poem', 'Gedicht'], ['line', 'Zeile'],
    ['quiet', 'ruhig, still'], ['rhyme', 'Reim'], ['message', 'Botschaft'], ['On the other hand, …', 'Andererseits …'], ['I see your point.', 'Ich verstehe deinen Standpunkt.']
  ],
  pool: [
    A('Wie sagst du „Früher hatte ich einen Roller“?', ['I used to have a scooter.', 'I use to have a scooter.', 'I was used to have a scooter.', 'I used have a scooter.'], 0, 'used to + Grundform.'),
    A('Welcher Satz ist richtig?', ['I didn’t use to like tea.', 'I didn’t used to like tea.', 'I don’t used to like tea.', 'I not used to like tea.'], 0, 'didn’t use to.'),
    A('Welche Frage ist richtig?', ['Did you use to walk to school?', 'Did you used to walk to school?', 'Do you used to walk to school?', 'Used you to walk to school?'], 0, 'Did you use to …?'),
    A('Welcher Satz ist richtig?', ['We used to live in the country.', 'We use to live in the country.', 'We are used to live in the country.', 'We were use to live in the country.'], 0, 'used to.'),
    A('Was bedeutet „I’m used to getting up early“?', ['Ich bin es gewohnt, früh aufzustehen.', 'Früher stand ich früh auf.', 'Ich benutze es, früh aufzustehen.', 'Ich muss früh aufstehen.'], 0, 'be used to + -ing = gewohnt sein.'),
    A('Welcher Satz ist falsch?', ['We used to go to Rome last year.', 'We used to go to Rome every summer.', 'We went to Rome last year.', 'We didn’t use to go to Rome.'], 0, 'Einmaliges Ereignis mit Zeit → Past Simple.'),
    A('Was bedeutet „pavement“?', ['Gehsteig', 'Bezahlung', 'Parkplatz', 'Straßenlaterne'], 0, 'pavement = Gehsteig.'),
    A('Was bedeutet „in those days“?', ['damals', 'heutzutage', 'an diesem Tag', 'bald'], 0, 'in those days = damals.'),
    A('Was bedeutet „knock down“ bei einem Haus?', ['abreißen', 'anklopfen', 'aufbauen', 'verkaufen'], 0, 'knock down = abreißen.'),
    A('Was bedeutet „There used to be a cinema here“?', ['Hier gab es früher ein Kino.', 'Hier gibt es bald ein Kino.', 'Hier benutzt man das Kino.', 'Hier gibt es noch ein Kino.'], 0, 'there used to be = es gab früher.'),
    A('Wie viele Wörter stehen in den Zeilen eines Elf-Wörter-Gedichts?', ['1 – 2 – 3 – 4 – 1', '1 – 2 – 3 – 2 – 3', '2 – 2 – 2 – 2 – 3', '4 – 3 – 2 – 1 – 1'], 0, '1 – 2 – 3 – 4 – 1.'),
    A('Wie viele Zeilen hat ein Elf-Wörter-Gedicht?', ['fünf', 'drei', 'vier', 'elf'], 0, 'Fünf Zeilen, elf Wörter.'),
    A('Wie sagst du „Andererseits …“?', ['On the other hand, …', 'On the other side, …', 'At the other hand, …', 'By the other hand, …'], 0, 'On the other hand.'),
    A('Wie reagierst du höflich auf eine andere Meinung?', ['I see your point, but …', 'You are wrong.', 'That’s stupid.', 'I don’t listen to that.'], 0, 'höflich.'),
    A('Was bedeutet „rhyme“?', ['Reim', 'Silbe', 'Rhythmus', 'Zeile'], 0, 'rhyme = Reim.'),
    Z('used to oder Past Simple?', ['used to (Gewohnheit früher)', 'Past Simple (einmalig)'], [['I used to play with dolls.', 0], ['I played football yesterday.', 1], ['We used to live in Linz.', 0], ['We moved here in 2020.', 1], ['She used to be shy.', 0], ['She won the race last week.', 1]], 'Gewohnheit vs. einmaliges Ereignis.'),
    Z('Welche Form passt: didn’t use oder didn’t used?', ['richtig', 'falsch'], [['I didn’t use to like fish.', 0], ['I didn’t used to like fish.', 1], ['Did you use to swim?', 0], ['Did you used to swim?', 1]], 'didn’t use / Did … use.'),
    Z('Autofreie Straße: Argument dafür oder dagegen?', ['dafür', 'dagegen'], [['Children could play outside.', 0], ['It would be much quieter.', 0], ['Some people need their car for work.', 1], ['Shops might lose customers.', 1]], 'Argumente.'),
    Z('Früher oder heute?', ['früher', 'heute'], [['in those days', 0], ['when Grandma was a child', 0], ['a hundred years ago', 0], ['nowadays', 1], ['today', 1], ['these days', 1]], 'in those days = damals; these days = heutzutage.'),
    L('I ___ to have a scooter. (früher)', ['used'], 'used to.', 'Setze die richtige Form ein.'),
    L('We didn’t ___ to like fish. (use)', ['use'], 'didn’t use to.', 'Setze die richtige Form ein.'),
    L('Did you ___ to walk to school? (use)', ['use'], 'Did you use to.', 'Setze die richtige Form ein.'),
    L('She used to ___ shy. (sein)', ['be'], 'used to be.', 'Setze die Grundform ein.'),
    L('Children used to ___ in the street. (spielen)', ['play'], 'used to play.', 'Setze die Grundform ein.'),
    L('I’m used to ___ up early. (get)', ['getting'], 'be used to + -ing.', 'Setze die -ing-Form ein.'),
    L('There ___ to be a cinema at number 4. (früher)', ['used'], 'there used to be.', 'Setze die richtige Form ein.'),
    L('There is too much ___ in our street. (Verkehr)', ['traffic'], 'traffic.', 'Setze das fehlende Wort ein.'),
    L('A ___ can have a rhyme, but it doesn’t have to. (Gedicht)', ['poem'], 'poem.', 'Setze das fehlende Wort ein.'),
    L('The old tree is ___ there. (noch immer)', ['still'], 'still.', 'Setze das fehlende Wort ein.'),
    L('On the other ___, some people disagree. (Hand)', ['hand'], 'on the other hand.', 'Setze das fehlende Wort ein.'),
    L('I see your ___, but I think differently. (Standpunkt)', ['point'], 'I see your point.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Wörter an, die zu „früher“ passen.', 'I *used* *to* have a scooter and we *used* *to* live in the country but now we live in town', 'used to.'),
    K('Klicke alle Dinge an, die man auf einer Straße sieht.', 'The *pavement* and the *street* *lamp* and the *car* *park* are new but her stories are old', 'pavement, street lamp, car park.'),
    K('Klicke alle Zeitangaben an.', '*In* *those* *days* we played outside but *nowadays* there are too many cars', 'In those days, nowadays.'),
    K('Klicke alle Wörter an, die zu einem Gedicht gehören.', 'A *poem* can have a *rhyme* and a *message* and it has more than one *line*', 'poem, rhyme, message, line.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'used', 'to', 'have', 'a', 'scooter'], 'I used to have a scooter.', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'didn’t', 'use', 'to', 'live', 'here'], 'We didn’t use to live here.', true),
    S('Ordne die Wörter zu einer Frage.', ['Did', 'you', 'use', 'to', 'walk', 'home'], 'Did you use to walk home?', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'see', 'your', 'point', 'but', 'they', 'disagree'], 'We see your point but they disagree.', true),
    H('When I was little, I used to have a scooter. Now I’ve got a bike.', 'Was hatte die Person früher?', ['einen Roller', 'ein Fahrrad', 'ein Auto', 'ein Skateboard'], 0, 'a scooter.'),
    H('Did you use to play in the street? – Yes, I did, but I wouldn’t do it now. There’s too much traffic.', 'Warum würde die Person heute nicht mehr auf der Straße spielen?', ['Es gibt zu viel Verkehr.', 'Sie hat keine Zeit.', 'Es ist langweilig.', 'Es ist zu kalt.'], 0, 'too much traffic.'),
    H('Cinema. Red seats. Grandma laughed here. Now cars sleep inside. Quiet.', 'Was ist aus dem Kino geworden?', ['ein Platz für Autos', 'ein Theater', 'ein Garten', 'eine Schule mit Turnsaal'], 0, 'now cars sleep inside.'),
    D('I used to have a scooter.', ['I used to have a scooter.'], 'Früher hatte ich einen Roller.'),
    D('There used to be a cinema here.', ['There used to be a cinema here.'], 'Hier gab es früher ein Kino.'),
    D('I see your point, but I disagree.', ['I see your point, but I disagree.', 'I see your point but I disagree.'], 'Ich verstehe deinen Standpunkt, aber ich sehe es anders.')
  ]
});
