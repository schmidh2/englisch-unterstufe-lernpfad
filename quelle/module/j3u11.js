/* More! 3, Unit 11: The Golden State (Present Perfect Continuous, Kalifornien, Postkarte). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u11'), {
  kurz: 'Über Kalifornien und die USA sprechen, das Present Perfect Continuous (have been + -ing) bilden und eine Postkarte schreiben.',
  voraus: ['j3u7', 'j3u8'],
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Present Perfect Continuous: have / has been + -ing', html: `
      <p>Das <b>Present Perfect Continuous</b> betont, dass eine Handlung <b>bis jetzt andauert</b> oder <b>gerade erst aufgehört hat</b>: <i>I have been waiting for an hour.</i> Du bildest es mit <b>have / has been + -ing</b>.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('I have been waiting for an hour.') + '<br>' + V('She has been learning English since 2022.'), 'Ich warte seit einer Stunde. Sie lernt seit 2022 Englisch.'],
        ['Verneinung', V('We haven’t been sleeping well.') + '<br>' + V('He hasn’t been working.'), 'Wir schlafen nicht gut. Er arbeitet nicht.'],
        ['Frage', V('How long have you been waiting?') + '<br>' + V('Has it been raining?'), 'Wie lange wartest du schon? Hat es geregnet?'],
        ['Kurzantwort', V('Yes, I have. / No, I haven’t.'), 'Ja. / Nein.']
      ])}
      <p><b>Wann Present Perfect Continuous, wann Present Perfect?</b> Das <b>Continuous</b> betont die <b>Dauer</b> (<i>I’ve been reading for two hours.</i>). Das einfache <b>Present Perfect</b> betont das <b>Ergebnis</b> (<i>I’ve read three chapters.</i>). Mit <b>for</b> und <b>since</b> funktionieren beide, mit <b>How long?</b> meist das Continuous. Zustandsverben (<i>know, like, be</i>) stehen nicht im Continuous: <i>I’ve known her for years.</i></p>` },
    { h: 'Kalifornien: The Golden State', html: `
      <p><b>Kalifornien</b> (<i>California</i>) ist ein Bundesstaat im Westen der <b>USA</b>. Sein Spitzname ist „<b>The Golden State</b>“. Einige Fakten (allgemein, vereinfacht):</p>
      ${tab(['Thema', 'Fakten'], [
        ['Lage', V('California is on the west coast of the USA.') + ' · ' + V('It is next to the Pacific Ocean.')],
        ['Städte', V('Los Angeles') + ' · ' + V('San Francisco') + ' · ' + V('San Diego') + ' · ' + V('Sacramento') + ' (Hauptstadt)'],
        ['Sehenswürdigkeiten', V('the Golden Gate Bridge') + ' · ' + V('Hollywood') + ' · ' + V('Yosemite National Park') + ' · ' + V('Disneyland')],
        ['Natur und Klima', V('beaches') + ' · ' + V('deserts') + ' · ' + V('mountains') + ' · ' + V('giant redwood trees') + ' · ' + V('a sunny climate')],
        ['Wirtschaft', V('film industry') + ' · ' + V('technology') + ' · ' + V('Silicon Valley') + ' · ' + V('farming (fruit, nuts, wine)')]
      ])}
      <p>Mit Present Perfect Continuous kannst du über Reisen sprechen: <i>We have been travelling through California for two weeks. We’ve been staying in small hotels, and we’ve been eating lots of fresh fruit.</i> Fragen für Reisen: <i>How long have you been travelling? What have you been doing?</i></p>` },
    { h: 'Die USA: ein Überblick', html: `
      <p>Die <b>USA</b> (<i>the United States of America</i>) haben <b>50 Bundesstaaten</b> und die Hauptstadt <b>Washington, D.C.</b>. Englisch ist die Hauptsprache, aber es wird auch Spanisch und viele weitere Sprachen gesprochen. Wörter:</p>
      ${tab(['English', 'Deutsch'], [
        [V('state') + ' · ' + V('coast') + ' · ' + V('desert') + ' · ' + V('canyon') + ' · ' + V('national park') + ' · ' + V('skyscraper'), 'Bundesstaat · Küste · Wüste · Schlucht · Nationalpark · Wolkenkratzer'],
        [V('road trip') + ' · ' + V('highway') + ' · ' + V('rental car') + ' · ' + V('motel') + ' · ' + V('diner'), 'Autoreise · Autobahn · Mietwagen · Motel · Restaurant im US-Stil'],
        [V('sunny') + ' · ' + V('hot') + ' · ' + V('dry') + ' · ' + V('foggy') + ' · ' + V('earthquake'), 'sonnig · heiß · trocken · neblig · Erdbeben'],
        [V('Wow!') + ' · ' + V('Awesome!') + ' · ' + V('I’m having a great time.') + ' · ' + V('The weather is fantastic.'), 'Wow! · Großartig! · Ich habe eine tolle Zeit. · Das Wetter ist fantastisch.']
      ])}
      <p><b>Wichtig:</b> Im amerikanischen Englisch gibt es manche Unterschiede: <i>truck</i> (statt <i>lorry</i>), <i>apartment</i> (statt <i>flat</i>), <i>vacation</i> (statt <i>holiday</i>), <i>color</i> (statt <i>colour</i>). Beide Varianten sind richtig; in der Schule lernst du meist das britische Englisch.</p>` },
    { h: 'Eine Postkarte schreiben', html: `
      <p>Eine <b>Postkarte</b> hat wenig Platz, deshalb schreibst du <b>kurz</b>: Wo bist du? Wie ist das Wetter? Was machst du? Wie gefällt es dir? Typisch ist das <b>Present Perfect Continuous</b> und das <b>Present Continuous</b>.</p>
      <p>Muster (erfunden):</p>
      <p><i>Dear Granny and Grandad,<br>Greetings from sunny California! We’re having a fantastic time. We’ve been travelling for a week now, and we’ve already seen the Golden Gate Bridge and the beach in San Diego. Today we’re visiting Yosemite National Park. The weather is hot and sunny, and the food is delicious. See you soon!<br>Love, Lukas</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Anrede', V('Dear …,') + ' · ' + V('Hi …,')],
        ['Einstieg', V('Greetings from …!') + ' · ' + V('Hello from …!')],
        ['Berichten', V('We’re having a great time.') + ' · ' + V('We’ve been …-ing for … days.') + ' · ' + V('Today we’re …-ing.')],
        ['Schluss', V('See you soon!') + ' · ' + V('Wish you were here!') + ' · ' + V('Love, …')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>Present Perfect Continuous = have / has been + -ing</b>: Handlung dauert bis jetzt an oder ist eben zu Ende.</li>
    <li>Betont <b>Dauer</b> (<i>I’ve been reading for two hours</i>); das einfache Present Perfect betont das <b>Ergebnis</b> (<i>I’ve read three chapters</i>).</li>
    <li>Kein Continuous bei Zustandsverben (<i>know, like, be</i>).</li>
    <li>Kalifornien: <i>The Golden State</i>, Pazifik, San Francisco, Los Angeles, Yosemite.</li>
    <li>Postkarte: kurz – Anrede, Greetings from …, Wetter, Erlebnisse, Gruß.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I have been wait for an hour.')}</s> → ${E('I have been waiting for an hour.')} · <s>${E('She has been knowing him for years.')}</s> → ${E('She has known him for years.')} · <s>${E('I’m waiting here for an hour.')}</s> → ${E('I’ve been waiting here for an hour.')} · <s>${E('How long are you waiting?')}</s> → ${E('How long have you been waiting?')} · <s>${E('She has been playing since two hours.')}</s> → ${E('She has been playing for two hours.')}</p>`,
  eltern: `<ul>
    <li>Im Deutschen sagen wir „Ich warte seit einer Stunde“ (Präsens). Im Englischen steht dafür das <b>Present Perfect Continuous</b> (<i>I’ve been waiting for an hour</i>). Das ist eine der häufigen Stolperfallen.</li>
    <li>Die Zeitform ist in der 3. Klasse neu und sehr anspruchsvoll. Planen Sie mehr Zeit zum Üben ein und nutzen Sie die Beispiele zum Nachsprechen (🔊).</li>
    <li>Die Fakten über Kalifornien sind grob und allgemein gehalten. Für genaue Informationen verwenden Sie bitte einen Atlas oder ein Lexikon.</li>
    <li>Die Postkarte ist ein schönes Schreibprojekt: Lassen Sie Ihr Kind aus dem nächsten Urlaub eine echte Postkarte (oder eine gezeichnete) schreiben.</li></ul>`,
  karten: [
    ['California', 'Kalifornien'], ['the Golden State', 'der Goldene Staat'], ['coast', 'Küste'], ['desert', 'Wüste'], ['canyon', 'Schlucht'], ['national park', 'Nationalpark'], ['skyscraper', 'Wolkenkratzer'],
    ['road trip', 'Autoreise'], ['highway', 'Autobahn'], ['earthquake', 'Erdbeben'], ['film industry', 'Filmindustrie'], ['sunny · foggy', 'sonnig · neblig'], ['have been waiting', 'warte schon'],
    ['How long have you been waiting?', 'Wie lange wartest du schon?'], ['I’ve been learning English for a year.', 'Ich lerne seit einem Jahr Englisch.'], ['Greetings from …!', 'Grüße aus …!'], ['I’m having a great time.', 'Ich habe eine tolle Zeit.'],
    ['Wish you were here!', 'Wärst du doch hier!'], ['See you soon!', 'Bis bald!'], ['Dear Granny, …', 'Liebe Oma, …'], ['awesome', 'großartig'], ['delicious', 'köstlich'], ['already', 'schon'], ['vacation (US)', 'Urlaub (amerikanisch)']
  ],
  pool: [
    A('Wie bildest du das Present Perfect Continuous?', ['have / has been + -ing', 'was / were + -ing', 'have / has + Participle', 'will be + -ing'], 0, 'have been + -ing.'),
    A('Welcher Satz ist richtig?', ['I have been waiting for an hour.', 'I have been wait for an hour.', 'I am waiting for an hour.', 'I have waiting for an hour.'], 0, 'have been waiting.'),
    A('Welcher Satz ist richtig?', ['How long have you been waiting?', 'How long are you waiting?', 'How long do you waiting?', 'How long did you been waiting?'], 0, 'How long have you been …?'),
    A('Welcher Satz ist richtig?', ['She has known him for years.', 'She has been knowing him for years.', 'She is knowing him for years.', 'She knows him since years.'], 0, 'Zustandsverb.'),
    A('Welcher Satz ist richtig?', ['She has been playing for two hours.', 'She has been playing since two hours.', 'She played for two hours now.', 'She is playing since two hours.'], 0, 'for + Dauer.'),
    A('Welcher Satz betont das Ergebnis?', ['I’ve read three chapters.', 'I’ve been reading for hours.', 'I’m reading now.', 'I read yesterday.'], 0, 'Ergebnis: Present Perfect.'),
    A('Welcher Satz betont die Dauer?', ['I’ve been reading for two hours.', 'I’ve read the book.', 'I read the book yesterday.', 'I will read the book.'], 0, 'Dauer: Continuous.'),
    A('Wie heißt der Spitzname von Kalifornien?', ['The Golden State', 'The Sunshine State', 'The Big Apple', 'The Lone Star State'], 0, 'Golden State.'),
    A('An welchem Ozean liegt Kalifornien?', ['Pazifik', 'Atlantik', 'Indischer Ozean', 'Nordsee'], 0, 'Pacific Ocean.'),
    A('Wie heißt die berühmte Brücke in San Francisco?', ['Golden Gate Bridge', 'Tower Bridge', 'Brooklyn Bridge', 'London Bridge'], 0, 'Golden Gate Bridge.'),
    A('Was bedeutet „road trip“?', ['Autoreise', 'Radtour', 'Zugfahrt', 'Wanderung'], 0, 'road trip.'),
    A('Was bedeutet „earthquake“?', ['Erdbeben', 'Sturm', 'Überschwemmung', 'Vulkanausbruch'], 0, 'earthquake.'),
    A('Wie beginnt eine Postkarte oft?', ['Greetings from California!', 'To whom it may concern', 'Dear Sir or Madam', 'In conclusion'], 0, 'Greetings from …'),
    A('Was gehört nicht auf eine Postkarte?', ['eine lange Argumentation', 'Wetter', 'Gruß', 'Ort'], 0, 'kurz!'),
    A('Wie heißt „Urlaub“ im amerikanischen Englisch?', ['vacation', 'holiday', 'trip', 'break'], 0, 'vacation (US).'),
    Z('Dauer oder Ergebnis?', ['Dauer (Continuous)', 'Ergebnis (Present Perfect)'], [['I’ve been waiting for an hour.', 0], ['I’ve found my keys.', 1], ['She’s been learning English since 2022.', 0], ['She’s learned 500 words.', 1], ['We’ve been walking all day.', 0], ['We’ve walked 20 kilometres.', 1]], 'Dauer / Ergebnis.'),
    Z('for oder since?', ['for', 'since'], [['an hour', 0], ['three days', 0], ['a long time', 0], ['Monday', 1], ['2022', 1], ['last summer', 1]], 'for / since.'),
    Z('In Kalifornien: Ort oder Natur?', ['Stadt oder Ort', 'Natur'], [['San Francisco', 0], ['Hollywood', 0], ['Los Angeles', 0], ['desert', 1], ['redwood trees', 1], ['beaches', 1]], 'Ort / Natur.'),
    Z('Brauche ich Continuous?', ['mit Continuous möglich', 'kein Continuous'], [['wait', 0], ['learn', 0], ['play', 0], ['know', 1], ['like', 1], ['be', 1]], 'Zustandsverben.'),
    L('I have ___ waiting for an hour. (been)', ['been'], 'have been waiting.', 'Setze das fehlende Wort ein.'),
    L('She has been ___ since 2022. (learn, -ing)', ['learning'], 'been learning.', 'Setze die -ing-Form ein.'),
    L('How long have you been ___ ? (wait, -ing)', ['waiting'], 'been waiting.', 'Setze die -ing-Form ein.'),
    L('We haven’t ___ sleeping well. (been)', ['been'], 'haven’t been sleeping.', 'Setze das fehlende Wort ein.'),
    L('He ___ been working since eight. (has)', ['has'], 'he → has.', 'Setze das fehlende Wort ein.'),
    L('It has been raining ___ two hours. (for)', ['for'], 'for + Dauer.', 'Setze for oder since ein.'),
    L('It has been raining ___ morning. (since)', ['since'], 'since + Zeitpunkt.', 'Setze for oder since ein.'),
    L('She has ___ him for years. (know)', ['known'], 'Zustandsverb: known.', 'Setze das Participle ein.'),
    L('Greetings ___ California! (aus)', ['from'], 'Greetings from.', 'Setze das fehlende Wort ein.'),
    L('We’re having a great ___. (Zeit)', ['time'], 'having a great time.', 'Setze das fehlende Wort ein.'),
    L('Wish you ___ here! (wärst)', ['were'], 'Wish you were here.', 'Setze das fehlende Wort ein.'),
    L('California is next to the ___ Ocean. (Pazifik)', ['Pacific'], 'Pacific.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Formen des Present Perfect Continuous an.', 'I *have* *been* waiting and she *has* *been* learning and we *haven’t* *been* sleeping', 'have been waiting, has been learning, haven’t been sleeping.'),
    K('Klicke alle Orte in Kalifornien an.', 'We saw *Hollywood* and *San* *Francisco* and *Yosemite* and the *Golden* *Gate* Bridge', 'Hollywood, San Francisco, Yosemite, Golden Gate.'),
    K('Klicke alle Naturwörter an.', 'California has *beaches* and *deserts* and *mountains* and *redwood* *trees*', 'beaches, deserts, mountains, redwood trees.'),
    K('Klicke alle Wörter an, die ein gutes Wetter zeigen.', 'It is *sunny* and *hot* and *dry* but not foggy or cold', 'sunny, hot, dry.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'have', 'been', 'waiting', 'for', 'an', 'hour'], 'I have been waiting for an hour.', true),
    S('Ordne die Wörter zu einer Frage.', ['How', 'long', 'have', 'you', 'been', 'waiting'], 'How long have you been waiting?', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'has', 'been', 'learning', 'English', 'since', '2022'], 'She has been learning English since 2022.', true),
    S('Ordne die Wörter zu einem Satz.', ['Greetings', 'from', 'sunny', 'California', 'we’re', 'having', 'fun'], 'Greetings from sunny California we’re having fun.', true),
    H('We have been travelling through California for two weeks. We’ve already seen the Golden Gate Bridge.', 'Wie lange reisen sie schon?', ['zwei Wochen', 'zwei Tage', 'zwei Monate', 'zwei Stunden'], 0, 'two weeks.'),
    H('Greetings from sunny California! Today we’re visiting Yosemite National Park. The weather is hot and sunny.', 'Was besuchen sie heute?', ['den Yosemite-Nationalpark', 'Hollywood', 'San Francisco', 'Disneyland'], 0, 'Yosemite.'),
    H('How long have you been waiting? – For an hour. – Oh, I’m sorry! The bus was late.', 'Wie lange wartet die Person?', ['eine Stunde', 'zehn Minuten', 'zwei Stunden', 'fünf Minuten'], 0, 'an hour.'),
    D('I have been waiting for an hour.', ['I have been waiting for an hour.', 'I’ve been waiting for an hour.'], 'Ich warte seit einer Stunde.'),
    D('Greetings from California!', ['Greetings from California!'], 'Grüße aus Kalifornien!'),
    D('Wish you were here!', ['Wish you were here!', 'Wish you were here'], 'Wärst du doch hier!')
  ]
});
