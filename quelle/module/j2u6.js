/* More! 2, Unit 6: Time for adventure (have to / don’t have to, Orte, Camp). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u6'), {
  voraus: ['en8', 'en10', 'j2u3'],
  lp: ['H2a', 'L2b', 'G2b', 'Z2', 'S2a', 'S2c', 'M'],
  inhalt: [
    { h: 'Abenteuer im Freien: Wortschatz', html: `
      <p>Zeltlager, Wanderung, Schatzsuche: Für ein Abenteuer brauchst du <b>Orte</b> und <b>Ausrüstung</b>. Viele dieser Wörter kennst du aus Filmen und Büchern, die Aussprache ist oft anders als erwartet (<i>forest</i> klingt wie „forrist“, <i>island</i> mit stummem <i>s</i>: „ailənd“).</p>
      ${tab(['Orte', 'Deutsch'], [
        [V('forest') + ' · ' + V('cave') + ' · ' + V('hill'), 'Wald · Höhle · Hügel'], [V('river') + ' · ' + V('lake') + ' · ' + V('bridge'), 'Fluss · See · Brücke'],
        [V('island') + ' · ' + V('mountain') + ' · ' + V('path'), 'Insel · Berg · Weg, Pfad'], [V('campsite') + ' · ' + V('youth camp'), 'Zeltplatz · Jugendlager']
      ])}
      ${tab(['Ausrüstung', 'Deutsch'], [
        [V('tent') + ' · ' + V('sleeping bag'), 'Zelt · Schlafsack'], [V('backpack') + ' · ' + V('torch'), 'Rucksack · Taschenlampe (britisch; amerikanisch: flashlight)'],
        [V('map') + ' · ' + V('compass'), 'Landkarte · Kompass'], [V('rope') + ' · ' + V('boots'), 'Seil · Wanderschuhe'], [V('campfire') + ' · ' + V('water bottle'), 'Lagerfeuer · Trinkflasche']
      ])}
      <p>Beschreibe ein Bild so: <i>In the picture there is a tent next to a lake. Two children are sitting at a campfire. A boy is reading a map. In the background there are high mountains.</i> Hier brauchst du <b>there is / there are</b> (Kapitel 4) und <b>is / are + -ing</b> (Kapitel 13).</p>` },
    { h: 'have to: Das muss sein', html: `
      <p>Mit <b>have to</b> sagst du, dass du etwas <b>tun musst, weil es Regeln, Pflichten oder Umstände verlangen</b>: <i>I have to get up at six.</i> (Die Regel kommt von außen – Schule, Eltern, Lager.) Es entspricht dem deutschen „<b>müssen</b>“.</p>
      <p>Anders als <i>can</i> oder <i>should</i> ist <i>have to</i> <b>kein Modalverb</b>, sondern das normale Verb <i>have</i> + <i>to</i> + Grundform. Deshalb verhält es sich wie ein <b>normales Verb</b>:</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('I have to wear a helmet.') + '<br>' + V('She has to carry the tent.'), 'Ich muss … · Sie muss …'],
        ['Verneinung', V('We don’t have to wear uniforms.') + '<br>' + V('He doesn’t have to cook.'), 'Wir müssen nicht … · Er muss nicht …'],
        ['Frage', V('Do you have to get up early?') + '<br>' + V('Does she have to work?'), 'Musst du …? · Muss sie …?'],
        ['Kurzantwort', V('Yes, I do.') + ' · ' + V('No, she doesn’t.'), 'Ja. · Nein.'],
        ['Vergangenheit', V('I had to carry my bag.') + '<br>' + V('Did you have to wait?'), 'Ich musste … · Musstest du warten?']
      ])}
      <p><b>Wichtigster Unterschied zum Deutschen:</b> <b>don’t have to</b> bedeutet „<b>nicht müssen</b>“ (es ist nicht nötig), <b>nicht</b> „nicht dürfen“! <i>You don’t have to come</i> heißt „Du musst nicht kommen“ – du <b>darfst</b> aber. „Nicht dürfen“ sagt man mit <i>mustn’t</i> (Unit 10, Kapitel 27).</p>` },
    { h: 'Regeln im Camp', html: `
      <p>Stell dir ein Jugendlager vor: Es gibt <b>Pflichten</b> (<i>have to</i>) und <b>Freiheiten</b> (<i>don’t have to</i>). Mit diesem Muster kannst du viele Situationen beschreiben:</p>
      ${tab(['Wir müssen …', 'Wir müssen nicht …'], [
        [V('We have to get up at seven.'), V('We don’t have to make our beds.')], [V('We have to help in the kitchen.'), V('We don’t have to wear a uniform.')],
        [V('We have to be on time for meals.'), V('We don’t have to eat everything.')], [V('We have to tell a leader when we go out.'), V('We don’t have to go to bed at nine.')]
      ])}
      <p><b>Aussprache (Sounds right):</b> <i>have to</i> wird zusammengezogen und klingt wie „<b>häfta</b>“ (<i>/ˈhæftə/</i>), <i>has to</i> wie „<b>hästa</b>“. Auf Deutsch sagen wir ja auch „muss ma“ statt „müssen wir“. Hör dir ${V('I have to go now.', 'I have to go now.')} an und sprich nach.</p>
      <p>Dieselbe Regel in einer E-Mail (erfunden): <i>Hi Mum and Dad, the camp is great! We sleep in tents. Every morning we have to get up at seven, but we don’t have to wash the dishes – the cooks do that. Today we have to walk to a lake. I’m taking my map and a torch. See you on Saturday!</i></p>` },
    { h: 'Gespräche im Camp: Pläne und Vorschläge', html: `
      <p>Mit dem Wortschatz kannst du Gespräche führen. Du kennst schon <i>Let’s …</i> und <i>Why don’t we …?</i> (Unit 3) und <i>going to</i> (Unit 15 in Band 1). Ein kurzes Gespräch (erfunden):</p>
      <p><i>– What are we going to do after lunch? – Let’s go to the lake. – Do we have to take our boots? – Yes, we do. The path is wet. – Do we have to carry the tent? – No, we don’t. The leaders are going to carry it.</i></p>
      <p>Trainiere solche Gespräche zu zweit: Eine Person fragt <i>Do we have to …?</i>, die andere antwortet mit der Kurzantwort <i>Yes, we do. / No, we don’t.</i> Wenn du die Antwort nicht weißt, sag: <i>I’m not sure. Let’s ask the leader.</i></p>` }
  ],
  merke: `<ul>
    <li><b>have to / has to + Grundform</b> = müssen (Pflicht von außen). Bei he / she / it: <b>has to</b>.</li>
    <li>Verneinung: <b>don’t / doesn’t have to</b> = nicht müssen (nicht nötig), <b>nicht</b> „nicht dürfen“. Frage: <b>Do / Does … have to …?</b></li>
    <li>Vergangenheit: <b>had to</b> (musste), Frage: <b>Did you have to …?</b></li>
    <li>Camp: <i>tent, sleeping bag, torch, map, compass, campfire, forest, lake, path</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('She have to go.')}</s> → ${E('She has to go.')} · <s>${E('I must to go.')}</s> → ${E('I have to go.')} · <s>${E('He doesn’t has to come.')}</s> → ${E('He doesn’t have to come.')} · <s>${E('Have you to go?')}</s> → ${E('Do you have to go?')} · <s>${E('I don’t have to run in the corridor.')}</s> (wenn es verboten ist) → ${E('I mustn’t run in the corridor.')} · <s>${E('I have to went home.')}</s> → ${E('I had to go home.')}</p>`,
  eltern: `<ul>
    <li><b>have to</b> ist für Deutsch sprechende Kinder gut zugänglich („müssen“). Der Stolperstein ist die <b>Verneinung</b>: <i>don’t have to</i> heißt „nicht müssen“, nicht „nicht dürfen“. Prüfen Sie das mit einem Beispiel wie „Du musst nicht aufräumen, aber du darfst.“</li>
    <li>Übung für zu Hause: „Was musst du heute alles tun?“ und „Was musst du am Wochenende nicht tun?“ (<i>I have to … / I don’t have to …</i>).</li>
    <li>Die Aussprache „häfta“ ist normal; im Eltern-Modus ist sie im Spickzettel erklärt.</li>
    <li>Zur Ausrüstung: <i>torch</i> ist britisch (amerikanisch <i>flashlight</i>).</li></ul>`,
  karten: [
    ['tent', 'Zelt'], ['sleeping bag', 'Schlafsack'], ['campfire', 'Lagerfeuer'], ['torch', 'Taschenlampe'], ['map', 'Landkarte, Plan'], ['compass', 'Kompass'], ['backpack', 'Rucksack'], ['forest', 'Wald'],
    ['lake', 'See'], ['hill', 'Hügel'], ['path', 'Weg, Pfad'], ['cave', 'Höhle'], ['river', 'Fluss'], ['island', 'Insel'], ['rope', 'Seil'], ['have to', 'müssen'], ['has to', 'muss (er / sie / es)'],
    ['don’t have to', 'nicht müssen (nicht nötig)'], ['Do I have to …?', 'Muss ich …?'], ['I had to wait.', 'Ich musste warten.'], ['rule', 'Regel'], ['youth camp', 'Jugendlager'], ['on time', 'pünktlich'],
    ['adventure', 'Abenteuer'], ['to be afraid of', 'Angst haben vor'], ['leader', 'Leiter / Leiterin']
  ],
  pool: [
    A('Wie sagst du „Ich muss um sieben aufstehen“?', ['I have to get up at seven.', 'I has to get up at seven.', 'I have get up at seven.', 'I must to get up at seven.'], 0, 'have to + Grundform.'),
    A('Welcher Satz ist richtig?', ['She has to wear a helmet.', 'She have to wear a helmet.', 'She has to wears a helmet.', 'She has wear a helmet.'], 0, 'she → has to.'),
    A('Wie sagst du „Du musst nicht kommen“ (nicht nötig)?', ['You don’t have to come.', 'You haven’t to come.', 'You mustn’t come.', 'You don’t has to come.'], 0, 'don’t have to = nicht müssen.'),
    A('Wie fragst du „Muss er heute lernen?“', ['Does he have to study today?', 'Do he have to study today?', 'Has he to study today?', 'Does he has to study today?'], 0, 'Does + Subjekt + have to.'),
    A('Was bedeutet „We don’t have to wear uniforms“?', ['Wir müssen keine Uniform tragen.', 'Wir dürfen keine Uniform tragen.', 'Wir tragen immer Uniform.', 'Wir wollen keine Uniform.'], 0, 'don’t have to = nicht müssen.'),
    A('Was bedeutet „tent“?', ['Zelt', 'Zeit', 'Zaun', 'Zug'], 0, 'tent = Zelt.'),
    A('Welches Wort bedeutet „Lagerfeuer“?', ['campfire', 'campsite', 'camp bed', 'candle'], 0, 'campfire = Lagerfeuer.'),
    A('Wie lautet die Kurzantwort auf „Do you have to wear a helmet?“ (ja)', ['Yes, I do.', 'Yes, I have.', 'Yes, I must.', 'Yes, I am.'], 0, 'Kurzantwort mit do.'),
    A('Welcher Satz ist richtig?', ['We have to take a torch.', 'We has to take a torch.', 'We have take a torch.', 'We haven’t to take a torch.'], 0, 'we → have to.'),
    A('Was bedeutet „sleeping bag“?', ['Schlafsack', 'Schlafzimmer', 'Schlafanzug', 'Schlaflied'], 0, 'sleeping bag = Schlafsack.'),
    A('Wie sagst du „Sie müssen keine Hausübung machen“?', ['They don’t have to do homework.', 'They doesn’t have to do homework.', 'They haven’t do homework.', 'They don’t has to do homework.'], 0, 'they → don’t have to.'),
    A('Welcher Satz drückt eine Pflicht aus?', ['I have to be at school at eight.', 'I like being at school at eight.', 'I can be at school at eight.', 'I’m being at school at eight.'], 0, 'have to = müssen.'),
    A('Welches Wort bedeutet „Taschenlampe“ (britisch)?', ['torch', 'lamp', 'flashing', 'light bulb'], 0, 'torch = Taschenlampe.'),
    A('Wie sagst du „Ich musste gestern früh aufstehen“?', ['I had to get up early yesterday.', 'I have to got up early yesterday.', 'I musted get up early yesterday.', 'I had to got up early yesterday.'], 0, 'had to + Grundform.'),
    A('Wie fragst du „Müssen wir einen Rucksack mitbringen?“', ['Do we have to bring a backpack?', 'Have we to bring a backpack?', 'Do we has to bring a backpack?', 'Must we bringing a backpack?'], 0, 'Do we have to …?'),
    A('She doesn’t have to cook. Das bedeutet …', ['Sie muss nicht kochen.', 'Sie darf nicht kochen.', 'Sie kann nicht kochen.', 'Sie will nicht kochen.'], 0, 'doesn’t have to = muss nicht.'),
    Z('Pflicht oder keine Pflicht?', ['Pflicht', 'keine Pflicht'], [['We have to wear a helmet.', 0], ['We don’t have to wear a helmet.', 1], ['She has to be on time.', 0], ['She doesn’t have to be on time.', 1], ['You have to be quiet.', 0], ['You don’t have to be quiet.', 1]], 'have to = Pflicht, don’t have to = keine Pflicht.'),
    Z('have to oder has to?', ['have to', 'has to'], [['I', 0], ['you', 0], ['he', 1], ['she', 1], ['we', 0], ['they', 0], ['my sister', 1], ['the children', 0]], 'he / she / it → has to.'),
    Z('Wofür braucht man die Ausrüstung?', ['Schlafen', 'Orientieren', 'Essen und Trinken'], [['sleeping bag', 0], ['tent', 0], ['map', 1], ['compass', 1], ['water bottle', 2], ['sandwich', 2]], 'Sleeping bag, tent = Schlafen.'),
    Z('Frage oder Antwort?', ['Frage', 'Antwort'], [['Do I have to bring a tent?', 0], ['Yes, you do.', 1], ['Does she have to cook?', 0], ['No, she doesn’t.', 1], ['Do they have to go now?', 0], ['No, they don’t.', 1]], 'Fragen mit do / does, Antworten mit Yes / No.'),
    L('I ___ to get up early. (müssen)', ['have'], 'I have to.', 'Setze die richtige Form von have ein.'),
    L('She ___ to wear a helmet.', ['has'], 'she has to.', 'Setze die richtige Form von have ein.'),
    L('We don’t ___ to come.', ['have'], 'don’t have to.', 'Setze have oder has ein.'),
    L('He doesn’t ___ to cook.', ['have'], 'doesn’t have to.', 'Setze have oder has ein.'),
    L('___ you have to wear a hat? – Yes, I do.', ['Do', 'do'], 'Do you have to …?', 'Setze das Hilfsverb ein.'),
    L('___ she have to go? – No, she doesn’t.', ['Does', 'does'], 'Does she have to …?', 'Setze das Hilfsverb ein.'),
    L('Yesterday we ___ to walk five kilometres.', ['had'], 'have to → had to.', 'Setze die Vergangenheit ein.'),
    L('You don’t have ___ be afraid.', ['to'], 'have to.', 'Setze das fehlende Wort ein.'),
    L('We have ___ take a map.', ['to'], 'have to.', 'Setze das fehlende Wort ein.'),
    L('My brother ___ to tidy his tent every day.', ['has'], 'my brother = he → has to.', 'Setze die richtige Form von have ein.'),
    L('I don’t ___ to do homework at the weekend.', ['have'], 'don’t have to.', 'Setze have oder has ein.'),
    L('At the camp we sleep in a ___. (Zelt)', ['tent'], 'tent = Zelt.', 'Setze das fehlende Wort ein.'),
    L('You have to take a ___ when it’s dark. (Taschenlampe)', ['torch'], 'torch = Taschenlampe.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Wörter an, die eine Pflicht ausdrücken.', 'We *have* *to* get up early and she *has* *to* cook dinner', 'have to und has to drücken eine Pflicht aus.'),
    K('Klicke alle Dinge an, die man beim Camping braucht.', 'Take a *tent* and a *map* and a *torch* but leave your piano at home', 'tent, map, torch braucht man im Camp.'),
    K('Klicke alle Verben in der Grundform nach to an.', 'You have to *wear* boots and you have to *take* water', 'wear und take stehen nach to.'),
    K('Klicke alle Orte an.', 'The path goes through the *forest* to a *lake* and then up a *hill*', 'forest, lake, hill sind Orte.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'have', 'to', 'get', 'up', 'early'], 'I have to get up early.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'has', 'to', 'wear', 'a', 'helmet'], 'She has to wear a helmet.', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'don’t', 'have', 'to', 'wear', 'uniforms'], 'We don’t have to wear uniforms.', true),
    S('Ordne die Wörter zu einer Frage.', ['Do', 'you', 'have', 'to', 'cook', 'dinner'], 'Do you have to cook dinner?', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'doesn’t', 'have', 'to', 'tidy', 'his', 'room'], 'He doesn’t have to tidy his room.', true),
    H('At the camp we have to get up at seven. Breakfast is at eight.', 'Wann müssen sie aufstehen?', ['um sieben', 'um acht', 'um sechs', 'um neun'], 0, 'get up at seven.'),
    H('You don’t have to bring food. The camp has a kitchen.', 'Was stimmt?', ['Man muss kein Essen mitbringen.', 'Man darf kein Essen mitbringen.', 'Man muss Essen mitbringen.', 'Es gibt keine Küche.'], 0, 'don’t have to = nicht nötig.'),
    H('Do you have to wear a helmet? – Yes, I do. It’s the rule.', 'Was muss die Person tun?', ['einen Helm tragen', 'Schuhe ausziehen', 'früh schlafen', 'kochen'], 0, 'wear a helmet.'),
    H('Tom has to cook dinner tonight, but Anna doesn’t have to wash the dishes.', 'Wer muss kochen?', ['Tom', 'Anna', 'beide', 'keiner'], 0, 'Tom has to cook.'),
    D('I have to get up early.', ['I have to get up early.'], 'Ich muss früh aufstehen.'),
    D('She has to wear a helmet.', ['She has to wear a helmet.'], 'Sie muss einen Helm tragen.'),
    D('We don’t have to bring food.', ['We don’t have to bring food.', 'We do not have to bring food.'], 'Wir müssen kein Essen mitbringen.'),
    D('Do you have to cook dinner?', ['Do you have to cook dinner?'], 'Musst du das Abendessen kochen?')
  ]
});
