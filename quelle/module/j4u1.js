/* More! 4, Unit 1: The Emerald Isle (Irland, Past Continuous wiederholen, Überraschung und Interesse zeigen). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u1'), {
  kurz: 'Über Irland sprechen, Past Continuous (was / were + -ing) wiederholen, Überraschung und Interesse zeigen, eine Postkarte schreiben.',
  voraus: ['en16', 'j2u8'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'S4a', 'S4b', 'M', 'K'],
  inhalt: [
    { h: 'Past Continuous: was ich gerade getan habe, als etwas passierte', html: `
      <p>Das <b>Past Continuous</b> beschreibt, was in der Vergangenheit <b>gerade im Gange war</b>. Du bildest es mit <b>was / were</b> und der <b>-ing-Form</b>: <i>I was reading when you called.</i> Es sieht aus wie das Present Progressive, nur steht <i>was / were</i> statt <i>am / is / are</i>.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('I was walking along the beach.') + '<br>' + V('They were singing.'), 'Ich ging gerade am Strand entlang. Sie sangen gerade.'],
        ['Verneinung', V('She wasn’t listening.') + '<br>' + V('We weren’t sleeping.'), 'Sie hörte nicht zu. Wir schliefen nicht.'],
        ['Frage', V('Was he working?') + '<br>' + V('What were you doing at eight?'), 'Arbeitete er gerade? Was hast du um acht gemacht?'],
        ['Kurzantwort', V('Yes, he was. / No, he wasn’t.') + '<br>' + V('Yes, we were. / No, we weren’t.'), 'Ja. / Nein.']
      ])}
      <p><b>was</b> gehört zu <i>I / he / she / it</i>, <b>were</b> zu <i>you / we / they</i>. Die Schreibung der -ing-Form kennst du: <i>run → running, make → making, study → studying</i>.</p>` },
    { h: 'while und when: zwei Dinge gleichzeitig oder eines unterbricht das andere', html: `
      <p>Mit <b>while</b> (während) verbindest du zwei Handlungen, die <b>gleichzeitig</b> liefen: <i>While Mum was cooking, I was doing my homework.</i> Mit <b>when</b> (als) kommt etwas <b>Kurzes</b> dazu, das die lange Handlung unterbricht: <i>I was doing my homework when the phone rang.</i> Die lange Handlung steht im <b>Past Continuous</b>, die kurze im <b>Past Simple</b>.</p>
      ${tab(['Situation', 'Satz'], [
        ['gleichzeitig (zwei lange Handlungen)', V('While we were walking, it was getting dark.')],
        ['lange Handlung + kurzes Ereignis', V('I was walking home when I saw a rainbow.')],
        ['Satzstellung', V('When I saw a rainbow, I was walking home.') + ' (Komma, wenn der when-Satz vorne steht)']
      ])}
      <p>Eselsbrücke: Das <b>Past Simple</b> ist ein <b>Blitz</b> ⚡ (kurz), das <b>Past Continuous</b> ist ein <b>Film</b> 🎬 (läuft eine Weile). <i>I was watching a film when the lights went out.</i></p>` },
    { h: 'Ireland: die „Emerald Isle“', html: `
      <p>Irland heißt wegen seiner grünen Wiesen auch <b>the Emerald Isle</b> (die Smaragdinsel). Hier eine kleine Landeskunde mit eigenen, einfachen Sätzen:</p>
      ${tab(['English', 'Deutsch'], [
        [V('Ireland is an island in the west of Europe.'), 'Irland ist eine Insel im Westen Europas.'],
        [V('The capital is Dublin. Galway is a city on the west coast.'), 'Die Hauptstadt ist Dublin. Galway ist eine Stadt an der Westküste.'],
        [V('Two languages are official: Irish and English.'), 'Zwei Sprachen sind Amtssprachen: Irisch und Englisch.'],
        [V('On 17 March people celebrate St Patrick’s Day.'), 'Am 17. März feiert man den St Patrick’s Day.'],
        [V('The shamrock, a small green plant with three leaves, is a symbol of Ireland.'), 'Das Kleeblatt ist ein Symbol Irlands.'],
        [V('The writer Oscar Wilde was born in Dublin in 1854.'), 'Der Schriftsteller Oscar Wilde wurde 1854 in Dublin geboren.']
      ])}
      <p>Achtung: Die <b>Republic of Ireland</b> (Hauptstadt Dublin) ist ein eigener Staat, <b>Northern Ireland</b> gehört zum Vereinigten Königreich. Sag also nicht einfach „Irland ist in Großbritannien“. Gesprochen wird das „th“ in <i>the Emerald Isle</i> wie in Unit 6 (Band 3): Zunge zwischen die Zähne.</p>` },
    { h: 'Überraschung und Interesse zeigen; eine Postkarte schreiben', html: `
      <p>Im Gespräch zeigst du mit kleinen Wörtern, dass du zuhörst. Das klingt <b>freundlich</b> und hält das Gespräch am Laufen.</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Überraschung', V('Really?') + ' · ' + V('No way!') + ' · ' + V('You’re joking!') + ' · ' + V('That’s amazing!') + ' · ' + V('I can’t believe it!')],
        ['Interesse', V('Tell me more!') + ' · ' + V('That sounds interesting.') + ' · ' + V('What happened next?') + ' · ' + V('How did you feel?')],
        ['Nachfragen', V('Sorry, could you say that again?') + ' · ' + V('Can you repeat that, please?')]
      ])}
      <p>Eine <b>Postkarte</b> (erfunden): <i>Dear Nina, Greetings from Galway! We arrived on Monday. While we were walking along the harbour, we saw a street band. The music was fantastic! In my opinion, Ireland is a wonderful country, but it rains a lot. I’m having a great time. See you soon! Love, Jana</i></p>
      <p>Aufbau: Anrede (<i>Dear …,</i>) – Ort und Gruß – ein Erlebnis (Past Simple / Past Continuous) – deine Meinung (<i>In my opinion …, I think …</i>) – Schluss (<i>See you soon! Love, …</i>).</p>
      <p><b>Aussprache (Sounds right):</b> Im schnellen Englisch „verschluckt“ man oft Laute (Elision): <i>next week</i> klingt wie „nex week“, <i>friends</i> wie „frens“. Das musst du nicht nachmachen, aber so kannst du Muttersprachler besser verstehen.</p>` }
  ],
  merke: `<ul>
    <li><b>Past Continuous = was / were + -ing</b> (<i>I was reading. They were playing.</i>). Verneinung <i>wasn’t / weren’t</i>, Frage <i>Was he …? Were you …?</i></li>
    <li><b>while</b> = gleichzeitig; <b>when</b> = ein kurzes Ereignis unterbricht (<i>I was walking when I saw …</i>).</li>
    <li>Past Continuous = Film 🎬 (läuft), Past Simple = Blitz ⚡ (kurz).</li>
    <li>Überraschung: <i>Really? No way! That’s amazing!</i> · Interesse: <i>Tell me more! That sounds interesting.</i></li>
    <li>Republic of Ireland (Dublin) ≠ Northern Ireland (UK); St Patrick’s Day am 17. März.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I was read a book when you called.')}</s> → ${E('I was reading a book when you called.')} · <s>${E('They was playing football.')}</s> → ${E('They were playing football.')} · <s>${E('While I walked, it began to rain.')}</s> (wenn das Gehen länger dauert) → ${E('While I was walking, it began to rain.')} · <s>${E('I was seeing a rainbow.')}</s> (kurzes Ereignis) → ${E('I saw a rainbow.')} · <s>${E('When I was coming home, I was seeing him.')}</s> → ${E('When I was coming home, I saw him.')}</p>`,
  eltern: `<ul>
    <li>Das <b>Past Continuous</b> gibt es im Deutschen nicht als eigene Form („ich war gerade am Lesen“ kommt ihm am nächsten). Üben Sie mit Alltagsfragen: <i>What were you doing at six o’clock yesterday?</i></li>
    <li>Merkhilfe: <b>while</b> = „während“, <b>when</b> = „als“. Die lange Handlung kommt ins Past Continuous, die kurze ins Past Simple.</li>
    <li>Zum Thema Irland kann Ihr Kind eine Landkarte ansehen: Dublin, Galway, die Irische See. Die Landeskunde in diesem Kapitel ist bewusst einfach gehalten.</li>
    <li>Die Aussprache bitte mit 🔊 anhören; Muttersprachler sprechen schneller und „verschlucken“ Laute.</li></ul>`,
  karten: [
    ['island', 'Insel'], ['capital', 'Hauptstadt'], ['coast', 'Küste'], ['harbour', 'Hafen'], ['official language', 'Amtssprache'], ['shamrock', 'Kleeblatt'], ['history', 'Geschichte'], ['writer', 'Schriftsteller/in'],
    ['while', 'während'], ['when', 'als, wenn'], ['I was reading.', 'Ich las gerade.'], ['They were singing.', 'Sie sangen gerade.'], ['Was he working?', 'Arbeitete er gerade?'], ['She wasn’t listening.', 'Sie hörte nicht zu.'],
    ['Really?', 'Wirklich?'], ['No way!', 'Auf keinen Fall! / Echt nicht!'], ['That’s amazing!', 'Das ist toll!'], ['Tell me more!', 'Erzähl mir mehr!'], ['That sounds interesting.', 'Das klingt interessant.'],
    ['What happened next?', 'Was geschah dann?'], ['Dear Nina,', 'Liebe Nina,'], ['Greetings from Galway!', 'Grüße aus Galway!'], ['See you soon!', 'Bis bald!'], ['in my opinion', 'meiner Meinung nach']
  ],
  pool: [
    A('Wie bildest du das Past Continuous?', ['was / were + -ing', 'did + Grundform', 'have + Past Participle', 'will + Grundform'], 0, 'was / were + -ing.'),
    A('Welcher Satz ist richtig?', ['She was reading a book.', 'She were reading a book.', 'She was read a book.', 'She did reading a book.'], 0, 'she + was + -ing.'),
    A('Welcher Satz ist richtig?', ['They were playing football.', 'They was playing football.', 'They were play football.', 'They are playing football.'], 0, 'they + were + -ing.'),
    A('Wie sagst du „Er hörte nicht zu“?', ['He wasn’t listening.', 'He weren’t listening.', 'He didn’t listening.', 'He not was listening.'], 0, 'wasn’t + -ing.'),
    A('Wie fragst du „Warst du gerade am Lernen?“', ['Were you studying?', 'Was you studying?', 'Did you studying?', 'Are you studying?'], 0, 'Were you …?'),
    A('Welches Wort passt? I was cooking ___ the phone rang.', ['when', 'while', 'during', 'because'], 0, 'Ein kurzes Ereignis unterbricht: when.'),
    A('Welches Wort passt? ___ we were walking, it was getting dark.', ['While', 'When', 'During', 'Because'], 0, 'Zwei längere Handlungen gleichzeitig: while.'),
    A('Welche Zeit steht in „I was walking home when I saw a rainbow“ nach „when“?', ['Past Simple', 'Past Continuous', 'Present Perfect', 'Present Simple'], 0, 'saw = Past Simple (kurzes Ereignis).'),
    A('Welcher Satz ist richtig?', ['I was watching TV when the lights went out.', 'I watched TV when the lights were going out.', 'I was watching TV while the lights went out.', 'I watch TV when the lights went out.'], 0, 'Lange Handlung im Past Continuous, kurze im Past Simple.'),
    A('Was ist die Hauptstadt der Republik Irland?', ['Dublin', 'Belfast', 'Galway', 'Cork'], 0, 'Die Hauptstadt ist Dublin.'),
    A('Wann feiert man den St Patrick’s Day?', ['am 17. März', 'am 1. Jänner', 'am 31. Oktober', 'am 25. Dezember'], 0, 'On 17 March.'),
    A('Was bedeutet „Tell me more!“?', ['Erzähl mir mehr!', 'Sag es mir nicht!', 'Wie viel kostet das?', 'Ich möchte mehr essen.'], 0, 'Tell me more = Erzähl mir mehr.'),
    A('Was sagst du, wenn du sehr überrascht bist?', ['No way!', 'See you!', 'Never mind.', 'You’re welcome.'], 0, 'No way! = Echt jetzt!?'),
    A('Wie schließt du eine Postkarte freundlich?', ['See you soon! Love, Jana', 'Yours faithfully, Jana', 'Dear Jana, goodbye', 'Thank you for your order'], 0, 'See you soon! Love, …'),
    Z('Past Continuous oder Past Simple?', ['Past Continuous', 'Past Simple'], [['was walking', 0], ['saw', 1], ['were singing', 0], ['rang', 1], ['wasn’t listening', 0], ['arrived', 1]], 'was / were + -ing = Past Continuous.'),
    Z('while oder when?', ['while (gleichzeitig)', 'when (Unterbrechung)'], [['While I was cooking, he was reading.', 0], ['I was cooking when he arrived.', 1], ['While they were playing, it was raining.', 0], ['We were sleeping when the alarm rang.', 1]], 'while = gleichzeitig; when = kurzes Ereignis.'),
    Z('Überraschung oder Interesse?', ['Überraschung', 'Interesse'], [['No way!', 0], ['Tell me more!', 1], ['You’re joking!', 0], ['That sounds interesting.', 1], ['I can’t believe it!', 0], ['What happened next?', 1]], 'Überraschung: No way, You’re joking. Interesse: Tell me more, What happened next.'),
    Z('Welches Wort gehört zu welcher Gruppe?', ['Landschaft', 'Sprache und Feste'], [['island', 0], ['coast', 0], ['harbour', 0], ['Irish', 1], ['St Patrick’s Day', 1], ['official language', 1]], 'island, coast, harbour / Irish, St Patrick’s Day, official language.'),
    L('I ___ reading a book. (was / were)', ['was'], 'I → was.', 'Setze was oder were ein.'),
    L('They ___ playing in the garden.', ['were'], 'they → were.', 'Setze was oder were ein.'),
    L('She ___ listening to music. (verneint: wasn’t)', ['wasn’t', 'was not'], 'wasn’t.', 'Setze die verneinte Form ein.'),
    L('___ you sleeping at ten? – Yes, I was.', ['Were'], 'Were you …?', 'Setze was oder were ein.'),
    L('I was walk___ along the beach. (-ing)', ['ing'], 'walk + ing.', 'Setze die Endung ein.'),
    L('We were run___ to the bus. (-ing)', ['ning'], 'run → running.', 'Setze die Endung ein.'),
    L('I was walking home ___ I saw a rainbow. (als)', ['when'], 'kurzes Ereignis → when.', 'Setze when oder while ein.'),
    L('___ Mum was cooking, I was doing my homework. (während)', ['While'], 'gleichzeitig → While.', 'Setze when oder while ein.'),
    L('He was watching TV when the lights ___ out. (go)', ['went'], 'Past Simple: go – went.', 'Setze die Past-Simple-Form ein.'),
    L('I was doing my homework when the phone ___. (ring)', ['rang'], 'ring – rang.', 'Setze die Past-Simple-Form ein.'),
    L('Ireland is an ___ in the west of Europe.', ['island'], 'island = Insel.', 'Setze das fehlende Wort ein.'),
    L('The ___ of Ireland is Dublin.', ['capital'], 'capital = Hauptstadt.', 'Setze das fehlende Wort ein.'),
    L('Sorry, could you say that ___? (noch einmal)', ['again'], 'again = noch einmal.', 'Setze das fehlende Wort ein.'),
    L('What were you ___ at eight o’clock? (do, -ing)', ['doing'], 'do → doing.', 'Setze die -ing-Form ein.'),
    K('Klicke alle Formen des Past Continuous an.', 'I *was* *reading* when you called and they *were* *singing* in the garden', 'was reading, were singing.'),
    K('Klicke alle Wörter an, die eine Überraschung zeigen.', '*Really* and *Wow* are short but *amazing* is longer and *Tell* me more shows interest', 'Really, Wow, amazing zeigen Überraschung.'),
    K('Klicke die Verben im Past Simple an.', 'I was walking home when I *saw* a rainbow and then it *started* to rain', 'saw, started.'),
    K('Klicke alle Wörter an, die zu Irland gehören.', 'Dublin is the *capital* of *Ireland* and people there celebrate *St* Patrick’s Day on seventeen March', 'capital, Ireland, St.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'was', 'reading', 'a', 'book'], 'I was reading a book.', true),
    S('Ordne die Wörter zu einem Satz.', ['They', 'were', 'singing', 'in', 'the', 'rain'], 'They were singing in the rain.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'were', 'you', 'doing', 'at', 'eight'], 'What were you doing at eight?', true),
    S('Ordne die Wörter zu einem Satz.', ['Nina', 'was', 'walking', 'home', 'when', 'she', 'saw', 'me'], 'Nina was walking home when she saw me.', true),
    H('I was walking along the harbour when I met an old friend.', 'Wo war die Person unterwegs?', ['am Hafen', 'am Strand', 'im Wald', 'in der Schule'], 0, 'harbour = Hafen.'),
    H('While we were having dinner, the lights went out.', 'Was passierte beim Abendessen?', ['Das Licht ging aus.', 'Das Telefon läutete.', 'Es begann zu regnen.', 'Jemand kam zur Tür.'], 0, 'the lights went out.'),
    H('What were you doing at eight o’clock yesterday evening? – I was watching a film.', 'Was machte die Person um acht?', ['einen Film ansehen', 'Hausübung machen', 'kochen', 'schlafen'], 0, 'watching a film.'),
    D('I was reading when you called.', ['I was reading when you called.'], 'Ich las gerade, als du angerufen hast.'),
    D('They were singing in the rain.', ['They were singing in the rain.'], 'Sie sangen im Regen.'),
    D('That sounds interesting!', ['That sounds interesting!', 'That sounds interesting'], 'Das klingt interessant.')
  ]
});
