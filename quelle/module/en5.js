/* My family (have got, Possessivbegleiter, Genitiv-s). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en5'), {
  inhalt: [
    { h: 'Familienwörter', html: `
      ${tab(['English', 'Deutsch', 'English', 'Deutsch'], [
        [V('mother') + ' · ' + V('mum'), 'Mutter · Mama', V('father') + ' · ' + V('dad'), 'Vater · Papa'], [V('sister'), 'Schwester', V('brother'), 'Bruder'],
        [V('grandmother') + ' · ' + V('grandma'), 'Großmutter · Oma', V('grandfather') + ' · ' + V('grandpa'), 'Großvater · Opa'],
        [V('aunt'), 'Tante', V('uncle'), 'Onkel'], [V('cousin'), 'Cousin, Cousine', V('parents'), 'Eltern'],
        [V('son'), 'Sohn', V('daughter'), 'Tochter'], [V('friend'), 'Freund, Freundin', V('pet'), 'Haustier']
      ])}
      <p>Im britischen Englisch sagt man <b>mum</b> (Mama), im amerikanischen <i>mom</i>. „Eltern“ heißt <b>parents</b> – nicht „relatives“ (das sind alle Verwandten).</p>` },
    { h: 'have got / has got', html: `
      <p>Wenn du sagst, was du <b>hast</b>, benutzt du im britischen Englisch oft <b>have got</b>. Bei he / she / it heißt es <b>has got</b>.</p>
      ${tab(['Person', 'Aussage', 'Verneinung', 'Kurzform'], [
        [E('I, you, we, they'), V('I have got a sister.'), V('I haven’t got a brother.'), V('I’ve got a sister.')],
        [E('he, she, it'), V('She has got a dog.'), V('She hasn’t got a cat.'), V('She’s got a dog.')]
      ])}
      ${tab(['Frage', 'Kurzantwort'], [
        [V('Have you got a brother?'), V('Yes, I have.') + ' · ' + V('No, I haven’t.')], [V('Has he got a pet?'), V('Yes, he has.') + ' · ' + V('No, he hasn’t.')]
      ])}
      <p>In der Frage steht <b>have / has</b> vorne, <b>got</b> bleibt nach dem Namen. In der Kurzantwort lässt du <b>got</b> weg. Bei <b>has</b> ist das <b>-s</b> schon da, du sagst nicht „has gots“.</p>` },
    { h: 'my, your, his, her …', html: `
      ${tab(['Person', 'gehört mir / dir / …', 'Beispiel'], [
        [E('I'), E('my'), V('my brother')], [E('you'), E('your'), V('your mum')], [E('he'), E('his'), V('his sister')], [E('she'), E('her'), V('her dad')],
        [E('it'), E('its'), V('its name')], [E('we'), E('our'), V('our house')], [E('they'), E('their'), V('their parents')]
      ])}
      <p>Wichtig: <b>his</b> oder <b>her</b> hängt davon ab, <b>wem</b> etwas gehört, nicht davon, wie das Wort heißt. Tom und seine Schwester: <i>his sister</i>. Mia und ihr Bruder: <i>her brother</i>. Im Deutschen ist das anders („seine Schwester“, „ihr Bruder“ richten sich nach dem Besitztum).</p>` },
    { h: 'Wem gehört es? Das Genitiv-s', html: `
      <p>Wenn etwas jemandem gehört, hängst du <b>’s</b> an den Namen: ${V('Tom’s sister')} (die Schwester von Tom) · ${V('my mum’s car')} · ${V('Anna’s cat')}. Bei mehreren Personen kommt nur ein Apostroph nach dem s: ${V('my parents’ house')}.</p>
      <p>Die Frage dazu heißt <b>Whose …?</b> (Wessen?): ${V('Whose bag is this?')} – ${V('It’s Mia’s.')}</p>
      <p class="small">Nicht verwechseln: <b>Tom’s</b> kann auch „Tom is“ bedeuten (<i>Tom’s tired</i>). Am Satz erkennst du den Unterschied.</p>` }
  ],
  merke: `<ul>
    <li><b>I / you / we / they have got</b>, <b>he / she / it has got</b>. Verneinung <b>haven’t / hasn’t got</b>. Frage: <b>Have you got …?</b> Antwort: <b>Yes, I have.</b></li>
    <li><b>my, your, his, her, its, our, their</b> richten sich nach dem Besitzer: Tom → <i>his sister</i>, Mia → <i>her brother</i>.</li>
    <li>Besitz mit <b>’s</b>: <i>Tom’s sister</i>, nicht „the sister of Tom“. Mehrzahl: <i>my parents’ house</i>.</li>
    <li>Britisch: <b>mum</b>, amerikanisch: <i>mom</i>.</li></ul>`,
  fehler: `<p>Typisch sind die falsche Form und die deutsche Wortstellung: <s>${E('He have got a dog.')}</s> → ${E('He has got a dog.')} · <s>${E('Have you a brother?')}</s> → ${E('Have you got a brother?')} · <s>${E('the sister of Tom')}</s> → ${E('Tom’s sister')} · <s>${E('Mia has his book.')}</s> (wenn das Buch Mia gehört) → ${E('her book')}.</p>`,
  eltern: `<ul>
    <li>Im Deutschen ist „ihr / sein“ vom Besitztum abhängig, im Englischen vom Besitzer. Das ist eine häufige Fehlerquelle. Fragen Sie: „Wem gehört es – einem Jungen oder einem Mädchen?“</li>
    <li>Üben Sie mit Fotos der Familie: Ihr Kind beschreibt auf Englisch, <i>who is who</i> (<i>This is my dad. He’s got a beard.</i>).</li>
    <li>Das „got“ ist im Britischen üblich. Im Unterricht kommen vielleicht beide Formen vor (<i>I have a dog / I’ve got a dog</i>) – beides ist richtig.</li></ul>`,
  karten: [
    ['mother', 'Mutter'], ['father', 'Vater'], ['sister', 'Schwester'], ['brother', 'Bruder'], ['grandmother', 'Großmutter'], ['grandfather', 'Großvater'],
    ['aunt', 'Tante'], ['uncle', 'Onkel'], ['cousin', 'Cousin, Cousine'], ['parents', 'Eltern'], ['I’ve got a brother.', 'Ich habe einen Bruder.'],
    ['She hasn’t got a sister.', 'Sie hat keine Schwester.'], ['Have you got a pet?', 'Hast du ein Haustier?'], ['Whose bag is this?', 'Wessen Tasche ist das?'], ['Tom’s sister', 'Toms Schwester']
  ],
  pool: [
    A('Welche Form passt: „My sister ___ got a cat.“', ['has', 'have', 'is', 'does'], 0, 'he / she / it → has got.'),
    A('Welche Form passt: „We ___ got two cousins.“', ['have', 'has', 'are', 'do'], 0, 'we → have got.'),
    A('Wie fragst du „Hast du einen Bruder?“', ['Have you got a brother?', 'Do you got a brother?', 'Have you a got brother?', 'Are you got a brother?'], 0, 'Have you got …? Die Frage beginnt mit have.'),
    A('Wie antwortest du auf „Has she got a pet?“ (nein)', ['No, she hasn’t.', 'No, she hasn’t got.', 'No, she doesn’t.', 'No, she isn’t.'], 0, 'Kurzantwort: No, she hasn’t. (ohne got)'),
    A('Tom spricht über seine Schwester. Was sagt er?', ['This is my sister.', 'This is his sister.', 'This is her sister.', 'This is Tom sister.'], 0, 'Tom spricht von sich selbst: my sister.'),
    A('Mia hat einen Bruder. Wie sagst du es über Mia?', ['Mia has got a brother. Her brother is eight.', 'Mia has got a brother. His brother is eight.', 'Mia has got a brother. She brother is eight.', 'Mia has got a brother. Mia brother is eight.'], 0, 'Mia ist weiblich, deshalb her brother.'),
    A('Wie sagst du „Annas Katze“?', ['Anna’s cat', 'the cat of Anna', 'Annas cat', 'Anna cat’s'], 0, 'Besitz: Name + ’s (Anna’s cat).'),
    A('Was bedeutet „parents“?', ['Eltern', 'Verwandte', 'Großeltern', 'Geschwister'], 0, 'parents = Eltern. Verwandte heißt relatives.'),
    Z('Ordne zu: Wer gehört zu Tom, wer zu Mia? (Tom ist ein Junge, Mia ein Mädchen)', ['his …', 'her …'], [['Tom’s mum', 0], ['Mia’s dad', 1], ['Tom’s cat', 0], ['Mia’s book', 1], ['Tom’s bag', 0], ['Mia’s sister', 1]], 'Bei Tom sagst du his, bei Mia her.'),
    Z('Ordne zu: Frau oder Mann?', ['weiblich', 'männlich'], [['aunt', 0], ['uncle', 1], ['grandma', 0], ['grandpa', 1], ['daughter', 0], ['son', 1]], 'aunt, grandma, daughter = weiblich; uncle, grandpa, son = männlich.'),
    L('My brother ___ got a bike.', ['has'], 'he → has got.', 'Setze have oder has ein.'),
    L('I ___ got two sisters.', ['have', '’ve'], 'I → have got (Kurzform I’ve got).', 'Setze have oder has ein.'),
    L('___ you got a pet? – Yes, I have.', ['have', 'Have'], 'Frage: Have you got …?', 'Setze have oder has ein.'),
    L('Is this ___ book? (Tom’s book, Tom ist ein Junge)', ['his'], 'Tom → his.', 'Setze das richtige Wort ein.'),
    L('Mia and ___ mum are in the garden. (Mia’s mum)', ['her'], 'Mia → her.', 'Setze das richtige Wort ein.'),
    LX('She has got a brother. → She ___ a brother. (Kurzform)', ['’s got', 's got', '’s got'], 'She has got = She’s got.', 'Schreibe die Kurzform (mit Apostroph) für „has got“.'),
    L('This is my ___ . (die Schwester meiner Mutter)', ['aunt'], 'Die Schwester der Mutter ist die aunt.', 'Welches Familienwort fehlt?'),
    K('Klicke alle Wörter an, die Besitz anzeigen.', 'This is *my* brother and *his* friend *Tom* has got *our* old bike', 'my, his und our zeigen Besitz.'),
    K('Klicke alle Familienmitglieder an.', 'My *mum* and my *uncle* like pizza but my *grandpa* likes fish and chips', 'mum, uncle, grandpa sind Familienmitglieder.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'has', 'got', 'two', 'brothers'], 'She has got two brothers.', true),
    S('Ordne die Wörter zu einer Frage.', ['Have', 'you', 'got', 'a', 'sister'], 'Have you got a sister?', true),
    H('I’ve got a brother and a sister.', 'Du hörst einen Satz. Was hat die Person?', ['einen Bruder und eine Schwester', 'zwei Brüder und gar keine Schwester', 'zwei Schwestern', 'einen Bruder'], 0, 'brother = Bruder, sister = Schwester.'),
    H('My grandma hasn’t got a car.', 'Du hörst einen Satz. Was bedeutet er?', ['Meine Oma hat kein Auto.', 'Meine Oma hat ein Auto.', 'Mein Opa hat kein Auto.', 'Meine Tante hat ein Auto.'], 0, 'hasn’t got = hat nicht / hat kein.'),
    D('This is Tom’s sister.', ['This is Tom’s sister.', 'This is Toms sister.'], 'Tom’s sister = Toms Schwester (mit Apostroph und s).'),
    D('She has got a dog.', ['She has got a dog.', 'She’s got a dog.'], 'She has got a dog. = Sie hat einen Hund.')
  ]
});
