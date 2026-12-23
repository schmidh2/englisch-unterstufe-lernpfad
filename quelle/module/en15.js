/* Yesterday (Past Simple regelmäßig, Aussprache von -ed, and / but / because). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en15'), {
  inhalt: [
    { h: 'Das Past Simple: Was geschah?', html: `
      <p>Mit dem <b>Past Simple</b> erzählst du von etwas, das <b>abgeschlossen</b> ist, mit einer Zeitangabe wie <i>yesterday, last week, in 2024, two days ago</i>. Bei <b>regelmäßigen Verben</b> hängst du <b>-ed</b> an – für <b>alle</b> Personen gleich, es gibt kein -s mehr!</p>
      ${tab(['Gegenwart', 'Vergangenheit', 'Beispiel'], [
        [E('I play'), E('I played'), V('I played football yesterday.')], [E('she watches'), E('she watched'), V('She watched a film last night.')], [E('we visit'), E('we visited'), V('We visited our grandma on Sunday.')],
        [E('they walk'), E('they walked'), V('They walked to school.')]
      ])}` },
    { h: 'Die Schreibung von -ed', html: `
      ${tab(['Regel', 'Beispiel'], [
        ['meistens <b>+ ed</b>', V('play → played') + ' · ' + V('walk → walked') + ' · ' + V('watch → watched')],
        ['Verb endet auf <b>e</b>: nur <b>+ d</b>', V('like → liked') + ' · ' + V('dance → danced') + ' · ' + V('live → lived')],
        ['Konsonant + <b>y</b>: <b>y → ied</b>', V('study → studied') + ' · ' + V('try → tried') + ' (aber: play → played)'],
        ['kurzer Vokal + ein Konsonant: <b>Konsonant doppelt</b>', V('stop → stopped') + ' · ' + V('plan → planned')]
      ])}` },
    { h: 'Aussprache von -ed', html: `
      <p>Das <b>-ed</b> spricht man auf drei Arten. Du musst die Regel nicht lernen, aber hör zu und sprich nach:</p>
      ${tab(['Klingt wie', 'Beispiele'], [
        ['„t“ (nach p, k, s, ch, sh)', V('walked') + ' · ' + V('watched') + ' · ' + V('stopped') + ' · ' + V('washed')],
        ['„d“ (nach den meisten anderen Lauten)', V('played') + ' · ' + V('lived') + ' · ' + V('opened') + ' · ' + V('cleaned')],
        ['„id“ (nach t und d)', V('wanted') + ' · ' + V('needed') + ' · ' + V('visited') + ' · ' + V('started')]
      ])}` },
    { h: 'and, but, because', html: `
      <p>Mit <b>Bindewörtern</b> verbindest du Sätze zu einem kleinen Text:</p>
      ${tab(['Wort', 'Funktion', 'Beispiel'], [
        [E('and'), 'und', V('I cleaned my room and I did my homework.')], [E('but'), 'aber', V('I wanted to play, but it rained.')], [E('because'), 'weil', V('I stayed at home because I was ill.')]
      ])}
      <p>Eine kleine Geschichte (erfunden): <i>Yesterday I visited my cousin. We played games and we watched a film. Then it started to rain, but we stayed inside because it was cold.</i></p>` }
  ],
  merke: `<ul>
    <li>Past Simple regelmäßig: <b>Verb + ed</b>, für <b>alle</b> Personen gleich. Mit Zeitangabe: <i>yesterday, last week, ago</i>.</li>
    <li>Schreibung: <b>like → liked</b>, <b>study → studied</b>, <b>stop → stopped</b>, sonst <b>+ ed</b>.</li>
    <li>-ed klingt „t“, „d“ oder „id“: <i>walked, played, wanted</i>.</li>
    <li><b>and</b> (und), <b>but</b> (aber), <b>because</b> (weil).</li></ul>`,
  fehler: `<p>Typisch: <s>${E('Yesterday I play football.')}</s> → ${E('Yesterday I played football.')} · <s>${E('She playeds.')}</s> / <s>${E('She plays yesterday.')}</s> → ${E('She played.')} · <s>${E('I studyed.')}</s> → ${E('I studied.')} · <s>${E('I stoped.')}</s> → ${E('I stopped.')} · <s>${E('I was play football.')}</s> → ${E('I played football.')}</p>`,
  eltern: `<ul>
    <li>Das Past Simple ist am Anfang leicht, weil es keine Personenformen gibt: überall <i>-ed</i>. Die Falle sind die Schreibung (<i>studied, stopped</i>) und die unregelmäßigen Verben im nächsten Kapitel.</li>
    <li>Ein schönes Abendritual: Das Kind erzählt in drei Sätzen, was es heute gemacht hat (<i>Today I played football. I visited my friend. I helped my mum.</i>).</li>
    <li>Die Aussprache von -ed ist im Deutschen ungewohnt. Hören Sie mit dem 🔊-Knopf gemeinsam hin; das Kind soll nicht ein „-ed“ mit „e“ sprechen, wo ein „t“ steht.</li></ul>`,
  karten: [
    ['yesterday', 'gestern'], ['last week', 'letzte Woche'], ['two days ago', 'vor zwei Tagen'], ['I played football.', 'Ich habe Fußball gespielt.'], ['She watched a film.', 'Sie hat einen Film gesehen.'],
    ['We visited our grandma.', 'Wir haben unsere Oma besucht.'], ['I studied for the test.', 'Ich habe für den Test gelernt.'], ['He stopped the bus.', 'Er hat den Bus angehalten.'], ['and · but · because', 'und · aber · weil'],
    ['I stayed at home because I was ill.', 'Ich blieb zu Hause, weil ich krank war.'], ['I cleaned my room.', 'Ich habe mein Zimmer aufgeräumt.'], ['They helped me.', 'Sie haben mir geholfen.']
  ],
  pool: [
    A('Wie heißt „walk“ im Past Simple?', ['walked', 'walkd', 'walking', 'walks'], 0, 'walk + ed.'),
    A('Wie heißt „like“ im Past Simple?', ['liked', 'likeed', 'liking', 'likd'], 0, 'Verb endet auf e: nur +d.'),
    A('Wie heißt „study“ im Past Simple?', ['studied', 'studyed', 'studed', 'studying'], 0, 'Konsonant + y → ied.'),
    A('Wie heißt „stop“ im Past Simple?', ['stopped', 'stoped', 'stopt', 'stoping'], 0, 'Kurzer Vokal + ein Konsonant: p doppelt.'),
    A('Welcher Satz ist richtig?', ['She watched TV yesterday.', 'She watcheded TV yesterday.', 'She watches TV yesterday.', 'She did watched TV yesterday.'], 0, 'yesterday → Past Simple: watched.'),
    A('Welches Wort bedeutet „weil“?', ['because', 'but', 'and', 'so'], 0, 'because = weil.'),
    A('Wie klingt das -ed in „wanted“?', ['„id“', '„t“', '„d“', 'gar nicht'], 0, 'Nach t und d spricht man „id“.'),
    A('Wie klingt das -ed in „walked“?', ['„t“', '„id“', '„d“', '„ed“'], 0, 'Nach k spricht man „t“.'),
    Z('Ordne zu: Wie wird -ed gesprochen?', ['„t“', '„d“', '„id“'], [['walked', 0], ['played', 1], ['wanted', 2], ['washed', 0], ['opened', 1], ['needed', 2]], 'walked, washed → t; played, opened → d; wanted, needed → id.'),
    Z('Ordne zu: Wie wird das Past Simple geschrieben?', ['+ ed', '+ d', 'y → ied', 'Konsonant doppelt'], [['play', 0], ['dance', 1], ['study', 2], ['stop', 3], ['walk', 0], ['live', 1]], 'play, walk → +ed; dance, live → +d; study → ied; stop → stopped.'),
    L('Yesterday I ___ football. (play)', ['played'], 'play + ed.', 'Schreibe das Verb im Past Simple.'),
    L('She ___ her room last night. (clean)', ['cleaned'], 'clean + ed.', 'Schreibe das Verb im Past Simple.'),
    L('We ___ to the lake. (walk)', ['walked'], 'walk + ed.', 'Schreibe das Verb im Past Simple.'),
    L('He ___ a lot for the test. (study)', ['studied'], 'study → studied.', 'Schreibe das Verb im Past Simple.'),
    L('They ___ at the bus stop. (stop)', ['stopped'], 'stop → stopped.', 'Schreibe das Verb im Past Simple.'),
    L('I stayed at home ___ I was ill. (weil)', ['because'], 'because = weil.', 'Setze das Bindewort ein.'),
    L('I wanted to go out, ___ it rained. (aber)', ['but'], 'but = aber.', 'Setze das Bindewort ein.'),
    K('Klicke alle Verben im Past Simple an.', 'Yesterday I *played* games and my brother *watched* TV and we *visited* our friends', 'played, watched, visited stehen im Past Simple.'),
    K('Klicke alle Zeitangaben für die Vergangenheit an.', '*Yesterday* we went home and *last* *week* we stayed in because it rained *two* *days* *ago*', 'yesterday, last week, two days ago zeigen die Vergangenheit.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'visited', 'her', 'grandma', 'last', 'week'], 'She visited her grandma last week.', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'played', 'games', 'and', 'watched', 'TV'], 'We played games and watched TV.', true),
    H('Yesterday I cleaned my room and played football.', 'Du hörst einen Satz. Was hat die Person zuerst gemacht?', ['das Zimmer aufgeräumt', 'Fußball gespielt', 'ferngesehen', 'Hausübung gemacht'], 0, 'cleaned my room = Zimmer aufgeräumt.'),
    H('I wanted to play but it rained.', 'Du hörst einen Satz. Was passierte?', ['Es regnete, deshalb konnte er nicht spielen.', 'Er spielte draußen, obwohl es stark regnete.', 'Er blieb im Bett.', 'Er ging einkaufen.'], 0, 'wanted to play = wollte spielen, but it rained = aber es regnete.'),
    D('We watched a film yesterday.', ['We watched a film yesterday.'], 'We watched a film yesterday. = Wir haben gestern einen Film gesehen.'),
    D('I studied for the test.', ['I studied for the test.'], 'I studied for the test. = Ich habe für den Test gelernt.')
  ]
});
