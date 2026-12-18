/* Kapitel 17: Plans (be going to, Zeitangaben für die Zukunft). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en17'), {
  inhalt: [
    { h: 'Pläne mit going to', html: `
      <p>Mit <b>be going to + Grundform</b> sagst du, was du <b>vorhast</b> oder was du <b>gleich tun wirst</b>. Du brauchst <b>am / is / are</b> (wie beim Present Progressive), dann <b>going to</b> und das Verb in der Grundform.</p>
      ${tab(['', 'Beispiel'], [
        ['Aussage', V('I’m going to visit my cousin.') + ' · ' + V('She’s going to play tennis.') + ' · ' + V('We’re going to have a picnic.')],
        ['Verneinung', V('I’m not going to watch TV.') + ' · ' + V('He isn’t going to come.') + ' · ' + V('They aren’t going to swim.')],
        ['Frage', V('Are you going to play football?') + ' · ' + V('What are you going to do?') + ' · ' + V('Is she going to help?')],
        ['Kurzantwort', V('Yes, I am.') + ' · ' + V('No, she isn’t.')]
      ])}` },
    { h: 'Wann? Zeitangaben für die Zukunft', html: `
      ${tab(['English', 'Deutsch'], [
        [V('tomorrow'), 'morgen'], [V('tonight'), 'heute Abend'], [V('next week'), 'nächste Woche'], [V('next month'), 'nächsten Monat'], [V('on Saturday'), 'am Samstag'], [V('in two days'), 'in zwei Tagen'], [V('this summer'), 'diesen Sommer']
      ])}
      <p>Die Zukunft mit <i>going to</i> hat meistens ein Signal: ${V('Tomorrow I’m going to clean my room.')} · ${V('Next summer we’re going to visit London.')}</p>` },
    { h: 'Ferienpläne und Wünsche', html: `
      ${tab(['English', 'Deutsch'], [
        [V('What are you going to do in the holidays?'), 'Was hast du in den Ferien vor?'], [V('I’m going to stay with my grandparents.'), 'Ich bleibe bei meinen Großeltern.'],
        [V('We’re going to go to the beach.'), 'Wir gehen an den Strand.'], [V('I’m going to read lots of books.'), 'Ich werde viele Bücher lesen.'], [V('I hope the weather is nice.'), 'Ich hoffe, das Wetter ist schön.']
      ])}
      <p>Eine kurze Antwort-E-Mail (erfunden): <i>Hi Anna, thanks for your email. In the holidays I’m going to visit my cousin in Linz. We’re going to swim and play games. What are you going to do? Write soon! Best wishes, Ben</i></p>` }
  ],
  merke: `<ul>
    <li><b>am / is / are + going to + Grundform</b>: Pläne und Absichten. <i>I’m going to read.</i></li>
    <li>Verneinung: <b>isn’t / aren’t / I’m not going to …</b> Frage: <b>Are you going to …?</b> Kurzantwort: <b>Yes, I am. / No, she isn’t.</b></li>
    <li>Zeitangaben: <b>tomorrow, tonight, next week, in two days, this summer</b>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I going to play.')}</s> → ${E('I’m going to play.')} · <s>${E('She is going to plays.')}</s> → ${E('She is going to play.')} · <s>${E('I go to the cinema tomorrow.')}</s> (wenn es ein Plan ist) → ${E('I’m going to go to the cinema tomorrow.')} oder ${E('I’m going to the cinema tomorrow.')} · <s>${E('Are you go to swim?')}</s> → ${E('Are you going to swim?')}</p>`,
  eltern: `<ul>
    <li>Im Deutschen sagt man oft „Ich gehe morgen ins Kino“ für die Zukunft. Im Englischen braucht man bei Plänen <i>going to</i> (oder das Present Progressive).</li>
    <li>Das Kind kann am Wochenende seine Pläne erzählen und die Familienpläne befragen (<i>What are you going to do tomorrow, Dad?</i>).</li>
    <li>Wichtig: Nach <i>going to</i> kommt <b>immer die Grundform</b>, auch bei he / she / it – kein -s.</li></ul>`,
  karten: [
    ['I’m going to visit my cousin.', 'Ich werde meinen Cousin besuchen.'], ['She’s going to play tennis.', 'Sie wird Tennis spielen.'], ['We’re going to have a picnic.', 'Wir werden ein Picknick machen.'],
    ['I’m not going to watch TV.', 'Ich werde nicht fernsehen.'], ['Are you going to swim?', 'Wirst du schwimmen?'], ['What are you going to do?', 'Was wirst du tun?'], ['tomorrow', 'morgen'],
    ['tonight', 'heute Abend'], ['next week', 'nächste Woche'], ['in two days', 'in zwei Tagen'], ['this summer', 'diesen Sommer'], ['I hope the weather is nice.', 'Ich hoffe, das Wetter ist schön.']
  ],
  pool: [
    A('Wie sagst du „Ich werde meine Oma besuchen“?', ['I’m going to visit my grandma.', 'I going to visit my grandma.', 'I’m go to visit my grandma.', 'I’m going to visits my grandma.'], 0, 'am + going to + Grundform.'),
    A('Wie sagst du „Sie wird Tennis spielen“?', ['She’s going to play tennis.', 'She going to play tennis.', 'She’s going to plays tennis.', 'She is go to play tennis.'], 0, 'is + going to + Grundform.'),
    A('Wie fragst du „Wirst du schwimmen?“', ['Are you going to swim?', 'Do you going to swim?', 'You are going to swim?', 'Are you go to swim?'], 0, 'Frage mit are.'),
    A('Wie antwortest du auf „Is he going to come?“ (nein)', ['No, he isn’t.', 'No, he doesn’t.', 'No, he don’t.', 'No, he not.'], 0, 'Kurzantwort wiederholt is.'),
    A('Wie sagst du „Wir werden nicht schwimmen“?', ['We aren’t going to swim.', 'We don’t going to swim.', 'We not going to swim.', 'We aren’t going to swimming.'], 0, 'aren’t going to + Grundform.'),
    A('Welches Wort bedeutet „nächste Woche“?', ['next week', 'last week', 'this week', 'every week'], 0, 'next = nächste(r).'),
    A('Welches Wort bedeutet „heute Abend“?', ['tonight', 'yesterday', 'tomorrow', 'last night'], 0, 'tonight = heute Abend.'),
    A('Welche Form passt: „What ___ you going to do?“', ['are', 'is', 'do', 'does'], 0, 'you → are.'),
    Z('Ordne zu: Vergangenheit oder Zukunft?', ['Vergangenheit', 'Zukunft'], [['yesterday', 0], ['tomorrow', 1], ['last week', 0], ['next week', 1], ['two days ago', 0], ['in two days', 1]], 'yesterday, last, ago = Vergangenheit; tomorrow, next, in = Zukunft.'),
    Z('Ordne zu: Welche Form von be passt?', ['am', 'is', 'are'], [['I', 0], ['she', 1], ['they', 2], ['he', 1], ['we', 2], ['it', 1]], 'I am, he / she / it is, we / you / they are.'),
    L('I’m ___ to play football tomorrow.', ['going'], 'going to + Grundform.', 'Setze das fehlende Wort ein.'),
    L('She is going ___ read a book.', ['to'], 'going to.', 'Setze das fehlende Wort ein.'),
    L('We ___ going to swim. (nicht)', ['aren’t', 'are not'], 'aren’t going to swim.', 'Setze die Verneinung ein.'),
    L('___ you going to help me? – Yes, I am.', ['are', 'Are'], 'Frage: Are you going to …?', 'Setze die richtige Form von „be“ ein.'),
    L('He is going to ___ his cousin. (visit)', ['visit'], 'Nach going to steht die Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('What are you going to ___ at the weekend? (do)', ['do'], 'Grundform: do.', 'Schreibe das Verb in der Grundform.'),
    K('Klicke alle Wörter an, die Zukunft anzeigen.', 'I am going to visit her *tomorrow* and *next* *week* we are going to swim', 'tomorrow und next week zeigen die Zukunft.'),
    K('Klicke alle Verben in der Grundform nach „going to“ an.', 'We are going to *swim* and she is going to *read* and they are going to *play*', 'swim, read, play stehen nach going to in der Grundform.'),
    S('Ordne die Wörter zu einem Satz.', ['I’m', 'going', 'to', 'visit', 'my', 'cousin'], 'I’m going to visit my cousin.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'are', 'you', 'going', 'to', 'do', 'tomorrow'], 'What are you going to do tomorrow?', true),
    H('We’re going to go to the beach next week.', 'Du hörst einen Satz. Wann gehen sie an den Strand?', ['nächste Woche', 'gestern', 'heute', 'letzte Woche'], 0, 'next week = nächste Woche.'),
    H('Are you going to play tennis tomorrow? – No, I’m going to swim.', 'Du hörst ein Gespräch. Was wird die zweite Person morgen tun?', ['schwimmen', 'Tennis spielen', 'lesen', 'zu Hause bleiben'], 0, 'I’m going to swim = Ich werde schwimmen.'),
    D('I’m going to visit my cousin.', ['I’m going to visit my cousin.', 'I am going to visit my cousin.'], 'I’m going to visit my cousin. = Ich werde meinen Cousin besuchen.'),
    D('What are you going to do?', ['What are you going to do?'], 'What are you going to do? = Was wirst du tun?')
  ]
});
