/* Steigerung, as … as, Fahrzeuge, Spielekritik, Datenblatt. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u4'), {
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Komparativ und Superlativ: Wiederholung', html: `
      <p>Mit dem <b>Komparativ</b> vergleichst du <b>zwei</b> Dinge (<i>bigger than</i>), mit dem <b>Superlativ</b> hebst du das Größte von <b>mehreren</b> hervor (<i>the biggest</i>).</p>
      ${tab(['Regel', 'Grundform', 'Komparativ', 'Superlativ'], [
        ['kurz (1 Silbe)', 'fast · big', V('faster') + ' · ' + V('bigger'), V('the fastest') + ' · ' + V('the biggest')],
        ['auf -y', 'heavy · noisy', V('heavier') + ' · ' + V('noisier'), V('the heaviest') + ' · ' + V('the noisiest')],
        ['lang (2+ Silben)', 'expensive · comfortable', V('more expensive') + ' · ' + V('more comfortable'), V('the most expensive') + ' · ' + V('the most comfortable')],
        ['unregelmäßig', 'good · bad · far', V('better') + ' · ' + V('worse') + ' · ' + V('further'), V('the best') + ' · ' + V('the worst') + ' · ' + V('the furthest')]
      ])}
      <p>Im Vergleich steht <b>than</b> (<i>A train is faster than a tram.</i>); beim Superlativ <b>the</b> und oft <b>in / of</b> (<i>the oldest bike in the shop, the biggest of all</i>).</p>` },
    { h: 'much, a lot, nearly und as … as', html: `
      <p>Mit Zusätzen machst du Vergleiche <b>genauer</b>:</p>
      ${tab(['Muster', 'Bedeutung', 'Beispiel'], [
        ['<b>much / a lot / far</b> + Komparativ', 'viel (größer …)', V('A lorry is much bigger than a car.')],
        ['<b>a bit / a little / slightly</b> + Komparativ', 'ein bisschen', V('This bike is slightly older than that one.')],
        ['<b>nearly the + Superlativ</b>', 'fast der …', V('It’s nearly the cheapest bike in the shop.')],
        ['<b>by far the + Superlativ</b>', 'bei Weitem der …', V('The red tram is by far the oldest tram in town.')],
        ['<b>as + Adjektiv + as</b>', 'so … wie (gleich)', V('My scooter is as fast as your bike.')],
        ['<b>not as + Adjektiv + as</b>', 'nicht so … wie', V('A scooter is not as heavy as a motorbike.')],
        ['<b>nearly as … as</b>', 'fast so … wie', V('The bus is nearly as fast as the tram.')],
        ['<b>the same as / different from</b>', 'dasselbe wie / anders als', V('Trams are different from trains.')]
      ])}
      <p><b>Merke:</b> Nach <i>much</i> und <i>a bit</i> kommt der <b>Komparativ</b> (nicht <s>much more big</s>). Bei <i>as … as</i> steht die <b>Grundform</b> (nicht <s>as faster as</s>).</p>` },
    { h: 'Unterwegs: Fahrzeuge vergleichen', html: `
      <p>Womit kommst du am besten ans Ziel? Beim <b>Vergleichen von Fahrzeugen</b> brauchst du viele Eigenschaftswörter:</p>
      ${tab(['English', 'Deutsch'], [
        [V('tram') + ' · ' + V('train') + ' · ' + V('lorry') + ' · ' + V('van') + ' · ' + V('scooter') + ' · ' + V('ferry') + ' · ' + V('cargo bike'), 'Straßenbahn · Zug · Lastwagen · Lieferwagen · Roller · Fähre · Lastenrad'],
        [V('safe') + ' · ' + V('reliable') + ' · ' + V('comfortable') + ' · ' + V('noisy') + ' · ' + V('crowded') + ' · ' + V('expensive'), 'sicher · zuverlässig · bequem · laut · überfüllt · teuer'],
        [V('fast') + ' · ' + V('slow') + ' · ' + V('light') + ' · ' + V('heavy') + ' · ' + V('huge') + ' · ' + V('tiny') + ' · ' + V('cheap'), 'schnell · langsam · leicht · schwer · riesig · winzig · billig'],
        [V('to repair') + ' · ' + V('to brake') + ' · ' + V('to carry') + ' · ' + V('to park') + ' · ' + V('wheel') + ' · ' + V('engine'), 'reparieren · bremsen · transportieren · parken · Rad · Motor']
      ])}
      <p>Eine kurze Beschreibung (erfunden): <i>In our street there are three ways to get to school. The bus is the most comfortable, but it is also the most crowded. My old bike is much cheaper than the bus and nearly as fast. My neighbour’s cargo bike is by far the heaviest, but it can carry two children and a dog. The shorter the way, the better the bike!</i></p>` },
    { h: 'Spielekritik und Datenblatt (fact file)', html: `
      <p>Eine <b>Spielekritik</b> (game review) sagt, wie ein Brettspiel funktioniert und was du davon hältst. Aufbau: <b>1.</b> Name und Art des Spiels · <b>2.</b> Ziel und Ablauf in zwei bis drei Sätzen (Present Simple!) · <b>3.</b> was gut und was weniger gut war · <b>4.</b> Bewertung und Empfehlung.</p>
      <p>Muster (erfunden): <i>“Last Tram Home” is a board game for two to five players. You collect tickets and try to get all your passengers home before midnight. The rules are much easier than in many other games, and the little wooden trams are nearly as nice as real models. However, the last round is a bit too long. I would give it four stars. It’s perfect for rainy evenings.</i></p>
      ${tab(['Funktion', 'Formeln'], [
        ['Einstieg', V('… is a board game / a card game / a quiz for …')],
        ['Ablauf', V('The game is about …') + ' · ' + V('The players try to …')],
        ['Meinung', V('The best part was …') + ' · ' + V('It’s more exciting than …') + ' · ' + V('The rules are not as clear as …')],
        ['Bewertung', V('I would give it four stars.') + ' · ' + V('I’d recommend it to …')]
      ])}
      <p>Ein <b>Datenblatt</b> (fact file) ist <b>kurz und sachlich</b>: Name, Alter, Gewicht (<i>weight</i>), Höchstgeschwindigkeit (<i>top speed</i>), Besonderheit. Zum Beispiel (erfunden): <i>Name: The Green Snail. Type: cargo bike. Weight: 38 kg. Top speed: 25 km/h. Special feature: it has the loudest bell in the street.</i></p>` }
  ],
  merke: `<ul>
    <li><b>Komparativ:</b> kurz <i>-er</i> (<i>faster</i>), lang <i>more …</i> (<i>more expensive</i>), + <i>than</i>. <b>Superlativ:</b> <i>the -est / the most …</i>.</li>
    <li>unregelmäßig: <i>good – better – the best, bad – worse – the worst, far – further – the furthest.</i></li>
    <li><b>much / a lot / a bit + Komparativ</b> (<i>much bigger</i>); <b>by far the + Superlativ</b>.</li>
    <li><b>as + Grundform + as</b> (gleich), <b>not as … as</b> (nicht so …).</li>
    <li>Spielekritik: Name – Ablauf (Present) – Meinung – Bewertung. Datenblatt: kurz und sachlich.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('A train is more fast than a tram.')}</s> → ${E('A train is faster than a tram.')} · <s>${E('This game is more better.')}</s> → ${E('This game is better.')} · <s>${E('He is the most tallest.')}</s> → ${E('He is the tallest.')} · <s>${E('as faster as')}</s> → ${E('as fast as')} · <s>${E('A lorry is bigger as a van.')}</s> → ${E('A lorry is bigger than a van.')} · <s>${E('much more big')}</s> → ${E('much bigger')}</p>`,
  eltern: `<ul>
    <li>Die Steigerung ist im Deutschen einfacher („größer als“, „am größten“). Die englische Regel hängt von der <b>Silbenzahl</b> ab; üben Sie mit Alltagsvergleichen: „Which is faster: the bus or your bike?“</li>
    <li>Wichtig sind <b>than</b> (nicht <i>as</i>) beim Komparativ und die <b>Grundform</b> bei <i>as … as</i>.</li>
    <li>Vergleichen Sie unterwegs, was Sie sehen: Autos, Busse, Fahrräder. Oder lassen Sie Ihr Kind nach einem Spieleabend eine kleine Kritik auf Englisch sagen.</li>
    <li>Das Brettspiel „Last Tram Home“ und alle Fahrzeuge in den Beispielen sind erfunden.</li></ul>`,
  karten: [
    ['tram', 'Straßenbahn'], ['lorry', 'Lastwagen'], ['van', 'Lieferwagen'], ['ferry', 'Fähre'], ['cargo bike', 'Lastenrad'], ['huge', 'riesig'], ['tiny', 'winzig'], ['reliable', 'zuverlässig'],
    ['comfortable', 'bequem'], ['crowded', 'überfüllt'], ['repair', 'reparieren'], ['brake', 'bremsen'], ['wheel', 'Rad'], ['engine', 'Motor'], ['bigger than', 'größer als'], ['the biggest', 'der größte'],
    ['more expensive', 'teurer'], ['better · worse', 'besser · schlechter'], ['much bigger', 'viel größer'], ['by far the best', 'bei Weitem der Beste'], ['as fast as', 'so schnell wie'], ['not as big as', 'nicht so groß wie'],
    ['game review', 'Spielekritik'], ['I would give it four stars.', 'Ich würde vier Sterne geben.']
  ],
  pool: [
    A('Wie heißt der Komparativ von „fast“?', ['faster', 'more fast', 'fastest', 'fastly'], 0, 'kurz: -er.'),
    A('Wie heißt der Komparativ von „expensive“?', ['more expensive', 'expensiver', 'most expensive', 'expensivest'], 0, 'lang: more.'),
    A('Wie heißt der Superlativ von „big“?', ['the biggest', 'the most big', 'the bigger', 'the bigest'], 0, 'Verdopplung: biggest.'),
    A('Wie heißt der Superlativ von „good“?', ['the best', 'the goodest', 'the most good', 'the better'], 0, 'good – better – best.'),
    A('Wie heißt der Komparativ von „heavy“?', ['heavier', 'more heavy', 'heavyer', 'heavies'], 0, 'y → ier.'),
    A('Wie heißt der Superlativ von „bad“?', ['the worst', 'the baddest', 'the most bad', 'the worse'], 0, 'bad – worse – worst.'),
    A('Welcher Satz ist richtig?', ['A lorry is bigger than a van.', 'A lorry is bigger as a van.', 'A lorry is more big than a van.', 'A lorry is bigger then a van.'], 0, 'than.'),
    A('Welcher Satz ist richtig?', ['A train is much longer than a bus.', 'A train is much more long than a bus.', 'A train is many longer than a bus.', 'A train is very longer than a bus.'], 0, 'much + Komparativ.'),
    A('Welcher Satz ist richtig?', ['My scooter is as fast as your bike.', 'My scooter is as faster as your bike.', 'My scooter is as fast than your bike.', 'My scooter is so fast than your bike.'], 0, 'as + Grundform + as.'),
    A('Welcher Satz ist richtig?', ['A scooter is not as heavy as a car.', 'A scooter is not so heavier as a car.', 'A scooter is no as heavy as a car.', 'A scooter not as heavy than a car.'], 0, 'not as … as.'),
    A('Wie sagst du „bei Weitem der größte“?', ['by far the biggest', 'by far biggest', 'far by the biggest', 'much the biggest'], 0, 'by far the + Superlativ.'),
    A('Was bedeutet „lorry“?', ['Lastwagen', 'Straßenbahn', 'Fähre', 'Traktor'], 0, 'lorry = Lastwagen.'),
    A('Was bedeutet „reliable“?', ['zuverlässig', 'bequem', 'laut', 'teuer'], 0, 'reliable = zuverlässig.'),
    A('Was gehört nicht in eine Spielekritik?', ['eine Wegbeschreibung', 'der genaue Spielablauf', 'die Meinung', 'die Bewertung'], 0, 'Wegbeschreibung.'),
    A('In welcher Zeit erklärst du, wie ein Spiel abläuft?', ['Present Simple', 'Past Perfect', 'Future', 'Past Continuous'], 0, 'Ablauf im Present Simple.'),
    Z('Wie steigerst du?', ['-er / -est', 'more / most', 'unregelmäßig'], [['fast', 0], ['cheap', 0], ['expensive', 1], ['comfortable', 1], ['good', 2], ['bad', 2]], 'Steigerungsregeln.'),
    Z('Welche Form passt?', ['richtig', 'falsch'], [['much bigger', 0], ['much more big', 1], ['as fast as', 0], ['as faster as', 1], ['the most tall', 1], ['the tallest', 0]], 'richtig / falsch.'),
    Z('Wo fährt das?', ['auf Schienen', 'auf der Straße', 'auf dem Wasser'], [['train', 0], ['tram', 0], ['lorry', 1], ['van', 1], ['ferry', 2], ['boat', 2]], 'train, tram: Schienen; lorry, van: Straße; ferry, boat: Wasser.'),
    Z('Was passt ins Datenblatt?', ['Gewicht', 'Geschwindigkeit'], [['38 kg', 0], ['two tonnes', 0], ['900 grams', 0], ['25 km/h', 1], ['top speed', 1], ['very fast', 1]], 'weight / speed.'),
    L('A train is ___ than a tram. (fast)', ['faster'], 'fast → faster.', 'Setze den Komparativ ein.'),
    L('This is the ___ bike in the shop. (big)', ['biggest'], 'big → biggest.', 'Setze den Superlativ ein.'),
    L('A car is ___ expensive than a bike. (mehr)', ['more'], 'more expensive.', 'Setze das fehlende Wort ein.'),
    L('This game is ___ than the other one. (good)', ['better'], 'good → better.', 'Setze den Komparativ ein.'),
    L('It was the ___ game I have ever played. (bad)', ['worst'], 'bad → worst.', 'Setze den Superlativ ein.'),
    L('A lorry is bigger ___ a van.', ['than'], 'than.', 'Setze das fehlende Wort ein.'),
    L('My scooter is as fast ___ your bike.', ['as'], 'as … as.', 'Setze das fehlende Wort ein.'),
    L('A train is ___ longer than a bus. (viel)', ['much', 'far', 'a lot'], 'much + Komparativ.', 'Setze das fehlende Wort ein.'),
    L('The red tram is by ___ the oldest tram in town. (bei Weitem)', ['far'], 'by far.', 'Setze das fehlende Wort ein.'),
    L('A scooter is not as ___ as a car. (heavy)', ['heavy'], 'Grundform.', 'Setze die Grundform ein.'),
    L('I would ___ it four stars. (geben)', ['give'], 'give … stars.', 'Setze das fehlende Wort ein.'),
    L('The game is ___ a night tram. (handelt von)', ['about'], 'about.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Komparative an.', 'A train is *faster* than a tram and a lorry is *bigger* than a van but a car is *more* *expensive*', 'faster, bigger, more expensive.'),
    K('Klicke alle Superlative an.', 'The red tram is *the* *oldest* tram and the blue bike is *the* *cheapest* bike', 'the oldest, the cheapest.'),
    K('Klicke alle Fahrzeuge an.', 'The *lorry* and the *tram* are noisy but the *scooter* and the *ferry* are quiet', 'lorry, tram, scooter, ferry.'),
    K('Klicke alle Eigenschaftswörter an.', 'A *reliable* bike is *cheap* and a *crowded* bus can be *slow*', 'reliable, cheap, crowded, slow.'),
    S('Ordne die Wörter zu einem Satz.', ['A', 'train', 'is', 'faster', 'than', 'my', 'bike'], 'A train is faster than my bike.', true),
    S('Ordne die Wörter zu einem Satz.', ['The', 'lorry', 'is', 'much', 'bigger', 'than', 'our', 'van'], 'The lorry is much bigger than our van.', true),
    S('Ordne die Wörter zu einem Satz.', ['Trains', 'are', 'much', 'longer', 'than', 'buses'], 'Trains are much longer than buses.', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'is', 'by', 'far', 'the', 'best', 'game'], 'It is by far the best game.', true),
    H('The red tram is the oldest tram in our town. It is much older than the blue bus.', 'Was ist am ältesten?', ['die rote Straßenbahn', 'der blaue Bus', 'die blaue Straßenbahn', 'der rote Bus'], 0, 'the red tram is the oldest.'),
    H('The game is about a night tram. The rules are much easier than in other games, but the last round is a bit too long.', 'Was ist ein Kritikpunkt?', ['Die letzte Runde ist zu lang.', 'Die Regeln sind zu schwierig.', 'Das Spiel ist langweilig.', 'Das Spiel ist zu kurz.'], 0, 'the last round is too long.'),
    H('My scooter is not as big as your bike, but it is as fast as your bike.', 'Was stimmt?', ['Der Roller ist so schnell wie das Rad.', 'Der Roller ist so groß wie das Rad.', 'Das Rad ist klein.', 'Das Rad ist schneller.'], 0, 'as fast as your bike.'),
    D('A train is faster than a tram.', ['A train is faster than a tram.'], 'Ein Zug ist schneller als eine Straßenbahn.'),
    D('This is the cheapest bike in the shop.', ['This is the cheapest bike in the shop.'], 'Das ist das billigste Fahrrad im Geschäft.'),
    D('A scooter is not as heavy as a car.', ['A scooter is not as heavy as a car.'], 'Ein Roller ist nicht so schwer wie ein Auto.')
  ]
});
