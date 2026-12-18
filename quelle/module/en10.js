/* Kapitel 10: Clothes and colours (Kleidung, Farben, Fragen im Present Simple mit do / does). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en10'), {
  inhalt: [
    { h: 'Farben und Kleidung', html: `
      <p>Farben: ${V('red')} · ${V('blue')} · ${V('green')} · ${V('yellow')} · ${V('orange')} · ${V('pink')} · ${V('purple')} · ${V('brown')} · ${V('black')} · ${V('white')} · ${V('grey')} (britisch, amerikanisch <i>gray</i>).</p>
      ${tab(['English', 'Deutsch', 'English', 'Deutsch'], [
        [V('T-shirt'), 'T-Shirt', V('jumper'), 'Pullover (britisch)'], [V('trousers'), 'Hose', V('jeans'), 'Jeans'], [V('shorts'), 'kurze Hose', V('skirt'), 'Rock'],
        [V('dress'), 'Kleid', V('jacket'), 'Jacke'], [V('shoes'), 'Schuhe', V('trainers'), 'Turnschuhe (britisch)'], [V('socks'), 'Socken', V('cap'), 'Kappe, Mütze']
      ])}
      <p><b>trousers, jeans, shorts, glasses</b> gibt es nur in der Mehrzahl: <i>These trousers are new.</i> Willst du von einem Stück sprechen: <i>a pair of trousers</i> (ein Paar Hosen).</p>` },
    { h: 'Eigenschaftswörter (adjectives)', html: `
      <p>Das Adjektiv steht im Englischen <b>vor dem Nomen</b> und verändert sich nie, auch nicht in der Mehrzahl. Nach <b>be</b> steht es allein.</p>
      ${tab(['', 'Beispiel'], [
        ['vor dem Nomen', V('a red T-shirt') + ' · ' + V('two blue jackets') + ' · ' + V('a long skirt')],
        ['nach be', V('My shoes are new.') + ' · ' + V('The jumper is warm.')],
        ['mehrere Adjektive', V('a big, black bag') + ' · ' + V('a nice green dress')]
      ])}
      <p>Praktische Adjektive: ${V('new')} / ${V('old')} · ${V('big')} / ${V('small')} · ${V('long')} / ${V('short')} · ${V('warm')} / ${V('cool')} · ${V('nice')} · ${V('favourite')} (britisch! amerikanisch <i>favorite</i>).</p>` },
    { h: 'Fragen im Present Simple: do und does', html: `
      <p>Bei Fragen im Present Simple stellst du <b>do</b> oder <b>does</b> an den Satzanfang. Das Verb steht danach in der <b>Grundform</b>, ohne -s.</p>
      ${tab(['Person', 'Frage', 'Kurzantwort'], [
        [E('I, you, we, they'), V('Do you like jeans?') + '<br>' + V('Do they wear a uniform?'), V('Yes, I do.') + ' · ' + V('No, I don’t.')],
        [E('he, she, it'), V('Does she wear a cap?') + '<br>' + V('Does he like green?'), V('Yes, she does.') + ' · ' + V('No, he doesn’t.')]
      ])}
      <p>Mit Fragewort kommt es <b>vor</b> do / does: ${V('What do you wear to school?')} · ${V('Where does she buy her clothes?')} · ${V('What colour do you like?')} · ${V('Which T-shirt do you want?')} Die Frage <i>What are you wearing?</i> (Was trägst du gerade?) gehört schon zum Present Progressive (Kapitel 13).</p>` }
  ],
  merke: `<ul>
    <li>Frage im Present Simple: <b>Do</b> (I, you, we, they) / <b>Does</b> (he, she, it) + Person + <b>Grundform</b>. Kurzantwort: <b>Yes, I do. / No, she doesn’t.</b></li>
    <li>Das Adjektiv steht <b>vor dem Nomen</b> und bleibt gleich: <i>two red T-shirts</i>.</li>
    <li><b>trousers, jeans, shorts</b>: nur Mehrzahl (<i>a pair of jeans</i>).</li>
    <li>Britisch: <b>jumper, trainers, favourite, grey</b>.</li></ul>`,
  fehler: `<p>Typisch sind die deutsche Wortstellung und das doppelte -s: <s>${E('Like you jeans?')}</s> → ${E('Do you like jeans?')} · <s>${E('Does she likes green?')}</s> → ${E('Does she like green?')} · <s>${E('a shirt blue')}</s> → ${E('a blue shirt')} · <s>${E('two reds shirts')}</s> → ${E('two red shirts')} · <s>${E('The trousers is new.')}</s> → ${E('The trousers are new.')}</p>`,
  eltern: `<ul>
    <li>Im Deutschen dreht man bei Fragen einfach das Verb („Magst du …?“), im Englischen kommt <i>do / does</i> dazu. Das ist die zweitgrößte Hürde im ersten Jahr (nach dem -s). Üben Sie die Fragen mündlich im Alltag: <i>Do you want some water? Does Dad work today?</i></li>
    <li>Beim Anziehen am Morgen kann das Kind seine Kleidung benennen (<i>I’m wearing a blue jumper</i>). Mehr zum -ing in Kapitel 13.</li>
    <li>Achten Sie auf <i>trousers</i> und <i>jeans</i>: Sie sind immer Mehrzahl (<i>are</i>, <i>these</i>).</li></ul>`,
  karten: [
    ['T-shirt', 'T-Shirt'], ['jumper', 'Pullover'], ['trousers', 'Hose'], ['jeans', 'Jeans'], ['skirt', 'Rock'], ['trainers', 'Turnschuhe'], ['a pair of socks', 'ein Paar Socken'],
    ['Do you like jeans?', 'Magst du Jeans?'], ['Does she wear a cap?', 'Trägt sie eine Kappe?'], ['Yes, I do.', 'Ja, mag ich / tue ich.'], ['No, he doesn’t.', 'Nein, tut er nicht.'],
    ['a red T-shirt', 'ein rotes T-Shirt'], ['What colour do you like?', 'Welche Farbe magst du?'], ['favourite', 'Lieblings-']
  ],
  pool: [
    A('Wie fragst du „Magst du Jeans?“', ['Do you like jeans?', 'Like you jeans?', 'Does you like jeans?', 'Are you like jeans?'], 0, 'Do + you + Grundform.'),
    A('Wie fragst du „Trägt er eine Kappe?“', ['Does he wear a cap?', 'Do he wear a cap?', 'Does he wears a cap?', 'Is he wear a cap?'], 0, 'he → Does + Grundform (ohne -s).'),
    A('Wie antwortest du auf „Does she like pink?“ (ja)', ['Yes, she does.', 'Yes, she likes.', 'Yes, she is.', 'Yes, she do.'], 0, 'Kurzantwort mit does.'),
    A('Wie antwortest du auf „Do you wear a uniform?“ (nein)', ['No, I don’t.', 'No, I doesn’t.', 'No, I am not.', 'No, I not.'], 0, 'No, I don’t.'),
    A('Wie sagst du „ein blaues T-Shirt“?', ['a blue T-shirt', 'a T-shirt blue', 'a blues T-shirt', 'one blue T-shirts'], 0, 'Das Adjektiv steht vor dem Nomen.'),
    A('Wie sagst du „zwei rote Röcke“?', ['two red skirts', 'two reds skirts', 'two red skirt', 'two skirts reds'], 0, 'Adjektive bleiben in der Mehrzahl gleich.'),
    A('Welches Wort passt: „My trousers ___ new.“', ['are', 'is', 'am', 'be'], 0, 'trousers ist Mehrzahl: are.'),
    A('Wie fragst du „Welche Farbe magst du?“', ['What colour do you like?', 'What colour you like?', 'Which colour likes you?', 'What colour does you like?'], 0, 'Fragewort + do + you + Grundform.'),
    Z('Ordne zu: do oder does?', ['Do …', 'Does …'], [['you', 0], ['she', 1], ['they', 0], ['he', 1], ['we', 0], ['it', 1]], 'I, you, we, they → do; he, she, it → does.'),
    Z('Ordne zu: Kleidung oder Farbe?', ['Kleidung', 'Farbe'], [['jumper', 0], ['purple', 1], ['skirt', 0], ['yellow', 1], ['socks', 0], ['brown', 1]], 'jumper, skirt, socks = Kleidung; purple, yellow, brown = Farben.'),
    L('___ you like this jumper? – Yes, I do.', ['do', 'Do'], 'Frage mit you: Do you like …?', 'Setze do oder does ein.'),
    L('___ she wear trainers? – No, she doesn’t.', ['does', 'Does'], 'Frage mit she: Does she wear …?', 'Setze do oder does ein.'),
    L('___ your brother like football? – Yes, he does.', ['does', 'Does'], 'Frage mit he / brother: Does he like …?', 'Setze do oder does ein.'),
    L('Does he like green? – No, he ___ .', ['doesn’t', 'does not'], 'Kurzantwort verneint: No, he doesn’t.', 'Setze die Kurzantwort ein.'),
    L('I’ve got a ___ T-shirt. (rot)', ['red'], 'red = rot.', 'Schreibe die Farbe.'),
    L('I’ve got a pair of ___ . (Schuhe, Mehrzahl)', ['shoes'], 'a pair of shoes = ein Paar Schuhe.', 'Schreibe das Wort.'),
    K('Klicke alle Farben an.', 'My *red* jumper and my *blue* jeans are new but my *green* cap is old', 'red, blue, green sind Farben.'),
    K('Klicke alle Wörter an, die Kleidung nennen.', 'She wears a *dress* and *shoes* and *socks* in her room', 'dress, shoes, socks sind Kleidungsstücke.'),
    S('Ordne die Wörter zu einer Frage.', ['Do', 'you', 'wear', 'a', 'uniform', 'at', 'school'], 'Do you wear a uniform at school?', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'colour', 'does', 'she', 'like'], 'What colour does she like?', true),
    H('Does he wear a cap? – Yes, he does.', 'Du hörst ein Gespräch. Was trägt er?', ['eine Kappe', 'einen Hut', 'eine Jacke', 'Schuhe'], 0, 'cap = Kappe.'),
    H('I like my new green jumper.', 'Du hörst einen Satz. Was gefällt der Person?', ['ihr neuer grüner Pullover', 'ihre alte grüne Jacke', 'ihre neue graue Hose', 'ihr neues grünes Kleid'], 0, 'new green jumper = neuer grüner Pullover.'),
    D('Do you like my jacket?', ['Do you like my jacket?'], 'Do you like my jacket? = Gefällt dir meine Jacke?'),
    D('She doesn’t wear a skirt.', ['She doesn’t wear a skirt.', 'She does not wear a skirt.'], 'She doesn’t wear a skirt. = Sie trägt keinen Rock.')
  ]
});
