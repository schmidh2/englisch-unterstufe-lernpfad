/* More! 4, Unit 8: What I like (Lebenserfahrungen, Present Perfect und Past Simple, Zeitangaben, Entschuldigung). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u8'), {
  kurz: 'Über Lebenserfahrungen und Sammlungen sprechen, Present Perfect und Past Simple unterscheiden, Zeitangaben richtig verwenden und eine Entschuldigung schreiben.',
  voraus: ['j2u12', 'j2u14'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'S4a', 'S4b', 'M'],
  inhalt: [
    { h: 'Present Perfect oder Past Simple? (Wiederholung)', html: `
      <p>Beide Zeiten sprechen über die Vergangenheit, aber aus <b>anderer Sicht</b>:</p>
      ${tab(['Present Perfect (have / has + Past Participle)', 'Past Simple'], [
        ['Zeitpunkt <b>nicht wichtig</b> oder <b>unbestimmt</b>: ' + V('I’ve been to Rome.'), 'Zeitpunkt <b>genannt</b>: ' + V('I went to Rome in 2022.')],
        ['Ergebnis oder Erfahrung zählt <b>jetzt</b>: ' + V('She’s lost her phone.'), 'Abgeschlossene Handlung in der Vergangenheit: ' + V('She lost her phone yesterday.')],
        ['Zeitraum, der <b>bis jetzt</b> dauert: ' + V('I’ve lived here for six years.'), 'Zeitraum, der <b>vorbei</b> ist: ' + V('I lived in Linz for six years.') + ' (jetzt nicht mehr)']
      ])}
      <p><b>Regel für die Praxis:</b> Siehst du eine <b>feste Zeitangabe der Vergangenheit</b> (<i>yesterday, last week, in 2020, two days ago, when I was ten</i>), nimmst du das <b>Past Simple</b>. Mit <b>ever, never, just, already, yet, so far, today, this week</b> (der Zeitraum ist noch nicht vorbei) nimmst du das <b>Present Perfect</b>.</p>` },
    { h: 'Zeitangaben: for, since, ago, ever, never, yet', html: `
      <p>Diese kleinen Wörter entscheiden, welche Zeit du brauchst:</p>
      ${tab(['Wort', 'Zeit', 'Beispiel'], [
        ['<b>ago</b> (vor)', 'Past Simple', V('I started piano lessons three years ago.')],
        ['<b>last week / in 2020 / yesterday</b>', 'Past Simple', V('We moved here last year.')],
        ['<b>for</b> (seit, Dauer)', 'Present Perfect', V('I’ve played the guitar for two years.')],
        ['<b>since</b> (seit, Startpunkt)', 'Present Perfect', V('I’ve played the guitar since 2023.')],
        ['<b>ever / never</b>', 'Present Perfect', V('Have you ever eaten sushi?') + ' · ' + V('I’ve never been to London.')],
        ['<b>just / already / yet</b>', 'Present Perfect', V('I’ve just finished.') + ' · ' + V('She’s already left.') + ' · ' + V('Have you done it yet?')]
      ])}
      <p><b>for</b> sagt, <b>wie lange</b> (<i>for two hours, for a week</i>), <b>since</b> sagt, <b>seit wann</b> (<i>since Monday, since 2019, since I was six</i>). Im Deutschen sagst du beides „seit“, im Englischen musst du wählen. Frage: <i>How long have you lived here?</i> – <i>For ten years. / Since 2016.</i></p>` },
    { h: 'Erfahrungen: Have you ever …? und das Interview', html: `
      <p>Mit <b>Have you ever …?</b> fragst du nach <b>Erfahrungen im Leben</b>. Antworte kurz mit dem Present Perfect, dann erzähle Details im <b>Past Simple</b>:</p>
      <p><i>– Have you ever been to a concert? – Yes, I have. I went to one last summer. – Who did you see? – A local band called The Greens. They were great!</i></p>
      ${tab(['Muster', 'Beispiele'], [
        ['Frage', V('Have you ever climbed a mountain?') + ' · ' + V('Has she ever met a famous person?')],
        ['Ja-Antwort', V('Yes, I have. I climbed Mount Rax last year.')],
        ['Nein-Antwort', V('No, I haven’t. / No, never.') + ' · ' + V('I’ve never tried it.')],
        ['Nachfragen', V('When did you do that?') + ' · ' + V('What was it like?') + ' · ' + V('Did you like it?')]
      ])}
      <p>Für ein <b>Interview</b> bereite 5 bis 6 Fragen vor (<i>Have you ever …? How long have you …? Why do you …?</i>), höre zu und frage nach (<i>Really? Tell me more!</i>). Wortschatz zu Hobbys und Sammlungen: ${V('collection')} · ${V('to collect')} · ${V('rare')} · ${V('valuable')} · ${V('hobby')} · ${V('stamps')} · ${V('coins')} · ${V('records')} (Sammlung · sammeln · selten · wertvoll · Hobby · Briefmarken · Münzen · Schallplatten).</p>
      <p>Eine kleine erfundene Geschichte: <i>Mr Brandt has collected old clocks for forty years. He has bought clocks from many countries. Last month he found a very rare clock in a small shop. He paid a lot of money for it, but he has never regretted it.</i> Hier siehst du beides: <i>has collected / has bought</i> (bis jetzt) und <i>found / paid</i> (feste Zeit).</p>` },
    { h: 'Eine Entschuldigung schreiben', html: `
      <p>Wenn du etwas kaputt gemacht oder jemanden enttäuscht hast, schreibst du eine <b>Entschuldigung</b> (note of apology). Sie ist <b>kurz, ehrlich und freundlich</b>: sage, <b>was</b> passiert ist, dass es dir <b>leidtut</b>, und was du <b>tun wirst</b>.</p>
      <p>Muster (erfunden): <i>Dear Mrs Gruber, I’m writing to say sorry. Yesterday I was playing football in the garden and I broke your window. I didn’t do it on purpose. I’m really sorry. I’ve told my parents and we’d like to pay for the window. It won’t happen again. Yours sincerely, Max</i></p>
      ${tab(['Teil', 'Formel'], [
        ['Anrede', V('Dear Mrs Gruber,')],
        ['Entschuldigen', V('I’m writing to say sorry.') + ' · ' + V('I’m really sorry that …') + ' · ' + V('I apologise for …')],
        ['Erklären', V('I didn’t do it on purpose.') + ' · ' + V('It was an accident.')],
        ['Wiedergutmachung', V('I’d like to pay for it.') + ' · ' + V('It won’t happen again.')],
        ['Schluss', V('Yours sincerely, Max')]
      ])}
      <p>Beachte: Im Muster erzählt <b>Past Continuous + Past Simple</b> (<i>was playing … broke</i>), und das <b>Present Perfect</b> (<i>I’ve told my parents</i>) sagt, was <b>jetzt</b> schon getan ist.</p>` }
  ],
  merke: `<ul>
    <li><b>Past Simple</b> mit fester Zeitangabe der Vergangenheit (<i>yesterday, last week, in 2020, ago</i>); <b>Present Perfect</b> mit <i>ever, never, just, already, yet, so far, for, since</i>.</li>
    <li><b>for</b> = wie lange (<i>for two years</i>); <b>since</b> = seit wann (<i>since 2023</i>). Beides sagst du im Deutschen „seit“.</li>
    <li><b>Have you ever …?</b> fragt nach Erfahrungen; Details dann im Past Simple.</li>
    <li>Present Perfect = Bezug zu jetzt; Past Simple = abgeschlossen mit Zeitpunkt.</li>
    <li>Entschuldigung: <i>I’m writing to say sorry. I didn’t do it on purpose. It won’t happen again.</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('I have seen him yesterday.')}</s> → ${E('I saw him yesterday.')} · <s>${E('I live here since 2016.')}</s> → ${E('I’ve lived here since 2016.')} · <s>${E('I’ve lived here since ten years.')}</s> → ${E('I’ve lived here for ten years.')} · <s>${E('Did you ever eat sushi?')}</s> → ${E('Have you ever eaten sushi?')} · <s>${E('I’ve started three years ago.')}</s> → ${E('I started three years ago.')} · <s>${E('I didn’t see him yet.')}</s> → ${E('I haven’t seen him yet.')}</p>`,
  eltern: `<ul>
    <li>Das <b>Present Perfect</b> bleibt eines der schwierigsten Themen, weil das Deutsche beide Fälle mit dem Perfekt erzählt. Merksatz: „Mit gestern, letzte Woche, vor drei Jahren → Past Simple.“</li>
    <li><b>for</b> und <b>since</b> sind im Deutschen beide „seit“: for = Dauer (seit zwei Jahren), since = Startpunkt (seit 2023).</li>
    <li>Spielen Sie „Have you ever …?“ mit Ihrem Kind: Jeder fragt abwechselnd nach einer Erfahrung (Urlaub, Tiere, Sport). Dann folgt die Nachfrage im Past Simple („When did you do that?“).</li>
    <li>Die Entschuldigung eignet sich als kurze Schreibübung; die Beispiele sind erfunden und harmlos.</li></ul>`,
  karten: [
    ['collection', 'Sammlung'], ['collect', 'sammeln'], ['rare', 'selten'], ['valuable', 'wertvoll'], ['hobby', 'Hobby'], ['stamps', 'Briefmarken'], ['coins', 'Münzen'], ['records', 'Schallplatten'],
    ['ever', 'jemals'], ['never', 'nie'], ['just', 'gerade eben'], ['already', 'schon'], ['yet', 'schon, noch (nicht)'], ['for two years', 'seit zwei Jahren (Dauer)'], ['since 2023', 'seit 2023 (Zeitpunkt)'], ['ago', 'vor (zeitlich)'],
    ['Have you ever been to London?', 'Warst du schon einmal in London?'], ['How long have you lived here?', 'Wie lange wohnst du schon hier?'], ['on purpose', 'absichtlich'], ['by accident', 'aus Versehen'],
    ['I’m writing to say sorry.', 'Ich schreibe, um mich zu entschuldigen.'], ['I apologise for …', 'Ich entschuldige mich für …'], ['It won’t happen again.', 'Es wird nicht wieder vorkommen.'], ['regret', 'bereuen']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['I saw him yesterday.', 'I have seen him yesterday.', 'I have saw him yesterday.', 'I see him yesterday.'], 0, 'yesterday → Past Simple.'),
    A('Welcher Satz ist richtig?', ['I’ve lived here for ten years.', 'I live here for ten years.', 'I’ve lived here since ten years.', 'I lived here since ten years.'], 0, 'Dauer: for + Present Perfect.'),
    A('Welcher Satz ist richtig?', ['I’ve played the guitar since 2023.', 'I’ve played the guitar for 2023.', 'I play the guitar since 2023.', 'I played the guitar since 2023.'], 0, 'Startpunkt: since.'),
    A('Wie fragst du nach einer Erfahrung?', ['Have you ever eaten sushi?', 'Did you ever eat sushi?', 'Do you ever eaten sushi?', 'Are you ever eaten sushi?'], 0, 'Have you ever + Participle?'),
    A('Welcher Satz ist richtig?', ['I started piano three years ago.', 'I’ve started piano three years ago.', 'I have starting piano three years ago.', 'I start piano three years ago.'], 0, 'ago → Past Simple.'),
    A('Welcher Satz ist richtig?', ['I haven’t seen him yet.', 'I didn’t see him yet.', 'I don’t see him yet.', 'I haven’t saw him yet.'], 0, 'yet + Present Perfect.'),
    A('Welcher Satz ist richtig?', ['She has just finished.', 'She just has finish.', 'She has finish just.', 'She is just finish.'], 0, 'has just + Participle.'),
    A('Wie fragst du „Wie lange wohnst du schon hier?“', ['How long have you lived here?', 'How long do you live here?', 'How long did you live here?', 'Since when you live here?'], 0, 'Present Perfect.'),
    A('Was bedeutet „on purpose“?', ['absichtlich', 'aus Versehen', 'zum Zweck', 'zufällig'], 0, 'on purpose = absichtlich.'),
    A('Was bedeutet „by accident“?', ['aus Versehen', 'absichtlich', 'bei einem Unfall nur', 'sofort'], 0, 'by accident = aus Versehen.'),
    A('Was bedeutet „rare“ in „a rare coin“?', ['selten', 'roh', 'billig', 'alt'], 0, 'rare = selten.'),
    A('Wie beginnst du eine Entschuldigung freundlich?', ['I’m writing to say sorry.', 'I want my money back.', 'It was not my fault at all.', 'You should be more careful.'], 0, 'ehrlich und freundlich.'),
    A('Welcher Satz passt in eine Entschuldigung?', ['It won’t happen again.', 'I did it on purpose.', 'I don’t care.', 'It was your fault.'], 0, 'Versprechen.'),
    A('Welches Wort passt? I’ve never ___ to London.', ['been', 'be', 'was', 'went'], 0, 'been = Past Participle von be.'),
    A('Welche Zeit steht nach „last year“?', ['Past Simple', 'Present Perfect', 'Present Simple', 'Past Perfect'], 0, 'last year = fester Zeitpunkt.'),
    Z('Present Perfect oder Past Simple?', ['Present Perfect', 'Past Simple'], [['I’ve been to Rome.', 0], ['I went to Rome in 2022.', 1], ['She has just left.', 0], ['She left an hour ago.', 1], ['Have you ever tried it?', 0], ['When did you try it?', 1]], 'ever, just → Present Perfect; in 2022, ago, when → Past Simple.'),
    Z('for oder since?', ['for (Dauer)', 'since (Startpunkt)'], [['two hours', 0], ['a week', 0], ['ten years', 0], ['Monday', 1], ['2019', 1], ['I was six', 1]], 'for + Dauer; since + Startpunkt.'),
    Z('Welche Zeitangabe passt zu welcher Zeit?', ['Past Simple', 'Present Perfect'], [['yesterday', 0], ['last week', 0], ['three days ago', 0], ['ever', 1], ['already', 1], ['so far', 1]], 'feste Zeit / Zeitraum bis jetzt.'),
    Z('Sammlung: Was wird gesammelt?', ['Papier und Metall', 'Musik und Spiele'], [['stamps', 0], ['coins', 0], ['banknotes', 0], ['records', 1], ['video games', 1], ['CDs', 1]], 'stamps, coins, banknotes / records, video games, CDs.'),
    L('I’ve lived here ___ ten years. (for / since)', ['for'], 'Dauer: for.', 'Setze for oder since ein.'),
    L('I’ve lived here ___ 2016. (for / since)', ['since'], 'Startpunkt: since.', 'Setze for oder since ein.'),
    L('I started the guitar three years ___.', ['ago'], 'ago = vor.', 'Setze das fehlende Wort ein.'),
    L('Have you ___ been to London? (jemals)', ['ever'], 'ever.', 'Setze das fehlende Wort ein.'),
    L('I have ___ been to Spain. (nie)', ['never'], 'never.', 'Setze das fehlende Wort ein.'),
    L('She has ___ finished her homework. (gerade eben)', ['just'], 'just.', 'Setze das fehlende Wort ein.'),
    L('Have you done it ___? (schon)', ['yet'], 'yet in Fragen.', 'Setze das fehlende Wort ein.'),
    L('They have ___ left. (schon)', ['already'], 'already.', 'Setze das fehlende Wort ein.'),
    L('I have ___ to a concert. (be)', ['been'], 'be – been.', 'Setze das Past Participle ein.'),
    L('We ___ to Italy last summer. (go)', ['went'], 'Past Simple: went.', 'Setze die Form ein.'),
    L('It was an accident. I didn’t do it on ___.', ['purpose'], 'on purpose.', 'Setze das fehlende Wort ein.'),
    L('I’m ___ sorry. It won’t happen again. (wirklich)', ['really'], 'really sorry.', 'Setze das fehlende Wort ein.'),
    L('Mr Brandt has ___ old clocks for forty years. (collect)', ['collected'], 'collect → collected.', 'Setze das Past Participle ein.'),
    L('I broke your window ___ accident. (aus Versehen)', ['by'], 'by accident.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Wörter an, die zum Present Perfect passen.', 'I have *never* been there and she has *already* left and he has *just* arrived but we have not eaten *yet*', 'never, already, just, yet.'),
    K('Klicke alle Wörter an, die zum Past Simple passen.', 'We went there *yesterday* and she called *two* days *ago* and he left *last* week', 'yesterday, two, ago, last.'),
    K('Klicke alle Wörter an, die zu Sammlungen passen.', 'He *collects* *stamps* and *coins* and his *collection* is *rare*', 'collects, stamps, coins, collection, rare.'),
    K('Klicke alle Wörter an, die in eine Entschuldigung passen.', 'I am *sorry* and I did not do it on *purpose* and it *won’t* happen *again*', 'sorry, purpose, won’t, again.'),
    S('Ordne die Wörter zu einer Frage.', ['Have', 'you', 'ever', 'been', 'to', 'London'], 'Have you ever been to London?', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'have', 'lived', 'here', 'for', 'ten', 'years'], 'I have lived here for ten years.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'left', 'an', 'hour', 'ago'], 'She left an hour ago.', true),
    S('Ordne die Wörter zu einem Satz.', ['I’m', 'writing', 'to', 'say', 'sorry'], 'I’m writing to say sorry.', true),
    H('Have you ever been to a concert? – Yes, I have. I went to one last summer.', 'Wann war die Person im Konzert?', ['letzten Sommer', 'letzten Winter', 'gestern', 'noch nie'], 0, 'last summer.'),
    H('I’ve collected stamps since I was seven. I have more than three hundred.', 'Seit wann sammelt die Person?', ['seit sie sieben war', 'seit drei Jahren', 'seit letzter Woche', 'seit 300 Tagen'], 0, 'since I was seven.'),
    H('I’m really sorry. I broke your window by accident and I would like to pay for it.', 'Was möchte die Person tun?', ['das Fenster bezahlen', 'ein neues Fenster kaufen und weglaufen', 'nichts tun', 'den Nachbarn anrufen'], 0, 'pay for it.'),
    D('Have you ever been to London?', ['Have you ever been to London?'], 'Warst du schon einmal in London?'),
    D('I’ve lived here for ten years.', ['I’ve lived here for ten years.', 'I have lived here for ten years.'], 'Ich wohne seit zehn Jahren hier.'),
    D('It won’t happen again.', ['It won’t happen again.', 'It will not happen again.'], 'Es kommt nicht wieder vor.')
  ]
});
