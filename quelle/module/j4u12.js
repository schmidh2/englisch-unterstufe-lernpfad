/* More! 4, Unit 12: The Great Unknown (Weltraum, Phrasal Verbs, Bildergeschichte). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u12'), {
  kurz: 'Über Weltraum und Raumfahrt sprechen, Phrasal Verbs (trennbar und untrennbar) richtig verwenden und eine Bildergeschichte schreiben.',
  voraus: ['j2u8', 'j4u9'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'Z4b', 'S4a', 'S4b', 'M'],
  inhalt: [
    { h: 'Phrasal Verbs: Verb + Kleinwort', html: `
      <p>Ein <b>Phrasal Verb</b> besteht aus einem <b>Verb</b> und einem <b>Kleinwort</b> (Partikel: <i>up, down, out, off, on, in, away, back</i>). Zusammen bekommen sie oft eine <b>ganz neue Bedeutung</b>: <i>look</i> (schauen) + <i>up</i> = <i>nachschlagen</i>. Du musst jedes Phrasal Verb als <b>Ganzes</b> lernen.</p>
      ${tab(['Phrasal Verb', 'Bedeutung', 'Beispiel'], [
        ['<b>take off</b>', 'abheben, starten', V('The rocket took off at ten.')],
        ['<b>blast off</b>', 'abheben (Rakete)', V('The spaceship blasted off.')],
        ['<b>look up</b>', 'nachschlagen', V('I looked up the word in a dictionary.')],
        ['<b>find out</b>', 'herausfinden', V('Scientists want to find out more about Mars.')],
        ['<b>give up</b>', 'aufgeben', V('Don’t give up!')],
        ['<b>carry on</b>', 'weitermachen', V('The crew carried on with their work.')],
        ['<b>run out of</b>', 'ausgehen, nicht mehr haben', V('They ran out of oxygen.') + ' (erfunden: nur ein Beispiel)'],
        ['<b>come back</b>', 'zurückkommen', V('The astronauts came back to Earth.')]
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
    { h: 'Weltraum und Raumfahrt', html: `
      <p>Der Weltraum fasziniert viele Menschen. Wortschatz:</p>
      ${tab(['English', 'Deutsch'], [
        [V('space') + ' · ' + V('planet') + ' · ' + V('star') + ' · ' + V('moon') + ' · ' + V('galaxy') + ' · ' + V('universe'), 'Weltraum · Planet · Stern · Mond · Galaxie · Universum'],
        [V('astronaut') + ' · ' + V('spaceship') + ' · ' + V('rocket') + ' · ' + V('satellite') + ' · ' + V('space station'), 'Astronaut/in · Raumschiff · Rakete · Satellit · Raumstation'],
        [V('gravity') + ' · ' + V('oxygen') + ' · ' + V('orbit') + ' · ' + V('mission') + ' · ' + V('to explore'), 'Schwerkraft · Sauerstoff · Umlaufbahn · Mission · erforschen'],
        [V('space tourism') + ' · ' + V('life in space') + ' · ' + V('science fiction') + ' · ' + V('reality'), 'Weltraumtourismus · Leben im All · Science-Fiction · Wirklichkeit']
      ])}
      <p>Ein paar sachliche Sätze: <i>The Moon goes around the Earth. Mars is called the Red Planet. The International Space Station orbits the Earth about every ninety minutes. In space there is no gravity as we know it, so astronauts float.</i> Mit <b>might / could</b> (Unit 9) kannst du über <b>Möglichkeiten</b> sprechen: <i>People might live on Mars one day. Space tourism could become cheaper.</i> Ob das <b>Science-Fiction</b> oder <b>Wirklichkeit</b> ist, ist oft Ansichtssache: <i>In my opinion, … is science fiction, but … could be real.</i></p>` },
    { h: 'Eine Bildergeschichte (picture story) schreiben', html: `
      <p>Bei einer <b>Bildergeschichte</b> schreibst du zu <b>drei bis sechs Bildern</b> einen zusammenhängenden Text. Er hat Anfang, Mitte und Schluss und steht in der <b>Vergangenheit</b> (Past Simple, dazu Past Continuous für die Szene).</p>
      <p>Muster zu einer erfundenen Bilderfolge (Rakete, Landung, Entdeckung, Rückkehr): <i>One morning, Captain Lena and her robot Zed were waiting on the launch pad. At ten o’clock the rocket blasted off. After two days, they landed on a small red planet. While Lena was looking for rocks, Zed found a glowing blue stone. They took it back to the ship, and after a long journey they came back to Earth. Lena carried on with her work, and she never gave up exploring.</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Anfang (Ort, Zeit, Figuren)', V('One morning, …') + ' · ' + V('It was a … day when …')],
        ['Handlung', V('Suddenly, …') + ' · ' + V('After that, …') + ' · ' + V('While … was …ing, …')],
        ['Höhepunkt', V('To their surprise, …') + ' · ' + V('They couldn’t believe their eyes.')],
        ['Schluss', V('In the end, …') + ' · ' + V('From that day on, …')]
      ])}
      <p>Tipp: Verwende <b>Phrasal Verbs</b> (<i>take off, find out, come back</i>), <b>Adverbien</b> (<i>quickly, suddenly</i>) und Gefühle (<i>excited, scared</i>), damit die Geschichte lebendig wird. <b>Aussprache:</b> Die zweite Silbe wird bei Phrasal Verbs oft betont: <i>take ˈoff, find ˈout</i>.</p>` }
  ],
  merke: `<ul>
    <li><b>Phrasal Verb = Verb + Partikel</b> mit eigener Bedeutung (<i>look up = nachschlagen, take off = abheben</i>).</li>
    <li><b>Trennbar:</b> Nomen dazwischen oder dahinter (<i>turn off the light / turn the light off</i>); <b>Pronomen immer dazwischen</b> (<i>turn it off</i>).</li>
    <li><b>Untrennbar</b> (z. B. <i>look after, look for, get on with</i>): nichts dazwischen (<i>look after her</i>).</li>
    <li>Weltraum: <i>space, planet, astronaut, spaceship, gravity, orbit, to explore.</i></li>
    <li>Bildergeschichte: Anfang – Handlung – Höhepunkt – Schluss, Vergangenheit.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('Turn off it.')}</s> → ${E('Turn it off.')} · <s>${E('I looked it after.')}</s> → ${E('I looked after it.')} · <s>${E('She gave up it.')}</s> → ${E('She gave it up.')} · <s>${E('The rocket took of.')}</s> → ${E('The rocket took off.')} · <s>${E('I want to find out it.')}</s> → ${E('I want to find it out.')} (oder: <i>find out about it</i>) · <s>${E('He is looking the word up in dictionary.')}</s> → ${E('He is looking the word up in a dictionary.')}</p>`,
  eltern: `<ul>
    <li><b>Phrasal Verbs</b> sind für viele Kinder zuerst ungewohnt, haben im Deutschen aber ein Gegenstück: <i>take off → abheben, give up → aufgeben, find out → herausfinden</i>. Lernen Sie sie am besten mit einem Beispielsatz.</li>
    <li>Die <b>Regel mit dem Pronomen</b> (<i>turn it off</i>, nicht <i>turn off it</i>) ist die wichtigste Regel zum Merken.</li>
    <li>Raumfahrt eignet sich für ein Gespräch beim Sternenhimmel oder mit Dokumentationen (englisch mit Untertiteln). Die Sachaussagen sind einfach und stimmen mit dem allgemeinen Wissen überein.</li>
    <li>Die Bildergeschichte lässt sich gut zu <b>eigenen Zeichnungen</b> schreiben: 4 Bilder, 4 Absätze.</li></ul>`,
  karten: [
    ['space', 'Weltraum'], ['planet', 'Planet'], ['galaxy', 'Galaxie'], ['astronaut', 'Astronaut/in'], ['spaceship', 'Raumschiff'], ['satellite', 'Satellit'], ['gravity', 'Schwerkraft'], ['oxygen', 'Sauerstoff'],
    ['orbit', 'Umlaufbahn; kreisen'], ['mission', 'Mission'], ['explore', 'erforschen'], ['take off', 'abheben, starten'], ['look up', 'nachschlagen'], ['find out', 'herausfinden'], ['give up', 'aufgeben'],
    ['carry on', 'weitermachen'], ['come back', 'zurückkommen'], ['turn on · turn off', 'einschalten · ausschalten'], ['pick up', 'aufheben, abholen'], ['throw away', 'wegwerfen'], ['look after', 'sich kümmern um'],
    ['look for', 'suchen'], ['Turn it off.', 'Schalte es aus.'], ['space tourism', 'Weltraumtourismus']
  ],
  pool: [
    A('Was bedeutet „take off“ bei einem Flugzeug?', ['abheben', 'ausziehen', 'abnehmen', 'wegnehmen'], 0, 'take off = abheben.'),
    A('Was bedeutet „look up“ bei einem Wort?', ['nachschlagen', 'hinaufsehen', 'aufschauen', 'ansehen'], 0, 'look up = nachschlagen.'),
    A('Was bedeutet „find out“?', ['herausfinden', 'ausfindig bleiben', 'draußen finden', 'verlieren'], 0, 'find out = herausfinden.'),
    A('Was bedeutet „give up“?', ['aufgeben', 'hergeben', 'nach oben geben', 'hinausgeben'], 0, 'give up = aufgeben.'),
    A('Was bedeutet „carry on“?', ['weitermachen', 'tragen', 'mitnehmen', 'anziehen'], 0, 'carry on = weitermachen.'),
    A('Wie sagst du „Schalte es aus“?', ['Turn it off.', 'Turn off it.', 'Off turn it.', 'Turn off to it.'], 0, 'Pronomen dazwischen.'),
    A('Welcher Satz ist richtig?', ['Turn off the light.', 'Turn off it the light.', 'Turn of the light.', 'Off turn the light.'], 0, 'Nomen: hinten möglich.'),
    A('Welcher Satz ist richtig?', ['She gave it up.', 'She gave up it.', 'She up gave it.', 'She gave to up it.'], 0, 'Pronomen dazwischen.'),
    A('Welcher Satz ist richtig?', ['I look after my cat.', 'I look my cat after.', 'I look it my cat.', 'I after look my cat.'], 0, 'look after: untrennbar.'),
    A('Wie sagst du „Ich suche meine Brille“?', ['I’m looking for my glasses.', 'I’m looking after my glasses.', 'I’m looking up my glasses.', 'I’m looking at for my glasses.'], 0, 'look for = suchen.'),
    A('Was bedeutet „gravity“?', ['Schwerkraft', 'Sauerstoff', 'Umlaufbahn', 'Mission'], 0, 'gravity = Schwerkraft.'),
    A('Was bedeutet „orbit“?', ['Umlaufbahn / kreisen', 'Planet', 'Raumschiff', 'Rakete'], 0, 'orbit.'),
    A('Wie heißt der Mond auf Englisch?', ['moon', 'star', 'sun', 'planet'], 0, 'moon = Mond.'),
    A('Welches Wort passt: „The ___ blasted off.“', ['rocket', 'planet', 'gravity', 'galaxy'], 0, 'rocket = Rakete.'),
    A('Was gehört an den Anfang einer Bildergeschichte?', ['Ort, Zeit und Figuren', 'die Lösung', 'deine Meinung', 'das Ende'], 0, 'Einleitung.'),
    Z('Trennbar oder untrennbar?', ['trennbar', 'untrennbar'], [['turn off', 0], ['pick up', 0], ['throw away', 0], ['look after', 1], ['look for', 1], ['get on with', 1]], 'trennbar: turn off, pick up, throw away; untrennbar: look after, look for, get on with.'),
    Z('Welche Stellung ist richtig?', ['richtig', 'falsch'], [['Turn it off.', 0], ['Turn off it.', 1], ['Pick them up.', 0], ['Pick up them.', 1], ['Give it back.', 0], ['Give back it.', 1]], 'Pronomen immer dazwischen.'),
    Z('Phrasal Verb und Bedeutung', ['aufgeben / weitermachen', 'herausfinden / nachschlagen'], [['give up', 0], ['carry on', 0], ['find out', 1], ['look up', 1]], 'give up, carry on / find out, look up.'),
    Z('Weltraum: Ort oder Fahrzeug?', ['Ort', 'Fahrzeug'], [['planet', 0], ['galaxy', 0], ['moon', 0], ['rocket', 1], ['spaceship', 1], ['satellite', 1]], 'Ort / Fahrzeug.'),
    L('The rocket ___ off at ten. (take)', ['took'], 'take – took.', 'Setze die Form ein.'),
    L('Please turn the light ___. (aus)', ['off'], 'turn off.', 'Setze das Kleinwort ein.'),
    L('I looked ___ the word in a dictionary. (nachschlagen)', ['up'], 'look up.', 'Setze das Kleinwort ein.'),
    L('She wants to find ___ more about Mars. (heraus)', ['out'], 'find out.', 'Setze das Kleinwort ein.'),
    L('Don’t give ___! (auf)', ['up'], 'give up.', 'Setze das Kleinwort ein.'),
    L('They carried ___ with their work. (weiter)', ['on'], 'carry on.', 'Setze das Kleinwort ein.'),
    L('The astronauts came ___ to Earth. (zurück)', ['back'], 'come back.', 'Setze das Kleinwort ein.'),
    L('Turn ___ off! (es)', ['it'], 'Pronomen dazwischen.', 'Setze das Pronomen ein.'),
    L('I’m looking ___ my keys. (suchen)', ['for'], 'look for.', 'Setze die Präposition ein.'),
    L('There is no ___ in space, so astronauts float. (Schwerkraft)', ['gravity'], 'gravity.', 'Setze das fehlende Wort ein.'),
    L('The Moon goes around the ___. (Erde)', ['Earth'], 'Earth.', 'Setze das fehlende Wort ein.'),
    L('People ___ live on Mars one day. (might)', ['might', 'could', 'may'], 'might.', 'Setze ein Modalverb ein.'),
    K('Klicke alle Phrasal Verbs an.', 'The rocket *took* *off* and she *gave* *up* but he *carried* *on*', 'took off, gave up, carried on.'),
    K('Klicke alle Wörter an, die zum Weltraum gehören.', 'The *astronaut* flew in a *spaceship* to a *planet* near a distant *galaxy*', 'astronaut, spaceship, planet, galaxy.'),
    K('Klicke die Objektpronomen an.', 'Turn *it* off and pick *them* up and give *him* back the book', 'it, them, him.'),
    K('Klicke alle Wörter an, die Zeit anzeigen.', '*One* *morning* the rocket blasted off *Suddenly* an alarm rang and *after* *that* they landed', 'One morning, Suddenly, after that.'),
    S('Ordne die Wörter zu einem Satz.', ['The', 'rocket', 'took', 'off', 'at', 'ten'], 'The rocket took off at ten.', true),
    S('Ordne die Wörter zu einem Satz.', ['Turn', 'it', 'off', 'please'], 'Turn it off please.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'looked', 'the', 'word', 'up', 'yesterday'], 'I looked the word up yesterday.', true),
    S('Ordne die Wörter zu einem Satz.', ['Don’t', 'give', 'up', 'now'], 'Don’t give up now.', true),
    H('The rocket blasted off at ten o’clock. Two days later, the astronauts landed on the Moon.', 'Wann landeten sie?', ['zwei Tage später', 'sofort', 'am nächsten Morgen', 'nach einer Woche'], 0, 'Two days later.'),
    H('I couldn’t find my glasses, so I looked for them everywhere. In the end I found them under the sofa.', 'Wo waren die Brillen?', ['unter dem Sofa', 'auf dem Tisch', 'im Auto', 'in der Schule'], 0, 'under the sofa.'),
    H('Don’t give up! If you carry on, you will find out the answer.', 'Was ist der Rat?', ['nicht aufgeben und weitermachen', 'aufhören', 'schlafen gehen', 'jemanden fragen'], 0, 'Don’t give up; carry on.'),
    D('The rocket took off.', ['The rocket took off.'], 'Die Rakete hob ab.'),
    D('Turn it off, please.', ['Turn it off, please.', 'Turn it off please.'], 'Schalte es bitte aus.'),
    D('Don’t give up!', ['Don’t give up!', 'Don’t give up', 'Do not give up!'], 'Gib nicht auf!')
  ]
});
