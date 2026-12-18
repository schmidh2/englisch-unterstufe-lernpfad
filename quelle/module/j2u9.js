/* More! 2, Unit 9: Eating out (Restaurant, some / any, one / ones). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u9'), {
  voraus: ['en9', 'en12', 'j2u7'],
  lp: ['H2a', 'H2b', 'L2b', 'G2a', 'G2b', 'Z2', 'S2a', 'S2c', 'M'],
  inhalt: [
    { h: 'Im Restaurant: Wörter und Abläufe', html: `
      <p>Im englischsprachigen Restaurant läuft vieles ähnlich wie bei uns, aber die Wörter sind teilweise anders – und <b>Höflichkeit</b> ist wichtig: Kein Satz ohne <i>please</i> und <i>thank you</i>. Eine Menükarte (<i>menu</i>) hat meist drei Teile: <i>starter</i> (Vorspeise), <i>main course</i> (Hauptgericht) und <i>dessert</i> (Nachspeise).</p>
      ${tab(['English', 'Deutsch'], [
        [V('waiter') + ' · ' + V('waitress'), 'Kellner · Kellnerin'], [V('menu') + ' · ' + V('order'), 'Speisekarte · Bestellung (auch: bestellen)'], [V('starter') + ' · ' + V('main course') + ' · ' + V('dessert'), 'Vorspeise · Hauptgericht · Nachspeise'],
        [V('bill') + ' · ' + V('tip'), 'Rechnung (britisch; amerikanisch: check) · Trinkgeld'], [V('table for two'), 'ein Tisch für zwei'], [V('vegetarian') + ' · ' + V('spicy') + ' · ' + V('delicious'), 'vegetarisch · scharf · köstlich'],
        [V('sparkling water') + ' · ' + V('still water'), 'Wasser mit Kohlensäure · stilles Wasser']
      ])}
      <p>Vorsicht, <b>zwei Fallen</b>: <i>dessert</i> (Nachspeise, zwei <i>s</i>) ist nicht <i>desert</i> (Wüste), und <i>chips</i> sind im britischen Englisch <b>Pommes frites</b> (amerikanisch <i>fries</i>), die <b>Chips aus der Tüte</b> heißen <i>crisps</i>. <i>Fish and chips</i> ist das britische Nationalgericht.</p>` },
    { h: 'Höflich bestellen und bezahlen', html: `
      <p>Mit <b>I’d like …</b> („Ich hätte gern …“) oder <b>Can I have …?</b> bestellst du höflich. <i>I want …</i> klingt dagegen unhöflich. Der Kellner fragt: <i>Are you ready to order? · What would you like? · Would you like something to drink?</i></p>
      ${tab(['Situation', 'Satz'], [
        ['Platz bekommen', V('A table for two, please.') + ' · ' + V('Could we have the menu, please?')],
        ['Bestellen', V('I’d like the soup, please.') + ' · ' + V('Can I have a salad and some water?') + ' · ' + V('I’ll have the fish.')],
        ['Etwas ändern', V('Actually, I’d rather have the pasta.') + ' · ' + V('Sorry, can I change my order?')],
        ['Etwas fehlt', V('Excuse me, we haven’t got any forks.') + ' · ' + V('Could we have some more bread?')],
        ['Bezahlen', V('Could we have the bill, please?') + ' · ' + V('Can I pay by card?') + ' · ' + V('Keep the change.')],
        ['Danke sagen', V('Thank you, it was delicious.') + ' · ' + V('Enjoy your meal!') + ' – ' + V('Thanks, you too!')]
      ])}
      <p>Ein kurzer Dialog (erfunden): <i>– Good evening. Are you ready to order? – Yes, I’d like the tomato soup and then the fish and chips, please. – And to drink? – Some water, please. – Of course. … Would you like a dessert? – No, thank you. Could we have the bill, please?</i></p>` },
    { h: 'some und any: Mengen ohne Zahl', html: `
      <p>Du kennst <i>some</i> und <i>any</i> aus Kapitel 9. Hier die Kurzfassung mit der <b>Restaurant-Regel</b>:</p>
      ${tab(['', 'some', 'any'], [
        ['Aussage', V('We’ve got some bread.') + ' (etwas, ein paar)', '–'],
        ['Verneinung', '–', V('We haven’t got any bread.') + ' (kein / keine)'],
        ['Frage', V('Would you like some tea?') + '<br>' + V('Can I have some water?'), V('Is there any soup?') + '<br>' + V('Have you got any juice?')]
      ])}
      <p><b>Die Ausnahme:</b> Bei <b>Angeboten</b> (<i>Would you like some …?</i>) und <b>Bitten</b> (<i>Can I have some …?</i>) bleibt es bei <b>some</b>, weil du erwartest, dass die Antwort „ja“ ist. <i>Any</i> benutzt du bei echten Fragen, wo du nicht weißt, ob es etwas gibt.</p>
      <p><b>Wie viel? Wie viele?</b> Für <b>zählbare</b> Dinge (<i>tomatoes, sandwiches</i>) fragst du <b>How many …?</b>, für <b>nicht zählbare</b> (<i>water, rice, milk</i>) <b>How much …?</b>: ${V('How many sandwiches do you want?')} · ${V('How much juice do you want?')} Bei Nicht-Zählbarem gibt es keine Mehrzahl: <s>${E('two waters')}</s> ist nur in der Bestellung erlaubt (<i>two glasses of water</i> ist besser).</p>` },
    { h: 'one und ones: Wiederholung vermeiden', html: `
      <p>Wenn klar ist, wovon du sprichst, ersetzt du das Nomen durch <b>one</b> (Einzahl) oder <b>ones</b> (Mehrzahl): <i>Which pizza do you want? – The big <b>one</b>. · Which sandwiches? – The cheese <b>ones</b>.</i> Das Deutsche macht das mit dem Adjektiv allein: „die große“. Im Englischen braucht das Adjektiv ein Stützwort.</p>
      ${tab(['English', 'Deutsch'], [
        [V('I like the red one.'), 'Ich mag den / die / das rote.'], [V('Which one do you want?'), 'Welchen / Welche möchtest du?'], [V('The small ones are cheaper.'), 'Die kleinen sind billiger.'],
        [V('This one is spicy, that one isn’t.'), 'Dieses ist scharf, jenes nicht.']
      ])}
      <p><b>Wichtig:</b> Nach <i>my, your, his …</i> steht <b>kein</b> <i>one</i>: <s>${E('my one')}</s> → ${E('mine')} (kommt in Unit 11). Und nach <i>some</i> / <i>any</i> sagst du nur <i>some</i> / <i>any</i>, nicht <i>some ones</i>. Nach <i>a / an</i> + Adjektiv kommt <i>one</i>: <i>a small one</i>.</p>
      <p>Ein Restaurantbesuch (erfunden) als kurze Geschichte: <i>On Saturday we went to a small Italian restaurant. There were two pizzas on the menu: a big one with mushrooms and a small one with cheese. I had the small one, because I wasn’t very hungry. My brother ordered the big one and some salad. The waiter was friendly and the food was delicious. We didn’t have a dessert, but we had some ice cream on the way home.</i></p>` }
  ],
  merke: `<ul>
    <li><b>Höflich bestellen:</b> <i>I’d like … / Can I have … / Could we have the bill, please?</i></li>
    <li><b>some</b> in Aussagen, Angeboten und Bitten; <b>any</b> in Verneinung und echten Fragen.</li>
    <li><b>How many</b> + zählbar, <b>How much</b> + nicht zählbar.</li>
    <li><b>one / ones</b> ersetzen ein Nomen: <i>the big one, the small ones</i>. Kein one nach my / your / some.</li>
    <li>Britisch: <i>bill, starter, chips (= Pommes), crisps (= Chips)</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I want a pizza.')}</s> → ${E('I’d like a pizza, please.')} · <s>${E('Would you like any tea?')}</s> → ${E('Would you like some tea?')} · <s>${E('We haven’t some bread.')}</s> → ${E('We haven’t got any bread.')} · <s>${E('How many water?')}</s> → ${E('How much water?')} · <s>${E('I like the big.')}</s> → ${E('I like the big one.')} · <s>${E('desert')}</s> (Nachspeise) → ${E('dessert')} · <s>${E('the check, please')}</s> (britisch) → ${E('the bill, please')}</p>`,
  eltern: `<ul>
    <li>Ein <b>Rollenspiel</b> „Im Restaurant“ zu Hause ist ideal: Eine Person ist Kellner / Kellnerin, die andere bestellt. Mit einer selbstgebastelten Speisekarte macht das viel Spaß.</li>
    <li>Wichtig ist die <b>Höflichkeit</b>: <i>I’d like …, please</i> statt <i>I want …</i>.</li>
    <li>Häufiger Fehler: <i>some / any</i> verwechseln und <i>how much / how many</i>. Eine Regel dafür: Kann ich es zählen, nehme ich <i>many</i>.</li>
    <li>Sprachliche Eigenheit: <i>chips</i> (Pommes) und <i>crisps</i> (Chips) – im Urlaub in Großbritannien wichtig.</li></ul>`,
  karten: [
    ['menu', 'Speisekarte'], ['waiter', 'Kellner'], ['waitress', 'Kellnerin'], ['starter', 'Vorspeise'], ['main course', 'Hauptgericht'], ['dessert', 'Nachspeise'], ['bill', 'Rechnung'], ['tip', 'Trinkgeld'],
    ['to order', 'bestellen'], ['a table for two', 'ein Tisch für zwei'], ['vegetarian', 'vegetarisch'], ['sparkling water', 'Wasser mit Kohlensäure'], ['delicious', 'köstlich'], ['spicy', 'scharf'],
    ['I’d like …', 'Ich hätte gern …'], ['Can I have …?', 'Kann ich … haben?'], ['some', 'etwas, ein paar'], ['any', 'irgendein / kein (Verneinung, Frage)'], ['Which one?', 'Welche(r / s)?'], ['the big ones', 'die großen'],
    ['How much …?', 'Wie viel …? (nicht zählbar)'], ['How many …?', 'Wie viele …? (zählbar)'], ['Enjoy your meal!', 'Guten Appetit!'], ['Could we have the bill, please?', 'Könnten wir bitte zahlen?'],
    ['Actually, I’d rather have …', 'Eigentlich hätte ich lieber …'], ['crisps', 'Chips (aus der Tüte)']
  ],
  pool: [
    A('Wie bestellst du höflich?', ['I’d like a pizza, please.', 'I want pizza!', 'Give me pizza.', 'Pizza me, please.'], 0, 'I’d like … , please.'),
    A('Welcher Satz ist richtig?', ['Would you like some water?', 'Would you like any water?', 'Would you like a water?', 'Would you like waters?'], 0, 'Angebot → some.'),
    A('Welcher Satz ist richtig?', ['We haven’t got any bread.', 'We haven’t got some bread.', 'We have got any bread.', 'We don’t have some bread.'], 0, 'Verneinung → any.'),
    A('Wie fragst du „Gibt es Suppe?“', ['Is there any soup?', 'Is there some soup?', 'Are there any soup?', 'Is there a soup any?'], 0, 'Frage → any; soup ist nicht zählbar.'),
    A('Welche Aussage ist richtig?', ['There are some tomatoes on the table.', 'There are any tomatoes on the table.', 'There is some tomatoes on the table.', 'There are a tomatoes on the table.'], 0, 'Aussage + Mehrzahl: some tomatoes.'),
    A('Which pizza? – The red ___.', ['one', 'ones', 'some', 'any'], 0, 'Einzahl: one.'),
    A('I like the big ___. (Mehrzahl)', ['ones', 'one', 'some', 'any'], 0, 'Mehrzahl: ones.'),
    A('Wie sagst du (britisch) „Die Rechnung, bitte“?', ['The bill, please.', 'The check, please.', 'The invoice, please.', 'The count, please.'], 0, 'britisch: bill.'),
    A('Was bedeutet „starter“?', ['Vorspeise', 'Hauptgericht', 'Nachspeise', 'Getränk'], 0, 'starter = Vorspeise.'),
    A('Was bedeutet „main course“?', ['Hauptgericht', 'Vorspeise', 'Nachspeise', 'Beilage'], 0, 'main course = Hauptgericht.'),
    A('Was bedeutet „dessert“?', ['Nachspeise', 'Wüste', 'Vorspeise', 'Getränk'], 0, 'dessert = Nachspeise, desert = Wüste.'),
    A('Welcher Satz ist höflich?', ['Could we have the menu, please?', 'Menu now!', 'Give us menu.', 'We want menu.'], 0, 'Could we have …, please?'),
    A('Wie sagst du „Eigentlich nehme ich lieber den Fisch“?', ['Actually, I’d rather have the fish.', 'Real, I take fish.', 'In fact I am liking fish.', 'Actually I would have more the fish.'], 0, 'I’d rather have …'),
    A('Welche Antwort passt auf „Would you like some more rice?“', ['Yes, please.', 'Yes, I do.', 'Yes, I would like.', 'Yes, I like.'], 0, 'Yes, please.'),
    A('Was bedeutet „vegetarian“?', ['vegetarisch', 'Gemüse', 'Fleisch', 'Obst'], 0, 'vegetarian = vegetarisch.'),
    A('Welcher Satz ist richtig?', ['How much juice do you want?', 'How many juice do you want?', 'How much juices do you want?', 'How many juices does you want?'], 0, 'juice nicht zählbar → much.'),
    Z('some oder any?', ['some', 'any'], [['I’d like ___ water, please.', 0], ['We haven’t got ___ eggs.', 1], ['Is there ___ cake?', 1], ['Can I have ___ salt?', 0], ['She didn’t eat ___ meat.', 1], ['I’ve got ___ apples.', 0]], 'some: Aussage, Bitte; any: Verneinung, Frage.'),
    Z('Zu welchem Teil der Speisekarte gehört das?', ['Starter', 'Main course', 'Dessert', 'Drink'], [['tomato soup', 0], ['garlic bread', 0], ['pasta with cheese', 1], ['fish and chips', 1], ['ice cream', 2], ['apple pie', 2], ['orange juice', 3], ['sparkling water', 3]], 'Vorspeise, Hauptgericht, Nachspeise, Getränk.'),
    Z('Britisch oder amerikanisch?', ['britisch', 'amerikanisch'], [['bill', 0], ['check', 1], ['starter', 0], ['appetizer', 1], ['fries', 1], ['crisps', 0]], 'bill, starter, crisps = britisch.'),
    Z('Zählbar oder nicht zählbar?', ['zählbar (many)', 'nicht zählbar (much)'], [['tomatoes', 0], ['water', 1], ['sandwiches', 0], ['rice', 1], ['apples', 0], ['milk', 1]], 'Tomaten kann man zählen, Wasser nicht.'),
    L('I’d like ___ water, please. (etwas)', ['some'], 'Bitte → some.', 'Setze some oder any ein.'),
    L('We haven’t got ___ bread.', ['any'], 'Verneinung → any.', 'Setze some oder any ein.'),
    L('Is there ___ soup today?', ['any'], 'Frage → any.', 'Setze some oder any ein.'),
    L('Can I have ___ salt, please?', ['some'], 'Bitte → some.', 'Setze some oder any ein.'),
    L('Which pizza? – The big ___.', ['one'], 'one = Einzahl.', 'Setze one oder ones ein.'),
    L('Which sandwiches? – The cheese ___.', ['ones'], 'ones = Mehrzahl.', 'Setze one oder ones ein.'),
    L('Could we have the ___, please? (Rechnung)', ['bill'], 'bill = Rechnung.', 'Setze das fehlende Wort ein.'),
    L('Would you like a ___? (Vorspeise)', ['starter'], 'starter = Vorspeise.', 'Setze das fehlende Wort ein.'),
    L('I’d like the fish for my ___ course.', ['main'], 'main course = Hauptgericht.', 'Setze das fehlende Wort ein.'),
    L('How ___ water do you want? (viel)', ['much'], 'water → much.', 'Setze much oder many ein.'),
    L('How ___ eggs are there? (viele)', ['many'], 'eggs → many.', 'Setze much oder many ein.'),
    L('Could I have the ___, please? (Speisekarte)', ['menu'], 'menu = Speisekarte.', 'Setze das fehlende Wort ein.'),
    L('I’d ___ a pizza, please. (möchte)', ['like'], 'I’d like = Ich möchte.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Wörter an, die zum Restaurant gehören.', 'The *waiter* brought the *menu* and then the *bill*', 'waiter, menu, bill.'),
    K('Klicke die Wörter an, die eine Menge angeben.', 'Is there *any* milk and can I have *some* sugar', 'any und some.'),
    K('Klicke die Wörter an, die ein Nomen ersetzen.', 'I like the red *one* and she likes the blue *ones*', 'one und ones ersetzen das Nomen.'),
    K('Klicke alle Getränke an.', 'I’d like *juice* and she wants *tea* and he orders *water* with pizza', 'juice, tea, water.'),
    S('Ordne die Wörter zu einer Bitte.', ['Could', 'we', 'have', 'the', 'menu', 'please'], 'Could we have the menu, please?', true),
    S('Ordne die Wörter zu einer Bestellung.', ['I’d', 'like', 'some', 'water', 'please'], 'I’d like some water, please.', true),
    S('Ordne die Wörter zu einer Frage.', ['Is', 'there', 'any', 'soup', 'today'], 'Is there any soup today?', true),
    S('Ordne die Wörter zu einer Frage.', ['Which', 'one', 'do', 'you', 'want'], 'Which one do you want?', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'haven’t', 'got', 'any', 'bread'], 'We haven’t got any bread.', true),
    H('Good evening. Can I take your order? – Yes, I’d like the soup and then the fish, please.', 'Was bestellt die Person?', ['Suppe und Fisch', 'nur Fisch', 'Suppe und Pizza', 'Salat und Fisch'], 0, 'the soup and the fish.'),
    H('Would you like some more water? – No, thank you. Could we have the bill, please?', 'Was möchten sie?', ['die Rechnung', 'mehr Wasser', 'ein Dessert', 'die Speisekarte'], 0, 'the bill = die Rechnung.'),
    H('Which pizza do you want? – The big one with cheese.', 'Welche Pizza?', ['die große mit Käse', 'die kleine mit Käse', 'die große mit Schinken', 'die kleine mit Pilzen'], 0, 'the big one with cheese.'),
    H('I’d like an ice cream. – Sorry, we haven’t got any ice cream today.', 'Was ist das Problem?', ['Es gibt heute kein Eis.', 'Das Eis ist zu teuer.', 'Der Kellner ist weg.', 'Das Eis ist geschmolzen.'], 0, 'haven’t got any = es gibt keins.'),
    D('Could we have the menu, please?', ['Could we have the menu, please?'], 'Könnten wir bitte die Speisekarte haben?'),
    D('I’d like some water, please.', ['I’d like some water, please.', 'I would like some water, please.'], 'Ich hätte gern etwas Wasser.'),
    D('We haven’t got any bread.', ['We haven’t got any bread.', 'We have not got any bread.'], 'Wir haben kein Brot.'),
    D('Which one do you want?', ['Which one do you want?'], 'Welche möchtest du?')
  ]
});
