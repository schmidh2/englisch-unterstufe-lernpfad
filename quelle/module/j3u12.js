/* More! 3, Unit 12: Natural disasters (Passiv Präsens und Vergangenheit, by, Naturkatastrophen, Überlebensgeschichte, Brandschutz). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u12'), {
  kurz: 'Über Naturkatastrophen und Sicherheit sprechen, das Passiv im Present Simple und Past Simple bilden (is / was + Participle, by) und eine Überlebensgeschichte oder Sicherheitsregeln schreiben.',
  voraus: ['j3u7', 'j3u8'],
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Das Passiv: is / are / was / were + Past Participle', html: `
      <p>Im <b>Passiv</b> steht nicht <b>wer etwas tut</b>, sondern <b>was geschieht</b>: <i>The house was destroyed.</i> (Das Haus wurde zerstört.) Du bildest es mit <b>be + Past Participle</b>.</p>
      ${tab(['', 'Aktiv', 'Passiv'], [
        ['Present Simple', V('People speak English here.'), V('English is spoken here.')],
        ['Past Simple', V('A storm destroyed the bridge.'), V('The bridge was destroyed by a storm.')],
        ['Verneinung', V('They didn’t find anyone.'), V('Nobody was found.') + ' · ' + V('The village wasn’t damaged.')],
        ['Frage', V('Who built this house?'), V('When was this house built?') + ' · ' + V('Where is it made?')]
      ])}
      <p><b>Bildung:</b> Present: <b>am / is / are + Participle</b> (<i>Cars are made here.</i>) · Past: <b>was / were + Participle</b> (<i>Cars were made here in 1990.</i>). Das <b>Objekt</b> des Aktivsatzes wird zum <b>Subjekt</b> des Passivsatzes. Mit <b>by</b> nennst du, <b>wer / was</b> es getan hat (<i>by a storm, by the police</i>); oft weglassen, wenn unwichtig oder unbekannt: <i>My bike was stolen.</i></p>
      <p><b>Wann Passiv?</b> Wenn der <b>Täter unwichtig</b> oder <b>unbekannt</b> ist, oder wenn das <b>Ergebnis</b> im Vordergrund steht (Berichte, Nachrichten, Beschreibungen von Vorgängen): <i>Thousands of people were helped.</i></p>` },
    { h: 'Naturkatastrophen: Wortschatz', html: `
      <p>Eine <b>Naturkatastrophe</b> heißt <b>natural disaster</b>. Wörter dazu (sachlich und respektvoll):</p>
      ${tab(['English', 'Deutsch'], [
        [V('earthquake') + ' · ' + V('volcano') + ' · ' + V('flood') + ' · ' + V('storm') + ' · ' + V('hurricane') + ' · ' + V('tornado') + ' · ' + V('avalanche') + ' · ' + V('wildfire') + ' · ' + V('drought'), 'Erdbeben · Vulkan · Überschwemmung · Sturm · Hurrikan · Tornado · Lawine · Waldbrand · Dürre'],
        [V('to destroy') + ' · ' + V('to damage') + ' · ' + V('to rescue') + ' · ' + V('to evacuate') + ' · ' + V('to survive') + ' · ' + V('to warn') + ' · ' + V('to hit'), 'zerstören · beschädigen · retten · evakuieren · überleben · warnen · treffen'],
        [V('victim') + ' · ' + V('survivor') + ' · ' + V('rescue team') + ' · ' + V('emergency') + ' · ' + V('shelter') + ' · ' + V('damage'), 'Opfer · Überlebende/r · Rettungsteam · Notfall · Unterkunft, Schutzraum · Schaden'],
        [V('first aid') + ' · ' + V('fire brigade') + ' · ' + V('ambulance') + ' · ' + V('emergency exit') + ' · ' + V('smoke alarm'), 'Erste Hilfe · Feuerwehr · Rettung · Notausgang · Rauchmelder']
      ])}
      <p>In Österreich sind <b>Lawinen, Hochwasser, Muren und Stürme</b> die häufigsten Gefahren. Die <b>Notrufnummern</b> sind <b>112</b> (europaweit), 122 (Feuerwehr), 133 (Polizei), 144 (Rettung).</p>` },
    { h: 'Eine Überlebensgeschichte erzählen', html: `
      <p>Beim Erzählen einer <b>Überlebensgeschichte</b> (survival story) verwendest du <b>Past Simple</b>, <b>Past Continuous</b> und oft das <b>Passiv</b>, um zu berichten, was geschehen ist:</p>
      <p>Muster (erfunden): <i>It was a quiet night when the storm hit our village. Strong winds were blowing and rain was pouring down. Suddenly, the river overflowed and our street was flooded. We were evacuated by the fire brigade, and we were taken to a school gym, where we were given blankets and hot tea. Luckily, nobody was hurt. The next morning, the water was gone, but many houses had been damaged. Everyone helped to clean up. I will never forget how kind people were.</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Einstieg', V('It was a quiet night when …') + ' · ' + V('Nobody expected …')],
        ['Gefahr', V('Suddenly, …') + ' · ' + V('The river overflowed.') + ' · ' + V('The wind was getting stronger.')],
        ['Rettung', V('We were rescued / evacuated by …') + ' · ' + V('We were given …')],
        ['Schluss', V('Luckily, nobody was hurt.') + ' · ' + V('I’ll never forget …')]
      ])}` },
    { h: 'Brandschutz und Sicherheitsregeln', html: `
      <p>Bei einem <b>Brand</b> (fire) ist richtiges Verhalten wichtig. Sicherheitsregeln schreibst du oft im <b>Imperativ</b> oder mit <b>should / mustn’t</b>:</p>
      ${tab(['Regel', 'English'], [
        ['Ruhe bewahren', V('Stay calm.') + ' · ' + V('Don’t panic.')],
        ['Alarm schlagen', V('Call 122 or 112.') + ' · ' + V('Shout “Fire!”.')],
        ['Verlassen', V('Leave the building at once.') + ' · ' + V('Use the stairs, not the lift.')],
        ['Sammelplatz', V('Go to the meeting point.')],
        ['Niemals', V('Never go back inside.') + ' · ' + V('Don’t use the lift.') + ' · ' + V('You mustn’t hide.')],
        ['Vorbeugen', V('Check the smoke alarm.') + ' · ' + V('Don’t leave candles burning.')]
      ])}
      <p>Mit <b>Passiv</b> beschreibst du Abläufe: <i>The alarm is tested every month. Fire drills are held twice a year. The doors are never locked.</i> Kleine Aufgabe: Schreibe einen <b>Notfallplan für dein Zimmer oder deine Klasse</b> mit fünf Regeln.</p>` }
  ],
  merke: `<ul>
    <li><b>Passiv:</b> <i>am / is / are / was / were + Past Participle</i> (<i>The bridge was destroyed.</i>).</li>
    <li>Das Objekt des Aktivsatzes wird zum Subjekt; <b>by</b> nennt den Täter (oft weglassen).</li>
    <li>Fragen: <i>When was it built? Where is it made?</i> · Verneinung: <i>wasn’t / isn’t + Participle</i>.</li>
    <li>Passiv, wenn der Täter unwichtig oder unbekannt ist.</li>
    <li>Notruf: <b>112</b> · Feuerwehr 122 · Polizei 133 · Rettung 144.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('The bridge destroyed by a storm.')}</s> → ${E('The bridge was destroyed by a storm.')} · <s>${E('English speaks here.')}</s> → ${E('English is spoken here.')} · <s>${E('The house was destroy.')}</s> → ${E('The house was destroyed.')} · <s>${E('The letter was wrote by Tom.')}</s> → ${E('The letter was written by Tom.')} · <s>${E('When was built this house?')}</s> → ${E('When was this house built?')}</p>`,
  eltern: `<ul>
    <li>Das <b>Passiv</b> kennen Kinder aus dem Deutschen („wurde zerstört“). Auf Englisch heißt es <b>was / were + Participle</b>; das <b>Past Participle</b> der unregelmäßigen Verben muss gelernt werden (<i>write – written, build – built, steal – stolen</i>).</li>
    <li>Das Thema „Naturkatastrophen“ kann Kinder beunruhigen. Das Kapitel bleibt sachlich und zeigt Rettung und Sicherheit. Besprechen Sie bei Bedarf gemeinsam, wie man sich richtig verhält.</li>
    <li>Die <b>Notrufnummern</b> (112, 122, 133, 144) und das Verhalten bei einem Brand eignen sich für ein kurzes Familiengespräch.</li>
    <li>Die Überlebensgeschichte ist erfunden.</li></ul>`,
  karten: [
    ['natural disaster', 'Naturkatastrophe'], ['earthquake', 'Erdbeben'], ['flood', 'Überschwemmung'], ['storm', 'Sturm'], ['hurricane', 'Hurrikan'], ['avalanche', 'Lawine'], ['wildfire', 'Waldbrand'], ['drought', 'Dürre'],
    ['destroy', 'zerstören'], ['damage', 'beschädigen; Schaden'], ['rescue', 'retten'], ['evacuate', 'evakuieren'], ['survive', 'überleben'], ['victim', 'Opfer'], ['survivor', 'Überlebende/r'], ['shelter', 'Unterkunft'],
    ['first aid', 'Erste Hilfe'], ['fire brigade', 'Feuerwehr'], ['smoke alarm', 'Rauchmelder'], ['emergency exit', 'Notausgang'], ['The house was destroyed.', 'Das Haus wurde zerstört.'], ['English is spoken here.', 'Hier wird Englisch gesprochen.'],
    ['by a storm', 'von einem Sturm'], ['Stay calm.', 'Bleib ruhig.']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['The bridge was destroyed by a storm.', 'The bridge destroyed by a storm.', 'The bridge was destroy by a storm.', 'The bridge is destroyed by a storm yesterday.'], 0, 'was + Participle.'),
    A('Welcher Satz ist richtig?', ['English is spoken here.', 'English speaks here.', 'English is speak here.', 'English are spoken here.'], 0, 'is spoken.'),
    A('Welcher Satz ist richtig?', ['Cars are made here.', 'Cars is made here.', 'Cars are make here.', 'Cars make here.'], 0, 'are + Participle.'),
    A('Welcher Satz ist richtig?', ['The letter was written by Tom.', 'The letter was wrote by Tom.', 'The letter was write by Tom.', 'The letter wrote by Tom.'], 0, 'write – wrote – written.'),
    A('Wie bildest du die Frage?', ['When was this house built?', 'When was built this house?', 'When did this house built?', 'When this house was built?'], 0, 'Frage im Passiv.'),
    A('Was ist das Past Participle von „steal“?', ['stolen', 'stole', 'stealed', 'steal'], 0, 'steal – stole – stolen.'),
    A('Was ist das Past Participle von „build“?', ['built', 'builded', 'build', 'bild'], 0, 'build – built – built.'),
    A('Wer wird im Passivsatz mit „by“ genannt?', ['der Täter', 'das Objekt', 'der Ort', 'die Zeit'], 0, 'by + Täter.'),
    A('Wann verwendest du das Passiv?', ['wenn der Täter unwichtig oder unbekannt ist', 'nur in Fragen', 'nur in der Zukunft', 'nur bei Verneinung'], 0, 'unwichtiger Täter.'),
    A('Was bedeutet „evacuate“?', ['evakuieren', 'evaluieren', 'vergessen', 'verlassen (freiwillig)'], 0, 'evacuate = evakuieren.'),
    A('Was bedeutet „survive“?', ['überleben', 'versorgen', 'verbrennen', 'verlieren'], 0, 'survive = überleben.'),
    A('Was bedeutet „flood“?', ['Überschwemmung', 'Dürre', 'Lawine', 'Sturm'], 0, 'flood.'),
    A('Wie lautet die europaweite Notrufnummer?', ['112', '144', '911', '999'], 0, '112.'),
    A('Welcher Satz zeigt einen Befehl bei Feuer?', ['Leave the building at once.', 'You can go back inside.', 'Use the lift.', 'Hide in the room.'], 0, 'Verhalten.'),
    A('Wie sagst du „Bleib ruhig!“?', ['Stay calm.', 'Keep quiet.', 'Stand still.', 'Be calmed.'], 0, 'Stay calm.'),
    Z('Aktiv oder Passiv?', ['Aktiv', 'Passiv'], [['A storm destroyed the bridge.', 0], ['The bridge was destroyed.', 1], ['They built the house in 1990.', 0], ['The house was built in 1990.', 1], ['People speak English here.', 0], ['English is spoken here.', 1]], 'Aktiv / Passiv.'),
    Z('Welche Katastrophe?', ['Wasser', 'Wind', 'Erde / Feuer'], [['flood', 0], ['tsunami', 0], ['hurricane', 1], ['tornado', 1], ['earthquake', 2], ['wildfire', 2]], 'Naturkatastrophen.'),
    Z('Past Participle: regelmäßig oder unregelmäßig?', ['regelmäßig', 'unregelmäßig'], [['destroyed', 0], ['damaged', 0], ['rescued', 0], ['written', 1], ['stolen', 1], ['built', 1]], 'regelmäßig / unregelmäßig.'),
    Z('Richtiges oder falsches Verhalten bei Feuer?', ['richtig', 'falsch'], [['Stay calm.', 0], ['Call 112.', 0], ['Use the stairs.', 0], ['Use the lift.', 1], ['Go back for your phone.', 1], ['Hide under the bed.', 1]], 'Sicherheit.'),
    L('The bridge ___ destroyed by a storm. (was)', ['was'], 'was destroyed.', 'Setze das fehlende Wort ein.'),
    L('English is ___ here. (speak)', ['spoken'], 'speak – spoken.', 'Setze das Participle ein.'),
    L('The house was ___ in 1990. (build)', ['built'], 'built.', 'Setze das Participle ein.'),
    L('My bike was ___ yesterday. (steal)', ['stolen'], 'steal – stolen.', 'Setze das Participle ein.'),
    L('Cars ___ made in this factory. (are)', ['are'], 'are made.', 'Setze das fehlende Wort ein.'),
    L('The letter was written ___ Tom. (von)', ['by'], 'by.', 'Setze das fehlende Wort ein.'),
    L('When ___ this house built? (was)', ['was'], 'When was … built?', 'Setze das fehlende Wort ein.'),
    L('The village wasn’t ___ . (damage)', ['damaged'], 'damaged.', 'Setze das Participle ein.'),
    L('We were ___ by the fire brigade. (rescue)', ['rescued'], 'rescued.', 'Setze das Participle ein.'),
    L('Call ___ in an emergency. (europaweit)', ['112'], '112.', 'Setze die Nummer ein.'),
    L('Stay ___ and don’t panic. (ruhig)', ['calm'], 'calm.', 'Setze das fehlende Wort ein.'),
    L('Never use the ___ in a fire. (Aufzug)', ['lift', 'elevator'], 'lift.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Passivformen an.', 'The bridge *was* *destroyed* and the people *were* *rescued* and nobody *was* *hurt*', 'was destroyed, were rescued, was hurt.'),
    K('Klicke alle Naturkatastrophen an.', 'A *flood* and an *earthquake* and a *storm* and an *avalanche* are natural disasters', 'flood, earthquake, storm, avalanche.'),
    K('Klicke alle Wörter an, die zu Rettung gehören.', 'The *fire* *brigade* and the *rescue* *team* and the *ambulance* helped the *survivors*', 'fire brigade, rescue team, ambulance, survivors.'),
    K('Klicke alle Sicherheitsregeln an.', '*Stay* *calm* and *leave* the building and *call* 112 and *never* go back', 'Stay calm, leave, call, never.'),
    S('Ordne die Wörter zu einem Satz.', ['The', 'bridge', 'was', 'destroyed', 'by', 'a', 'storm'], 'The bridge was destroyed by a storm.', true),
    S('Ordne die Wörter zu einem Satz.', ['English', 'is', 'spoken', 'all', 'over', 'the', 'world'], 'English is spoken all over the world.', true),
    S('Ordne die Wörter zu einer Frage.', ['When', 'was', 'this', 'house', 'built'], 'When was this house built?', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'were', 'rescued', 'by', 'the', 'fire', 'brigade'], 'We were rescued by the fire brigade.', true),
    H('It was a quiet night when the storm hit our village. The river overflowed and our street was flooded. Luckily, nobody was hurt.', 'Was passierte mit der Straße?', ['Sie wurde überflutet.', 'Sie wurde gesperrt.', 'Sie wurde repariert.', 'Sie wurde gebaut.'], 0, 'flooded.'),
    H('We were evacuated by the fire brigade and taken to a school gym. We were given blankets and hot tea.', 'Was bekamen sie?', ['Decken und Tee', 'Essen und Wasser', 'Kleidung und Schuhe', 'Spielzeug'], 0, 'blankets and tea.'),
    H('In case of fire, stay calm. Call 122 or 112. Leave the building at once. Use the stairs, not the lift.', 'Was sollst du nicht benutzen?', ['den Aufzug', 'die Stiegen', 'den Notruf', 'die Tür'], 0, 'lift.'),
    D('The bridge was destroyed by a storm.', ['The bridge was destroyed by a storm.'], 'Die Brücke wurde von einem Sturm zerstört.'),
    D('English is spoken here.', ['English is spoken here.'], 'Hier wird Englisch gesprochen.'),
    D('Stay calm and call 112.', ['Stay calm and call 112.', 'Stay calm and call one one two.'], 'Bleib ruhig und ruf 112 an.')
  ]
});
