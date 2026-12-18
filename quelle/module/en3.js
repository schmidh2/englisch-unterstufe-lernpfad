/* Kapitel 3: In my classroom (a / an, Mehrzahl, Aufforderungen, Dinge im Klassenzimmer). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en3'), {
  inhalt: [
    { h: 'Dinge im Klassenzimmer', html: `
      ${tab(['English', 'Deutsch', 'English', 'Deutsch'], [
        [V('book'), 'Buch', V('pen'), 'Kugelschreiber'], [V('pencil'), 'Bleistift', V('rubber'), 'Radiergummi (britisch)'], [V('ruler'), 'Lineal', V('bag'), 'Tasche'],
        [V('desk'), 'Schreibtisch, Pult', V('chair'), 'Sessel, Stuhl'], [V('board'), 'Tafel', V('window'), 'Fenster'], [V('door'), 'Tür', V('teacher'), 'Lehrer, Lehrerin'],
        [V('tablet'), 'Tablet', V('notebook'), 'Heft']
      ])}
      <p>Im britischen Englisch heißt der Radiergummi <b>rubber</b> (amerikanisch: <i>eraser</i>). Frage nach einem Wort mit ${V('What’s this in English?')} – ${V('It’s a pen.')}</p>` },
    { h: 'a oder an?', html: `
      <p>Vor einem Nomen im Singular steht <b>a</b> oder <b>an</b> (ein, eine). Entscheidend ist der <b>Laut</b>, nicht der Buchstabe:</p>
      ${tab(['Regel', 'Beispiele'], [
        ['<b>an</b> vor einem Vokal-<b>Laut</b> (a, e, i, o, u)', V('an apple') + ' · ' + V('an orange') + ' · ' + V('an umbrella') + ' · ' + V('an hour', 'an hour') + ' (h wird nicht gesprochen)'],
        ['<b>a</b> vor einem Konsonanten-<b>Laut</b>', V('a book') + ' · ' + V('a desk') + ' · ' + V('a university') + ' (klingt wie „ju“) · ' + V('a one-euro coin')]
      ])}
      <p>Bei <b>Namen von Dingen in der Mehrzahl</b> und bei Stoffen steht kein <i>a</i>: <i>two books</i>, nicht <s>a two books</s>.</p>` },
    { h: 'Die Mehrzahl (plural)', html: `
      ${tab(['Regel', 'Beispiel'], [
        ['meistens <b>+ s</b>', V('book → books') + ' · ' + V('pen → pens')],
        ['nach <b>s, x, ch, sh</b>: <b>+ es</b>', V('box → boxes') + ' · ' + V('watch → watches') + ' · ' + V('class → classes')],
        ['Konsonant + <b>y</b>: <b>y → ies</b>', V('baby → babies') + ' · ' + V('story → stories') + ' (aber: boy → boys)'],
        ['<b>unregelmäßig</b>, auswendig lernen', V('child → children') + ' · ' + V('man → men') + ' · ' + V('woman → women') + ' · ' + V('person → people') + ' · ' + V('foot → feet') + ' · ' + V('tooth → teeth') + ' · ' + V('mouse → mice') + ' · ' + V('fish → fish')]
      ])}
      <p>Die Wörter <b>people</b> (Leute) und <b>children</b> (Kinder) sind schon Mehrzahl, du hängst kein s an.</p>` },
    { h: 'Aufforderungen (imperatives)', html: `
      <p>Befehle und Bitten bildest du mit der Grundform des Verbs, ohne „you“. Verneint wird mit <b>Don’t</b>. Mit <b>please</b> klingt es höflich. Mit <b>Let’s</b> (= let us) machst du einen Vorschlag für alle.</p>
      ${tab(['English', 'Deutsch'], [
        [V('Open your book, please.'), 'Öffne bitte dein Buch.'], [V('Listen and repeat.'), 'Hör zu und sprich nach.'], [V('Don’t talk, please.'), 'Sprich bitte nicht.'],
        [V('Look at the board.'), 'Schau auf die Tafel.'], [V('Work with a partner.'), 'Arbeite mit einem Partner.'], [V('Let’s start!'), 'Fangen wir an!']
      ])}` }
  ],
  merke: `<ul>
    <li><b>an</b> vor Vokal<b>laut</b> (<i>an apple, an hour</i>), sonst <b>a</b> (<i>a book, a university</i>).</li>
    <li>Mehrzahl: <b>+ s</b>, nach s / x / ch / sh <b>+ es</b>, Konsonant + y → <b>ies</b>. Unregelmäßig: <b>children, men, women, people, feet, teeth, mice, fish</b>.</li>
    <li>Aufforderung = Grundform: <b>Open your book.</b> Verneint: <b>Don’t talk.</b> Vorschlag: <b>Let’s start.</b></li>
    <li>Britisch: <b>rubber</b> (Radiergummi).</li></ul>`,
  fehler: `<p>Typisch sind die deutsche Mehrzahl und das falsche <b>a</b>: <s>${E('a apple')}</s> → ${E('an apple')} · <s>${E('two childs')}</s> → ${E('two children')} · <s>${E('peoples')}</s> → ${E('people')} · <s>${E('This is a books.')}</s> → ${E('These are books.')} · <s>${E('You open your book!')}</s> (klingt unhöflich und falsch) → ${E('Open your book.')}</p>`,
  eltern: `<ul>
    <li>„a“ und „an“ unterscheidet man nach dem <b>Klang</b>. Lassen Sie Ihr Kind das Wort laut sagen: Beginnt es mit einem Selbstlaut, kommt <i>an</i>.</li>
    <li>Die unregelmäßigen Mehrzahlformen (<i>children, men, mice</i>) sind Lernstoff. Eine Karteikarte pro Wort genügt, die Abfragekarten dieses Kapitels bieten sie an.</li>
    <li>Die Aufforderungen aus dem Unterricht (<i>Open your book, Listen, Don’t talk</i>) sind eine schöne Übung: Spielen Sie „Simon says“ auf Englisch.</li></ul>`,
  karten: [
    ['book', 'Buch'], ['pen', 'Kugelschreiber'], ['rubber', 'Radiergummi'], ['ruler', 'Lineal'], ['desk', 'Schreibtisch'], ['board', 'Tafel'], ['an apple', 'ein Apfel'], ['two children', 'zwei Kinder'],
    ['one man, two men', 'ein Mann, zwei Männer'], ['Open your book.', 'Öffne dein Buch.'], ['Listen and repeat.', 'Hör zu und sprich nach.'], ['Don’t talk, please.', 'Sprich bitte nicht.'], ['Let’s start!', 'Fangen wir an!'], ['What’s this in English?', 'Wie heißt das auf Englisch?']
  ],
  pool: [
    A('Welches Wort passt: „This is ___ umbrella.“', ['an', 'a', 'the a', 'two'], 0, 'umbrella beginnt mit einem Vokallaut: an umbrella.'),
    A('Welches Wort passt: „She has ___ book.“', ['a', 'an', 'two', 'any'], 0, 'book beginnt mit einem Konsonantenlaut: a book.'),
    A('Welches Wort passt: „It’s ___ hour.“', ['an', 'a', 'the a', 'one'], 0, 'Das h in „hour“ spricht man nicht: an hour.'),
    A('Welches Wort passt: „He goes to ___ university.“', ['a', 'an', 'the an', 'two'], 0, 'university klingt wie „ju…“, also ein Konsonantenlaut: a university.'),
    A('Wie heißt die Mehrzahl von „box“?', ['boxes', 'boxs', 'boxies', 'boxen'], 0, 'Nach x kommt -es: boxes.'),
    A('Wie heißt die Mehrzahl von „baby“?', ['babies', 'babys', 'babyes', 'babis'], 0, 'Konsonant + y → ies: babies.'),
    A('Wie heißt die Mehrzahl von „child“?', ['children', 'childs', 'childes', 'childrens'], 0, 'child → children (unregelmäßig).'),
    A('Wie sagst du „Öffne bitte dein Buch“?', ['Open your book, please.', 'You open your book, please.', 'Opens your book, please.', 'To open your book.'], 0, 'Aufforderung: Verb in der Grundform, ohne you.'),
    A('Wie sagst du „Sprich nicht!“?', ['Don’t talk!', 'Not talk!', 'No talking you!', 'Doesn’t talk!'], 0, 'Verneinte Aufforderung: Don’t + Verb.'),
    Z('Ordne zu: a oder an?', ['a', 'an'], [['pen', 0], ['egg', 1], ['desk', 0], ['orange', 1], ['ruler', 0], ['elephant', 1]], 'Vor Vokallauten (egg, orange, elephant) steht an.'),
    Z('Ordne zu: Wie wird die Mehrzahl gebildet?', ['+ s', '+ es', 'unregelmäßig'], [['pen', 0], ['bus', 1], ['child', 2], ['book', 0], ['watch', 1], ['man', 2]], 'pen, book → + s; bus, watch → + es; child, man → unregelmäßig.'),
    L('One tooth, two ___ .', ['teeth'], 'tooth → teeth.', 'Schreibe die Mehrzahl.'),
    L('One woman, two ___ .', ['women'], 'woman → women.', 'Schreibe die Mehrzahl.'),
    L('One class, two ___ .', ['classes'], 'class → classes (nach s kommt -es).', 'Schreibe die Mehrzahl.'),
    L('___ your book, please. (Öffne)', ['open', 'Open'], 'Aufforderung mit dem Verb: Open your book, please.', 'Setze das fehlende Wort ein.'),
    L('___ talk in class, please. (Sprich nicht)', ['don’t', 'Don’t', 'do not', 'Do not'], 'Don’t talk in class. = Sprich nicht im Unterricht.', 'Setze das fehlende Wort ein.'),
    L('What’s this in English? – It’s ___ ruler.', ['a'], 'ruler beginnt mit einem Konsonanten: a ruler.', 'Setze a oder an ein.'),
    K('Klicke alle Wörter an, die in der Mehrzahl stehen.', 'The *children* have two *books* and three *pens* but one *rubber*', 'children, books, pens sind Mehrzahlformen; rubber ist Singular.'),
    K('Klicke alle Aufforderungen (Befehle) an.', '*Listen* to the teacher and *open* your books *Don’t* talk', 'Listen, open und Don’t leiten Aufforderungen ein.'),
    S('Ordne die Wörter zu einer Aufforderung.', ['Open', 'your', 'book', 'please'], 'Open your book, please.', true),
    S('Ordne die Wörter zu einem Satz.', ['Let’s', 'work', 'with', 'a', 'partner'], 'Let’s work with a partner. = Arbeiten wir mit einem Partner.', true),
    H('Please open your books and listen.', 'Du hörst eine Aufforderung. Was sollst du tun?', ['Bücher öffnen und zuhören', 'Bücher schließen und sprechen', 'aufstehen und gehen', 'schreiben und lesen'], 0, 'open your books = öffnet eure Bücher, listen = hört zu.'),
    H('There are two children and three men.', 'Du hörst einen Satz. Wie viele Personen sind es?', ['5', '3', '2', '23'], 0, 'two children + three men = 5 Personen.'),
    D('Don’t talk, please.', ['Don’t talk, please.', 'Do not talk, please.'], 'Don’t talk, please. = Sprich bitte nicht.'),
    D('This is an apple.', ['This is an apple.'], 'an apple: vor einem Vokallaut steht an.')
  ]
});
