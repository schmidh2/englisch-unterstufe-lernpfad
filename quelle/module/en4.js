/* Kapitel 4: Where is it? (there is, there are, Ortswörter, Tiere). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en4'), {
  inhalt: [
    { h: 'there is und there are', html: `
      <p>Wenn du sagst, dass es etwas <b>gibt</b>, benutzt du <b>there is</b> (Einzahl) oder <b>there are</b> (Mehrzahl). Das Deutsche „es gibt“ gibt es im Englischen so nicht, <i>it gives</i> ist falsch!</p>
      ${tab(['', 'Einzahl', 'Mehrzahl'], [
        ['Aussage', V('There is a desk in my room.') + '<br>' + V('There’s a cat in the garden.'), V('There are two chairs in my room.')],
        ['Verneinung', V('There isn’t a TV in my room.'), V('There aren’t any pictures.')],
        ['Frage', V('Is there a bed?') + '<br>' + V('Yes, there is. · No, there isn’t.'), V('Are there any books?') + '<br>' + V('Yes, there are. · No, there aren’t.')]
      ])}
      <p>Ob <i>is</i> oder <i>are</i> kommt, richtet sich nach dem, was danach genannt wird: <i>There is a ball and two books</i> (das erste Wort entscheidet in der Alltagssprache). In der Verneinung und Frage mit Mehrzahl steht <b>any</b> (mehr in Kapitel 9).</p>` },
    { h: 'Wo ist es? Ortswörter', html: `
      ${tab(['English', 'Deutsch', 'Beispiel'], [
        [E('in'), 'in', V('The pen is in the bag.')], [E('on'), 'auf, an', V('The book is on the desk.')], [E('under'), 'unter', V('The cat is under the bed.')],
        [E('next to'), 'neben', V('The lamp is next to the bed.')], [E('behind'), 'hinter', V('The ball is behind the door.')], [E('in front of'), 'vor', V('The bike is in front of the house.')],
        [E('between'), 'zwischen', V('The cat is between the two chairs.')]
      ])}
      <p>Frage mit <b>Where</b>: ${V('Where is the parrot?')} – ${V('It’s on the tree.')} (Singular: <i>is</i>) · ${V('Where are my shoes?')} – ${V('They’re under the bed.')} (Plural: <i>are</i>).</p>` },
    { h: 'Tiere im Park', html: `
      ${tab(['English', 'Deutsch', 'English', 'Deutsch'], [
        [V('parrot'), 'Papagei', V('monkey'), 'Affe'], [V('elephant'), 'Elefant', V('tiger'), 'Tiger'], [V('penguin'), 'Pinguin', V('zebra'), 'Zebra'],
        [V('snake'), 'Schlange', V('bird'), 'Vogel'], [V('rabbit'), 'Kaninchen', V('horse'), 'Pferd']
      ])}
      <p>Mit ${V('There are three monkeys in the tree.')} beschreibst du ein Bild. Üb das laut: Schau dich in deinem Zimmer um und sag fünf Sätze mit <i>There is …</i> und <i>There are …</i>.</p>` }
  ],
  merke: `<ul>
    <li><b>There is</b> + Einzahl, <b>there are</b> + Mehrzahl. Kurzform: <b>there’s</b>. Verneinung: <b>isn’t / aren’t</b>.</li>
    <li>Frage: <b>Is there …? Are there …?</b> Kurzantwort: <b>Yes, there is. / No, there aren’t.</b></li>
    <li>Ortswörter: <b>in, on, under, next to, behind, in front of, between</b>.</li>
    <li><b>Where is …? / Where are …?</b> fragt nach dem Ort.</li></ul>`,
  fehler: `<p>Das deutsche „es gibt“ wird gern wörtlich übersetzt: <s>${E('It gives a desk in my room.')}</s> <s>${E('Has it a desk?')}</s> → ${E('There is a desk in my room.')} Und bei der Mehrzahl: <s>${E('There is two chairs.')}</s> → ${E('There are two chairs.')} Auch das Ortswort muss stimmen: <s>${E('The book is at the desk.')}</s> → ${E('on the desk')}.</p>`,
  eltern: `<ul>
    <li>Lassen Sie Ihr Kind sein Zimmer oder die Küche beschreiben: <i>There is a lamp on the desk. There are two books under the bed.</i></li>
    <li>Spielen Sie „Where is it?“: Verstecken Sie einen kleinen Gegenstand, das Kind fragt <i>Is it in the box? Is it under the book?</i> Das übt die Fragen und die Ortswörter gleichzeitig.</li>
    <li>Der häufigste Fehler ist „It gives …“ (nach „es gibt“). Wenn Sie ihn hören, sagen Sie einfach den richtigen Satz zurück, ohne zu schimpfen.</li></ul>`,
  karten: [
    ['There is a desk in my room.', 'In meinem Zimmer gibt es einen Schreibtisch.'], ['There are two chairs.', 'Es gibt zwei Stühle.'], ['Is there a bed?', 'Gibt es ein Bett?'], ['Yes, there is.', 'Ja, gibt es.'],
    ['No, there aren’t.', 'Nein, gibt es nicht (Mehrzahl).'], ['under', 'unter'], ['next to', 'neben'], ['behind', 'hinter'], ['in front of', 'vor'], ['between', 'zwischen'],
    ['Where is the parrot?', 'Wo ist der Papagei?'], ['monkey', 'Affe'], ['elephant', 'Elefant'], ['penguin', 'Pinguin']
  ],
  pool: [
    A('Wie sagst du „In meinem Zimmer gibt es ein Bett“?', ['There is a bed in my room.', 'It gives a bed in my room.', 'There have a bed in my room.', 'There are a bed in my room.'], 0, 'there is + Einzahl.'),
    A('Welche Form passt: „There ___ three monkeys.“', ['are', 'is', 'am', 'be'], 0, 'Mehrzahl → there are.'),
    A('Welche Form passt: „___ there a cat in the garden?“', ['Is', 'Are', 'Does', 'Has'], 0, 'Einzahl → Is there …?'),
    A('Wie antwortest du auf „Are there any books?“ (nein)', ['No, there aren’t.', 'No, there isn’t.', 'No, there don’t.', 'No, they aren’t there.'], 0, 'Kurzantwort wiederholt there are: No, there aren’t.'),
    A('Wo ist die Katze? „The cat is ___ the bed.“ (unter dem Bett)', ['under', 'in front of', 'between', 'next'], 0, 'under = unter.'),
    A('Wo ist der Ball? „The ball is ___ the door.“ (hinter der Tür)', ['behind', 'in front of', 'on', 'under'], 0, 'behind = hinter.'),
    A('Welcher Satz ist richtig?', ['The book is on the desk.', 'The book is at the desk.', 'The book is in the desk top.', 'The book is on desk.'], 0, 'Auf einem Tisch liegen = on the desk.'),
    A('Wie fragst du nach dem Ort einer Sache (Einzahl)?', ['Where is the pen?', 'Where are the pen?', 'Where the pen is?', 'What is the pen?'], 0, 'Where is …? Das Verb steht vor dem Nomen.'),
    Z('Ordne zu: there is oder there are?', ['There is …', 'There are …'], [['a pen', 0], ['two pens', 1], ['an apple', 0], ['three apples', 1], ['a bird', 0], ['four birds', 1]], 'Einzahl: there is, Mehrzahl: there are.'),
    Z('Ordne zu: Oben oder unten?', ['höher als etwas', 'tiefer als etwas'], [['on', 0], ['under', 1], ['above', 0], ['below', 1]], 'on und above sind höher, under und below tiefer.'),
    L('There ___ a parrot in the tree.', ['is'], 'Ein Papagei: Einzahl, there is.', 'Setze is oder are ein.'),
    L('There ___ two zebras in the zoo.', ['are'], 'Zwei Zebras: Mehrzahl, there are.', 'Setze is oder are ein.'),
    L('There ___ any pictures in my room. (nicht)', ['aren’t', 'are not'], 'There aren’t any pictures. = Es gibt keine Bilder.', 'Setze die Verneinung ein.'),
    L('The lamp is ___ to the bed. (neben)', ['next'], 'next to = neben.', 'Setze das fehlende Wort ein.'),
    L('Where ___ my shoes? – They’re under the bed.', ['are'], 'shoes = Mehrzahl → Where are …?', 'Setze die richtige Form von „be“ ein.'),
    L('The bike is in ___ of the house. (vor)', ['front'], 'in front of = vor.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Ortswörter an.', 'The cat is *under* the bed and the ball is *behind* the door *next* to the box', 'under, behind und next (to) sagen, wo etwas ist.'),
    K('Klicke alle Tiere an.', 'There are two *penguins* and a *tiger* and a *parrot* in the park', 'penguins, tiger und parrot sind Tiere.'),
    S('Ordne die Wörter zu einem Satz.', ['There', 'is', 'a', 'cat', 'under', 'the', 'bed'], 'There is a cat under the bed.', true),
    S('Ordne die Wörter zu einer Frage.', ['Are', 'there', 'any', 'books', 'on', 'the', 'desk'], 'Are there any books on the desk?', true),
    H('There are two monkeys in the tree.', 'Du hörst einen Satz. Wo sind die Tiere?', ['im Baum', 'unter dem Baum', 'hinter dem Haus', 'im Zoo'], 0, 'in the tree = im Baum.'),
    H('The parrot is next to the elephant.', 'Du hörst einen Satz. Wo ist der Papagei?', ['neben dem Elefanten', 'hinter dem Elefanten', 'unter dem Elefanten', 'vor dem Elefanten'], 0, 'next to = neben.'),
    D('There is a desk in my room.', ['There is a desk in my room.', 'There’s a desk in my room.'], 'There is a desk in my room. = In meinem Zimmer gibt es einen Schreibtisch.'),
    D('Where is the cat?', ['Where is the cat?', 'Where’s the cat?'], 'Where is the cat? = Wo ist die Katze?')
  ]
});
