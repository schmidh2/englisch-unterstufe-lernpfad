{ const t = THEMEN.find(x => x.id === 'en9');
t.inhalt.push({ h: 'Verneinen im Englischen: Wie unterscheidet es sich vom Deutschen?', html: `
  <p>Im Deutschen setzt du „nicht“ oder „kein“ in den Satz: <i>Ich mag keinen Fisch. Er isst nicht gern.</i> Im Englischen brauchst du ein <b>Hilfsverb</b>: <b>do not</b> (<b>don’t</b>) oder <b>does not</b> (<b>doesn’t</b>). Das Hilfsverb trägt die Verneinung und das Hauptverb bleibt in der <b>Grundform</b>: <i>I don’t like fish. He doesn’t eat fish.</i> Der Merkspruch: <b>„Does“ und „doesn’t“ nehmen das -s mit.</b></p>
  <p>Eine Speisekarte (erfunden): <i>Starter: tomato soup. Main course: chicken and rice, cheese sandwich, vegetable pizza. Dessert: apple cake, ice cream. Drinks: water, milk, orange juice, tea.</i> Ein Gespräch dazu: <i>– What would you like? – I’d like the soup, please. And a glass of water. – Would you like some bread? – No, thank you. I don’t eat bread in the evening.</i></p>
  <p><b>Zählbar oder nicht zählbar?</b> Stell dir vor, du kannst es in der Hand halten und einzeln zählen: <i>an apple, two apples</i> – das ist zählbar. Wasser, Milch, Brot und Reis sind „Massen“ und haben keine Mehrzahl (<i>some water</i>). Wenn du eine Menge nennen willst, brauchst du ein Maß: <i>a glass of water, a slice of bread, a bowl of rice, a cup of tea</i>.</p>
  <p><b>Stolpersteine:</b> (1) <i>I don’t like</i> – nicht <s>I don’t likes</s>. (2) <i>I’m not hungry</i> (be!), aber <i>I don’t eat meat</i> (Vollverb!). (3) <i>some</i> in positiven Sätzen, <i>any</i> in Verneinung und Frage. (4) <i>breakfast, lunch, dinner</i> haben <b>keinen</b> Artikel: <i>I have breakfast at seven</i>.</p>` });
t.pool.push(
  A('Wie sagst du „Er trinkt keinen Tee“?', ['He doesn’t drink tea.', 'He don’t drink tea.', 'He doesn’t drinks tea.', 'He not drinks tea.'], 0, 'doesn’t + Grundform.'),
  A('Wie sagst du „Ich esse nie Fisch“?', ['I never eat fish.', 'I don’t never eat fish.', 'I eat never fish.', 'Never I eat fish.'], 0, 'never steht vor dem Verb und verneint schon.'),
  A('Welcher Satz ist richtig?', ['I have breakfast at seven.', 'I have the breakfast at seven.', 'I have a breakfast at seven.', 'I eat the breakfast at seven.'], 0, 'Mahlzeiten haben keinen Artikel.'),
  A('Wie bestellst du ein Glas Wasser höflich?', ['Can I have a glass of water, please?', 'Water!', 'I want a glass of water, and quickly.', 'Give water.'], 0, 'Can I have … please?'),
  A('Wie sagst du „Wie viel kostet das?“', ['How much is it?', 'How many is it?', 'How much it is?', 'What cost it?'], 0, 'How much is it?'),
  A('Welches Wort passt: „We haven’t got ___ milk.“', ['any', 'some', 'a', 'an'], 0, 'Verneinung: any.'),
  A('Welches Wort passt: „Can I have ___ bread, please?“', ['some', 'any', 'a', 'many'], 0, 'Bitte / Angebot: some.'),
  Z('Ordne zu: Frühstück, Mittag oder Abend?', ['breakfast', 'lunch', 'dinner'], [['cereal', 0], ['sandwich', 1], ['pizza', 2], ['toast', 0], ['soup', 1], ['pasta', 2]], 'cereal, toast = breakfast; sandwich, soup = lunch; pizza, pasta = dinner (Beispiele).'),
  Z('Ordne zu: Getränk oder Essen?', ['Getränk', 'Essen'], [['juice', 0], ['cheese', 1], ['tea', 0], ['rice', 1], ['milk', 0], ['bread', 1]], 'juice, tea, milk sind Getränke.'),
  L('I ___ like onions. (nicht)', ['don’t', 'do not'], 'I don’t like onions.', 'Setze die Verneinung ein.'),
  L('My dad ___ eat meat. (nicht)', ['doesn’t', 'does not'], 'He doesn’t eat meat.', 'Setze die Verneinung ein.'),
  L('Would you like ___ juice? (etwas)', ['some'], 'Angebot: some.', 'Setze some oder any ein.'),
  L('We haven’t got ___ eggs. (keine)', ['any'], 'Verneinung: any.', 'Setze some oder any ein.'),
  L('I ___ eat breakfast at seven. (immer)', ['always'], 'always vor dem Verb.', 'Setze das Häufigkeitswort ein.'),
  L('He ___ drinks coffee. (nie)', ['never'], 'never vor dem Verb.', 'Setze das Häufigkeitswort ein.'),
  L('a glass ___ water', ['of'], 'a glass of water.', 'Setze das fehlende Wort ein.'),
  K('Klicke alle Getränke an.', 'I like *milk* and *tea* but I don’t like *juice* or bread', 'milk, tea, juice sind Getränke.'),
  K('Klicke alle Wörter an, die Verneinungen sind.', 'I *don’t* like fish and she *doesn’t* eat meat and he *never* eats eggs', 'don’t, doesn’t, never verneinen.'),
  S('Ordne die Wörter zu einem Satz.', ['He', 'doesn’t', 'eat', 'meat', 'in', 'the', 'evening'], 'He doesn’t eat meat in the evening.', true),
  S('Ordne die Wörter zu einer Frage.', ['Would', 'you', 'like', 'some', 'tea'], 'Would you like some tea?', true),
  H('I don’t like onions but I love tomatoes.', 'Du hörst einen Satz. Was mag die Person?', ['Tomaten', 'Zwiebeln', 'Karotten', 'Bohnen'], 0, 'tomatoes = Tomaten.'),
  H('Can I have a cheese sandwich and a glass of milk, please?', 'Du hörst eine Bestellung. Was bestellt die Person zu trinken?', ['Milch', 'Wasser', 'Saft', 'Tee'], 0, 'milk = Milch.'),
  D('I never eat fish.', ['I never eat fish.'], 'I never eat fish. = Ich esse nie Fisch.'),
  D('Would you like some tea?', ['Would you like some tea?'], 'Would you like some tea? = Möchtest du etwas Tee?')
);
t.karten.push(['soup', 'Suppe'], ['sandwich', 'Sandwich'], ['pizza', 'Pizza'], ['ice cream', 'Eis'], ['vegetables', 'Gemüse'], ['fruit', 'Obst'], ['meat', 'Fleisch'], ['fish', 'Fisch'], ['a glass of water', 'ein Glas Wasser'], ['a slice of bread', 'eine Scheibe Brot']);
}
