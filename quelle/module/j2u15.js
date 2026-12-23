/* So do I / Neither do I, Sammeln als Hobby. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u15'), {
  lp: ['H2a', 'H2b', 'L2a', 'G2a', 'G2b', 'Z2', 'S2a', 'S2b', 'M'],
  inhalt: [
    { h: 'Sammeln: Wörter', html: `
      <p>Manche sammeln Steine, andere Knöpfe oder alte Fahrscheine. Eine <b>Sammlung</b> (<i>collection</i>) braucht <b>Platz, Ordnung und Geduld</b>. Mit den Wörtern unten kannst du von deiner Sammlung (oder einer Wunschsammlung) erzählen.</p>
      ${tab(['English', 'Deutsch'], [
        [V('stone') + ' · ' + V('shell') + ' · ' + V('feather'), 'Stein · Muschel · Feder'], [V('button') + ' · ' + V('badge') + ' · ' + V('stamp') + ' · ' + V('coin'), 'Knopf · Anstecker · Briefmarke · Münze'],
        [V('collector') + ' · ' + V('flea market'), 'Sammler/in · Flohmarkt'], [V('shelf') + ' · ' + V('jar') + ' · ' + V('album') + ' · ' + V('label'), 'Regal · Glas (mit Deckel) · Album · Etikett'],
        [V('to collect') + ' · ' + V('to sort') + ' · ' + V('to clean'), 'sammeln · sortieren · sauber machen'], [V('to swap') + ' · ' + V('to look for') + ' · ' + V('to show'), 'tauschen · suchen · zeigen'],
        [V('rare') + ' · ' + V('common'), 'selten · häufig']
      ])}
      <p>Wichtig für die Aussagen: <b>third person -s</b> (<i>She sorts her stones</i>) und Häufigkeit mit <b>once / twice / three times a week</b>: ${V('I sort my badges twice a week.')} · ${V('We clean the shelf every Saturday.')} · ${V('She goes to the flea market once a month.')}</p>` },
    { h: 'So do I / Neither do I: sich anschließen', html: `
      <p>Im Gespräch zeigst du schnell, dass du <b>dasselbe</b> fühlst oder tust: Im Deutschen reicht „ich auch“ oder „ich auch nicht“. Im Englischen gibt es dafür feste Muster, die du <b>mit dem passenden Hilfsverb</b> baust – und die Wörter stehen <b>umgekehrt</b> (Hilfsverb vor dem Subjekt).</p>
      ${tab(['Person A sagt …', 'Du antwortest …', 'Regel'], [
        [V('I like comics.'), V('So do I.'), 'bejaht → <b>So + Hilfsverb + I</b>'],
        [V('I don’t like spiders.'), V('Neither do I.'), 'verneint → <b>Neither + Hilfsverb + I</b>'],
        [V('I’m tired.'), V('So am I.'), 'be → <b>So am I / are you / is she</b>'],
        [V('I can swim.'), V('So can I.'), 'Modalverb → <b>So can I</b>'],
        [V('I’ve got a big album.'), V('So have I.'), 'have → <b>So have I</b>'],
        [V('I went to the flea market.'), V('So did I.'), 'Past Simple → <b>So did I</b>'],
        [V('I haven’t seen it.'), V('Neither have I.'), 'verneint → <b>Neither have I</b>']
      ])}
      <p><b>Das Hilfsverb richtet sich nach dem ersten Satz.</b> Steht dort <i>do / does / did</i>, nimmst du das; steht dort <i>am / are / is</i>, nimmst du <i>be</i>; bei <i>can, will, have</i> wiederholst du dasselbe. Steht im Satz nur ein normales Verb (<i>I like …</i>), antwortest du mit <i>do</i>. Wenn die Person B <b>etwas Anderes</b> sagen will: <i>I like comics. – I don’t. · I don’t like tea. – I do!</i> Auch möglich: <i>Me too. / Me neither.</i> (umgangssprachlich) und <i>I don’t either.</i></p>
      <p><b>Wichtig:</b> <i>So do I</i> (Ich auch) ist nicht <i>So I do</i> – das bedeutet „Ja, das stimmt, ich mache es“. Und <i>Neither</i> verneint schon: <s>${E('Neither don’t I.')}</s>.</p>` },
    { h: 'Über Sammlungen sprechen: Fragen und Antworten', html: `
      <p>Mit diesen Fragen lernst du jemanden und seine Sammlung kennen – und kannst gleich üben, <b>zuzustimmen</b>:</p>
      ${tab(['Frage', 'Mögliche Antwort'], [
        [V('Do you collect anything?'), V('Yes, I collect buttons.') + ' · ' + V('No, but I’d like to.')],
        [V('How many have you got?') + ' · ' + V('Which one is the oldest?'), V('About two hundred.') + ' · ' + V('The green one.')],
        [V('Where do you keep them?'), V('In a jar on my shelf.')], [V('How often do you look for new ones?'), V('Twice a month.')],
        [V('Who helps you?'), V('My grandpa does.')], [V('Why do you like it?'), V('Because every button has a story.')]
      ])}
      <p><b>Ein Gedächtnisspiel:</b> Stelle Fragen und erinnere dich an die Antworten deiner Mitschüler. Zum Beispiel: <i>Tom collects coins. Mia has two jars full of shells. Leo doesn’t collect anything, but he loves flea markets. – So do I! … Leo doesn’t like horror films. – Neither do I.</i> Mit jedem <i>So do I</i> zeigst du, dass du zugehört hast.</p>` },
    { h: 'Einen Text über eine Sammlung schreiben', html: `
      <p>Ein Text über eine Sammlung (erfunden): <i>My cousin collects buttons. She has got more than three hundred. Some are tiny and white, others are big and made of wood. She keeps them in glass jars on her shelf, and every jar has a label. She goes to the flea market twice a month and looks for rare ones. Her favourite button is blue and looks like a small boat. I think buttons are a great thing to collect, because they are cheap and every one is different.</i></p>
      <p><b>Gliederung:</b> (1) <b>Wer sammelt was?</b> (2) <b>Wie sehen die Dinge aus?</b> (3) <b>Wo und wie werden sie aufbewahrt?</b> (4) <b>Meine Meinung</b> mit <i>because</i>. Wenn du selbst nichts sammelst, erfinde eine Sammlung – je seltsamer, desto besser!</p>
      <p><b>Tipp zum Schluss:</b> Eine Sammlung muss nichts kosten. Steine, Blätter, lustige Wörter oder englische Sprichwörter lassen sich auch sammeln – in einem Heft.</p>` }
  ],
  merke: `<ul>
    <li><b>So + Hilfsverb + I</b> (ich auch) bei bejahten Sätzen: <i>So do I, So am I, So can I, So have I, So did I</i>.</li>
    <li><b>Neither + Hilfsverb + I</b> (ich auch nicht) bei verneinten Sätzen: <i>Neither do I, Neither have I</i>. Nie doppelt verneinen.</li>
    <li>Das Hilfsverb <b>wiederholt</b> das des Ausgangssatzes (do / be / have / can / did).</li>
    <li>Widerspruch: <i>I do. / I don’t.</i> Sammeln: <i>collect, sort, swap, look for, shelf, jar, label, rare</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('So I do.')}</s> (wenn du „Ich auch“ meinst) → ${E('So do I.')} · <s>${E('Neither don’t I.')}</s> → ${E('Neither do I.')} · <s>${E('I’m tired. – So do I.')}</s> → ${E('So am I.')} · <s>${E('I can swim. – So do I.')}</s> → ${E('So can I.')} · <s>${E('She collect stamps.')}</s> → ${E('She collects stamps.')} · <s>${E('twice at week')}</s> → ${E('twice a week')}</p>`,
  eltern: `<ul>
    <li><b>So do I / Neither do I</b> sind für Kinder anfangs ungewohnt, weil das Hilfsverb <b>zum Ausgangssatz passen</b> muss. Gut üben lässt sich das als <b>Ping-Pong-Spiel</b>: Eine Person sagt einen Satz („I like pizza.“), die andere antwortet („So do I.“). Wechseln Sie Sätze mit <i>am, can, have, did</i> ab.</li>
    <li>Fragen Sie in der Familie herum: Wer hat früher etwas gesammelt? Daraus wird schnell ein kleines Gespräch mit <i>So did I</i> und <i>Neither did I</i>.</li>
    <li>Wörter wie <i>twice a week</i> und <i>once a month</i> sind im Alltag häufig; lassen Sie Ihr Kind einen Wochenplan damit aufschreiben.</li>
    <li>Die Texte und Personen hier sind erfunden.</li></ul>`,
  karten: [
    ['collection', 'Sammlung'], ['collector', 'Sammler/in'], ['stone', 'Stein'], ['shell', 'Muschel'], ['feather', 'Feder'], ['button', 'Knopf'], ['badge', 'Anstecker'], ['stamp', 'Briefmarke'],
    ['coin', 'Münze'], ['shelf', 'Regal'], ['jar', 'Glas (mit Deckel)'], ['label', 'Etikett'], ['flea market', 'Flohmarkt'], ['to collect', 'sammeln'], ['to sort', 'sortieren'], ['to swap', 'tauschen'],
    ['rare', 'selten'], ['to look for', 'suchen'], ['So do I.', 'Ich auch.'], ['Neither do I.', 'Ich auch nicht.'], ['So am I.', 'Ich auch. (nach „I am …“)'], ['So can I.', 'Ich auch. (nach „I can …“)'],
    ['Neither have I.', 'Ich auch nicht. (nach „I haven’t …“)'], ['twice a week', 'zweimal pro Woche'], ['once a month', 'einmal im Monat']
  ],
  pool: [
    A('I like comics. – ___ do I.', ['So', 'Neither', 'Too', 'Also'], 0, 'bejaht → So.'),
    A('I don’t like spiders. – ___ do I.', ['Neither', 'So', 'Either', 'Too'], 0, 'verneint → Neither.'),
    A('I’m tired. – So ___ I.', ['am', 'do', 'have', 'is'], 0, 'I am → So am I.'),
    A('I can swim. – So ___ I.', ['can', 'do', 'am', 'will'], 0, 'can → So can I.'),
    A('I’ve got a big album. – So ___ I.', ['have', 'do', 'am', 'did'], 0, 'have got → So have I.'),
    A('I went to the flea market yesterday. – So ___ I.', ['did', 'do', 'went', 'was'], 0, 'Past Simple → So did I.'),
    A('I haven’t been to Scotland. – Neither ___ I.', ['have', 'do', 'am', 'did'], 0, 'haven’t → Neither have I.'),
    A('Wie sagst du „Ich auch nicht“ (nach „I don’t like cold milk“)?', ['Neither do I.', 'So don’t I.', 'Me do not.', 'Not neither I.'], 0, 'Neither do I.'),
    A('Was bedeutet „shell“?', ['Muschel', 'Regal', 'Schale mit Obst', 'Schild'], 0, 'shell = Muschel.'),
    A('Was bedeutet „swap“?', ['tauschen', 'schwimmen', 'fegen', 'stehlen'], 0, 'swap = tauschen.'),
    A('Was bedeutet „rare“?', ['selten', 'roh', 'häufig', 'schnell'], 0, 'rare = selten (bei Dingen).'),
    A('Wie sagst du „Ich sammle Münzen“?', ['I collect coins.', 'I collects coins.', 'I am collect coins.', 'I collecting coins.'], 0, 'I collect.'),
    A('Welcher Satz ist richtig?', ['She sorts her stamps twice a week.', 'She sort her stamps twice a week.', 'She sorts her stamps two time a week.', 'She is sorts her stamps twice a week.'], 0, 'she sorts, twice a week.'),
    A('Wie widersprichst du höflich? „I love horror films.“', ['I don’t. I find them scary.', 'Neither do I.', 'So do I.', 'I do not neither like it.'], 0, 'I don’t.'),
    A('Welcher Satz ist richtig?', ['My brother collects badges.', 'My brother collect badges.', 'My brother does collects badges.', 'My brother is collects badges.'], 0, 'my brother = he → collects.'),
    A('Was bedeutet „flea market“?', ['Flohmarkt', 'Fischmarkt', 'Supermarkt', 'Blumenmarkt'], 0, 'flea market = Flohmarkt.'),
    Z('So oder Neither?', ['So do / am / can I', 'Neither do / am / can I'], [['I like pizza.', 0], ['I don’t like fish.', 1], ['I’m hungry.', 0], ['I’m not tired.', 1], ['I can swim.', 0], ['I can’t dance.', 1]], 'bejaht → So, verneint → Neither.'),
    Z('Was macht man wo mit der Sammlung?', ['suchen', 'ordnen', 'aufbewahren'], [['go to a flea market', 0], ['walk along the beach', 0], ['sort by colour', 1], ['write labels', 1], ['put into a jar', 2], ['put on a shelf', 2]], 'suchen, ordnen, aufbewahren.'),
    Z('Natur oder von Menschen gemacht?', ['Natur', 'von Menschen gemacht'], [['stone', 0], ['shell', 0], ['feather', 0], ['coin', 1], ['stamp', 1], ['badge', 1]], 'Natur: stone, shell, feather.'),
    Z('Welches Hilfsverb gehört zur Antwort?', ['do / does / did', 'be (am / are / is)', 'have', 'can'], [['I like maps.', 0], ['I’m happy.', 1], ['I’ve got a badge.', 2], ['I can run fast.', 3], ['I went home.', 0], ['I’m not hungry.', 1]], 'Das Hilfsverb richtet sich nach dem Ausgangssatz.'),
    L('I like old maps. – So ___ I.', ['do'], 'like → do.', 'Setze das Hilfsverb ein.'),
    L('I don’t like snakes. – ___ do I.', ['Neither', 'neither'], 'verneint → Neither.', 'Setze das fehlende Wort ein.'),
    L('I’m hungry. – So ___ I.', ['am'], 'am → So am I.', 'Setze das Hilfsverb ein.'),
    L('I can play the guitar. – So ___ I.', ['can'], 'can → So can I.', 'Setze das Hilfsverb ein.'),
    L('I’ve got a new badge. – So ___ I.', ['have'], 'have → So have I.', 'Setze das Hilfsverb ein.'),
    L('I didn’t see the film. – Neither ___ I.', ['did'], 'didn’t → Neither did I.', 'Setze das Hilfsverb ein.'),
    L('I sort my stones ___ a week. (zweimal)', ['twice'], 'twice a week.', 'Setze das fehlende Wort ein.'),
    L('She buys old buttons at the flea ___ every month. (Markt)', ['market'], 'flea market = Flohmarkt.', 'Setze das fehlende Wort ein.'),
    L('My shells are in a glass ___. (Glas mit Deckel)', ['jar'], 'jar = Glas mit Deckel.', 'Setze das fehlende Wort ein.'),
    L('My jars are on the ___. (Regal)', ['shelf'], 'shelf = Regal.', 'Setze das fehlende Wort ein.'),
    L('I’ve got two of these coins. Let’s ___! (tauschen)', ['swap'], 'swap = tauschen.', 'Setze das fehlende Wort ein.'),
    L('I haven’t been to the museum. – ___ have I.', ['Neither', 'neither'], 'Neither have I.', 'Setze das fehlende Wort ein.'),
    L('She ___ feathers and shells. (collect)', ['collects'], 'she collects.', 'Setze das Verb in der richtigen Form ein.'),
    K('Klicke alle Dinge an, die man sammeln kann.', 'My cousin has a *stamp* and a *coin* but I only have a *button* today', 'stamp, coin, button.'),
    K('Klicke die Wörter an, mit denen man sich anschließt.', 'I like it. *So* do I. I don’t like it. *Neither* do I.', 'So und Neither.'),
    K('Klicke alle Tätigkeiten beim Sammeln an.', 'I *clean* my stones and *sort* them and *show* them to my friends every week', 'clean, sort, show.'),
    K('Klicke alle Verben mit -s (3. Person) an.', 'My sister *collects* shells and my brother *swaps* badges but I only look at them', 'collects, swaps.'),
    S('Ordne die Wörter zu einer Antwort.', ['So', 'do', 'I'], 'So do I.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'sort', 'my', 'stones', 'every', 'day'], 'I sort my stones every day.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'sorts', 'her', 'stamps', 'twice', 'a', 'week'], 'She sorts her stamps twice a week.', true),
    S('Ordne die Wörter zu einem Satz.', ['My', 'shells', 'are', 'in', 'a', 'jar'], 'My shells are in a jar.', true),
    S('Ordne die Wörter zu einer Frage.', ['Do', 'you', 'collect', 'old', 'coins'], 'Do you collect old coins?', true),
    H('I’ve got a coin from 1950. – So have I! Mine’s very small.', 'Was haben beide?', ['eine Münze', 'eine Briefmarke', 'einen Knopf', 'ein Album'], 0, 'coin = Münze.'),
    H('I don’t like spiders. – Neither do I. They’re scary.', 'Was stimmt?', ['Beide mögen Spinnen nicht.', 'Beide mögen Spinnen.', 'Nur eine Person mag Spinnen.', 'Beide haben Angst vor Hunden.'], 0, 'Neither do I = ich auch nicht.'),
    H('I go to the flea market twice a month and I look for old buttons.', 'Wie oft geht die Person auf den Flohmarkt?', ['zweimal im Monat', 'einmal im Monat', 'dreimal im Monat', 'einmal pro Woche'], 0, 'twice a month.'),
    H('My stones are on a shelf, and I clean it every Saturday.', 'Wann putzt die Person das Regal?', ['jeden Samstag', 'jeden Sonntag', 'jeden Tag', 'jeden Monat'], 0, 'every Saturday.'),
    D('I like comics. – So do I.', ['I like comics. So do I.', 'I like comics. – So do I.'], 'Ich mag Comics. – Ich auch.'),
    D('I don’t like spiders. – Neither do I.', ['I don’t like spiders. Neither do I.', 'I don’t like spiders. – Neither do I.'], 'Ich mag keine Spinnen. – Ich auch nicht.'),
    D('She sorts her stamps twice a week.', ['She sorts her stamps twice a week.'], 'Sie sortiert zweimal pro Woche ihre Briefmarken.'),
    D('Do you collect anything?', ['Do you collect anything?'], 'Sammelst du etwas?')
  ]
});
