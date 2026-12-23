/* Past Perfect, eine verpatzte Überraschung, Missverständnisse klären. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u2'), {
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'S4a', 'S4c', 'M'],
  inhalt: [
    { h: 'Past Perfect: Was war schon passiert, bevor etwas anderes geschah?', html: `
      <p>Das <b>Past Perfect</b> ist die <b>Vorvergangenheit</b>. Du brauchst es, wenn du in einer Geschichte zwei Dinge erzählst und eines <b>früher</b> war als das andere. Du bildest es mit <b>had</b> und dem <b>Past Participle</b> (3. Form): <i>When I arrived, the film had started.</i> (Zuerst fing der Film an, dann kam ich.)</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('I had finished my homework.') + '<br>' + V('She’d already left.'), 'Ich hatte meine Hausübung fertig. Sie war schon gegangen.'],
        ['Verneinung', V('We hadn’t seen the message.') + '<br>' + V('He hadn’t eaten.'), 'Wir hatten die Nachricht nicht gesehen. Er hatte nichts gegessen.'],
        ['Frage', V('Had you heard the news?') + '<br>' + V('What had happened?'), 'Hattest du die Neuigkeit gehört? Was war passiert?'],
        ['Kurzantwort', V('Yes, I had. / No, I hadn’t.'), 'Ja. / Nein.']
      ])}
      <p><b>had</b> bleibt für alle Personen gleich (<i>I had, he had, they had</i>). Die Kurzform ist <b>’d</b>: <i>I’d finished</i> (aber Achtung: <i>I’d</i> kann auch <i>I would</i> sein; hier erkennst du <i>had</i> am Past Participle). Die Past Participles kennst du aus dem Verbtrainer („Irregular verbs“): <i>go – went – gone, see – saw – seen, eat – ate – eaten</i>.</p>` },
    { h: 'Past Perfect und Past Simple zusammen erzählen', html: `
      <p>In einer Geschichte stehen beide Zeiten nebeneinander: Das <b>Past Simple</b> erzählt die Haupthandlung in der richtigen Reihenfolge, das <b>Past Perfect</b> blickt <b>zurück</b> auf das, was vorher war.</p>
      ${tab(['Zeitlinie', 'Satz'], [
        ['zuerst ① → dann ②', V('When I got to the station, the train had left.') + ' (① Zug fährt ab, ② ich komme an)'],
        ['Grund für etwas', V('She was sad because she had lost her phone.')],
        ['mit already / just / never', V('I had never seen so much snow.') + ' · ' + V('He had just closed the app.')],
        ['mit after / before', V('After he had read the note, he called his sister.') + ' · ' + V('She had checked the address before she left.')]
      ])}
      <p>Wenn die Reihenfolge durch <b>after / before / when</b> sowieso klar ist, nimmt man im Alltag oft nur das Past Simple. Das Past Perfect ist aber nötig, wenn du <b>betonen</b> willst, dass etwas schon vorbei war: <i>When I arrived, he had already gone.</i></p>
      <p><b>Wichtig:</b> Das Past Perfect gehört <b>nicht</b> zum Present Perfect. <i>I have lost my key</i> (jetzt habe ich ihn nicht) ≠ <i>I had lost my key</i> (damals, bevor etwas anderes geschah).</p>` },
    { h: 'Die verpatzte Überraschung: Wortschatz und Geschichte', html: `
      <p>Bei einer <b>Überraschungsparty</b> kann viel schiefgehen. Genau dafür brauchst du das Past Perfect: Was war schon passiert, als es losgehen sollte? (Alle Beispiele erfunden.)</p>
      ${tab(['English', 'Deutsch'], [
        [V('surprise party') + ' · ' + V('guest') + ' · ' + V('host'), 'Überraschungsparty · Gast · Gastgeber/in'],
        [V('to keep a secret') + ' · ' + V('to whisper') + ' · ' + V('to pretend'), 'ein Geheimnis bewahren · flüstern · so tun, als ob'],
        [V('to mix up') + ' · ' + V('wrong date') + ' · ' + V('invitation'), 'verwechseln · falsches Datum · Einladung'],
        [V('disappointed') + ' · ' + V('embarrassed') + ' · ' + V('relieved'), 'enttäuscht · verlegen · erleichtert']
      ])}
      <p>Die Geschichte: <i>At six o’clock, twelve guests were hiding in Leyla’s kitchen. Omar had baked a cake, and his sister had blown up fifty balloons. But Leyla didn’t come. At seven, Omar called her. She had gone to her grandma’s house, because nobody had told her to be at home! And there was another problem: Omar had mixed up the dates. Leyla’s birthday had been the day before. In the end, they took the cake to Grandma’s house and had the party there.</i></p>` },
    { h: 'Missverständnisse klären', html: `
      <p>Wenn etwas schiefgelaufen ist, bleibe <b>ruhig und freundlich</b>. Mit diesen Sätzen klärst du ein Missverständnis (<i>misunderstanding</i>):</p>
      ${tab(['Situation', 'Satz'], [
        ['Nachfragen', V('What had you expected?') + ' · ' + V('Did I get that wrong?')],
        ['Erklären', V('Let me explain.') + ' · ' + V('I had thought it was on Friday.')],
        ['Einsehen', V('Oh, now I understand.') + ' · ' + V('It was a misunderstanding.')],
        ['Lösen', V('I’m really sorry. I hadn’t noticed.') + ' · ' + V('Let’s start again.') + ' · ' + V('Next time I’ll ask first.')]
      ])}
      <p>Kleiner Dialog (erfunden): <i>– Where were you yesterday? We had waited for an hour before we left. – Yesterday? I had written “Thursday” in my diary! – Oh no, it was a misunderstanding. – I’m really sorry. Next time I’ll ask first.</i></p>
      <p><b>Aussprache:</b> /ɑː/ wie in <i>start, car</i> (lang, offen) und /ʌ/ wie in <i>up, bus</i> (kurz). Sprich nacheinander: ${V('heart')} – ${V('hut')}; ${V('park')} – ${V('puck')}.</p>` }
  ],
  merke: `<ul>
    <li><b>Past Perfect = had + Past Participle</b> (<i>I had finished. She had left.</i>) – für alle Personen gleich.</li>
    <li>Es zeigt, was <b>früher</b> war als etwas anderes in der Vergangenheit: <i>When I arrived, the film had started.</i></li>
    <li>Verneinung <i>hadn’t</i>, Frage <i>Had you …?</i>, Kurzantwort <i>Yes, I had. / No, I hadn’t.</i></li>
    <li>Past Perfect ≠ Present Perfect (<i>have / has</i>)! Present Perfect = Bezug zu jetzt, Past Perfect = Rückblick aus der Vergangenheit.</li>
    <li>Missverständnisse: <i>Let me explain. I had mixed up the dates. I’m sorry, I hadn’t noticed.</i> Fest: <i>surprise, secret, invitation</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I has finished my homework before dinner.')}</s> → ${E('I had finished my homework before dinner.')} · <s>${E('When I arrived, the film has started.')}</s> → ${E('When I arrived, the film had started.')} · <s>${E('She had went home.')}</s> → ${E('She had gone home.')} · <s>${E('He had saw the message.')}</s> → ${E('He had seen the message.')} · <s>${E('I had never see it before.')}</s> → ${E('I had never seen it before.')}</p>`,
  eltern: `<ul>
    <li>Das <b>Past Perfect</b> entspricht dem deutschen Plusquamperfekt („ich hatte gemacht“). Es ist im Englischen einfacher als im Deutschen, weil <b>had</b> für alle Personen gleich ist. Wichtig sind die <b>Past Participles</b> (Verbtrainer: Irregular verbs, Past Perfect).</li>
    <li>Lassen Sie Ihr Kind von einem Missverständnis erzählen, das gut ausgegangen ist: Was war vorher passiert? Die Party-Geschichte im Kapitel ist erfunden.</li>
    <li>Übung für zwischendurch: Eine Person erzählt zwei Ereignisse, die andere ergänzt mit <i>had</i>: „I was late.“ – „Because you had missed the bus.“</li>
    <li>Die Aussprache-Paare bitte mit 🔊 anhören.</li></ul>`,
  karten: [
    ['surprise party', 'Überraschungsparty'], ['guest', 'Gast'], ['host', 'Gastgeber/in'], ['keep a secret', 'ein Geheimnis bewahren'], ['whisper', 'flüstern'], ['pretend', 'so tun, als ob'], ['mix up', 'verwechseln'],
    ['steal – stole – stolen', 'stehlen'], ['disappointed', 'enttäuscht'], ['embarrassed', 'verlegen'], ['relieved', 'erleichtert'], ['misunderstanding', 'Missverständnis'],
    ['I had finished.', 'Ich war fertig gewesen.'], ['She’d already left.', 'Sie war schon gegangen.'], ['He hadn’t eaten.', 'Er hatte nichts gegessen.'], ['Had you heard the news?', 'Hattest du die Neuigkeit gehört?'],
    ['before', 'bevor, vorher'], ['after', 'nachdem, nach'], ['already', 'schon'], ['Let me explain.', 'Lass es mich erklären.'], ['Did I get that wrong?', 'Habe ich das falsch verstanden?'],
    ['I’m really sorry.', 'Es tut mir wirklich leid.'], ['I hadn’t noticed.', 'Das hatte ich nicht bemerkt.'], ['Next time I’ll ask first.', 'Nächstes Mal frage ich vorher.']
  ],
  pool: [
    A('Wie bildest du das Past Perfect?', ['had + Past Participle', 'have + Past Participle', 'was + -ing', 'did + Grundform'], 0, 'had + Past Participle.'),
    A('Welcher Satz ist richtig?', ['When I arrived, the film had started.', 'When I arrived, the film has started.', 'When I arrived, the film have started.', 'When I arrived, the film was start.'], 0, 'Der Film begann früher: had started.'),
    A('Was bedeutet „She had left“?', ['Sie war gegangen.', 'Sie geht gerade.', 'Sie wird gehen.', 'Sie ging gerade.'], 0, 'Vorvergangenheit: war gegangen.'),
    A('Wie ist das Past Participle von „go“?', ['gone', 'went', 'goed', 'going'], 0, 'go – went – gone.'),
    A('Wie ist das Past Participle von „steal“?', ['stolen', 'stole', 'stealed', 'stealing'], 0, 'steal – stole – stolen.'),
    A('Welcher Satz ist richtig?', ['He hadn’t eaten anything.', 'He haven’t eaten anything.', 'He hadn’t ate anything.', 'He didn’t had eaten anything.'], 0, 'hadn’t + eaten.'),
    A('Wie fragst du „Hattest du die Nachricht gesehen?“', ['Had you seen the message?', 'Have you seen the message?', 'Did you had seen the message?', 'Had you saw the message?'], 0, 'Had + you + seen?'),
    A('Welche Antwort passt? „Had you finished?“', ['No, I hadn’t.', 'No, I haven’t.', 'No, I didn’t had.', 'No, I wasn’t.'], 0, 'Kurzantwort mit had.'),
    A('Welcher Satz zeigt die richtige Reihenfolge? „When I got to the station, the train had left.“ Was war zuerst?', ['Der Zug fuhr ab.', 'Ich kam an.', 'Beides gleichzeitig.', 'Das ist nicht klar.'], 0, 'Past Perfect = früher.'),
    A('Was bedeutet „mix up“?', ['verwechseln', 'aufräumen', 'umrühren und essen', 'aufwachen'], 0, 'mix up = verwechseln.'),
    A('Was bedeutet „embarrassed“?', ['verlegen', 'begeistert', 'umarmt', 'erschöpft'], 0, 'embarrassed = verlegen.'),
    A('Was sagst du, wenn du etwas erklären willst?', ['Let me explain.', 'Let me complain.', 'Let me exclaim.', 'Let me escape.'], 0, 'explain = erklären.'),
    A('Welche Frage ist freundlich, wenn etwas unklar ist?', ['Did I get that wrong?', 'What’s wrong with you?', 'Why are you so slow?', 'Who cares?'], 0, 'Did I get that wrong? = Habe ich das falsch verstanden?'),
    A('Was sagst du als Entschuldigung, wenn du etwas nicht bemerkt hattest?', ['I’m sorry, I hadn’t noticed.', 'I’m sorry, I hadn’t notice.', 'I’m glad, I hadn’t noticed.', 'Sorry, I hasn’t noticed.'], 0, 'hadn’t + noticed.'),
    A('Was bedeutet „keep a secret“?', ['ein Geheimnis bewahren', 'ein Geheimnis verraten', 'etwas suchen', 'etwas verstecken und vergessen'], 0, 'keep a secret.'),
    Z('Past Perfect oder Present Perfect?', ['Past Perfect (had)', 'Present Perfect (have / has)'], [['I had finished.', 0], ['I have finished.', 1], ['She had left.', 0], ['She has left.', 1], ['They hadn’t eaten.', 0], ['They haven’t eaten.', 1]], 'had = Past Perfect; have / has = Present Perfect.'),
    Z('Regelmäßig oder unregelmäßig?', ['regelmäßig (-ed)', 'unregelmäßig'], [['called', 0], ['gone', 1], ['arrived', 0], ['seen', 1], ['finished', 0], ['stolen', 1]], 'unregelmäßig: gone, seen, stolen.'),
    Z('Was passt zu welchem Bereich?', ['Party', 'Missverständnis klären'], [['guest', 0], ['balloon', 0], ['invitation', 0], ['Let me explain.', 1], ['Did I get that wrong?', 1], ['Next time I’ll ask first.', 1]], 'Wortschatz Party / Missverständnis.'),
    Z('Omar kam um sechs Uhr an. Was war vorher, was danach?', ['vorher', 'danach'], [['He had baked a cake.', 0], ['Then he called Leyla.', 1], ['He had bought balloons.', 0], ['Later they went to Grandma’s house.', 1], ['He had invited the guests.', 0], ['In the end they ate the cake.', 1]], 'Past Perfect = vorher; Past Simple = danach.'),
    L('When I arrived, the film ___ started. (had)', ['had'], 'had + started.', 'Setze had oder hadn’t ein.'),
    L('She ___ already left when I called.', ['had'], 'had left.', 'Setze had ein.'),
    L('We ___ seen the message. (hadn’t: nicht)', ['hadn’t', 'had not'], 'hadn’t seen.', 'Setze die verneinte Form ein.'),
    L('___ you heard the news? – No, I hadn’t.', ['Had'], 'Had you …?', 'Setze had oder have ein.'),
    L('He had ___ his homework before dinner. (finish)', ['finished'], 'finish → finished.', 'Setze das Past Participle ein.'),
    L('They had ___ home. (go)', ['gone'], 'go – gone.', 'Setze das Past Participle ein.'),
    L('I had never ___ such a big fish. (see)', ['seen'], 'see – seen.', 'Setze das Past Participle ein.'),
    L('Someone had ___ the last piece of cake. (steal)', ['stolen'], 'steal – stolen.', 'Setze das Past Participle ein.'),
    L('She was sad because she had ___ her phone. (lose)', ['lost'], 'lose – lost.', 'Setze das Past Participle ein.'),
    L('I had ___ my breakfast before school. (eat)', ['eaten'], 'eat – eaten.', 'Setze das Past Participle ein.'),
    L('Omar had ___ up the dates. (verwechselt)', ['mixed'], 'mix up → mixed up.', 'Setze das Past Participle ein.'),
    L('Can you keep a ___? (Geheimnis)', ['secret'], 'secret = Geheimnis.', 'Setze das fehlende Wort ein.'),
    L('Let me ___ what had happened. (erklären)', ['explain'], 'explain = erklären.', 'Setze das fehlende Wort ein.'),
    L('Let’s start ___. (noch einmal)', ['again'], 'again = noch einmal.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Formen des Past Perfect an.', 'When I arrived they *had* *left* and she *had* *finished* her homework', 'had left, had finished.'),
    K('Klicke alle Wörter an, die zur Party passen.', 'The *guests* had an *invitation* and there were *balloons* and a *cake* in the kitchen', 'guests, invitation, balloons, cake.'),
    K('Klicke alle Past Participles an.', 'He had *gone* home and she had *seen* the film and they had *eaten* dinner', 'gone, seen, eaten.'),
    K('Klicke alle Gefühle an.', 'Omar was *embarrassed* and the guests were *disappointed* but Leyla was *happy*', 'embarrassed, disappointed, happy.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'had', 'finished', 'my', 'homework'], 'I had finished my homework.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'had', 'already', 'left', 'the', 'house'], 'She had already left the house.', true),
    S('Ordne die Wörter zu einer Frage.', ['Had', 'you', 'heard', 'the', 'news'], 'Had you heard the news?', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'hadn’t', 'seen', 'the', 'message'], 'He hadn’t seen the message.', true),
    H('When I got to the station, the train had left.', 'Was war zuerst?', ['Der Zug fuhr ab.', 'Die Person kam an.', 'Es begann zu regnen.', 'Die Person kaufte ein Ticket.'], 0, 'had left = zuerst.'),
    H('Leyla didn’t come, because nobody had told her to be at home.', 'Warum kam Leyla nicht?', ['Niemand hatte ihr Bescheid gesagt.', 'Sie war krank.', 'Sie mochte keine Partys.', 'Der Bus war zu spät.'], 0, 'nobody had told her.'),
    H('Where were you yesterday? – Yesterday? I had written “Thursday” in my diary! – Oh, it was a misunderstanding.', 'Was war das Problem?', ['ein falscher Tag im Kalender', 'eine laute Party', 'ein verlorenes Tagebuch', 'ein kaputtes Handy'], 0, 'der falsche Tag war eingetragen.'),
    D('When I arrived, the film had started.', ['When I arrived, the film had started.', 'When I arrived the film had started'], 'Als ich ankam, hatte der Film begonnen.'),
    D('She had already left.', ['She had already left.', 'She’d already left.'], 'Sie war schon gegangen.'),
    D('Let me explain.', ['Let me explain.'], 'Lass es mich erklären.')
  ]
});
