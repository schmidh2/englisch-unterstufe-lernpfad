/* Kapitel 12: In a shop (Zahlen bis 1000, Preise, this / that / these / those, How much). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en12'), {
  inhalt: [
    { h: 'Große Zahlen bis 1000', html: `
      <p>Nach 100 sagst du <b>and</b> (britisch): ${V('a hundred and one')} (101) · ${V('two hundred and fifty')} (250) · ${V('three hundred and sixty-five')} (365). Die Hunderter sind <b>immer Einzahl</b>: <i>two hundred</i>, nicht <s>two hundreds</s>. 1000 heißt ${V('a thousand')}.</p>
      ${tab(['Zahl', 'English'], [
        ['100', V('a hundred') + ' · ' + V('one hundred')], ['101', V('a hundred and one')], ['250', V('two hundred and fifty')], ['999', V('nine hundred and ninety-nine')], ['1000', V('a thousand')]
      ])}` },
    { h: 'Preise: pounds und pence', html: `
      <p>In Großbritannien zahlt man in <b>Pfund</b> (pound, <b>£</b>) und <b>Pence</b> (pence, <b>p</b>); 100 Pence sind ein Pfund. Das Symbol steht <b>vor</b> der Zahl.</p>
      ${tab(['Preis', 'So sagst du es'], [
        ['£1', V('one pound')], ['£2.50', V('two pounds fifty')], ['£4.99', V('four pounds ninety-nine')], ['50p', V('fifty pence') + ' · ' + V('fifty p', 'fifty p')], ['£10', V('ten pounds')]
      ])}
      <p>Frage nach dem Preis: ${V('How much is the T-shirt?')} – ${V('It’s ten pounds.')} (Singular: <i>is</i>) · ${V('How much are the shoes?')} – ${V('They’re twenty pounds.')} (Plural: <i>are</i>).</p>` },
    { h: 'this, that, these, those', html: `
      ${tab(['', 'nah (bei mir)', 'weit (dort drüben)'], [
        ['Einzahl', V('this') + ' (dieses hier)<br>' + V('This is my bag.'), V('that') + ' (jenes dort)<br>' + V('That is your bag.')],
        ['Mehrzahl', V('these') + ' (diese hier)<br>' + V('These are my shoes.'), V('those') + ' (jene dort)<br>' + V('Those are your shoes.')]
      ])}
      <p><b>this / these</b> zeigst du auf etwas, das nahe ist; <b>that / those</b> auf etwas, das weiter weg ist. Vor einem Nomen: <i>this book, these books, that pen, those pens</i>.</p>` },
    { h: 'Im Geschäft: nützliche Sätze', html: `
      ${tab(['English', 'Deutsch'], [
        [V('Can I help you?'), 'Kann ich dir helfen?'], [V('I’m looking for a jumper.'), 'Ich suche einen Pullover.'], [V('How much is this?'), 'Wie viel kostet das?'],
        [V('It’s too expensive.'), 'Es ist zu teuer.'], [V('It’s cheap.'), 'Es ist billig.'], [V('I’ll take it.'), 'Ich nehme es.'], [V('Here you are.'), 'Bitte sehr (wenn du etwas gibst).']
      ])}
      <p>Dialog (erfunden): <i>– Can I help you? – Yes, please. How much are those trainers? – They’re thirty-five pounds. – Oh, that’s too expensive. Thanks!</i></p>` }
  ],
  merke: `<ul>
    <li>Hunderter bleiben Einzahl: <b>two hundred</b>; nach 100 kommt <b>and</b>: <b>a hundred and one</b>. 1000 = <b>a thousand</b>.</li>
    <li>Preise: <b>£</b> vor der Zahl, <b>pound(s)</b> und <b>p / pence</b>. <b>How much is / are …?</b></li>
    <li><b>this / these</b> (nah), <b>that / those</b> (weit). Ein Wort ändert sich für Mehrzahl: this → these, that → those.</li></ul>`,
  fehler: `<p>Typisch ist die Mehrzahl bei Zahlen und die Verwechslung von <i>this</i> und <i>these</i>: <s>${E('two hundreds')}</s> → ${E('two hundred')} · <s>${E('This are my shoes.')}</s> → ${E('These are my shoes.')} · <s>${E('How much costs it?')}</s> → ${E('How much is it?')} · <s>${E('ten pound')}</s> → ${E('ten pounds')} (nur bei „one“ bleibt es ${E('one pound')}).</p>`,
  eltern: `<ul>
    <li>Preise lernt das Kind am besten beim Einkaufen: Lassen Sie es Preise im Supermarkt auf Englisch vorlesen („four ninety-nine“ = €4,99).</li>
    <li>Die Zahlen ab 100 mit „and“ gelten im britischen Englisch; im amerikanischen Englisch lässt man es oft weg. Beides wird verstanden.</li>
    <li>Ein Rollenspiel „Shop“ mit Plastikgeld oder Zetteln macht Spaß und übt <i>How much is …?</i> und <i>I’ll take it.</i></li></ul>`,
  karten: [
    ['a hundred', 'hundert'], ['two hundred and fifty', 'zweihundertfünfzig'], ['a thousand', 'tausend'], ['one pound', 'ein Pfund'], ['fifty pence', 'fünfzig Pence'], ['How much is this?', 'Wie viel kostet das?'],
    ['How much are those shoes?', 'Wie viel kosten diese Schuhe dort?'], ['this and these', 'dieses / diese hier'], ['that and those', 'jenes / jene dort'], ['Can I help you?', 'Kann ich dir helfen?'],
    ['I’m looking for a jacket.', 'Ich suche eine Jacke.'], ['It’s too expensive.', 'Es ist zu teuer.'], ['cheap', 'billig'], ['I’ll take it.', 'Ich nehme es.']
  ],
  pool: [
    A('Wie sagst du „250“?', ['two hundred and fifty', 'two hundreds and fifty', 'two hundred fifty ten', 'twenty hundred and five'], 0, 'Hunderter in der Einzahl, dann and und der Rest.'),
    A('Wie sagst du „1000“?', ['a thousand', 'a hundred ten', 'one thousands', 'ten hundred'], 0, '1000 = a thousand.'),
    A('Wie sagst du „£4.50“?', ['four pounds fifty', 'four pound fifty', 'fourty pound five', 'four fifty pence'], 0, 'Mehrzahl pounds bei mehr als einem Pfund.'),
    A('Wie fragst du nach dem Preis eines T-Shirts?', ['How much is the T-shirt?', 'How much are the T-shirt?', 'How many is the T-shirt?', 'How cost the T-shirt?'], 0, 'How much is + Singular.'),
    A('Wie fragst du nach dem Preis von Schuhen?', ['How much are the shoes?', 'How much is the shoes?', 'How many are the shoes?', 'How much costs the shoes?'], 0, 'How much are + Plural.'),
    A('Welches Wort passt: „___ are my books.“ (hier, nahe bei mir)', ['These', 'This', 'That', 'Those'], 0, 'Mehrzahl und nah: these.'),
    A('Welches Wort passt: „Look at ___ bird over there.“', ['that', 'this', 'these', 'those'], 0, 'Einzahl und weit: that.'),
    A('Was sagt die Verkäuferin?', ['Can I help you?', 'Can I take you?', 'Do I help you?', 'Help you can I?'], 0, 'Can I help you? = Kann ich dir helfen?'),
    Z('Ordne zu: nah oder weit weg?', ['nah (hier)', 'weit (dort)'], [['this', 0], ['that', 1], ['these', 0], ['those', 1]], 'this und these sind nah, that und those weit weg.'),
    Z('Ordne zu: Einzahl oder Mehrzahl?', ['Einzahl', 'Mehrzahl'], [['this', 0], ['these', 1], ['that', 0], ['those', 1]], 'this, that = Einzahl; these, those = Mehrzahl.'),
    L('How ___ is this jumper? – Ten pounds.', ['much'], 'How much is …? = Wie viel kostet …?', 'Setze das fehlende Wort ein.'),
    L('How much ___ these shoes? – Twenty pounds.', ['are'], 'Mehrzahl: How much are …?', 'Setze die richtige Form von „be“ ein.'),
    L('___ are my jeans. (diese hier)', ['these', 'These'], 'Mehrzahl + nah: These.', 'Setze this, that, these oder those ein.'),
    L('I’m ___ for a green T-shirt. (suche)', ['looking'], 'I’m looking for = Ich suche.', 'Setze das fehlende Wort ein.'),
    L('It’s too ___ . (teuer)', ['expensive'], 'expensive = teuer.', 'Setze das fehlende Wort ein.'),
    L('Two ___ pounds. (hundert)', ['hundred'], 'Hunderter bleiben in der Einzahl: two hundred.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Wörter an, die auf etwas Nahes zeigen.', '*This* is my bag and *these* are my books but that is your pen and those are your pencils', 'this und these zeigen auf Nahes.'),
    K('Klicke alle Preisangaben an.', 'The jumper is *twenty* *pounds* and the socks are *three* *pounds* *fifty*', 'twenty pounds, three pounds fifty sind Preise.'),
    S('Ordne die Wörter zu einer Frage.', ['How', 'much', 'are', 'those', 'trainers'], 'How much are those trainers?', true),
    S('Ordne die Wörter zu einem Satz.', ['It’s', 'too', 'expensive', 'for', 'me'], 'It’s too expensive for me.', true),
    H('How much is this jumper? – It’s forty pounds.', 'Du hörst ein Gespräch. Wie viel kostet der Pullover?', ['40 Pfund', '14 Pfund', '4 Pfund', '400 Pfund'], 0, 'forty = 40, fourteen = 14.'),
    H('These shoes are fifteen pounds and those are fifty pounds.', 'Du hörst einen Satz. Welche Schuhe sind teurer?', ['those (die dort)', 'these (die hier)', 'beide gleich', 'keine'], 0, 'those = 50 Pfund, these = 15 Pfund.'),
    D('How much is it?', ['How much is it?', 'How much’s it?'], 'How much is it? = Wie viel kostet das?'),
    D('I’ll take it.', ['I’ll take it.', 'I will take it.'], 'I’ll take it. = Ich nehme es.')
  ]
});
