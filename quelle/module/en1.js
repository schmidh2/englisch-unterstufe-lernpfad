/* Hello! I am … (be im Present Simple, Pronomen, Begrüßung). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en1'), {
  inhalt: [
    { h: 'Begrüßen und sich vorstellen', html: `
      ${tab(['English', 'Deutsch'], [
        [V('Hello! I’m Tom.'), 'Hallo! Ich bin Tom.'],
        [V('Hi, Tom. I’m Mia. Nice to meet you.'), 'Hallo, Tom. Ich bin Mia. Schön, dich kennenzulernen.'],
        [V('How are you?'), 'Wie geht es dir?'],
        [V('I’m fine, thanks. And you?'), 'Gut, danke. Und dir?'],
        [V('Where are you from?'), 'Woher kommst du?'],
        [V('I’m from Austria.'), 'Ich komme aus Österreich.'],
        [V('What’s your name?'), 'Wie heißt du?'],
        [V('My name is Mia.'), 'Ich heiße Mia. (Mein Name ist Mia.)']
      ])}
      <p>Je nach Tageszeit sagst du ${V('Good morning.')} (bis Mittag), ${V('Good afternoon.')} (am Nachmittag) oder ${V('Good evening.')} (am Abend). ${V('Good night.')} sagst du nur vor dem Schlafen.</p>` },
    { h: 'Das Verb be (sein)', html: `
      <p>Das wichtigste Verb im Englischen ist <b>be</b>. Im Present Simple hat es drei Formen: <b>am, is, are</b>. Anders als im Deutschen steht das Pronomen immer dabei.</p>
      ${tab(['Pronomen', 'Langform', 'Kurzform', 'Deutsch'], [
        [E('I'), E('I am'), V('I’m'), 'ich bin'], [E('you'), E('you are'), V('you’re'), 'du bist, ihr seid, Sie sind'], [E('he / she / it'), E('he is'), V('he’s · she’s · it’s'), 'er / sie / es ist'],
        [E('we'), E('we are'), V('we’re'), 'wir sind'], [E('they'), E('they are'), V('they’re'), 'sie sind']
      ])}
      <p>${E('you')} bedeutet „du“ <b>und</b> „ihr“ <b>und</b> „Sie“: Im Englischen gibt es nur ein Wort dafür. ${E('it')} ist für Dinge und Tiere (<i>it is a book</i>).</p>
      ${tab(['Frage', 'Verneinung', 'Kurzantwort'], [
        [V('Are you from Vienna?'), V('I am not from Vienna.') + '<br>' + V('I’m not from Vienna.'), V('Yes, I am.') + ' · ' + V('No, I’m not.')],
        [V('Is she your friend?'), V('She is not my friend.') + '<br>' + V('She isn’t my friend.'), V('Yes, she is.') + ' · ' + V('No, she isn’t.')],
        [V('Are they at school?'), V('They aren’t at school.'), V('Yes, they are.') + ' · ' + V('No, they aren’t.')]
      ])}
      <p>Die Frage bildest du, indem du <b>be</b> an den Satzanfang stellst. Bei der Verneinung kommt <b>not</b> dazu (is not = isn’t, are not = aren’t, am not = I’m not). Kurzantworten wiederholen das Verb, aber <b>nur</b> in der Langform (<i>Yes, I am.</i>, nicht <i>Yes, I’m.</i>).</p>` },
    { h: 'Nationalitäten und Orte', html: `
      <p>Mit <b>from</b> sagst du, woher du kommst: ${V('I’m from Austria.')} · ${V('She’s from Germany.')} · ${V('We’re from Vienna.')} Ländernamen schreibst du immer groß, auch die Wörter dazu: ${V('Austrian')}, ${V('German')}, ${V('English')}, ${V('Italian')}, ${V('Spanish')}.</p>
      <p>Mit <b>at</b> sagst du, wo jemand gerade ist: ${V('I’m at school.')} · ${V('He’s at home.')} (<i>at home</i> = zu Hause).</p>` }
  ],
  merke: `<ul>
    <li><b>I am, you are, he / she / it is, we are, they are</b>. Das Pronomen steht immer dabei.</li>
    <li>Kurzformen: <b>I’m, you’re, he’s, she’s, it’s, we’re, they’re</b>. Verneinung: <b>isn’t, aren’t, I’m not</b>.</li>
    <li>Frage: <b>be</b> an den Anfang (<i>Are you …? Is he …?</i>). Kurzantwort: <i>Yes, I am. / No, he isn’t.</i></li>
    <li><b>you</b> heißt du, ihr und Sie. Länder und Nationalitäten schreibst du groß.</li></ul>`,
  fehler: `<p>Typisch ist das fehlende Pronomen oder die falsche Form: <s>${E('Am from Austria.')}</s> <s>${E('I are from Austria.')}</s> Richtig ist ${E('I am from Austria.')} oder ${E('I’m from Austria.')} Und bei Kurzantworten nicht die Kurzform nach „Yes“: <s>${E('Yes, I’m.')}</s> → ${E('Yes, I am.')}</p>`,
  eltern: `<ul>
    <li>Im Deutschen reicht „Ich bin“, im Englischen gibt es drei Formen (<i>am, is, are</i>) und das Pronomen muss immer stehen. Das fällt vielen Kindern zuerst schwer.</li>
    <li>Üben Sie mit kleinen Gesprächen: <i>Hello! What’s your name? Where are you from? How are you?</i> Ihr Kind antwortet in ganzen Sätzen.</li>
    <li>Die Abfragekarten dieses Kapitels (Eltern-Modus) fragen genau diese Sätze ab.</li></ul>`,
  karten: [
    ['Hello! I’m Tom.', 'Hallo! Ich bin Tom.'], ['What’s your name?', 'Wie heißt du?'], ['My name is Mia.', 'Ich heiße Mia.'], ['Nice to meet you.', 'Schön, dich kennenzulernen.'],
    ['How are you?', 'Wie geht es dir?'], ['I’m fine, thanks.', 'Mir geht es gut, danke.'], ['Where are you from?', 'Woher kommst du?'], ['I’m from Austria.', 'Ich komme aus Österreich.'],
    ['Good morning.', 'Guten Morgen.'], ['Good afternoon.', 'Guten Tag (am Nachmittag).'], ['Good night.', 'Gute Nacht.'], ['I am not from Vienna.', 'Ich bin nicht aus Wien.'],
    ['Are you at school?', 'Bist du in der Schule?'], ['Yes, I am.', 'Ja, bin ich.'], ['No, he isn’t.', 'Nein, er ist nicht.']
  ],
  pool: [
    A('Welche Form von „be“ passt zu „I“?', ['am', 'is', 'are', 'be'], 0, 'I am. Kurzform: I’m.'),
    A('Welche Form passt: „She ___ my friend.“', ['is', 'am', 'are', 'be'], 0, 'he / she / it → is.'),
    A('Welche Form passt: „We ___ from Austria.“', ['are', 'is', 'am', 'be'], 0, 'we / you / they → are.'),
    A('Was bedeutet „you“?', ['du, ihr und Sie', 'nur du', 'ausschließlich ihr', 'nur Sie'], 0, 'Im Englischen gibt es nur ein Wort: you.'),
    A('Wie fragst du „Bist du aus Wien?“', ['Are you from Vienna?', 'You are from Vienna?', 'Do you from Vienna?', 'Is you from Vienna?'], 0, 'Bei der Frage steht be am Anfang: Are you …?'),
    A('Welche Antwort ist richtig? „Is he your brother?“', ['No, he isn’t.', 'No, he not.', 'No, he doesn’t.', 'No, he aren’t.'], 0, 'Kurzantwort mit dem gleichen Verb: No, he isn’t.'),
    A('Wie sagst du „Ich bin nicht müde“?', ['I’m not tired.', 'I not am tired.', 'I am no tired.', 'I don’t tired.'], 0, 'be + not: I am not / I’m not.'),
    Z('Welche Form von „be“ passt? Ordne zu.', ['am', 'is', 'are'], [['I', 0], ['he', 1], ['they', 2], ['it', 1], ['we', 2], ['you', 2]], 'I am, he / she / it is, we / you / they are.'),
    Z('Ordne zu: Frage oder Antwort?', ['Frage', 'Antwort'], [['How are you?', 0], ['I’m fine, thanks.', 1], ['Where are you from?', 0], ['I’m from Austria.', 1], ['What’s your name?', 0], ['My name is Mia.', 1]], 'Mit Fragewörtern wie how, where, what beginnt eine Frage.'),
    L('I ___ from Austria.', ['am'], 'I am from Austria. (Kurzform: I’m)', 'Setze die richtige Form von „be“ ein.'),
    L('She ___ my friend.', ['is'], 'she → is.', 'Setze die richtige Form von „be“ ein.'),
    L('They ___ at school.', ['are'], 'they → are.', 'Setze die richtige Form von „be“ ein.'),
    L('___ you from Vienna? – Yes, I am.', ['are', 'Are'], 'Frage: Are you …?', 'Setze die richtige Form von „be“ ein.'),
    LX('You are not late. → You ___ late.', ["aren’t"], 'Kurzform von are not: aren’t.', 'Schreibe die Kurzform (mit Apostroph).'),
    L('Is Tom your brother? – No, he ___.', ['isn’t', 'is not'], 'Kurzantwort: No, he isn’t. / No, he is not.', 'Schreibe die Kurzantwort.'),
    K('Klicke alle Formen von „be“ an.', 'I *am* a student and my sister *is* at home but we *are* happy', 'am, is und are sind Formen von be.'),
    K('Klicke alle Wörter an, die großgeschrieben werden müssen.', 'I am from *Austria* and my friend is *German*', 'Ländernamen und Nationalitäten schreibt man im Englischen groß.'),
    S('Ordne die Wörter zu einem Satz.', ['My', 'name', 'is', 'Mia'], 'My name is Mia. = Ich heiße Mia.', true),
    S('Ordne die Wörter zu einer Frage.', ['Where', 'are', 'you', 'from'], 'Where are you from? = Woher kommst du?', true),
    H('Hello! I’m Tom. I’m from Austria.', 'Du hörst eine Vorstellung. Woher kommt Tom?', ['aus Österreich', 'aus Deutschland', 'aus England', 'aus Italien'], 0, 'I’m from Austria = Ich komme aus Österreich.'),
    H('How are you? – I’m fine, thanks.', 'Du hörst ein Gespräch. Wie geht es der Person?', ['gut', 'schlecht', 'müde', 'hungrig'], 0, 'I’m fine = Mir geht es gut.'),
    H('She isn’t at school today.', 'Du hörst einen Satz. Was bedeutet er?', ['Sie ist heute nicht in der Schule.', 'Sie ist heute in der Schule.', 'Er ist heute in der Schule.', 'Sie geht heute in die Schule.'], 0, 'isn’t = is not. Sie ist nicht in der Schule.'),
    D('My name is Mia.', ['My name is Mia.'], 'My name is Mia. = Ich heiße Mia.'),
    D('We are from Austria.', ['We are from Austria.', 'We’re from Austria.'], 'We are from Austria. = Wir kommen aus Österreich. (Kurzform: We’re)')
  ]
});
