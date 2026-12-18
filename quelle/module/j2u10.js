/* More! 2, Unit 10: Who’s in your family? (Familie, like + -ing, must / mustn’t). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u10'), {
  voraus: ['en5', 'j2u3', 'j2u6'],
  lp: ['H2a', 'H2b', 'L2a', 'G2a', 'G2b', 'Z2', 'S2a', 'M'],
  inhalt: [
    { h: 'Die Familie: wer gehört dazu?', html: `
      <p>Familien sind verschieden: Manche haben viele Geschwister, andere sind <i>only children</i> (Einzelkinder), manche leben mit <i>step-parents</i> (Stiefeltern) oder <i>half-brothers</i> (Halbbrüdern). Im Englischen gibt es für alles feste Wörter – und eine Menge, die <b>geschlechtsneutral</b> sind: <i>cousin</i> (Cousin <i>und</i> Cousine), <i>parents</i>, <i>grandparents</i>, <i>twins</i>.</p>
      ${tab(['English', 'Deutsch'], [
        [V('mum') + ' · ' + V('dad') + ' · ' + V('parents'), 'Mama · Papa · Eltern'], [V('brother') + ' · ' + V('sister') + ' · ' + V('twins'), 'Bruder · Schwester · Zwillinge'], [V('grandma') + ' · ' + V('grandpa') + ' · ' + V('grandparents'), 'Oma · Opa · Großeltern'],
        [V('aunt') + ' · ' + V('uncle') + ' · ' + V('cousin'), 'Tante · Onkel · Cousin / Cousine'], [V('niece') + ' · ' + V('nephew'), 'Nichte · Neffe'], [V('only child') + ' · ' + V('half-brother') + ' · ' + V('step-mum'), 'Einzelkind · Halbbruder · Stiefmutter'],
        [V('family tree'), 'Stammbaum']
      ])}
      <p>Und wie hängt alles zusammen? ${V('My mum’s brother is my uncle.')} · ${V('My uncle’s daughter is my cousin.')} · ${V('My sister’s son is my nephew.')} (Das Possessiv-<i>’s</i> kennst du aus Kapitel 5.) Achtung: <b>family</b> ist als Gruppe eine Einzahl: <i>My family <b>is</b> big.</i> Man sagt aber auch <i>My family are all tall</i>, wenn man die Mitglieder meint – in der Schule bleib bei <i>is</i>.</p>` },
    { h: 'like + -ing: gern tun', html: `
      <p>Im Deutschen drücken wir „gern“ mit einem Adverb aus: „Ich schwimme <b>gern</b>.“ Im Englischen gibt es das Wort „gern“ nicht – stattdessen steht ein <b>Verb</b>, nach dem die <b>-ing-Form</b> kommt: <i>I like <b>swimming</b>.</i></p>
      ${tab(['Gefühl', 'Beispiel', 'Deutsch'], [
        [V('love') + ' ❤', V('I love dancing.'), 'Ich tanze für mein Leben gern.'], [V('like') + ' / ' + V('enjoy'), V('She likes reading.') + ' · ' + V('We enjoy cooking.'), 'Sie liest gern. · Wir kochen gern.'],
        [V('don’t mind'), V('I don’t mind washing the dishes.'), 'Es macht mir nichts aus, das Geschirr zu spülen.'], [V('don’t like'), V('He doesn’t like getting up early.'), 'Er steht nicht gern früh auf.'],
        [V('hate'), V('I hate cleaning my room.'), 'Ich hasse es, mein Zimmer zu putzen.']
      ])}
      <p><b>Rechtschreibung der -ing-Form</b> (kennst du vom Present Progressive): <i>play → playing</i>, <i>write → writing</i> (das e fällt weg), <i>swim → swimming</i> und <i>run → running</i> (Konsonant verdoppeln). Dieselbe Form steht auch nach <b>be good at</b> (<i>I’m good at drawing</i>) und <b>How about …?</b> (<i>How about going out?</i>).</p>
      <p><b>Fragen und Kurzantworten:</b> ${V('Do you like cooking?')} – ${V('Yes, I do. / No, I don’t.')} · ${V('What do you like doing at the weekend?')} Bei <i>he / she / it</i> kommt das -s an <i>like</i>, nicht an das -ing-Wort: <s>${E('She like swimming.')}</s> → ${E('She likes swimming.')}</p>` },
    { h: 'must und mustn’t: Pflicht und Verbot', html: `
      <p><b>must</b> sagt „<b>du musst</b>“, <b>mustn’t</b> sagt „<b>du darfst nicht</b>“. Es ist ein Modalverb wie <i>can</i> und <i>should</i>: kein -s, danach die Grundform ohne <i>to</i>.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Pflicht', V('You must wear a helmet.') + '<br>' + V('We must be on time.'), 'Du musst einen Helm tragen. Wir müssen pünktlich sein.'],
        ['Verbot', V('You mustn’t run in the corridor.') + '<br>' + V('We mustn’t use our phones in class.'), 'Du darfst nicht im Gang rennen. Wir dürfen im Unterricht kein Handy benutzen.']
      ])}
      <p><b>Die wichtigste Unterscheidung:</b> <i>mustn’t</i> = verboten (du darfst nicht); <i>don’t have to</i> = nicht nötig (du musst nicht, darfst aber). Aus Kapitel 23 (Unit 6) kennst du <i>don’t have to</i>:</p>
      ${tab(['English', 'Deutsch'], [
        [V('You mustn’t cross the road now.'), 'Du darfst jetzt nicht über die Straße gehen. (Gefahr!)'], [V('You don’t have to cross the road now.'), 'Du musst jetzt nicht über die Straße gehen. (Du kannst es aber.)'],
        [V('You must do your homework.') + ' / ' + V('You have to do your homework.'), 'Du musst deine Hausübung machen. (Beides ähnlich: must = die Regel kommt oft von der sprechenden Person, have to = von außen.)']
      ])}
      <p>Für die <b>Vergangenheit</b> gibt es kein <i>must</i> – man nimmt <i>had to</i>: <i>Yesterday I had to clean my room.</i></p>` },
    { h: 'Über die Familie und Regeln sprechen und schreiben', html: `
      <p>Wenn du deine Familie vorstellst, helfen dir diese Bausteine (alles erfunden): <i>There are five people in my family: my parents, my brother, my sister and me. My dad likes cooking and my mum loves running. My brother hates washing the dishes! In our house we have some rules. We must be home by six. We mustn’t use our phones at dinner. But we don’t have to make our beds at the weekend.</i></p>
      <p><b>Ein kleines Spiel:</b> Schreibe fünf Sätze über deine Familie (erfunden, wenn du magst): zwei mit <i>likes / loves / hates + -ing</i> und drei mit <i>must / mustn’t / don’t have to</i>. Dann lies sie laut vor – die anderen sollen raten, wer gemeint ist.</p>
      <p><b>Familie im Weltraum</b> (eine kleine Geschichte als Schreibanlass): <i>The Starr family lives on a spaceship. Dad likes fixing robots. Mum loves looking at stars. The twins hate doing homework, but on the spaceship they must do it every day! They mustn’t open the red door, because the alien lives there.</i> Schreibe weiter: Wer lebt in <i>deiner</i> Weltraumfamilie?</p>` }
  ],
  merke: `<ul>
    <li><b>like / love / enjoy / hate / don’t mind + -ing</b>: <i>I like swimming.</i> (nicht <s>I like swim</s>)</li>
    <li>-ing-Form: <i>play → playing, write → writing, swim → swimming</i>.</li>
    <li><b>must + Grundform</b> = Pflicht; <b>mustn’t</b> = Verbot (darf nicht); <b>don’t have to</b> = nicht nötig. Vergangenheit: <i>had to</i>.</li>
    <li>Familie: <i>aunt, uncle, cousin, niece, nephew, twins, only child</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I like swim.')}</s> → ${E('I like swimming.')} · <s>${E('I like very much dancing.')}</s> → ${E('I like dancing very much.')} · <s>${E('She like reading.')}</s> → ${E('She likes reading.')} · <s>${E('I must to go.')}</s> → ${E('I must go.')} · <s>${E('You don’t must run.')}</s> → ${E('You mustn’t run.')} · <s>${E('You mustn’t come.')}</s> (wenn es nicht nötig ist) → ${E('You don’t have to come.')} · <s>${E('I musted go.')}</s> → ${E('I had to go.')}</p>`,
  eltern: `<ul>
    <li>Die Verbindung <b>like + -ing</b> ist für Deutsch sprechende Kinder ungewohnt, weil man im Deutschen „gern“ als Adverb nutzt. Kleine Übung: „Was machst du gern?“ → <i>I like …ing</i>.</li>
    <li><b>mustn’t</b> und <b>don’t have to</b> verwechseln viele Erwachsene. Beispiel: <i>You mustn’t touch the stove</i> (verboten) gegenüber <i>You don’t have to wash the dishes</i> (nicht nötig).</li>
    <li>Das Thema „Familie“ ist sensibel: Familien sind sehr unterschiedlich. Beispiele müssen nicht der eigenen Familie entsprechen – das Kind darf auch eine erfundene Familie beschreiben.</li>
    <li>Übung zu Hause: Familienregeln auf Englisch aufschreiben (<i>We must … / We mustn’t …</i>).</li></ul>`,
  karten: [
    ['parents', 'Eltern'], ['grandparents', 'Großeltern'], ['aunt', 'Tante'], ['uncle', 'Onkel'], ['cousin', 'Cousin / Cousine'], ['niece', 'Nichte'], ['nephew', 'Neffe'], ['twins', 'Zwillinge'], ['only child', 'Einzelkind'],
    ['half-brother', 'Halbbruder'], ['step-mum', 'Stiefmutter'], ['family tree', 'Stammbaum'], ['I like swimming.', 'Ich schwimme gern.'], ['She loves dancing.', 'Sie tanzt für ihr Leben gern.'], ['He hates cooking.', 'Er hasst Kochen.'],
    ['I don’t mind washing up.', 'Spülen macht mir nichts aus.'], ['I enjoy reading.', 'Ich lese gern.'], ['to be good at …', 'gut sein in …'], ['must', 'müssen'], ['mustn’t', 'nicht dürfen'],
    ['You mustn’t run.', 'Du darfst nicht rennen.'], ['You must wear a helmet.', 'Du musst einen Helm tragen.'], ['You don’t have to come.', 'Du musst nicht kommen.'], ['rule', 'Regel'], ['at the weekend', 'am Wochenende']
  ],
  pool: [
    A('Wie sagst du „Ich schwimme gern“?', ['I like swimming.', 'I like swim.', 'I swim like.', 'I like to swimming.'], 0, 'like + -ing.'),
    A('Welcher Satz ist richtig?', ['She enjoys reading comics.', 'She enjoys read comics.', 'She enjoy reading comics.', 'She enjoys to reads comics.'], 0, 'enjoys + -ing.'),
    A('Wie sagst du „Er steht nicht gern früh auf“?', ['He doesn’t like getting up early.', 'He doesn’t likes getting up early.', 'He not like get up early.', 'He doesn’t like getting early up.'], 0, 'doesn’t like + -ing.'),
    A('Welche -ing-Form von „run“ ist richtig?', ['running', 'runing', 'runeing', 'runnning'], 0, 'Konsonant verdoppeln.'),
    A('Welche -ing-Form von „make“ ist richtig?', ['making', 'makeing', 'makking', 'maing'], 0, 'e fällt weg.'),
    A('Was bedeutet „You mustn’t run in the corridor“?', ['Du darfst nicht im Gang rennen.', 'Du musst nicht im Gang rennen.', 'Du kannst nicht rennen.', 'Du willst nicht rennen.'], 0, 'mustn’t = nicht dürfen.'),
    A('Was bedeutet „You don’t have to run“?', ['Du musst nicht rennen.', 'Du darfst nicht rennen.', 'Du kannst nicht rennen.', 'Du sollst rennen.'], 0, 'don’t have to = nicht müssen.'),
    A('Welcher Satz ist richtig?', ['We must wear a helmet.', 'We musts wear a helmet.', 'We must to wear a helmet.', 'We must wearing a helmet.'], 0, 'must + Grundform.'),
    A('Wie sagst du „Man darf hier nicht parken“?', ['You mustn’t park here.', 'You don’t have to park here.', 'You can’t to park here.', 'You mustn’t to park here.'], 0, 'mustn’t = Verbot.'),
    A('Wer ist „my mum’s brother“?', ['my uncle', 'my aunt', 'my cousin', 'my grandpa'], 0, 'uncle = Onkel.'),
    A('Wer ist „my uncle’s daughter“?', ['my cousin', 'my aunt', 'my sister', 'my niece'], 0, 'Die Tochter von Onkel / Tante ist cousin.'),
    A('Was bedeutet „twins“?', ['Zwillinge', 'Drillinge', 'Geschwister', 'Cousins'], 0, 'twins = Zwillinge.'),
    A('Wie sagst du „Ich liebe es zu tanzen“?', ['I love dancing.', 'I love dance.', 'I love to dancing.', 'I am love dancing.'], 0, 'love + -ing.'),
    A('Welcher Satz ist ein Verbot?', ['You mustn’t use your phone in class.', 'You have to use your phone.', 'You can use your phone.', 'You should use your phone.'], 0, 'mustn’t = Verbot.'),
    A('Was ist richtig? „My family ___ big.“', ['is', 'are', 'am', 'be'], 0, 'family = Einzahl.'),
    A('Wie fragst du „Magst du Kochen?“', ['Do you like cooking?', 'Do you like cook?', 'Are you like cooking?', 'Does you like cooking?'], 0, 'Do you like + -ing?'),
    Z('Ordne die Familienmitglieder zu.', ['Eltern / Großeltern', 'Geschwister / Cousins', 'Onkel / Tante'], [['grandma', 0], ['grandpa', 0], ['mum', 0], ['brother', 1], ['sister', 1], ['cousin', 1], ['aunt', 2], ['uncle', 2]], 'Familienmitglieder in Gruppen.'),
    Z('Verbot oder Pflicht?', ['Verbot (mustn’t)', 'Pflicht (must)'], [['You mustn’t shout.', 0], ['You must be quiet.', 1], ['You mustn’t run.', 0], ['You must wear a helmet.', 1], ['You mustn’t be late.', 0], ['You must do your homework.', 1]], 'mustn’t = verboten, must = Pflicht.'),
    Z('Verboten oder nicht nötig?', ['verboten', 'nicht nötig'], [['You mustn’t eat in the library.', 0], ['You don’t have to eat.', 1], ['You mustn’t touch the paintings.', 0], ['You don’t have to wear a tie.', 1], ['You mustn’t cross the road now.', 0], ['You don’t have to come early.', 1]], 'mustn’t = verboten, don’t have to = nicht nötig.'),
    Z('Wie wird die -ing-Form gebildet?', ['+ ing', 'e weg + ing', 'Verdopplung + ing'], [['play', 0], ['read', 0], ['write', 1], ['make', 1], ['dance', 1], ['swim', 2], ['run', 2], ['sit', 2]], 'play → playing, make → making, run → running.'),
    L('I like ___ football. (play)', ['playing'], 'like + -ing.', 'Setze die -ing-Form ein.'),
    L('She loves ___ pizza. (eat)', ['eating'], 'eat → eating.', 'Setze die -ing-Form ein.'),
    L('He doesn’t like ___ up early. (get)', ['getting'], 'get → getting.', 'Setze die -ing-Form ein.'),
    L('We enjoy ___ with our cousins. (swim)', ['swimming'], 'swim → swimming.', 'Setze die -ing-Form ein.'),
    L('You ___ wear a helmet. (Pflicht)', ['must'], 'must = müssen.', 'Setze das Modalverb ein.'),
    L('You ___ run in the corridor. (Verbot)', ['mustn’t', 'must not'], 'mustn’t = nicht dürfen.', 'Setze die Verneinung ein.'),
    L('My mum’s sister is my ___.', ['aunt'], 'aunt = Tante.', 'Setze das Familienwort ein.'),
    L('My uncle’s son is my ___.', ['cousin'], 'cousin.', 'Setze das Familienwort ein.'),
    L('I don’t mind ___ the dishes. (wash)', ['washing'], 'don’t mind + -ing.', 'Setze die -ing-Form ein.'),
    L('She is good at ___ the guitar. (play)', ['playing'], 'good at + -ing.', 'Setze die -ing-Form ein.'),
    L('We ___ be quiet in the library.', ['must'], 'must + Grundform.', 'Setze das Modalverb ein.'),
    L('My brother and I are ___. (Zwillinge)', ['twins'], 'twins = Zwillinge.', 'Setze das fehlende Wort ein.'),
    L('I hate ___ up early. (get)', ['getting'], 'hate + -ing.', 'Setze die -ing-Form ein.'),
    K('Klicke alle Familienwörter an.', 'My *aunt* and my *cousin* came to see my *grandma* on Sunday', 'aunt, cousin, grandma.'),
    K('Klicke alle -ing-Formen nach like / love / hate an.', 'I like *swimming* and she loves *dancing* but he hates *cooking*', 'swimming, dancing, cooking.'),
    K('Klicke alle Verbote an.', 'You *mustn’t* shout and you *mustn’t* run but you must walk', 'mustn’t = Verbot.'),
    K('Klicke alle Wörter an, die eine Pflicht ausdrücken.', 'You *must* wear a helmet and you *must* stop at the red light', 'must = Pflicht.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'like', 'playing', 'computer', 'games'], 'I like playing computer games.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'loves', 'dancing', 'with', 'her', 'friends'], 'She loves dancing with her friends.', true),
    S('Ordne die Wörter zu einem Satz.', ['You', 'mustn’t', 'run', 'in', 'the', 'corridor'], 'You mustn’t run in the corridor.', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'must', 'wear', 'a', 'helmet'], 'We must wear a helmet.', true),
    S('Ordne die Wörter zu einer Frage.', ['Do', 'you', 'like', 'cooking', 'with', 'your', 'mum'], 'Do you like cooking with your mum?', true),
    H('This is my family. My dad likes cooking and my mum loves running. My brother hates washing the dishes.', 'Wer kocht gern?', ['der Vater', 'die Mutter', 'der Bruder', 'die Schwester'], 0, 'My dad likes cooking.'),
    H('You mustn’t use your phone in class, but you don’t have to switch it off at break.', 'Was ist erlaubt?', ['in der Pause das Handy anlassen', 'im Unterricht telefonieren', 'im Unterricht Musik hören', 'das Handy zu Hause lassen'], 0, 'don’t have to switch off = muss nicht ausgeschaltet sein.'),
    H('My uncle has two children. They are my cousins, Jack and Lily.', 'Wer sind Jack und Lily?', ['die Cousins der Person', 'die Geschwister', 'die Nachbarn', 'die Großeltern'], 0, 'cousins.'),
    H('I don’t mind washing the dishes, but I hate cleaning my room.', 'Was mag die Person gar nicht?', ['das Zimmer putzen', 'Geschirr spülen', 'kochen', 'einkaufen'], 0, 'hate cleaning my room.'),
    D('I like playing computer games.', ['I like playing computer games.'], 'Ich spiele gern Computerspiele.'),
    D('You mustn’t run in the corridor.', ['You mustn’t run in the corridor.', 'You must not run in the corridor.'], 'Du darfst nicht im Gang rennen.'),
    D('My uncle’s daughter is my cousin.', ['My uncle’s daughter is my cousin.'], 'Die Tochter meines Onkels ist meine Cousine.'),
    D('She loves dancing with her friends.', ['She loves dancing with her friends.'], 'Sie tanzt für ihr Leben gern mit ihren Freunden.')
  ]
});
