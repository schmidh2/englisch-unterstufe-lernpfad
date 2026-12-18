/* More! 4, Unit 9: More than looks (Aussehen, Vermutungen mit might / may / could, Hochzeiten und Kulturen, Personenbeschreibung). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u9'), {
  kurz: 'Aussehen beschreiben und Vorurteile hinterfragen, Vermutungen mit might, may, could und must ausdrücken, über Bräuche (Hochzeiten) sprechen und eine Person beschreiben.',
  voraus: ['j2u7', 'j2u10'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'S4a', 'S4b', 'M', 'K'],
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
    { h: 'Aussehen beschreiben: mehr als nur Äußeres', html: `
      <p>Beim <b>Beschreiben</b> einer Person kommt die Reihenfolge der Adjektive vor das Nomen: <i>a tall young man with short dark hair</i> (Größe, Alter, Haare). So sagst du es:</p>
      ${tab(['English', 'Deutsch'], [
        [V('tall') + ' · ' + V('short') + ' · ' + V('slim') + ' · ' + V('well-built') + ' · ' + V('young') + ' · ' + V('middle-aged') + ' · ' + V('elderly'), 'groß · klein · schlank · kräftig · jung · mittleren Alters · älter'],
        [V('straight hair') + ' · ' + V('curly hair') + ' · ' + V('wavy hair') + ' · ' + V('bald') + ' · ' + V('blond') + ' · ' + V('dark'), 'glatte · lockige · gewellte Haare · kahl · blond · dunkel'],
        [V('She has blue eyes.') + ' · ' + V('He wears glasses.') + ' · ' + V('She has freckles.') + ' · ' + V('He has a beard.'), 'Sie hat blaue Augen. · Er trägt eine Brille. · Sie hat Sommersprossen. · Er hat einen Bart.'],
        [V('friendly') + ' · ' + V('shy') + ' · ' + V('funny') + ' · ' + V('honest') + ' · ' + V('creative') + ' · ' + V('kind'), 'freundlich · schüchtern · lustig · ehrlich · kreativ · nett']
      ])}
      <p>Aber: <b>Don’t judge a book by its cover</b> (Beurteile ein Buch nicht nach dem Umschlag). Du kannst von außen oft nicht erkennen, <b>wie</b> jemand ist. Mit <i>might / could</i> bleibst du vorsichtig: <i>She might be shy, but she could also be very funny.</i> Und: <i>Appearances can be misleading.</i> (Der Schein kann trügen.)</p>` },
    { h: 'Bräuche und Kulturen: Hochzeiten', html: `
      <p>Jede Kultur feiert Feste auf eigene Art. Bei <b>Hochzeiten</b> unterscheiden sich Kleidung, Musik, Essen und Bräuche. Wortschatz: ${V('wedding')} · ${V('bride')} · ${V('groom')} · ${V('guest')} · ${V('ceremony')} · ${V('tradition')} · ${V('custom')} · ${V('to get married')} · ${V('to celebrate')} (Hochzeit · Braut · Bräutigam · Gast · Zeremonie · Tradition · Brauch · heiraten · feiern).</p>
      ${tab(['Beispiel (erfunden und allgemein)', 'Deutsch'], [
        [V('In some countries the bride wears white.'), 'In manchen Ländern trägt die Braut Weiß.'],
        [V('In other countries she wears red or gold.'), 'In anderen Ländern trägt sie Rot oder Gold.'],
        [V('Guests might throw rice or flowers.'), 'Gäste werfen vielleicht Reis oder Blumen.'],
        [V('The celebration can last for several days.'), 'Die Feier kann mehrere Tage dauern.']
      ])}
      <p>Wenn du etwas über einen Brauch <b>nicht sicher</b> weißt, sagst du: <i>I’m not sure, but I think …, It might be a tradition in …</i> Und du bist <b>respektvoll</b>: <i>Every culture is different, and that’s interesting.</i> Frage lieber nach: <i>What does that mean? Why do you do it this way?</i></p>` },
    { h: 'Eine Diskussion führen und eine Personenbeschreibung schreiben', html: `
      <p>Für eine <b>Gruppendiskussion</b> brauchst du Wendungen, mit denen du <b>Meinungen</b> äußerst, <b>unterbrichst</b> und <b>beim Thema bleibst</b>:</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Meinung äußern', V('In my opinion …') + ' · ' + V('I think … because …') + ' · ' + V('As far as I’m concerned, …')],
        ['Vermutung', V('He might be right.') + ' · ' + V('That could be true.')],
        ['Nachfragen', V('What do you mean?') + ' · ' + V('Can you give an example?')],
        ['Zusammenfassen', V('So we agree that …') + ' · ' + V('To sum up, …')]
      ])}
      <p>Muster einer <b>Personenbeschreibung</b> (erfunden): <i>My cousin Leo is fifteen. He is tall and slim, with short curly hair and green eyes. He often wears a red cap. At first, people think he might be shy, but he is actually very funny and kind. He loves drawing, and he could become a graphic designer one day. In my opinion, Leo is more than his looks: he is creative and loyal.</i></p>
      <p>Aufbau: Wer? Alter – Aussehen – Charakter – Besonderes – eigene Meinung. Verwende <b>Present Simple</b> und achte auf die <b>Reihenfolge der Adjektive</b>.</p>` }
  ],
  merke: `<ul>
    <li><b>might / may / could + Grundform</b> = vielleicht (<i>She might be late.</i>); <b>must</b> = bestimmt (<i>He must be tired.</i>); <b>can’t</b> = kann nicht sein (<i>That can’t be true.</i>).</li>
    <li>Kein <i>-s</i> und kein <i>to</i> nach might / may / could.</li>
    <li>Verneint: <i>might not / may not</i> (vielleicht nicht) ≠ <i>can’t</i> (sicher nicht).</li>
    <li>Adjektivreihenfolge: <i>a tall young man with short dark hair</i>; <b>Don’t judge a book by its cover.</b></li>
    <li>Diskussion: <i>In my opinion … What do you mean? To sum up, …</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('She might to come.')}</s> → ${E('She might come.')} · <s>${E('He mights be tired.')}</s> → ${E('He might be tired.')} · <s>${E('It can’t be raining maybe.')}</s> → ${E('It might be raining.')} · <s>${E('Maybe he might come.')}</s> (doppelt) → ${E('He might come.')} / ${E('Maybe he’ll come.')} · <s>${E('He has a long beard black.')}</s> → ${E('He has a long black beard.')}</p>`,
  eltern: `<ul>
    <li><b>might, may, could</b> sind im Deutschen mit „könnte / vielleicht / dürfte“ zu übersetzen. Wichtig: nach ihnen steht <b>immer die Grundform</b> (ohne to, ohne -s).</li>
    <li>Das Thema „Aussehen und Vorurteile“ ist ein guter Anlass, über Respekt zu sprechen: Was sagt das Äußere wirklich über einen Menschen aus?</li>
    <li>Bräuche und Kulturen: Fragen Sie Ihr Kind, welche Feste es kennt und wie in anderen Ländern gefeiert wird. Die Beispiele im Kapitel sind allgemein gehalten und erheben keinen Anspruch auf Vollständigkeit.</li>
    <li>Die Personenbeschreibung gelingt gut als Übung mit einem Familienfoto.</li></ul>`,
  karten: [
    ['might', 'könnte, vielleicht'], ['may', 'könnte, vielleicht, dürfen'], ['could', 'könnte'], ['must be', 'muss sein (bestimmt)'], ['can’t be', 'kann nicht sein'], ['tall', 'groß'], ['slim', 'schlank'], ['curly hair', 'lockige Haare'],
    ['straight hair', 'glatte Haare'], ['bald', 'kahl'], ['freckles', 'Sommersprossen'], ['beard', 'Bart'], ['shy', 'schüchtern'], ['honest', 'ehrlich'], ['kind', 'nett, freundlich'], ['appearance', 'Aussehen'],
    ['wedding', 'Hochzeit'], ['bride', 'Braut'], ['groom', 'Bräutigam'], ['guest', 'Gast'], ['custom', 'Brauch'], ['tradition', 'Tradition'], ['Don’t judge a book by its cover.', 'Urteile nicht nach dem Äußeren.'], ['What do you mean?', 'Was meinst du damit?']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['She might be late.', 'She might to be late.', 'She mights be late.', 'She might being late.'], 0, 'might + Grundform.'),
    A('Welcher Satz ist richtig?', ['It may rain tonight.', 'It may to rain tonight.', 'It mays rain tonight.', 'It may raining tonight.'], 0, 'may + Grundform.'),
    A('Was bedeutet „He must be tired.“?', ['Er ist bestimmt müde.', 'Er muss müde werden.', 'Er darf müde sein.', 'Er ist vielleicht müde.'], 0, 'must be = bestimmt.'),
    A('Was bedeutet „That can’t be true.“?', ['Das kann nicht stimmen.', 'Das darf nicht stimmen.', 'Das stimmt vielleicht.', 'Das muss stimmen.'], 0, 'can’t be = kann nicht sein.'),
    A('Welcher Satz ist am sichersten?', ['He must be at home.', 'He might be at home.', 'He may be at home.', 'He could be at home.'], 0, 'must = fast sicher.'),
    A('Welcher Satz ist am wenigsten sicher?', ['He might be at home.', 'He must be at home.', 'He can’t be at home.', 'He is at home.'], 0, 'might = vielleicht.'),
    A('Welcher Satz bedeutet „Sie kommen vielleicht nicht“?', ['They might not come.', 'They can’t come.', 'They mustn’t come.', 'They didn’t come.'], 0, 'might not.'),
    A('Wie lautet die richtige Adjektivreihenfolge?', ['a tall young man with short dark hair', 'a young tall man with dark short hair', 'a man tall young with hair short dark', 'a short dark man with tall young hair'], 0, 'Größe, Alter, Haare.'),
    A('Was bedeutet „bald“?', ['kahl', 'blond', 'lockig', 'dunkel'], 0, 'bald = kahl.'),
    A('Was bedeutet „freckles“?', ['Sommersprossen', 'Falten', 'Zöpfe', 'Narben'], 0, 'freckles = Sommersprossen.'),
    A('Was bedeutet „Don’t judge a book by its cover“?', ['Urteile nicht nach dem Äußeren.', 'Lies keine Bücher.', 'Kauf nur schöne Bücher.', 'Beurteile Bücher genau.'], 0, 'Sprichwort.'),
    A('Was bedeutet „bride“?', ['Braut', 'Bräutigam', 'Gast', 'Zeremonie'], 0, 'bride = Braut.'),
    A('Was bedeutet „groom“ bei einer Hochzeit?', ['Bräutigam', 'Braut', 'Gast', 'Zeuge'], 0, 'groom = Bräutigam.'),
    A('Wie fragst du nach einer Erklärung?', ['What do you mean?', 'What do you make?', 'What mean you?', 'How do you mean?'], 0, 'What do you mean?'),
    A('Wie schließt du eine Diskussion ab?', ['To sum up, we agree that …', 'To begin, we …', 'On the one hand, …', 'By the way, …'], 0, 'To sum up = zusammenfassend.'),
    Z('Wie sicher ist die Aussage?', ['ziemlich sicher', 'vielleicht', 'ziemlich unmöglich'], [['must be', 0], ['might be', 1], ['could be', 1], ['may be', 1], ['can’t be', 2], ['couldn’t be', 2]], 'must = sicher; might / may / could = vielleicht; can’t = unmöglich.'),
    Z('Haare, Körper oder Charakter?', ['Haare', 'Körper', 'Charakter'], [['curly', 0], ['bald', 0], ['tall', 1], ['slim', 1], ['shy', 2], ['honest', 2]], 'curly, bald / tall, slim / shy, honest.'),
    Z('Hochzeit oder Aussehen?', ['Hochzeit', 'Aussehen'], [['bride', 0], ['guest', 0], ['ceremony', 0], ['freckles', 1], ['beard', 1], ['curly hair', 1]], 'wedding vocabulary / appearance.'),
    Z('Richtig oder falsch?', ['richtig', 'falsch'], [['She might come.', 0], ['She might to come.', 1], ['He may be late.', 0], ['He mays be late.', 1], ['It could rain.', 0], ['It could to rain.', 1]], 'might / may / could + Grundform.'),
    L('She ___ be late. (vielleicht: might)', ['might', 'may', 'could'], 'might / may / could.', 'Setze ein Modalverb ein.'),
    L('He looks very tired. He ___ be ill. (bestimmt)', ['must'], 'must = bestimmt.', 'Setze ein Modalverb ein.'),
    L('That ___ be true. It’s impossible! (kann nicht)', ['can’t', 'cannot', 'couldn’t'], 'can’t be.', 'Setze ein Modalverb ein.'),
    L('It ___ snow tonight. (may)', ['may'], 'may.', 'Setze das Modalverb ein.'),
    L('They might not ___ . (come)', ['come'], 'might not come.', 'Setze die Grundform ein.'),
    L('She is a tall young woman with long ___ hair. (dunkles)', ['dark'], 'dark.', 'Setze das fehlende Wort ein.'),
    L('He has a long black ___. (Bart)', ['beard'], 'beard.', 'Setze das fehlende Wort ein.'),
    L('She is not talkative. She is quite ___. (schüchtern)', ['shy'], 'shy.', 'Setze das fehlende Wort ein.'),
    L('Don’t judge a book by its ___. (Umschlag)', ['cover'], 'cover.', 'Setze das fehlende Wort ein.'),
    L('The bride and the ___ danced first. (Bräutigam)', ['groom'], 'groom.', 'Setze das fehlende Wort ein.'),
    L('A wedding ___ can last for several days.', ['celebration', 'ceremony'], 'celebration / ceremony.', 'Setze ein Wort ein.'),
    L('What do you ___? (meinen)', ['mean'], 'What do you mean?', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Modalverben der Vermutung an.', 'She *might* be late and he *may* be at home and it *could* rain but that *can’t* be true', 'might, may, could, can’t.'),
    K('Klicke alle Wörter an, die Aussehen beschreiben.', 'He is *tall* with *curly* hair and a *beard* and she has *freckles* and *blue* eyes', 'tall, curly, beard, freckles, blue.'),
    K('Klicke alle Wörter an, die Charakter beschreiben.', 'She is *shy* but *funny* and he is *honest* and *kind* but not very tall', 'shy, funny, honest, kind.'),
    K('Klicke alle Wörter an, die zu einer Hochzeit passen.', 'The *bride* and the *groom* and all the *guests* celebrated the *wedding* with music', 'bride, groom, guests, wedding.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'might', 'be', 'late'], 'She might be late.', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'must', 'be', 'very', 'tired'], 'He must be very tired.', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'may', 'rain', 'tonight'], 'It may rain tonight.', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'is', 'a', 'tall', 'young', 'man'], 'He is a tall young man.', true),
    H('She might be shy, but she could also be really funny. You can’t judge people by how they look.', 'Was sagt die Person?', ['Man kann Menschen nicht nach ihrem Aussehen beurteilen.', 'Sie ist sicher schüchtern.', 'Sie mag keine lustigen Menschen.', 'Sie ist sicher lustig.'], 0, 'can’t judge by looks.'),
    H('Where’s Tom? – I’m not sure. He might be at the gym, or he could be at home.', 'Weiß die Person, wo Tom ist?', ['Nein, sie vermutet nur.', 'Ja, im Fitnessstudio.', 'Ja, zu Hause.', 'Ja, in der Schule.'], 0, 'might / could = vermutet.'),
    H('In some countries the bride wears red and the celebration can last for several days.', 'Was trägt die Braut in manchen Ländern?', ['Rot', 'Weiß', 'Schwarz', 'Blau'], 0, 'red.'),
    D('She might be late.', ['She might be late.'], 'Sie kommt vielleicht zu spät.'),
    D('Don’t judge a book by its cover.', ['Don’t judge a book by its cover.', 'Do not judge a book by its cover.'], 'Urteile nicht nach dem Äußeren.'),
    D('What do you mean?', ['What do you mean?'], 'Was meinst du?')
  ]
});
