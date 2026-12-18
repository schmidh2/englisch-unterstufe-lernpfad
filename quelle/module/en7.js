/* Kapitel 7: I can … (can, can’t, Hobbys, Instrumente und Bewegung). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en7'), {
  inhalt: [
    { h: 'can und can’t', html: `
      <p><b>can</b> heißt „können“. Es ist ein <b>Hilfsverb</b> und bleibt für alle Personen gleich: kein <i>-s</i> bei he / she / it, und danach folgt die <b>Grundform ohne „to“</b>.</p>
      ${tab(['', 'Beispiel'], [
        ['Aussage', V('I can swim.') + ' · ' + V('She can play the guitar.') + ' · ' + V('We can run fast.')],
        ['Verneinung', V('I can’t swim.') + ' · ' + V('He can’t dance.') + ' · ' + V('They cannot sing.')],
        ['Frage', V('Can you ride a bike?') + ' · ' + V('Can he play the drums?')],
        ['Kurzantwort', V('Yes, I can.') + ' · ' + V('No, he can’t.')]
      ])}
      <p>Die Verneinung schreibst du <b>can’t</b> oder <b>cannot</b> (zusammen!), nicht „can not“. Auch fragen kannst du höflich: ${V('Can I help you?')} (Kann ich dir helfen?) · ${V('Can you help me, please?')}</p>` },
    { h: 'Was kann ich? Hobbys und Bewegung', html: `
      ${tab(['English', 'Deutsch', 'English', 'Deutsch'], [
        [V('swim'), 'schwimmen', V('run'), 'laufen'], [V('jump'), 'springen', V('climb'), 'klettern'], [V('dance'), 'tanzen', V('sing'), 'singen'],
        [V('ride a bike'), 'Rad fahren', V('draw'), 'zeichnen'], [V('cook'), 'kochen', V('read'), 'lesen']
      ])}
      ${tab(['Musik', 'Deutsch'], [
        [V('play the guitar'), 'Gitarre spielen'], [V('play the piano'), 'Klavier spielen'], [V('play the drums'), 'Schlagzeug spielen'], [V('play the violin'), 'Geige spielen']
      ])}
      <p>Bei Musikinstrumenten steht im britischen Englisch <b>the</b>: <i>play the guitar</i>. Bei Sportarten steht <b>kein</b> Artikel: <i>play football, play tennis</i>.</p>` },
    { h: 'play, do, go: welches Verb passt?', html: `
      ${tab(['Verb', 'wofür', 'Beispiele'], [
        [E('play'), 'Ballspiele, Spiele, Instrumente', V('play football') + ' · ' + V('play chess') + ' · ' + V('play the piano')],
        [E('do'), 'Sportarten ohne Ball, Kurse', V('do judo') + ' · ' + V('do gymnastics') + ' · ' + V('do yoga')],
        [E('go'), 'Tätigkeiten auf -ing', V('go swimming') + ' · ' + V('go skating') + ' · ' + V('go cycling')]
      ])}
      <p>Mit <b>like / love / hate + -ing</b> sagst du, was du magst: ${V('I like swimming.')} · ${V('She loves dancing.')} · ${V('We hate getting up early.')}</p>` }
  ],
  merke: `<ul>
    <li><b>can</b> für alle Personen gleich: <i>he can swim</i> (kein -s), danach die Grundform ohne to.</li>
    <li>Verneinung <b>can’t</b> / <b>cannot</b>. Frage: <b>Can you …?</b> Antwort: <b>Yes, I can. / No, I can’t.</b></li>
    <li><b>play</b> (Ballspiele, Instrumente mit <i>the</i>), <b>do</b> (judo, yoga), <b>go</b> + -ing (swimming).</li>
    <li><b>I like swimming.</b> (mögen + -ing)</li></ul>`,
  fehler: `<p>Typisch sind die falsche Verbform und das überflüssige „to“: <s>${E('He cans swim.')}</s> → ${E('He can swim.')} · <s>${E('I can to swim.')}</s> → ${E('I can swim.')} · <s>${E('Can you to dance?')}</s> → ${E('Can you dance?')} · <s>${E('I play swimming.')}</s> → ${E('I go swimming.')} / ${E('I like swimming.')}</p>`,
  eltern: `<ul>
    <li>Das Hilfsverb <i>can</i> ist einfacher als das deutsche „können“: Es bleibt immer gleich. Wichtig sind nur zwei Regeln: kein -s und kein „to“ danach.</li>
    <li>Gute Übung: Das Kind sagt zehn Dinge, die es kann, und zehn, die es nicht kann (<i>I can swim, but I can’t play the violin.</i>).</li>
    <li>Bei <i>play / do / go</i> hilft der Merkspruch: Bälle und Instrumente <b>play</b>, Kampf und Gymnastik <b>do</b>, Bewegung mit -ing <b>go</b>.</li></ul>`,
  karten: [
    ['I can swim.', 'Ich kann schwimmen.'], ['She can’t dance.', 'Sie kann nicht tanzen.'], ['Can you ride a bike?', 'Kannst du Rad fahren?'], ['Yes, I can.', 'Ja, kann ich.'], ['No, I can’t.', 'Nein, kann ich nicht.'],
    ['play the guitar', 'Gitarre spielen'], ['play football', 'Fußball spielen'], ['do judo', 'Judo machen'], ['go swimming', 'schwimmen gehen'], ['I like singing.', 'Ich singe gern.'],
    ['draw', 'zeichnen'], ['climb', 'klettern'], ['jump', 'springen'], ['Can you help me, please?', 'Kannst du mir bitte helfen?']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['She can swim.', 'She cans swim.', 'She can to swim.', 'She can swims.'], 0, 'can bleibt gleich, danach die Grundform ohne to.'),
    A('Wie sagst du „Ich kann nicht tanzen“?', ['I can’t dance.', 'I don’t can dance.', 'I can’t to dance.', 'I not can dance.'], 0, 'Verneinung: can’t + Grundform.'),
    A('Wie fragst du „Kannst du Gitarre spielen?“', ['Can you play the guitar?', 'Do you can play the guitar?', 'Can you to play the guitar?', 'You can play the guitar?'], 0, 'Frage: Can + Person + Grundform.'),
    A('Wie antwortest du auf „Can he swim?“ (nein)', ['No, he can’t.', 'No, he doesn’t.', 'No, he isn’t.', 'No, he cannot to.'], 0, 'Kurzantwort wiederholt can: No, he can’t.'),
    A('Welches Verb passt: „I ___ judo on Mondays.“', ['do', 'play', 'go', 'make'], 0, 'do judo.'),
    A('Welches Verb passt: „We ___ swimming at the weekend.“', ['go', 'play', 'do', 'have'], 0, 'go swimming.'),
    A('Welcher Satz ist richtig?', ['I play the piano.', 'I play piano the.', 'I play to the piano.', 'I go the piano.'], 0, 'Instrumente: play the piano.'),
    A('Wie sagst du „Ich mag Zeichnen“?', ['I like drawing.', 'I like draw.', 'I like to drawing.', 'I like drawn.'], 0, 'like + -ing.'),
    Z('Ordne zu: play, do oder go?', ['play', 'do', 'go'], [['football', 0], ['judo', 1], ['swimming', 2], ['the guitar', 0], ['yoga', 1], ['cycling', 2]], 'play: Ballspiele und Instrumente; do: judo, yoga; go: Tätigkeiten auf -ing.'),
    Z('Ordne zu: Wer kann es? (Tom kann, Mia kann nicht)', ['Tom can …', 'Mia can’t …'], [['Tom can swim.', 0], ['Mia can’t swim.', 1], ['Tom can dance.', 0], ['Mia can’t dance.', 1]], 'can = kann, can’t = kann nicht.'),
    L('He ___ play the drums. (kann)', ['can'], 'he can: kein -s.', 'Setze das fehlende Wort ein.'),
    L('I ___ ride a horse. (kann nicht)', ['can’t', 'cannot'], 'can’t oder cannot (zusammen geschrieben).', 'Setze die Verneinung ein.'),
    L('___ you sing? – Yes, I can.', ['can', 'Can'], 'Frage: Can you sing?', 'Setze das fehlende Wort ein.'),
    L('I like ___ . (swim)', ['swimming'], 'like + -ing: swimming (Verdopplung des m).', 'Schreibe das Wort mit -ing.'),
    L('We go ___ on Saturdays. (cycle)', ['cycling'], 'go + -ing: go cycling.', 'Schreibe das Wort mit -ing.'),
    L('She ___ the violin every day. (spielt)', ['plays'], 'she plays: -s bei he / she / it.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Instrumente an.', 'My brother plays the *guitar* and my sister plays the *piano* but I play the *drums* and football', 'guitar, piano, drums sind Instrumente.'),
    K('Klicke alle Verben an, die ein Können ausdrücken.', 'I *can* swim and he *can* run but they *can’t* dance', 'can und can’t drücken aus, was man (nicht) kann.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'can', 'play', 'the', 'piano'], 'She can play the piano.', true),
    S('Ordne die Wörter zu einer Frage.', ['Can', 'you', 'ride', 'a', 'bike'], 'Can you ride a bike?', true),
    H('I can’t swim but I can run very fast.', 'Du hörst einen Satz. Was kann die Person?', ['laufen, aber nicht schwimmen', 'schwimmen, aber nicht laufen', 'beides', 'keines von beidem'], 0, 'can’t swim = kann nicht schwimmen, can run = kann laufen.'),
    H('Can you play the guitar, Mia?', 'Du hörst eine Frage. Was möchte der Sprecher wissen?', ['ob Mia Gitarre spielen kann', 'ob Mia Gitarre spielen möchte', 'ob Mia eine Gitarre hat', 'wo die Gitarre ist'], 0, 'Can you …? = Kannst du …?'),
    D('I can swim and I can dance.', ['I can swim and I can dance.'], 'I can swim and I can dance. = Ich kann schwimmen und tanzen.'),
    D('Can you help me, please?', ['Can you help me, please?'], 'Can you help me, please? = Kannst du mir bitte helfen?')
  ]
});
