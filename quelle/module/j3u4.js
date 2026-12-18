/* More! 3, Unit 4: Wild and dangerous? (Steigerung, as … as, Tiere, Filmkritik, Steckbrief). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u4'), {
  kurz: 'Tiere vergleichen und beschreiben, Komparativ und Superlativ mit Zusätzen (much, nearly) und as … as verwenden, eine Filmkritik und einen Steckbrief schreiben.',
  voraus: ['en14', 'j2u3'],
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Komparativ und Superlativ: Wiederholung', html: `
      <p>Mit dem <b>Komparativ</b> vergleichst du <b>zwei</b> Dinge (<i>bigger than</i>), mit dem <b>Superlativ</b> hebst du das Größte von <b>mehreren</b> hervor (<i>the biggest</i>).</p>
      ${tab(['Regel', 'Grundform', 'Komparativ', 'Superlativ'], [
        ['kurz (1 Silbe)', 'fast · big', V('faster') + ' · ' + V('bigger'), V('the fastest') + ' · ' + V('the biggest')],
        ['auf -y', 'heavy · scary', V('heavier') + ' · ' + V('scarier'), V('the heaviest') + ' · ' + V('the scariest')],
        ['lang (2+ Silben)', 'dangerous · beautiful', V('more dangerous') + ' · ' + V('more beautiful'), V('the most dangerous') + ' · ' + V('the most beautiful')],
        ['unregelmäßig', 'good · bad · far', V('better') + ' · ' + V('worse') + ' · ' + V('further'), V('the best') + ' · ' + V('the worst') + ' · ' + V('the furthest')]
      ])}
      <p>Im Vergleich steht <b>than</b> (<i>A cheetah is faster than a lion.</i>); beim Superlativ <b>the</b> und oft <b>in / of</b> (<i>the fastest animal in the world, the biggest of all</i>).</p>` },
    { h: 'much, a lot, nearly und as … as', html: `
      <p>Mit Zusätzen machst du Vergleiche <b>genauer</b>:</p>
      ${tab(['Muster', 'Bedeutung', 'Beispiel'], [
        ['<b>much / a lot / far</b> + Komparativ', 'viel (größer …)', V('An elephant is much bigger than a horse.')],
        ['<b>a bit / a little / slightly</b> + Komparativ', 'ein bisschen', V('This lion is slightly older than that one.')],
        ['<b>nearly the + Superlativ</b>', 'fast der …', V('It’s nearly the fastest animal.')],
        ['<b>by far the + Superlativ</b>', 'bei Weitem der …', V('The blue whale is by far the biggest animal.')],
        ['<b>as + Adjektiv + as</b>', 'so … wie (gleich)', V('A leopard is as fast as a horse.')],
        ['<b>not as + Adjektiv + as</b>', 'nicht so … wie', V('A cat is not as big as a tiger.')],
        ['<b>nearly as … as</b>', 'fast so … wie', V('A wolf is nearly as fast as a dog.')],
        ['<b>the same as / different from</b>', 'dasselbe wie / anders als', V('Wolves are different from dogs.')]
      ])}
      <p><b>Merke:</b> Nach <i>much</i> und <i>a bit</i> kommt der <b>Komparativ</b> (nicht <s>much more big</s>). Bei <i>as … as</i> steht die <b>Grundform</b> (nicht <s>as faster as</s>).</p>` },
    { h: 'Tiere: wild und gefährlich?', html: `
      <p>Viele Tiere gelten als gefährlich, sind aber meist <b>scheu</b>. Wörter für Tiere und ihre Eigenschaften:</p>
      ${tab(['English', 'Deutsch'], [
        [V('shark') + ' · ' + V('crocodile') + ' · ' + V('snake') + ' · ' + V('spider') + ' · ' + V('bear') + ' · ' + V('wolf') + ' · ' + V('eagle'), 'Hai · Krokodil · Schlange · Spinne · Bär · Wolf · Adler'],
        [V('dangerous') + ' · ' + V('harmless') + ' · ' + V('wild') + ' · ' + V('tame') + ' · ' + V('poisonous') + ' · ' + V('fierce'), 'gefährlich · harmlos · wild · zahm · giftig · wild, bedrohlich'],
        [V('fast') + ' · ' + V('slow') + ' · ' + V('strong') + ' · ' + V('huge') + ' · ' + V('tiny') + ' · ' + V('clever') + ' · ' + V('shy'), 'schnell · langsam · stark · riesig · winzig · klug · scheu'],
        [V('to hunt') + ' · ' + V('to attack') + ' · ' + V('to protect') + ' · ' + V('to escape') + ' · ' + V('prey') + ' · ' + V('predator'), 'jagen · angreifen · schützen · entkommen · Beute · Raubtier']
      ])}
      <p>Eine kurze Beschreibung (sachlich): <i>The blue whale is the biggest animal in the world. The cheetah is the fastest land animal. Many people think sharks are dangerous, but most sharks are much less dangerous than mosquitoes. The more we know about animals, the less we fear them.</i></p>` },
    { h: 'Filmkritik und Steckbrief (fact file)', html: `
      <p>Eine <b>Filmkritik</b> (film review) sagt, worum es geht und was du davon hältst. Aufbau: <b>1.</b> Titel und Art des Films · <b>2.</b> Handlung in zwei bis drei Sätzen (Present Simple!) · <b>3.</b> was gut und was weniger gut war · <b>4.</b> Bewertung und Empfehlung.</p>
      <p>Muster (erfunden): <i>“The Wild Pack” is an animated adventure about four wolves. The story is about a young wolf who gets lost and finds a new family. The animation is much more beautiful than in older films, and the music is nearly as good as in the best films I know. However, the ending is a bit too long. I would give it four stars. It’s perfect for families.</i></p>
      ${tab(['Funktion', 'Formeln'], [
        ['Einstieg', V('… is a film / an adventure / a comedy about …')],
        ['Handlung', V('The story is about …') + ' · ' + V('The main character is …')],
        ['Meinung', V('The best part was …') + ' · ' + V('It’s more exciting than …') + ' · ' + V('The acting is not as good as …')],
        ['Bewertung', V('I would give it four stars.') + ' · ' + V('I’d recommend it to …')]
      ])}
      <p>Ein <b>Steckbrief</b> (fact file) über ein Tier ist <b>kurz und sachlich</b>: Name, Lebensraum (<i>habitat</i>), Nahrung (<i>food</i>), Größe, Besonderheit. Zum Beispiel: <i>Name: Cheetah. Habitat: African grasslands. Food: antelopes. Speed: up to 100 km/h. Special feature: it is the fastest land animal.</i> (grobe, allgemeine Angaben)</p>` }
  ],
  merke: `<ul>
    <li><b>Komparativ:</b> kurz <i>-er</i> (<i>faster</i>), lang <i>more …</i> (<i>more dangerous</i>), + <i>than</i>. <b>Superlativ:</b> <i>the -est / the most …</i>.</li>
    <li>unregelmäßig: <i>good – better – the best, bad – worse – the worst, far – further – the furthest.</i></li>
    <li><b>much / a lot / a bit + Komparativ</b> (<i>much bigger</i>); <b>by far the + Superlativ</b>.</li>
    <li><b>as + Grundform + as</b> (gleich), <b>not as … as</b> (nicht so …).</li>
    <li>Filmkritik: Titel – Handlung (Present) – Meinung – Bewertung. Steckbrief: kurz und sachlich.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('A lion is more fast than a dog.')}</s> → ${E('A lion is faster than a dog.')} · <s>${E('This film is more better.')}</s> → ${E('This film is better.')} · <s>${E('He is the most tallest.')}</s> → ${E('He is the tallest.')} · <s>${E('as faster as')}</s> → ${E('as fast as')} · <s>${E('A bear is bigger as a wolf.')}</s> → ${E('A bear is bigger than a wolf.')} · <s>${E('much more big')}</s> → ${E('much bigger')}</p>`,
  eltern: `<ul>
    <li>Die Steigerung ist im Deutschen einfacher („größer als“, „am größten“). Die englische Regel hängt von der <b>Silbenzahl</b> ab; üben Sie mit Alltagsvergleichen: „Which is bigger: a cat or a dog?“</li>
    <li>Wichtig sind <b>than</b> (nicht <i>as</i>) beim Komparativ und die <b>Grundform</b> bei <i>as … as</i>.</li>
    <li>Tierfilme und Dokumentationen (englisch mit Untertiteln) eignen sich gut für das Thema. Die Angaben zu Tieren im Kapitel sind grob und allgemein gehalten; für exakte Zahlen bitte ein Lexikon verwenden.</li>
    <li>Der Film „The Wild Pack“ ist erfunden.</li></ul>`,
  karten: [
    ['dangerous', 'gefährlich'], ['harmless', 'harmlos'], ['wild', 'wild'], ['tame', 'zahm'], ['poisonous', 'giftig'], ['huge', 'riesig'], ['tiny', 'winzig'], ['shy', 'scheu'],
    ['predator', 'Raubtier'], ['prey', 'Beute'], ['hunt', 'jagen'], ['attack', 'angreifen'], ['escape', 'entkommen'], ['habitat', 'Lebensraum'], ['bigger than', 'größer als'], ['the biggest', 'der größte'],
    ['more dangerous', 'gefährlicher'], ['better · worse', 'besser · schlechter'], ['much bigger', 'viel größer'], ['by far the best', 'bei Weitem der Beste'], ['as fast as', 'so schnell wie'], ['not as big as', 'nicht so groß wie'],
    ['film review', 'Filmkritik'], ['I would give it four stars.', 'Ich würde vier Sterne geben.']
  ],
  pool: [
    A('Wie heißt der Komparativ von „fast“?', ['faster', 'more fast', 'fastest', 'fastly'], 0, 'kurz: -er.'),
    A('Wie heißt der Komparativ von „dangerous“?', ['more dangerous', 'dangerouser', 'most dangerous', 'dangerer'], 0, 'lang: more.'),
    A('Wie heißt der Superlativ von „big“?', ['the biggest', 'the most big', 'the bigger', 'the bigest'], 0, 'Verdopplung: biggest.'),
    A('Wie heißt der Superlativ von „good“?', ['the best', 'the goodest', 'the most good', 'the better'], 0, 'good – better – best.'),
    A('Wie heißt der Komparativ von „heavy“?', ['heavier', 'more heavy', 'heavyer', 'heavies'], 0, 'y → ier.'),
    A('Wie heißt der Superlativ von „bad“?', ['the worst', 'the baddest', 'the most bad', 'the worse'], 0, 'bad – worse – worst.'),
    A('Welcher Satz ist richtig?', ['A bear is bigger than a wolf.', 'A bear is bigger as a wolf.', 'A bear is more big than a wolf.', 'A bear is bigger then a wolf.'], 0, 'than.'),
    A('Welcher Satz ist richtig?', ['An elephant is much bigger than a horse.', 'An elephant is much more big than a horse.', 'An elephant is many bigger than a horse.', 'An elephant is very bigger than a horse.'], 0, 'much + Komparativ.'),
    A('Welcher Satz ist richtig?', ['A leopard is as fast as a horse.', 'A leopard is as faster as a horse.', 'A leopard is as fast than a horse.', 'A leopard is so fast than a horse.'], 0, 'as + Grundform + as.'),
    A('Welcher Satz ist richtig?', ['A cat is not as big as a tiger.', 'A cat is not so bigger as a tiger.', 'A cat is no as big as a tiger.', 'A cat not as big than a tiger.'], 0, 'not as … as.'),
    A('Wie sagst du „bei Weitem der größte“?', ['by far the biggest', 'by far biggest', 'far by the biggest', 'much the biggest'], 0, 'by far the + Superlativ.'),
    A('Was bedeutet „predator“?', ['Raubtier', 'Beute', 'Haustier', 'Jäger (Mensch)'], 0, 'predator = Raubtier.'),
    A('Was bedeutet „poisonous“?', ['giftig', 'gefährlich', 'wild', 'scheu'], 0, 'poisonous = giftig.'),
    A('Was gehört nicht in eine Filmkritik?', ['eine Wegbeschreibung', 'Handlung', 'Meinung', 'Bewertung'], 0, 'Wegbeschreibung.'),
    A('In welcher Zeit schreibst du die Handlung eines Films?', ['Present Simple', 'Past Perfect', 'Future', 'Past Continuous'], 0, 'Handlung im Present.'),
    Z('Wie steigerst du?', ['-er / -est', 'more / most', 'unregelmäßig'], [['fast', 0], ['strong', 0], ['dangerous', 1], ['beautiful', 1], ['good', 2], ['bad', 2]], 'Steigerungsregeln.'),
    Z('Welche Form passt?', ['richtig', 'falsch'], [['much bigger', 0], ['much more big', 1], ['as fast as', 0], ['as faster as', 1], ['the most tall', 1], ['the tallest', 0]], 'richtig / falsch.'),
    Z('Raubtier oder Beute?', ['Raubtier', 'Beute'], [['lion', 0], ['shark', 0], ['eagle', 0], ['mouse', 1], ['rabbit', 1], ['fish', 1]], 'predator / prey.'),
    Z('Was passt in den Steckbrief?', ['Lebensraum', 'Nahrung'], [['grassland', 0], ['forest', 0], ['ocean', 0], ['meat', 1], ['leaves', 1], ['fish', 1]], 'habitat / food.'),
    L('A cheetah is ___ than a lion. (fast)', ['faster'], 'fast → faster.', 'Setze den Komparativ ein.'),
    L('The blue whale is the ___ animal in the world. (big)', ['biggest'], 'big → biggest.', 'Setze den Superlativ ein.'),
    L('A snake is ___ dangerous than a spider. (more)', ['more'], 'more dangerous.', 'Setze das fehlende Wort ein.'),
    L('This film is ___ than the other one. (good)', ['better'], 'good → better.', 'Setze den Komparativ ein.'),
    L('It was the ___ film I have ever seen. (bad)', ['worst'], 'bad → worst.', 'Setze den Superlativ ein.'),
    L('A bear is bigger ___ a wolf.', ['than'], 'than.', 'Setze das fehlende Wort ein.'),
    L('A leopard is as fast ___ a horse.', ['as'], 'as … as.', 'Setze das fehlende Wort ein.'),
    L('An elephant is ___ bigger than a horse. (viel)', ['much'], 'much + Komparativ.', 'Setze das fehlende Wort ein.'),
    L('The blue whale is by ___ the biggest animal. (bei Weitem)', ['far'], 'by far.', 'Setze das fehlende Wort ein.'),
    L('A cat is not as ___ as a tiger. (big)', ['big'], 'Grundform.', 'Setze die Grundform ein.'),
    L('I would ___ it four stars. (geben)', ['give'], 'give … stars.', 'Setze das fehlende Wort ein.'),
    L('The story is ___ a young wolf. (handelt von)', ['about'], 'about.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Komparative an.', 'A cheetah is *faster* than a lion and a bear is *bigger* than a wolf but a snake is *more* *dangerous*', 'faster, bigger, more dangerous.'),
    K('Klicke alle Superlative an.', 'The blue whale is *the* *biggest* animal and the cheetah is *the* *fastest* land animal', 'the biggest, the fastest.'),
    K('Klicke alle Tiere an.', 'The *shark* and the *crocodile* are fierce but the *rabbit* and the *mouse* are shy', 'shark, crocodile, rabbit, mouse.'),
    K('Klicke alle Wörter an, die etwas Gefährliches beschreiben.', 'A *poisonous* snake is *dangerous* and a *fierce* bear can *attack*', 'poisonous, dangerous, fierce, attack.'),
    S('Ordne die Wörter zu einem Satz.', ['A', 'cheetah', 'is', 'faster', 'than', 'a', 'lion'], 'A cheetah is faster than a lion.', true),
    S('Ordne die Wörter zu einem Satz.', ['An', 'elephant', 'is', 'much', 'bigger', 'than', 'a', 'horse'], 'An elephant is much bigger than a horse.', true),
    S('Ordne die Wörter zu einem Satz.', ['Foxes', 'are', 'much', 'faster', 'than', 'rabbits'], 'Foxes are much faster than rabbits.', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'is', 'by', 'far', 'the', 'best', 'film'], 'It is by far the best film.', true),
    H('The blue whale is the biggest animal in the world. It is much bigger than an elephant.', 'Was ist das größte Tier?', ['der Blauwal', 'der Elefant', 'der Hai', 'die Giraffe'], 0, 'blue whale.'),
    H('The film is about four wolves. The animation is much more beautiful than in older films, but the ending is a bit too long.', 'Was ist ein Kritikpunkt?', ['Das Ende ist zu lang.', 'Die Musik ist schlecht.', 'Die Handlung ist langweilig.', 'Der Film ist zu kurz.'], 0, 'ending too long.'),
    H('A cat is not as big as a tiger, but it is as clever as a dog.', 'Was stimmt?', ['Die Katze ist so klug wie ein Hund.', 'Die Katze ist so groß wie ein Tiger.', 'Der Tiger ist klein.', 'Der Hund ist klüger.'], 0, 'as clever as a dog.'),
    D('A cheetah is faster than a lion.', ['A cheetah is faster than a lion.'], 'Ein Gepard ist schneller als ein Löwe.'),
    D('The blue whale is the biggest animal.', ['The blue whale is the biggest animal.', 'The blue whale is the biggest animal in the world.'], 'Der Blauwal ist das größte Tier.'),
    D('A cat is not as big as a tiger.', ['A cat is not as big as a tiger.'], 'Eine Katze ist nicht so groß wie ein Tiger.')
  ]
});
