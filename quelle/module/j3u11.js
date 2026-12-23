/* Present Perfect Continuous, Schulgarten und Langzeitprojekte, Zwischenbericht. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u11'), {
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
    { h: 'Ein Projekt, das wächst: der Schulgarten', html: `
      <p>Lange Projekte passen gut zu dieser Zeitform, weil sie <b>angefangen haben und noch laufen</b>. Unser Beispiel ist ein erfundener Schulgarten an der (ebenfalls erfundenen) Fernhill School:</p>
      ${tab(['Thema', 'Sätze'], [
        ['Beginn', V('The garden club started in March.') + ' · ' + V('Twelve pupils have been working there since then.')],
        ['Arbeiten', V('They have been planting beans and sunflowers.') + ' · ' + V('They have been watering the plants every day.')],
        ['Probleme', V('Snails have been eating the lettuce.') + ' · ' + V('It hasn’t been raining enough.')],
        ['Ergebnis bis jetzt', V('They have picked four kilos of beans.') + ' · ' + V('They have built a small pond.')]
      ])}
      <p>Achte auf den Unterschied: Bei der <b>Arbeit</b> steht das Continuous, beim <b>Ergebnis</b> (vier Kilo, ein Teich) das einfache Present Perfect. Fragen an den Gartenclub: <i>How long have you been growing beans? What have you been doing this week?</i></p>` },
    { h: 'Wörter für Garten und Projekte', html: `
      ${tab(['English', 'Deutsch'], [
        [V('seed') + ' · ' + V('soil') + ' · ' + V('root') + ' · ' + V('leaf') + ' · ' + V('pond') + ' · ' + V('greenhouse'), 'Samen · Erde · Wurzel · Blatt · Teich · Gewächshaus'],
        [V('spade') + ' · ' + V('rake') + ' · ' + V('watering can') + ' · ' + V('wheelbarrow') + ' · ' + V('gloves'), 'Spaten · Rechen · Gießkanne · Schubkarre · Handschuhe'],
        [V('to plant') + ' · ' + V('to water') + ' · ' + V('to dig') + ' · ' + V('to grow') + ' · ' + V('to pick'), 'pflanzen · gießen · graben · wachsen, anbauen · pflücken'],
        [V('to make progress') + ' · ' + V('to give up') + ' · ' + V('patient') + ' · ' + V('proud'), 'Fortschritte machen · aufgeben · geduldig · stolz']
      ])}
      <p><b>Schreibung der -ing-Form:</b> <i>dig → digging</i>, <i>plan → planning</i> (Verdopplung), <i>make → making</i> (ohne e), <i>grow → growing</i>.</p>` },
    { h: 'Einen Zwischenbericht schreiben', html: `
      <p>Ein <b>Zwischenbericht</b> (<i>progress report</i>) sagt in wenigen Sätzen, <b>was schon lange läuft</b>, <b>was fertig ist</b> und <b>was als Nächstes kommt</b>. So übst du drei Zeiten auf einmal.</p>
      <p>Muster (erfunden):</p>
      <p><i>Garden club, week 9<br>We’ve been working in the garden for nine weeks now. This week we’ve been digging a new bed for the pumpkins. We’ve finished the pond, and two frogs have moved in! The snails have been eating our lettuce, so we’re looking for ideas. Next week we’re going to paint the shed. Come and help us!<br>Lukas and Amira</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Überschrift', V('Garden club, week 9') + ' · ' + V('News from our project')],
        ['Was läuft', V('We’ve been …-ing for … weeks.') + ' · ' + V('We’ve been …-ing since …')],
        ['Was fertig ist', V('We’ve finished …') + ' · ' + V('We’ve already built …')],
        ['Ausblick', V('Next week we’re going to …') + ' · ' + V('Come and help us!')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>Present Perfect Continuous = have / has been + -ing</b>: Handlung dauert bis jetzt an oder ist eben zu Ende.</li>
    <li>Betont <b>Dauer</b> (<i>I’ve been reading for two hours</i>); das einfache Present Perfect betont das <b>Ergebnis</b> (<i>I’ve read three chapters</i>).</li>
    <li>Kein Continuous bei Zustandsverben (<i>know, like, be</i>).</li>
    <li>Arbeit, die läuft: <i>We’ve been digging.</i> Fertiges Ergebnis: <i>We’ve built a pond.</i></li>
    <li>Zwischenbericht: Was läuft? Was ist fertig? Was kommt als Nächstes?</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I have been wait for an hour.')}</s> → ${E('I have been waiting for an hour.')} · <s>${E('She has been knowing him for years.')}</s> → ${E('She has known him for years.')} · <s>${E('I’m waiting here for an hour.')}</s> → ${E('I’ve been waiting here for an hour.')} · <s>${E('How long are you waiting?')}</s> → ${E('How long have you been waiting?')} · <s>${E('She has been playing since two hours.')}</s> → ${E('She has been playing for two hours.')}</p>`,
  eltern: `<ul>
    <li>Im Deutschen sagen wir „Ich warte seit einer Stunde“ (Präsens). Im Englischen steht dafür das <b>Present Perfect Continuous</b> (<i>I’ve been waiting for an hour</i>). Das ist eine der häufigen Stolperfallen.</li>
    <li>Die Zeitform ist in der 3. Klasse neu und sehr anspruchsvoll. Planen Sie mehr Zeit zum Üben ein und nutzen Sie die Beispiele zum Nachsprechen (🔊).</li>
    <li>Der Schulgarten, die Schule und alle Personen sind erfunden.</li>
    <li>Ein kleines Langzeitprojekt daheim (Kresse säen, ein Puzzle, ein Instrument üben) liefert echte Sätze: Lassen Sie Ihr Kind jede Woche einen Zwischenbericht mit drei Sätzen schreiben.</li></ul>`,
  karten: [
    ['seed', 'Samen'], ['soil', 'Erde'], ['root', 'Wurzel'], ['pond', 'Teich'], ['greenhouse', 'Gewächshaus'], ['spade', 'Spaten'], ['watering can', 'Gießkanne'],
    ['wheelbarrow', 'Schubkarre'], ['snail', 'Schnecke'], ['dig', 'graben'], ['grow', 'wachsen, anbauen'], ['pick', 'pflücken'], ['have been waiting', 'warte schon'],
    ['How long have you been waiting?', 'Wie lange wartest du schon?'], ['I’ve been learning English for a year.', 'Ich lerne seit einem Jahr Englisch.'], ['We’ve been digging all day.', 'Wir graben schon den ganzen Tag.'], ['We’ve built a pond.', 'Wir haben einen Teich gebaut.'],
    ['make progress', 'Fortschritte machen'], ['give up', 'aufgeben'], ['progress report', 'Zwischenbericht'], ['patient', 'geduldig'], ['proud', 'stolz'], ['already', 'schon'], ['Come and help us!', 'Komm und hilf uns!']
  ],
  pool: [
    A('Wie bildest du das Present Perfect Continuous?', ['have / has been + -ing', 'was / were + -ing', 'have / has + Participle', 'will be + -ing'], 0, 'have been + -ing.'),
    A('Welcher Satz ist richtig?', ['I have been waiting for an hour.', 'I have been wait for an hour.', 'I am waiting for an hour.', 'I have waiting for an hour.'], 0, 'have been waiting.'),
    A('Welcher Satz ist richtig?', ['How long have you been waiting?', 'How long are you waiting?', 'How long do you waiting?', 'How long did you been waiting?'], 0, 'How long have you been …?'),
    A('Welcher Satz ist richtig?', ['She has known him for years.', 'She has been knowing him for years.', 'She is knowing him for years.', 'She knows him since years.'], 0, 'Zustandsverb.'),
    A('Welcher Satz ist richtig?', ['She has been playing for two hours.', 'She has been playing since two hours.', 'She played for two hours now.', 'She is playing since two hours.'], 0, 'for + Dauer.'),
    A('Welcher Satz betont das Ergebnis?', ['I’ve read three chapters.', 'I’ve been reading for hours.', 'I’m reading now.', 'I read yesterday.'], 0, 'Ergebnis: Present Perfect.'),
    A('Welcher Satz betont die Dauer?', ['I’ve been reading for two hours.', 'I’ve read the book.', 'I read the book yesterday.', 'I will read the book.'], 0, 'Dauer: Continuous.'),
    A('Welcher Satz zeigt, dass die Arbeit noch läuft?', ['They have been planting beans since March.', 'They planted beans last March.', 'They have planted all the beans.', 'They will plant beans in March.'], 0, 'Seit März und noch immer: have been planting.'),
    A('Der Teich ist fertig. Welcher Satz passt?', ['We’ve built a pond.', 'We’ve been building a pond.', 'We’re building a pond.', 'We’ve been build a pond.'], 0, 'Fertiges Ergebnis: Present Perfect.'),
    A('Wie schreibt man die -ing-Form von „dig“?', ['digging', 'diging', 'digeing', 'digking'], 0, 'Kurzer Vokal: g verdoppeln.'),
    A('Was bedeutet „watering can“?', ['Gießkanne', 'Wasserhahn', 'Regentonne', 'Gartenschlauch'], 0, 'watering can = Gießkanne.'),
    A('Was bedeutet „soil“?', ['Erde', 'Samen', 'Wurzel', 'Blatt'], 0, 'soil = Erde.'),
    A('Womit beginnt ein Zwischenbericht gut?', ['We’ve been working on our project for nine weeks.', 'To whom it may concern, I am writing to complain.', 'Once upon a time', 'Yours faithfully'], 0, 'Zuerst sagen, was schon länger läuft.'),
    A('Was gehört nicht in einen Zwischenbericht?', ['eine erfundene Gruselgeschichte', 'was fertig ist', 'was gerade läuft', 'was als Nächstes kommt'], 0, 'Ein Bericht bleibt bei der Sache.'),
    A('Was bedeutet „give up“?', ['aufgeben', 'verschenken', 'aufstehen', 'weitermachen'], 0, 'give up = aufgeben.'),
    Z('Dauer oder Ergebnis?', ['Dauer (Continuous)', 'Ergebnis (Present Perfect)'], [['I’ve been waiting for an hour.', 0], ['I’ve found my keys.', 1], ['She’s been learning English since 2022.', 0], ['She’s learned 500 words.', 1], ['We’ve been walking all day.', 0], ['We’ve walked 20 kilometres.', 1]], 'Dauer / Ergebnis.'),
    Z('for oder since?', ['for', 'since'], [['an hour', 0], ['three days', 0], ['a long time', 0], ['Monday', 1], ['2022', 1], ['last summer', 1]], 'for / since.'),
    Z('Im Garten: Werkzeug oder Pflanzenteil?', ['Werkzeug', 'Pflanzenteil'], [['spade', 0], ['rake', 0], ['watering can', 0], ['root', 1], ['leaf', 1], ['seed', 1]], 'spade, rake, watering can / root, leaf, seed.'),
    Z('Brauche ich Continuous?', ['mit Continuous möglich', 'kein Continuous'], [['wait', 0], ['learn', 0], ['play', 0], ['know', 1], ['like', 1], ['be', 1]], 'Zustandsverben.'),
    L('I have ___ waiting for an hour. (been)', ['been'], 'have been waiting.', 'Setze das fehlende Wort ein.'),
    L('She has been ___ since 2022. (learn, -ing)', ['learning'], 'been learning.', 'Setze die -ing-Form ein.'),
    L('How long have you been ___ ? (wait, -ing)', ['waiting'], 'been waiting.', 'Setze die -ing-Form ein.'),
    L('We haven’t ___ sleeping well. (been)', ['been'], 'haven’t been sleeping.', 'Setze das fehlende Wort ein.'),
    L('He ___ been working since eight. (has)', ['has'], 'he → has.', 'Setze das fehlende Wort ein.'),
    L('It has been raining ___ two hours. (for)', ['for'], 'for + Dauer.', 'Setze for oder since ein.'),
    L('It has been raining ___ morning. (since)', ['since'], 'since + Zeitpunkt.', 'Setze for oder since ein.'),
    L('She has ___ him for years. (know)', ['known'], 'Zustandsverb: known.', 'Setze das Participle ein.'),
    L('We’ve been ___ a hole for the pond. (dig, -ing)', ['digging'], 'dig → digging.', 'Setze die -ing-Form ein.'),
    L('The snails have ___ eating our lettuce. (been)', ['been'], 'have been eating.', 'Setze das fehlende Wort ein.'),
    L('We’ve already ___ a pond. (build)', ['built'], 'Fertiges Ergebnis: have built.', 'Setze das Participle ein.'),
    L('Plants grow in good ___. (Erde)', ['soil'], 'soil = Erde.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Formen des Present Perfect Continuous an.', 'I *have* *been* waiting and she *has* *been* learning and we *haven’t* *been* sleeping', 'have been waiting, has been learning, haven’t been sleeping.'),
    K('Klicke alle Werkzeuge an.', 'We need a *spade* and a *rake* and a *wheelbarrow* but no seeds today', 'spade, rake, wheelbarrow.'),
    K('Klicke alle Verben für Gartenarbeit an.', 'First we *dig* and then we *plant* and *water* the beans before school', 'dig, plant, water.'),
    K('Klicke alle -ing-Formen an.', 'We have been *digging* and *planting* while the snails have been *eating* our lettuce', 'digging, planting, eating.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'have', 'been', 'waiting', 'for', 'an', 'hour'], 'I have been waiting for an hour.', true),
    S('Ordne die Wörter zu einer Frage.', ['How', 'long', 'have', 'you', 'been', 'waiting'], 'How long have you been waiting?', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'has', 'been', 'learning', 'English', 'since', '2022'], 'She has been learning English since 2022.', true),
    S('Ordne die Wörter zu einem Satz.', ['Snails', 'have', 'been', 'eating', 'our', 'lettuce'], 'Snails have been eating our lettuce.', true),
    H('We’ve been working in the school garden for nine weeks. We’ve already built a pond.', 'Wie lange arbeiten sie schon im Garten?', ['neun Wochen', 'neun Tage', 'neun Monate', 'neun Stunden'], 0, 'nine weeks.'),
    H('The snails have been eating our lettuce, but the beans are growing well.', 'Welches Problem gibt es?', ['Schnecken fressen den Salat.', 'Die Bohnen wachsen nicht.', 'Der Teich ist leer.', 'Es regnet zu viel.'], 0, 'Snails have been eating the lettuce.'),
    H('How long have you been waiting? – For an hour. – Oh, I’m sorry! The bus was late.', 'Wie lange wartet die Person?', ['eine Stunde', 'zehn Minuten', 'zwei Stunden', 'fünf Minuten'], 0, 'an hour.'),
    D('I have been waiting for an hour.', ['I have been waiting for an hour.', 'I’ve been waiting for an hour.'], 'Ich warte seit einer Stunde.'),
    D('We have been digging all day.', ['We have been digging all day.', 'We’ve been digging all day.'], 'Wir graben schon den ganzen Tag.'),
    D('Come and help us!', ['Come and help us!', 'Come and help us'], 'Komm und hilf uns!')
  ]
});
