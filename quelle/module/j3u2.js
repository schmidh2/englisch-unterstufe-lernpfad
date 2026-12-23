/* Past Continuous, Pannen und Missgeschicke, Geschichten zu Ende erzählen. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u2'), {
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Past Continuous: was gerade lief', html: `
      <p>Das <b>Past Continuous</b> beschreibt, was zu einem <b>bestimmten Zeitpunkt in der Vergangenheit gerade im Gange war</b>: <i>At eight o’clock yesterday I was watching a film.</i> Du bildest es mit <b>was / were + -ing</b>.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('I was reading.') + '<br>' + V('They were walking home.'), 'Ich las gerade. Sie gingen gerade heim.'],
        ['Verneinung', V('She wasn’t sleeping.') + '<br>' + V('We weren’t listening.'), 'Sie schlief nicht. Wir hörten nicht zu.'],
        ['Frage', V('Was he playing?') + '<br>' + V('What were you doing?'), 'Spielte er gerade? Was hast du gerade gemacht?'],
        ['Kurzantwort', V('Yes, he was. / No, he wasn’t.') + '<br>' + V('Yes, we were. / No, we weren’t.'), 'Ja. / Nein.']
      ])}
      <p><b>was</b> bei <i>I, he, she, it</i>; <b>were</b> bei <i>you, we, they</i>. Die <b>-ing-Form</b> bildest du wie im Present Progressive: <i>run → running, make → making, lie → lying, study → studying</i>. Signalwörter: <i>at six o’clock, at that moment, all afternoon, when, while</i>. Zustandsverben (<i>know, like, want, believe</i>) stehen <b>nicht</b> im Past Continuous: <s>I was knowing</s> → <i>I knew.</i></p>` },
    { h: 'Past Continuous und Past Simple zusammen', html: `
      <p>Eine <b>längere Handlung</b> (Past Continuous) wird von einem <b>kurzen Ereignis</b> (Past Simple) <b>unterbrochen</b>. Mit <b>when</b> verbindest du beides, mit <b>while</b> zwei <b>gleichzeitig</b> laufende Handlungen:</p>
      ${tab(['Verbindung', 'Beispiel'], [
        ['Unterbrechung', V('I was cooking when the phone rang.') + ' · ' + V('When the phone rang, I was cooking.')],
        ['gleichzeitig', V('While Dad was reading, I was playing a game.')],
        ['Hintergrund + Ereignis', V('It was raining when we left.') + ' (Hintergrund: Regen, dann: wir gingen)']
      ])}
      <p>Merke: <b>Past Simple = Blitz ⚡, Past Continuous = Film 🎬</b>. Fragen für Geschichten: <i>What were you doing when it happened? Where were you going? Who was with you?</i> Eine <b>Geschichte</b> beginnt oft mit einer Szene im Past Continuous: <i>It was a stormy night and the wind was blowing. I was walking home when I heard a strange noise …</i></p>` },
    { h: 'Pannen und Missgeschicke erzählen', html: `
      <p>Ein kleines <b>Missgeschick</b> heißt <b>mishap</b>. Fast jede Pannengeschichte hat denselben Bau: Etwas lief gerade – und dann passierte es. Wörter dazu: ${V('mishap')} · ${V('to trip over')} · ${V('to spill')} · ${V('to drop')} · ${V('to slip')} · ${V('to knock over')} · ${V('puddle')} · ${V('embarrassing')} · ${V('luckily')} · ${V('suddenly')} (Missgeschick · stolpern über · verschütten · fallen lassen · ausrutschen · umstoßen · Pfütze · peinlich · glücklicherweise · plötzlich).</p>
      <p>Eine erfundene Geschichte: <i>Last Tuesday I was carrying a big pot of soup into the dining room. My grandparents were sitting at the table and my brother was telling a joke. I was laughing so much that I didn’t see the dog. He was sleeping in the doorway. I tripped over him, and the soup landed in Grandpa’s hat! Luckily, it was cold soup. Grandpa looked into his hat, took a spoon and said, “It needs salt.”</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Einstieg', V('You won’t believe what happened!') + ' · ' + V('It was so embarrassing!')],
        ['Zeit und Ort', V('At that moment, …') + ' · ' + V('At five o’clock, …')],
        ['Panne', V('Suddenly, …') + ' · ' + V('I tripped over …') + ' · ' + V('I knocked over …')],
        ['Schluss', V('In the end, …') + ' · ' + V('Luckily, …') + ' · ' + V('Everybody laughed.')]
      ])}
      <p><b>Tipp:</b> Eine Panne wirkt stärker, wenn du zuerst die ruhige Szene beschreibst (Past Continuous) und das Missgeschick in einem kurzen Satz folgt (Past Simple): <i>I was painting the ceiling when the ladder moved.</i></p>` },
    { h: 'Eine Geschichte zu Ende schreiben und Aussprache', html: `
      <p>Beim <b>Ende einer Geschichte</b> lösen sich die Spannungen. Gute Schlüsse haben oft: eine <b>Überraschung</b>, ein <b>Gefühl</b> und eine <b>Lehre</b> oder einen <b>offenen Blick nach vorn</b>.</p>
      <p>Zum Beispiel: <i>A boy was hanging up the washing when the wind took his favourite sock. It flew over the fence and landed on … the neighbour’s birthday cake. She was just blowing out the candles! She laughed, washed the sock and gave him a piece of cake. From that day on, he always used two pegs.</i></p>
      <p>Hilfreich beim Schreiben: <b>erst planen</b> (Wer? Wo? Was passiert? Wie endet es?), dann die Szene mit <b>was / were + -ing</b> beschreiben, das Ereignis mit dem <b>Past Simple</b> erzählen.</p>
      <p><b>Aussprache:</b> Der Unterschied zwischen <b>/w/</b> und <b>/v/</b> (kennst du aus ${kap('en0')}): <i>west</i> – <i>vest</i>, <i>wine</i> – <i>vine</i>, <i>worse</i> – <i>verse</i>. Bei <b>/w/</b> sind die Lippen <b>rund</b>, die Zähne berühren die Lippe nicht; bei <b>/v/</b> berühren die oberen Zähne die Unterlippe. Sprich ${V('very well')}, ${V('wet vest')}, ${V('We have a very wide window.')}</p>` }
  ],
  merke: `<ul>
    <li><b>Past Continuous = was / were + -ing</b> (<i>I was reading. They were playing.</i>) – was passierte gerade zu einem Zeitpunkt.</li>
    <li>Verneinung <i>wasn’t / weren’t</i>, Frage <i>Was he …? Were you …?</i></li>
    <li><b>when</b> (kurz unterbricht lang): <i>I was walking when I saw him.</i> · <b>while</b> (gleichzeitig): <i>While I was reading, he was cooking.</i></li>
    <li>Zustandsverben (know, like, want) nicht im Past Continuous.</li>
    <li>Geschichte: Szene (Past Continuous) – Ereignis (Past Simple) – Ende (Überraschung, Gefühl).</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I was read a book.')}</s> → ${E('I was reading a book.')} · <s>${E('They was playing football.')}</s> → ${E('They were playing football.')} · <s>${E('I was knowing the answer.')}</s> → ${E('I knew the answer.')} · <s>${E('When I was walking, I was seeing a rainbow.')}</s> → ${E('When I was walking, I saw a rainbow.')} · <s>${E('While I read, the phone rang.')}</s> (lange Handlung) → ${E('While I was reading, the phone rang.')}</p>`,
  eltern: `<ul>
    <li>Das <b>Past Continuous</b> hat im Deutschen keine eigene Form. Merkhilfe: „Ich war gerade dabei zu …“. Üben Sie mit der Frage: „What were you doing at seven o’clock yesterday?“</li>
    <li>Unterbrechungen: Eine Person erzählt, was sie gerade tat (Past Continuous), die andere ruft ein Ereignis (Past Simple): „I was cooking – the phone rang.“</li>
    <li>Kleine Missgeschicke hat jede Familie erlebt: Erzählen Sie einander eines auf Englisch. Die Geschichten im Kapitel sind erfunden.</li>
    <li>Die Aussprache von <b>w</b> und <b>v</b> ist für Deutschsprachige ungewohnt (v klingt wie unser „w“, w wie „u“): bitte mit 🔊 üben.</li></ul>`,
  karten: [
    ['mishap', 'Missgeschick'], ['trip over', 'stolpern über'], ['spill', 'verschütten'], ['slip', 'ausrutschen'], ['knock over', 'umstoßen'], ['puddle', 'Pfütze'], ['embarrassing', 'peinlich'], ['suddenly', 'plötzlich'], ['luckily', 'glücklicherweise'],
    ['You won’t believe what happened!', 'Du wirst nicht glauben, was passiert ist!'], ['at that moment', 'in diesem Augenblick'], ['I was reading.', 'Ich las gerade.'],
    ['They were walking home.', 'Sie gingen gerade heim.'], ['What were you doing?', 'Was hast du gerade gemacht?'], ['I was cooking when the phone rang.', 'Ich kochte gerade, als das Telefon läutete.'], ['while', 'während'], ['when', 'als'],
    ['drop', 'fallen lassen'], ['ladder', 'Leiter'], ['fence', 'Zaun'], ['In the end, …', 'Am Ende …'], ['To my surprise, …', 'Zu meiner Überraschung …'], ['Everybody laughed.', 'Alle lachten.']
  ],
  pool: [
    A('Wie bildest du das Past Continuous?', ['was / were + -ing', 'did + Grundform', 'have + Past Participle', 'had + Past Participle'], 0, 'was / were + -ing.'),
    A('Welcher Satz ist richtig?', ['I was reading a book.', 'I were reading a book.', 'I was read a book.', 'I did reading a book.'], 0, 'I → was.'),
    A('Welcher Satz ist richtig?', ['They were walking home.', 'They was walking home.', 'They were walk home.', 'They are walking home.'], 0, 'they → were.'),
    A('Wie sagst du „Sie schlief nicht“?', ['She wasn’t sleeping.', 'She weren’t sleeping.', 'She didn’t sleeping.', 'She not was sleeping.'], 0, 'wasn’t + -ing.'),
    A('Wie fragst du „Was hast du gerade gemacht?“', ['What were you doing?', 'What was you doing?', 'What did you doing?', 'What are you do?'], 0, 'were you doing.'),
    A('Welches Wort passt? I was cooking ___ the phone rang.', ['when', 'while', 'during', 'since'], 0, 'Unterbrechung: when.'),
    A('Welches Wort passt? ___ Dad was reading, I was playing.', ['While', 'When', 'Since', 'After'], 0, 'gleichzeitig: While.'),
    A('Welcher Satz ist richtig?', ['I was walking when I saw a rainbow.', 'I was walking when I was seeing a rainbow.', 'I walked when I was seeing a rainbow.', 'I walking when I saw a rainbow.'], 0, 'kurzes Ereignis: Past Simple.'),
    A('Welches Verb steht nicht im Past Continuous?', ['know', 'run', 'play', 'read'], 0, 'Zustandsverb.'),
    A('Wie schreibst du die -ing-Form von „run“?', ['running', 'runing', 'runming', 'runs'], 0, 'Verdopplung.'),
    A('Wie schreibst du die -ing-Form von „make“?', ['making', 'makeing', 'makking', 'maken'], 0, 'e fällt weg.'),
    A('Was bedeutet „mishap“?', ['Missgeschick', 'Unglücksfall mit Verletzten', 'Ereignis', 'Zeugnis'], 0, 'mishap = kleines Missgeschick.'),
    A('Was bedeutet „suddenly“?', ['plötzlich', 'langsam', 'zufrieden', 'hoffentlich'], 0, 'suddenly = plötzlich.'),
    A('Was bedeutet „trip over something“?', ['über etwas stolpern', 'über etwas reden', 'eine Reise machen', 'etwas umdrehen'], 0, 'trip over = stolpern über.'),
    A('Wie sprichst du „vest“ aus?', ['mit Zähnen auf der Unterlippe (/v/)', 'mit rund geformten Lippen (/w/)', 'wie „f“', 'wie „b“'], 0, '/v/: Zähne an der Unterlippe.'),
    Z('Past Continuous oder Past Simple?', ['Past Continuous', 'Past Simple'], [['was walking', 0], ['saw', 1], ['were playing', 0], ['rang', 1], ['was raining', 0], ['arrived', 1]], 'was / were + -ing = Continuous.'),
    Z('Welche Verbindung passt?', ['when (Unterbrechung)', 'while (gleichzeitig)'], [['I was cooking ___ the phone rang.', 0], ['___ I was cooking, Dad was reading.', 1], ['She was sleeping ___ the alarm went off.', 0], ['___ they were playing, we were watching.', 1]], 'when / while.'),
    Z('Zeit oder Missgeschick?', ['Zeitangabe', 'Missgeschick'], [['at that moment', 0], ['at six o’clock', 0], ['all afternoon', 0], ['spill the milk', 1], ['slip on the ice', 1], ['knock over a vase', 1]], 'Zeit / Panne.'),
    Z('Mit oder ohne Past Continuous?', ['kann im Past Continuous stehen', 'steht nicht im Past Continuous'], [['run', 0], ['read', 0], ['play', 0], ['know', 1], ['want', 1], ['believe', 1]], 'Zustandsverben nicht.'),
    L('I ___ reading when you called. (be)', ['was'], 'I → was.', 'Setze was oder were ein.'),
    L('They ___ walking home. (be)', ['were'], 'they → were.', 'Setze was oder were ein.'),
    L('She wasn’t ___ . (sleep, -ing)', ['sleeping'], 'sleep → sleeping.', 'Setze die -ing-Form ein.'),
    L('What ___ you doing at eight? (be)', ['were'], 'you → were.', 'Setze was oder were ein.'),
    L('I was cooking ___ the phone rang. (als)', ['when'], 'kurzes Ereignis.', 'Setze when oder while ein.'),
    L('___ Dad was reading, I was playing. (während)', ['While'], 'gleichzeitig.', 'Setze when oder while ein.'),
    L('We were ___ to the shop. (run, -ing)', ['running'], 'run → running.', 'Setze die -ing-Form ein.'),
    L('It was ___ when we left. (rain, -ing)', ['raining'], 'rain → raining.', 'Setze die -ing-Form ein.'),
    L('A girl was ___ after me. (run, -ing)', ['running'], 'running.', 'Setze die -ing-Form ein.'),
    L('I slipped in a ___. (Pfütze)', ['puddle'], 'puddle.', 'Setze das fehlende Wort ein.'),
    L('___ nobody was hurt. (Glücklicherweise)', ['Luckily'], 'Luckily.', 'Setze das fehlende Wort ein.'),
    L('To my ___, Grandpa laughed. (Überraschung)', ['surprise'], 'to my surprise.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Formen des Past Continuous an.', 'I *was* *reading* and they *were* *playing* when the phone rang', 'was reading, were playing.'),
    K('Klicke die kurzen Ereignisse (Past Simple) an.', 'I was walking home when I *saw* a rainbow and then it *started* to rain and I *ran*', 'saw, started, ran.'),
    K('Klicke alle Missgeschicke (Verben) an.', 'First I *slipped* on the stairs then I *dropped* my bag and *spilled* my tea before school', 'slipped, dropped, spilled.'),
    K('Klicke alle Zeitwörter an.', 'At *six* *o’clock* we were eating and *at* *that* *moment* the lights went out', 'six o’clock, at that moment.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'was', 'reading', 'a', 'book'], 'I was reading a book.', true),
    S('Ordne die Wörter zu einem Satz.', ['They', 'were', 'walking', 'home', 'together'], 'They were walking home together.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'were', 'you', 'doing', 'at', 'eight'], 'What were you doing at eight?', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'was', 'cooking', 'when', 'the', 'phone', 'rang'], 'I was cooking when the phone rang.', true),
    H('I was carrying a pot of soup when I tripped over the dog. The soup landed in Grandpa’s hat!', 'Wo landete die Suppe?', ['in Opas Hut', 'auf dem Hund', 'auf dem Tisch', 'im Kübel'], 0, 'in Grandpa’s hat.'),
    H('At eight o’clock yesterday, I was having dinner. My brother was doing his homework and my sister was watching TV.', 'Was machte die Schwester?', ['fernsehen', 'Hausübung machen', 'essen', 'schlafen'], 0, 'watching TV.'),
    H('It was raining when we left, so we were all wet when we arrived.', 'Wie waren sie, als sie ankamen?', ['nass', 'müde', 'hungrig', 'zu spät'], 0, 'wet.'),
    D('I was reading when you called.', ['I was reading when you called.'], 'Ich las gerade, als du angerufen hast.'),
    D('What were you doing at eight o’clock?', ['What were you doing at eight o’clock?', 'What were you doing at eight?'], 'Was hast du um acht gemacht?'),
    D('I tripped over the dog.', ['I tripped over the dog.'], 'Ich stolperte über den Hund.')
  ]
});
