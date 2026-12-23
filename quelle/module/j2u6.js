/* have to / don’t have to, Mithelfen im Schulcafé. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u6'), {
  lp: ['H2a', 'L2b', 'G2b', 'Z2', 'S2a', 'S2c', 'M'],
  inhalt: [
    { h: 'Mithelfen im Schulcafé: Wortschatz', html: `
      <p>Im (erfundenen) Schulcafé <b>The Blue Teapot</b> arbeiten jede Woche andere Kinder mit. Dafür brauchst du Wörter für <b>Dinge</b> und <b>Aufgaben</b>:</p>
      ${tab(['Dinge', 'Deutsch'], [
        [V('apron') + ' · ' + V('gloves') + ' · ' + V('hairnet'), 'Schürze · Handschuhe · Haarnetz'], [V('tray') + ' · ' + V('plate') + ' · ' + V('mug'), 'Tablett · Teller · Becher'],
        [V('oven') + ' · ' + V('fridge') + ' · ' + V('sink'), 'Backrohr · Kühlschrank · Spüle'], [V('till') + ' · ' + V('price list'), 'Kassa · Preisliste']
      ])}
      ${tab(['Aufgaben', 'Deutsch'], [
        [V('to wash your hands') + ' · ' + V('to wipe the tables'), 'die Hände waschen · die Tische abwischen'], [V('to serve customers') + ' · ' + V('to count the money'), 'Kundschaft bedienen · das Geld zählen'],
        [V('to empty the bin') + ' · ' + V('to mop the floor'), 'den Mistkübel leeren · den Boden wischen']
      ])}
      <p>Beschreibe ein Bild so: <i>In the picture there is a big oven next to a sink. Two pupils are wiping the tables. A boy is carrying a tray. In the background there are some customers.</i> Hier brauchst du <b>there is / there are</b> (${kap('en4')}) und <b>is / are + -ing</b> (${kap('en13')}).</p>` },
    { h: 'have to: Das muss sein', html: `
      <p>Mit <b>have to</b> sagst du, dass du etwas <b>tun musst, weil es Regeln, Pflichten oder Umstände verlangen</b>: <i>I have to get up at six.</i> (Die Regel kommt von außen – Schule, Eltern, Arbeitsplatz.) Es entspricht dem deutschen „<b>müssen</b>“.</p>
      <p>Anders als <i>can</i> oder <i>should</i> ist <i>have to</i> <b>kein Modalverb</b>, sondern das normale Verb <i>have</i> + <i>to</i> + Grundform. Deshalb verhält es sich wie ein <b>normales Verb</b>:</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('I have to wear an apron.') + '<br>' + V('She has to carry the tray.'), 'Ich muss … · Sie muss …'],
        ['Verneinung', V('We don’t have to wear uniforms.') + '<br>' + V('He doesn’t have to cook.'), 'Wir müssen nicht … · Er muss nicht …'],
        ['Frage', V('Do you have to get up early?') + '<br>' + V('Does she have to work?'), 'Musst du …? · Muss sie …?'],
        ['Kurzantwort', V('Yes, I do.') + ' · ' + V('No, she doesn’t.'), 'Ja. · Nein.'],
        ['Vergangenheit', V('I had to carry my bag.') + '<br>' + V('Did you have to wait?'), 'Ich musste … · Musstest du warten?']
      ])}
      <p><b>Wichtigster Unterschied zum Deutschen:</b> <b>don’t have to</b> bedeutet „<b>nicht müssen</b>“ (es ist nicht nötig), <b>nicht</b> „nicht dürfen“! <i>You don’t have to come</i> heißt „Du musst nicht kommen“ – du <b>darfst</b> aber. „Nicht dürfen“ sagt man mit <i>mustn’t</i> (${kap('j2u10')}).</p>` },
    { h: 'Regeln im Café', html: `
      <p>Auch im Café gibt es <b>Pflichten</b> (<i>have to</i>) und <b>Freiheiten</b> (<i>don’t have to</i>). Mit diesem Muster kannst du viele Situationen beschreiben:</p>
      ${tab(['Wir müssen …', 'Wir müssen nicht …'], [
        [V('We have to wash our hands first.'), V('We don’t have to cook.')], [V('We have to wear an apron.'), V('We don’t have to wear a uniform.')],
        [V('We have to be on time.'), V('We don’t have to work every day.')], [V('We have to count the money at the end.'), V('We don’t have to know all the prices.')]
      ])}
      <p><b>Aussprache:</b> <i>have to</i> wird zusammengezogen und klingt wie „<b>häfta</b>“ (<i>/ˈhæftə/</i>), <i>has to</i> wie „<b>hästa</b>“. Auf Deutsch sagen wir ja auch „muss ma“ statt „müssen wir“. Hör dir ${V('I have to go now.', 'I have to go now.')} an und sprich nach.</p>
      <p>Dieselbe Regel in einer Nachricht (erfunden): <i>Hi Mum, my first day at the café is great! We have to wear aprons and hairnets, and I look very funny. I have to serve the customers, but I don’t have to wash the mugs – the machine does that. At four we have to mop the floor. See you at five!</i></p>` },
    { h: 'Gespräche bei der Arbeit: Pläne und Vorschläge', html: `
      <p>Mit dem Wortschatz kannst du Gespräche führen. Du kennst schon <i>Let’s …</i> und <i>Why don’t we …?</i> (${kap('j2u3')}) und <i>going to</i> (${kap('en17')}). Ein kurzes Gespräch (erfunden):</p>
      <p><i>– What are we going to do after the break? – Let’s make some sandwiches. – Do we have to wear gloves? – Yes, we do. It’s the rule. – Do we have to empty the bin? – No, we don’t. The other group is going to do it.</i></p>
      <p>Trainiere solche Gespräche zu zweit: Eine Person fragt <i>Do we have to …?</i>, die andere antwortet mit der Kurzantwort <i>Yes, we do. / No, we don’t.</i> Wenn du die Antwort nicht weißt, sag: <i>I’m not sure. Let’s ask the teacher.</i></p>` }
  ],
  merke: `<ul>
    <li><b>have to / has to + Grundform</b> = müssen (Pflicht von außen). Bei he / she / it: <b>has to</b>.</li>
    <li>Verneinung: <b>don’t / doesn’t have to</b> = nicht müssen (nicht nötig), <b>nicht</b> „nicht dürfen“. Frage: <b>Do / Does … have to …?</b></li>
    <li>Vergangenheit: <b>had to</b> (musste), Frage: <b>Did you have to …?</b></li>
    <li>Café: <i>apron, tray, oven, fridge, till, to serve, to wipe, to count</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('She have to go.')}</s> → ${E('She has to go.')} · <s>${E('I must to go.')}</s> → ${E('I have to go.')} · <s>${E('He doesn’t has to come.')}</s> → ${E('He doesn’t have to come.')} · <s>${E('Have you to go?')}</s> → ${E('Do you have to go?')} · <s>${E('I don’t have to run in the corridor.')}</s> (wenn es verboten ist) → ${E('I mustn’t run in the corridor.')} · <s>${E('I have to went home.')}</s> → ${E('I had to go home.')}</p>`,
  eltern: `<ul>
    <li><b>have to</b> ist für Deutsch sprechende Kinder gut zugänglich („müssen“). Der Stolperstein ist die <b>Verneinung</b>: <i>don’t have to</i> heißt „nicht müssen“, nicht „nicht dürfen“. Prüfen Sie das mit einem Beispiel wie „Du musst nicht aufräumen, aber du darfst.“</li>
    <li>Übung für zu Hause: „Was musst du heute alles tun?“ und „Was musst du am Wochenende nicht tun?“ (<i>I have to … / I don’t have to …</i>).</li>
    <li>Die Aussprache „häfta“ ist normal; im Eltern-Modus ist sie im Spickzettel erklärt.</li>
    <li>Lassen Sie Ihr Kind daheim eine kleine Liste schreiben: drei Aufgaben mit <i>I have to …</i>, drei mit <i>I don’t have to …</i> Das Café und alle Personen sind erfunden.</li></ul>`,
  karten: [
    ['apron', 'Schürze'], ['gloves', 'Handschuhe'], ['tray', 'Tablett'], ['mug', 'Becher'], ['oven', 'Backrohr'], ['fridge', 'Kühlschrank'], ['sink', 'Spüle'], ['till', 'Kassa'],
    ['customer', 'Kunde, Kundin'], ['price list', 'Preisliste'], ['bin', 'Mistkübel'], ['serve', 'bedienen, servieren'], ['wipe the table', 'den Tisch abwischen'], ['mop the floor', 'den Boden wischen'], ['count', 'zählen'], ['have to', 'müssen'], ['has to', 'muss (er / sie / es)'],
    ['don’t have to', 'nicht müssen (nicht nötig)'], ['Do I have to …?', 'Muss ich …?'], ['I had to wait.', 'Ich musste warten.'], ['rule', 'Regel'], ['on time', 'pünktlich'],
    ['break', 'Pause'], ['empty the bin', 'den Mistkübel leeren']
  ],
  pool: [
    A('Wie sagst du „Ich muss um sieben aufstehen“?', ['I have to get up at seven.', 'I has to get up at seven.', 'I have get up at seven.', 'I must to get up at seven.'], 0, 'have to + Grundform.'),
    A('Welcher Satz ist richtig?', ['She has to wear a helmet.', 'She have to wear a helmet.', 'She has to wears a helmet.', 'She has wear a helmet.'], 0, 'she → has to.'),
    A('Wie sagst du „Du musst nicht kommen“ (nicht nötig)?', ['You don’t have to come.', 'You haven’t to come.', 'You mustn’t come.', 'You don’t has to come.'], 0, 'don’t have to = nicht müssen.'),
    A('Wie fragst du „Muss er heute lernen?“', ['Does he have to study today?', 'Do he have to study today?', 'Has he to study today?', 'Does he has to study today?'], 0, 'Does + Subjekt + have to.'),
    A('Was bedeutet „We don’t have to wear uniforms“?', ['Wir müssen keine Uniform tragen.', 'Wir dürfen keine Uniform tragen.', 'Wir tragen immer Uniform.', 'Wir wollen keine Uniform.'], 0, 'don’t have to = nicht müssen.'),
    A('Was bedeutet „apron“?', ['Schürze', 'April', 'Apfel', 'Ofen'], 0, 'apron = Schürze.'),
    A('Welches Wort bedeutet „Kassa“?', ['till', 'tile', 'tail', 'tray'], 0, 'till = Kassa.'),
    A('Wie lautet die Kurzantwort auf „Do you have to wear a helmet?“ (ja)', ['Yes, I do.', 'Yes, I have.', 'Yes, I must.', 'Yes, I am.'], 0, 'Kurzantwort mit do.'),
    A('Welcher Satz ist richtig?', ['We have to wash our hands.', 'We has to wash our hands.', 'We have wash our hands.', 'We haven’t to wash our hands.'], 0, 'we → have to.'),
    A('Was bedeutet „customer“?', ['Kunde, Kundin', 'Kostüm', 'Kasten', 'Gewohnheit'], 0, 'customer = Kunde, Kundin.'),
    A('Wie sagst du „Sie müssen keine Hausübung machen“?', ['They don’t have to do homework.', 'They doesn’t have to do homework.', 'They haven’t do homework.', 'They don’t has to do homework.'], 0, 'they → don’t have to.'),
    A('Welcher Satz drückt eine Pflicht aus?', ['I have to be at school at eight.', 'I like being at school at eight.', 'I can be at school at eight.', 'I’m being at school at eight.'], 0, 'have to = müssen.'),
    A('Welches Wort bedeutet „Tablett“?', ['tray', 'table', 'tablet', 'plate'], 0, 'tray = Tablett (tablet = Tablette oder Tablet).'),
    A('Wie sagst du „Ich musste gestern früh aufstehen“?', ['I had to get up early yesterday.', 'I have to got up early yesterday.', 'I musted get up early yesterday.', 'I had to got up early yesterday.'], 0, 'had to + Grundform.'),
    A('Wie fragst du „Müssen wir eine Schürze tragen?“', ['Do we have to wear an apron?', 'Have we to wear an apron?', 'Do we has to wear an apron?', 'Must we wearing an apron?'], 0, 'Do we have to …?'),
    A('She doesn’t have to cook. Das bedeutet …', ['Sie muss nicht kochen.', 'Sie darf nicht kochen.', 'Sie kann nicht kochen.', 'Sie will nicht kochen.'], 0, 'doesn’t have to = muss nicht.'),
    Z('Pflicht oder keine Pflicht?', ['Pflicht', 'keine Pflicht'], [['We have to wear a helmet.', 0], ['We don’t have to wear a helmet.', 1], ['She has to be on time.', 0], ['She doesn’t have to be on time.', 1], ['You have to be quiet.', 0], ['You don’t have to be quiet.', 1]], 'have to = Pflicht, don’t have to = keine Pflicht.'),
    Z('have to oder has to?', ['have to', 'has to'], [['I', 0], ['you', 0], ['he', 1], ['she', 1], ['we', 0], ['they', 0], ['my sister', 1], ['the children', 0]], 'he / she / it → has to.'),
    Z('Wofür braucht man das?', ['Kleidung', 'Geschirr', 'Geld'], [['apron', 0], ['gloves', 0], ['plate', 1], ['mug', 1], ['till', 2], ['price list', 2]], 'apron, gloves = Kleidung; plate, mug = Geschirr; till, price list = Geld.'),
    Z('Frage oder Antwort?', ['Frage', 'Antwort'], [['Do I have to bring an apron?', 0], ['Yes, you do.', 1], ['Does she have to cook?', 0], ['No, she doesn’t.', 1], ['Do they have to go now?', 0], ['No, they don’t.', 1]], 'Fragen mit do / does, Antworten mit Yes / No.'),
    L('I ___ to get up early. (müssen)', ['have'], 'I have to.', 'Setze die richtige Form von have ein.'),
    L('She ___ to wear a helmet.', ['has'], 'she has to.', 'Setze die richtige Form von have ein.'),
    L('We don’t ___ to come.', ['have'], 'don’t have to.', 'Setze have oder has ein.'),
    L('He doesn’t ___ to cook.', ['have'], 'doesn’t have to.', 'Setze have oder has ein.'),
    L('___ you have to wear a hat? – Yes, I do.', ['Do', 'do'], 'Do you have to …?', 'Setze das Hilfsverb ein.'),
    L('___ she have to go? – No, she doesn’t.', ['Does', 'does'], 'Does she have to …?', 'Setze das Hilfsverb ein.'),
    L('Yesterday we ___ to work until five.', ['had'], 'have to → had to.', 'Setze die Vergangenheit ein.'),
    L('You don’t have ___ be afraid.', ['to'], 'have to.', 'Setze das fehlende Wort ein.'),
    L('We have ___ wipe the tables.', ['to'], 'have to.', 'Setze das fehlende Wort ein.'),
    L('My brother ___ to empty the bin every day.', ['has'], 'my brother = he → has to.', 'Setze die richtige Form von have ein.'),
    L('I don’t ___ to do homework at the weekend.', ['have'], 'don’t have to.', 'Setze have oder has ein.'),
    L('He is carrying six mugs on a ___. (Tablett)', ['tray'], 'tray = Tablett.', 'Setze das fehlende Wort ein.'),
    L('The milk is in the ___. (Kühlschrank)', ['fridge'], 'fridge = Kühlschrank.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Wörter an, die eine Pflicht ausdrücken.', 'We *have* *to* get up early and she *has* *to* cook dinner', 'have to und has to drücken eine Pflicht aus.'),
    K('Klicke alle Dinge an, die man im Café braucht.', 'Take an *apron* and a *tray* and a *mug* but leave your piano at home', 'apron, tray, mug.'),
    K('Klicke alle Verben in der Grundform nach to an.', 'You have to *wear* gloves and you have to *wash* your hands', 'wear und wash stehen nach to.'),
    K('Klicke alle Aufgaben (Verben) an.', 'First we *wipe* the tables and *mop* the floor and then we *count* the money', 'wipe, mop, count.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'have', 'to', 'get', 'up', 'early'], 'I have to get up early.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'has', 'to', 'wear', 'a', 'helmet'], 'She has to wear a helmet.', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'don’t', 'have', 'to', 'wear', 'uniforms'], 'We don’t have to wear uniforms.', true),
    S('Ordne die Wörter zu einer Frage.', ['Do', 'you', 'have', 'to', 'cook', 'dinner'], 'Do you have to cook dinner?', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'doesn’t', 'have', 'to', 'tidy', 'his', 'room'], 'He doesn’t have to tidy his room.', true),
    H('At the café we have to start at seven. The first customers come at eight.', 'Wann müssen sie anfangen?', ['um sieben', 'um acht', 'um sechs', 'um neun'], 0, 'start at seven.'),
    H('You don’t have to bring food. You can have lunch at the café.', 'Was stimmt?', ['Man muss kein Essen mitbringen.', 'Man darf kein Essen mitbringen.', 'Man muss Essen mitbringen.', 'Es gibt kein Mittagessen.'], 0, 'don’t have to = nicht nötig.'),
    H('Do you have to wear a helmet? – Yes, I do. It’s the rule.', 'Was muss die Person tun?', ['einen Helm tragen', 'Schuhe ausziehen', 'früh schlafen', 'kochen'], 0, 'wear a helmet.'),
    H('Tom has to cook dinner tonight, but Anna doesn’t have to wash the dishes.', 'Wer muss kochen?', ['Tom', 'Anna', 'beide', 'keiner'], 0, 'Tom has to cook.'),
    D('I have to get up early.', ['I have to get up early.'], 'Ich muss früh aufstehen.'),
    D('She has to wear a helmet.', ['She has to wear a helmet.'], 'Sie muss einen Helm tragen.'),
    D('We don’t have to bring food.', ['We don’t have to bring food.', 'We do not have to bring food.'], 'Wir müssen kein Essen mitbringen.'),
    D('Do you have to cook dinner?', ['Do you have to cook dinner?'], 'Musst du das Abendessen kochen?')
  ]
});
