/* Phrasal Verbs, Umzug, Bildergeschichte. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u12'), {
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'Z4b', 'S4a', 'S4b', 'M'],
  inhalt: [
    { h: 'Phrasal Verbs: Verb + Kleinwort', html: `
      <p>Ein <b>Phrasal Verb</b> besteht aus einem <b>Verb</b> und einem <b>Kleinwort</b> (Partikel: <i>up, down, out, off, on, in, away, back</i>). Zusammen bekommen sie oft eine <b>ganz neue Bedeutung</b>: <i>look</i> (schauen) + <i>up</i> = <i>nachschlagen</i>. Du musst jedes Phrasal Verb als <b>Ganzes</b> lernen.</p>
      ${tab(['Phrasal Verb', 'Bedeutung', 'Beispiel'], [
        ['<b>take off</b>', 'ausziehen; abheben', V('Take off your muddy boots!')],
        ['<b>put up</b>', 'aufstellen, aufhängen', V('We put up the shelves.')],
        ['<b>look up</b>', 'nachschlagen', V('I looked up the word in a dictionary.')],
        ['<b>find out</b>', 'herausfinden', V('She wants to find out more about the old house.')],
        ['<b>give up</b>', 'aufgeben', V('Don’t give up!')],
        ['<b>carry on</b>', 'weitermachen', V('After lunch we carried on with our work.')],
        ['<b>run out of</b>', 'ausgehen, nicht mehr haben', V('They ran out of boxes.')],
        ['<b>come back</b>', 'zurückkommen', V('The cat came back in the evening.')]
      ])}
      <p>Viele Phrasal Verbs gibt es im Deutschen als <b>trennbare Verben</b> (<i>aufstehen, mitmachen</i>): <i>get up – Ich stehe auf.</i> Das hilft dir beim Lernen.</p>` },
    { h: 'Trennbar oder untrennbar? Die Stellung des Objekts', html: `
      <p>Bei <b>trennbaren</b> Phrasal Verbs steht das Objekt entweder <b>zwischen</b> Verb und Kleinwort oder <b>dahinter</b>. Ist das Objekt aber ein <b>Pronomen</b> (<i>it, them, him, her, me</i>), muss es <b>dazwischen</b>:</p>
      ${tab(['Objekt', 'Beispiel'], [
        ['Nomen (beides möglich)', V('Turn off the light.') + ' · ' + V('Turn the light off.')],
        ['<b>Pronomen</b> (nur dazwischen)', V('Turn it off.') + ' (nicht <s>turn off it</s>)'],
        ['untrennbar', V('Look after the baby.') + ' · ' + V('Look after her.') + ' (nie dazwischen)']
      ])}
      <p>Trennbar sind zum Beispiel <i>put on, take off, turn on / off, pick up, give back, throw away, switch off</i>. <b>Untrennbar</b> sind meist Verben mit Präpositionen: <i>look after, look for, get on with, run into, depend on</i>. Wenn du unsicher bist, setze das Pronomen <b>zwischen</b>, das klingt bei trennbaren immer richtig, und lerne die untrennbaren als Ausnahmen.</p>` },
    { h: 'Ein Umzug: Kisten, Möbel, neue Zimmer', html: `
      <p>Beim <b>Umziehen</b> (to move house) trägt, räumt und sucht man den ganzen Tag. Dafür hat das Englische besonders viele Phrasal Verbs. Zuerst die Dinge:</p>
      ${tab(['English', 'Deutsch'], [
        [V('cardboard box') + ' · ' + V('tape') + ' · ' + V('removal van') + ' · ' + V('ladder') + ' · ' + V('key'), 'Karton · Klebeband · Möbelwagen · Leiter · Schlüssel'],
        [V('wardrobe') + ' · ' + V('shelf') + ' · ' + V('carpet') + ' · ' + V('curtain') + ' · ' + V('mattress'), 'Kleiderkasten · Regal · Teppich · Vorhang · Matratze'],
        [V('landlord') + ' · ' + V('neighbour') + ' · ' + V('flat') + ' · ' + V('floor') + ' · ' + V('lift'), 'Vermieter · Nachbar/in · Wohnung · Stockwerk · Aufzug'],
        [V('to move in') + ' · ' + V('to move out') + ' · ' + V('to clear out') + ' · ' + V('to tidy up') + ' · ' + V('to settle in'), 'einziehen · ausziehen · ausräumen · aufräumen · sich einleben']
      ])}
      <p>Ein kleiner Text (erfunden): <i>The Novaks are moving out of their flat on the fourth floor. They have cleared out the cellar and thrown away three broken chairs. Mum has run out of tape. Dad has put the lamp down somewhere, and now he can’t find it.</i> Mit <b>might / could</b> (${kap('j4u9')}) kannst du <b>vermuten</b>: <i>It might be in the blue box. It could be under the carpet.</i></p>` },
    { h: 'Eine Bildergeschichte (picture story) schreiben', html: `
      <p>Bei einer <b>Bildergeschichte</b> schreibst du zu <b>drei bis sechs Bildern</b> einen zusammenhängenden Text. Er hat Anfang, Mitte und Schluss und steht in der <b>Vergangenheit</b> (Past Simple, dazu Past Continuous für die Szene).</p>
      <p>Muster zu einer erfundenen Bilderfolge (Kisten, Katze, Suche, Fund): <i>One morning, Ida and her brother Max were carrying boxes to the van. At ten o’clock the van drove off. While they were tidying up the empty flat, Ida noticed that the cat was missing. They looked for it everywhere, but they didn’t give up. After two hours, the driver called: there was a strange noise in the wardrobe! He opened it, and the cat jumped out. In the end, everybody moved in together, and the cat got the best cushion.</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Anfang (Ort, Zeit, Figuren)', V('One morning, …') + ' · ' + V('It was a … day when …')],
        ['Handlung', V('Suddenly, …') + ' · ' + V('After that, …') + ' · ' + V('While … was …ing, …')],
        ['Höhepunkt', V('To their surprise, …') + ' · ' + V('They couldn’t believe their eyes.')],
        ['Schluss', V('In the end, …') + ' · ' + V('From that day on, …')]
      ])}
      <p>Tipp: Verwende <b>Phrasal Verbs</b> (<i>pick up, find out, come back</i>), <b>Adverbien</b> (<i>quickly, suddenly</i>) und Gefühle (<i>excited, scared</i>), damit die Geschichte lebendig wird. <b>Aussprache:</b> Bei vielen Phrasal Verbs wird das Kleinwort betont: <i>take ˈoff, find ˈout</i>.</p>` }
  ],
  merke: `<ul>
    <li><b>Phrasal Verb = Verb + Partikel</b> mit eigener Bedeutung (<i>look up = nachschlagen, give up = aufgeben</i>).</li>
    <li><b>Trennbar:</b> Nomen dazwischen oder dahinter (<i>turn off the light / turn the light off</i>); <b>Pronomen immer dazwischen</b> (<i>turn it off</i>).</li>
    <li><b>Untrennbar</b> (z. B. <i>look after, look for, get on with</i>): nichts dazwischen (<i>look after her</i>).</li>
    <li>Umzug: <i>move in, move out, clear out, tidy up, put up, settle in.</i></li>
    <li>Bildergeschichte: Anfang – Handlung – Höhepunkt – Schluss, Vergangenheit.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('Turn off it.')}</s> → ${E('Turn it off.')} · <s>${E('I looked it after.')}</s> → ${E('I looked after it.')} · <s>${E('She gave up it.')}</s> → ${E('She gave it up.')} · <s>${E('He took of his shoes.')}</s> → ${E('He took off his shoes.')} · <s>${E('I want to find out it.')}</s> → ${E('I want to find it out.')} (oder: <i>find out about it</i>) · <s>${E('He is looking the word up in dictionary.')}</s> → ${E('He is looking the word up in a dictionary.')}</p>`,
  eltern: `<ul>
    <li><b>Phrasal Verbs</b> sind für viele Kinder zuerst ungewohnt, haben im Deutschen aber ein Gegenstück: <i>throw away → wegwerfen, give up → aufgeben, find out → herausfinden</i>. Lernen Sie sie am besten mit einem Beispielsatz.</li>
    <li>Die <b>Regel mit dem Pronomen</b> (<i>turn it off</i>, nicht <i>turn off it</i>) ist die wichtigste Regel zum Merken.</li>
    <li>Beim Aufräumen lassen sich viele Phrasal Verbs gleich ausprobieren: „Pick it up! Put it down! Throw it away!“ Die Umzugsgeschichte ist erfunden.</li>
    <li>Die Bildergeschichte lässt sich gut zu <b>eigenen Zeichnungen</b> schreiben: 4 Bilder, 4 Absätze.</li></ul>`,
  karten: [
    ['cardboard box', 'Karton'], ['tape', 'Klebeband'], ['ladder', 'Leiter'], ['wardrobe', 'Kleiderkasten'], ['shelf', 'Regal'], ['carpet', 'Teppich'], ['curtain', 'Vorhang'], ['neighbour', 'Nachbar/in'],
    ['move in', 'einziehen'], ['move out', 'ausziehen (aus einer Wohnung)'], ['clear out', 'ausräumen'], ['take off', 'ausziehen (Kleidung); abheben'], ['look up', 'nachschlagen'], ['find out', 'herausfinden'], ['give up', 'aufgeben'],
    ['carry on', 'weitermachen'], ['come back', 'zurückkommen'], ['turn on · turn off', 'einschalten · ausschalten'], ['pick up', 'aufheben, abholen'], ['throw away', 'wegwerfen'], ['look after', 'sich kümmern um'],
    ['look for', 'suchen'], ['Turn it off.', 'Schalte es aus.'], ['settle in', 'sich einleben']
  ],
  pool: [
    A('Was bedeutet „take off“ bei Schuhen?', ['ausziehen', 'abheben', 'putzen', 'anziehen'], 0, 'take off your shoes = die Schuhe ausziehen.'),
    A('Was bedeutet „look up“ bei einem Wort?', ['nachschlagen', 'hinaufsehen', 'aufschauen', 'ansehen'], 0, 'look up = nachschlagen.'),
    A('Was bedeutet „find out“?', ['herausfinden', 'ausfindig bleiben', 'draußen finden', 'verlieren'], 0, 'find out = herausfinden.'),
    A('Was bedeutet „give up“?', ['aufgeben', 'hergeben', 'nach oben geben', 'hinausgeben'], 0, 'give up = aufgeben.'),
    A('Was bedeutet „carry on“?', ['weitermachen', 'tragen', 'mitnehmen', 'anziehen'], 0, 'carry on = weitermachen.'),
    A('Wie sagst du „Schalte es aus“?', ['Turn it off.', 'Turn off it.', 'Off turn it.', 'Turn off to it.'], 0, 'Pronomen dazwischen.'),
    A('Welcher Satz ist richtig?', ['Turn off the light.', 'Turn off it the light.', 'Turn of the light.', 'Off turn the light.'], 0, 'Nomen: hinten möglich.'),
    A('Welcher Satz ist richtig?', ['She gave it up.', 'She gave up it.', 'She up gave it.', 'She gave to up it.'], 0, 'Pronomen dazwischen.'),
    A('Welcher Satz ist richtig?', ['I look after my cat.', 'I look my cat after.', 'I look it my cat.', 'I after look my cat.'], 0, 'look after: untrennbar.'),
    A('Wie sagst du „Ich suche meine Brille“?', ['I’m looking for my glasses.', 'I’m looking after my glasses.', 'I’m looking up my glasses.', 'I’m looking at for my glasses.'], 0, 'look for = suchen.'),
    A('Was bedeutet „move out“?', ['ausziehen (aus einer Wohnung)', 'einziehen', 'aus dem Fenster hinausschauen', 'ausgehen'], 0, 'move out = ausziehen.'),
    A('Was bedeutet „clear out“?', ['ausräumen', 'erklären', 'ausrufen', 'abwaschen'], 0, 'clear out = ausräumen.'),
    A('Wie heißt der Vorhang auf Englisch?', ['curtain', 'carpet', 'certain', 'cushion'], 0, 'curtain = Vorhang.'),
    A('Welches Wort passt: „We ran out ___ tape.“', ['of', 'off', 'from', 'for'], 0, 'run out of.'),
    A('Was gehört an den Anfang einer Bildergeschichte?', ['Ort, Zeit und Figuren', 'die fertige Auflösung', 'deine Meinung', 'das Ende'], 0, 'Einleitung.'),
    Z('Trennbar oder untrennbar?', ['trennbar', 'untrennbar'], [['turn off', 0], ['pick up', 0], ['throw away', 0], ['look after', 1], ['look for', 1], ['get on with', 1]], 'trennbar: turn off, pick up, throw away; untrennbar: look after, look for, get on with.'),
    Z('Welche Stellung ist richtig?', ['richtig', 'falsch'], [['Turn it off.', 0], ['Turn off it.', 1], ['Pick them up.', 0], ['Pick up them.', 1], ['Give it back.', 0], ['Give back it.', 1]], 'Pronomen immer dazwischen.'),
    Z('Phrasal Verb und Bedeutung', ['aufgeben / weitermachen', 'herausfinden / nachschlagen'], [['give up', 0], ['carry on', 0], ['find out', 1], ['look up', 1]], 'give up, carry on / find out, look up.'),
    Z('Möbel oder Werkzeug für den Umzug?', ['Einrichtung', 'Umzugshilfe'], [['wardrobe', 0], ['carpet', 0], ['shelf', 0], ['cardboard box', 1], ['tape', 1], ['removal van', 1]], 'Einrichtung / Umzugshilfe.'),
    L('She ___ off her muddy boots at the door. (take)', ['took'], 'take – took.', 'Setze die Form ein.'),
    L('Please turn the light ___. (aus)', ['off'], 'turn off.', 'Setze das Kleinwort ein.'),
    L('I looked ___ the word in a dictionary. (nachschlagen)', ['up'], 'look up.', 'Setze das Kleinwort ein.'),
    L('She wants to find ___ more about the old house. (heraus)', ['out'], 'find out.', 'Setze das Kleinwort ein.'),
    L('Don’t give ___! (auf)', ['up'], 'give up.', 'Setze das Kleinwort ein.'),
    L('They carried ___ with their work. (weiter)', ['on'], 'carry on.', 'Setze das Kleinwort ein.'),
    L('The cat came ___ in the evening. (zurück)', ['back'], 'come back.', 'Setze das Kleinwort ein.'),
    L('Turn ___ off! (es)', ['it'], 'Pronomen dazwischen.', 'Setze das Pronomen ein.'),
    L('I’m looking ___ my keys. (suchen)', ['for'], 'look for.', 'Setze die Präposition ein.'),
    L('The ___ is full of clothes. (Kleiderkasten)', ['wardrobe'], 'wardrobe.', 'Setze das fehlende Wort ein.'),
    L('We put the books on the ___. (Regal)', ['shelf'], 'shelf.', 'Setze das fehlende Wort ein.'),
    L('The lamp ___ be in the blue box. (vielleicht)', ['might', 'could', 'may'], 'might.', 'Setze ein Modalverb ein.'),
    K('Klicke alle Phrasal Verbs an.', 'We *cleared* *out* the cellar and she *gave* *up* but he *carried* *on*', 'cleared out, gave up, carried on.'),
    K('Klicke alle Dinge an, die man beim Umzug braucht.', 'We need a *van* and a *ladder* and *tape* and some *boxes* but no homework', 'van, ladder, tape, boxes.'),
    K('Klicke die Objektpronomen an.', 'Turn *it* off and pick *them* up and give *him* back the book', 'it, them, him.'),
    K('Klicke alle Wörter an, die Zeit anzeigen.', '*One* *morning* the van drove off *Suddenly* the phone rang and *after* *that* they found the cat', 'One morning, Suddenly, after that.'),
    S('Ordne die Wörter zu einem Satz.', ['They', 'moved', 'out', 'of', 'the', 'flat'], 'They moved out of the flat.', true),
    S('Ordne die Wörter zu einem Satz.', ['Turn', 'it', 'off', 'please'], 'Turn it off please.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'looked', 'the', 'word', 'up', 'yesterday'], 'I looked the word up yesterday.', true),
    S('Ordne die Wörter zu einem Satz.', ['Don’t', 'give', 'up', 'now'], 'Don’t give up now.', true),
    H('The van drove off at ten o’clock. Two hours later, the driver found the cat in the wardrobe.', 'Wann fand der Fahrer die Katze?', ['zwei Stunden später', 'sofort', 'am nächsten Morgen', 'nach einer Woche'], 0, 'Two hours later.'),
    H('I couldn’t find my glasses, so I looked for them everywhere. In the end I found them under the sofa.', 'Wo waren die Brillen?', ['unter dem Sofa', 'auf dem Tisch', 'im Auto', 'in der Schule'], 0, 'under the sofa.'),
    H('Don’t give up! If you carry on, you will find out the answer.', 'Was ist der Rat?', ['nicht aufgeben und weitermachen', 'aufhören', 'schlafen gehen', 'lieber jemand anderen fragen'], 0, 'Don’t give up; carry on.'),
    D('We ran out of tape.', ['We ran out of tape.'], 'Uns ging das Klebeband aus.'),
    D('Turn it off, please.', ['Turn it off, please.', 'Turn it off please.'], 'Schalte es bitte aus.'),
    D('Don’t give up!', ['Don’t give up!', 'Don’t give up', 'Do not give up!'], 'Gib nicht auf!')
  ]
});
