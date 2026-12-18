/* More! 2, Unit 15: Caring for animals (Haustiere pflegen, So do I / Neither do I). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u15'), {
  voraus: ['en11', 'j2u10', 'j2u14'],
  lp: ['H2a', 'H2b', 'L2a', 'G2a', 'G2b', 'Z2', 'S2a', 'S2b', 'M'],
  inhalt: [
    { h: 'Ein Haustier versorgen: Wörter', html: `
      <p>Ein Haustier ist eine große Verantwortung: Es braucht <b>Futter, Wasser, Bewegung, saubere Umgebung</b> und manchmal den <b>Tierarzt</b>. Mit den Wörtern unten kannst du von deinem Tier (oder einem Wunschtier) erzählen. Bei Tieren heißen oft die Wohnorte anders: <i>cage</i> (Käfig, für Hamster / Vögel), <i>tank</i> (Aquarium), <i>hutch</i> (Stall für Kaninchen).</p>
      ${tab(['English', 'Deutsch'], [
        [V('hamster') + ' · ' + V('rabbit') + ' · ' + V('guinea pig'), 'Hamster · Kaninchen · Meerschweinchen'], [V('goldfish') + ' · ' + V('parrot') + ' · ' + V('budgie') + ' · ' + V('tortoise'), 'Goldfisch · Papagei · Wellensittich · Schildkröte'],
        [V('vet') + ' · ' + V('animal shelter'), 'Tierarzt / Tierärztin · Tierheim'], [V('cage') + ' · ' + V('tank') + ' · ' + V('bowl') + ' · ' + V('lead'), 'Käfig · Aquarium · Napf · Leine'],
        [V('to feed') + ' · ' + V('to brush') + ' · ' + V('to clean'), 'füttern · bürsten · sauber machen'], [V('to walk the dog') + ' · ' + V('to play with') + ' · ' + V('to train'), 'mit dem Hund Gassi gehen · spielen mit · trainieren'],
        [V('to look after') + ' · ' + V('to adopt'), 'sich kümmern um · ein Tier aufnehmen']
      ])}
      <p>Wichtig für die Aussagen: <b>third person -s</b> (<i>She feeds her cat</i>) und Häufigkeit mit <b>once / twice / three times a day</b>: ${V('I walk my dog twice a day.')} · ${V('We clean the cage every Saturday.')} · ${V('She feeds the fish once a day.')}</p>` },
    { h: 'So do I / Neither do I: sich anschließen', html: `
      <p>Im Gespräch zeigst du schnell, dass du <b>dasselbe</b> fühlst oder tust: Im Deutschen reicht „ich auch“ oder „ich auch nicht“. Im Englischen gibt es dafür feste Muster, die du <b>mit dem passenden Hilfsverb</b> baust – und die Wörter stehen <b>umgekehrt</b> (Hilfsverb vor dem Subjekt).</p>
      ${tab(['Person A sagt …', 'Du antwortest …', 'Regel'], [
        [V('I like dogs.'), V('So do I.'), 'bejaht → <b>So + Hilfsverb + I</b>'],
        [V('I don’t like spiders.'), V('Neither do I.'), 'verneint → <b>Neither + Hilfsverb + I</b>'],
        [V('I’m tired.'), V('So am I.'), 'be → <b>So am I / are you / is she</b>'],
        [V('I can swim.'), V('So can I.'), 'Modalverb → <b>So can I</b>'],
        [V('I’ve got a rabbit.'), V('So have I.'), 'have → <b>So have I</b>'],
        [V('I went to the zoo.'), V('So did I.'), 'Past Simple → <b>So did I</b>'],
        [V('I haven’t seen it.'), V('Neither have I.'), 'verneint → <b>Neither have I</b>']
      ])}
      <p><b>Das Hilfsverb richtet sich nach dem ersten Satz.</b> Steht dort <i>do / does / did</i>, nimmst du das; steht dort <i>am / are / is</i>, nimmst du <i>be</i>; bei <i>can, will, have</i> wiederholst du dasselbe. Wenn die Person B <b>etwas Anderes</b> sagen will: <i>I like dogs. – I don’t. · I don’t like snakes. – I do!</i> Auch möglich: <i>Me too. / Me neither.</i> (umgangssprachlich) und <i>I don’t either.</i></p>
      <p><b>Wichtig:</b> <i>So do I</i> (Ich auch) ist nicht <i>So I do</i> – das bedeutet „Ja, das stimmt, ich mache es“. Und <i>Neither</i> verneint schon: <s>${E('Neither don’t I.')}</s>.</p>` },
    { h: 'Über Haustiere sprechen: Fragen und Antworten', html: `
      <p>Mit diesen Fragen lernst du jemanden und sein Haustier kennen – und kannst gleich üben, <b>zuzustimmen</b>:</p>
      ${tab(['Frage', 'Mögliche Antwort'], [
        [V('Have you got a pet?') + ' / ' + V('Do you have a pet?'), V('Yes, I have a hamster.') + ' · ' + V('No, but I’d like one.')],
        [V('What’s its name?') + ' · ' + V('How old is it?'), V('Its name is Nibbles.') + ' · ' + V('It’s two years old.')],
        [V('What does it eat?'), V('It eats seeds and carrots.')], [V('How often do you feed it?'), V('Twice a day.')],
        [V('Who looks after it?'), V('I do, but my brother helps.')], [V('Why do you like it?'), V('Because it’s funny and friendly.')]
      ])}
      <p><b>Ein Gedächtnisspiel:</b> Stelle Fragen und erinnere dich an die Antworten deiner Mitschüler. Zum Beispiel: <i>Tom has a goldfish. Mia has two rabbits. Leo doesn’t have a pet, but he loves cats. Tom and I both like fish. So do I! … Leo doesn’t like horror films. Neither do I.</i> Mit jedem <i>So do I</i> wiederholst du, was die Person gesagt hat – und trainierst nebenbei das Hören.</p>` },
    { h: 'Einen Text über ein Haustier schreiben', html: `
      <p>Ein Text über ein Haustier (erfunden): <i>My cousin has a rabbit called Snowy. Snowy is white and very soft. She is three years old. She lives in a big hutch in the garden, and she eats carrots, hay and fresh grass. My cousin feeds her twice a day and cleans her hutch every weekend. Snowy loves running and jumping. I think rabbits are great pets, but they need a lot of time and space.</i></p>
      <p><b>Gliederung:</b> (1) <b>Wer / was?</b> Name, Tierart, Alter. (2) <b>Aussehen und Charakter.</b> (3) <b>Wie wird das Tier versorgt?</b> (4) <b>Meine Meinung</b> mit <i>because</i>. Wenn du selbst kein Haustier hast, wähle ein Wunschtier und erkläre, wie du es versorgen würdest – oder schreibe über das Tier eines Freundes.</p>
      <p><b>Wichtig zum Schluss:</b> Haustiere sind keine Spielsachen. Sie brauchen Zeit, Platz, Futter, Pflege und Zuneigung – oft viele Jahre lang. Sprich vor der Anschaffung mit deiner Familie. Im <i>animal shelter</i> (Tierheim) warten viele Tiere auf ein neues Zuhause.</p>` }
  ],
  merke: `<ul>
    <li><b>So + Hilfsverb + I</b> (ich auch) bei bejahten Sätzen: <i>So do I, So am I, So can I, So have I, So did I</i>.</li>
    <li><b>Neither + Hilfsverb + I</b> (ich auch nicht) bei verneinten Sätzen: <i>Neither do I, Neither have I</i>. Nie doppelt verneinen.</li>
    <li>Das Hilfsverb <b>wiederholt</b> das des Ausgangssatzes (do / be / have / can / did).</li>
    <li>Widerspruch: <i>I do. / I don’t.</i> Tierpflege: <i>feed, walk, brush, clean, look after, vet, cage, lead</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('So I do.')}</s> (wenn du „Ich auch“ meinst) → ${E('So do I.')} · <s>${E('Neither don’t I.')}</s> → ${E('Neither do I.')} · <s>${E('I’m tired. – So do I.')}</s> → ${E('So am I.')} · <s>${E('I can swim. – So do I.')}</s> → ${E('So can I.')} · <s>${E('She feed the cat.')}</s> → ${E('She feeds the cat.')} · <s>${E('twice at day')}</s> → ${E('twice a day')}</p>`,
  eltern: `<ul>
    <li><b>So do I / Neither do I</b> sind für Kinder anfangs ungewohnt, weil das Hilfsverb <b>zum Ausgangssatz passen</b> muss. Gut üben lässt sich das als <b>Ping-Pong-Spiel</b>: Eine Person sagt einen Satz („I like pizza.“), die andere antwortet („So do I.“). Wechseln Sie Sätze mit <i>am, can, have, did</i> ab.</li>
    <li>Das Thema <b>Haustiere</b> eignet sich für ein ernstes Gespräch: Wer kümmert sich? Was braucht ein Tier? Auch wer kein Haustier hat, kann über ein Wunschtier schreiben.</li>
    <li>Wörter wie <i>twice a day</i> und <i>once a week</i> sind im Alltag häufig; lassen Sie Ihr Kind den Plan für ein Tier (oder die Zimmerpflanze) aufschreiben.</li>
    <li>Die Texte hier sind erfunden und enthalten keine fachlichen Tierpflege-Tipps; bei echten Tieren hilft die Tierärztin oder der Tierarzt.</li></ul>`,
  karten: [
    ['pet', 'Haustier'], ['hamster', 'Hamster'], ['rabbit', 'Kaninchen'], ['guinea pig', 'Meerschweinchen'], ['goldfish', 'Goldfisch'], ['parrot', 'Papagei'], ['budgie', 'Wellensittich'], ['tortoise', 'Schildkröte'],
    ['vet', 'Tierarzt'], ['cage', 'Käfig'], ['tank', 'Aquarium'], ['lead', 'Leine'], ['bowl', 'Napf'], ['to feed', 'füttern'], ['to walk the dog', 'mit dem Hund Gassi gehen'], ['to brush', 'bürsten'],
    ['to clean', 'sauber machen'], ['to look after', 'sich kümmern um'], ['So do I.', 'Ich auch.'], ['Neither do I.', 'Ich auch nicht.'], ['So am I.', 'Ich auch. (nach „I am …“)'], ['So can I.', 'Ich auch. (nach „I can …“)'],
    ['Neither have I.', 'Ich auch nicht. (nach „I haven’t …“)'], ['twice a day', 'zweimal täglich'], ['animal shelter', 'Tierheim'], ['to adopt', 'aufnehmen, adoptieren']
  ],
  pool: [
    A('I like dogs. – ___ do I.', ['So', 'Neither', 'Too', 'Also'], 0, 'bejaht → So.'),
    A('I don’t like spiders. – ___ do I.', ['Neither', 'So', 'Either', 'Too'], 0, 'verneint → Neither.'),
    A('I’m tired. – So ___ I.', ['am', 'do', 'have', 'is'], 0, 'I am → So am I.'),
    A('I can swim. – So ___ I.', ['can', 'do', 'am', 'will'], 0, 'can → So can I.'),
    A('I’ve got a hamster. – So ___ I.', ['have', 'do', 'am', 'did'], 0, 'have got → So have I.'),
    A('I went to the zoo yesterday. – So ___ I.', ['did', 'do', 'went', 'was'], 0, 'Past Simple → So did I.'),
    A('I haven’t been to Scotland. – Neither ___ I.', ['have', 'do', 'am', 'did'], 0, 'haven’t → Neither have I.'),
    A('Wie sagst du „Ich auch nicht“ (nach „I don’t like cold milk“)?', ['Neither do I.', 'So don’t I.', 'Me do not.', 'Not neither I.'], 0, 'Neither do I.'),
    A('Was bedeutet „vet“?', ['Tierarzt', 'Veteran', 'Tierheim', 'Tierfutter'], 0, 'vet = Tierarzt.'),
    A('Was bedeutet „cage“?', ['Käfig', 'Kiste', 'Korb', 'Kette'], 0, 'cage = Käfig.'),
    A('Was bedeutet „lead“ (beim Hund)?', ['Leine', 'Napf', 'Käfig', 'Bürste'], 0, 'lead = Leine.'),
    A('Wie sagst du „Ich füttere meine Katze jeden Tag“?', ['I feed my cat every day.', 'I feed me cat every day.', 'I am feed my cat every day.', 'I feeds my cat every day.'], 0, 'I feed.'),
    A('Welcher Satz ist richtig?', ['She walks her dog twice a day.', 'She walk her dog twice a day.', 'She walks her dog two time a day.', 'She is walks her dog twice a day.'], 0, 'she walks, twice a day.'),
    A('Wie widersprichst du höflich? „I love horror films.“', ['I don’t. I find them scary.', 'Neither do I.', 'So do I.', 'I do not neither.'], 0, 'I don’t.'),
    A('Welcher Satz ist richtig?', ['My rabbit eats carrots.', 'My rabbit eat carrots.', 'My rabbit does eats carrots.', 'My rabbit is eats carrots.'], 0, 'rabbit = it → eats.'),
    A('Was bedeutet „to adopt a pet“?', ['ein Tier aufnehmen (adoptieren)', 'ein Tier kaufen', 'ein Tier verkaufen', 'ein Tier trainieren'], 0, 'adopt = aufnehmen.'),
    Z('So oder Neither?', ['So do / am / can I', 'Neither do / am / can I'], [['I like pizza.', 0], ['I don’t like fish.', 1], ['I’m hungry.', 0], ['I’m not tired.', 1], ['I can swim.', 0], ['I can’t dance.', 1]], 'bejaht → So, verneint → Neither.'),
    Z('Zu welcher Pflege gehört das?', ['füttern, Wasser', 'Bewegung, Spiel', 'Sauberkeit, Gesundheit'], [['give food', 0], ['fill the water bowl', 0], ['walk the dog', 1], ['play with the cat', 1], ['clean the cage', 2], ['take it to the vet', 2], ['brush the horse', 2]], 'Pflegeaufgaben ordnen.'),
    Z('Ordne die Haustiere zu.', ['Säugetier', 'Vogel', 'Fisch'], [['hamster', 0], ['rabbit', 0], ['dog', 0], ['parrot', 1], ['budgie', 1], ['goldfish', 2]], 'Säugetier, Vogel, Fisch.'),
    Z('Welches Hilfsverb gehört zur Antwort?', ['do / does / did', 'be (am / are / is)', 'have', 'can'], [['I like cats.', 0], ['I’m happy.', 1], ['I’ve got a dog.', 2], ['I can run fast.', 3], ['I went home.', 0], ['I’m not hungry.', 1]], 'Das Hilfsverb des Ausgangssatzes wird wiederholt.'),
    L('I like cats. – So ___ I.', ['do'], 'like → do.', 'Setze das Hilfsverb ein.'),
    L('I don’t like snakes. – ___ do I.', ['Neither', 'neither'], 'verneint → Neither.', 'Setze das fehlende Wort ein.'),
    L('I’m hungry. – So ___ I.', ['am'], 'am → So am I.', 'Setze das Hilfsverb ein.'),
    L('I can play the guitar. – So ___ I.', ['can'], 'can → So can I.', 'Setze das Hilfsverb ein.'),
    L('I’ve got a rabbit. – So ___ I.', ['have'], 'have → So have I.', 'Setze das Hilfsverb ein.'),
    L('I didn’t see the film. – Neither ___ I.', ['did'], 'didn’t → Neither did I.', 'Setze das Hilfsverb ein.'),
    L('I feed my dog ___ a day. (zweimal)', ['twice'], 'twice a day.', 'Setze das fehlende Wort ein.'),
    L('She takes her cat to the ___ every year. (Tierarzt)', ['vet'], 'vet = Tierarzt.', 'Setze das fehlende Wort ein.'),
    L('My hamster lives in a ___. (Käfig)', ['cage'], 'cage = Käfig.', 'Setze das fehlende Wort ein.'),
    L('My goldfish lives in a ___. (Aquarium)', ['tank'], 'tank = Aquarium.', 'Setze das fehlende Wort ein.'),
    L('I walk my dog with a ___. (Leine)', ['lead'], 'lead = Leine.', 'Setze das fehlende Wort ein.'),
    L('I haven’t been to the zoo. – ___ have I.', ['Neither', 'neither'], 'Neither have I.', 'Setze das fehlende Wort ein.'),
    L('She ___ her rabbit carrots every day. (feed)', ['feeds'], 'she feeds.', 'Setze das Verb in der richtigen Form ein.'),
    K('Klicke alle Haustiere an.', 'My cousin has a *parrot* and a *goldfish* but I only have a *hamster*', 'parrot, goldfish, hamster.'),
    K('Klicke die Wörter an, mit denen man sich anschließt.', 'I like it. *So* do I. I don’t like it. *Neither* do I.', 'So und Neither.'),
    K('Klicke alle Tätigkeiten der Tierpflege an.', 'I *feed* my cat and *brush* her fur and *clean* the litter tray every day', 'feed, brush, clean.'),
    K('Klicke alle Verben mit -s (3. Person) an.', 'My sister *walks* the dog and my brother *feeds* the cat but I only play with them', 'walks, feeds.'),
    S('Ordne die Wörter zu einer Antwort.', ['So', 'do', 'I'], 'So do I.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'feed', 'my', 'cat', 'every', 'day'], 'I feed my cat every day.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'walks', 'her', 'dog', 'twice', 'a', 'day'], 'She walks her dog twice a day.', true),
    S('Ordne die Wörter zu einem Satz.', ['My', 'hamster', 'lives', 'in', 'a', 'cage'], 'My hamster lives in a cage.', true),
    S('Ordne die Wörter zu einer Frage.', ['Do', 'you', 'have', 'a', 'pet'], 'Do you have a pet?', true),
    H('I’ve got a rabbit. – So have I! Mine’s called Snowy.', 'Was haben beide?', ['ein Kaninchen', 'einen Hund', 'einen Hamster', 'einen Papagei'], 0, 'rabbit = Kaninchen.'),
    H('I don’t like spiders. – Neither do I. They’re scary.', 'Was stimmt?', ['Beide mögen Spinnen nicht.', 'Beide mögen Spinnen.', 'Nur eine Person mag Spinnen.', 'Beide haben Angst vor Hunden.'], 0, 'Neither do I = ich auch nicht.'),
    H('I walk my dog twice a day and I feed him in the morning and in the evening.', 'Wie oft geht die Person mit dem Hund?', ['zweimal am Tag', 'einmal am Tag', 'dreimal am Tag', 'einmal pro Woche'], 0, 'twice a day.'),
    H('My hamster lives in a cage, and I clean it every Saturday.', 'Wann putzt die Person den Käfig?', ['jeden Samstag', 'jeden Sonntag', 'jeden Tag', 'jeden Monat'], 0, 'every Saturday.'),
    D('I like cats. – So do I.', ['I like cats. So do I.', 'I like cats. – So do I.'], 'Ich mag Katzen. – Ich auch.'),
    D('I don’t like spiders. – Neither do I.', ['I don’t like spiders. Neither do I.', 'I don’t like spiders. – Neither do I.'], 'Ich mag keine Spinnen. – Ich auch nicht.'),
    D('She walks her dog twice a day.', ['She walks her dog twice a day.'], 'Sie geht zweimal am Tag mit ihrem Hund spazieren.'),
    D('Do you have a pet?', ['Do you have a pet?', 'Have you got a pet?'], 'Hast du ein Haustier?')
  ]
});
