/* More! 2, Unit 8: Out of this world (Past Simple wiederholen, Zeitangaben der Vergangenheit, Science Fiction). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u8'), {
  voraus: ['j2u1', 'j2u2', 'en16'],
  lp: ['H2b', 'L2a', 'G2a', 'Z2', 'S2a', 'S2c', 'M'],
  inhalt: [
    { h: 'Science Fiction: Wörter für Weltraum und Aliens', html: `
      <p>Geschichten über den Weltraum machen Spaß, und sie sind eine gute Übung für das <b>Erzählen in der Vergangenheit</b>. Zuerst der Wortschatz:</p>
      ${tab(['English', 'Deutsch'], [
        [V('alien') + ' · ' + V('robot') + ' · ' + V('astronaut'), 'Außerirdische(r) · Roboter · Astronaut(in)'], [V('spaceship') + ' · ' + V('rocket') + ' · ' + V('UFO'), 'Raumschiff · Rakete · UFO'],
        [V('planet') + ' · ' + V('moon') + ' · ' + V('star'), 'Planet · Mond · Stern'], [V('space') + ' · ' + V('galaxy'), 'Weltraum · Galaxie'], [V('to land') + ' · ' + V('to take off'), 'landen · abheben'],
        [V('to explore') + ' · ' + V('to disappear'), 'erforschen · verschwinden'], [V('strange') + ' · ' + V('invisible') + ' · ' + V('mysterious'), 'seltsam · unsichtbar · geheimnisvoll']
      ])}
      <p>Achtung bei <b>space</b>: Es bedeutet „Weltraum“ <i>und</i> „Platz, Raum“ (<i>There isn’t much space in my room.</i>). Die Artikel: <i>the moon, the sun, the sky</i> – es gibt nur einen. Aber <i>a star, a planet</i>.</p>` },
    { h: 'Past Simple: alles auf einen Blick', html: `
      <p>Das Past Simple kennst du aus Band 1 (Kapitel 15 und 16) und aus Unit 1. Hier die komplette Übersicht – eine gute Gelegenheit, Lücken zu finden:</p>
      ${tab(['', 'Regelmäßig', 'Unregelmäßig'], [
        ['Aussage', V('The rocket landed.') + '<br>' + V('We explored the planet.'), V('We saw a strange light.') + '<br>' + V('The alien came out.')],
        ['Verneinung', V('They didn’t land here.'), V('I didn’t see anything.')],
        ['Frage', V('Did the rocket land?'), V('What did you see?')],
        ['Kurzantwort', V('Yes, it did. / No, it didn’t.'), V('Yes, I did. / No, I didn’t.')]
      ])}
      <p><b>Rechtschreibung der -ed-Endung:</b> + -ed (<i>look → looked</i>) · + -d nach e (<i>live → lived</i>) · Konsonant + y → -ied (<i>study → studied</i>) · kurze Verben verdoppeln den Endkonsonanten (<i>stop → stopped</i>, aber <i>open → opened</i>, weil die Betonung vorn liegt).</p>
      <p><b>Aussprache der Endung (Sounds right):</b> Das <i>-ed</i> klingt <b>drei verschiedene Arten</b>.</p>
      ${tab(['Klang', 'Wann?', 'Beispiele'], [
        ['<b>/t/</b> (wie „t“)', 'nach stimmlosen Lauten (p, k, f, s, ch, sh)', V('stopped') + ' · ' + V('asked') + ' · ' + V('watched') + ' · ' + V('missed')],
        ['<b>/d/</b> (wie „d“)', 'nach stimmhaften Lauten und Vokalen', V('played') + ' · ' + V('lived') + ' · ' + V('opened') + ' · ' + V('explored')],
        ['<b>/ɪd/</b> (eine eigene Silbe)', 'nach t und d', V('wanted') + ' · ' + V('needed') + ' · ' + V('visited') + ' · ' + V('landed')]
      ])}
      <p>Eselsbrücke: Sprich das Verb laut aus. Hörst du bei <i>wanted</i> ein zusätzliches „id“? Dann ist es eine <b>zusätzliche Silbe</b>. Bei <i>stopped</i> hörst du nur ein kurzes „t“ – <i>stopped</i> hat nur eine Silbe, genau wie <i>stop</i>.</p>` },
    { h: 'Wann war das? Zeitangaben der Vergangenheit', html: `
      <p>Im Past Simple sagst du fast immer, <b>wann</b> etwas passiert ist oder in welcher <b>Reihenfolge</b>. Dafür gibt es zwei Gruppen von Wörtern.</p>
      ${tab(['Wann?', 'Beispiel', 'Deutsch'], [
        [V('yesterday') + ' · ' + V('last night') + ' · ' + V('last week') + ' · ' + V('last year'), V('Last night we saw a UFO.'), 'gestern · letzte Nacht · letzte Woche · letztes Jahr'],
        [V('two days ago') + ' · ' + V('a year ago'), V('The spaceship landed two days ago.'), 'vor zwei Tagen · vor einem Jahr'],
        [V('in 2019') + ' · ' + V('in July'), V('In 2019 we moved to Graz.'), 'im Jahr 2019 · im Juli']
      ])}
      ${tab(['Reihenfolge', 'Deutsch'], [
        [V('first') + ' · ' + V('at first') + ' · ' + V('one day'), 'zuerst · eines Tages'], [V('then') + ' · ' + V('after that') + ' · ' + V('later'), 'dann · danach · später'],
        [V('suddenly'), 'plötzlich'], [V('the next day') + ' · ' + V('that night'), 'am nächsten Tag · in dieser Nacht'], [V('finally') + ' · ' + V('in the end'), 'schließlich · am Ende']
      ])}
      <p><b>Wichtig:</b> <i>ago</i> steht <b>nach</b> der Zeitangabe: <i>two days ago</i> (nicht „ago two days“). Und: Das Deutsche sagt „vor zwei Tagen“ mit <i>vor</i> am Anfang, das Englische hat <i>ago</i> am Ende. Wenn der Satz mit einer Zeitangabe beginnt, steht danach ein Beistrich: <i>Two days ago, we saw a UFO.</i></p>` },
    { h: 'Eine Geschichte erzählen und das Ende erfinden', html: `
      <p>Eine gute Geschichte hat <b>Anfang, Mitte und Ende</b>. Eine erfundene Geschichte als Muster:</p>
      <p><i>One night Mia saw a blue light in the sky. At first she didn’t move, but then she took her torch and walked into the garden. Suddenly something landed next to her. It was a small spaceship! A tiny alien came out. “Hello,” it said. “I’m lost.” Mia laughed. She gave the alien a map and some cake. The next day the spaceship took off. In the end Mia found a small blue stone in the garden, and she kept it for ever.</i></p>
      <p>Probiere: Schreibe ein anderes Ende (<i>What happened next? How did the story end?</i>). Mit diesen Satzanfängen: <i>In the end … · Finally … · After that …</i> Beim Erzählen im Gespräch fragst du: <i>And then? What did the alien say? Did Mia tell anyone?</i> Ein kurzes Interview (erfunden): <i>– Did you see the UFO? – Yes, I did. It was big and round. – What did you do? – I ran home and told my dad. He didn’t believe me!</i></p>` }
  ],
  merke: `<ul>
    <li><b>Past Simple:</b> -ed oder unregelmäßig; Verneinung <b>didn’t + Grundform</b>; Frage <b>Did … + Grundform?</b></li>
    <li><b>-ed klingt</b> wie <b>/t/</b> (<i>watched</i>), <b>/d/</b> (<i>played</i>) oder <b>/ɪd/</b> (<i>wanted</i>, eigene Silbe nach t / d).</li>
    <li>Zeit: <i>yesterday, last night, two days ago, in 2019</i>. Reihenfolge: <i>first, then, after that, suddenly, the next day, finally, in the end</i>.</li>
    <li><b>ago</b> steht nach der Zeitangabe: <i>two days ago</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('We seed a UFO.')}</s> → ${E('We saw a UFO.')} · <s>${E('Did you saw it?')}</s> → ${E('Did you see it?')} · <s>${E('ago two days')}</s> → ${E('two days ago')} · <s>${E('before two days')}</s> → ${E('two days ago')} · <s>${E('At 2019')}</s> → ${E('In 2019')} · <s>${E('It lands on the moon yesterday.')}</s> → ${E('It landed on the moon yesterday.')} · Aussprache: ${E('wanted')} wird mit eigener Silbe gesprochen („wontid“), nicht „wonnt“.</p>`,
  eltern: `<ul>
    <li>Dieses Kapitel festigt das <b>Past Simple</b>. Die Ausspracheregel für <i>-ed</i> (t / d / id) ist für viele Kinder neu; sie lässt sich mit lautem Vorlesen üben.</li>
    <li>Übung für zu Hause: Das Kind erzählt reihum mit Ihnen eine <b>erfundene Weltraumgeschichte</b>, jede Person sagt einen Satz im Past Simple und beginnt mit <i>First, Then, Suddenly, Finally</i>.</li>
    <li>Wenn Ihr Kind unregelmäßige Verben noch nicht sicher kann: Verbtrainer unter „Konjugieren“ (Irregular verbs).</li>
    <li>Häufige Fehler: <i>did + Past-Form</i> (<i>Did you saw?</i>), falsche Stellung von <i>ago</i>, <i>at</i> statt <i>in</i> vor Jahreszahlen.</li></ul>`,
  karten: [
    ['alien', 'Außerirdische(r)'], ['spaceship', 'Raumschiff'], ['planet', 'Planet'], ['UFO', 'UFO'], ['robot', 'Roboter'], ['moon', 'Mond'], ['star', 'Stern'], ['space', 'Weltraum'], ['astronaut', 'Astronaut(in)'], ['rocket', 'Rakete'],
    ['to land', 'landen'], ['to take off', 'abheben'], ['to disappear', 'verschwinden'], ['to explore', 'erforschen'], ['strange', 'seltsam'], ['yesterday', 'gestern'], ['last night', 'gestern Abend, letzte Nacht'],
    ['two days ago', 'vor zwei Tagen'], ['suddenly', 'plötzlich'], ['finally', 'schließlich, endlich'], ['in the end', 'am Ende'], ['the next day', 'am nächsten Tag'], ['then', 'dann'], ['after that', 'danach'],
    ['one day', 'eines Tages'], ['in 2020', 'im Jahr 2020']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['We saw a strange light last night.', 'We sawed a strange light last night.', 'We see a strange light last night.', 'We seen a strange light last night.'], 0, 'see – saw.'),
    A('Wie sagst du „vor drei Tagen“?', ['three days ago', 'ago three days', 'before three days', 'since three days'], 0, 'ago steht nach der Zeitangabe.'),
    A('Wie klingt die Endung -ed in „watched“?', ['wie t', 'wie id', 'wie d', 'wie s'], 0, 'nach stimmlosem ch → /t/.'),
    A('Wie klingt die Endung -ed in „wanted“?', ['wie id (eigene Silbe)', 'wie t', 'wie d', 'wie s'], 0, 'nach t → /ɪd/.'),
    A('Wie klingt die Endung -ed in „played“?', ['wie d', 'wie t', 'wie id', 'wie s'], 0, 'nach Vokal → /d/.'),
    A('Was ist das Past Simple von „fly“?', ['flew', 'flied', 'flown', 'flys'], 0, 'fly – flew – flown.'),
    A('Was ist das Past Simple von „take“?', ['took', 'taked', 'taken', 'tooked'], 0, 'take – took – taken.'),
    A('Welcher Satz ist richtig?', ['Did the aliens land on the moon?', 'Did the aliens landed on the moon?', 'Do the aliens landed on the moon?', 'Were the aliens land on the moon?'], 0, 'Did + Grundform.'),
    A('Was bedeutet „suddenly“?', ['plötzlich', 'langsam', 'endlich', 'leise'], 0, 'suddenly = plötzlich.'),
    A('Was bedeutet „finally“?', ['schließlich, endlich', 'früher', 'manchmal', 'fast'], 0, 'finally = schließlich.'),
    A('Welcher Satz ist richtig?', ['The next day we went home.', 'Next day we goed home.', 'The next day we go home.', 'The next day we are going home.'], 0, 'went im Past Simple.'),
    A('Wie sagst du „Im Jahr 2020 sind wir nach Wien gezogen“?', ['In 2020 we moved to Vienna.', 'At 2020 we moved to Vienna.', 'On 2020 we moved to Vienna.', 'By 2020 we move to Vienna.'], 0, 'in + Jahreszahl.'),
    A('Was bedeutet „spaceship“?', ['Raumschiff', 'Rakete', 'Schiff', 'Fähre'], 0, 'spaceship = Raumschiff.'),
    A('Wie sagst du „Er hat das UFO nicht gesehen“?', ['He didn’t see the UFO.', 'He didn’t saw the UFO.', 'He not saw the UFO.', 'He doesn’t see the UFO.'], 0, 'didn’t + Grundform.'),
    A('Wie beginnst du den Schluss einer Geschichte?', ['In the end, …', 'At the begin, …', 'First of all, …', 'Before that, …'], 0, 'in the end = am Ende.'),
    A('Welche Form ist unregelmäßig?', ['bought', 'played', 'landed', 'visited'], 0, 'buy – bought.'),
    Z('Wie klingt die Endung -ed?', ['wie t', 'wie d', 'wie id'], [['watched', 0], ['asked', 0], ['stopped', 0], ['played', 1], ['lived', 1], ['opened', 1], ['wanted', 2], ['needed', 2], ['visited', 2]], 'nach p, k, ch → t; nach Vokal / stimmhaft → d; nach t, d → id.'),
    Z('Ordne Grundform und Past Simple zu.', ['Grundform', 'Past Simple'], [['fly', 0], ['flew', 1], ['take', 0], ['took', 1], ['see', 0], ['saw', 1], ['land', 0], ['landed', 1]], 'Grundform und Vergangenheit.'),
    Z('Vergangenheit oder Zukunft?', ['Vergangenheit', 'Zukunft'], [['three days ago', 0], ['last night', 0], ['in 2019', 0], ['next week', 1], ['tomorrow', 1], ['in two days', 1]], 'ago, last, in + Jahr = Vergangenheit.'),
    Z('Wo steht das Wort in der Geschichte?', ['Anfang', 'Mitte', 'Ende'], [['first', 0], ['at first', 0], ['then', 1], ['after that', 1], ['suddenly', 1], ['finally', 2], ['in the end', 2]], 'first / at first = Anfang; finally / in the end = Ende.'),
    L('Last night I ___ a strange light. (see)', ['saw'], 'see – saw.', 'Setze das Verb im Past Simple ein.'),
    L('The spaceship ___ on the moon. (land)', ['landed'], 'land → landed.', 'Setze das Verb im Past Simple ein.'),
    L('They didn’t ___ the alien. (see)', ['see'], 'Nach didn’t: Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('___ you see the UFO? – No, I didn’t.', ['Did', 'did'], 'Did you …?', 'Setze das Hilfsverb ein.'),
    L('We went to Paris two years ___.', ['ago'], 'two years ago.', 'Setze das fehlende Wort ein.'),
    L('He ___ a lot of photos yesterday. (take)', ['took'], 'take – took.', 'Setze das Verb im Past Simple ein.'),
    L('I ___ to the moon in my dream. (fly)', ['flew'], 'fly – flew.', 'Setze das Verb im Past Simple ein.'),
    L('The robot ___ the door and walked in. (open)', ['opened'], 'open → opened.', 'Setze das Verb im Past Simple ein.'),
    L('___ the end, the aliens went home.', ['In', 'in'], 'in the end.', 'Setze das fehlende Wort ein.'),
    L('Suddenly the lights ___ out. (go)', ['went'], 'go – went.', 'Setze das Verb im Past Simple ein.'),
    L('She ___ a message to the astronaut. (send)', ['sent'], 'send – sent.', 'Setze das Verb im Past Simple ein.'),
    L('We ___ a strange sound at midnight. (hear)', ['heard'], 'hear – heard.', 'Setze das Verb im Past Simple ein.'),
    L('In 2023 my family ___ to Scotland. (move)', ['moved'], 'move → moved.', 'Setze das Verb im Past Simple ein.'),
    K('Klicke alle Zeitangaben für die Vergangenheit an.', 'Two days *ago* we saw a UFO and *last* *night* I could not sleep', 'ago, last night zeigen die Vergangenheit.'),
    K('Klicke alle unregelmäßigen Verben im Past Simple an.', 'The alien *came* out of the ship and *took* my hand and we *flew* away', 'came, took, flew sind unregelmäßig.'),
    K('Klicke alle Wörter aus der Science-Fiction an.', 'The *robot* and the *alien* walked to the *spaceship* and ate lunch', 'robot, alien, spaceship.'),
    K('Klicke alle Verben mit -ed an.', 'The rocket *landed* and the astronaut *opened* the door and *looked* outside', 'landed, opened, looked.'),
    S('Ordne die Wörter zu einem Satz.', ['The', 'spaceship', 'landed', 'on', 'a', 'strange', 'planet'], 'The spaceship landed on a strange planet.', true),
    S('Ordne die Wörter zu einer Frage.', ['Did', 'you', 'see', 'the', 'UFO', 'last', 'night'], 'Did you see the UFO last night?', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'didn’t', 'hear', 'any', 'noise'], 'We didn’t hear any noise.', true),
    S('Ordne die Wörter zu einem Satz.', ['Two', 'days', 'ago', 'I', 'saw', 'an', 'alien'], 'Two days ago I saw an alien.', true),
    S('Ordne die Wörter zu einem Satz.', ['In', 'the', 'end', 'they', 'went', 'home'], 'In the end they went home.', true),
    H('Last night I saw a strange light in the sky. Then it disappeared.', 'Was ist mit dem Licht passiert?', ['Es verschwand.', 'Es landete.', 'Es wurde heller.', 'Es fiel herunter.'], 0, 'disappeared = verschwand.'),
    H('The spaceship landed three days ago near the lake.', 'Wann landete das Raumschiff?', ['vor drei Tagen', 'in drei Tagen', 'gestern', 'letztes Jahr'], 0, 'three days ago.'),
    H('Did you see the UFO? – No, I didn’t. I was asleep.', 'Warum sah die Person das UFO nicht?', ['Sie schlief.', 'Sie war weg.', 'Sie war in der Schule.', 'Sie hatte keine Brille.'], 0, 'asleep = eingeschlafen.'),
    H('First the robot opened the door. Then the astronaut walked in. Finally they took off.', 'Was passierte zuletzt?', ['Sie hoben ab.', 'Der Roboter öffnete die Tür.', 'Der Astronaut ging hinein.', 'Sie landeten.'], 0, 'finally = zuletzt.'),
    D('We saw a strange light last night.', ['We saw a strange light last night.'], 'Wir sahen letzte Nacht ein seltsames Licht.'),
    D('The spaceship landed on the moon.', ['The spaceship landed on the moon.'], 'Das Raumschiff landete auf dem Mond.'),
    D('Did you see the UFO?', ['Did you see the UFO?'], 'Hast du das UFO gesehen?'),
    D('Two days ago I saw an alien.', ['Two days ago I saw an alien.', 'Two days ago, I saw an alien.'], 'Vor zwei Tagen sah ich einen Außerirdischen.')
  ]
});
