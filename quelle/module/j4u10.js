/* 1., 2. und 3. Conditional, Schulkiosk, Blog-Kommentar. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u10'), {
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'Z4b', 'S4a', 'S4b', 'S4c', 'M'],
  inhalt: [
    { h: 'Die drei if-Sätze im Überblick', html: `
      <p>Ein <b>Bedingungssatz</b> (conditional) hat zwei Teile: den <b>if-Satz</b> (Bedingung) und den <b>Hauptsatz</b> (Folge). Je nachdem, wie <b>wahrscheinlich</b> oder <b>vergangen</b> die Bedingung ist, brauchst du eine andere Form:</p>
      ${tab(['Typ', 'Bedeutung', 'if-Satz', 'Hauptsatz', 'Beispiel'], [
        ['<b>1st conditional</b>', 'möglich, in der Zukunft', 'Present Simple', 'will + Grundform', V('If it rains, we will stay at home.')],
        ['<b>2nd conditional</b>', 'unwahrscheinlich oder erfunden (jetzt)', 'Past Simple', 'would + Grundform', V('If I had a million euros, I would buy a boat.')],
        ['<b>3rd conditional</b>', 'vorbei, nicht mehr änderbar', 'Past Perfect', 'would have + Past Participle', V('If I had studied, I would have passed the test.')]
      ])}
      <p>Beim <b>3. Conditional</b> redest du über etwas, das <b>nicht passiert ist</b>: Du hast <b>nicht gelernt</b>, und du hast die Prüfung <b>nicht bestanden</b>. Im Deutschen entspricht das „Wenn ich gelernt <b>hätte</b>, <b>hätte</b> ich bestanden.“ Das Komma steht, wenn der <i>if</i>-Satz vorne steht; steht er hinten, kein Komma: <i>I would have passed if I had studied.</i></p>` },
    { h: 'Wiederholung: 1st und 2nd Conditional richtig nutzen', html: `
      <p>Erinnere dich: Im <b>if-Satz</b> steht <b>niemals will / would</b> (in diesem Muster):</p>
      ${tab(['Falsch', 'Richtig'], [
        ['<s>' + E('If it will rain, we will stay.') + '</s>', V('If it rains, we will stay.')],
        ['<s>' + E('If I would have time, I would help.') + '</s>', V('If I had time, I would help.')],
        ['<s>' + E('If she would have asked, I would have helped.') + '</s>', V('If she had asked, I would have helped.')]
      ])}
      <p>Mit <b>were</b> (für alle Personen) klingt das 2. Conditional höflich und formell: <i>If I were you, I would talk to the teacher.</i> (Ratschlag) – statt <i>If I was you</i>. Mit <b>unless</b> („wenn nicht“) sagst du es kurz: <i>Unless you hurry, you will miss the bus.</i> (= If you don’t hurry …).</p>
      <p>Bei <b>Ratschlägen</b> passt oft das 2. Conditional: <i>If I were you, I’d start earlier.</i> Bei <b>Wünschen</b> an die Gegenwart auch: <i>I wish I had more time.</i></p>` },
    { h: 'Der Schulkiosk: planen, rechnen, daraus lernen', html: `
      <p>Die Klasse 4B betreibt (in dieser erfundenen Geschichte) einen <b>Schulkiosk</b>. Wer etwas verkauft, denkt dauernd in <b>if-Sätzen</b>: Was wird sein, was wäre, was wäre gewesen? Die Wörter dazu:</p>
      ${tab(['English', 'Deutsch'], [
        [V('kiosk') + ' · ' + V('customer') + ' · ' + V('price') + ' · ' + V('profit') + ' · ' + V('loss'), 'Kiosk · Kundin, Kunde · Preis · Gewinn · Verlust'],
        [V('to order') + ' · ' + V('to deliver') + ' · ' + V('to run out of') + ' · ' + V('to sell out'), 'bestellen · liefern · ausgehen (nichts mehr haben) · ausverkaufen'],
        [V('to plan ahead') + ' · ' + V('to save money') + ' · ' + V('to waste') + ' · ' + V('to share'), 'vorausplanen · Geld sparen · verschwenden · teilen'],
        [V('queue') + ' · ' + V('shelf') + ' · ' + V('leftovers') + ' · ' + V('opening hours'), 'Warteschlange · Regal · Reste · Öffnungszeiten']
      ])}
      <p>Beim ersten Mal ging einiges schief: <i>On Monday we sold out in ten minutes. If we had ordered more rolls, we would have made more profit. If we had two tables, the queue would be shorter. If it rains tomorrow, more people will come inside, so we’ll need more tea.</i> Alle drei Typen stecken in diesem Absatz: Findest du sie?</p>
      <p>Gefühle dazu: ${V('annoyed')} · ${V('worried')} · ${V('hopeful')} · ${V('proud')} · ${V('surprised')} · ${V('motivated')} (verärgert · besorgt · hoffnungsvoll · stolz · überrascht · motiviert). Mit dem 2. Conditional sagst du, was du <b>tun würdest</b>: <i>If I were in charge, I would change the opening hours.</i></p>` },
    { h: 'Einen Blog-Kommentar schreiben (giving reasons)', html: `
      <p>In einem <b>Kommentar</b> zu einem Blogbeitrag gibst du <b>deine Meinung</b> und begründest sie. Er ist <b>kurz, höflich und klar</b>: Kommentar zum Beitrag, deine Meinung mit Begründung, ein Beispiel, ein Schlusssatz.</p>
      <p>Muster (erfunden, zu einem Beitrag über längere Pausen): <i>Great article! I agree with you that the lunch break is too short, because we often have to eat while we are walking. In my opinion, ten more minutes would help. For example, if the break were longer, the queue at our kiosk wouldn’t be a problem. Thanks for sharing this. What do you think?</i></p>
      ${tab(['Teil', 'Formel'], [
        ['Einstieg', V('Great article!') + ' · ' + V('Thanks for sharing this.') + ' · ' + V('I really enjoyed reading this.')],
        ['Meinung + Grund', V('I agree / disagree because …') + ' · ' + V('In my opinion …, because …')],
        ['Beispiel / Idee', V('For example, if … , … would …') + ' · ' + V('I think we could …')],
        ['Schluss', V('What do you think?') + ' · ' + V('I’d love to hear your ideas.')]
      ])}
      <p>Tipp: Verwende <b>Gründe</b> mit <i>because, so, as a result</i>. Bleibe <b>höflich</b>, auch wenn du nicht einverstanden bist: <i>I see your point, but I think …</i></p>` }
  ],
  merke: `<ul>
    <li><b>1st:</b> If + Present Simple, <b>will</b> + Grundform (<i>If it rains, we will stay.</i>)</li>
    <li><b>2nd:</b> If + Past Simple, <b>would</b> + Grundform (<i>If I had time, I would help.</i>) – <i>If I were you …</i></li>
    <li><b>3rd:</b> If + <b>Past Perfect</b>, <b>would have + Past Participle</b> (<i>If I had studied, I would have passed.</i>)</li>
    <li>Im if-Satz steht <b>kein will / would</b>. <i>unless</i> = if … not.</li>
    <li>Blog-Kommentar: Einstieg – Meinung + Grund – Beispiel – Schluss; höflich bleiben.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('If I would have time, I would help.')}</s> → ${E('If I had time, I would help.')} · <s>${E('If she will come, we will start.')}</s> → ${E('If she comes, we will start.')} · <s>${E('If I had studied, I would passed.')}</s> → ${E('If I had studied, I would have passed.')} · <s>${E('If I was you, I would go.')}</s> → ${E('If I were you, I would go.')} · <s>${E('If I had known, I would know.')}</s> → ${E('If I had known, I would have told you.')} · <s>${E('If it would rain, I would stay.')}</s> → ${E('If it rained, I would stay.')}</p>`,
  eltern: `<ul>
    <li>Die drei <b>Bedingungssätze</b> entsprechen im Deutschen weitgehend „wenn … dann …“ und der Möglichkeitsform („wenn ich … hätte, würde ich …“). Der Hauptstolperstein: Im <b>if-Satz</b> darf <i>will / would</i> <b>nicht</b> stehen.</li>
    <li>Üben Sie im Alltag: „If it’s sunny tomorrow, we will …“ (1.), „If I had a magic wand, I would …“ (2.), „If I had gone to bed earlier, I would have felt better.“ (3.)</li>
    <li>Fragen Sie beim Einkaufen oder Kochen nach: „What would you do if we ran out of milk?“ oder „What would have happened if we had forgotten the eggs?“</li>
    <li>Der Schulkiosk und die Klasse sind erfunden. Der Blog-Kommentar gelingt gut zu einem Thema, das Ihr Kind wirklich beschäftigt.</li></ul>`,
  karten: [
    ['customer', 'Kunde, Kundin'], ['price', 'Preis'], ['profit', 'Gewinn'], ['loss', 'Verlust'], ['order', 'bestellen'], ['deliver', 'liefern'], ['run out of', 'ausgehen, nicht mehr haben'],
    ['queue', 'Warteschlange'], ['shelf', 'Regal'], ['leftovers', 'Reste'], ['plan ahead', 'vorausplanen'], ['worried', 'besorgt'], ['hopeful', 'hoffnungsvoll'], ['proud', 'stolz'], ['annoyed', 'verärgert'],
    ['If it rains, we’ll stay.', 'Wenn es regnet, bleiben wir.'], ['If I had time, I would help.', 'Wenn ich Zeit hätte, würde ich helfen.'], ['If I had known, I would have told you.', 'Wenn ich es gewusst hätte, hätte ich es dir gesagt.'],
    ['If I were you, …', 'An deiner Stelle …'], ['unless', 'wenn nicht, außer wenn'], ['I agree because …', 'Ich stimme zu, weil …'], ['What do you think?', 'Was denkst du?'], ['Thanks for sharing this.', 'Danke, dass du das teilst.'], ['as a result', 'als Folge']
  ],
  pool: [
    A('Welcher Satz ist ein 1st Conditional?', ['If it rains, we will stay at home.', 'If it rained, we would stay at home.', 'If it had rained, we would have stayed at home.', 'If it rains, we stayed at home.'], 0, 'Present Simple + will.'),
    A('Welcher Satz ist ein 2nd Conditional?', ['If I had a million euros, I would buy a boat.', 'If I have a million euros, I will buy a boat.', 'If I had had a million euros, I would have bought a boat.', 'If I would have a million euros, I would buy a boat.'], 0, 'Past Simple + would.'),
    A('Welcher Satz ist ein 3rd Conditional?', ['If I had studied, I would have passed the test.', 'If I studied, I would pass the test.', 'If I study, I will pass the test.', 'If I had study, I would pass the test.'], 0, 'Past Perfect + would have + Participle.'),
    A('Wie lautet der Satz richtig?', ['If I had time, I would help.', 'If I would have time, I would help.', 'If I have time, I would help.', 'If I had time, I will help.'], 0, 'if + Past Simple.'),
    A('Wie lautet der Satz richtig?', ['If she comes, we will start.', 'If she will come, we will start.', 'If she came, we will start.', 'If she comes, we would start.'], 0, 'if + Present Simple.'),
    A('Wie lautet der Satz richtig?', ['If I were you, I would talk to him.', 'If I was you, I would to talk to him.', 'If I am you, I would talk to him.', 'If I were you, I will talk to him.'], 0, 'If I were you, I would …'),
    A('Was bedeutet „unless“?', ['wenn nicht', 'bis', 'außerdem', 'während'], 0, 'unless = if … not.'),
    A('Wie bedeutet „Unless you hurry, you will miss the bus“ dasselbe?', ['If you don’t hurry, you will miss the bus.', 'If you hurry, you will miss the bus.', 'If you hurried, you would miss the bus.', 'If you had hurried, you would have missed the bus.'], 0, 'unless = if not.'),
    A('Was bedeutet „profit“?', ['Gewinn', 'Verlust', 'Preis', 'Beruf'], 0, 'profit = Gewinn.'),
    A('Was bedeutet „queue“?', ['Warteschlange', 'Königin', 'Frage', 'Geburtstagstorte'], 0, 'queue = Warteschlange.'),
    A('Was bedeutet „We’ve run out of rolls“?', ['Wir haben keine Semmeln mehr.', 'Wir laufen mit den Semmeln weg.', 'Wir haben zu viele Semmeln.', 'Wir holen Semmeln.'], 0, 'run out of = ausgehen.'),
    A('Wie heißt „Was denkst du?“', ['What do you think?', 'What think you?', 'What do you thought?', 'How you think?'], 0, 'What do you think?'),
    A('Wie beginnst du einen höflichen Blog-Kommentar?', ['Great article! Thanks for sharing this.', 'This is rubbish.', 'You are wrong.', 'I really don’t care about this at all.'], 0, 'höflich.'),
    A('Welcher Satz ist ein Ratschlag?', ['If I were you, I would order more rolls.', 'If it rains, we will stay home.', 'If I had known, I would have told you.', 'I wish I had more time.'], 0, 'If I were you …'),
    A('„If we had ordered more rolls, we would have sold them all.“ Was ist wirklich passiert?', ['Sie haben zu wenig bestellt.', 'Sie haben genug bestellt.', 'Sie haben nichts verkauft.', 'Sie werden mehr bestellen.'], 0, '3rd conditional: Es ist nicht passiert.'),
    Z('Welcher Typ ist es?', ['1st', '2nd', '3rd'], [['If it rains, we’ll stay.', 0], ['If I won the lottery, I’d travel.', 1], ['If I had studied, I would have passed.', 2], ['If you press this button, the light goes on.', 0], ['If I were taller, I would play basketball.', 1], ['If she had asked, I would have helped.', 2]], '1st: Present + will; 2nd: Past + would; 3rd: Past Perfect + would have.'),
    Z('Welche Form gehört zu welchem Teil?', ['if-Satz', 'Hauptsatz'], [['had studied', 0], ['would have passed', 1], ['had', 0], ['would help', 1], ['rains', 0], ['will stay', 1]], 'if-Satz vs. Hauptsatz.'),
    Z('Gefühle: positiv oder negativ?', ['positiv', 'negativ'], [['proud', 0], ['hopeful', 0], ['motivated', 0], ['annoyed', 1], ['worried', 1], ['angry', 1]], 'proud, hopeful, motivated / annoyed, worried, angry.'),
    Z('Gut oder schlecht für den Kiosk?', ['gut', 'schlecht'], [['profit', 0], ['plan ahead', 0], ['happy customers', 0], ['loss', 1], ['waste food', 1], ['run out of change', 1]], 'gut: profit, plan ahead, happy customers.'),
    L('If it ___ tomorrow, we will stay home. (rain)', ['rains'], 'Present Simple.', 'Setze die richtige Form ein.'),
    L('If I ___ a million euros, I would buy a boat. (have)', ['had'], 'Past Simple.', 'Setze die richtige Form ein.'),
    L('If I had studied, I ___ have passed. (would)', ['would'], 'would have + Participle.', 'Setze das fehlende Wort ein.'),
    L('If she had asked, I would ___ helped her. (have)', ['have'], 'would have helped.', 'Setze das fehlende Wort ein.'),
    L('If I ___ you, I would go to the doctor. (be)', ['were'], 'If I were you.', 'Setze die richtige Form ein.'),
    L('If we ___ more, we will win. (practise)', ['practise', 'practice'], 'Present Simple.', 'Setze die Form ein.'),
    L('___ you hurry, you will miss the bus. (wenn nicht)', ['Unless'], 'Unless = if not.', 'Setze das fehlende Wort ein.'),
    L('If I had ___ you, I would have told you. (see)', ['seen'], 'see – seen.', 'Setze das Past Participle ein.'),
    L('If I had gone to bed earlier, I wouldn’t ___ been tired. (have)', ['have'], 'wouldn’t have been.', 'Setze das fehlende Wort ein.'),
    L('We sold everything and made a good ___. (Gewinn)', ['profit'], 'profit.', 'Setze das fehlende Wort ein.'),
    L('If we had two tables, the ___ would be shorter. (Warteschlange)', ['queue'], 'queue.', 'Setze das fehlende Wort ein.'),
    L('Thanks for ___ this. (teilen: -ing)', ['sharing'], 'thanks for sharing.', 'Setze die -ing-Form ein.'),
    K('Klicke alle Verben im if-Satz an.', 'If it *rains* we will stay and if I *had* time I would help and if I *had* *studied* I would have passed', 'rains, had, had studied.'),
    K('Klicke alle Wörter an, die zum Kiosk passen.', 'The *customers* stood in the *queue* and looked at the *prices* on the *shelf* while it was raining', 'customers, queue, prices, shelf.'),
    K('Klicke alle Gefühle an.', 'I am *proud* of our kiosk and *worried* about the money and *hopeful* about next week', 'proud, worried, hopeful.'),
    K('Klicke alle höflichen Ausdrücke in einem Kommentar an.', '*Great* article and *thanks* for sharing but you are wrong and *please* tell me more', 'Great, thanks, please.'),
    S('Ordne die Wörter zu einem Satz.', ['If', 'it', 'rains', 'we', 'will', 'stay', 'home'], 'If it rains we will stay home.', true),
    S('Ordne die Wörter zu einem Satz.', ['If', 'I', 'had', 'time', 'we', 'would', 'help'], 'If I had time we would help.', true),
    S('Ordne die Wörter zu einem Satz.', ['If', 'she', 'had', 'asked', 'I', 'would', 'have', 'helped'], 'If she had asked I would have helped.', true),
    S('Ordne die Wörter zu einem Satz.', ['Unless', 'you', 'hurry', 'we', 'will', 'miss', 'the', 'bus'], 'Unless you hurry we will miss the bus.', true),
    H('If we had two tables, the queue would be shorter.', 'Wie ist es jetzt?', ['Sie haben keine zwei Tische.', 'Sie haben zwei Tische.', 'Es gibt keine Warteschlange.', 'Der Kiosk ist geschlossen.'], 0, '2nd conditional: nur gedacht.'),
    H('If I had known about the test, I would have studied last night.', 'Was ist wirklich passiert?', ['Die Person hat nicht gelernt.', 'Die Person hat gelernt.', 'Die Person hat den Test verschoben.', 'Die Person war krank.'], 0, '3rd conditional: sie hat nicht gelernt.'),
    H('Great article! I agree with you because the lunch break is too short. What do you think?', 'Was ist der Zweck dieses Textes?', ['ein Kommentar zu einem Blogbeitrag', 'eine Bewerbung um einen Ferialjob', 'eine Einladung', 'eine Zusammenfassung'], 0, 'Kommentar.'),
    D('If it rains, we will stay at home.', ['If it rains, we will stay at home.', 'If it rains we will stay at home.'], 'Wenn es regnet, bleiben wir zu Hause.'),
    D('If I were you, I would talk to him.', ['If I were you, I would talk to him.', 'If I were you I would talk to him.'], 'An deiner Stelle würde ich mit ihm reden.'),
    D('If I had studied, I would have passed.', ['If I had studied, I would have passed.', 'If I’d studied, I’d have passed.', 'If I had studied I would have passed.'], 'Wenn ich gelernt hätte, hätte ich bestanden.')
  ]
});
