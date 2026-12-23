/* My day (Present Simple: Aussage, -s-Regel, a lot of, Tagesablauf). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en8'), {
  inhalt: [
    { h: 'Was tue ich jeden Tag? Das Present Simple', html: `
      <p>Mit dem <b>Present Simple</b> sagst du, was du <b>regelmäßig</b> tust oder was <b>immer</b> stimmt: <i>I get up at seven. Water is wet.</i> Die Form ist leicht: Du nimmst die Grundform des Verbs. Nur bei <b>he / she / it</b> kommt ein <b>-s</b> dazu.</p>
      ${tab(['Person', 'Verb: play', 'Verb: watch'], [
        [E('I'), V('I play'), V('I watch')], [E('you'), V('you play'), V('you watch')], [E('he / she / it'), V('he plays'), V('she watches')],
        [E('we'), V('we play'), V('we watch')], [E('they'), V('they play'), V('they watch')]
      ])}
      <p>Die Tabelle mit allen Verben und Formen findest du im <a href="#/konjugieren">Konjugieren</a>.</p>` },
    { h: 'Die -s-Regeln bei he / she / it', html: `
      ${tab(['Das Verb endet auf …', 'he / she / it', 'Beispiel'], [
        ['meistens', E('+ s'), V('play → plays') + ' · ' + V('read → reads') + ' · ' + V('live → lives')],
        ['<b>s, sh, ch, x, o</b>', E('+ es'), V('watch → watches') + ' · ' + V('go → goes') + ' · ' + V('do → does') + ' · ' + V('wash → washes')],
        ['Konsonant + <b>y</b>', E('y → ies'), V('study → studies') + ' · ' + V('fly → flies') + ' (aber: play → plays)'],
        ['<b>have</b> ist unregelmäßig', E('has'), V('she has breakfast')]
      ])}` },
    { h: 'Mein Tag: Wörter und Sätze', html: `
      ${tab(['English', 'Deutsch'], [
        [V('I get up at seven.'), 'Ich stehe um sieben auf.'], [V('I have breakfast.'), 'Ich frühstücke.'], [V('I go to school by bus.'), 'Ich fahre mit dem Bus zur Schule.'],
        [V('School starts at eight.'), 'Die Schule beginnt um acht.'], [V('I do my homework.'), 'Ich mache meine Hausübung.'], [V('I go to bed at nine.'), 'Ich gehe um neun ins Bett.']
      ])}
      <p>Wenn du <b>viele</b> oder <b>viel</b> sagen willst, nimmst du <b>a lot of</b> oder <b>lots of</b>: ${V('I have a lot of friends.')} · ${V('He eats lots of fruit.')} (Kein „many“ oder „much“ in der Aussage nötig.)</p>
      <p>Eine kleine Geschichte als Beispiel (erfunden): <i>Emma gets up at seven. She has breakfast and goes to school by bike. She likes Maths and she studies hard. In the evening she watches TV.</i> Achte auf die Verben bei <i>she</i>: Sie haben alle ein <b>-s</b> oder <b>-es</b> (<i>gets, goes, studies, watches</i>).</p>` }
  ],
  merke: `<ul>
    <li>Present Simple = Gewohnheiten und Tatsachen. Form: <b>Grundform</b>, nur bei he / she / it <b>+ s</b>.</li>
    <li><b>-es</b> nach s, sh, ch, x, o: <i>watches, goes, does</i>. <b>y → ies</b>: <i>studies</i>. Unregelmäßig: <b>have → has</b>.</li>
    <li>Das <b>-s</b> steht am <b>Verb</b>, nicht am Namen: <i>Tom plays</i>.</li>
    <li><b>a lot of / lots of</b> = viel, viele.</li></ul>`,
  fehler: `<p>Das fehlende -s ist der häufigste Fehler: <s>${E('She play football.')}</s> → ${E('She plays football.')} · <s>${E('He go to school.')}</s> → ${E('He goes to school.')} · <s>${E('She haves a dog.')}</s> → ${E('She has a dog.')} · <s>${E('I am go to school.')}</s> → ${E('I go to school.')} (nicht be und Verb mischen!)</p>`,
  eltern: `<ul>
    <li>Der klassische Fehler ist das fehlende „-s“ bei he / she / it. Ihr Kind kennt die Regel oft, sagt sie aber im Sprechen nicht. Üben Sie mit Alltagssätzen: <i>Dad works in an office. Mum drives to work.</i></li>
    <li>Ein guter Test: Das Kind erzählt den Tag eines Familienmitglieds auf Englisch, jeweils in der dritten Person.</li>
    <li>Nicht „I am go“ sagen lassen: Im Deutschen reicht „ich gehe“, im Englischen steht kein <i>am</i> vor dem Verb im Present Simple.</li></ul>`,
  karten: [
    ['I get up at seven.', 'Ich stehe um sieben auf.'], ['I have breakfast.', 'Ich frühstücke.'], ['She goes to school by bus.', 'Sie fährt mit dem Bus zur Schule.'], ['He watches TV.', 'Er schaut fern.'],
    ['She studies hard.', 'Sie lernt fleißig.'], ['He does his homework.', 'Er macht seine Hausübung.'], ['School starts at eight.', 'Die Schule beginnt um acht.'], ['I go to bed at nine.', 'Ich gehe um neun ins Bett.'],
    ['a lot of friends', 'viele Freunde'], ['lots of fruit', 'viel Obst'], ['She has a dog.', 'Sie hat einen Hund.'], ['breakfast, lunch, dinner', 'Frühstück, Mittagessen, Abendessen']
  ],
  pool: [
    A('Welche Form passt: „My brother ___ football.“', ['plays', 'play', 'playing', 'is play'], 0, 'he / she / it → Verb + s.'),
    A('Welche Form passt: „We ___ to school by bike.“', ['go', 'goes', 'going', 'are go'], 0, 'we → Grundform: go.'),
    A('Welche Form passt: „She ___ TV in the evening.“', ['watches', 'watchs', 'watch', 'watching'], 0, 'Nach ch kommt -es: watches.'),
    A('Wie heißt „he study“ richtig?', ['he studies', 'he studys', 'he study', 'he studyes'], 0, 'Konsonant + y → ies.'),
    A('Wie heißt „she have“ richtig?', ['she has', 'she haves', 'she have', 'she having'], 0, 'have ist unregelmäßig: has.'),
    A('Welcher Satz ist richtig?', ['I go to school.', 'I am go to school.', 'I goes to school.', 'I going to school.'], 0, 'Im Present Simple steht kein be: I go.'),
    A('Wie sagst du „Ich stehe um sieben auf“?', ['I get up at seven.', 'I stand up at seven.', 'I wake up me at seven.', 'I am get up at seven.'], 0, 'get up = aufstehen.'),
    A('Was bedeutet „a lot of“?', ['viel, viele', 'ein bisschen', 'kein', 'alle'], 0, 'a lot of = viel, viele.'),
    Z('Ordne zu: Welche Form braucht das Verb?', ['Grundform', 'Verb + s / es'], [['I play', 0], ['she plays', 1], ['they go', 0], ['he goes', 1], ['we watch', 0], ['it watches', 1]], 'Nur he / she / it bekommt -s oder -es.'),
    Z('Ordne zu: s, es oder ies?', ['+ s', '+ es', 'y → ies'], [['play', 0], ['watch', 1], ['study', 2], ['read', 0], ['go', 1], ['fly', 2]], 'play, read → +s; watch, go → +es; study, fly → ies.'),
    L('He ___ up at six. (get)', ['gets'], 'he gets up: +s.', 'Setze die richtige Form ein.'),
    L('She ___ her homework after school. (do)', ['does'], 'do → does (+es).', 'Setze die richtige Form ein.'),
    L('My mum ___ in a shop. (work)', ['works'], 'she works: +s.', 'Setze die richtige Form ein.'),
    L('Tom ___ English at school. (study)', ['studies'], 'study → studies.', 'Setze die richtige Form ein.'),
    L('They ___ breakfast at seven. (have)', ['have'], 'they → Grundform: have.', 'Setze die richtige Form ein.'),
    L('She ___ a lot of friends. (have)', ['has'], 'she has.', 'Setze die richtige Form ein.'),
    K('Klicke alle Verben an, die ein -s brauchen (he / she / it).', 'My sister *plays* football and my brother *watches* TV but I read and my parents work', 'plays und watches gehören zu der dritten Person Einzahl (sister, brother).'),
    K('Klicke alle Wörter an, die zum Tagesablauf gehören.', 'I *get* *up* at seven and I *have* *breakfast* then I go to *school*', 'get up, have breakfast und school gehören zum Tagesablauf.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'goes', 'to', 'school', 'by', 'bus'], 'She goes to school by bus.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'do', 'my', 'homework', 'after', 'lunch'], 'I do my homework after lunch.', true),
    H('My brother gets up at six and has breakfast at half past six.', 'Du hörst einen Satz. Was macht der Bruder um sechs?', ['Er steht auf.', 'Er frühstückt.', 'Er geht zur Schule.', 'Er geht ins Bett.'], 0, 'gets up at six = steht um sechs auf.'),
    H('She watches TV and plays computer games.', 'Du hörst einen Satz. Was macht sie?', ['fernsehen und Computerspiele spielen', 'lesen und schreiben', 'schwimmen und tanzen', 'in der Küche kochen und danach putzen'], 0, 'watches TV = sieht fern, plays computer games = spielt Computerspiele.'),
    D('She goes to school by bus.', ['She goes to school by bus.'], 'She goes to school by bus. = Sie fährt mit dem Bus zur Schule.'),
    D('He plays football on Saturdays.', ['He plays football on Saturdays.'], 'He plays football on Saturdays. = Er spielt samstags Fußball.')
  ]
});
