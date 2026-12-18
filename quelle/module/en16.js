/* Kapitel 16: Irregular verbs (unregelmäßige Verben, didn’t, did-Fragen). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en16'), {
  inhalt: [
    { h: 'Unregelmäßige Verben im Past Simple', html: `
      <p>Viele sehr häufige Verben bekommen kein <i>-ed</i>, sie haben eine <b>eigene Form</b>, die du lernen musst. Wie im Deutschen („gehen – ging“, „sehen – sah“). Im Past Simple gilt die Form für <b>alle</b> Personen.</p>
      ${tab(['Grundform', 'Past Simple', 'Deutsch', 'Grundform', 'Past Simple', 'Deutsch'], [
        [E('go'), V('went'), 'ging', E('see'), V('saw'), 'sah'], [E('have'), V('had'), 'hatte', E('eat'), V('ate'), 'aß'], [E('buy'), V('bought'), 'kaufte', E('come'), V('came'), 'kam'],
        [E('make'), V('made'), 'machte', E('take'), V('took'), 'nahm'], [E('get'), V('got'), 'bekam, wurde', E('give'), V('gave'), 'gab'], [E('write'), V('wrote'), 'schrieb', E('read'), V('read'), 'las (Aussprache „red“)'],
        [E('drink'), V('drank'), 'trank', E('sit'), V('sat'), 'saß'], [E('swim'), V('swam'), 'schwamm', E('run'), V('ran'), 'lief'], [E('be'), V('was / were'), 'war', E('do'), V('did'), 'tat, machte']
      ])}
      <p>Im <a href="#/konjugieren">Konjugieren</a> findest du noch mehr (unter „Irregular verbs“). Dort trainierst du auch die dritte Form (Past Participle), die du später für das Present Perfect brauchst.</p>` },
    { h: 'Verneinung mit didn’t', html: `
      <p>Wie bei <i>don’t / doesn’t</i> hilft dir <b>didn’t</b> (= did not), und das Hauptverb steht danach in der <b>Grundform</b>: <b>didn’t + Grundform</b>. Das gilt für regelmäßige und unregelmäßige Verben.</p>
      ${tab(['Aussage', 'Verneinung'], [
        [V('I went to school.'), V('I didn’t go to school.')], [V('She played tennis.'), V('She didn’t play tennis.')], [V('We saw the film.'), V('We didn’t see the film.')]
      ])}` },
    { h: 'Fragen mit did', html: `
      <p>Frage und Kurzantwort mit <b>Did</b>, wieder mit der <b>Grundform</b>:</p>
      ${tab(['Frage', 'Kurzantwort'], [
        [V('Did you go to the park?'), V('Yes, I did.') + ' · ' + V('No, I didn’t.')], [V('Did she see her friend?'), V('Yes, she did.') + ' · ' + V('No, she didn’t.')],
        [V('What did you eat?'), V('I ate a sandwich.')], [V('Where did they go?'), V('They went to the beach.')]
      ])}
      <p>Eine Ausnahme: Bei <b>was / were</b> (be) brauchst du kein <i>did</i>: <i>Were you at home?</i> (Kapitel 14).</p>` }
  ],
  merke: `<ul>
    <li>Unregelmäßige Verben: eigene Form im Past Simple: <b>go → went, see → saw, have → had, eat → ate, buy → bought, make → made …</b></li>
    <li>Verneinung: <b>didn’t + Grundform</b>. Frage: <b>Did + Person + Grundform</b>. Kurzantwort: <b>Yes, I did. / No, I didn’t.</b></li>
    <li>Nach <i>did</i> und <i>didn’t</i> steht immer die <b>Grundform</b>: <i>Did you go?</i> (nicht <s>Did you went?</s>).</li></ul>`,
  fehler: `<p>Typisch ist die doppelte Vergangenheit: <s>${E('I didn’t went.')}</s> → ${E('I didn’t go.')} · <s>${E('Did you saw it?')}</s> → ${E('Did you see it?')} · <s>${E('I goed home.')}</s> → ${E('I went home.')} · <s>${E('She eated an apple.')}</s> → ${E('She ate an apple.')} · <s>${E('Yesterday I buyed a book.')}</s> → ${E('I bought a book.')}</p>`,
  eltern: `<ul>
    <li>Die wichtigste Regel für das ganze Past Simple: <b>Wenn <i>did</i> oder <i>didn’t</i> da ist, steht das Verb in der Grundform.</b> Das Kind soll sie wie einen Reim sprechen: <i>Did you go? – I didn’t go.</i></li>
    <li>Die unregelmäßigen Verben lernt man am besten täglich in kleinen Portionen (fünf Verben pro Tag). Der Konjugations-Trainer fragt sie ab.</li>
    <li>Geben Sie Rückmeldung freundlich: <i>Nice try! We say went, not goed.</i></li></ul>`,
  karten: [
    ['go – went', 'gehen – ging'], ['see – saw', 'sehen – sah'], ['have – had', 'haben – hatte'], ['eat – ate', 'essen – aß'], ['buy – bought', 'kaufen – kaufte'], ['make – made', 'machen – machte'],
    ['take – took', 'nehmen – nahm'], ['come – came', 'kommen – kam'], ['I didn’t go.', 'Ich bin nicht gegangen.'], ['Did you see it?', 'Hast du es gesehen?'], ['Yes, I did.', 'Ja.'], ['No, I didn’t.', 'Nein.'],
    ['What did you eat?', 'Was hast du gegessen?'], ['Where did they go?', 'Wohin sind sie gegangen?']
  ],
  pool: [
    A('Wie heißt „go“ im Past Simple?', ['went', 'goed', 'gone', 'goes'], 0, 'go → went.'),
    A('Wie heißt „see“ im Past Simple?', ['saw', 'seed', 'seen', 'sees'], 0, 'see → saw.'),
    A('Wie heißt „eat“ im Past Simple?', ['ate', 'eated', 'eaten', 'eats'], 0, 'eat → ate.'),
    A('Wie heißt „buy“ im Past Simple?', ['bought', 'buyed', 'boughted', 'buys'], 0, 'buy → bought.'),
    A('Wie heißt „have“ im Past Simple?', ['had', 'haved', 'has', 'haven'], 0, 'have → had.'),
    A('Welcher Satz ist richtig?', ['I didn’t go to school.', 'I didn’t went to school.', 'I don’t went to school.', 'I no went to school.'], 0, 'didn’t + Grundform.'),
    A('Wie fragst du „Hast du den Film gesehen?“', ['Did you see the film?', 'Did you saw the film?', 'Did you seen the film?', 'Do you saw the film?'], 0, 'Did + Grundform: see.'),
    A('Wie antwortest du auf „Did she eat the apple?“ (nein)', ['No, she didn’t.', 'No, she doesn’t.', 'No, she wasn’t.', 'No, she not.'], 0, 'Kurzantwort mit did.'),
    Z('Ordne zu: regelmäßig oder unregelmäßig?', ['regelmäßig (+ ed)', 'unregelmäßig'], [['played', 0], ['went', 1], ['watched', 0], ['saw', 1], ['visited', 0], ['bought', 1]], 'played, watched, visited enden auf -ed; went, saw, bought sind unregelmäßig.'),
    Z('Ordne zu: Grundform oder Past Simple?', ['Grundform', 'Past Simple'], [['go', 0], ['went', 1], ['eat', 0], ['ate', 1], ['make', 0], ['made', 1]], 'go, eat, make = Grundform; went, ate, made = Past Simple.'),
    L('Yesterday we ___ to the cinema. (go)', ['went'], 'go → went.', 'Schreibe das Verb im Past Simple.'),
    L('She ___ a lot of sweets. (eat)', ['ate'], 'eat → ate.', 'Schreibe das Verb im Past Simple.'),
    L('I ___ a new T-shirt last week. (buy)', ['bought'], 'buy → bought.', 'Schreibe das Verb im Past Simple.'),
    L('He ___ a letter to his friend. (write)', ['wrote'], 'write → wrote.', 'Schreibe das Verb im Past Simple.'),
    L('I didn’t ___ the film. (see)', ['see'], 'Nach didn’t steht die Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('___ you eat breakfast? – Yes, I did.', ['did', 'Did'], 'Frage im Past Simple: Did you …?', 'Setze das fehlende Wort ein.'),
    L('We ___ go to school yesterday. (nicht)', ['didn’t', 'did not'], 'didn’t go = sind nicht gegangen.', 'Setze die Verneinung ein.'),
    K('Klicke alle unregelmäßigen Past-Simple-Formen an.', 'Yesterday I *went* home and I *ate* a sandwich and I watched TV and I *had* a shower', 'went, ate, had sind unregelmäßig, watched ist regelmäßig.'),
    K('Klicke alle Wörter an, die nach „didn’t“ falsch wären (Vergangenheitsformen).', 'I didn’t go and I didn’t *went* and she didn’t see and she didn’t *saw*', 'Nach didn’t steht die Grundform: went und saw wären falsch.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'didn’t', 'go', 'to', 'school', 'yesterday'], 'I didn’t go to school yesterday.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'did', 'you', 'eat', 'for', 'lunch'], 'What did you eat for lunch?', true),
    H('Yesterday I went to the shop and bought some bread.', 'Du hörst einen Satz. Was kaufte die Person?', ['Brot', 'Milch', 'Eier', 'Käse'], 0, 'bought some bread = kaufte Brot.'),
    H('Did you see the match? – No, I didn’t.', 'Du hörst ein Gespräch. Hat die zweite Person das Spiel gesehen?', ['Nein', 'Ja', 'Nur halb', 'Das ist unklar'], 0, 'No, I didn’t = Nein.'),
    D('I went to the park yesterday.', ['I went to the park yesterday.'], 'I went to the park yesterday. = Ich bin gestern in den Park gegangen.'),
    D('Did you see my brother?', ['Did you see my brother?'], 'Did you see my brother? = Hast du meinen Bruder gesehen?')
  ]
});
