/* Vermutungen mit might / may / could / must / can’t, Fundbüro, Gegenstände beschreiben, Diskussion. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u9'), {
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'S4a', 'S4b', 'M'],
  inhalt: [
    { h: 'might, may, could: Vermutungen und Möglichkeiten', html: `
      <p>Wenn du <b>nicht sicher</b> bist, benutzt du <b>might, may oder could</b>. Sie bedeuten „vielleicht / könnte / kann sein“ und stehen mit der <b>Grundform</b> (ohne <i>to</i>, ohne <i>-s</i>): <i>She might be late. It may rain. He could be at home.</i></p>
      ${tab(['Wort', 'Sicherheit', 'Beispiel', 'Deutsch'], [
        ['<b>must</b>', 'fast sicher (ja)', V('He must be tired.') + '<br>(Er sieht müde aus.)', 'Er ist bestimmt müde.'],
        ['<b>may / might / could</b>', 'möglich (vielleicht)', V('She might be at the gym.') + '<br>' + V('It may snow tonight.') + '<br>' + V('He could be lost.'), 'Sie ist vielleicht … Es schneit vielleicht … Er hat sich vielleicht verirrt.'],
        ['<b>can’t</b>', 'fast sicher (nein)', V('That can’t be true.'), 'Das kann nicht stimmen.'],
        ['<b>may not / might not</b>', 'vielleicht nicht', V('They might not come.') + '<br>' + V('She may not know.'), 'Sie kommen vielleicht nicht.']
      ])}
      <p>Wichtig: <b>could not</b> und <b>can’t</b> sind <b>stärker</b> als <i>might not</i>: <i>He can’t be at school, it’s Sunday.</i> (sicher nicht) ≠ <i>He might not be at school.</i> (vielleicht nicht). <b>Frage:</b> mit <i>might / may</i> fragst du selten: <i>Do you think she’ll come?</i> – <i>She might.</i></p>` },
    { h: 'Im Fundbüro: Gegenstände genau beschreiben', html: `
      <p>Wer etwas verloren hat, muss es <b>genau beschreiben</b>. Die Adjektive stehen vor dem Nomen in einer festen Reihenfolge: <b>Größe – Form – Farbe – Material</b>: <i>a small round silver box</i>. So sagst du es:</p>
      ${tab(['English', 'Deutsch'], [
        [V('tiny') + ' · ' + V('huge') + ' · ' + V('round') + ' · ' + V('square') + ' · ' + V('flat') + ' · ' + V('narrow') + ' · ' + V('heavy'), 'winzig · riesig · rund · quadratisch · flach · schmal · schwer'],
        [V('wooden') + ' · ' + V('leather') + ' · ' + V('silver') + ' · ' + V('woollen') + ' · ' + V('plastic') + ' · ' + V('glass'), 'aus Holz · aus Leder · aus Silber · aus Wolle · aus Plastik · aus Glas'],
        [V('It has a zip.') + ' · ' + V('There’s a scratch on the lid.') + ' · ' + V('One button is missing.'), 'Es hat einen Zippverschluss. · Auf dem Deckel ist ein Kratzer. · Ein Knopf fehlt.'],
        [V('scratched') + ' · ' + V('worn') + ' · ' + V('brand new') + ' · ' + V('valuable') + ' · ' + V('ordinary'), 'zerkratzt · abgenutzt · nagelneu · wertvoll · gewöhnlich']
      ])}
      <p>Beispiel (erfunden): <i>It’s a narrow brown leather case. It has a silver zip, and there’s a scratch on the front. It looks ordinary, but it might be valuable.</i> Mit <i>might / could</i> bleibst du vorsichtig, solange du etwas nur vermutest.</p>` },
    { h: 'Wem könnte das gehören? Spuren deuten', html: `
      <p>Im (erfundenen) Fundbüro von <b>Marlow Bridge</b> liegen seltsame Dinge. Aus <b>Hinweisen</b> ziehst du Schlüsse. Wortschatz: ${V('lost property office')} · ${V('owner')} · ${V('clue')} · ${V('label')} · ${V('to belong to')} · ${V('to claim')} · ${V('to guess')} (Fundbüro · Besitzer/in · Hinweis · Etikett · gehören · abholen, beanspruchen · raten).</p>
      ${tab(['Hinweis', 'Schluss'], [
        [V('There’s flour on the gloves.'), V('The owner might be a baker.')],
        [V('The umbrella is only 40 centimetres long.'), V('It must belong to a small child.')],
        [V('The violin case is empty.'), V('Someone must be looking for the violin, too.')],
        [V('The ticket is from this morning.'), V('It can’t be an old bag.')]
      ])}
      <p>Wenn du <b>nicht sicher</b> bist, sagst du: <i>I’m not sure, but I think … · It might belong to … · It could be a kind of …</i> Und frage nach: <i>What does the label say? Where was it found?</i></p>` },
    { h: 'Eine Diskussion führen und eine Fundmeldung schreiben', html: `
      <p>Für eine <b>Gruppendiskussion</b> (Wem gehört der Koffer?) brauchst du Wendungen, mit denen du <b>Meinungen</b> äußerst, <b>nachfragst</b> und <b>beim Thema bleibst</b>:</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Meinung äußern', V('In my opinion …') + ' · ' + V('I think … because …') + ' · ' + V('I’m fairly sure that …')],
        ['Vermutung', V('You might be right.') + ' · ' + V('That could be true.')],
        ['Nachfragen', V('What do you mean?') + ' · ' + V('Can you give an example?')],
        ['Zusammenfassen', V('So we agree that …') + ' · ' + V('To sum up, …')]
      ])}
      <p>Muster einer <b>Fundmeldung</b> (erfunden): <i>Found on bus 12 on Monday evening: a large square wooden box with a green lid. The lid is scratched and one corner is missing. Inside there are eleven spoons and a map. The owner might be a cook, but it could also be somebody who collects spoons. It can’t be a child’s box, because it is much too heavy. If it’s yours, please come to the lost property office before Friday.</i></p>
      <p>Aufbau: Wo und wann gefunden? – Beschreibung – Besonderheit – Vermutung – was zu tun ist. Verwende <b>Present Simple</b> und achte auf die <b>Reihenfolge der Adjektive</b>.</p>` }
  ],
  merke: `<ul>
    <li><b>might / may / could + Grundform</b> = vielleicht (<i>She might be late.</i>); <b>must</b> = bestimmt (<i>He must be tired.</i>); <b>can’t</b> = kann nicht sein (<i>That can’t be true.</i>).</li>
    <li>Kein <i>-s</i> und kein <i>to</i> nach might / may / could.</li>
    <li>Verneint: <i>might not / may not</i> (vielleicht nicht) ≠ <i>can’t</i> (sicher nicht).</li>
    <li>Adjektivreihenfolge: Größe – Form – Farbe – Material (<i>a small round silver box</i>).</li>
    <li>Diskussion: <i>In my opinion … What do you mean? To sum up, …</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('She might to come.')}</s> → ${E('She might come.')} · <s>${E('He mights be tired.')}</s> → ${E('He might be tired.')} · <s>${E('It can’t be raining maybe.')}</s> → ${E('It might be raining.')} · <s>${E('Maybe he might come.')}</s> (doppelt) → ${E('He might come.')} / ${E('Maybe he’ll come.')} · <s>${E('It’s a wooden small box.')}</s> → ${E('It’s a small wooden box.')}</p>`,
  eltern: `<ul>
    <li><b>might, may, could</b> sind im Deutschen mit „könnte / vielleicht / dürfte“ zu übersetzen. Wichtig: nach ihnen steht <b>immer die Grundform</b> (ohne to, ohne -s).</li>
    <li>Spielen Sie „Fundbüro“: Ein Gegenstand kommt unter ein Tuch, das Kind tastet und vermutet: „It might be … It can’t be …“</li>
    <li>Das Fundbüro, die Orte und alle Fundstücke im Kapitel sind erfunden.</li>
    <li>Die Fundmeldung gelingt gut als Übung mit einem beliebigen Gegenstand aus dem Haushalt.</li></ul>`,
  karten: [
    ['might', 'könnte, vielleicht'], ['may', 'könnte, vielleicht, dürfen'], ['could', 'könnte'], ['must be', 'muss sein (bestimmt)'], ['can’t be', 'kann nicht sein'], ['round', 'rund'], ['square', 'quadratisch'], ['flat', 'flach'],
    ['narrow', 'schmal'], ['wooden', 'aus Holz'], ['leather', 'Leder'], ['woollen', 'aus Wolle'], ['scratch', 'Kratzer'], ['zip', 'Zippverschluss'], ['lid', 'Deckel'], ['valuable', 'wertvoll'],
    ['lost property office', 'Fundbüro'], ['owner', 'Besitzer/in'], ['clue', 'Hinweis'], ['label', 'Etikett'], ['belong to', 'gehören'], ['guess', 'raten'], ['It might be a tool.', 'Es ist vielleicht ein Werkzeug.'], ['What do you mean?', 'Was meinst du damit?']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['She might be late.', 'She might to be late.', 'She mights be late.', 'She might being late.'], 0, 'might + Grundform.'),
    A('Welcher Satz ist richtig?', ['It may rain tonight.', 'It may to rain tonight.', 'It mays rain tonight.', 'It may raining tonight.'], 0, 'may + Grundform.'),
    A('Was bedeutet „He must be tired.“?', ['Er ist bestimmt müde.', 'Er muss müde werden.', 'Er darf müde sein.', 'Er ist vielleicht müde.'], 0, 'must be = bestimmt.'),
    A('Was bedeutet „That can’t be true.“?', ['Das kann nicht stimmen.', 'Das darf nicht stimmen.', 'Das stimmt vielleicht.', 'Das muss stimmen.'], 0, 'can’t be = kann nicht sein.'),
    A('Welcher Satz ist am sichersten?', ['He must be at home.', 'He might be at home.', 'He may be at home.', 'He could be at home.'], 0, 'must = fast sicher.'),
    A('Welcher Satz ist am wenigsten sicher?', ['He might be at home.', 'He must be at home.', 'He can’t be at home.', 'He is at home.'], 0, 'might = vielleicht.'),
    A('Welcher Satz bedeutet „Sie kommen vielleicht nicht“?', ['They might not come.', 'They can’t come.', 'They mustn’t come.', 'They didn’t come.'], 0, 'might not.'),
    A('Wie lautet die richtige Adjektivreihenfolge?', ['a small round silver box', 'a silver round small box', 'a round silver small box', 'a box small round silver'], 0, 'Größe, Form, Material.'),
    A('Was bedeutet „narrow“?', ['schmal', 'breit', 'schwer', 'neu'], 0, 'narrow = schmal.'),
    A('Was bedeutet „valuable“?', ['wertvoll', 'wertlos', 'verfügbar', 'schmutzig'], 0, 'valuable = wertvoll.'),
    A('An den Handschuhen klebt Mehl. Was vermutest du?', ['The owner might be a baker.', 'The owner can’t be a person.', 'The owner must be a fish.', 'The owner isn’t sure.'], 0, 'might be = ist vielleicht.'),
    A('Was bedeutet „owner“?', ['Besitzer/in', 'Finder/in', 'Verkäufer/in', 'Bewohner/in'], 0, 'owner = Besitzer/in.'),
    A('Was bedeutet „lid“?', ['Deckel', 'Lied', 'Boden', 'Griff'], 0, 'lid = Deckel.'),
    A('Wie fragst du nach einer Erklärung?', ['What do you mean?', 'What do you make?', 'What mean you?', 'How do you mean?'], 0, 'What do you mean?'),
    A('Wie schließt du eine Diskussion ab?', ['To sum up, we agree that …', 'To begin, we …', 'On the one hand, …', 'By the way, …'], 0, 'To sum up = zusammenfassend.'),
    Z('Wie sicher ist die Aussage?', ['ziemlich sicher', 'vielleicht', 'ziemlich unmöglich'], [['must be', 0], ['might be', 1], ['could be', 1], ['may be', 1], ['can’t be', 2], ['couldn’t be', 2]], 'must = sicher; might / may / could = vielleicht; can’t = unmöglich.'),
    Z('Form, Material oder Zustand?', ['Form', 'Material', 'Zustand'], [['round', 0], ['square', 0], ['wooden', 1], ['leather', 1], ['scratched', 2], ['brand new', 2]], 'round, square / wooden, leather / scratched, brand new.'),
    Z('Was passt zum Hinweis? „The umbrella is only 40 centimetres long.“', ['guter Schluss', 'schlechter Schluss'], [['It might belong to a child.', 0], ['It could be a toy.', 0], ['It can’t be for two adults.', 0], ['It must belong to a giant.', 1], ['It must be three metres long.', 1], ['It can’t be small.', 1]], 'Der Schluss muss zum Hinweis passen.'),
    Z('Richtig oder falsch?', ['richtig', 'falsch'], [['She might come.', 0], ['She might to come.', 1], ['He may be late.', 0], ['He mays be late.', 1], ['It could rain.', 0], ['It could to rain.', 1]], 'might / may / could + Grundform.'),
    L('She ___ be late. (vielleicht: might)', ['might', 'may', 'could'], 'might / may / could.', 'Setze ein Modalverb ein.'),
    L('He looks very tired. He ___ be ill. (bestimmt)', ['must'], 'must = bestimmt.', 'Setze ein Modalverb ein.'),
    L('That ___ be true. It’s impossible! (kann nicht)', ['can’t', 'cannot', 'couldn’t'], 'can’t be.', 'Setze ein Modalverb ein.'),
    L('It ___ snow tonight. (may)', ['may'], 'may.', 'Setze das Modalverb ein.'),
    L('They might not ___ . (come)', ['come'], 'might not come.', 'Setze die Grundform ein.'),
    L('It’s a small round ___ table. (aus Holz)', ['wooden'], 'wooden.', 'Setze das fehlende Wort ein.'),
    L('There’s a long ___ on the lid. (Kratzer)', ['scratch'], 'scratch.', 'Setze das fehlende Wort ein.'),
    L('Who does this bag ___ to? (gehören)', ['belong'], 'belong to.', 'Setze das fehlende Wort ein.'),
    L('We don’t know the ___ of the suitcase. (Besitzerin)', ['owner'], 'owner.', 'Setze das fehlende Wort ein.'),
    L('There’s flour on the gloves. That’s a good ___. (Hinweis)', ['clue'], 'clue.', 'Setze das fehlende Wort ein.'),
    L('The box looks ordinary, but it might be ___. (wertvoll)', ['valuable'], 'valuable.', 'Setze das fehlende Wort ein.'),
    L('What do you ___? (meinen)', ['mean'], 'What do you mean?', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Modalverben der Vermutung an.', 'She *might* be late and he *may* be at home and it *could* rain but that *can’t* be true', 'might, may, could, can’t.'),
    K('Klicke alle Wörter an, die das Material nennen.', 'There is a *wooden* box and a *leather* bag and a *silver* ring but no label', 'wooden, leather, silver.'),
    K('Klicke alle Wörter an, die Form oder Größe beschreiben.', 'I lost a *tiny* key and a *round* mirror and a *square* cushion yesterday', 'tiny, round, square.'),
    K('Klicke alle Wörter an, die zum Fundbüro passen.', 'The *owner* read the *label* and found a *clue* but forgot her lunch', 'owner, label, clue.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'might', 'be', 'late'], 'She might be late.', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'must', 'be', 'very', 'tired'], 'He must be very tired.', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'may', 'rain', 'tonight'], 'It may rain tonight.', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'is', 'a', 'small', 'round', 'box'], 'It is a small round box.', true),
    H('There’s flour on these gloves. The owner might be a baker, but it could also be somebody who loves baking at home.', 'Was weiß die Person sicher?', ['Auf den Handschuhen ist Mehl.', 'Die Handschuhe gehören einem Bäcker.', 'Die Handschuhe sind neu.', 'Der Besitzer backt nie.'], 0, 'Sicher ist nur das Mehl; might / could = Vermutung.'),
    H('Where’s Tom? – I’m not sure. He might be at the gym, or he could be at home.', 'Weiß die Person, wo Tom ist?', ['Nein, sie vermutet nur.', 'Ja, im Fitnessstudio.', 'Ja, zu Hause.', 'Ja, in der Schule.'], 0, 'might / could = vermutet.'),
    H('Found on bus 12: a large square wooden box with a green lid. Inside there are eleven spoons and a map.', 'Was ist in der Schachtel?', ['Löffel und eine Karte', 'Gabeln und ein Buch', 'Werkzeug', 'nichts'], 0, 'eleven spoons and a map.'),
    D('She might be late.', ['She might be late.'], 'Sie kommt vielleicht zu spät.'),
    D('It must belong to a child.', ['It must belong to a child.'], 'Es gehört bestimmt einem Kind.'),
    D('What do you mean?', ['What do you mean?'], 'Was meinst du?')
  ]
});
