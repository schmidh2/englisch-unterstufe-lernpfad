/* Food and drink (Essen, Present Simple verneint, a / an / some / any, Häufigkeitswörter). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en9'), {
  inhalt: [
    { h: 'Essen und Trinken', html: `
      ${tab(['English', 'Deutsch', 'English', 'Deutsch'], [
        [V('bread'), 'Brot', V('cheese'), 'Käse'], [V('egg'), 'Ei', V('apple'), 'Apfel'], [V('rice'), 'Reis', V('chicken'), 'Hühnerfleisch'],
        [V('chips'), 'Pommes frites', V('crisps'), 'Chips (Kartoffelchips)'], [V('milk'), 'Milch', V('water'), 'Wasser'], [V('juice'), 'Saft', V('tea'), 'Tee'],
        [V('biscuit'), 'Keks', V('sweets'), 'Süßigkeiten']
      ])}
      <p>Achtung bei britischem und amerikanischem Englisch: <b>chips</b> sind Pommes frites, <b>crisps</b> sind Kartoffelchips (amerikanisch: <i>French fries</i> und <i>chips</i>).</p>` },
    { h: 'Das Present Simple verneint: don’t und doesn’t', html: `
      <p>Die Verneinung bildest du mit <b>do not (don’t)</b> oder <b>does not (doesn’t)</b> und der <b>Grundform</b> des Verbs. Bei <i>doesn’t</i> verschwindet das <b>-s</b> am Verb, weil <i>does</i> es schon trägt.</p>
      ${tab(['Person', 'Verneinung', 'Beispiel'], [
        [E('I, you, we, they'), E('don’t + Verb'), V('I don’t like fish.') + '<br>' + V('They don’t eat meat.')],
        [E('he, she, it'), E('doesn’t + Verb'), V('She doesn’t like milk.') + '<br>' + V('He doesn’t eat eggs.')]
      ])}
      <p>Bei <b>be</b> und bei <b>can</b> brauchst du <b>kein</b> don’t: <i>I’m not hungry. I can’t swim.</i> (be: ${kap('en6')}, can: ${kap('en7')})</p>` },
    { h: 'a, an, some, any', html: `
      ${tab(['', 'Beispiel'], [
        ['<b>a / an</b> bei zählbaren Dingen im Singular', V('an apple') + ' · ' + V('a sandwich')],
        ['<b>some</b> in Aussagen, bei Mehrzahl und Nicht-Zählbarem', V('I’ve got some apples.') + ' · ' + V('There is some milk.')],
        ['<b>any</b> in Verneinung und Fragen', V('I haven’t got any bread.') + ' · ' + V('Have you got any juice?')],
        ['<b>some</b> in Angeboten und Bitten', V('Would you like some tea?') + ' · ' + V('Can I have some water, please?')]
      ])}
      <p><b>Zählbar</b> (countable) kannst du zählen: <i>an egg, two eggs</i>. <b>Nicht zählbar</b> (uncountable) hat keine Mehrzahl: <i>milk, bread, water, rice, cheese</i>. Man sagt <s>two breads</s> nicht, sondern <i>two slices of bread</i>.</p>` },
    { h: 'Wie oft? Häufigkeitswörter', html: `
      ${tab(['English', 'Deutsch', 'Beispiel'], [
        [E('always'), 'immer', V('I always have breakfast.')], [E('usually'), 'meistens', V('We usually eat at one.')], [E('often'), 'oft', V('She often drinks tea.')],
        [E('sometimes'), 'manchmal', V('I sometimes eat chips.')], [E('never'), 'nie', V('He never eats fish.')]
      ])}
      <p>Das Häufigkeitswort steht <b>vor dem Verb</b> (<i>I often play</i>), aber <b>nach be</b> (<i>He is never late</i>). <i>Sometimes</i> darf auch am Satzanfang stehen: <i>Sometimes I eat chips.</i> Mit <i>never</i> verneinst du schon, deshalb kein zusätzliches <i>not</i>.</p>` },
    { h: 'Ich möchte … : Im Café bestellen', html: `
      <p>Sehr höflich bestellst du mit <b>I’d like</b> (= I would like), nicht mit „I want“, das klingt fordernd.</p>
      ${tab(['English', 'Deutsch'], [
        [V('Can I have a cheese sandwich, please?'), 'Kann ich bitte ein Käsesandwich haben?'], [V('I’d like a glass of water, please.'), 'Ich möchte bitte ein Glas Wasser.'],
        [V('Would you like some tea?'), 'Möchtest du etwas Tee?'], [V('Yes, please. · No, thank you.'), 'Ja, bitte. · Nein, danke.'], [V('How much is it?'), 'Wie viel kostet das?']
      ])}` }
  ],
  merke: `<ul>
    <li>Verneinung im Present Simple: <b>don’t</b> (I, you, we, they), <b>doesn’t</b> (he, she, it) + <b>Grundform</b>. Nach <i>doesn’t</i> kein -s: <i>She doesn’t like fish.</i></li>
    <li><b>some</b> in Aussagen und Angeboten, <b>any</b> in Verneinung und Fragen. Nicht Zählbares (<i>milk, bread</i>) hat keine Mehrzahl.</li>
    <li>Häufigkeit: <b>always, usually, often, sometimes, never</b>: vor dem Verb, nach be.</li>
    <li>Höflich bestellen: <b>I’d like …</b> oder <b>Can I have …, please?</b></li></ul>`,
  fehler: `<p>Typisch sind die doppelte Markierung und die falsche Wortstellung: <s>${E('She doesn’t likes fish.')}</s> → ${E('She doesn’t like fish.')} · <s>${E('I no like milk.')}</s> → ${E('I don’t like milk.')} · <s>${E('I like not fish.')}</s> → ${E('I don’t like fish.')} · <s>${E('I go often to school.')}</s> → ${E('I often go to school.')} · <s>${E('I want a coffee.')}</s> (unhöflich) → ${E('I’d like a coffee, please.')}</p>`,
  eltern: `<ul>
    <li>Die Verneinung mit <i>don’t / doesn’t</i> ist für Deutsch Sprechende ungewohnt, weil man im Deutschen einfach „nicht“ hinter das Verb stellt. Wiederholen Sie immer den ganzen Satz.</li>
    <li>Das Bestellen im Café ist eine hervorragende Rollenspiel-Übung: Sie sind die Bedienung (<i>What would you like?</i>), das Kind bestellt.</li>
    <li>Ein häufiger kleiner Fehler: „I want …“ klingt auf Englisch schnell unfreundlich, <i>I’d like …</i> ist höflicher.</li></ul>`,
  karten: [
    ['bread', 'Brot'], ['cheese', 'Käse'], ['chips', 'Pommes frites'], ['crisps', 'Kartoffelchips'], ['I don’t like fish.', 'Ich mag keinen Fisch.'], ['She doesn’t eat meat.', 'Sie isst kein Fleisch.'],
    ['some milk', 'etwas Milch'], ['Have you got any juice?', 'Hast du Saft?'], ['always · never', 'immer · nie'], ['sometimes', 'manchmal'], ['I’d like a sandwich, please.', 'Ich möchte bitte ein Sandwich.'],
    ['Would you like some tea?', 'Möchtest du etwas Tee?'], ['Yes, please. · No, thank you.', 'Ja, bitte. · Nein, danke.'], ['healthy', 'gesund']
  ],
  pool: [
    A('Wie sagst du „Ich mag keinen Fisch“?', ['I don’t like fish.', 'I no like fish.', 'I like not fish.', 'I doesn’t like fish.'], 0, 'I → don’t + Grundform.'),
    A('Wie sagst du „Er isst keine Eier“?', ['He doesn’t eat eggs.', 'He don’t eat eggs.', 'He doesn’t eats eggs.', 'He not eat eggs.'], 0, 'he → doesn’t + Grundform (ohne -s).'),
    A('Welches Wort passt: „I haven’t got ___ bread.“', ['any', 'some', 'a', 'an'], 0, 'In der Verneinung: any.'),
    A('Welches Wort passt: „Would you like ___ tea?“', ['some', 'any', 'a', 'many'], 0, 'In Angeboten: some.'),
    A('Welches Wort passt: „There is ___ milk in the fridge.“', ['some', 'a', 'an', 'two'], 0, 'milk ist nicht zählbar: some milk.'),
    A('Wo steht „always“ richtig?', ['I always eat breakfast.', 'I eat always breakfast.', 'Always I eat breakfast.', 'I eat breakfast always.'], 0, 'Vor dem Verb: I always eat.'),
    A('Wo steht „never“ richtig?', ['She is never late.', 'She never is late.', 'She is late never.', 'Never she is late.'], 0, 'Nach be: is never.'),
    A('Wie bestellst du höflich?', ['I’d like a sandwich, please.', 'I want sandwich.', 'Give me a sandwich, quickly.', 'A sandwich!'], 0, 'I’d like … ist höflich.'),
    Z('Ordne zu: Zählbar oder nicht zählbar?', ['zählbar', 'nicht zählbar'], [['apple', 0], ['milk', 1], ['egg', 0], ['bread', 1], ['sandwich', 0], ['rice', 1]], 'milk, bread, rice kann man nicht zählen.'),
    Z('Ordne zu: Wie oft?', ['sehr oft', 'nicht so oft', 'nie'], [['always', 0], ['sometimes', 1], ['never', 2], ['usually', 0], ['often', 0]], 'always, usually, often = sehr oft bis oft; sometimes = manchmal; never = nie.'),
    L('I ___ like carrots. (nicht)', ['don’t', 'do not'], 'I don’t like carrots.', 'Setze die Verneinung ein.'),
    L('She ___ drink coffee. (nicht)', ['doesn’t', 'does not'], 'She doesn’t drink coffee.', 'Setze die Verneinung ein.'),
    L('Have you got ___ juice?', ['any'], 'Frage: any.', 'Setze some oder any ein.'),
    L('I’ve got ___ apples in my bag.', ['some'], 'Aussage: some.', 'Setze some oder any ein.'),
    L('We ___ eat fish on Fridays. (immer)', ['always'], 'always steht vor dem Verb.', 'Setze das Häufigkeitswort ein.'),
    L('I’d ___ a glass of water, please. (Ich hätte gern …)', ['like', 'love'], 'I’d like = I would like.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Wörter an, die nicht zählbar sind.', 'I like *milk* and *bread* and *rice* but I don’t eat eggs or apples', 'milk, bread und rice sind nicht zählbar.'),
    K('Klicke alle Häufigkeitswörter an.', 'I *always* have breakfast and I *sometimes* eat chips but I *never* drink coffee', 'always, sometimes, never sind Häufigkeitswörter.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'doesn’t', 'like', 'fish', 'and', 'chips'], 'She doesn’t like fish and chips.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'often', 'drink', 'tea', 'in', 'the', 'evening'], 'I often drink tea in the evening.', true),
    H('I don’t eat meat but I like cheese and eggs.', 'Du hörst einen Satz. Was isst die Person NICHT?', ['Fleisch', 'Käse', 'Eier', 'Brot'], 0, 'don’t eat meat = isst kein Fleisch.'),
    H('Would you like some tea? – No, thank you.', 'Du hörst ein kurzes Gespräch. Was antwortet die zweite Person?', ['Sie möchte keinen Tee.', 'Sie möchte Tee.', 'Sie möchte Saft.', 'Sie fragt nach dem Preis.'], 0, 'No, thank you = Nein, danke.'),
    D('I don’t like milk.', ['I don’t like milk.', 'I do not like milk.'], 'I don’t like milk. = Ich mag keine Milch.'),
    D('Can I have some water, please?', ['Can I have some water, please?'], 'Can I have some water, please? = Kann ich bitte etwas Wasser haben?')
  ]
});
