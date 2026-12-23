/* could, was able to, was allowed to, Zirkusschule, Flyer. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u10'), {
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'could, was able to, was allowed to', html: `
      <p>Wenn du über <b>Fähigkeit oder Erlaubnis in der Vergangenheit</b> sprichst, hast du drei Möglichkeiten:</p>
      ${tab(['Form', 'Bedeutung', 'Beispiel'], [
        ['<b>could</b> + Grundform', 'konnte (allgemeine Fähigkeit / Erlaubnis früher)', V('I could swim when I was five.') + '<br>' + V('We could stay up late on Fridays.')],
        ['<b>was / were able to</b> + Grundform', 'konnte, schaffte (einmalig, gelang)', V('I was able to finish the test in time.')],
        ['<b>was / were allowed to</b> + Grundform', 'durfte', V('Beginners weren’t allowed to use the trampoline.')],
        ['<b>couldn’t</b> / <b>wasn’t able to</b>', 'konnte nicht', V('She couldn’t come.') + ' · ' + V('He wasn’t able to open the door.')]
      ])}
      <p><b>Unterschied:</b> <i>could</i> sagt, was jemand <b>grundsätzlich</b> konnte (<i>He could run fast.</i>). <i>was able to</i> sagt, dass es <b>bei einer bestimmten Gelegenheit geklappt hat</b> (<i>He was able to win the race.</i>). In der Verneinung geht <i>couldn’t</i> in beiden Fällen: <i>He couldn’t win.</i></p>
      <p>Für die <b>Zukunft</b> und das <b>Present Perfect</b> brauchst du <b>be able to</b>, weil <i>can</i> keine Zukunftsform hat: <i>I will be able to drive in four years. She has been able to swim since she was six.</i> Bei Erlaubnis: <i>You will be allowed to join the show next year.</i></p>` },
    { h: 'In der Zirkusschule: Was konnte ich, was durfte ich?', html: `
      <p>In der (erfundenen) Zirkusschule <b>Upside Down</b> lernen Kinder jonglieren, balancieren und Einrad fahren. Niemand kann das sofort. Darum passt das Thema gut zu <i>could</i> und <i>was able to</i>:</p>
      ${tab(['English', 'Deutsch'], [
        [V('to juggle') + ' · ' + V('to balance') + ' · ' + V('to do a handstand'), 'jonglieren · balancieren · einen Handstand machen'],
        [V('unicycle') + ' · ' + V('tightrope') + ' · ' + V('trampoline'), 'Einrad · Drahtseil · Trampolin'],
        [V('juggling ball') + ' · ' + V('mat') + ' · ' + V('stage'), 'Jonglierball · Matte · Bühne'],
        [V('beginner') + ' · ' + V('coach') + ' · ' + V('audience'), 'Anfänger/in · Trainer/in · Publikum'],
        [V('to practise') + ' · ' + V('to fall off') + ' · ' + V('to give up'), 'üben · herunterfallen · aufgeben'],
        [V('brave') + ' · ' + V('patient') + ' · ' + V('proud'), 'mutig · geduldig · stolz']
      ])}
      <p>Eine kurze Geschichte (erfunden): <i>When Tariq joined the circus school, he could do a handstand, but he couldn’t juggle at all. Beginners weren’t allowed to use the tightrope. He practised every day and dropped the balls a hundred times. One evening he was able to juggle three balls for a whole minute. Now he wants to learn to ride the unicycle.</i></p>` },
    { h: 'Vergleiche: am Anfang und jetzt', html: `
      <p>Wenn du <b>Fortschritte</b> beschreibst, kombinierst du die Zeitformen:</p>
      ${tab(['Zeit', 'Beispiel'], [
        ['am Anfang', V('At first, I couldn’t stand on the mat without falling.')],
        ['jetzt', V('Now I can walk on the tightrope.')],
        ['Veränderung bis jetzt', V('I have learned a lot.')],
        ['Zukunft', V('Next year I’ll be able to teach the beginners.')]
      ])}
      <p>Hilfreiche Verbindungen: <i>At first … After a few weeks … In the end … Luckily … Unfortunately …</i></p>` },
    { h: 'Einen Flyer (leaflet) schreiben', html: `
      <p>Ein <b>Flyer</b> informiert <b>kurz und auffällig</b>. Er hat eine <b>Überschrift</b>, kurze <b>Absätze</b> oder <b>Aufzählungen</b> und eine <b>Aufforderung</b> (call to action). Thema hier: ein Schnuppertag in der Zirkusschule.</p>
      <p>Muster (erfunden):</p>
      <p><b>THREE BALLS, TWO HANDS, ONE AFTERNOON!</b><br><i>At our open day you can:<br>– learn to juggle<br>– try the unicycle<br>– walk on a low rope<br>– meet our coaches<br>You couldn’t do it yesterday? You’ll be able to do it tomorrow! Come to the sports hall on Friday at 3 p.m. Beginners are welcome.</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Titel', V('Try something new!') + ' · ' + V('Join us!')],
        ['Informieren', V('At our open day you can …') + ' · ' + V('You will be able to …') + ' · ' + V('You are allowed to …')],
        ['Auffordern', V('Come to …') + ' · ' + V('Find out more at …') + ' · ' + V('Don’t miss it!')],
        ['Stil', 'kurze Sätze, Imperative, Ausrufe, Fragen']
      ])}` }
  ],
  merke: `<ul>
    <li><b>could</b> (allgemeine Fähigkeit früher) · <b>was / were able to</b> (einmalig gelungen) · <b>was / were allowed to</b> (durfte).</li>
    <li>Zukunft und Present Perfect: <b>will be able to</b>, <b>has been able to</b>; <b>will be allowed to</b>.</li>
    <li><i>couldn’t</i> geht für beide Fälle in der Verneinung.</li>
    <li>Zirkusschule: <i>juggle, balance, unicycle, tightrope, beginner, coach.</i></li>
    <li>Flyer: Überschrift, kurze Infos, Aufforderung.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I can swim when I was five.')}</s> → ${E('I could swim when I was five.')} · <s>${E('I could finish the test yesterday.')}</s> (einmalig, gelungen) → ${E('I was able to finish the test yesterday.')} · <s>${E('I will can drive.')}</s> → ${E('I will be able to drive.')} · <s>${E('We weren’t allow to go.')}</s> → ${E('We weren’t allowed to go.')} · <s>${E('He couldn’t to juggle.')}</s> → ${E('He couldn’t juggle.')}</p>`,
  eltern: `<ul>
    <li>Fragen Sie Ihr Kind: „What could you do when you were six?“ und „What weren’t you allowed to do?“ Die Zirkusschule und alle Personen sind erfunden.</li>
    <li>Wichtig: <b>could</b> für allgemeine Fähigkeit in der Vergangenheit, <b>was able to</b> für etwas, das bei einer Gelegenheit gelungen ist. In der Praxis wird der Unterschied in der 3. Klasse nur sanft eingeführt.</li>
    <li>Für die Zukunft braucht <i>can</i> die Ersatzform <b>be able to</b> (<i>I will be able to …</i>).</li>
    <li>Der Flyer ist ein schöner kreativer Auftrag: Ihr Kind kann ihn zeichnen und gestalten. Alle Beispiele sind erfunden bzw. stark vereinfacht.</li></ul>`,
  karten: [
    ['juggle', 'jonglieren'], ['balance', 'balancieren'], ['unicycle', 'Einrad'], ['tightrope', 'Drahtseil'], ['mat', 'Matte'], ['stage', 'Bühne'], ['audience', 'Publikum'],
    ['beginner', 'Anfänger/in'], ['coach', 'Trainer/in'], ['practise', 'üben'], ['fall off', 'herunterfallen'], ['brave', 'mutig'], ['patient', 'geduldig'], ['proud', 'stolz'],
    ['could', 'konnte'], ['was able to', 'konnte, schaffte'], ['was allowed to', 'durfte'], ['will be able to', 'wird können'], ['He couldn’t juggle at all.', 'Er konnte überhaupt nicht jonglieren.'],
    ['At first, …', 'Am Anfang …'], ['In the end, …', 'Am Ende …'], ['leaflet', 'Flyer'], ['Come to …', 'Komm zu …'], ['Find out more!', 'Erfahre mehr!']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['I could swim when I was five.', 'I can swim when I was five.', 'I could swam when I was five.', 'I could to swim when I was five.'], 0, 'could + Grundform.'),
    A('Welcher Satz passt zu einem einmaligen Erfolg?', ['I was able to finish the test yesterday.', 'I could finish the test yesterday.', 'I can finish the test yesterday.', 'I am able finish the test yesterday.'], 0, 'was able to.'),
    A('Wie sagst du „Ich werde fahren können“?', ['I will be able to drive.', 'I will can drive.', 'I will could drive.', 'I will be can drive.'], 0, 'will be able to.'),
    A('Wie sagst du „Wir durften nicht gehen“?', ['We weren’t allowed to go.', 'We weren’t allow to go.', 'We didn’t allowed to go.', 'We aren’t allowed to went.'], 0, 'weren’t allowed to.'),
    A('Welcher Satz ist richtig?', ['She couldn’t juggle last year.', 'She couldn’t juggled last year.', 'She couldn’t to juggle last year.', 'She can’t juggle last year.'], 0, 'couldn’t + Grundform.'),
    A('Was bedeutet „unicycle“?', ['Einrad', 'Uniform', 'Fahrrad', 'Roller'], 0, 'unicycle = Einrad.'),
    A('Was bedeutet „audience“?', ['Publikum', 'Hörbuch', 'Bühne', 'Eintritt'], 0, 'audience = Publikum.'),
    A('Was bedeutet „tightrope“?', ['Drahtseil', 'Strumpfhose', 'Seilbahn', 'Springschnur'], 0, 'tightrope = Drahtseil.'),
    A('Was bedeutet „patient“ als Adjektiv?', ['geduldig', 'krank', 'müde', 'pünktlich'], 0, 'patient = geduldig.'),
    A('Wie heißt „üben“ auf Englisch?', ['practise', 'produce', 'promise', 'prepare'], 0, 'practise.'),
    A('Wie sagst du „Anfänger durften das Trampolin nicht benutzen“?', ['Beginners weren’t allowed to use the trampoline.', 'Beginners couldn’t allowed use the trampoline.', 'Beginners didn’t allowed to use the trampoline.', 'Beginners weren’t allowing to use the trampoline.'], 0, 'weren’t allowed to.'),
    A('Wie sagst du „Er schaffte es, drei Bälle zu jonglieren“ (einmal gelungen)?', ['He was able to juggle three balls.', 'He was able juggle three balls.', 'He can juggle three balls.', 'He were able to juggle three balls.'], 0, 'was able to + Grundform.'),
    A('Was gehört in einen Flyer?', ['Überschrift und kurze Infos', 'ein sehr langer Aufsatz', 'eine Rechnung', 'ein Gedicht'], 0, 'kurz, auffällig.'),
    A('Welche Zeitform zeigt „bis jetzt“?', ['has been able to', 'was able to', 'will be able to', 'could'], 0, 'Present Perfect.'),
    A('Welcher Satz spricht über die Zukunft?', ['I will be able to juggle.', 'I was able to juggle.', 'I could juggle.', 'I have been able to juggle.'], 0, 'will be able to.'),
    Z('could oder was able to?', ['could (allgemein)', 'was able to (einmalig)'], [['I ___ swim at five.', 0], ['I ___ win the race yesterday.', 1], ['She ___ read at four.', 0], ['She ___ solve the puzzle after an hour.', 1]], 'allgemein / einmalig.'),
    Z('Am Anfang oder jetzt?', ['am Anfang', 'jetzt'], [['He couldn’t juggle.', 0], ['She wasn’t allowed to use the tightrope.', 0], ['He can juggle four balls.', 1], ['She is allowed to use the tightrope.', 1]], 'Vergangenheit / Gegenwart.'),
    Z('Wer oder was ist das?', ['Personen', 'Dinge', 'Tätigkeiten'], [['coach', 0], ['beginner', 0], ['unicycle', 1], ['mat', 1], ['to juggle', 2], ['to practise', 2]], 'Personen, Dinge, Tätigkeiten.'),
    Z('Welche Zeitform?', ['Vergangenheit', 'Zukunft'], [['was able to', 0], ['couldn’t', 0], ['will be able to', 1], ['will be allowed to', 1]], 'Vergangenheit / Zukunft.'),
    L('I ___ swim when I was five. (could)', ['could'], 'could.', 'Setze das fehlende Wort ein.'),
    L('I was ___ to finish in time. (able)', ['able'], 'was able to.', 'Setze das fehlende Wort ein.'),
    L('We weren’t ___ to go out. (allowed)', ['allowed'], 'weren’t allowed to.', 'Setze das fehlende Wort ein.'),
    L('I will be ___ to drive in four years. (able)', ['able'], 'will be able to.', 'Setze das fehlende Wort ein.'),
    L('She ___ come to the party. (konnte nicht)', ['couldn’t', 'could not'], 'couldn’t.', 'Setze das fehlende Wort ein.'),
    L('He fell off the ___, but he wasn’t hurt. (Einrad)', ['unicycle'], 'unicycle.', 'Setze das fehlende Wort ein.'),
    L('You have to be ___ when you learn to juggle. (geduldig)', ['patient'], 'patient.', 'Setze das fehlende Wort ein.'),
    L('We ___ every day before the show. (practise)', ['practised', 'practiced'], 'practise → practised.', 'Setze das Verb im Past Simple ein.'),
    L('At ___, I couldn’t stand on the rope. (am Anfang)', ['first'], 'at first.', 'Setze das fehlende Wort ein.'),
    L('Come to our open ___ on Friday! (Tag)', ['day'], 'open day = Tag der offenen Tür.', 'Setze das fehlende Wort ein.'),
    L('Do you want to find ___ more? (heraus)', ['out'], 'find out.', 'Setze das fehlende Wort ein.'),
    L('Beginners ___ allowed to use the trampoline last year. (durften nicht)', ['weren’t', 'were not'], 'weren’t allowed to.', 'Setze die Verneinung ein.'),
    K('Klicke alle Formen für Fähigkeit in der Vergangenheit an.', 'I *could* swim and he *was* *able* *to* open the door but she *couldn’t* come', 'could, was able to, couldn’t.'),
    K('Klicke alle Dinge aus der Zirkusschule an.', 'We need a *unicycle* and a *mat* and a *trampoline* but no blackboard', 'unicycle, mat, trampoline.'),
    K('Klicke alle Eigenschaftswörter an.', 'The *brave* girl was *patient* and her coach was very *proud*', 'brave, patient, proud.'),
    K('Klicke alle Zeitangaben an.', '*At* *first* he couldn’t juggle but *after* *three* *weeks* he was able to do it', 'At first, after three weeks.'),
    S('Ordne die Wörter zu einem Satz.', ['He', 'was', 'able', 'to', 'juggle', 'three', 'balls'], 'He was able to juggle three balls.', true),
    S('Ordne die Wörter zu einem Satz.', ['Beginners', 'weren’t', 'allowed', 'to', 'use', 'the', 'trampoline'], 'Beginners weren’t allowed to use the trampoline.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'will', 'be', 'able', 'to', 'drive', 'soon'], 'I will be able to drive soon.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'could', 'read', 'when', 'she', 'was', 'four'], 'She could read when she was four.', true),
    H('When Tariq joined the circus school, he could do a handstand, but he couldn’t juggle.', 'Was konnte Tariq am Anfang nicht?', ['jonglieren', 'einen Handstand machen', 'schwimmen', 'Rad fahren'], 0, 'couldn’t juggle.'),
    H('Last year I wasn’t allowed to use the tightrope. This year I am.', 'Was gilt heuer?', ['Die Person darf aufs Drahtseil.', 'Die Person darf nicht aufs Drahtseil.', 'Niemand darf aufs Drahtseil.', 'Das Drahtseil ist kaputt.'], 0, 'This year I am (allowed to).'),
    H('Try something new! Come to our open day on Friday at three o’clock in the sports hall. Beginners are welcome.', 'Wann ist der Schnuppertag?', ['am Freitag um drei Uhr', 'am Montag um drei Uhr', 'am Freitag um zwei Uhr', 'am Samstag um drei Uhr'], 0, 'Friday at three.'),
    D('He couldn’t juggle at first.', ['He couldn’t juggle at first.', 'He could not juggle at first.'], 'Am Anfang konnte er nicht jonglieren.'),
    D('I was able to finish the test.', ['I was able to finish the test.'], 'Ich konnte den Test beenden.'),
    D('Beginners weren’t allowed to use the trampoline.', ['Beginners weren’t allowed to use the trampoline.', 'Beginners were not allowed to use the trampoline.'], 'Anfänger durften das Trampolin nicht benutzen.')
  ]
});
