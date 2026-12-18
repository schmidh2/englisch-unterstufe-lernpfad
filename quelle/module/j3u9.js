/* More! 3, Unit 9: My world (be allowed to, let, Freizeit von Jugendlichen, Gruppendiskussion, Bericht). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u9'), {
  kurz: 'Über Erlaubnisse, Regeln und Freizeit sprechen, be allowed to und let verwenden, in einer Gruppe diskutieren und einen kurzen Bericht schreiben.',
  voraus: ['en11', 'en17', 'j3u5'],
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'Z3', 'S3a', 'S3b', 'M', 'K'],
  inhalt: [
    { h: 'be allowed to: Was ist erlaubt?', html: `
      <p>Mit <b>be allowed to + Grundform</b> sagst du, was <b>erlaubt</b> ist. <i>am / is / are</i> ändert sich mit der Person:</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('I’m allowed to stay up until ten.') + '<br>' + V('She’s allowed to use her phone.'), 'Ich darf bis zehn aufbleiben. Sie darf ihr Handy benutzen.'],
        ['Verneinung', V('We aren’t allowed to run in the corridor.') + '<br>' + V('He isn’t allowed to play games.'), 'Wir dürfen am Gang nicht laufen. Er darf keine Spiele spielen.'],
        ['Frage', V('Are you allowed to go out alone?') + '<br>' + V('Is she allowed to have a pet?'), 'Darfst du allein ausgehen? Darf sie ein Haustier haben?'],
        ['Kurzantwort', V('Yes, I am. / No, I’m not.') + '<br>' + V('Yes, she is. / No, she isn’t.'), 'Ja. / Nein.']
      ])}
      <p>Für die Vergangenheit: <i>was / were allowed to</i> (<i>When I was ten, I wasn’t allowed to use social media.</i>). Du kannst auch <b>can / can’t</b> verwenden: <i>I can stay up late on Fridays. I can’t use my phone at night.</i> <b>must</b> (muss) und <b>mustn’t</b> (darf nicht): <i>You mustn’t cheat.</i> – nicht verwechseln mit <i>don’t have to</i> (musst nicht): <i>You don’t have to come.</i></p>` },
    { h: 'let und make: jemanden etwas tun lassen', html: `
      <p>Mit <b>let</b> + Person + <b>Grundform</b> (ohne <i>to</i>!) sagst du, dass jemand etwas <b>erlaubt</b>: <i>My parents let me stay up late.</i> (Meine Eltern erlauben es mir.) Mit <b>make</b> + Person + Grundform sagst du, dass jemand etwas <b>erzwingt</b>: <i>My teacher makes us do homework.</i> (… zwingt uns, …)</p>
      ${tab(['Muster', 'Beispiel'], [
        ['<b>let</b> + Person + Grundform', V('My dad lets me play games on Saturdays.') + ' · ' + V('They don’t let us leave early.')],
        ['<b>make</b> + Person + Grundform', V('My teacher makes us tidy up.') + ' · ' + V('The film made me cry.')],
        ['<b>be allowed to</b> + Grundform', V('I’m allowed to play games on Saturdays.')],
        ['<b>don’t have to</b> (nicht nötig)', V('You don’t have to wear a uniform.')]
      ])}
      <p><b>Wichtig:</b> Bei <i>let / make</i> steht <b>kein to</b> (<s>let me to go</s> → <i>let me go</i>), bei <i>be allowed to</i> schon. Das Passiv von <i>let</i> gibt es nicht: Man sagt <i>be allowed to</i>.</p>` },
    { h: 'Freizeit und Regeln im Alltag', html: `
      <p>Jugendliche haben Hobbys und Regeln zu Hause, in der Schule und im Verein:</p>
      ${tab(['English', 'Deutsch'], [
        [V('hobby') + ' · ' + V('free time') + ' · ' + V('to hang out with friends') + ' · ' + V('to go shopping') + ' · ' + V('to play video games'), 'Hobby · Freizeit · mit Freunden abhängen · einkaufen gehen · Videospiele spielen'],
        [V('social media') + ' · ' + V('screen time') + ' · ' + V('to chat') + ' · ' + V('to post') + ' · ' + V('to follow'), 'soziale Medien · Bildschirmzeit · chatten · posten · folgen'],
        [V('rule') + ' · ' + V('curfew') + ' · ' + V('pocket money') + ' · ' + V('chores') + ' · ' + V('permission') + ' · ' + V('to forbid'), 'Regel · Ausgangssperre · Taschengeld · Hausarbeit · Erlaubnis · verbieten'],
        [V('sleepover') + ' · ' + V('party') + ' · ' + V('youth club') + ' · ' + V('sports club') + ' · ' + V('scout group'), 'Übernachtungsparty · Party · Jugendclub · Sportverein · Pfadfindergruppe']
      ])}
      <p>Um Erlaubnis zu bitten: ${V('Can I …?')} · ${V('Could I …?')} · ${V('May I …?')} · ${V('Is it OK if I …?')} · ${V('Would you mind if I …?')} Antworten: ${V('Of course.')} · ${V('Yes, that’s fine.')} · ${V('I’m afraid not.')} · ${V('Sorry, you can’t.')}</p>` },
    { h: 'Gruppendiskussion und Bericht', html: `
      <p>In einer <b>Gruppendiskussion</b> tauscht ihr Meinungen aus. Wichtig: <b>zuhören</b>, <b>begründen</b>, <b>höflich widersprechen</b>, am Ende eine <b>Zusammenfassung</b>.</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Beginnen', V('Let’s start with …') + ' · ' + V('What do you think about …?')],
        ['Meinung', V('I think … because …') + ' · ' + V('From my point of view, …')],
        ['Zustimmen / Widersprechen', V('I agree with you.') + ' · ' + V('I see what you mean, but …') + ' · ' + V('I’m not sure about that.')],
        ['Zusammenfassen', V('To sum up, …') + ' · ' + V('So, we all think that …') + ' · ' + V('We couldn’t agree on …')]
      ])}
      <p>Dann schreibst du einen <b>kurzen Bericht</b> (report) über das Ergebnis: <i>Our group talked about rules for phones at school. Three of us think that students should be allowed to use phones at break, but not in class. One student thinks that phones should be forbidden completely. We all agree that teachers shouldn’t make students hand in their phones. To sum up, most of us think a clear set of rules is better than a ban.</i> (erfunden)</p>` }
  ],
  merke: `<ul>
    <li><b>be allowed to + Grundform</b> = dürfen (<i>I’m allowed to …, we aren’t allowed to …</i>); Vergangenheit: <i>was / were allowed to</i>.</li>
    <li><b>let + Person + Grundform</b> (ohne to) = erlauben · <b>make + Person + Grundform</b> = zwingen.</li>
    <li><b>mustn’t</b> = darf nicht · <b>don’t have to</b> = muss nicht.</li>
    <li>Um Erlaubnis bitten: <i>Can I …? Could I …? May I …? Is it OK if I …?</i></li>
    <li>Diskussion: Meinung + Begründung, höflich widersprechen, am Ende <i>To sum up, …</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('My parents let me to stay up.')}</s> → ${E('My parents let me stay up.')} · <s>${E('I’m allowed stay up late.')}</s> → ${E('I’m allowed to stay up late.')} · <s>${E('She is allowed to goes out.')}</s> → ${E('She is allowed to go out.')} · <s>${E('You mustn’t come.')}</s> (wenn „nicht nötig“) → ${E('You don’t have to come.')} · <s>${E('The film made me to cry.')}</s> → ${E('The film made me cry.')}</p>`,
  eltern: `<ul>
    <li>Wichtig ist die Unterscheidung <b>mustn’t</b> (darf nicht) und <b>don’t have to</b> (muss nicht), die im Deutschen leicht verwechselt wird.</li>
    <li>Bei <b>let</b> und <b>make</b> steht die Grundform <b>ohne to</b>: <i>My parents let me play.</i> Bei <i>be allowed to</i> steht <b>to</b>.</li>
    <li>Das Thema „Regeln zu Hause“ lässt sich gut auf Englisch besprechen: „What are you allowed to do at home? What aren’t you allowed to do?“ Geben Sie Ihrem Kind Raum, eigene Meinungen zu begründen.</li>
    <li>Die Diskussion und der Bericht im Kapitel sind erfunden. Bitte besprechen Sie Handy- und Medienregeln altersgerecht in der Familie.</li></ul>`,
  karten: [
    ['allowed to', 'dürfen'], ['let someone do', 'jemandem erlauben'], ['make someone do', 'jemanden zwingen'], ['must · mustn’t', 'muss · darf nicht'], ['don’t have to', 'muss nicht'], ['permission', 'Erlaubnis'],
    ['forbid', 'verbieten'], ['rule', 'Regel'], ['curfew', 'Ausgangssperre'], ['pocket money', 'Taschengeld'], ['chores', 'Hausarbeit'], ['screen time', 'Bildschirmzeit'], ['social media', 'soziale Medien'],
    ['hang out with friends', 'mit Freunden abhängen'], ['sleepover', 'Übernachtungsparty'], ['youth club', 'Jugendclub'], ['Can I …?', 'Darf ich …?'], ['May I …?', 'Darf ich …? (höflich)'], ['Is it OK if I …?', 'Ist es okay, wenn ich …?'],
    ['I’m afraid not.', 'Leider nicht.'], ['To sum up, …', 'Zusammenfassend …'], ['I see what you mean, but …', 'Ich verstehe, was du meinst, aber …'], ['From my point of view, …', 'Aus meiner Sicht …'], ['ban', 'Verbot']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['I’m allowed to stay up until ten.', 'I’m allowed stay up until ten.', 'I allowed to stay up until ten.', 'I’m allow to stay up until ten.'], 0, 'be allowed to.'),
    A('Welcher Satz ist richtig?', ['My parents let me stay up late.', 'My parents let me to stay up late.', 'My parents let me staying up late.', 'My parents let to me stay up late.'], 0, 'let + Grundform ohne to.'),
    A('Welcher Satz ist richtig?', ['The film made me cry.', 'The film made me to cry.', 'The film made me crying.', 'The film made to me cry.'], 0, 'make + Grundform.'),
    A('Wie sagst du „Wir dürfen nicht laufen“?', ['We aren’t allowed to run.', 'We aren’t allowed run.', 'We not allowed to run.', 'We don’t allowed to run.'], 0, 'aren’t allowed to.'),
    A('Wie fragst du „Darfst du allein ausgehen?“', ['Are you allowed to go out alone?', 'Do you allowed to go out alone?', 'Are you allow to go out alone?', 'Allowed you to go out alone?'], 0, 'Are you allowed to …?'),
    A('Was bedeutet „You mustn’t cheat“?', ['Du darfst nicht schummeln.', 'Du musst nicht schummeln.', 'Du solltest schummeln.', 'Du kannst schummeln.'], 0, 'mustn’t = darf nicht.'),
    A('Was bedeutet „You don’t have to come“?', ['Du musst nicht kommen.', 'Du darfst nicht kommen.', 'Du sollst nicht kommen.', 'Du kannst nicht kommen.'], 0, 'don’t have to = muss nicht.'),
    A('Wie bittest du höflich um Erlaubnis?', ['May I leave the room?', 'I leave the room now.', 'Leave the room.', 'You must let me leave.'], 0, 'May I …?'),
    A('Welche Antwort verweigert höflich?', ['I’m afraid not.', 'Of course.', 'Yes, that’s fine.', 'Sure, go ahead.'], 0, 'Absage.'),
    A('Was bedeutet „curfew“?', ['Ausgangssperre', 'Taschengeld', 'Erlaubnis', 'Hausarbeit'], 0, 'curfew.'),
    A('Was bedeutet „chores“?', ['Hausarbeit', 'Hausaufgaben', 'Hobbys', 'Regeln'], 0, 'chores.'),
    A('Was bedeutet „To sum up“?', ['Zusammenfassend', 'Außerdem', 'Zum Beispiel', 'Erstens'], 0, 'To sum up = zusammenfassend.'),
    A('Wie widersprichst du höflich?', ['I see what you mean, but …', 'You are wrong.', 'That’s stupid.', 'No way.'], 0, 'höflich.'),
    A('Wie sagst du „Er darf keine Spiele spielen“?', ['He isn’t allowed to play games.', 'He isn’t allow to play games.', 'He doesn’t allowed to play games.', 'He not allowed play games.'], 0, 'isn’t allowed to.'),
    A('Was gehört in einen Bericht über eine Gruppendiskussion?', ['das Ergebnis und die Meinungen', 'ein Rezept', 'eine Wegbeschreibung', 'ein Gedicht'], 0, 'Ergebnisse.'),
    Z('be allowed to, let oder make?', ['be allowed to', 'let', 'make'], [['I ___ stay up late.', 0], ['My mum ___ me stay up late.', 1], ['The teacher ___ us tidy up.', 2], ['We ___ play games.', 0], ['Dad ___ me use the phone.', 1], ['The film ___ me laugh.', 2]], 'Muster.'),
    Z('mustn’t oder don’t have to?', ['mustn’t (verboten)', 'don’t have to (nicht nötig)'], [['You ___ cheat.', 0], ['You ___ bring a pen. We have some.', 1], ['You ___ run in the corridor.', 0], ['You ___ pay. It’s free.', 1]], 'Verbot / nicht nötig.'),
    Z('Erlaubnis: Bitte oder Antwort?', ['Bitte', 'Antwort'], [['May I leave?', 0], ['Can I go out?', 0], ['Of course.', 1], ['I’m afraid not.', 1]], 'Bitte / Antwort.'),
    Z('Regel oder Hobby?', ['Regel', 'Hobby'], [['curfew', 0], ['chores', 0], ['pocket money', 0], ['hang out with friends', 1], ['play video games', 1], ['go shopping', 1]], 'Regeln / Hobbys.'),
    L('I’m ___ to stay up until ten. (allowed)', ['allowed'], 'allowed to.', 'Setze das fehlende Wort ein.'),
    L('We aren’t allowed ___ run. (to)', ['to'], 'allowed to.', 'Setze das fehlende Wort ein.'),
    L('My parents ___ me stay up late. (let)', ['let'], 'let + Grundform.', 'Setze das fehlende Wort ein.'),
    L('My teacher ___ us tidy up. (make)', ['makes'], 'makes us.', 'Setze die Form ein.'),
    L('You ___ cheat in a test. (darfst nicht)', ['mustn’t', 'must not'], 'mustn’t.', 'Setze das fehlende Wort ein.'),
    L('You don’t ___ to come. (haben)', ['have'], 'don’t have to.', 'Setze das fehlende Wort ein.'),
    L('___ I leave the room? (darf, höflich)', ['May', 'Can', 'Could'], 'May I?', 'Setze das fehlende Wort ein.'),
    L('I’m ___ not. (leider)', ['afraid'], 'I’m afraid not.', 'Setze das fehlende Wort ein.'),
    L('She ___ allowed to use her phone last year. (war nicht)', ['wasn’t', 'was not'], 'wasn’t allowed to.', 'Setze das fehlende Wort ein.'),
    L('To ___ up, most of us think rules are good. (zusammenfassen)', ['sum'], 'To sum up.', 'Setze das fehlende Wort ein.'),
    L('I see what you ___, but I disagree. (meinen)', ['mean'], 'I see what you mean.', 'Setze das fehlende Wort ein.'),
    L('He is ___ allowed to have a pet. (not)', ['not'], 'is not allowed.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Wörter an, die Erlaubnis zeigen.', 'I’m *allowed* to go out and my parents *let* me stay up and I *can* use my phone', 'allowed, let, can.'),
    K('Klicke alle Verbote an.', 'You *mustn’t* cheat and we *aren’t* *allowed* to run and phones are *forbidden*', 'mustn’t, aren’t allowed, forbidden.'),
    K('Klicke alle Freizeitwörter an.', 'In my *free* *time* I *hang* *out* with friends or go *shopping* or play *video* *games*', 'free time, hang out, shopping, video games.'),
    K('Klicke alle Wörter an, die eine Zusammenfassung einleiten.', '*To* *sum* *up* most of us agree and *so* we think a clear set of rules is better', 'To sum up, so.'),
    S('Ordne die Wörter zu einem Satz.', ['I’m', 'allowed', 'to', 'stay', 'up', 'until', 'ten'], 'I’m allowed to stay up until ten.', true),
    S('Ordne die Wörter zu einem Satz.', ['My', 'parents', 'let', 'me', 'play', 'games', 'on', 'Saturdays'], 'My parents let me play games on Saturdays.', true),
    S('Ordne die Wörter zu einer Frage.', ['Are', 'you', 'allowed', 'to', 'go', 'out', 'alone'], 'Are you allowed to go out alone?', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'aren’t', 'allowed', 'to', 'run', 'in', 'the', 'corridor'], 'We aren’t allowed to run in the corridor.', true),
    H('I’m allowed to stay up until ten on Fridays. My mum lets me watch a film. But I’m not allowed to use my phone at night.', 'Was ist nachts nicht erlaubt?', ['das Handy', 'ein Film', 'Spielen', 'Essen'], 0, 'phone at night.'),
    H('May I leave the room, please? – I’m afraid not. The test hasn’t finished yet.', 'Warum darf die Person nicht gehen?', ['Der Test ist noch nicht zu Ende.', 'Es ist zu spät.', 'Der Lehrer ist krank.', 'Es regnet.'], 0, 'test not finished.'),
    H('Our group talked about phones at school. Three of us think students should be allowed to use phones at break, but not in class.', 'Wann dürfen Handys nach Meinung der meisten benutzt werden?', ['in der Pause', 'im Unterricht', 'in der Nacht', 'nie'], 0, 'at break.'),
    D('I’m allowed to stay up until ten.', ['I’m allowed to stay up until ten.', 'I am allowed to stay up until ten.'], 'Ich darf bis zehn aufbleiben.'),
    D('My parents let me play games.', ['My parents let me play games.'], 'Meine Eltern erlauben mir, Spiele zu spielen.'),
    D('May I leave the room, please?', ['May I leave the room, please?', 'May I leave the room please?'], 'Darf ich bitte den Raum verlassen?')
  ]
});
