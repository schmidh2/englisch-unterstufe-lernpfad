/* More! 4, Unit 14: Animals have rights too! (Tierrechte, used to, Gedicht und Haiku). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u14'), {
  kurz: 'Über Tierrechte und das Zusammenleben von Mensch und Tier sprechen, used to für frühere Gewohnheiten verwenden, Gedichte lesen und ein Haiku schreiben.',
  voraus: ['en15', 'j4u10'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'Z4b', 'S4a', 'S4b', 'S4c', 'M', 'K'],
  inhalt: [
    { h: 'used to: Das war früher so, ist es aber nicht mehr', html: `
      <p>Mit <b>used to + Grundform</b> sprichst du über <b>frühere Gewohnheiten und Zustände</b>, die es <b>heute nicht mehr gibt</b>: <i>I used to have a hamster. (Früher hatte ich einen Hamster.)</i> Es gibt nur eine Form (Past), für alle Personen gleich.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('People used to hunt wild animals.') + '<br>' + V('We used to live in the country.'), 'Früher jagten Menschen Wildtiere. Wir wohnten früher auf dem Land.'],
        ['Verneinung', V('I didn’t use to like cats.') + '<br>' + V('She didn’t use to eat fish.'), 'Früher mochte ich keine Katzen. Sie aß früher keinen Fisch.'],
        ['Frage', V('Did you use to have a pet?') + '<br>' + V('Where did you use to live?'), 'Hattest du früher ein Haustier? Wo hast du früher gewohnt?'],
        ['Kurzantwort', V('Yes, I did. / No, I didn’t.'), 'Ja. / Nein.']
      ])}
      <p><b>Wichtig:</b> In Verneinung und Frage verschwindet das <i>-d</i> (<i>didn’t <b>use</b> to</i>, <i>Did you <b>use</b> to</i>), weil <i>did</i> schon die Vergangenheit zeigt. Mit <i>used to</i> sagst du <b>keine genaue Zeit</b> und <b>kein einmaliges Ereignis</b> (<s>I used to go to Rome last year</s> → <i>I went to Rome last year.</i>).</p>
      <p><b>Nicht verwechseln:</b> <i>I used to play</i> (früher) ≠ <i>I am used to playing</i> (ich bin es gewohnt: <i>I’m used to getting up early.</i>) ≠ <i>I use a pen</i> (ich benutze).</p>` },
    { h: 'Mensch und Tier: früher und heute', html: `
      <p>Das Verhältnis von Menschen zu Tieren hat sich über die Jahrhunderte <b>verändert</b>. Mit <i>used to</i> kannst du das gut beschreiben (alles allgemein und vereinfacht):</p>
      <p><i>Long ago, people used to hunt animals for food and clothes. Later they started to keep animals on farms. Many horses used to pull carts, and dogs used to guard the houses. Today many people keep animals as pets, and more and more people care about how animals are treated. In the past, circuses used to have wild animals, but in many countries this is now forbidden.</i></p>
      ${tab(['English', 'Deutsch'], [
        [V('animal rights') + ' · ' + V('animal welfare') + ' · ' + V('cruelty') + ' · ' + V('protect'), 'Tierrechte · Tierschutz · Grausamkeit · schützen'],
        [V('farm animals') + ' · ' + V('wild animals') + ' · ' + V('pets') + ' · ' + V('endangered species'), 'Nutztiere · Wildtiere · Haustiere · gefährdete Arten'],
        [V('free-range') + ' · ' + V('organic') + ' · ' + V('vegetarian') + ' · ' + V('vegan'), 'Freilandhaltung · Bio · vegetarisch · vegan'],
        [V('zoo') + ' · ' + V('nature reserve') + ' · ' + V('habitat') + ' · ' + V('extinct'), 'Zoo · Naturschutzgebiet · Lebensraum · ausgestorben']
      ])}
      <p>Über <b>Tierrechte</b> kann man verschiedener Meinung sein. Deshalb brauchst du <b>Argumente</b> und <b>höfliche Gegenargumente</b>: <i>Some people think that …, others say that … In my opinion, animals should have the right to live free from cruelty, because they feel pain.</i></p>` },
    { h: 'Gedichte lesen und ein Haiku schreiben', html: `
      <p>Ein <b>Gedicht</b> (poem) arbeitet mit <b>Klang, Bildern und Rhythmus</b>. Du erkennst oft <b>Reime</b> (<i>cat – hat</i>), Wiederholungen und eine <b>Botschaft</b>. Manche Gedichte wollen zum Nachdenken bringen: Ein bekannter britischer Dichter, <b>Benjamin Zephaniah</b>, hat Gedichte über Tiere und über Gerechtigkeit geschrieben. Wenn du ein Gedicht liest, frage dich: <i>Who is speaking? How does the poem sound? What is the message?</i></p>
      <p>Ein <b>Haiku</b> ist ein kurzes japanisches Gedicht mit <b>drei Zeilen</b>. Die Silben zählen: <b>5 – 7 – 5</b>. Meist beschreibt es einen Augenblick in der Natur. Erfundenes Beispiel:</p>
      <p><i>Quiet morning light<br>a small bird sings on the fence<br>the garden wakes up</i></p>
      ${tab(['Zeile', 'Silben', 'Zähle'], [
        [V('Quiet morning light'), '5', 'Qui-et mor-ning light = 5'],
        [V('a small bird sings on the fence'), '7', 'a small bird sings on the fence = 7'],
        [V('the garden wakes up'), '5', 'the gar-den wakes up = 5']
      ])}
      <p>Tipps: Klatsche die Silben mit. Verwende <b>konkrete Bilder</b> (<i>sound, colour, movement</i>) statt Erklärungen. Ein Haiku braucht <b>keinen Reim</b>. Gute Themen sind Tiere: <i>the cat, the river, the cold wind</i>. <b>Aussprache:</b> Beim Zählen der Silben hilft die Betonung: <i>ˈgarden</i> (2 Silben), <i>ˈbeautiful</i> (3 Silben).</p>` },
    { h: 'Argumente zu Tierrechten: ein kleines Gespräch', html: `
      <p>Beim Sprechen über Tierrechte bleibst du <b>sachlich und respektvoll</b>. Mit diesen Satzteilen formulierst du <b>Für und Wider</b>:</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Dafür', V('Animals should have rights because …') + ' · ' + V('They can feel pain, so …')],
        ['Dagegen / Einwand', V('On the other hand, …') + ' · ' + V('However, some people argue that …')],
        ['Kompromiss', V('Maybe we could …') + ' · ' + V('We should at least …')],
        ['Eigene Erfahrung', V('When I was little, I used to …') + ' · ' + V('We used to have a …')]
      ])}
      <p>Mini-Dialog (erfunden): <i>– Did you use to go to the circus? – Yes, I did, when I was little. But I wouldn’t go now. – Why not? – I think wild animals shouldn’t perform in a circus. – I see your point, but some circuses don’t use animals anymore.</i></p>` }
  ],
  merke: `<ul>
    <li><b>used to + Grundform</b> = früher (heute nicht mehr): <i>I used to have a hamster.</i></li>
    <li><b>Verneinung und Frage:</b> <i>didn’t <b>use</b> to</i>, <i>Did you <b>use</b> to …?</i> (kein -d).</li>
    <li>Nicht für einmalige Ereignisse oder genaue Zeiten (<i>I went to Rome last year.</i>).</li>
    <li><i>be used to + -ing</i> = gewohnt sein ≠ <i>used to</i> = früher.</li>
    <li><b>Haiku:</b> drei Zeilen, 5 – 7 – 5 Silben, kein Reim, ein Augenblick in der Natur.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I didn’t used to like cats.')}</s> → ${E('I didn’t use to like cats.')} · <s>${E('Did you used to have a pet?')}</s> → ${E('Did you use to have a pet?')} · <s>${E('I use to play football when I was ten.')}</s> → ${E('I used to play football when I was ten.')} · <s>${E('We used to go to Rome last year.')}</s> → ${E('We went to Rome last year.')} · <s>${E('I’m used to get up early.')}</s> → ${E('I’m used to getting up early.')}</p>`,
  eltern: `<ul>
    <li><b>used to</b> entspricht dem deutschen „früher“ + Präteritum („Früher hatte ich einen Hund“). Auffällig: In <b>Fragen und Verneinung</b> heißt es <i>use to</i> (ohne d).</li>
    <li>Fragen Sie Ihr Kind: „What did you use to do when you were five?“ Es kann mit <i>I used to …</i> antworten. Sprechen Sie darüber, wie sich vieles geändert hat.</li>
    <li>Das Thema <b>Tierrechte</b> ist vielseitig: Es gibt unterschiedliche Meinungen in der Familie. Das Kapitel bleibt sachlich, schreibt keine Haltung vor und übt <b>Argumentieren</b>. Das erwähnte Gedicht von Benjamin Zephaniah wird nicht abgedruckt; interessierte Familien finden es in Bibliotheken.</li>
    <li>Ein <b>Haiku</b> ist eine schöne kreative Aufgabe: Klatschen Sie die Silben gemeinsam, 5 – 7 – 5.</li></ul>`,
  karten: [
    ['used to', 'früher (Gewohnheit)'], ['I used to have a hamster.', 'Früher hatte ich einen Hamster.'], ['I didn’t use to like cats.', 'Früher mochte ich keine Katzen.'], ['Did you use to have a pet?', 'Hattest du früher ein Haustier?'],
    ['be used to', 'gewohnt sein'], ['animal rights', 'Tierrechte'], ['animal welfare', 'Tierschutz'], ['cruelty', 'Grausamkeit'], ['farm animals', 'Nutztiere'], ['wild animals', 'Wildtiere'], ['endangered species', 'gefährdete Arten'],
    ['free-range', 'Freilandhaltung'], ['organic', 'biologisch'], ['vegan', 'vegan'], ['habitat', 'Lebensraum'], ['extinct', 'ausgestorben'], ['nature reserve', 'Naturschutzgebiet'], ['poem', 'Gedicht'], ['haiku', 'Haiku'],
    ['syllable', 'Silbe'], ['rhyme', 'Reim'], ['message', 'Botschaft'], ['On the other hand, …', 'Andererseits …'], ['I see your point.', 'Ich verstehe deinen Standpunkt.']
  ],
  pool: [
    A('Wie sagst du „Früher hatte ich einen Hamster“?', ['I used to have a hamster.', 'I use to have a hamster.', 'I was used to have a hamster.', 'I used have a hamster.'], 0, 'used to + Grundform.'),
    A('Welcher Satz ist richtig?', ['I didn’t use to like cats.', 'I didn’t used to like cats.', 'I don’t used to like cats.', 'I not used to like cats.'], 0, 'didn’t use to.'),
    A('Welche Frage ist richtig?', ['Did you use to have a pet?', 'Did you used to have a pet?', 'Do you used to have a pet?', 'Used you to have a pet?'], 0, 'Did you use to …?'),
    A('Welcher Satz ist richtig?', ['We used to live in the country.', 'We use to live in the country.', 'We are used to live in the country.', 'We were use to live in the country.'], 0, 'used to.'),
    A('Was bedeutet „I’m used to getting up early“?', ['Ich bin es gewohnt, früh aufzustehen.', 'Früher stand ich früh auf.', 'Ich benutze es, früh aufzustehen.', 'Ich muss früh aufstehen.'], 0, 'be used to + -ing = gewohnt sein.'),
    A('Welcher Satz ist falsch?', ['We used to go to Rome last year.', 'We used to go to Rome every summer.', 'We went to Rome last year.', 'We didn’t use to go to Rome.'], 0, 'Einmaliges Ereignis mit Zeit → Past Simple.'),
    A('Was bedeutet „animal welfare“?', ['Tierschutz', 'Tierrechte', 'Tierfutter', 'Tierarzt'], 0, 'welfare = Wohlergehen.'),
    A('Was bedeutet „endangered species“?', ['gefährdete Arten', 'ausgestorbene Tiere', 'wilde Tiere', 'Haustiere'], 0, 'endangered = gefährdet.'),
    A('Was bedeutet „extinct“?', ['ausgestorben', 'gefährdet', 'wild', 'selten'], 0, 'extinct = ausgestorben.'),
    A('Was bedeutet „free-range“?', ['Freilandhaltung', 'Käfighaltung', 'Bio-Siegel', 'Streunen'], 0, 'free-range = Freilandhaltung.'),
    A('Wie viele Silben hat ein Haiku in den drei Zeilen?', ['5 – 7 – 5', '7 – 5 – 7', '5 – 5 – 5', '3 – 5 – 3'], 0, '5 – 7 – 5.'),
    A('Wie viele Zeilen hat ein Haiku?', ['drei', 'zwei', 'vier', 'fünf'], 0, 'Drei Zeilen.'),
    A('Wie sagst du „Andererseits …“?', ['On the other hand, …', 'On the other side, …', 'At the other hand, …', 'By the other hand, …'], 0, 'On the other hand.'),
    A('Wie reagierst du höflich auf eine andere Meinung?', ['I see your point, but …', 'You are wrong.', 'That’s stupid.', 'I don’t listen.'], 0, 'höflich.'),
    A('Was bedeutet „rhyme“?', ['Reim', 'Silbe', 'Rhythmus', 'Zeile'], 0, 'rhyme = Reim.'),
    Z('used to oder Past Simple?', ['used to (Gewohnheit früher)', 'Past Simple (einmalig)'], [['I used to play with dolls.', 0], ['I played football yesterday.', 1], ['We used to live in Linz.', 0], ['We moved here in 2020.', 1], ['She used to be shy.', 0], ['She won the race last week.', 1]], 'Gewohnheit vs. einmaliges Ereignis.'),
    Z('Welche Form passt: didn’t use oder didn’t used?', ['richtig', 'falsch'], [['I didn’t use to like fish.', 0], ['I didn’t used to like fish.', 1], ['Did you use to swim?', 0], ['Did you used to swim?', 1]], 'didn’t use / Did … use.'),
    Z('Tierrechte: Argument dafür oder dagegen?', ['dafür', 'dagegen'], [['Animals can feel pain.', 0], ['Animals should live free from cruelty.', 0], ['Some farmers depend on animals for their work.', 1], ['Pets are expensive.', 1]], 'Argumente.'),
    Z('Tiere: Haustier, Nutztier oder Wildtier?', ['Haustier', 'Nutztier', 'Wildtier'], [['cat', 0], ['hamster', 0], ['cow', 1], ['sheep', 1], ['fox', 2], ['deer', 2]], 'pets / farm animals / wild animals.'),
    L('I ___ to have a hamster. (früher)', ['used'], 'used to.', 'Setze die richtige Form ein.'),
    L('We didn’t ___ to like fish. (use)', ['use'], 'didn’t use to.', 'Setze die richtige Form ein.'),
    L('Did you ___ to have a pet? (use)', ['use'], 'Did you use to.', 'Setze die richtige Form ein.'),
    L('She used to ___ shy. (sein)', ['be'], 'used to be.', 'Setze die Grundform ein.'),
    L('People used to ___ wild animals for food. (jagen)', ['hunt'], 'used to hunt.', 'Setze die Grundform ein.'),
    L('I’m used to ___ up early. (get)', ['getting'], 'be used to + -ing.', 'Setze die -ing-Form ein.'),
    L('Many animals are ___ because their habitat is gone. (ausgestorben)', ['extinct'], 'extinct.', 'Setze das fehlende Wort ein.'),
    L('Animals can feel ___. (Schmerz)', ['pain'], 'pain.', 'Setze das fehlende Wort ein.'),
    L('A ___ is a short Japanese poem with three lines.', ['haiku'], 'haiku.', 'Setze das fehlende Wort ein.'),
    L('A haiku has 5 – 7 – 5 ___. (Silben)', ['syllables'], 'syllables.', 'Setze das fehlende Wort ein.'),
    L('On the other ___, some people disagree. (Hand)', ['hand'], 'on the other hand.', 'Setze das fehlende Wort ein.'),
    L('I see your ___, but I think differently. (Standpunkt)', ['point'], 'I see your point.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Wörter an, die zu „früher“ passen.', 'I *used* *to* have a hamster and we *used* *to* live in the country but now we live in town', 'used to.'),
    K('Klicke alle Tiere an.', 'The *cow* and the *sheep* live on the farm and the *fox* and the *deer* live in the wild', 'cow, sheep, fox, deer.'),
    K('Klicke alle Wörter an, die zu Tierrechten passen.', 'Animal *rights* and *welfare* mean we should protect *habitat* and stop *cruelty*', 'rights, welfare, habitat, cruelty.'),
    K('Klicke alle Wörter an, die zu einem Gedicht gehören.', 'A *poem* can have a *rhyme* and a *message* and every line has *syllables*', 'poem, rhyme, message, syllables.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'used', 'to', 'have', 'a', 'hamster'], 'I used to have a hamster.', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'didn’t', 'use', 'to', 'live', 'here'], 'We didn’t use to live here.', true),
    S('Ordne die Wörter zu einer Frage.', ['Did', 'you', 'use', 'to', 'have', 'a', 'pet'], 'Did you use to have a pet?', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'see', 'your', 'point', 'but', 'they', 'disagree'], 'We see your point but they disagree.', true),
    H('When I was little, I used to have a goldfish. Now I’ve got a dog.', 'Was hatte die Person früher?', ['einen Goldfisch', 'einen Hund', 'eine Katze', 'einen Hamster'], 0, 'goldfish.'),
    H('Did you use to go to the circus? – Yes, I did, but I wouldn’t go now. I think wild animals shouldn’t perform.', 'Warum würde die Person heute nicht mehr gehen?', ['Wildtiere sollten nicht auftreten.', 'Zirkus ist zu teuer.', 'Zirkus ist langweilig.', 'Sie hat keine Zeit.'], 0, 'wild animals shouldn’t perform.'),
    H('Quiet morning light. A small bird sings on the fence. The garden wakes up.', 'Was beschreibt dieses Gedicht?', ['einen Morgen im Garten', 'eine Nacht im Wald', 'einen Tag am Meer', 'einen Winter in der Stadt'], 0, 'morning in the garden.'),
    D('I used to have a hamster.', ['I used to have a hamster.'], 'Früher hatte ich einen Hamster.'),
    D('Did you use to have a pet?', ['Did you use to have a pet?'], 'Hattest du früher ein Haustier?'),
    D('I see your point, but I disagree.', ['I see your point, but I disagree.', 'I see your point but I disagree.'], 'Ich verstehe deinen Standpunkt, aber ich sehe es anders.')
  ]
});
