/* More! 4, Unit 2: Cybercrime on the rise (Verbrechen, Past Perfect, Beschwerden). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u2'), {
  kurz: 'Über Verbrechen und Betrug im Netz sprechen, das Past Perfect (had + Past Participle) verwenden, sich beschweren und darauf reagieren.',
  voraus: ['j2u12', 'en16'],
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
        ['mit after / before', V('After he had read the email, he called the bank.') + ' · ' + V('Before she logged in, she had checked the address.')]
      ])}
      <p>Wenn die Reihenfolge durch <b>after / before / when</b> sowieso klar ist, nimmt man im Alltag oft nur das Past Simple. Das Past Perfect ist aber nötig, wenn du <b>betonen</b> willst, dass etwas schon vorbei war: <i>When I arrived, he had already gone.</i></p>
      <p><b>Wichtig:</b> Das Past Perfect gehört <b>nicht</b> zum Present Perfect. <i>I have lost my key</i> (jetzt habe ich ihn nicht) ≠ <i>I had lost my key</i> (damals, bevor etwas anderes geschah).</p>` },
    { h: 'Cybercrime: Wortschatz und Sicherheit im Netz', html: `
      <p>Betrug im Netz nimmt zu. Mit diesem Wortschatz kannst du darüber sprechen und dich schützen (alle Beispiele erfunden):</p>
      ${tab(['English', 'Deutsch'], [
        [V('crime') + ' · ' + V('criminal') + ' · ' + V('police officer'), 'Verbrechen · Verbrecher/in · Polizist/in'],
        [V('a scam') + ' · ' + V('a fake website') + ' · ' + V('a fake message'), 'ein Betrug · eine gefälschte Website · eine gefälschte Nachricht'],
        [V('password') + ' · ' + V('personal data') + ' · ' + V('to steal') + ' · ' + V('to hack'), 'Passwort · persönliche Daten · stehlen · hacken'],
        [V('to trick someone') + ' · ' + V('to report a crime') + ' · ' + V('to be careful'), 'jemanden täuschen · ein Verbrechen anzeigen · vorsichtig sein']
      ])}
      <p><b>Sicherheitstipps:</b> <i>Never share your password. · Don’t click on strange links. · Use a different password for every account. · Tell an adult if something feels wrong.</i> Eine kleine erfundene Geschichte: <i>Sam had received a message from “his bank”. The message said: “Your account has a problem. Click here!” Sam hadn’t clicked, because his dad had told him about scams. He deleted the message and told his dad.</i></p>` },
    { h: 'Sich beschweren und darauf reagieren', html: `
      <p>Wenn etwas nicht in Ordnung ist, bleibe <b>höflich, aber klar</b>. Mit diesen Sätzen beschwerst du dich und reagierst auf eine Beschwerde:</p>
      ${tab(['Situation', 'Satz'], [
        ['Beschwerde einleiten', V('Excuse me, I’d like to complain.') + ' · ' + V('I’m afraid there’s a problem.')],
        ['Problem nennen', V('The music is too loud.') + ' · ' + V('You haven’t answered my message.')],
        ['Bitten', V('Could you turn it down, please?') + ' · ' + V('Would you mind closing the window?')],
        ['Entschuldigen und lösen', V('I’m really sorry. I didn’t realise.') + ' · ' + V('I’ll do it right away.') + ' · ' + V('It won’t happen again.')]
      ])}
      <p>Kleiner Dialog (erfunden): <i>– Excuse me, could you take off your headphones? The music is really loud. – Oh, sorry! I hadn’t noticed. – Thank you. – No problem. I’ll turn it down.</i></p>
      <p><b>Aussprache (Sounds right):</b> /ɑː/ wie in <i>start, car</i> (lang, offen) und /ʌ/ wie in <i>up, bus</i> (kurz). Sprich nacheinander: ${V('heart')} – ${V('hut')}; ${V('park')} – ${V('puck')}.</p>` }
  ],
  merke: `<ul>
    <li><b>Past Perfect = had + Past Participle</b> (<i>I had finished. She had left.</i>) – für alle Personen gleich.</li>
    <li>Es zeigt, was <b>früher</b> war als etwas anderes in der Vergangenheit: <i>When I arrived, the film had started.</i></li>
    <li>Verneinung <i>hadn’t</i>, Frage <i>Had you …?</i>, Kurzantwort <i>Yes, I had. / No, I hadn’t.</i></li>
    <li>Past Perfect ≠ Present Perfect (<i>have / has</i>)! Present Perfect = Bezug zu jetzt, Past Perfect = Rückblick aus der Vergangenheit.</li>
    <li>Beschweren: <i>I’d like to complain. Could you …, please? I’m sorry, I didn’t realise.</i> Netz: <i>scam, password, personal data</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I has finished my homework before dinner.')}</s> → ${E('I had finished my homework before dinner.')} · <s>${E('When I arrived, the film has started.')}</s> → ${E('When I arrived, the film had started.')} · <s>${E('She had went home.')}</s> → ${E('She had gone home.')} · <s>${E('He had saw the message.')}</s> → ${E('He had seen the message.')} · <s>${E('I had never see it before.')}</s> → ${E('I had never seen it before.')}</p>`,
  eltern: `<ul>
    <li>Das <b>Past Perfect</b> entspricht dem deutschen Plusquamperfekt („ich hatte gemacht“). Es ist im Englischen einfacher als im Deutschen, weil <b>had</b> für alle Personen gleich ist. Wichtig sind die <b>Past Participles</b> (Verbtrainer: Irregular verbs, Past Perfect).</li>
    <li>Das Thema <b>Betrug im Netz</b> eignet sich gut für ein Gespräch zu Hause: Kennt Ihr Kind gefälschte Nachrichten? Weiß es, dass es niemals Passwörter weitergibt? Die Beispiele hier sind erfunden und bewusst harmlos.</li>
    <li>Übung für zwischendurch: Eine Person erzählt zwei Ereignisse, die andere ergänzt mit <i>had</i>: „I was late.“ – „Because you had missed the bus.“</li>
    <li>Die Aussprache-Paare bitte mit 🔊 anhören.</li></ul>`,
  karten: [
    ['crime', 'Verbrechen'], ['criminal', 'Verbrecher/in'], ['police officer', 'Polizist/in'], ['scam', 'Betrug'], ['fake', 'gefälscht'], ['password', 'Passwort'], ['personal data', 'persönliche Daten'],
    ['steal – stole – stolen', 'stehlen'], ['hack', 'hacken'], ['trick someone', 'jemanden täuschen'], ['report a crime', 'ein Verbrechen anzeigen'], ['be careful', 'vorsichtig sein'],
    ['I had finished.', 'Ich war fertig gewesen.'], ['She’d already left.', 'Sie war schon gegangen.'], ['He hadn’t eaten.', 'Er hatte nichts gegessen.'], ['Had you heard the news?', 'Hattest du die Neuigkeit gehört?'],
    ['before', 'bevor, vorher'], ['after', 'nachdem, nach'], ['already', 'schon'], ['I’d like to complain.', 'Ich möchte mich beschweren.'], ['Could you turn it down, please?', 'Könntest du es bitte leiser machen?'],
    ['I’m really sorry.', 'Es tut mir wirklich leid.'], ['I didn’t realise.', 'Das habe ich nicht bemerkt.'], ['It won’t happen again.', 'Es kommt nicht wieder vor.']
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
    A('Was bedeutet „scam“?', ['Betrug', 'Passwort', 'Polizist', 'Programm'], 0, 'scam = Betrug.'),
    A('Was bedeutet „personal data“?', ['persönliche Daten', 'persönliche Meinung', 'Geburtsdatum', 'öffentliche Daten'], 0, 'personal data = persönliche Daten.'),
    A('Was sagst du, wenn du dich beschweren willst?', ['I’d like to complain.', 'I’d like to explain.', 'I’d like to complete.', 'I’d like to complete it.'], 0, 'complain = sich beschweren.'),
    A('Welche Bitte ist höflich?', ['Could you turn it down, please?', 'Turn it down now!', 'You turn it down.', 'Why you don’t turn it down?'], 0, 'Could you …, please?'),
    A('Was sagst du als Entschuldigung, wenn du etwas nicht bemerkt hast?', ['I’m sorry, I didn’t realise.', 'I’m sorry, I didn’t real.', 'I’m glad, I didn’t realise.', 'Sorry, I don’t realise it.'], 0, 'I didn’t realise = Ich habe es nicht bemerkt.'),
    A('Welcher Tipp ist sicher?', ['Never share your password.', 'Share your password with friends.', 'Click on every link.', 'Use one password for everything.'], 0, 'Passwörter bleiben geheim.'),
    Z('Past Perfect oder Present Perfect?', ['Past Perfect (had)', 'Present Perfect (have / has)'], [['I had finished.', 0], ['I have finished.', 1], ['She had left.', 0], ['She has left.', 1], ['They hadn’t eaten.', 0], ['They haven’t eaten.', 1]], 'had = Past Perfect; have / has = Present Perfect.'),
    Z('Regelmäßig oder unregelmäßig?', ['regelmäßig (-ed)', 'unregelmäßig'], [['called', 0], ['gone', 1], ['arrived', 0], ['seen', 1], ['finished', 0], ['stolen', 1]], 'unregelmäßig: gone, seen, stolen.'),
    Z('Was passt zu welchem Bereich?', ['Verbrechen', 'Beschwerde'], [['scam', 0], ['criminal', 0], ['hack', 0], ['I’d like to complain.', 1], ['It won’t happen again.', 1], ['Could you turn it down?', 1]], 'Wortschatz Verbrechen / Beschwerde.'),
    Z('Sicher oder gefährlich?', ['sicher', 'gefährlich'], [['Never share your password.', 0], ['Click on every link.', 1], ['Tell an adult.', 0], ['Give your personal data to strangers.', 1], ['Use different passwords.', 0], ['Answer a fake message.', 1]], 'Sichere Tipps vs. gefährliches Verhalten.'),
    L('When I arrived, the film ___ started. (had)', ['had'], 'had + started.', 'Setze had oder hadn’t ein.'),
    L('She ___ already left when I called.', ['had'], 'had left.', 'Setze had ein.'),
    L('We ___ seen the message. (hadn’t: nicht)', ['hadn’t', 'had not'], 'hadn’t seen.', 'Setze die verneinte Form ein.'),
    L('___ you heard the news? – No, I hadn’t.', ['Had'], 'Had you …?', 'Setze had oder have ein.'),
    L('He had ___ his homework before dinner. (finish)', ['finished'], 'finish → finished.', 'Setze das Past Participle ein.'),
    L('They had ___ home. (go)', ['gone'], 'go – gone.', 'Setze das Past Participle ein.'),
    L('I had never ___ such a big fish. (see)', ['seen'], 'see – seen.', 'Setze das Past Participle ein.'),
    L('Someone had ___ her password. (steal)', ['stolen'], 'steal – stolen.', 'Setze das Past Participle ein.'),
    L('She was sad because she had ___ her phone. (lose)', ['lost'], 'lose – lost.', 'Setze das Past Participle ein.'),
    L('I had ___ my breakfast before school. (eat)', ['eaten'], 'eat – eaten.', 'Setze das Past Participle ein.'),
    L('A ___ is a trick to steal money online.', ['scam'], 'scam = Betrug.', 'Setze das fehlende Wort ein.'),
    L('Never share your ___ with anyone. (Passwort)', ['password'], 'password = Passwort.', 'Setze das fehlende Wort ein.'),
    L('Excuse me, I’d like to ___. (sich beschweren)', ['complain'], 'complain = sich beschweren.', 'Setze das fehlende Wort ein.'),
    L('It won’t happen ___. (wieder)', ['again'], 'again = wieder.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Formen des Past Perfect an.', 'When I arrived they *had* *left* and she *had* *finished* her homework', 'had left, had finished.'),
    K('Klicke alle Wörter an, die zu Betrug im Netz passen.', 'The *scam* started with a *fake* *message* about a *password*', 'scam, fake, message, password.'),
    K('Klicke alle Past Participles an.', 'He had *gone* home and she had *seen* the film and they had *eaten* dinner', 'gone, seen, eaten.'),
    K('Klicke alle höflichen Wörter an.', '*Could* you turn it down *please* and *thank* you', 'Could, please, thank.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'had', 'finished', 'my', 'homework'], 'I had finished my homework.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'had', 'already', 'left', 'the', 'house'], 'She had already left the house.', true),
    S('Ordne die Wörter zu einer Frage.', ['Had', 'you', 'heard', 'the', 'news'], 'Had you heard the news?', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'hadn’t', 'seen', 'the', 'message'], 'He hadn’t seen the message.', true),
    H('When I got to the station, the train had left.', 'Was war zuerst?', ['Der Zug fuhr ab.', 'Die Person kam an.', 'Es begann zu regnen.', 'Die Person kaufte ein Ticket.'], 0, 'had left = zuerst.'),
    H('Sam hadn’t clicked on the link, because his dad had told him about scams.', 'Warum klickte Sam nicht?', ['Sein Vater hatte ihn gewarnt.', 'Der Computer war kaputt.', 'Er hatte keine Zeit.', 'Der Link war zu lang.'], 0, 'his dad had told him.'),
    H('Excuse me, could you turn it down, please? The music is too loud. – Oh, sorry! I hadn’t noticed.', 'Worüber beschwert sich die Person?', ['über laute Musik', 'über schlechtes Essen', 'über eine Verspätung', 'über ein kaputtes Handy'], 0, 'too loud.'),
    D('When I arrived, the film had started.', ['When I arrived, the film had started.', 'When I arrived the film had started'], 'Als ich ankam, hatte der Film begonnen.'),
    D('She had already left.', ['She had already left.', 'She’d already left.'], 'Sie war schon gegangen.'),
    D('I’d like to complain.', ['I’d like to complain.', 'I would like to complain.'], 'Ich möchte mich beschweren.')
  ]
});
