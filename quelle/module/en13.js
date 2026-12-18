/* Kapitel 13: What’s the time? (Uhrzeit, Present Progressive, Freizeit). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en13'), {
  inhalt: [
    { h: 'Die Uhrzeit', html: `
      <p>Frage: ${V('What’s the time?')} oder ${V('What time is it?')} · Antwort: ${V('It’s seven o’clock.')} Wenn du eine Veranstaltung meinst: ${V('What time does school start?')} – ${V('At eight.')}</p>
      ${tab(['Uhr', 'So sagst du es', 'Hinweis'], [
        ['7:00', V('It’s seven o’clock.'), 'volle Stunde: o’clock'], ['7:05', V('It’s five past seven.'), 'past = nach'], ['7:15', V('It’s quarter past seven.'), 'Viertel nach'],
        ['7:30', V('It’s half past seven.'), '<b>half past</b> = halb nach (7:30!)'], ['7:45', V('It’s quarter to eight.'), 'to = vor, Viertel vor'], ['7:50', V('It’s ten to eight.'), 'zehn vor acht']
      ])}
      <p><b>Achtung:</b> Deutsch „halb sieben“ ist 6:30, im Englischen sagst du <b>half past six</b>. <i>Half seven</i> gibt es im britischen Alltag auch, es heißt dort 7:30 – verwechsle es nicht mit dem deutschen „halb sieben“. Digital sagst du die Ziffern: <i>seven thirty</i> (7:30), <i>six forty-five</i>.</p>` },
    { h: 'Present Progressive: Was passiert gerade?', html: `
      <p>Mit dem <b>Present Progressive</b> sagst du, was <b>gerade jetzt</b> passiert. Du brauchst <b>am / is / are + Verb mit -ing</b>.</p>
      ${tab(['Person', 'be', 'Beispiel'], [
        [E('I'), E('am'), V('I’m reading a book.')], [E('he / she / it'), E('is'), V('She’s playing the guitar.')], [E('you / we / they'), E('are'), V('They’re watching TV.')]
      ])}
      ${tab(['', 'Beispiel'], [
        ['Verneinung', V('I’m not sleeping.') + ' · ' + V('He isn’t listening.') + ' · ' + V('We aren’t working.')],
        ['Frage', V('Are you reading?') + ' · ' + V('What is she doing?') + ' · ' + V('Where are they going?')],
        ['Kurzantwort', V('Yes, I am.') + ' · ' + V('No, she isn’t.')]
      ])}
      <p>Signalwörter: <b>now, at the moment, today, look!, listen!</b> – ${V('Look! It’s raining.')}</p>` },
    { h: 'Die Schreibung der -ing-Form', html: `
      ${tab(['Regel', 'Beispiel'], [
        ['meistens <b>+ ing</b>', V('play → playing') + ' · ' + V('read → reading') + ' · ' + V('watch → watching')],
        ['Verb endet auf stummes <b>e</b>: e fällt weg', V('write → writing') + ' · ' + V('make → making') + ' · ' + V('dance → dancing')],
        ['<b>kurzer Vokal + ein Konsonant</b>: Konsonant verdoppeln', V('run → running') + ' · ' + V('swim → swimming') + ' · ' + V('sit → sitting')],
        ['Verb endet auf <b>ie</b>: ie → y', V('lie → lying')]
      ])}` },
    { h: 'Present Simple oder Present Progressive?', html: `
      ${tab(['Present Simple', 'Present Progressive'], [
        ['<b>Gewohnheit</b>: ' + V('I play football on Mondays.'), '<b>jetzt gerade</b>: ' + V('I’m playing football now.')],
        ['<b>Tatsache</b>: ' + V('She lives in Graz.'), '<b>vorübergehend</b>: ' + V('She’s staying with friends.')]
      ])}
      <p>Einige Verben stehen <b>nicht</b> im Progressive, weil sie einen Zustand beschreiben: <b>like, love, want, know, have (got)</b>. Man sagt <i>I like pizza</i>, nicht <s>I’m liking pizza</s>.</p>` }
  ],
  merke: `<ul>
    <li>Uhrzeit: <b>five past seven</b>, <b>quarter past</b>, <b>half past</b> (= 30 Minuten nach!), <b>quarter to eight</b>, <b>ten to eight</b>.</li>
    <li>Present Progressive: <b>am / is / are + Verb-ing</b>: was <b>jetzt</b> passiert. <i>I’m reading.</i></li>
    <li>-ing: <b>write → writing</b> (e weg), <b>run → running</b> (Konsonant doppelt), <b>lie → lying</b>.</li>
    <li>Nicht im Progressive: <b>like, love, want, know, have</b>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I read now.')}</s> (jetzt gerade) → ${E('I’m reading now.')} · <s>${E('I am play football.')}</s> → ${E('I am playing football.')} · <s>${E('She is read.')}</s> → ${E('She is reading.')} · <s>${E('I’m liking pizza.')}</s> → ${E('I like pizza.')} · <s>${E('It’s half seven.')}</s> für „halb sieben“ (6:30) → ${E('It’s half past six.')}</p>`,
  eltern: `<ul>
    <li>Der häufigste Uhrzeit-Fehler: „halb sieben“ wörtlich als „half seven“ übersetzen. Im Englischen sagt man <b>half past six</b>.</li>
    <li>Das Present Progressive ist gut zu üben, wenn Sie gemeinsam etwas tun: Das Kind kommentiert (<i>Mum is cooking. Dad is reading the paper.</i>).</li>
    <li>Wichtig: Im Deutschen sagt man „Ich lese“ für beides (immer und gerade); im Englischen müssen die zwei Zeiten unterschieden werden.</li></ul>`,
  karten: [
    ['What’s the time?', 'Wie spät ist es?'], ['It’s seven o’clock.', 'Es ist sieben Uhr.'], ['quarter past eight', 'Viertel nach acht'], ['half past six', 'halb sieben (6:30)'], ['quarter to nine', 'Viertel vor neun'],
    ['ten to five', 'zehn vor fünf'], ['I’m reading a book.', 'Ich lese gerade ein Buch.'], ['She’s playing the guitar.', 'Sie spielt gerade Gitarre.'], ['What are you doing?', 'Was machst du gerade?'],
    ['They’re watching TV.', 'Sie schauen gerade fern.'], ['running, swimming', 'laufend, schwimmend'], ['now', 'jetzt'], ['at the moment', 'im Moment'], ['Look! It’s raining.', 'Schau! Es regnet.']
  ],
  pool: [
    A('Wie sagst du 7:30?', ['half past seven', 'half seven past', 'seven half', 'thirty to seven'], 0, 'half past seven = 7:30.'),
    A('Wie sagst du 8:45?', ['quarter to nine', 'quarter past eight', 'forty-five to eight', 'quarter nine'], 0, 'quarter to nine = Viertel vor neun.'),
    A('Wie sagst du „halb sieben“ (6:30)?', ['half past six', 'half seven', 'half to seven', 'six half'], 0, 'Deutsch „halb sieben“ = half past six.'),
    A('Welche Form passt: „I ___ a book now.“', ['am reading', 'read', 'reads', 'is reading'], 0, 'jetzt gerade: Present Progressive.'),
    A('Welche Form passt: „She ___ to music.“ (gerade jetzt)', ['is listening', 'listens', 'listen', 'are listening'], 0, 'she → is + -ing.'),
    A('Wie heißt „write“ mit -ing?', ['writing', 'writeing', 'writting', 'wirting'], 0, 'Das stumme e fällt weg: writing.'),
    A('Wie heißt „run“ mit -ing?', ['running', 'runing', 'runeing', 'runnning'], 0, 'Kurzer Vokal + ein Konsonant: n wird doppelt.'),
    A('Welcher Satz ist richtig?', ['I like pizza.', 'I’m liking pizza.', 'I am like pizza.', 'I liking pizza.'], 0, 'like steht nicht im Progressive.'),
    Z('Ordne zu: Present Simple oder Present Progressive?', ['Present Simple (immer)', 'Present Progressive (jetzt)'], [['I go to school at eight.', 0], ['I’m going to the shop now.', 1], ['She always reads in bed.', 0], ['Look! She’s reading.', 1], ['He plays football on Saturdays.', 0], ['He’s playing football at the moment.', 1]], 'always, on Saturdays → Simple; now, at the moment, look! → Progressive.'),
    Z('Ordne zu: Wie wird die -ing-Form gebildet?', ['+ ing', 'e weg + ing', 'Konsonant doppelt + ing'], [['play', 0], ['make', 1], ['run', 2], ['read', 0], ['dance', 1], ['swim', 2]], 'play, read → +ing; make, dance → e weg; run, swim → doppelt.'),
    L('It’s ___ past four. (4:30)', ['half'], 'half past four = 4:30.', 'Setze das fehlende Wort ein.'),
    L('It’s quarter ___ ten. (9:45)', ['to'], 'quarter to ten = 9:45.', 'Setze das fehlende Wort ein.'),
    L('I ___ watching TV now.', ['am', '’m'], 'I am watching: Progressive.', 'Setze die richtige Form von „be“ ein.'),
    L('They ___ playing in the garden.', ['are', '’re'], 'they are playing.', 'Setze die richtige Form von „be“ ein.'),
    L('She is ___ a letter. (write)', ['writing'], 'write → writing.', 'Setze die richtige Form ein.'),
    L('We are ___ in the lake. (swim)', ['swimming'], 'swim → swimming (m doppelt).', 'Setze die richtige Form ein.'),
    L('What ___ you doing? – I’m doing my homework.', ['are'], 'Frage: What are you doing?', 'Setze die richtige Form von „be“ ein.'),
    K('Klicke alle Signalwörter für das Present Progressive an.', 'Look! She is dancing *now* and at the *moment* *listen*', 'now, at the moment, listen und look sind Signalwörter für „gerade jetzt“.'),
    K('Klicke alle Verben mit -ing an.', 'My brother is *running* and my sister is *reading* but my parents are *cooking*', 'running, reading, cooking sind -ing-Formen.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'is', 'playing', 'the', 'guitar', 'now'], 'She is playing the guitar now.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'are', 'you', 'doing', 'at', 'the', 'moment'], 'What are you doing at the moment?', true),
    H('It’s half past seven. School starts at eight.', 'Du hörst zwei Sätze. Wie spät ist es?', ['7:30', '6:30', '8:30', '7:45'], 0, 'half past seven = 7:30.'),
    H('Look! The children are running in the park.', 'Du hörst einen Satz. Was machen die Kinder gerade?', ['Sie laufen.', 'Sie schwimmen.', 'Sie schlafen.', 'Sie lesen.'], 0, 'running = laufen.'),
    D('What are you doing?', ['What are you doing?', 'What’re you doing?'], 'What are you doing? = Was machst du gerade?'),
    D('It’s quarter past eight.', ['It’s quarter past eight.', 'It is quarter past eight.'], 'It’s quarter past eight. = Es ist Viertel nach acht.')
  ]
});
