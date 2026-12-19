/* More! 2, Unit 4: What an animal! (Tiere vergleichen: Komparativ, as … as, Superlativ). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u4'), {
  voraus: ['j2u1', 'en5', 'en14'],
  lp: ['H2b', 'L2a', 'Z2', 'S2a', 'S2b', 'M'],
  inhalt: [
    { h: 'Tiere und ihre Eigenschaften', html: `
      <p>Um Tiere zu vergleichen, brauchst du zuerst <b>Namen</b> und <b>Eigenschaftswörter</b> (Adjektive). Viele Tiernamen klingen im Englischen anders, als man erwartet – die Aussprache ist ein eigener Lernpunkt (<i>giraffe</i> beginnt mit „dsch“, <i>whale</i> klingt wie „wäil“).</p>
      ${tab(['Tiere', 'Deutsch'], [
        [V('crocodile') + ' · ' + V('snake') + ' · ' + V('shark'), 'Krokodil · Schlange · Hai'], [V('elephant') + ' · ' + V('giraffe') + ' · ' + V('cheetah'), 'Elefant · Giraffe · Gepard'],
        [V('whale') + ' · ' + V('penguin') + ' · ' + V('eagle'), 'Wal · Pinguin · Adler'], [V('mouse') + ' · ' + V('horse') + ' · ' + V('wolf'), 'Maus · Pferd · Wolf']
      ])}
      ${tab(['Adjektiv', 'Gegenteil', 'Deutsch'], [
        [V('big') + ' / ' + V('large'), V('small') + ' / ' + V('tiny'), 'groß – klein'], [V('tall'), V('short'), 'hoch, groß (Person, Giraffe) – kurz, klein'], [V('fast'), V('slow'), 'schnell – langsam'],
        [V('heavy'), V('light'), 'schwer – leicht'], [V('strong'), V('weak'), 'stark – schwach'], [V('dangerous'), V('harmless'), 'gefährlich – harmlos'], [V('noisy'), V('quiet'), 'laut – leise']
      ])}
      <p>Zum Beschreiben: ${V('A giraffe is tall and quiet.')} · ${V('A cheetah is very fast.')} · ${V('Crocodiles are dangerous.')}</p>` },
    { h: 'Der Komparativ: bigger than', html: `
      <p>Wenn du <b>zwei</b> Dinge vergleichst, steigerst du das Adjektiv und verwendest <b>than</b> (= als): <i>An elephant is bigger than a horse.</i> Im Deutschen ist das einfach: groß – größer – am größten. Im Englischen gibt es <b>zwei Wege</b>, und du musst dich für einen entscheiden:</p>
      ${tab(['Adjektiv', 'Regel', 'Beispiel'], [
        ['<b>kurz</b> (eine Silbe)', '+ <b>-er</b>', V('tall → taller') + ' · ' + V('fast → faster') + ' · ' + V('strong → stronger')],
        ['<b>kurz</b>, endet auf e', '+ <b>-r</b>', V('large → larger') + ' · ' + V('nice → nicer')],
        ['<b>kurz</b>, Konsonant-Vokal-Konsonant', 'Konsonant <b>verdoppeln</b> + -er', V('big → bigger') + ' · ' + V('hot → hotter')],
        ['endet auf <b>-y</b>', 'y → <b>i</b> + -er', V('heavy → heavier') + ' · ' + V('funny → funnier')],
        ['<b>lang</b> (zwei und mehr Silben)', '<b>more</b> + Adjektiv', V('more dangerous') + ' · ' + V('more intelligent') + ' · ' + V('more beautiful')],
        ['<b>unregelmäßig</b>', 'musst du lernen', V('good → better') + ' · ' + V('bad → worse')]
      ])}
      <p><b>Wichtig:</b> Man macht <b>nie beides zugleich</b>: <s>${E('more taller')}</s>, <s>${E('more bigger')}</s>. Und <b>than</b> (= als) ist nicht <b>then</b> (= dann): ${E('A cheetah is faster than a lion.')} Auf Deutsch sagen wir dafür „als“, also: ein Vergleich → <i>than</i>.</p>` },
    { h: 'as … as: gleich oder nicht gleich', html: `
      <p>Wenn zwei Dinge <b>gleich</b> sind, benutzt du <b>as + Adjektiv + as</b> (so … wie). Wenn nicht, <b>not as … as</b> (nicht so … wie). Das Adjektiv bleibt dabei <b>in der Grundform</b> – keine Steigerung!</p>
      ${tab(['English', 'Deutsch'], [
        [V('A fox is as quick as a dog.'), 'Ein Fuchs ist so schnell wie ein Hund.'], [V('A snake isn’t as fast as a cheetah.'), 'Eine Schlange ist nicht so schnell wie ein Gepard.'],
        [V('Sharks are not as dangerous as people think.'), 'Haie sind nicht so gefährlich, wie die Leute denken.'], [V('My cat is the same age as your cat.'), 'Meine Katze ist gleich alt wie deine.']
      ])}
      <p>Im Deutschen heißt „so … wie“ immer „wie“, auch beim Vergleich „größer <b>als</b>“ gibt es das Wort „als“ – das Englische hat dafür klare Wörter: <b>as … as</b> für Gleichheit, <b>than</b> für Ungleichheit. Verwechsle nicht: <s>${E('She is as tall than me.')}</s> → ${E('She is as tall as me.')}</p>` },
    { h: 'Der Superlativ und ein kurzer Steckbrief', html: `
      <p>Wenn du <b>mehr als zwei</b> vergleichst, brauchst du den <b>Superlativ</b> (der / die / das größte …): <b>the + Adjektiv + -est</b> oder <b>the most + Adjektiv</b>. Dazu gehören oft <b>in</b> (Ort) und <b>of</b> (Gruppe): <i>the biggest animal <b>in</b> the world</i>, <i>the best of all</i>.</p>
      ${tab(['Grundform', 'Komparativ', 'Superlativ'], [
        [V('tall'), V('taller'), V('the tallest')], [V('big'), V('bigger'), V('the biggest')], [V('heavy'), V('heavier'), V('the heaviest')],
        [V('dangerous'), V('more dangerous'), V('the most dangerous')], [V('good'), V('better'), V('the best')], [V('bad'), V('worse'), V('the worst')]
      ])}
      <p>Ein Steckbrief (die Tatsachen stimmen!): <i>The blue whale is the biggest animal in the world. It is heavier than any other animal. The cheetah is the fastest land animal, but it is not as strong as a lion. The giraffe is the tallest animal and it is very quiet. Elephants are the heaviest land animals.</i></p>
      <p><b>Aussprache (Sounds right):</b> <b>/dʒ/</b> wie „dsch“ in ${V('giraffe')}, ${V('jungle')}, ${V('large')} · <b>/tʃ/</b> wie „tsch“ in ${V('cheetah')}, ${V('chicken')}, ${V('watch')}. Achte auf den Unterschied: <i>jungle</i> – <i>chin</i>.</p>` }
  ],
  merke: `<ul>
    <li><b>Komparativ:</b> kurze Adjektive <b>+ -er</b> (<i>taller</i>), lange <b>more + Adjektiv</b> (<i>more dangerous</i>), danach <b>than</b>. Unregelmäßig: <i>good – better, bad – worse</i>.</li>
    <li><b>as … as</b> (gleich) und <b>not as … as</b> (nicht so): Adjektiv bleibt in der Grundform.</li>
    <li><b>Superlativ:</b> <b>the + -est</b> (<i>the tallest</i>) oder <b>the most + Adjektiv</b>; mit <i>in the world / of all</i>. Unregelmäßig: <i>the best, the worst</i>.</li>
    <li>Rechtschreibung: <i>big → bigger</i>, <i>heavy → heavier</i>, <i>large → larger</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('more taller')}</s> → ${E('taller')} · <s>${E('dangerouser')}</s> → ${E('more dangerous')} · <s>${E('bigger then')}</s> → ${E('bigger than')} · <s>${E('as big than')}</s> → ${E('as big as')} · <s>${E('the most biggest')}</s> → ${E('the biggest')} · <s>${E('gooder')}</s> → ${E('better')} · <s>${E('biger')}</s> → ${E('bigger')} · <s>${E('The biggest animal of the world')}</s> → ${E('in the world')}</p>`,
  eltern: `<ul>
    <li>Der häufigste Fehler: <b>Doppelsteigerung</b> („more bigger“) und <b>then / than</b>. Beides lässt sich gut an Tierbeispielen üben.</li>
    <li>Spiel für zu Hause: „Wer ist größer / schneller / gefährlicher?“ mit Tierkarten oder Bildern. Dann der Superlativ: „Which animal is the fastest?“</li>
    <li>Wörter wie <i>giraffe</i> und <i>cheetah</i> haben einen besonderen Anlaut (dsch / tsch): im Eltern-Modus unter „Aussprache“ nachhören.</li>
    <li>Die Tatsachen in den Beispielen (Blauwal, Gepard, Giraffe) stimmen – ein guter Anlass, sie gemeinsam nachzuschlagen.</li></ul>`,
  karten: [
    ['crocodile', 'Krokodil'], ['shark', 'Hai'], ['whale', 'Wal'], ['snake', 'Schlange'], ['elephant', 'Elefant'], ['giraffe', 'Giraffe'], ['cheetah', 'Gepard'], ['penguin', 'Pinguin'], ['eagle', 'Adler'],
    ['dangerous', 'gefährlich'], ['heavy', 'schwer'], ['strong', 'stark'], ['fast', 'schnell'], ['slow', 'langsam'], ['tall', 'hoch, groß gewachsen'], ['intelligent', 'intelligent'], ['extinct', 'ausgestorben'],
    ['bigger than', 'größer als'], ['as big as', 'so groß wie'], ['not as fast as', 'nicht so schnell wie'], ['the biggest', 'der größte'], ['better', 'besser'], ['the best', 'der / die / das beste'],
    ['worse', 'schlechter'], ['the worst', 'der / die / das schlechteste'], ['Which animal is the fastest?', 'Welches Tier ist am schnellsten?']
  ],
  pool: [
    A('Wie bildest du die Steigerung von „tall“?', ['taller', 'more tall', 'tallest', 'tallier'], 0, 'kurzes Adjektiv: + -er.'),
    A('Wie bildest du die Steigerung von „dangerous“?', ['more dangerous', 'dangerouser', 'most dangerous', 'dangerousest'], 0, 'langes Adjektiv: more + Adjektiv.'),
    A('Welcher Satz ist richtig?', ['A cheetah is faster than a lion.', 'A cheetah is more fast than a lion.', 'A cheetah is faster then a lion.', 'A cheetah is fast than a lion.'], 0, 'fast → faster, dann than.'),
    A('Was ist der Komparativ von „good“?', ['better', 'gooder', 'more good', 'best'], 0, 'good – better – best.'),
    A('Was ist der Superlativ von „bad“?', ['the worst', 'the baddest', 'the most bad', 'the worse'], 0, 'bad – worse – the worst.'),
    A('Welcher Satz ist richtig?', ['The blue whale is the biggest animal in the world.', 'The blue whale is the most big animal in the world.', 'The blue whale is biggest animal of the world.', 'The blue whale is the bigger animal in the world.'], 0, 'the biggest … in the world.'),
    A('Wie sagst du „Eine Schlange ist nicht so schnell wie ein Gepard“?', ['A snake isn’t as fast as a cheetah.', 'A snake isn’t so fast than a cheetah.', 'A snake isn’t as faster as a cheetah.', 'A snake isn’t fast as a cheetah.'], 0, 'not as … as + Grundform.'),
    A('Welcher Satz ist richtig?', ['Elephants are heavier than horses.', 'Elephants are more heavy than horses.', 'Elephants are heavyer than horses.', 'Elephants are heaviest than horses.'], 0, 'heavy → heavier.'),
    A('Wie lautet der Komparativ von „big“?', ['bigger', 'biger', 'more big', 'biggest'], 0, 'Konsonant verdoppeln.'),
    A('Welches Wort bedeutet „gefährlich“?', ['dangerous', 'strong', 'quiet', 'heavy'], 0, 'dangerous = gefährlich.'),
    A('Wie sagst du „so groß wie ein Pferd“?', ['as big as a horse', 'so big as a horse', 'as bigger as a horse', 'as big than a horse'], 0, 'as … as.'),
    A('Welcher Satz ist richtig?', ['Crocodiles are the most dangerous animals in this river.', 'Crocodiles are the dangerousest animals in this river.', 'Crocodiles are most dangerous animals in this river.', 'Crocodiles are the more dangerous animals in this river.'], 0, 'the most + Adjektiv.'),
    A('Was bedeutet „extinct“?', ['ausgestorben', 'gefährlich', 'selten', 'riesig'], 0, 'extinct = ausgestorben.'),
    A('Wie fragst du „Welches Tier ist am schnellsten?“', ['Which animal is the fastest?', 'Which animal is the most fast?', 'Which animal is fastest the?', 'Which is animal the fastest?'], 0, 'the fastest.'),
    A('Welcher Satz ist richtig?', ['My dog is smaller than yours.', 'My dog is more small than yours.', 'My dog is smallest than yours.', 'My dog is smaller that yours.'], 0, 'smaller than.'),
    A('Wie beginnt die Aussprache von „giraffe“?', ['dsch (/dʒ/)', 'tsch (/tʃ/)', 'g wie in „Gans“', 'sch (/ʃ/)'], 0, 'giraffe = /dʒɪˈrɑːf/.'),
    Z('Wie steigerst du? -er oder more?', ['-er / -est', 'more / most'], [['tall', 0], ['big', 0], ['small', 0], ['fast', 0], ['dangerous', 1], ['intelligent', 1], ['beautiful', 1], ['interesting', 1]], 'Kurze Adjektive: -er; lange: more.'),
    Z('Ordne die Steigerungsstufe zu.', ['Grundform', 'Komparativ', 'Superlativ'], [['big', 0], ['bigger', 1], ['the biggest', 2], ['good', 0], ['better', 1], ['the best', 2]], 'Grundform – Komparativ – Superlativ.'),
    Z('Richtig geschrieben?', ['richtig', 'falsch'], [['happier', 0], ['happyer', 1], ['bigger', 0], ['biger', 1], ['larger', 0], ['largeer', 1]], 'y → ier, Konsonant verdoppeln, large → larger.'),
    Z('Wofür sind diese Tiere bekannt?', ['sehr schnell', 'sehr groß / schwer', 'sehr gefährlich'], [['cheetah', 0], ['falcon', 0], ['blue whale', 1], ['elephant', 1], ['shark', 2], ['crocodile', 2]], 'Gepard, Falke = schnell; Blauwal, Elefant = groß; Hai, Krokodil = gefährlich.'),
    L('An elephant is ___ than a horse. (big)', ['bigger'], 'big → bigger.', 'Setze den Komparativ ein.'),
    L('A cheetah is ___ than a lion. (fast)', ['faster'], 'fast → faster.', 'Setze den Komparativ ein.'),
    L('A mouse is ___ than a cat. (small)', ['smaller'], 'small → smaller.', 'Setze den Komparativ ein.'),
    L('Sharks are ___ dangerous than dolphins.', ['more'], 'more dangerous.', 'Setze das fehlende Wort ein.'),
    L('The blue whale is the ___ animal in the world. (big)', ['biggest'], 'big → the biggest.', 'Setze den Superlativ ein.'),
    L('This is the ___ story I know. (good)', ['best'], 'good → the best.', 'Setze den Superlativ ein.'),
    L('A snake isn’t as fast ___ a cheetah.', ['as'], 'not as … as.', 'Setze das fehlende Wort ein.'),
    L('My cat is as lazy ___ your dog.', ['as'], 'as … as.', 'Setze das fehlende Wort ein.'),
    L('A giraffe is ___ than a zebra. (tall)', ['taller'], 'tall → taller.', 'Setze den Komparativ ein.'),
    L('Elephants are ___ than mice. (heavy)', ['heavier'], 'heavy → heavier.', 'Setze den Komparativ ein.'),
    L('The ___ animal in the zoo is the penguin. (funny)', ['funniest'], 'funny → funniest.', 'Setze den Superlativ ein.'),
    L('This film is ___ than the first one. (bad)', ['worse'], 'bad → worse.', 'Setze den Komparativ ein.'),
    L('Crocodiles are the ___ dangerous animals here.', ['most'], 'the most dangerous.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Komparative an.', 'A giraffe is *taller* than a zebra and a cheetah is *faster* than a dog', 'taller und faster sind Komparative.'),
    K('Klicke alle Superlative an.', 'The *biggest* animal is the whale and the *smallest* is a tiny mouse', 'biggest und smallest sind Superlative.'),
    K('Klicke alle Wörter an, die einen Vergleich bilden (as / than).', 'A fox is not *as* big *as* a lion and smaller *than* a wolf', 'as … as und than bilden den Vergleich.'),
    K('Klicke alle Tiere an.', 'The *shark* and the *whale* swim but the *eagle* flies over the sea', 'shark, whale, eagle sind Tiere.'),
    S('Ordne die Wörter zu einem Satz.', ['Cheetahs', 'are', 'faster', 'than', 'lions'], 'Cheetahs are faster than lions.', true),
    S('Ordne die Wörter zu einem Satz.', ['Whales', 'are', 'the', 'biggest', 'animals'], 'Whales are the biggest animals.', true),
    S('Ordne die Wörter zu einem Satz.', ['My', 'dog', 'is', 'bigger', 'than', 'your', 'cat'], 'My dog is bigger than your cat.', true),
    S('Ordne die Wörter zu einer Frage.', ['Which', 'animal', 'is', 'the', 'fastest'], 'Which animal is the fastest?', true),
    S('Ordne die Wörter zu einem Satz.', ['Elephants', 'are', 'heavier', 'than', 'horses'], 'Elephants are heavier than horses.', true),
    H('The blue whale is the biggest animal in the world. It is bigger than ten elephants.', 'Welches Tier ist das größte?', ['der Blauwal', 'der Elefant', 'die Giraffe', 'der Hai'], 0, 'blue whale = Blauwal.'),
    H('A cheetah is faster than a lion, but a lion is stronger.', 'Was stimmt?', ['Der Gepard ist schneller.', 'Der Löwe ist schneller.', 'Beide sind gleich schnell.', 'Der Löwe ist kleiner.'], 0, 'faster than = schneller als.'),
    H('A snake isn’t as dangerous as people think.', 'Was sagt die Person?', ['Schlangen sind weniger gefährlich, als man denkt.', 'Schlangen sind sehr gefährlich.', 'Schlangen sind schneller als Menschen.', 'Schlangen sind harmlos und klein.'], 0, 'not as … as = nicht so … wie.'),
    H('The giraffe is the tallest animal in the world.', 'Welches Tier ist das höchste?', ['die Giraffe', 'der Elefant', 'das Pferd', 'die Schlange'], 0, 'the tallest = das höchste.'),
    D('An elephant is heavier than a horse.', ['An elephant is heavier than a horse.'], 'Ein Elefant ist schwerer als ein Pferd.'),
    D('A cheetah is faster than a lion.', ['A cheetah is faster than a lion.'], 'Ein Gepard ist schneller als ein Löwe.'),
    D('The blue whale is the biggest animal in the world.', ['The blue whale is the biggest animal in the world.'], 'Der Blauwal ist das größte Tier der Welt.'),
    D('Which animal is the fastest?', ['Which animal is the fastest?'], 'Welches Tier ist am schnellsten?')
  ]
});
