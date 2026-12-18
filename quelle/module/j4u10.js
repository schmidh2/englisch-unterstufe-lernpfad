/* More! 4, Unit 10: A better and fairer future (1., 2. und 3. Conditional, Fair Trade, Nachhaltigkeit, Blog-Kommentar). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u10'), {
  kurz: 'Über eine gerechtere Welt sprechen, die drei Bedingungssätze (if-Sätze Typ 1, 2 und 3) bilden, Gefühle und Meinungen ausdrücken und einen Blog-Kommentar schreiben.',
  voraus: ['j4u2', 'j4u9'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'Z4b', 'S4a', 'S4b', 'S4c', 'M', 'K'],
  inhalt: [
    { h: 'Die drei if-Sätze im Überblick', html: `
      <p>Ein <b>Bedingungssatz</b> (conditional) hat zwei Teile: den <b>if-Satz</b> (Bedingung) und den <b>Hauptsatz</b> (Folge). Je nachdem, wie <b>wahrscheinlich</b> oder <b>vergangen</b> die Bedingung ist, brauchst du eine andere Form:</p>
      ${tab(['Typ', 'Bedeutung', 'if-Satz', 'Hauptsatz', 'Beispiel'], [
        ['<b>1st conditional</b>', 'möglich, in der Zukunft', 'Present Simple', 'will + Grundform', V('If it rains, we will stay at home.')],
        ['<b>2nd conditional</b>', 'unwahrscheinlich oder erfunden (jetzt)', 'Past Simple', 'would + Grundform', V('If I had a million euros, I would help children.')],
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
      <p>Bei <b>Ratschlägen</b> passt oft das 2. Conditional: <i>If I were you, I’d buy fair trade bananas.</i> Bei <b>Wünschen</b> an die Gegenwart auch: <i>I wish I could help more.</i></p>` },
    { h: 'Eine gerechtere Welt: Fair Trade und Nachhaltigkeit', html: `
      <p>Im Jahr 2015 haben die Vereinten Nationen <b>17 Ziele für nachhaltige Entwicklung</b> beschlossen (<b>Sustainable Development Goals, SDGs</b>), die bis 2030 erreicht werden sollen. Dazu gehören zum Beispiel: <i>No poverty, Zero hunger, Quality education, Gender equality, Clean water, Climate action.</i></p>
      ${tab(['English', 'Deutsch'], [
        [V('fair trade') + ' · ' + V('fair price') + ' · ' + V('farmer') + ' · ' + V('fair wages'), 'fairer Handel · gerechter Preis · Landwirt/in · gerechte Löhne'],
        [V('poverty') + ' · ' + V('hunger') + ' · ' + V('equality') + ' · ' + V('human rights'), 'Armut · Hunger · Gleichberechtigung · Menschenrechte'],
        [V('sustainable') + ' · ' + V('environment') + ' · ' + V('climate change') + ' · ' + V('recycle'), 'nachhaltig · Umwelt · Klimawandel · recyceln'],
        [V('to improve') + ' · ' + V('to protect') + ' · ' + V('to share') + ' · ' + V('to support'), 'verbessern · schützen · teilen · unterstützen']
      ])}
      <p>Was <b>Fair Trade</b> bedeutet: Bauern und Bäuerinnen, die zum Beispiel Kaffee, Kakao oder Bananen anbauen, bekommen einen <b>gerechten Preis</b> und arbeiten unter <b>fairen Bedingungen</b>. Beispiel (erfunden): <i>If farmers got a fair price, they could send their children to school.</i> Eine kleine erfundene Legende zum Kaffee: <i>A shepherd noticed that his goats danced after eating red berries. If he hadn’t noticed this, nobody would have discovered coffee.</i></p>
      <p>Gefühle zu diesem Thema: ${V('angry')} · ${V('worried')} · ${V('hopeful')} · ${V('proud')} · ${V('shocked')} · ${V('motivated')} (wütend · besorgt · hoffnungsvoll · stolz · schockiert · motiviert). Mit dem 2. Conditional sagst du, was du <b>tun würdest</b>: <i>If I were a politician, I would make the rules fairer.</i></p>` },
    { h: 'Einen Blog-Kommentar schreiben (giving reasons)', html: `
      <p>In einem <b>Kommentar</b> zu einem Blogbeitrag gibst du <b>deine Meinung</b> und begründest sie. Er ist <b>kurz, höflich und klar</b>: Kommentar zum Beitrag, deine Meinung mit Begründung, ein Beispiel, ein Schlusssatz.</p>
      <p>Muster (erfunden): <i>Great article! I agree with you that fair trade is important, because farmers should earn enough money to live well. In my opinion, shops could help by selling more fair trade products. For example, if my school canteen offered fair trade bananas, I would buy them every day. Thanks for sharing this. What do you think?</i></p>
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
    <li>Das Thema <b>Fair Trade</b> eignet sich für ein Gespräch beim Einkaufen: Schauen Sie gemeinsam auf Siegel an Schokolade, Kaffee oder Bananen.</li>
    <li>Die 17 Nachhaltigkeitsziele (SDGs) der UNO sind ein spannender Anlass, über Politik und eigenes Handeln zu sprechen.</li></ul>`,
  karten: [
    ['fair trade', 'fairer Handel'], ['fair price', 'gerechter Preis'], ['poverty', 'Armut'], ['hunger', 'Hunger'], ['equality', 'Gleichberechtigung'], ['human rights', 'Menschenrechte'], ['sustainable', 'nachhaltig'],
    ['environment', 'Umwelt'], ['climate change', 'Klimawandel'], ['improve', 'verbessern'], ['protect', 'schützen'], ['worried', 'besorgt'], ['hopeful', 'hoffnungsvoll'], ['proud', 'stolz'], ['shocked', 'schockiert'],
    ['If it rains, we’ll stay.', 'Wenn es regnet, bleiben wir.'], ['If I had time, I would help.', 'Wenn ich Zeit hätte, würde ich helfen.'], ['If I had known, I would have told you.', 'Wenn ich es gewusst hätte, hätte ich es dir gesagt.'],
    ['If I were you, …', 'An deiner Stelle …'], ['unless', 'wenn nicht, außer wenn'], ['I agree because …', 'Ich stimme zu, weil …'], ['What do you think?', 'Was denkst du?'], ['Thanks for sharing this.', 'Danke, dass du das teilst.'], ['as a result', 'als Folge']
  ],
  pool: [
    A('Welcher Satz ist ein 1st Conditional?', ['If it rains, we will stay at home.', 'If it rained, we would stay at home.', 'If it had rained, we would have stayed at home.', 'If it rains, we stayed at home.'], 0, 'Present Simple + will.'),
    A('Welcher Satz ist ein 2nd Conditional?', ['If I had a million euros, I would help children.', 'If I have a million euros, I will help children.', 'If I had had a million euros, I would have helped children.', 'If I would have a million euros, I would help children.'], 0, 'Past Simple + would.'),
    A('Welcher Satz ist ein 3rd Conditional?', ['If I had studied, I would have passed the test.', 'If I studied, I would pass the test.', 'If I study, I will pass the test.', 'If I had study, I would pass the test.'], 0, 'Past Perfect + would have + Participle.'),
    A('Wie lautet der Satz richtig?', ['If I had time, I would help.', 'If I would have time, I would help.', 'If I have time, I would help.', 'If I had time, I will help.'], 0, 'if + Past Simple.'),
    A('Wie lautet der Satz richtig?', ['If she comes, we will start.', 'If she will come, we will start.', 'If she came, we will start.', 'If she comes, we would start.'], 0, 'if + Present Simple.'),
    A('Wie lautet der Satz richtig?', ['If I were you, I would talk to him.', 'If I was you, I would to talk to him.', 'If I am you, I would talk to him.', 'If I were you, I will talk to him.'], 0, 'If I were you, I would …'),
    A('Was bedeutet „unless“?', ['wenn nicht', 'bis', 'außerdem', 'während'], 0, 'unless = if … not.'),
    A('Wie bedeutet „Unless you hurry, you will miss the bus“ dasselbe?', ['If you don’t hurry, you will miss the bus.', 'If you hurry, you will miss the bus.', 'If you hurried, you would miss the bus.', 'If you had hurried, you would have missed the bus.'], 0, 'unless = if not.'),
    A('Was bedeutet „fair trade“?', ['fairer Handel', 'freier Handel', 'schneller Verkauf', 'billiger Einkauf'], 0, 'fair trade = fairer Handel.'),
    A('Was bedeutet „sustainable“?', ['nachhaltig', 'nützlich', 'unterstützend', 'erneuerbar'], 0, 'sustainable = nachhaltig.'),
    A('Was bedeutet „poverty“?', ['Armut', 'Macht', 'Reichtum', 'Hunger'], 0, 'poverty = Armut.'),
    A('Wie heißt „Was denkst du?“', ['What do you think?', 'What think you?', 'What do you thought?', 'How you think?'], 0, 'What do you think?'),
    A('Wie beginnst du einen höflichen Blog-Kommentar?', ['Great article! Thanks for sharing this.', 'This is rubbish.', 'You are wrong.', 'I don’t care.'], 0, 'höflich.'),
    A('Welcher Satz ist ein Ratschlag?', ['If I were you, I would buy fair trade bananas.', 'If it rains, we will stay home.', 'If I had known, I would have told you.', 'I wish I could fly.'], 0, 'If I were you …'),
    A('Wie viele Nachhaltigkeitsziele (SDGs) haben die Vereinten Nationen beschlossen?', ['17', '7', '10', '30'], 0, '17 Sustainable Development Goals.'),
    Z('Welcher Typ ist es?', ['1st', '2nd', '3rd'], [['If it rains, we’ll stay.', 0], ['If I won the lottery, I’d travel.', 1], ['If I had studied, I would have passed.', 2], ['If you press this button, the light goes on.', 0], ['If I were taller, I would play basketball.', 1], ['If she had asked, I would have helped.', 2]], '1st: Present + will; 2nd: Past + would; 3rd: Past Perfect + would have.'),
    Z('Welche Form gehört zu welchem Teil?', ['if-Satz', 'Hauptsatz'], [['had studied', 0], ['would have passed', 1], ['had', 0], ['would help', 1], ['rains', 0], ['will stay', 1]], 'if-Satz vs. Hauptsatz.'),
    Z('Gefühle: positiv oder negativ?', ['positiv', 'negativ'], [['proud', 0], ['hopeful', 0], ['motivated', 0], ['shocked', 1], ['worried', 1], ['angry', 1]], 'proud, hopeful, motivated / shocked, worried, angry.'),
    Z('Welches Wort passt zu welchem Thema?', ['Gerechtigkeit', 'Umwelt'], [['fair trade', 0], ['equality', 0], ['human rights', 0], ['recycle', 1], ['climate change', 1], ['sustainable', 1]], 'Gerechtigkeit vs. Umwelt.'),
    L('If it ___ tomorrow, we will stay home. (rain)', ['rains'], 'Present Simple.', 'Setze die richtige Form ein.'),
    L('If I ___ a million euros, I would help children. (have)', ['had'], 'Past Simple.', 'Setze die richtige Form ein.'),
    L('If I had studied, I ___ have passed. (would)', ['would'], 'would have + Participle.', 'Setze das fehlende Wort ein.'),
    L('If she had asked, I would ___ helped her. (have)', ['have'], 'would have helped.', 'Setze das fehlende Wort ein.'),
    L('If I ___ you, I would go to the doctor. (be)', ['were'], 'If I were you.', 'Setze die richtige Form ein.'),
    L('If we ___ more, we will win. (practise)', ['practise', 'practice'], 'Present Simple.', 'Setze die Form ein.'),
    L('___ you hurry, you will miss the bus. (wenn nicht)', ['Unless'], 'Unless = if not.', 'Setze das fehlende Wort ein.'),
    L('If I had ___ you, I would have told you. (see)', ['seen'], 'see – seen.', 'Setze das Past Participle ein.'),
    L('If I had gone to bed earlier, I wouldn’t ___ been tired. (have)', ['have'], 'wouldn’t have been.', 'Setze das fehlende Wort ein.'),
    L('Many farmers don’t get a fair ___ for their coffee. (Preis)', ['price'], 'fair price.', 'Setze das fehlende Wort ein.'),
    L('We should ___ the environment. (schützen)', ['protect'], 'protect.', 'Setze das fehlende Wort ein.'),
    L('Thanks for ___ this. (teilen: -ing)', ['sharing'], 'thanks for sharing.', 'Setze die -ing-Form ein.'),
    K('Klicke alle Verben im if-Satz an.', 'If it *rains* we will stay and if I *had* time I would help and if I *had* *studied* I would have passed', 'rains, had, had studied.'),
    K('Klicke alle Wörter an, die zu Nachhaltigkeit passen.', 'We need *sustainable* *fair* trade and *climate* action to protect the *environment*', 'sustainable, fair, climate, environment.'),
    K('Klicke alle Gefühle an.', 'I am *proud* of them and *worried* about hunger and *hopeful* about the future but not *bored*', 'proud, worried, hopeful, bored.'),
    K('Klicke alle höflichen Ausdrücke in einem Kommentar an.', '*Great* article and *thanks* for sharing but you are wrong and *please* tell me more', 'Great, thanks, please.'),
    S('Ordne die Wörter zu einem Satz.', ['If', 'it', 'rains', 'we', 'will', 'stay', 'home'], 'If it rains we will stay home.', true),
    S('Ordne die Wörter zu einem Satz.', ['If', 'I', 'had', 'time', 'we', 'would', 'help'], 'If I had time we would help.', true),
    S('Ordne die Wörter zu einem Satz.', ['If', 'she', 'had', 'asked', 'I', 'would', 'have', 'helped'], 'If she had asked I would have helped.', true),
    S('Ordne die Wörter zu einem Satz.', ['Unless', 'you', 'hurry', 'we', 'will', 'miss', 'the', 'bus'], 'Unless you hurry we will miss the bus.', true),
    H('If farmers got a fair price, they could send their children to school.', 'Was würde passieren?', ['Die Kinder könnten zur Schule gehen.', 'Die Bauern würden mehr arbeiten.', 'Der Kaffee würde billiger.', 'Die Schule würde schließen.'], 0, 'send children to school.'),
    H('If I had known about the test, I would have studied last night.', 'Was ist wirklich passiert?', ['Die Person hat nicht gelernt.', 'Die Person hat gelernt.', 'Die Person hat den Test verschoben.', 'Die Person war krank.'], 0, '3rd conditional: sie hat nicht gelernt.'),
    H('Great article! I agree with you because fair trade helps farmers. What do you think?', 'Was ist der Zweck dieses Textes?', ['ein Kommentar zu einem Blogbeitrag', 'eine Bewerbung', 'eine Postkarte', 'eine Zusammenfassung'], 0, 'Kommentar.'),
    D('If it rains, we will stay at home.', ['If it rains, we will stay at home.', 'If it rains we will stay at home.'], 'Wenn es regnet, bleiben wir zu Hause.'),
    D('If I were you, I would talk to him.', ['If I were you, I would talk to him.', 'If I were you I would talk to him.'], 'An deiner Stelle würde ich mit ihm reden.'),
    D('If I had studied, I would have passed.', ['If I had studied, I would have passed.', 'If I’d studied, I’d have passed.', 'If I had studied I would have passed.'], 'Wenn ich gelernt hätte, hätte ich bestanden.')
  ]
});
