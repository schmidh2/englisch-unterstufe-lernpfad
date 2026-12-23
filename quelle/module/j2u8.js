/* Past Simple wiederholen, Zeitangaben der Vergangenheit, Detektivgeschichte. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u8'), {
  lp: ['H2b', 'L2a', 'G2a', 'Z2', 'S2a', 'S2c', 'M'],
  inhalt: [
    { h: 'Ein Fall für zwei: Wörter für Detektivgeschichten', html: `
      <p>Wer einen Fall löst, fragt ständig: Was geschah zuerst, was dann? Darum sind Detektivgeschichten eine gute Übung für das <b>Erzählen in der Vergangenheit</b>. Zuerst der Wortschatz:</p>
      ${tab(['English', 'Deutsch'], [
        [V('detective') + ' · ' + V('witness') + ' · ' + V('thief'), 'Detektiv(in) · Zeuge, Zeugin · Dieb(in)'], [V('clue') + ' · ' + V('footprint') + ' · ' + V('key'), 'Hinweis · Fußabdruck · Schlüssel'],
        [V('cellar') + ' · ' + V('attic') + ' · ' + V('stairs'), 'Keller · Dachboden · Stiege'], [V('to follow') + ' · ' + V('to hide'), 'folgen · (sich) verstecken'], [V('to disappear') + ' · ' + V('to solve a case'), 'verschwinden · einen Fall lösen'],
        [V('strange') + ' · ' + V('secret') + ' · ' + V('mysterious'), 'seltsam · geheim · geheimnisvoll']
      ])}
      <p>Achtung bei <b>case</b>: Es bedeutet „Fall“ <i>und</i> „Koffer, Hülle“ (<i>a pencil case</i>). Und die Mehrzahl von <i>thief</i> heißt <i>thieves</i>.</p>` },
    { h: 'Past Simple: alles auf einen Blick', html: `
      <p>Das Past Simple kennst du aus ${kap('en15')}, ${kap('en16')} und ${kap('j2u1')}. Hier die komplette Übersicht – eine gute Gelegenheit, Lücken zu finden:</p>
      ${tab(['', 'Regelmäßig', 'Unregelmäßig'], [
        ['Aussage', V('The door opened.') + '<br>' + V('We followed the footprints.'), V('We saw a strange light.') + '<br>' + V('The thief came out.')],
        ['Verneinung', V('They didn’t open the box.'), V('I didn’t see anything.')],
        ['Frage', V('Did the door open?'), V('What did you see?')],
        ['Kurzantwort', V('Yes, it did. / No, it didn’t.'), V('Yes, I did. / No, I didn’t.')]
      ])}
      <p><b>Rechtschreibung der -ed-Endung:</b> + -ed (<i>look → looked</i>) · + -d nach e (<i>live → lived</i>) · Konsonant + y → -ied (<i>study → studied</i>) · kurze Verben verdoppeln den Endkonsonanten (<i>stop → stopped</i>, aber <i>open → opened</i>, weil die Betonung vorn liegt).</p>
      <p><b>Aussprache der Endung:</b> Das <i>-ed</i> klingt <b>drei verschiedene Arten</b>.</p>
      ${tab(['Klang', 'Wann?', 'Beispiele'], [
        ['<b>/t/</b> (wie „t“)', 'nach stimmlosen Lauten (p, k, f, s, ch, sh)', V('stopped') + ' · ' + V('asked') + ' · ' + V('watched') + ' · ' + V('missed')],
        ['<b>/d/</b> (wie „d“)', 'nach stimmhaften Lauten und Vokalen', V('played') + ' · ' + V('lived') + ' · ' + V('opened') + ' · ' + V('followed')],
        ['<b>/ɪd/</b> (eine eigene Silbe)', 'nach t und d', V('wanted') + ' · ' + V('needed') + ' · ' + V('visited') + ' · ' + V('landed')]
      ])}
      <p>Eselsbrücke: Sprich das Verb laut aus. Hörst du bei <i>wanted</i> ein zusätzliches „id“? Dann ist es eine <b>zusätzliche Silbe</b>. Bei <i>stopped</i> hörst du nur ein kurzes „t“ – <i>stopped</i> hat nur eine Silbe, genau wie <i>stop</i>.</p>` },
    { h: 'Wann war das? Zeitangaben der Vergangenheit', html: `
      <p>Im Past Simple sagst du fast immer, <b>wann</b> etwas passiert ist oder in welcher <b>Reihenfolge</b>. Dafür gibt es zwei Gruppen von Wörtern.</p>
      ${tab(['Wann?', 'Beispiel', 'Deutsch'], [
        [V('yesterday') + ' · ' + V('last night') + ' · ' + V('last week') + ' · ' + V('last year'), V('Last night we heard a noise.'), 'gestern · letzte Nacht · letzte Woche · letztes Jahr'],
        [V('two days ago') + ' · ' + V('a year ago'), V('The spoon disappeared two days ago.'), 'vor zwei Tagen · vor einem Jahr'],
        [V('in 2019') + ' · ' + V('in July'), V('In 2019 we moved to Graz.'), 'im Jahr 2019 · im Juli']
      ])}
      ${tab(['Reihenfolge', 'Deutsch'], [
        [V('first') + ' · ' + V('at first') + ' · ' + V('one day'), 'zuerst · eines Tages'], [V('then') + ' · ' + V('after that') + ' · ' + V('later'), 'dann · danach · später'],
        [V('suddenly'), 'plötzlich'], [V('the next day') + ' · ' + V('that night'), 'am nächsten Tag · in dieser Nacht'], [V('finally') + ' · ' + V('in the end'), 'schließlich · am Ende']
      ])}
      <p><b>Wichtig:</b> <i>ago</i> steht <b>nach</b> der Zeitangabe: <i>two days ago</i> (nicht „ago two days“). Und: Das Deutsche sagt „vor zwei Tagen“ mit <i>vor</i> am Anfang, das Englische hat <i>ago</i> am Ende. Wenn der Satz mit einer Zeitangabe beginnt, steht danach ein Beistrich: <i>Two days ago, we found a key.</i></p>` },
    { h: 'Eine Geschichte erzählen und das Ende erfinden', html: `
      <p><i>One Monday the school’s big silver spoon disappeared. It was the prize for the cooking contest. Mia and Ben looked for clues. First they found flour on the stairs. Then they followed white footprints to the attic. Suddenly they heard a noise. They opened the door slowly – and there was the caretaker’s dog! It had the spoon in its basket. The next day the dog got a wooden spoon, and everybody was happy. In the end Mia and Ben won a cake.</i></p>
      <p>Probiere: Schreibe ein anderes Ende (<i>What happened next? How did the story end?</i>). Mit diesen Satzanfängen: <i>In the end … · Finally … · After that …</i> Beim Erzählen im Gespräch fragst du: <i>And then? What did they find? Did they tell anyone?</i> Eine kurze Befragung (erfunden): <i>– Did you see the thief? – No, I didn’t. But I heard a noise. – What did you do? – I ran to the kitchen and told the cook. She didn’t believe me!</i></p>` }
  ],
  merke: `<ul>
    <li><b>Past Simple:</b> -ed oder unregelmäßig; Verneinung <b>didn’t + Grundform</b>; Frage <b>Did … + Grundform?</b></li>
    <li><b>-ed klingt</b> wie <b>/t/</b> (<i>watched</i>), <b>/d/</b> (<i>played</i>) oder <b>/ɪd/</b> (<i>wanted</i>, eigene Silbe nach t / d).</li>
    <li>Zeit: <i>yesterday, last night, two days ago, in 2019</i>. Reihenfolge: <i>first, then, after that, suddenly, the next day, finally, in the end</i>.</li>
    <li><b>ago</b> steht nach der Zeitangabe: <i>two days ago</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('We seed a light.')}</s> → ${E('We saw a light.')} · <s>${E('Did you saw it?')}</s> → ${E('Did you see it?')} · <s>${E('ago two days')}</s> → ${E('two days ago')} · <s>${E('before two days')}</s> → ${E('two days ago')} · <s>${E('At 2019')}</s> → ${E('In 2019')} · <s>${E('It disappears yesterday.')}</s> → ${E('It disappeared yesterday.')} · Aussprache: ${E('wanted')} wird mit eigener Silbe gesprochen („wontid“), nicht „wonnt“.</p>`,
  eltern: `<ul>
    <li>Dieses Kapitel festigt das <b>Past Simple</b>. Die Ausspracheregel für <i>-ed</i> (t / d / id) ist für viele Kinder neu; sie lässt sich mit lautem Vorlesen üben.</li>
    <li>Übung für zu Hause: Das Kind erzählt reihum mit Ihnen eine <b>erfundene Detektivgeschichte</b>, jede Person sagt einen Satz im Past Simple und beginnt mit <i>First, Then, Suddenly, Finally</i>.</li>
    <li>Wenn Ihr Kind unregelmäßige Verben noch nicht sicher kann: Verbtrainer unter „Konjugieren“ (Irregular verbs).</li>
    <li>Häufige Fehler: <i>did + Past-Form</i> (<i>Did you saw?</i>), falsche Stellung von <i>ago</i>, <i>at</i> statt <i>in</i> vor Jahreszahlen.</li></ul>`,
  karten: [
    ['detective', 'Detektiv(in)'], ['clue', 'Hinweis'], ['footprint', 'Fußabdruck'], ['witness', 'Zeuge, Zeugin'], ['thief', 'Dieb(in)'], ['key', 'Schlüssel'], ['cellar', 'Keller'], ['attic', 'Dachboden'], ['stairs', 'Stiege, Treppe'], ['secret', 'geheim, Geheimnis'],
    ['to follow', 'folgen'], ['to hide', '(sich) verstecken'], ['to disappear', 'verschwinden'], ['to solve a case', 'einen Fall lösen'], ['strange', 'seltsam'], ['yesterday', 'gestern'], ['last night', 'gestern Abend, letzte Nacht'],
    ['two days ago', 'vor zwei Tagen'], ['suddenly', 'plötzlich'], ['finally', 'schließlich, endlich'], ['in the end', 'am Ende'], ['the next day', 'am nächsten Tag'], ['then', 'dann'], ['after that', 'danach'],
    ['one day', 'eines Tages'], ['in 2020', 'im Jahr 2020']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['We saw a strange light last night.', 'We sawed a strange light last night.', 'We see a strange light last night.', 'We seen a strange light last night.'], 0, 'see – saw.'),
    A('Wie sagst du „vor drei Tagen“?', ['three days ago', 'ago three days', 'before three days', 'since three days'], 0, 'ago steht nach der Zeitangabe.'),
    A('Wie klingt die Endung -ed in „watched“?', ['wie t', 'wie id', 'wie d', 'wie s'], 0, 'nach stimmlosem ch → /t/.'),
    A('Wie klingt die Endung -ed in „wanted“?', ['wie id (eigene Silbe)', 'wie t', 'wie d', 'wie ein scharfes s'], 0, 'nach t → /ɪd/.'),
    A('Wie klingt die Endung -ed in „played“?', ['wie d', 'wie t', 'wie id', 'wie s'], 0, 'nach Vokal → /d/.'),
    A('Was ist das Past Simple von „fly“?', ['flew', 'flied', 'flown', 'flys'], 0, 'fly – flew – flown.'),
    A('Was ist das Past Simple von „take“?', ['took', 'taked', 'taken', 'tooked'], 0, 'take – took – taken.'),
    A('Welcher Satz ist richtig?', ['Did the thieves open the box?', 'Did the thieves opened the box?', 'Do the thieves opened the box?', 'Were the thieves open the box?'], 0, 'Did + Grundform.'),
    A('Was bedeutet „suddenly“?', ['plötzlich', 'langsam', 'endlich', 'leise'], 0, 'suddenly = plötzlich.'),
    A('Was bedeutet „finally“?', ['schließlich, endlich', 'früher als gedacht', 'manchmal', 'fast'], 0, 'finally = schließlich.'),
    A('Welcher Satz ist richtig?', ['The next day we went home.', 'Next day we goed home.', 'The next day we go home.', 'The next day we are going home.'], 0, 'went im Past Simple.'),
    A('Wie sagst du „Im Jahr 2020 sind wir nach Wien gezogen“?', ['In 2020 we moved to Vienna.', 'At 2020 we moved to Vienna.', 'On 2020 we moved to Vienna.', 'By 2020 we move to Vienna.'], 0, 'in + Jahreszahl.'),
    A('Was bedeutet „clue“?', ['Hinweis', 'Kleber', 'Uhr', 'Verein'], 0, 'clue = Hinweis (glue = Kleber).'),
    A('Wie sagst du „Er hat den Dieb nicht gesehen“?', ['He didn’t see the thief.', 'He didn’t saw the thief.', 'He not saw the thief.', 'He doesn’t see the thief.'], 0, 'didn’t + Grundform.'),
    A('Wie beginnst du den Schluss einer Geschichte?', ['In the end, …', 'At the begin, …', 'First of all, …', 'Before that, …'], 0, 'in the end = am Ende.'),
    A('Welche Form ist unregelmäßig?', ['bought', 'played', 'landed', 'visited'], 0, 'buy – bought.'),
    Z('Wie klingt die Endung -ed?', ['wie t', 'wie d', 'wie id'], [['watched', 0], ['asked', 0], ['stopped', 0], ['played', 1], ['lived', 1], ['opened', 1], ['wanted', 2], ['needed', 2], ['visited', 2]], 'nach p, k, ch → t; nach Vokal / stimmhaft → d; nach t, d → id.'),
    Z('Ordne Grundform und Past Simple zu.', ['Grundform', 'Past Simple'], [['fly', 0], ['flew', 1], ['take', 0], ['took', 1], ['see', 0], ['saw', 1], ['land', 0], ['landed', 1]], 'Grundform und Vergangenheit.'),
    Z('Vergangenheit oder Zukunft?', ['Vergangenheit', 'Zukunft'], [['three days ago', 0], ['last night', 0], ['in 2019', 0], ['next week', 1], ['tomorrow', 1], ['in two days', 1]], 'ago, last, in + Jahr = Vergangenheit.'),
    Z('Wo steht das Wort in der Geschichte?', ['Anfang', 'Mitte', 'Ende'], [['first', 0], ['at first', 0], ['then', 1], ['after that', 1], ['suddenly', 1], ['finally', 2], ['in the end', 2]], 'first / at first = Anfang; finally / in the end = Ende.'),
    L('Last night I ___ a strange light. (see)', ['saw'], 'see – saw.', 'Setze das Verb im Past Simple ein.'),
    L('The detective ___ the footprints. (follow)', ['followed'], 'follow → followed.', 'Setze das Verb im Past Simple ein.'),
    L('They didn’t ___ the thief. (see)', ['see'], 'Nach didn’t: Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('___ you see the thief? – No, I didn’t.', ['Did', 'did'], 'Did you …?', 'Setze das Hilfsverb ein.'),
    L('We went to Paris two years ___. (vor zwei Jahren)', ['ago'], 'two years ago.', 'Setze das fehlende Wort ein.'),
    L('He ___ a lot of photos yesterday. (take)', ['took'], 'take – took.', 'Setze das Verb im Past Simple ein.'),
    L('We ___ the key under a plant. (find)', ['found'], 'find – found.', 'Setze das Verb im Past Simple ein.'),
    L('The witness ___ the door and walked in. (open)', ['opened'], 'open → opened.', 'Setze das Verb im Past Simple ein.'),
    L('___ the end, they solved the case. (schließlich)', ['In', 'in'], 'in the end.', 'Setze das fehlende Wort ein.'),
    L('Suddenly the lights ___ out. (go)', ['went'], 'go – went.', 'Setze das Verb im Past Simple ein.'),
    L('She ___ a message to the detective. (send)', ['sent'], 'send – sent.', 'Setze das Verb im Past Simple ein.'),
    L('We ___ a strange sound at midnight. (hear)', ['heard'], 'hear – heard.', 'Setze das Verb im Past Simple ein.'),
    L('In 2023 my family ___ to Scotland. (move)', ['moved'], 'move → moved.', 'Setze das Verb im Past Simple ein.'),
    K('Klicke alle Zeitangaben für die Vergangenheit an.', 'Two days *ago* we found a key and *last* *night* I could not sleep', 'ago, last night zeigen die Vergangenheit.'),
    K('Klicke alle unregelmäßigen Verben im Past Simple an.', 'The thief *came* out of the cellar and *took* the box and *ran* away', 'came, took, ran sind unregelmäßig.'),
    K('Klicke alle Wörter aus der Detektivgeschichte an.', 'The *detective* and the *witness* looked at the *clue* and ate lunch', 'detective, witness, clue.'),
    K('Klicke alle Verben mit -ed an.', 'The dog *barked* and the detective *opened* the door and *looked* outside', 'barked, opened, looked.'),
    S('Ordne die Wörter zu einem Satz.', ['The', 'detective', 'followed', 'a', 'strange', 'dog'], 'The detective followed a strange dog.', true),
    S('Ordne die Wörter zu einer Frage.', ['Did', 'you', 'see', 'the', 'thief', 'last', 'night'], 'Did you see the thief last night?', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'didn’t', 'hear', 'any', 'noise'], 'We didn’t hear any noise.', true),
    S('Ordne die Wörter zu einem Satz.', ['Two', 'days', 'ago', 'I', 'found', 'a', 'clue'], 'Two days ago I found a clue.', true),
    S('Ordne die Wörter zu einem Satz.', ['In', 'the', 'end', 'they', 'went', 'home'], 'In the end they went home.', true),
    H('Last night I saw a strange light in the attic. Then it disappeared.', 'Was ist mit dem Licht passiert?', ['Es verschwand.', 'Es blinkte.', 'Es wurde heller.', 'Es wurde grün.'], 0, 'disappeared = verschwand.'),
    H('The silver spoon disappeared three days ago.', 'Wann verschwand der Löffel?', ['vor drei Tagen', 'in drei Tagen', 'gestern', 'letztes Jahr'], 0, 'three days ago.'),
    H('Did you see the thief? – No, I didn’t. I was asleep.', 'Warum sah die Person den Dieb nicht?', ['Sie schlief.', 'Sie war weg.', 'Sie war in der Schule.', 'Sie hatte keine Brille.'], 0, 'asleep = eingeschlafen.'),
    H('First they found a clue. Then they followed the footprints. Finally they opened the door.', 'Was passierte zuletzt?', ['Sie öffneten die Tür.', 'Sie fanden einen Hinweis.', 'Sie folgten den Spuren.', 'Sie gingen nach Hause.'], 0, 'finally = zuletzt.'),
    D('We saw a strange light last night.', ['We saw a strange light last night.'], 'Wir sahen letzte Nacht ein seltsames Licht.'),
    D('The detective found a clue.', ['The detective found a clue.'], 'Die Detektivin fand einen Hinweis.'),
    D('Did you see the thief?', ['Did you see the thief?'], 'Hast du den Dieb gesehen?'),
    D('Two days ago I found a key.', ['Two days ago I found a key.', 'Two days ago, I found a key.'], 'Vor zwei Tagen fand ich einen Schlüssel.')
  ]
});
