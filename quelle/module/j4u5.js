/* More! 4, Unit 5: Food for thought (Essen und Qualität, Past Perfect wiederholen, Satzverbindungen, Rezept). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u5'), {
  kurz: 'Über Essen, Qualität und Essgewohnheiten sprechen, Past Perfect mit just und after, Ideen verbinden (although, however, so) und ein Rezept schreiben.',
  voraus: ['j4u2', 'en9'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'S4a', 'S4c', 'M', 'K'],
  inhalt: [
    { h: 'Essen: Zutaten und Qualität', html: `
      <p>Über Essen sprichst du mit zwei Gruppen von Wörtern: <b>was</b> es ist (food items) und <b>wie</b> es ist (food quality).</p>
      ${tab(['English', 'Deutsch'], [
        [V('flour') + ' · ' + V('sugar') + ' · ' + V('butter') + ' · ' + V('egg') + ' · ' + V('rice') + ' · ' + V('beans'), 'Mehl · Zucker · Butter · Ei · Reis · Bohnen'],
        [V('vegetables') + ' · ' + V('fruit') + ' · ' + V('nuts') + ' · ' + V('herbs'), 'Gemüse · Obst · Nüsse · Kräuter'],
        [V('fresh') + ' · ' + V('tasty') + ' · ' + V('delicious') + ' · ' + V('healthy'), 'frisch · schmackhaft · köstlich · gesund'],
        [V('sweet') + ' · ' + V('sour') + ' · ' + V('salty') + ' · ' + V('spicy') + ' · ' + V('bitter'), 'süß · sauer · salzig · scharf · bitter'],
        [V('tasteless') + ' · ' + V('rotten') + ' · ' + V('greasy') + ' · ' + V('crunchy') + ' · ' + V('juicy'), 'geschmacklos · verdorben · fettig · knusprig · saftig']
      ])}
      <p>Über Gewohnheiten sprechen: ${V('I usually have cereal for breakfast.')} · ${V('I try to eat five portions of fruit and vegetables a day.')} · ${V('I’m a vegetarian.')} · ${V('I’m allergic to nuts.')} · ${V('It tastes great.')} · ${V('It smells delicious.')} Bei Sinneseindrücken folgt ein <b>Adjektiv</b> (nicht ein Adverb): <i>It tastes <b>good</b>.</i> (nicht <s>well</s>)</p>` },
    { h: 'Past Perfect mit just und after', html: `
      <p>Das <b>Past Perfect</b> (<i>had + Past Participle</i>) kennst du aus Unit 2. Zwei kleine Wörter helfen dir, die Reihenfolge klar zu machen:</p>
      ${tab(['Wort', 'Bedeutung', 'Beispiel'], [
        ['<b>just</b>', 'gerade eben', V('I had just finished lunch when my friend called.')],
        ['<b>after</b>', 'nachdem', V('After we had eaten, we washed the dishes.')],
        ['<b>before</b>', 'bevor', V('Before she cooked, she had washed the vegetables.')],
        ['<b>already</b>', 'schon', V('They had already eaten when I arrived.')]
      ])}
      <p>Nach <b>after</b> steht das, was <b>zuerst</b> geschah, im Past Perfect: <i>After he had peeled the potatoes, he put them in the pot.</i> Du kannst nach <i>after</i> im Alltag auch das Past Simple sagen (<i>After he peeled …</i>), das Past Perfect ist aber genauer. Mit <b>just</b> meint das Past Perfect: kurz bevor etwas anderes geschah.</p>` },
    { h: 'Ideen verbinden: and, but, so, because, although, however', html: `
      <p>Gute Texte verbinden Ideen mit <b>Bindewörtern</b> (linking words). Damit zeigst du, wie Sätze zusammenhängen:</p>
      ${tab(['Beziehung', 'Wort', 'Beispiel'], [
        ['Ergänzung', '<b>and, also</b>', V('I like pasta and I also like rice.')],
        ['Gegensatz', '<b>but, although, however</b>', V('Pizza is tasty, but it isn’t very healthy.') + '<br>' + V('Although I like pizza, I don’t eat it every day.') + '<br>' + V('Pizza is tasty. However, it isn’t very healthy.')],
        ['Grund', '<b>because, since</b>', V('I eat a lot of fruit because it’s healthy.')],
        ['Folge', '<b>so, therefore</b>', V('I was hungry, so I made a sandwich.')],
        ['Reihenfolge', '<b>first, then, after that, finally</b>', V('First, wash the apples. Then cut them. Finally, put them in a bowl.')]
      ])}
      <p><b>Achtung:</b> <i>although</i> steht <b>mitten oder am Anfang eines Satzes</b> und verbindet zwei Satzteile (<i>Although it was late, we ate.</i>). <i>however</i> steht am Satzanfang und wird mit <b>Komma</b> abgetrennt (<i>However, we were hungry.</i>). Nicht: <s>${E('Although it was late, but we ate.')}</s> (kein <i>but</i> zusätzlich).</p>` },
    { h: 'Ein Rezept schreiben (giving instructions)', html: `
      <p>Ein <b>Rezept</b> (recipe) hat drei Teile: den <b>Titel</b>, die <b>Zutaten</b> (ingredients) und die <b>Schritte</b> (method). Die Schritte stehen im <b>Imperativ</b> (Befehlsform ohne <i>you</i>) und werden mit <i>first, then, next, finally</i> geordnet.</p>
      <p>Muster (erfunden): <b>Fruit salad.</b> <i>Ingredients: 2 apples, 1 banana, 10 grapes, a little lemon juice. Method: First, wash the fruit. Then cut the apples and the banana into small pieces. Next, put everything in a bowl and add the grapes. Finally, mix it all with a spoon and add some lemon juice. Enjoy your meal!</i></p>
      ${tab(['English', 'Deutsch'], [
        [V('wash') + ' · ' + V('peel') + ' · ' + V('cut') + ' · ' + V('chop') + ' · ' + V('mix') + ' · ' + V('stir'), 'waschen · schälen · schneiden · hacken · mischen · rühren'],
        [V('boil') + ' · ' + V('fry') + ' · ' + V('bake') + ' · ' + V('add') + ' · ' + V('pour'), 'kochen · braten · backen · hinzufügen · gießen'],
        [V('a bowl') + ' · ' + V('a spoon') + ' · ' + V('a pan') + ' · ' + V('an oven'), 'eine Schüssel · ein Löffel · eine Pfanne · ein Backofen']
      ])}
      <p><b>Aussprache (Sounds right):</b> Drei ähnliche Laute: /æ/ in <i>apple</i> (offen, wie ein verlängertes „ä“), /ʌ/ in <i>hungry</i> (kurz, dunkel) und /e/ in <i>egg</i>. Sprich nacheinander ${V('apple')}, ${V('hungry')}, ${V('egg')}.</p>
      <p>Zum Nachdenken (erfundene Zahlen sind hier nicht nötig): Viele Menschen auf der Welt haben nicht genug zu essen, während anderswo viel Essen im Müll landet. Du kannst helfen, indem du <b>nur so viel kaufst, wie du brauchst</b> (<i>Don’t waste food!</i>).</p>` }
  ],
  merke: `<ul>
    <li><b>Past Perfect = had + Past Participle</b>; <i>just</i> (gerade eben), <i>already</i> (schon), <i>after</i> (nachdem), <i>before</i> (bevor).</li>
    <li>Bindewörter: <b>but / although / however</b> (Gegensatz), <b>because</b> (Grund), <b>so</b> (Folge), <b>first, then, finally</b> (Reihenfolge).</li>
    <li><b>although</b> ohne zusätzliches <i>but</i>; <b>however</b> mit Komma.</li>
    <li>Rezept: Titel – Zutaten – Schritte im <b>Imperativ</b> (<i>Wash the apples. Then cut them.</i>).</li>
    <li>It tastes / smells <b>good</b> (Adjektiv).</li></ul>`,
  fehler: `<p>Typisch: <s>${E('Although it was late, but we ate.')}</s> → ${E('Although it was late, we ate.')} · <s>${E('It tastes well.')}</s> → ${E('It tastes good.')} · <s>${E('After she ate, she has washed up.')}</s> → ${E('After she had eaten, she washed up.')} · <s>${E('I am vegetarian.')}</s> → ${E('I am a vegetarian.')} · <s>${E('First you wash the apples. Then you cutting them.')}</s> → ${E('First, wash the apples. Then cut them.')}</p>`,
  eltern: `<ul>
    <li>Das Thema <b>Essen</b> eignet sich ideal für die Praxis: Kochen Sie ein einfaches Rezept gemeinsam auf Englisch (<i>Wash the apples. Cut them. Add the grapes.</i>).</li>
    <li>Die <b>Bindewörter</b> (although, however, so, because) sind der Schlüssel zu besseren Texten. Üben Sie sie mündlich: „I was tired, so …“ – „… I went to bed.“</li>
    <li>Das <b>Past Perfect</b> wird hier wiederholt (siehe Unit 2). <i>just</i> und <i>after</i> helfen, die Reihenfolge zweier Ereignisse zu zeigen.</li>
    <li>Das Thema „Hunger auf der Welt“ wird nur kurz und sachlich erwähnt; sprechen Sie bei Interesse darüber, wie man Lebensmittel nicht verschwendet.</li></ul>`,
  karten: [
    ['flour', 'Mehl'], ['sugar', 'Zucker'], ['butter', 'Butter'], ['rice', 'Reis'], ['fresh', 'frisch'], ['tasty', 'schmackhaft'], ['delicious', 'köstlich'], ['healthy', 'gesund'],
    ['sweet', 'süß'], ['sour', 'sauer'], ['salty', 'salzig'], ['spicy', 'scharf'], ['crunchy', 'knusprig'], ['juicy', 'saftig'], ['vegetarian', 'Vegetarier/in'], ['allergic to', 'allergisch gegen'],
    ['wash', 'waschen'], ['peel', 'schälen'], ['chop', 'hacken, klein schneiden'], ['stir', 'rühren'], ['bowl', 'Schüssel'], ['although', 'obwohl'], ['however', 'jedoch, aber'], ['I had just finished.', 'Ich war gerade fertig geworden.']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['It tastes good.', 'It tastes well.', 'It tastes goodly.', 'It is tasting well.'], 0, 'Nach taste: Adjektiv.'),
    A('Was bedeutet „juicy“?', ['saftig', 'knusprig', 'scharf', 'bitter'], 0, 'juicy = saftig.'),
    A('Was bedeutet „spicy“?', ['scharf', 'süß', 'sauer', 'fettig'], 0, 'spicy = scharf.'),
    A('Welcher Satz ist richtig?', ['I am a vegetarian.', 'I am vegetarian person.', 'I am vegetarian of.', 'I have vegetarian.'], 0, 'a vegetarian.'),
    A('Wie sagst du „Ich bin allergisch gegen Nüsse“?', ['I’m allergic to nuts.', 'I’m allergic with nuts.', 'I have allergic nuts.', 'I’m allergy to nuts.'], 0, 'allergic to.'),
    A('Welcher Satz ist richtig?', ['After we had eaten, we washed the dishes.', 'After we have eaten, we washed the dishes.', 'After we had ate, we washed the dishes.', 'After we eating, we washed the dishes.'], 0, 'after + had + Participle.'),
    A('Welcher Satz ist richtig?', ['I had just finished lunch when she called.', 'I have just finished lunch when she called.', 'I had just finish lunch when she called.', 'I just had finished lunch when she calls.'], 0, 'had just finished.'),
    A('Welches Wort drückt einen Gegensatz aus?', ['although', 'because', 'so', 'first'], 0, 'although = obwohl.'),
    A('Welches Wort drückt einen Grund aus?', ['because', 'however', 'but', 'although'], 0, 'because = weil.'),
    A('Welches Wort drückt eine Folge aus? I was hungry, ___ I made a sandwich.', ['so', 'but', 'because', 'although'], 0, 'so = also, deshalb.'),
    A('Welcher Satz ist richtig?', ['Although it was late, we ate.', 'Although it was late, but we ate.', 'Although it was late but we ate.', 'Although it was late, so we ate.'], 0, 'although ohne but.'),
    A('Wie schreibst du die Schritte in einem Rezept?', ['im Imperativ (Wash the apples.)', 'in der Zukunft (You will wash …)', 'in der Vergangenheit (I washed …)', 'als Frage (Do you wash …?)'], 0, 'Anleitung = Imperativ.'),
    A('Was bedeutet „peel“?', ['schälen', 'schneiden', 'waschen', 'rühren'], 0, 'peel = schälen.'),
    A('Welches Wort steht am Ende einer Reihenfolge?', ['finally', 'first', 'then', 'next'], 0, 'finally = zuletzt.'),
    A('Welches Wort passt? Pizza is tasty. ___, it isn’t very healthy.', ['However', 'Because', 'So', 'And'], 0, 'However = jedoch (mit Komma).'),
    Z('Gegensatz, Grund oder Folge?', ['Gegensatz', 'Grund', 'Folge'], [['but', 0], ['although', 0], ['because', 1], ['since', 1], ['so', 2], ['therefore', 2]], 'but, although / because, since / so, therefore.'),
    Z('Süß, sauer oder salzig?', ['süß', 'sauer', 'salzig'], [['sugar', 0], ['honey', 0], ['lemon', 1], ['vinegar', 1], ['crisps', 2], ['salt', 2]], 'sugar, honey / lemon, vinegar / crisps, salt.'),
    Z('Zutat oder Arbeitsschritt?', ['Zutat', 'Arbeitsschritt'], [['flour', 0], ['butter', 0], ['rice', 0], ['peel', 1], ['stir', 1], ['bake', 1]], 'flour, butter, rice / peel, stir, bake.'),
    Z('Positiv oder negativ?', ['positiv (lecker)', 'negativ'], [['delicious', 0], ['fresh', 0], ['tasty', 0], ['rotten', 1], ['tasteless', 1], ['greasy', 1]], 'delicious, fresh, tasty / rotten, tasteless, greasy.'),
    L('I had ___ finished lunch when she called. (gerade eben)', ['just'], 'just = gerade eben.', 'Setze das fehlende Wort ein.'),
    L('After he had ___ the potatoes, he put them in the pot. (peel)', ['peeled'], 'peel → peeled.', 'Setze das Past Participle ein.'),
    L('They had ___ eaten when I arrived. (schon)', ['already'], 'already = schon.', 'Setze das fehlende Wort ein.'),
    L('After we had ___, we washed the dishes. (eat)', ['eaten'], 'eat – eaten.', 'Setze das Past Participle ein.'),
    L('I was hungry, ___ I made a sandwich. (also)', ['so'], 'so = also.', 'Setze das fehlende Wort ein.'),
    L('___ I like pizza, I don’t eat it every day. (obwohl)', ['Although'], 'Although = obwohl.', 'Setze das fehlende Wort ein.'),
    L('I eat a lot of fruit ___ it’s healthy. (weil)', ['because'], 'because = weil.', 'Setze das fehlende Wort ein.'),
    L('Pizza is tasty. ___, it isn’t very healthy. (jedoch)', ['However'], 'However = jedoch.', 'Setze das fehlende Wort ein.'),
    L('___ the apples. Then cut them. (Wasche)', ['Wash'], 'Imperativ: Wash.', 'Setze das fehlende Wort ein.'),
    L('Put the flour into a ___. (Schüssel)', ['bowl'], 'bowl = Schüssel.', 'Setze das fehlende Wort ein.'),
    L('It smells ___. (köstlich: delicious)', ['delicious'], 'Nach smell: Adjektiv.', 'Setze das fehlende Wort ein.'),
    L('I’m ___ to nuts. (allergisch)', ['allergic'], 'allergic to.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Bindewörter an.', 'I was hungry *so* I cooked *but* the food was not healthy *although* it was tasty I went to bed *because* I was tired', 'so, but, although, because.'),
    K('Klicke alle Imperative in dem Rezept an.', '*Wash* the apples and *cut* them then *add* the grapes and *mix* everything', 'Wash, cut, add, mix.'),
    K('Klicke alle Formen des Past Perfect an.', 'After we *had* *eaten* we washed up and she *had* *just* left', 'had eaten, had just.'),
    K('Klicke alle Geschmacks-Adjektive an.', 'The soup was *salty* and the lemon was *sour* but the cake was *sweet* and the nuts were *crunchy*', 'salty, sour, sweet, crunchy.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'had', 'just', 'finished', 'lunch'], 'I had just finished lunch.', true),
    S('Ordne die Wörter zu einem Satz.', ['After', 'they', 'had', 'eaten', 'we', 'washed', 'up'], 'After they had eaten we washed up.', true),
    S('Ordne die Wörter zu einem Satz.', ['Although', 'it', 'was', 'late', 'we', 'ate'], 'Although it was late we ate.', true),
    S('Ordne die Wörter zu einem Satz.', ['First', 'wash', 'the', 'apples', 'then', 'cut', 'them'], 'First wash the apples then cut them.', true),
    H('After we had eaten dinner, we washed the dishes and watched a film.', 'Was machten sie nach dem Essen?', ['abwaschen und einen Film ansehen', 'spazieren gehen', 'schlafen gehen', 'einkaufen'], 0, 'washed the dishes, watched a film.'),
    H('First, wash the apples. Then cut them into small pieces. Finally, put them in a bowl.', 'Was ist der letzte Schritt?', ['die Äpfel in eine Schüssel legen', 'die Äpfel waschen', 'die Äpfel schneiden', 'die Äpfel essen'], 0, 'Finally: put them in a bowl.'),
    H('I like pizza, but it isn’t very healthy. However, I eat it once a week.', 'Was sagt die Person?', ['Sie isst einmal pro Woche Pizza.', 'Sie isst jeden Tag Pizza.', 'Sie mag keine Pizza.', 'Sie kocht Pizza nie.'], 0, 'once a week.'),
    D('It tastes delicious.', ['It tastes delicious.'], 'Es schmeckt köstlich.'),
    D('I had just finished lunch.', ['I had just finished lunch.', 'I’d just finished lunch.'], 'Ich war gerade mit dem Mittagessen fertig geworden.'),
    D('Although I like pizza, I don’t eat it every day.', ['Although I like pizza, I don’t eat it every day.', 'Although I like pizza I don’t eat it every day.'], 'Obwohl ich Pizza mag, esse ich sie nicht jeden Tag.')
  ]
});
