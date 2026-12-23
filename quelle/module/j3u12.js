/* Passiv Präsens und Vergangenheit, by, Papierwerkstatt, Bericht, Werkstattregeln. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u12'), {
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Das Passiv: is / are / was / were + Past Participle', html: `
      <p>Im <b>Passiv</b> steht nicht <b>wer etwas tut</b>, sondern <b>was geschieht</b>: <i>The paper is pressed.</i> (Das Papier wird gepresst.) Du bildest es mit <b>be + Past Participle</b>.</p>
      ${tab(['', 'Aktiv', 'Passiv'], [
        ['Present Simple', V('People speak English here.'), V('English is spoken here.')],
        ['Past Simple', V('Our class painted the poster.'), V('The poster was painted by our class.')],
        ['Verneinung', V('They didn’t use any glue.'), V('No glue was used.') + ' · ' + V('The paper wasn’t cut.')],
        ['Frage', V('Who built this house?'), V('When was this house built?') + ' · ' + V('Where is it made?')]
      ])}
      <p><b>Bildung:</b> Present: <b>am / is / are + Participle</b> (<i>Cars are made here.</i>) · Past: <b>was / were + Participle</b> (<i>Cars were made here in 1990.</i>). Das <b>Objekt</b> des Aktivsatzes wird zum <b>Subjekt</b> des Passivsatzes. Mit <b>by</b> nennst du, <b>wer / was</b> es getan hat (<i>by our class, by a machine</i>); oft weglassen, wenn unwichtig oder unbekannt: <i>My bike was stolen.</i></p>
      <p><b>Wann Passiv?</b> Wenn der <b>Täter unwichtig</b> oder <b>unbekannt</b> ist, oder wenn das <b>Ergebnis</b> im Vordergrund steht (Berichte, Beschreibungen von Vorgängen, Regeln): <i>The sheets are dried overnight.</i></p>` },
    { h: 'In der Papierwerkstatt: aus Alt wird Neu', html: `
      <p>Aus altem Papier kann man von Hand neues <b>schöpfen</b>. So einen <b>Vorgang</b> beschreibt man auf Englisch fast immer im Passiv. Zuerst die Wörter:</p>
      ${tab(['English', 'Deutsch'], [
        [V('sheet of paper') + ' · ' + V('waste paper') + ' · ' + V('pulp') + ' · ' + V('frame') + ' · ' + V('sponge') + ' · ' + V('bucket'), 'Blatt Papier · Altpapier · Papierbrei · Rahmen · Schwamm · Kübel'],
        [V('to collect') + ' · ' + V('to tear') + ' · ' + V('to mix') + ' · ' + V('to pour') + ' · ' + V('to press') + ' · ' + V('to dry'), 'sammeln · zerreißen · mischen · gießen · pressen · trocknen'],
        [V('to cut') + ' · ' + V('to fold') + ' · ' + V('to print') + ' · ' + V('to hang up') + ' · ' + V('to sell'), 'schneiden · falten · drucken · aufhängen · verkaufen'],
        [V('wet') + ' · ' + V('smooth') + ' · ' + V('rough') + ' · ' + V('thick') + ' · ' + V('thin'), 'nass · glatt · rau · dick · dünn']
      ])}
      <p>Der Ablauf: <i>First, waste paper is collected. Then it is torn into small pieces and mixed with warm water. The pulp is poured over a frame, and the water is pressed out with a sponge. Finally, the sheets are hung up and dried overnight.</i> Achte auf <b>is</b> (Einzahl) und <b>are</b> (Mehrzahl).</p>` },
    { h: 'Einen Bericht über ein Projekt schreiben', html: `
      <p>Ein <b>Bericht</b> (report) sagt sachlich, was gemacht wurde. Du verwendest das <b>Past Simple</b>, oft im <b>Passiv</b>:</p>
      <p>Muster (erfunden): <i>Last week, class 3A turned its classroom into a paper workshop. Forty old newspapers were collected and torn into tiny pieces. The pulp was mixed in three big buckets. On Tuesday, one bucket was knocked over and the floor was covered with grey soup! Luckily, everything was cleaned up in ten minutes. In the end, sixty sheets were made. They were folded into cards, and the cards were sold at the school fair. The money was given to the school library.</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Einstieg', V('Last week, our class …') + ' · ' + V('The project was started by …')],
        ['Ablauf', V('First, … was collected.') + ' · ' + V('Then … were mixed.') + ' · ' + V('After that, …')],
        ['Zwischenfall', V('One bucket was knocked over.') + ' · ' + V('Luckily, …')],
        ['Ergebnis', V('In the end, sixty sheets were made.') + ' · ' + V('The cards were sold.')]
      ])}` },
    { h: 'Regeln für die Werkstatt', html: `
      <p>Werkstattregeln schreibst du im <b>Imperativ</b>, mit <b>must / mustn’t</b> oder sachlich im <b>Passiv</b>:</p>
      ${tab(['Regel', 'English'], [
        ['Kleidung', V('Wear an apron.') + ' · ' + V('Aprons are kept behind the door.')],
        ['Wasser', V('Wipe the floor at once.') + ' · ' + V('Buckets mustn’t be filled to the top.')],
        ['Werkzeug', V('Put the scissors back.') + ' · ' + V('The frames are washed after every lesson.')],
        ['Maschine', V('Ask before you use the press.') + ' · ' + V('The press is only used with a teacher.')],
        ['Abfall', V('Don’t pour pulp into the sink.') + ' · ' + V('Leftover pulp is collected in a bucket.')]
      ])}
      <p>Kleine Aufgabe: Beschreibe einen <b>Vorgang aus deinem Alltag</b> mit fünf Passivsätzen, zum Beispiel wie bei euch daheim Pizza gemacht oder Wäsche gewaschen wird.</p>` }
  ],
  merke: `<ul>
    <li><b>Passiv:</b> <i>am / is / are / was / were + Past Participle</i> (<i>The poster was painted.</i>).</li>
    <li>Das Objekt des Aktivsatzes wird zum Subjekt; <b>by</b> nennt den Täter (oft weglassen).</li>
    <li>Fragen: <i>When was it built? Where is it made?</i> · Verneinung: <i>wasn’t / isn’t + Participle</i>.</li>
    <li>Passiv, wenn der Täter unwichtig oder unbekannt ist.</li>
    <li>Vorgang beschreiben: <i>First, … is collected. Then it is mixed. Finally, it is dried.</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('The poster painted by our class.')}</s> → ${E('The poster was painted by our class.')} · <s>${E('English speaks here.')}</s> → ${E('English is spoken here.')} · <s>${E('The paper was press.')}</s> → ${E('The paper was pressed.')} · <s>${E('The letter was wrote by Tom.')}</s> → ${E('The letter was written by Tom.')} · <s>${E('When was built this house?')}</s> → ${E('When was this house built?')}</p>`,
  eltern: `<ul>
    <li>Das <b>Passiv</b> kennen Kinder aus dem Deutschen („wurde gemalt“). Auf Englisch heißt es <b>was / were + Participle</b>; das <b>Past Participle</b> der unregelmäßigen Verben muss gelernt werden (<i>write – written, build – built, steal – stolen</i>).</li>
    <li>Beschreiben Sie gemeinsam einen Vorgang im Haushalt im Passiv: „The potatoes are washed. Then they are cut …“</li>
    <li>Papierschöpfen klappt auch daheim: Altpapier zerreißen, in Wasser einweichen, pürieren, auf einem feinen Sieb abtropfen lassen und trocknen.</li>
    <li>Der Bericht über das Klassenprojekt ist erfunden.</li></ul>`,
  karten: [
    ['waste paper', 'Altpapier'], ['sheet of paper', 'Blatt Papier'], ['pulp', 'Papierbrei'], ['frame', 'Rahmen'], ['sponge', 'Schwamm'], ['bucket', 'Kübel'], ['scissors', 'Schere'], ['workshop', 'Werkstatt'],
    ['collect', 'sammeln'], ['tear – tore – torn', 'zerreißen'], ['mix', 'mischen'], ['pour', 'gießen'], ['press', 'pressen'], ['dry', 'trocknen; trocken'], ['fold', 'falten'], ['hang – hung – hung', 'hängen'],
    ['smooth', 'glatt'], ['rough', 'rau'], ['thick', 'dick'], ['thin', 'dünn'], ['The poster was painted.', 'Das Plakat wurde gemalt.'], ['English is spoken here.', 'Hier wird Englisch gesprochen.'],
    ['by our class', 'von unserer Klasse'], ['It is made of paper.', 'Es ist aus Papier.']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['The poster was painted by our class.', 'The poster painted by our class.', 'The poster was paint by our class.', 'The poster is painted by our class yesterday.'], 0, 'was + Participle.'),
    A('Welcher Satz ist richtig?', ['English is spoken here.', 'English speaks here.', 'English is speak here.', 'English are spoken here.'], 0, 'is spoken.'),
    A('Welcher Satz ist richtig?', ['Cars are made here.', 'Cars is made here.', 'Cars are make here.', 'Cars make here.'], 0, 'are + Participle.'),
    A('Welcher Satz ist richtig?', ['The letter was written by Tom.', 'The letter was wrote by Tom.', 'The letter was write by Tom.', 'The letter wrote by Tom.'], 0, 'write – wrote – written.'),
    A('Wie bildest du die Frage?', ['When was this house built?', 'When was built this house?', 'When did this house built?', 'When this house was built?'], 0, 'Frage im Passiv.'),
    A('Was ist das Past Participle von „steal“?', ['stolen', 'stole', 'stealed', 'steal'], 0, 'steal – stole – stolen.'),
    A('Was ist das Past Participle von „build“?', ['built', 'builded', 'build', 'bild'], 0, 'build – built – built.'),
    A('Wer wird im Passivsatz mit „by“ genannt?', ['der Täter', 'das Objekt', 'der Ort', 'die Zeit'], 0, 'by + Täter.'),
    A('Wann verwendest du das Passiv?', ['wenn der Täter unwichtig oder unbekannt ist', 'nur in Fragen, die mit „do“ anfangen', 'nur in der Zukunft', 'nur bei Verneinung'], 0, 'unwichtiger Täter.'),
    A('Was bedeutet „waste paper“?', ['Altpapier', 'Klopapier', 'Briefpapier', 'Schmierblock'], 0, 'waste paper = Altpapier.'),
    A('Was bedeutet „pour“?', ['gießen', 'putzen', 'arm', 'pressen'], 0, 'pour = gießen (poor = arm).'),
    A('Was bedeutet „bucket“?', ['Kübel', 'Becken', 'Buch', 'Korb'], 0, 'bucket = Kübel.'),
    A('Was ist das Past Participle von „tear“ (zerreißen)?', ['torn', 'tore', 'teared', 'tear'], 0, 'tear – tore – torn.'),
    A('Welcher Satz beschreibt einen Schritt in einem Vorgang?', ['The pulp is poured over a frame.', 'I like paper.', 'The frame looks really very nice.', 'We were late.'], 0, 'Vorgang im Passiv.'),
    A('Wie sagst du „Die Blätter werden getrocknet“?', ['The sheets are dried.', 'The sheets are dry.', 'The sheets dried are.', 'The sheets is dried.'], 0, 'are + dried.'),
    Z('Aktiv oder Passiv?', ['Aktiv', 'Passiv'], [['Our class painted the poster.', 0], ['The poster was painted.', 1], ['They built the house in 1990.', 0], ['The house was built in 1990.', 1], ['People speak English here.', 0], ['English is spoken here.', 1]], 'Aktiv / Passiv.'),
    Z('is oder are?', ['is', 'are'], [['The paper ___ collected.', 0], ['The pulp ___ mixed.', 0], ['The water ___ pressed out.', 0], ['The sheets ___ dried.', 1], ['The cards ___ folded.', 1], ['The scissors ___ put back.', 1]], 'Einzahl: is; Mehrzahl: are (scissors ist immer Mehrzahl).'),
    Z('Past Participle: regelmäßig oder unregelmäßig?', ['regelmäßig', 'unregelmäßig'], [['collected', 0], ['mixed', 0], ['pressed', 0], ['written', 1], ['torn', 1], ['built', 1]], 'regelmäßig / unregelmäßig.'),
    Z('Richtiges oder falsches Verhalten in der Werkstatt?', ['richtig', 'falsch'], [['Wear an apron.', 0], ['Put the scissors back.', 0], ['Wipe the wet floor.', 0], ['Pour pulp into the sink.', 1], ['Run with the scissors.', 1], ['Leave the buckets on the stairs.', 1]], 'Werkstattregeln.'),
    L('The poster ___ painted by our class last week. (was)', ['was'], 'was painted.', 'Setze das fehlende Wort ein.'),
    L('English is ___ here. (speak)', ['spoken'], 'speak – spoken.', 'Setze das Participle ein.'),
    L('The house was ___ in 1990. (build)', ['built'], 'built.', 'Setze das Participle ein.'),
    L('My bike was ___ yesterday. (steal)', ['stolen'], 'steal – stolen.', 'Setze das Participle ein.'),
    L('Cars ___ made in this factory. (are)', ['are'], 'are made.', 'Setze das fehlende Wort ein.'),
    L('The letter was written ___ Tom. (von)', ['by'], 'by.', 'Setze das fehlende Wort ein.'),
    L('When ___ this house built? (was)', ['was'], 'When was … built?', 'Setze das fehlende Wort ein.'),
    L('The paper wasn’t ___ . (cut)', ['cut'], 'cut – cut – cut.', 'Setze das Participle ein.'),
    L('The old newspapers were ___ on Monday. (collect)', ['collected'], 'collected.', 'Setze das Participle ein.'),
    L('The paper is ___ into small pieces. (tear)', ['torn'], 'tear – tore – torn.', 'Setze das Participle ein.'),
    L('The pulp is mixed with warm ___. (Wasser)', ['water'], 'water.', 'Setze das fehlende Wort ein.'),
    L('Sixty sheets ___ made last week. (were)', ['were'], 'sheets = Mehrzahl → were.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Passivformen an.', 'The paper *was* *torn* and the sheets *were* *dried* and nothing *was* *wasted*', 'was torn, were dried, was wasted.'),
    K('Klicke alle Dinge aus der Papierwerkstatt an.', 'We need a *bucket* and a *frame* and a *sponge* but no bicycle', 'bucket, frame, sponge.'),
    K('Klicke alle Past Participles an.', 'The pulp is *mixed* and *poured* and the sheets are *pressed* and *dried*', 'mixed, poured, pressed, dried.'),
    K('Klicke alle Wörter an, die die Reihenfolge zeigen.', '*First* the paper is torn *then* it is mixed and *finally* it is dried', 'First, then, finally.'),
    S('Ordne die Wörter zu einem Satz.', ['The', 'poster', 'was', 'painted', 'by', 'our', 'class'], 'The poster was painted by our class.', true),
    S('Ordne die Wörter zu einem Satz.', ['English', 'is', 'spoken', 'all', 'over', 'the', 'world'], 'English is spoken all over the world.', true),
    S('Ordne die Wörter zu einer Frage.', ['When', 'was', 'this', 'house', 'built'], 'When was this house built?', true),
    S('Ordne die Wörter zu einem Satz.', ['The', 'cards', 'were', 'sold', 'at', 'our', 'school', 'fair'], 'The cards were sold at our school fair.', true),
    H('On Tuesday, one bucket was knocked over and the floor was covered with grey soup. Luckily, everything was cleaned up in ten minutes.', 'Was passierte am Dienstag?', ['Ein Kübel wurde umgestoßen.', 'Ein Fenster wurde zerbrochen.', 'Die Karten wurden verkauft.', 'Die Werkstatt wurde geschlossen.'], 0, 'One bucket was knocked over.'),
    H('Sixty sheets were made. They were folded into cards, and the cards were sold at the school fair.', 'Was wurde aus den Blättern gemacht?', ['Karten', 'Hefte', 'Plakate', 'Papierflieger'], 0, 'folded into cards.'),
    H('Wear an apron. Put the scissors back. Don’t pour pulp into the sink.', 'Was darf nicht ins Waschbecken?', ['der Papierbrei', 'die Schere', 'die Schürze', 'das Wasser'], 0, 'Don’t pour pulp into the sink.'),
    D('The poster was painted by our class.', ['The poster was painted by our class.'], 'Das Plakat wurde von unserer Klasse gemalt.'),
    D('English is spoken here.', ['English is spoken here.'], 'Hier wird Englisch gesprochen.'),
    D('The sheets are dried overnight.', ['The sheets are dried overnight.', 'The sheets are dried over night.'], 'Die Blätter werden über Nacht getrocknet.')
  ]
});
