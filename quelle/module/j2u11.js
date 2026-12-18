/* More! 2, Unit 11: Homes (Wohnen, whose, besitzanzeigende Fürwörter, Possessiv-s). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u11'), {
  voraus: ['en4', 'en5', 'j2u6'],
  lp: ['H2a', 'L2b', 'G2a', 'G2b', 'Z2', 'S2a', 'M'],
  inhalt: [
    { h: 'Häuser, Zimmer und Möbel', html: `
      <p>Britische Häuser haben oft andere Namen, als man denkt: Ein <b>flat</b> ist eine Wohnung (amerikanisch <i>apartment</i>), ein <b>terraced house</b> ist ein Reihenhaus, ein <b>semi-detached house</b> ein Doppelhaus. Ein <b>cottage</b> ist ein kleines Landhaus – vor allem in Gegenden wie den Cotswolds berühmt. Eine <i>block of flats</i> ist ein Wohnblock.</p>
      ${tab(['Räume', 'Deutsch'], [
        [V('living room') + ' · ' + V('kitchen') + ' · ' + V('bedroom'), 'Wohnzimmer · Küche · Schlafzimmer'], [V('bathroom') + ' · ' + V('hall') + ' · ' + V('toilet'), 'Badezimmer · Flur / Eingangsbereich · Toilette'],
        [V('attic') + ' · ' + V('cellar') + ' · ' + V('garage') + ' · ' + V('garden'), 'Dachboden · Keller · Garage · Garten'], [V('ground floor') + ' · ' + V('first floor'), 'Erdgeschoss · erster Stock (Achtung: eine Etage über dem Erdgeschoss!)']
      ])}
      ${tab(['Möbel und Dinge', 'Deutsch'], [
        [V('sofa') + ' · ' + V('armchair') + ' · ' + V('shelf'), 'Sofa · Sessel · Regal'], [V('wardrobe') + ' · ' + V('chest of drawers'), 'Kleiderschrank · Kommode'], [V('desk') + ' · ' + V('lamp') + ' · ' + V('mirror'), 'Schreibtisch · Lampe · Spiegel'],
        [V('carpet') + ' · ' + V('curtains') + ' · ' + V('cushion'), 'Teppich · Vorhänge · Kissen']
      ])}
      <p>Beschreibe dein Zimmer mit <i>there is / there are</i> und den Ortswörtern aus Kapitel 4: <i>In my bedroom there is a bed next to the window. There are two shelves above my desk. The wardrobe is opposite the door.</i></p>` },
    { h: 'Whose …? Wessen? und wem gehört es?', html: `
      <p><b>Whose</b> fragt nach dem <b>Besitzer</b>: „Wessen? / Wem gehört …?“ Es steht vor dem Nomen: <i>Whose bag is this?</i> Verwechsle es nicht mit <b>who’s</b> – das ist die Kurzform von <i>who is</i> (oder <i>who has</i>): <i>Who’s that?</i> (Wer ist das?). Beide klingen gleich, werden aber unterschiedlich geschrieben!</p>
      ${tab(['English', 'Deutsch'], [
        [V('Whose bag is this?'), 'Wessen Tasche ist das? / Wem gehört diese Tasche?'], [V('Whose shoes are these?'), 'Wessen Schuhe sind das?'], [V('Who’s that? – It’s my cousin.'), 'Wer ist das? – Das ist mein Cousin.'],
        [V('Who lives in this flat?'), 'Wer wohnt in dieser Wohnung?']
      ])}
      <p>Merke: <b>whose = Besitz, who’s = who is</b>. Zum Beantworten brauchst du entweder ein Name mit <i>’s</i> (<i>It’s Anna’s.</i>) oder ein besitzanzeigendes Fürwort (<i>It’s mine.</i>).</p>` },
    { h: 'Possessivpronomen: mine, yours, hers …', html: `
      <p>Aus Kapitel 5 kennst du <b>my, your, his, her, our, their</b>: Diese Wörter stehen <b>vor einem Nomen</b> (<i>my bag</i>). Wenn das Nomen weggelassen wird, brauchst du die „allein stehende“ Form – das <b>Possessivpronomen</b>:</p>
      ${tab(['Vor dem Nomen', 'Allein stehend', 'Beispiel'], [
        ['my', '<b>mine</b>', V('This is my bag.') + ' → ' + V('This bag is mine.')], ['your', '<b>yours</b>', V('Is this your pen?') + ' → ' + V('Is this pen yours?')],
        ['his', '<b>his</b>', V('That’s his coat.') + ' → ' + V('That coat is his.')], ['her', '<b>hers</b>', V('It’s her book.') + ' → ' + V('The book is hers.')],
        ['our', '<b>ours</b>', V('It’s our flat.') + ' → ' + V('The flat is ours.')], ['their', '<b>theirs</b>', V('It’s their garden.') + ' → ' + V('The garden is theirs.')]
      ])}
      <p><b>Regeln:</b> (1) <b>Kein Apostroph</b>: <s>${E('your’s')}</s>, <s>${E('her’s')}</s>. (2) <b>Kein Artikel</b> und <b>kein Nomen</b> danach: <s>${E('This bag is the mine.')}</s>, <s>${E('This bag is mine bag.')}</s>. (3) <i>his</i> bleibt <i>his</i>. (4) Für <i>it</i> gibt es kein Possessivpronomen. Auf Deutsch ist es leichter: „Die Tasche ist meine“ – das Englische braucht dafür <i>mine</i> ohne Nomen.</p>` },
    { h: 'Possessiv-’s: Toms Zimmer, der Mädchen Zimmer', html: `
      <p>Das <b>Possessiv-’s</b> zeigt, wem etwas gehört (Kapitel 5). Hier die vollständigen Regeln:</p>
      ${tab(['Fall', 'Regel', 'Beispiel'], [
        ['Einzahl', '+ <b>’s</b>', V('Tom’s room') + ' · ' + V('my sister’s bag')], ['regelmäßige Mehrzahl (auf -s)', 'nur <b>’</b> (Apostroph)', V('the girls’ room') + ' · ' + V('my parents’ car')],
        ['unregelmäßige Mehrzahl', '+ <b>’s</b>', V('the children’s toys') + ' · ' + V('the men’s shoes')], ['zwei Personen, ein Besitz', '’s nach dem zweiten Namen', V('Tom and Lisa’s house')],
        ['Dinge, keine Lebewesen', 'lieber <b>of</b>', V('the end of the road') + ' · ' + V('the door of the room')]
      ])}
      <p>Das Deutsche sagt „das Zimmer der Mädchen“ oder „Toms Zimmer“ (ohne Apostroph!). Das Englische hat <b>nie</b> „<s>${E('Toms room')}</s>“, es braucht immer ’s. Beachte den <b>Platz des Apostrophs</b>: <i>my sister’s</i> = eine Schwester, <i>my sisters’</i> = mehrere.</p>
      <p><b>Mein perfektes Zimmer</b> (erfunden): <i>My perfect bedroom is big and bright. My bed is next to a huge window, and my desk is opposite it. There’s a comfortable armchair in the corner. My books are on three shelves above the bed. The carpet is soft and blue. My brother’s room is next to mine, but his door is always closed – his things are not mine!</i></p>` }
  ],
  merke: `<ul>
    <li><b>Whose …?</b> fragt nach dem Besitzer. <b>Who’s</b> = who is. Antwort: <i>It’s Anna’s. / It’s mine.</i></li>
    <li><b>mine, yours, his, hers, ours, theirs</b> stehen allein, ohne Nomen und ohne Apostroph.</li>
    <li><b>’s</b> (Einzahl: <i>the girl’s room</i>), <b>s’</b> (Mehrzahl auf -s: <i>the girls’ room</i>), <b>children’s</b> (unregelmäßig). Bei Dingen: <b>of</b>.</li>
    <li><i>flat, ground floor, first floor, attic, wardrobe</i> – britisch.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('Who’s bag is this?')}</s> → ${E('Whose bag is this?')} · <s>${E('This book is your’s.')}</s> → ${E('This book is yours.')} · <s>${E('It’s the mine.')}</s> → ${E('It’s mine.')} · <s>${E('Toms room')}</s> → ${E('Tom’s room')} · <s>${E('the girl’s room')}</s> (mehrere Mädchen) → ${E('the girls’ room')} · <s>${E('the room of Tom')}</s> → ${E('Tom’s room')} · <s>${E('the door’s of the room')}</s> → ${E('the door of the room')}</p>`,
  eltern: `<ul>
    <li><b>Whose / who’s</b> und <b>mine / yours</b> sind typische Rechtschreib- und Grammatikfallen, auch für Erwachsene. Kleine Übung: „Whose shoes are these?“ – Im Haushalt einfach Gegenstände zeigen und die Besitzer erfragen.</li>
    <li>Der <b>Apostroph</b> im Possessiv-’s fehlt im Deutschen („Toms Zimmer“). Das Kind soll sich merken: im Englischen immer ’s.</li>
    <li>Hausnamen und Etagen sind britisch anders: <i>first floor</i> = ein Stock über dem Erdgeschoss (<i>ground floor</i>), <i>flat</i> = Wohnung. Das ist ein guter Anlass, über Länderunterschiede zu sprechen.</li>
    <li>Gemeinsames Zeichnen: Das Kind zeichnet sein Traumzimmer und beschriftet es auf Englisch (<i>bed, desk, shelf, carpet …</i>).</li></ul>`,
  karten: [
    ['flat', 'Wohnung'], ['house', 'Haus'], ['cottage', 'Landhaus, kleines Haus'], ['living room', 'Wohnzimmer'], ['kitchen', 'Küche'], ['bedroom', 'Schlafzimmer'], ['bathroom', 'Badezimmer'], ['hall', 'Flur'],
    ['attic', 'Dachboden'], ['garden', 'Garten'], ['garage', 'Garage'], ['sofa', 'Sofa'], ['armchair', 'Sessel'], ['wardrobe', 'Kleiderschrank'], ['shelf', 'Regal'], ['carpet', 'Teppich'],
    ['curtains', 'Vorhänge'], ['mirror', 'Spiegel'], ['ground floor', 'Erdgeschoss'], ['first floor', 'erster Stock (UK)'], ['Whose bag is this?', 'Wem gehört diese Tasche?'], ['mine / yours', 'meins / deins'],
    ['his / hers', 'seins / ihrs'], ['ours / theirs', 'unseres / ihrs (Mehrzahl)'], ['the girls’ room', 'das Zimmer der Mädchen']
  ],
  pool: [
    A('Wie fragst du „Wem gehört diese Tasche?“', ['Whose bag is this?', 'Who’s bag is this?', 'Whom bag is this?', 'Which bag owns this?'], 0, 'Whose + Nomen.'),
    A('Welche Antwort passt zu „Whose pencil is this?“', ['It’s mine.', 'It’s my.', 'It’s me.', 'It’s I.'], 0, 'mine = meins.'),
    A('The red bike is ___. (gehört ihr)', ['hers', 'her', 'she', 'she’s'], 0, 'hers = ihrs.'),
    A('These books are ___. (unsere)', ['ours', 'our', 'us', 'ours’'], 0, 'ours.'),
    A('Wie sagst du „Das ist Toms Zimmer“?', ['This is Tom’s room.', 'This is Toms room.', 'This is Toms’ room.', 'This is room of Tom.'], 0, 'Einzahl: ’s.'),
    A('Wie sagst du „das Zimmer der Mädchen“ (mehrere)?', ['the girls’ room', 'the girl’s room', 'the girls room’s', 'the room girls’'], 0, 'Mehrzahl auf -s: s’.'),
    A('Wie sagst du „das Zimmer der Kinder“?', ['the children’s room', 'the childrens’ room', 'the childrens room', 'the children room’s'], 0, 'children ist unregelmäßig: ’s.'),
    A('Welches Wort bedeutet „Kleiderschrank“?', ['wardrobe', 'cupboard', 'shelf', 'drawer'], 0, 'wardrobe = Kleiderschrank.'),
    A('Was bedeutet „flat“ im britischen Englisch?', ['Wohnung', 'Haus', 'Garten', 'Dachboden'], 0, 'flat = Wohnung.'),
    A('„Who’s“ ist die Kurzform von …', ['who is', 'whose', 'who was not', 'who does'], 0, 'who’s = who is (oder who has).'),
    A('Welcher Satz ist richtig?', ['Whose shoes are these? – They’re mine.', 'Who’s shoes are these? – They’re mine.', 'Whose shoes are these? – They’re my.', 'Whose shoe is these? – It’s mine.'], 0, 'Whose + mine.'),
    A('Wie sagst du „das Ende der Straße“?', ['the end of the road', 'the road’s end of', 'the road end’s', 'the end road'], 0, 'Dinge: of.'),
    A('Was bedeutet „ground floor“?', ['Erdgeschoss', 'erster Stock', 'Keller', 'Dachboden'], 0, 'ground floor = Erdgeschoss.'),
    A('Was bedeutet „first floor“ in Großbritannien?', ['erster Stock', 'Erdgeschoss', 'zweiter Stock', 'Keller'], 0, 'eine Etage über dem Erdgeschoss.'),
    A('Welches Wort bedeutet „Sessel“?', ['armchair', 'sofa', 'stool', 'bench'], 0, 'armchair = Sessel.'),
    A('Welcher Satz ist richtig?', ['That bag isn’t yours, it’s mine.', 'That bag isn’t your, it’s mine.', 'That bag isn’t yours, it’s my.', 'That bag isn’t yours’s, it’s mine.'], 0, 'yours / mine ohne Apostroph.'),
    Z('Vor dem Nomen oder allein stehend?', ['vor dem Nomen (my …)', 'allein stehend (mine …)'], [['my', 0], ['your', 0], ['her', 0], ['mine', 1], ['yours', 1], ['hers', 1], ['ours', 1], ['our', 0], ['their', 0], ['theirs', 1]], 'my, your, her, our, their + Nomen; mine, yours, hers, ours, theirs allein.'),
    Z('In welchem Raum findest du das?', ['kitchen', 'bedroom', 'bathroom', 'living room'], [['fridge', 0], ['cooker', 0], ['bed', 1], ['wardrobe', 1], ['shower', 2], ['toilet', 2], ['sofa', 3], ['TV', 3]], 'Fridge, cooker = Küche; bed, wardrobe = Schlafzimmer.'),
    Z('Einzahl oder Mehrzahl?', ['Einzahl (’s)', 'Mehrzahl (s’)'], [['the boy’s room', 0], ['the boys’ room', 1], ['my sister’s bag', 0], ['my sisters’ bags', 1], ['the dog’s bowl', 0], ['the dogs’ bowls', 1]], 'Einzahl ’s, Mehrzahl s’.'),
    Z('Möbel oder Raum?', ['Möbel', 'Raum'], [['sofa', 0], ['desk', 0], ['armchair', 0], ['shelf', 0], ['kitchen', 1], ['bathroom', 1], ['attic', 1], ['garage', 1]], 'Sofa, Schreibtisch … = Möbel.'),
    L('___ bag is this? – It’s Anna’s. (Wessen)', ['Whose', 'whose'], 'Whose = wessen.', 'Setze das Fragewort ein.'),
    L('This book isn’t yours. It’s ___. (meins)', ['mine'], 'mine = meins.', 'Setze das Possessivpronomen ein.'),
    L('That isn’t her pen. It’s ___. (seins)', ['his'], 'his bleibt his.', 'Setze das Possessivpronomen ein.'),
    L('The house on the corner is ___. (unseres)', ['ours'], 'ours = unseres.', 'Setze das Possessivpronomen ein.'),
    L('I sit on the ___ to watch TV. (Sofa)', ['sofa'], 'sofa = Sofa.', 'Setze das fehlende Wort ein.'),
    L('My clothes are in the ___. (Kleiderschrank)', ['wardrobe'], 'wardrobe.', 'Setze das fehlende Wort ein.'),
    L('You can cook in the ___. (Küche)', ['kitchen'], 'kitchen = Küche.', 'Setze das fehlende Wort ein.'),
    L('The ___ floor is the floor at street level. (Erdgeschoss)', ['ground'], 'ground floor.', 'Setze das fehlende Wort ein.'),
    L('___ is that? – It’s my brother. (Wer)', ['Who', 'who'], 'Who = wer.', 'Setze das Fragewort ein.'),
    L('Whose ___ is this? (Mantel)', ['coat'], 'coat = Mantel.', 'Setze das fehlende Wort ein.'),
    L('That’s the end ___ the road.', ['of'], 'the end of …', 'Setze das fehlende Wort ein.'),
    L('Is this pen ___? (deiner)', ['yours'], 'yours = deiner.', 'Setze das Possessivpronomen ein.'),
    L('We’re going to my grandparents’ ___ at the weekend. (Haus)', ['house'], 'house = Haus.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Möbelstücke an.', 'In my room there is a *bed* and a *desk* and a big *wardrobe* but no balcony', 'bed, desk, wardrobe.'),
    K('Klicke alle allein stehenden Possessivpronomen an.', 'This is my bag and that one is *yours* and the red one is *hers*', 'yours und hers stehen ohne Nomen.'),
    K('Klicke alle Wörter an, die Besitz mit ’s zeigen.', 'That’s *Tom’s* bag and these are *Lisa’s* shoes but this is my pen', 'Tom’s und Lisa’s.'),
    K('Klicke alle Räume an.', 'Mum is in the *kitchen* and Dad is in the *garage* and I am in the *bedroom*', 'kitchen, garage, bedroom.'),
    S('Ordne die Wörter zu einer Frage.', ['Whose', 'bag', 'is', 'this'], 'Whose bag is this?', true),
    S('Ordne die Wörter zu einem Satz.', ['This', 'book', 'is', 'not', 'yours', 'it’s', 'mine'], 'This book is not yours, it’s mine.', true),
    S('Ordne die Wörter zu einem Satz.', ['That', 'is', 'Tom’s', 'room'], 'That is Tom’s room.', true),
    S('Ordne die Wörter zu einem Satz.', ['The', 'red', 'bike', 'is', 'hers'], 'The red bike is hers.', true),
    S('Ordne die Wörter zu einer Frage.', ['Whose', 'shoes', 'are', 'these'], 'Whose shoes are these?', true),
    H('Whose jacket is this? – It’s mine. I put it on the chair.', 'Wem gehört die Jacke?', ['der sprechenden Person', 'dem Gesprächspartner', 'dem Bruder', 'niemandem'], 0, 'It’s mine = sie gehört mir.'),
    H('My room is on the first floor. It has a bed, a desk and a big wardrobe.', 'Welches Möbelstück wird NICHT genannt?', ['ein Sofa', 'ein Bett', 'ein Schreibtisch', 'ein Schrank'], 0, 'bed, desk, wardrobe – kein Sofa.'),
    H('Those aren’t our keys. They’re theirs.', 'Wem gehören die Schlüssel?', ['ihnen', 'uns', 'mir', 'ihm'], 0, 'theirs = ihnen gehörend.'),
    H('My grandparents live in a small cottage with a big garden.', 'Wie wohnen die Großeltern?', ['in einem kleinen Haus mit großem Garten', 'in einer Wohnung im 5. Stock', 'auf einem Bauernhof', 'im Hochhaus'], 0, 'cottage = kleines Haus.'),
    D('Whose bag is this?', ['Whose bag is this?'], 'Wem gehört diese Tasche?'),
    D('This book is not yours, it’s mine.', ['This book is not yours, it’s mine.', 'This book isn’t yours, it’s mine.', 'This book is not yours, it is mine.'], 'Dieses Buch gehört nicht dir, es gehört mir.'),
    D('The girls’ room is upstairs.', ['The girls’ room is upstairs.'], 'Das Zimmer der Mädchen ist oben.'),
    D('My room is on the first floor.', ['My room is on the first floor.'], 'Mein Zimmer ist im ersten Stock.')
  ]
});
