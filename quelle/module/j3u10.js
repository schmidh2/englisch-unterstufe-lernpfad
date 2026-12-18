/* More! 3, Unit 10: Know your rights! (could, was able to, was allowed to, Kinderrechte, Flyer). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u10'), {
  kurz: 'Über Rechte, Möglichkeiten und Erlaubnis in Vergangenheit und Zukunft sprechen (could, was able to, was allowed to), Menschen- und Kinderrechte kennenlernen und einen Flyer schreiben.',
  voraus: ['j3u9', 'en11'],
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'could, was able to, was allowed to', html: `
      <p>Wenn du über <b>Fähigkeit oder Erlaubnis in der Vergangenheit</b> sprichst, hast du drei Möglichkeiten:</p>
      ${tab(['Form', 'Bedeutung', 'Beispiel'], [
        ['<b>could</b> + Grundform', 'konnte (allgemeine Fähigkeit / Erlaubnis früher)', V('I could swim when I was five.') + '<br>' + V('We could stay up late on Fridays.')],
        ['<b>was / were able to</b> + Grundform', 'konnte, schaffte (einmalig, gelang)', V('I was able to finish the test in time.')],
        ['<b>was / were allowed to</b> + Grundform', 'durfte', V('Children weren’t allowed to go to school.')],
        ['<b>couldn’t</b> / <b>wasn’t able to</b>', 'konnte nicht', V('She couldn’t come.') + ' · ' + V('He wasn’t able to open the door.')]
      ])}
      <p><b>Unterschied:</b> <i>could</i> sagt, was jemand <b>grundsätzlich</b> konnte (<i>He could run fast.</i>). <i>was able to</i> sagt, dass es <b>bei einer bestimmten Gelegenheit geklappt hat</b> (<i>He was able to win the race.</i>). In der Verneinung geht <i>couldn’t</i> in beiden Fällen: <i>He couldn’t win.</i></p>
      <p>Für die <b>Zukunft</b> und das <b>Present Perfect</b> brauchst du <b>be able to</b>, weil <i>can</i> keine Zukunftsform hat: <i>I will be able to drive in four years. She has been able to swim since she was six.</i> Bei Erlaubnis: <i>You will be allowed to vote at 16.</i></p>` },
    { h: 'Menschen- und Kinderrechte', html: `
      <p>Rechte (<i>rights</i>) schützen alle Menschen. Die <b>Kinderrechte</b> (<i>children’s rights</i>) wurden von den Vereinten Nationen (UN) 1989 beschlossen und gelten auch in Österreich. Wichtige Kinderrechte (stark vereinfacht):</p>
      ${tab(['Recht', 'English'], [
        ['Recht auf Bildung', V('Every child has the right to go to school.')],
        ['Recht auf Gesundheit', V('Every child has the right to healthcare.')],
        ['Recht auf Schutz', V('Every child has the right to be safe.')],
        ['Recht auf Meinung', V('Every child has the right to say what they think.')],
        ['Recht auf Spiel', V('Every child has the right to play and rest.')],
        ['Recht auf Gleichbehandlung', V('All children are equal, no matter where they come from.')]
      ])}
      <p>Wörter: ${V('right')} · ${V('equal')} · ${V('equality')} · ${V('freedom')} · ${V('justice')} · ${V('discrimination')} · ${V('to protect')} · ${V('to respect')} · ${V('to vote')} · ${V('citizen')} · ${V('law')} · ${V('human rights')} · ${V('child labour')} (Kinderarbeit). Sätze mit <b>should</b>: <i>Everybody should be treated fairly. Nobody should have to work as a child.</i></p>
      <p>Früher war vieles anders: <i>In the past, many children couldn’t go to school because they had to work. Women weren’t allowed to vote. Today, in most countries, girls and boys are allowed to go to school. But in some places, children still aren’t able to get an education.</i> (allgemein, vereinfacht)</p>` },
    { h: 'Vergleiche: früher und heute', html: `
      <p>Wenn du <b>Veränderungen</b> beschreibst, kombinierst du die Zeitformen:</p>
      ${tab(['Zeit', 'Beispiel'], [
        ['früher', V('A hundred years ago, women weren’t allowed to vote.')],
        ['heute', V('Today, women are allowed to vote.')],
        ['Veränderung bis jetzt', V('Laws have changed a lot.')],
        ['Zukunft', V('In the future, more people will be able to get an education.')]
      ])}
      <p>Mit <b>used to</b> kannst du das ebenfalls sagen: <i>Girls used to stay at home.</i> (Das Thema <i>used to</i> wird in der 4. Klasse vertieft.) Hilfreiche Verbindungen: <i>In the past … Today … However … Unfortunately …</i></p>` },
    { h: 'Einen Flyer (leaflet) schreiben', html: `
      <p>Ein <b>Flyer</b> informiert <b>kurz und auffällig</b>. Er hat eine <b>Überschrift</b>, kurze <b>Absätze</b> oder <b>Aufzählungen</b> und eine <b>Aufforderung</b> (call to action). Thema hier: eure eigene Klassen-Charta.</p>
      <p>Muster (erfunden):</p>
      <p><b>KNOW YOUR RIGHTS!</b><br><i>Every child has the right to:<br>– go to school<br>– say what they think<br>– be safe<br>– play and have free time<br>Do you know your rights? Do you want to find out more? Come to our class presentation on Friday at 10 a.m. in Room 12! Everyone is welcome.</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Titel', V('Know your rights!') + ' · ' + V('Join us!')],
        ['Informieren', V('Every child has the right to …') + ' · ' + V('You can …') + ' · ' + V('You are allowed to …')],
        ['Auffordern', V('Come to …') + ' · ' + V('Find out more at …') + ' · ' + V('Don’t miss it!')],
        ['Stil', 'kurze Sätze, Imperative, Ausrufe, Fragen']
      ])}` }
  ],
  merke: `<ul>
    <li><b>could</b> (allgemeine Fähigkeit früher) · <b>was / were able to</b> (einmalig gelungen) · <b>was / were allowed to</b> (durfte).</li>
    <li>Zukunft und Present Perfect: <b>will be able to</b>, <b>has been able to</b>; <b>will be allowed to</b>.</li>
    <li><i>couldn’t</i> geht für beide Fälle in der Verneinung.</li>
    <li>Rechte: <i>Every child has the right to …</i> · <i>should be treated fairly.</i></li>
    <li>Flyer: Überschrift, kurze Infos, Aufforderung.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I can swim when I was five.')}</s> → ${E('I could swim when I was five.')} · <s>${E('I could finish the test yesterday.')}</s> (einmalig, gelungen) → ${E('I was able to finish the test yesterday.')} · <s>${E('I will can drive.')}</s> → ${E('I will be able to drive.')} · <s>${E('We weren’t allow to go.')}</s> → ${E('We weren’t allowed to go.')} · <s>${E('Every child has right to play.')}</s> → ${E('Every child has the right to play.')}</p>`,
  eltern: `<ul>
    <li>Das Thema <b>Kinderrechte</b> bietet viel Gesprächsstoff. In Österreich gelten sie seit 1992 (UN-Kinderrechtskonvention). Altersgerechte Informationen gibt es zum Beispiel bei Kinderrechte-Organisationen und auf der Webseite des Bundesministeriums.</li>
    <li>Wichtig: <b>could</b> für allgemeine Fähigkeit in der Vergangenheit, <b>was able to</b> für etwas, das bei einer Gelegenheit gelungen ist. In der Praxis wird der Unterschied in der 3. Klasse nur sanft eingeführt.</li>
    <li>Für die Zukunft braucht <i>can</i> die Ersatzform <b>be able to</b> (<i>I will be able to …</i>).</li>
    <li>Der Flyer ist ein schöner kreativer Auftrag: Ihr Kind kann ihn zeichnen und gestalten. Alle Beispiele sind erfunden bzw. stark vereinfacht.</li></ul>`,
  karten: [
    ['right', 'Recht'], ['human rights', 'Menschenrechte'], ['equal', 'gleich'], ['equality', 'Gleichberechtigung'], ['freedom', 'Freiheit'], ['justice', 'Gerechtigkeit'], ['discrimination', 'Diskriminierung'],
    ['protect', 'schützen'], ['respect', 'respektieren'], ['vote', 'wählen, abstimmen'], ['citizen', 'Bürger/in'], ['law', 'Gesetz'], ['child labour', 'Kinderarbeit'], ['education', 'Bildung'],
    ['could', 'konnte'], ['was able to', 'konnte, schaffte'], ['was allowed to', 'durfte'], ['will be able to', 'wird können'], ['Every child has the right to …', 'Jedes Kind hat das Recht auf …'],
    ['no matter where …', 'egal, woher …'], ['In the past, …', 'In der Vergangenheit …'], ['leaflet', 'Flyer'], ['Come to …', 'Komm zu …'], ['Find out more!', 'Erfahre mehr!']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['I could swim when I was five.', 'I can swim when I was five.', 'I could swam when I was five.', 'I could to swim when I was five.'], 0, 'could + Grundform.'),
    A('Welcher Satz passt zu einem einmaligen Erfolg?', ['I was able to finish the test yesterday.', 'I could finish the test yesterday.', 'I can finish the test yesterday.', 'I am able finish the test yesterday.'], 0, 'was able to.'),
    A('Wie sagst du „Ich werde fahren können“?', ['I will be able to drive.', 'I will can drive.', 'I will could drive.', 'I will be can drive.'], 0, 'will be able to.'),
    A('Wie sagst du „Wir durften nicht gehen“?', ['We weren’t allowed to go.', 'We weren’t allow to go.', 'We didn’t allowed to go.', 'We aren’t allowed to went.'], 0, 'weren’t allowed to.'),
    A('Welcher Satz ist richtig?', ['Every child has the right to play.', 'Every child has right to play.', 'Every child has the right play.', 'Every child have the right to play.'], 0, 'the right to.'),
    A('Was bedeutet „equal“?', ['gleich', 'gerecht', 'frei', 'sicher'], 0, 'equal = gleich.'),
    A('Was bedeutet „justice“?', ['Gerechtigkeit', 'Freiheit', 'Gesetz', 'Bildung'], 0, 'justice.'),
    A('Was bedeutet „child labour“?', ['Kinderarbeit', 'Kinderspiel', 'Kinderrecht', 'Kindergarten'], 0, 'child labour.'),
    A('Was bedeutet „discrimination“?', ['Diskriminierung', 'Unterricht', 'Entscheidung', 'Unterschied'], 0, 'discrimination.'),
    A('Wie heißt „wählen, abstimmen“ auf Englisch?', ['vote', 'choose', 'write', 'count'], 0, 'vote.'),
    A('Wie sagst du „Frauen durften nicht wählen“?', ['Women weren’t allowed to vote.', 'Women couldn’t allowed vote.', 'Women didn’t allowed to vote.', 'Women weren’t allowing to vote.'], 0, 'weren’t allowed to.'),
    A('Wie sagst du „Jeder sollte fair behandelt werden“?', ['Everybody should be treated fairly.', 'Everybody should treated fair.', 'Everybody should be treat fairly.', 'Everybody shouldn’t be fairly.'], 0, 'should be treated.'),
    A('Was gehört in einen Flyer?', ['Überschrift und kurze Infos', 'ein langer Aufsatz', 'eine Rechnung', 'ein Gedicht'], 0, 'kurz, auffällig.'),
    A('Welche Zeitform zeigt „bis jetzt“?', ['has been able to', 'was able to', 'will be able to', 'could'], 0, 'Present Perfect.'),
    A('Wann wurden die UN-Kinderrechte beschlossen (vereinfacht)?', ['1989', '1789', '1914', '2020'], 0, '1989.'),
    Z('could oder was able to?', ['could (allgemein)', 'was able to (einmalig)'], [['I ___ swim at five.', 0], ['I ___ win the race yesterday.', 1], ['She ___ read at four.', 0], ['She ___ solve the puzzle after an hour.', 1]], 'allgemein / einmalig.'),
    Z('Früher oder heute?', ['früher', 'heute'], [['Women weren’t allowed to vote.', 0], ['Many children couldn’t go to school.', 0], ['Girls are allowed to go to school.', 1], ['Everyone has the right to be safe.', 1]], 'früher / heute.'),
    Z('Recht: Welches Thema?', ['Bildung', 'Schutz', 'Meinung'], [['go to school', 0], ['learn to read', 0], ['be safe', 1], ['live without fear', 1], ['say what you think', 2], ['be listened to', 2]], 'Rechte.'),
    Z('Welche Zeitform?', ['Vergangenheit', 'Zukunft'], [['was able to', 0], ['couldn’t', 0], ['will be able to', 1], ['will be allowed to', 1]], 'Vergangenheit / Zukunft.'),
    L('I ___ swim when I was five. (could)', ['could'], 'could.', 'Setze das fehlende Wort ein.'),
    L('I was ___ to finish in time. (able)', ['able'], 'was able to.', 'Setze das fehlende Wort ein.'),
    L('We weren’t ___ to go out. (allowed)', ['allowed'], 'weren’t allowed to.', 'Setze das fehlende Wort ein.'),
    L('I will be ___ to drive in four years. (able)', ['able'], 'will be able to.', 'Setze das fehlende Wort ein.'),
    L('She ___ come to the party. (konnte nicht)', ['couldn’t', 'could not'], 'couldn’t.', 'Setze das fehlende Wort ein.'),
    L('Every child has the ___ to go to school. (Recht)', ['right'], 'right.', 'Setze das fehlende Wort ein.'),
    L('All people are ___. (gleich)', ['equal'], 'equal.', 'Setze das fehlende Wort ein.'),
    L('Everybody should be ___ fairly. (behandelt)', ['treated'], 'treated.', 'Setze die Form ein.'),
    L('In the ___, women weren’t allowed to vote. (Vergangenheit)', ['past'], 'in the past.', 'Setze das fehlende Wort ein.'),
    L('Come to our class ___ on Friday! (Präsentation)', ['presentation'], 'presentation.', 'Setze das fehlende Wort ein.'),
    L('Do you want to find ___ more? (heraus)', ['out'], 'find out.', 'Setze das fehlende Wort ein.'),
    L('Children should be ___ from danger. (geschützt)', ['protected'], 'protected.', 'Setze die Form ein.'),
    K('Klicke alle Formen für Fähigkeit in der Vergangenheit an.', 'I *could* swim and he *was* *able* *to* open the door but she *couldn’t* come', 'could, was able to, couldn’t.'),
    K('Klicke alle Rechte an.', 'Every child has the right to *education* and *health* and *safety* and *play*', 'education, health, safety, play.'),
    K('Klicke alle Wörter an, die zu Gerechtigkeit passen.', 'Everyone should have *equal* *rights* and *freedom* without *discrimination*', 'equal, rights, freedom, discrimination.'),
    K('Klicke alle Zeitangaben an, die auf früher zeigen.', '*In* *the* *past* women couldn’t vote and *a* *hundred* *years* *ago* things were different', 'In the past, a hundred years ago.'),
    S('Ordne die Wörter zu einem Satz.', ['Every', 'child', 'has', 'the', 'right', 'to', 'play', 'safely'], 'Every child has the right to play safely.', true),
    S('Ordne die Wörter zu einem Satz.', ['Women', 'weren’t', 'allowed', 'to', 'vote', 'in', 'the', 'past'], 'Women weren’t allowed to vote in the past.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'will', 'be', 'able', 'to', 'drive', 'soon'], 'I will be able to drive soon.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'could', 'read', 'when', 'she', 'was', 'four'], 'She could read when she was four.', true),
    H('Every child has the right to go to school and to play. No child should have to work.', 'Was sollen Kinder nicht müssen?', ['arbeiten', 'spielen', 'lernen', 'essen'], 0, 'work.'),
    H('A hundred years ago, women weren’t allowed to vote. Today they are.', 'Was gilt heute?', ['Frauen dürfen wählen.', 'Frauen dürfen nicht wählen.', 'Niemand darf wählen.', 'Nur Männer dürfen wählen.'], 0, 'Women can vote.'),
    H('Know your rights! Come to our class presentation on Friday at ten o’clock in Room 12. Everyone is welcome.', 'Wann ist die Präsentation?', ['am Freitag um zehn Uhr', 'am Montag um zehn Uhr', 'am Freitag um zwölf Uhr', 'am Samstag um zehn Uhr'], 0, 'Friday at ten.'),
    D('Every child has the right to play.', ['Every child has the right to play.'], 'Jedes Kind hat das Recht zu spielen.'),
    D('I was able to finish the test.', ['I was able to finish the test.'], 'Ich konnte den Test beenden.'),
    D('Women weren’t allowed to vote.', ['Women weren’t allowed to vote.'], 'Frauen durften nicht wählen.')
  ]
});
