/* Komparativ, as … as, Superlativ: ein Gemüsewettbewerb. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u4'), {
  lp: ['H2b', 'L2a', 'Z2', 'S2a', 'S2b', 'M'],
  inhalt: [
    { h: 'Der große Gemüsewettbewerb: Wörter', html: `
      <p>Im (erfundenen) Dorf <b>Bramblecombe</b> gibt es jeden Herbst einen Wettbewerb: Wer hat das größte, schwerste oder lustigste Gemüse? Zum Vergleichen brauchst du zuerst <b>Namen</b> und <b>Eigenschaftswörter</b> (Adjektive).</p>
      ${tab(['Gemüse und Obst', 'Deutsch'], [
        [V('cucumber') + ' · ' + V('carrot') + ' · ' + V('leek'), 'Gurke · Karotte · Lauch'], [V('cabbage') + ' · ' + V('potato') + ' · ' + V('onion'), 'Kraut · Erdapfel · Zwiebel'],
        [V('marrow') + ' · ' + V('tomato') + ' · ' + V('radish'), 'Riesenzucchini · Paradeiser · Radieschen'], [V('cherry') + ' · ' + V('orange') + ' · ' + V('melon'), 'Kirsche · Orange · Melone']
      ])}
      ${tab(['Adjektiv', 'Gegenteil', 'Deutsch'], [
        [V('big') + ' / ' + V('large'), V('small') + ' / ' + V('tiny'), 'groß – klein'], [V('long'), V('short'), 'lang – kurz'], [V('thick'), V('thin'), 'dick – dünn'],
        [V('heavy'), V('light'), 'schwer – leicht'], [V('sweet'), V('sour'), 'süß – sauer'], [V('expensive'), V('cheap'), 'teuer – billig'], [V('fresh'), V('old'), 'frisch – alt']
      ])}
      <p>Zum Beschreiben: ${V('This cucumber is long and thin.')} · ${V('That cabbage is very heavy.')} · ${V('The cherries are sweet.')}</p>` },
    { h: 'Der Komparativ: bigger than', html: `
      <p>Wenn du <b>zwei</b> Dinge vergleichst, steigerst du das Adjektiv und verwendest <b>than</b> (= als): <i>A melon is bigger than an orange.</i> Im Deutschen ist das einfach: groß – größer – am größten. Im Englischen gibt es <b>zwei Wege</b>, und du musst dich für einen entscheiden:</p>
      ${tab(['Adjektiv', 'Regel', 'Beispiel'], [
        ['<b>kurz</b> (eine Silbe)', '+ <b>-er</b>', V('long → longer') + ' · ' + V('cheap → cheaper') + ' · ' + V('sweet → sweeter')],
        ['<b>kurz</b>, endet auf e', '+ <b>-r</b>', V('large → larger') + ' · ' + V('nice → nicer')],
        ['<b>kurz</b>, Konsonant-Vokal-Konsonant', 'Konsonant <b>verdoppeln</b> + -er', V('big → bigger') + ' · ' + V('hot → hotter')],
        ['endet auf <b>-y</b>', 'y → <b>i</b> + -er', V('heavy → heavier') + ' · ' + V('funny → funnier')],
        ['<b>lang</b> (zwei und mehr Silben)', '<b>more</b> + Adjektiv', V('more expensive') + ' · ' + V('more delicious') + ' · ' + V('more beautiful')],
        ['<b>unregelmäßig</b>', 'musst du lernen', V('good → better') + ' · ' + V('bad → worse')]
      ])}
      <p><b>Wichtig:</b> Man macht <b>nie beides zugleich</b>: <s>${E('more longer')}</s>, <s>${E('more bigger')}</s>. Und <b>than</b> (= als) ist nicht <b>then</b> (= dann): ${E('A leek is longer than a carrot.')} Auf Deutsch sagen wir dafür „als“, also: ein Vergleich → <i>than</i>.</p>` },
    { h: 'as … as: gleich oder nicht gleich', html: `
      <p>Wenn zwei Dinge <b>gleich</b> sind, benutzt du <b>as + Adjektiv + as</b> (so … wie). Wenn nicht, <b>not as … as</b> (nicht so … wie). Das Adjektiv bleibt dabei <b>in der Grundform</b> – keine Steigerung!</p>
      ${tab(['English', 'Deutsch'], [
        [V('My tomato is as big as an apple.'), 'Mein Paradeiser ist so groß wie ein Apfel.'], [V('A radish isn’t as sweet as a cherry.'), 'Ein Radieschen ist nicht so süß wie eine Kirsche.'],
        [V('Onions are not as expensive as cherries.'), 'Zwiebeln sind nicht so teuer wie Kirschen.'], [V('My carrot is the same size as your carrot.'), 'Meine Karotte ist gleich groß wie deine.']
      ])}
      <p>Im Deutschen heißt „so … wie“ immer „wie“, auch beim Vergleich „größer <b>als</b>“ gibt es das Wort „als“ – das Englische hat dafür klare Wörter: <b>as … as</b> für Gleichheit, <b>than</b> für Ungleichheit. Verwechsle nicht: <s>${E('She is as tall than me.')}</s> → ${E('She is as tall as me.')}</p>` },
    { h: 'Der Superlativ und ein kurzer Steckbrief', html: `
      <p>Wenn du <b>mehr als zwei</b> vergleichst, brauchst du den <b>Superlativ</b> (der / die / das größte …): <b>the + Adjektiv + -est</b> oder <b>the most + Adjektiv</b>. Dazu gehören oft <b>in</b> (Ort) und <b>of</b> (Gruppe): <i>the biggest cabbage <b>in</b> the village</i>, <i>the best of all</i>.</p>
      ${tab(['Grundform', 'Komparativ', 'Superlativ'], [
        [V('long'), V('longer'), V('the longest')], [V('big'), V('bigger'), V('the biggest')], [V('heavy'), V('heavier'), V('the heaviest')],
        [V('expensive'), V('more expensive'), V('the most expensive')], [V('good'), V('better'), V('the best')], [V('bad'), V('worse'), V('the worst')]
      ])}
      <p>Ein Steckbrief zum Siegergemüse (erfunden): <i>Name: Big Bertie. Type: marrow. Weight: 31 kilos. Bertie is the heaviest marrow in Bramblecombe. He is longer than a skateboard, but he isn’t as long as Mr Pratt’s cucumber. He is greener than the grass, and he has got the funniest shape of all: he looks like a sleeping seal.</i></p>
      <p><b>Aussprache:</b> <b>/dʒ/</b> wie „dsch“ in ${V('orange')}, ${V('vegetable')}, ${V('large')} · <b>/tʃ/</b> wie „tsch“ in ${V('cherry')}, ${V('cheap')}, ${V('watch')}. Achte auf den Unterschied: <i>jam</i> – <i>cherry</i>.</p>` }
  ],
  merke: `<ul>
    <li><b>Komparativ:</b> kurze Adjektive <b>+ -er</b> (<i>longer</i>), lange <b>more + Adjektiv</b> (<i>more expensive</i>), danach <b>than</b>. Unregelmäßig: <i>good – better, bad – worse</i>.</li>
    <li><b>as … as</b> (gleich) und <b>not as … as</b> (nicht so): Adjektiv bleibt in der Grundform.</li>
    <li><b>Superlativ:</b> <b>the + -est</b> (<i>the longest</i>) oder <b>the most + Adjektiv</b>; mit <i>in the village / of all</i>. Unregelmäßig: <i>the best, the worst</i>.</li>
    <li>Rechtschreibung: <i>big → bigger</i>, <i>heavy → heavier</i>, <i>large → larger</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('more longer')}</s> → ${E('longer')} · <s>${E('expensiver')}</s> → ${E('more expensive')} · <s>${E('bigger then')}</s> → ${E('bigger than')} · <s>${E('as big than')}</s> → ${E('as big as')} · <s>${E('the most biggest')}</s> → ${E('the biggest')} · <s>${E('gooder')}</s> → ${E('better')} · <s>${E('biger')}</s> → ${E('bigger')} · <s>${E('the biggest cabbage of the village')}</s> → ${E('in the village')}</p>`,
  eltern: `<ul>
    <li>Der häufigste Fehler: <b>Doppelsteigerung</b> („more bigger“) und <b>then / than</b>. Beides lässt sich gut an Alltagsdingen üben.</li>
    <li>Spiel für zu Hause: Legen Sie drei Stück Obst oder Gemüse auf den Tisch: „Which one is heavier? Which one is the longest?“</li>
    <li>Wörter wie <i>orange</i> und <i>cherry</i> enthalten besondere Laute (dsch / tsch): im Eltern-Modus unter „Aussprache“ nachhören.</li>
    <li>Das Dorf, der Wettbewerb und Big Bertie sind erfunden.</li></ul>`,
  karten: [
    ['cucumber', 'Gurke'], ['carrot', 'Karotte'], ['cabbage', 'Kraut'], ['potato', 'Erdapfel'], ['onion', 'Zwiebel'], ['radish', 'Radieschen'], ['cherry', 'Kirsche'], ['melon', 'Melone'], ['leek', 'Lauch'],
    ['expensive', 'teuer'], ['cheap', 'billig'], ['heavy', 'schwer'], ['light', 'leicht'], ['long', 'lang'], ['sweet', 'süß'], ['sour', 'sauer'], ['delicious', 'köstlich'],
    ['bigger than', 'größer als'], ['as big as', 'so groß wie'], ['not as sweet as', 'nicht so süß wie'], ['the biggest', 'der größte'], ['better', 'besser'], ['the best', 'der / die / das beste'],
    ['worse', 'schlechter'], ['the worst', 'der / die / das schlechteste'], ['Which one is the heaviest?', 'Welches ist am schwersten?']
  ],
  pool: [
    A('Wie bildest du die Steigerung von „long“?', ['longer', 'more long', 'longest', 'longier'], 0, 'kurzes Adjektiv: + -er.'),
    A('Wie bildest du die Steigerung von „expensive“?', ['more expensive', 'expensiver', 'most expensive', 'expensivest'], 0, 'langes Adjektiv: more + Adjektiv.'),
    A('Welcher Satz ist richtig?', ['A leek is longer than a carrot.', 'A leek is more long than a carrot.', 'A leek is longer then a carrot.', 'A leek is long than a carrot.'], 0, 'long → longer, dann than.'),
    A('Was ist der Komparativ von „good“?', ['better', 'gooder', 'more good', 'best'], 0, 'good – better – best.'),
    A('Was ist der Superlativ von „bad“?', ['the worst', 'the baddest', 'the most bad', 'the worse'], 0, 'bad – worse – the worst.'),
    A('Welcher Satz ist richtig?', ['Bertie is the biggest marrow in the village.', 'Bertie is the most big marrow in the village.', 'Bertie is biggest marrow of the village.', 'Bertie is the bigger marrow of all in the village.'], 0, 'the biggest … in the village.'),
    A('Wie sagst du „Ein Radieschen ist nicht so süß wie eine Kirsche“?', ['A radish isn’t as sweet as a cherry.', 'A radish isn’t so sweet than a cherry.', 'A radish isn’t as sweeter as a cherry.', 'A radish isn’t sweet as a cherry.'], 0, 'not as … as + Grundform.'),
    A('Welcher Satz ist richtig?', ['Melons are heavier than oranges.', 'Melons are more heavy than oranges.', 'Melons are heavyer than oranges.', 'Melons are heaviest than oranges.'], 0, 'heavy → heavier.'),
    A('Wie lautet der Komparativ von „big“?', ['bigger', 'biger', 'more big', 'biggest'], 0, 'Konsonant verdoppeln.'),
    A('Welches Wort bedeutet „teuer“?', ['expensive', 'cheap', 'sour', 'heavy'], 0, 'expensive = teuer.'),
    A('Wie sagst du „so groß wie ein Apfel“?', ['as big as an apple', 'so big as an apple', 'as bigger as an apple', 'as big than an apple'], 0, 'as … as.'),
    A('Welcher Satz ist richtig?', ['These are the most expensive cherries at the market.', 'These are the expensivest cherries at the market.', 'These are most expensive cherries at the market.', 'These are the more expensive cherries of all.'], 0, 'the most + Adjektiv.'),
    A('Was bedeutet „sour“?', ['sauer', 'süß', 'salzig', 'Soße'], 0, 'sour = sauer.'),
    A('Wie fragst du „Welche Gurke ist am längsten?“', ['Which cucumber is the longest?', 'Which cucumber is the most long?', 'Which cucumber is longest the?', 'Which is cucumber the longest?'], 0, 'the longest.'),
    A('Welcher Satz ist richtig?', ['My tomato is smaller than yours.', 'My tomato is more small than yours.', 'My tomato is smallest than yours.', 'My tomato is smaller that yours.'], 0, 'smaller than.'),
    A('Wie beginnt die Aussprache von „cherry“?', ['tsch (/tʃ/)', 'dsch (/dʒ/)', 'k wie in „Karotte“', 'sch (/ʃ/)'], 0, 'cherry = /ˈtʃeri/.'),
    Z('Wie steigerst du? -er oder more?', ['-er / -est', 'more / most'], [['long', 0], ['big', 0], ['small', 0], ['sweet', 0], ['expensive', 1], ['delicious', 1], ['beautiful', 1], ['interesting', 1]], 'Kurze Adjektive: -er; lange: more.'),
    Z('Ordne die Steigerungsstufe zu.', ['Grundform', 'Komparativ', 'Superlativ'], [['big', 0], ['bigger', 1], ['the biggest', 2], ['good', 0], ['better', 1], ['the best', 2]], 'Grundform – Komparativ – Superlativ.'),
    Z('Richtig geschrieben?', ['richtig', 'falsch'], [['happier', 0], ['happyer', 1], ['bigger', 0], ['biger', 1], ['larger', 0], ['largeer', 1]], 'y → ier, Konsonant verdoppeln, large → larger.'),
    Z('Wie schmeckt oder wirkt das meistens?', ['süß', 'sauer', 'schwer'], [['cherry', 0], ['melon juice', 0], ['lemon', 1], ['vinegar', 1], ['a sack of potatoes', 2], ['a giant marrow', 2]], 'cherry, melon = süß; lemon, vinegar (Essig) = sauer; Sack, Riesenzucchini = schwer.'),
    L('A melon is ___ than an orange. (big)', ['bigger'], 'big → bigger.', 'Setze den Komparativ ein.'),
    L('A leek is ___ than a carrot. (long)', ['longer'], 'long → longer.', 'Setze den Komparativ ein.'),
    L('A cherry is ___ than a tomato. (small)', ['smaller'], 'small → smaller.', 'Setze den Komparativ ein.'),
    L('Cherries are ___ expensive than onions.', ['more'], 'more expensive.', 'Setze das fehlende Wort ein.'),
    L('Bertie is the ___ marrow in the village. (big)', ['biggest'], 'big → the biggest.', 'Setze den Superlativ ein.'),
    L('This is the ___ story I know. (good)', ['best'], 'good → the best.', 'Setze den Superlativ ein.'),
    L('A radish isn’t as sweet ___ a cherry.', ['as'], 'not as … as.', 'Setze das fehlende Wort ein.'),
    L('My tomato is as big ___ your apple.', ['as'], 'as … as.', 'Setze das fehlende Wort ein.'),
    L('This onion is ___ than the old one. (fresh)', ['fresher'], 'fresh → fresher.', 'Setze den Komparativ ein.'),
    L('Potatoes are ___ than radishes. (heavy)', ['heavier'], 'heavy → heavier.', 'Setze den Komparativ ein.'),
    L('The ___ carrot looks like a dancing man. (funny)', ['funniest'], 'funny → funniest.', 'Setze den Superlativ ein.'),
    L('This film is ___ than the first one. (bad)', ['worse'], 'bad → worse.', 'Setze den Komparativ ein.'),
    L('These are the ___ expensive cherries at the market.', ['most'], 'the most expensive.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Komparative an.', 'A leek is *longer* than a carrot and a melon is *heavier* than an orange', 'longer und heavier sind Komparative.'),
    K('Klicke alle Superlative an.', 'The *biggest* cabbage is green and the *smallest* is a tiny red one', 'biggest und smallest sind Superlative.'),
    K('Klicke alle Wörter an, die einen Vergleich bilden (as / than).', 'An onion is not *as* sweet *as* a cherry and smaller *than* a melon', 'as … as und than bilden den Vergleich.'),
    K('Klicke alle Gemüsesorten an.', 'The *carrot* and the *onion* are cheap but the *cabbage* on the chair is huge', 'carrot, onion, cabbage.'),
    S('Ordne die Wörter zu einem Satz.', ['Cherries', 'are', 'sweeter', 'than', 'radishes'], 'Cherries are sweeter than radishes.', true),
    S('Ordne die Wörter zu einem Satz.', ['This', 'is', 'the', 'longest', 'cucumber'], 'This is the longest cucumber.', true),
    S('Ordne die Wörter zu einem Satz.', ['My', 'carrot', 'is', 'bigger', 'than', 'your', 'potato'], 'My carrot is bigger than your potato.', true),
    S('Ordne die Wörter zu einer Frage.', ['Which', 'cabbage', 'is', 'the', 'heaviest'], 'Which cabbage is the heaviest?', true),
    S('Ordne die Wörter zu einem Satz.', ['Melons', 'are', 'heavier', 'than', 'oranges'], 'Melons are heavier than oranges.', true),
    H('Bertie is the heaviest marrow in the village. He is heavier than ten cabbages.', 'Was ist Bertie?', ['das schwerste Gemüse seiner Art im Dorf', 'der kleinste Kürbis', 'ein Krautkopf', 'das längste Radieschen der ganzen Gegend'], 0, 'the heaviest marrow in the village.'),
    H('My cucumber is longer than your leek, but your leek is thicker.', 'Was stimmt?', ['Die Gurke ist länger.', 'Der Lauch ist länger.', 'Beide sind gleich lang.', 'Die Gurke ist dicker.'], 0, 'longer than = länger als.'),
    H('This lemon isn’t as sour as I thought.', 'Was sagt die Person?', ['Die Zitrone ist weniger sauer als erwartet.', 'Die Zitrone ist sehr sauer.', 'Die Zitrone ist süßer als Honig.', 'Sie mag keine Zitronen.'], 0, 'not as … as = nicht so … wie.'),
    H('The red onion is the cheapest vegetable today.', 'Was ist heute am billigsten?', ['die rote Zwiebel', 'die Gurke', 'das Kraut', 'die Karotte'], 0, 'the cheapest = am billigsten.'),
    D('A melon is heavier than an orange.', ['A melon is heavier than an orange.'], 'Eine Melone ist schwerer als eine Orange.'),
    D('A leek is longer than a carrot.', ['A leek is longer than a carrot.'], 'Ein Lauch ist länger als eine Karotte.'),
    D('This is the biggest cabbage in the village.', ['This is the biggest cabbage in the village.'], 'Das ist der größte Krautkopf im Dorf.'),
    D('Which cucumber is the longest?', ['Which cucumber is the longest?'], 'Welche Gurke ist am längsten?')
  ]
});
