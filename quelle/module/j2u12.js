/* More! 2, Unit 12: Feeling bad and feeling better (Beschwerden, Present Perfect, Past Participles). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u12'), {
  voraus: ['en16', 'en13', 'j2u3', 'j2u8'],
  lp: ['H2b', 'L2a', 'G2a', 'G2b', 'S2a', 'S2c', 'M'],
  inhalt: [
    { h: 'Wenn etwas wehtut: Beschwerden und Körperteile', html: `
      <p>Beim Arzt oder in der Apotheke zählt, dass du <b>genau</b> sagen kannst, wo und was wehtut. Im Englischen gibt es dafür zwei Wege: das Wort <b>-ache</b> (<i>headache</i>) oder das Verb <b>hurt</b> (<i>My head hurts.</i>). Beachte: Krankheiten und Beschwerden haben oft den Artikel <i>a</i>: <i>I’ve got <b>a</b> headache. · I’ve got <b>a</b> cold.</i></p>
      ${tab(['English', 'Deutsch'], [
        [V('headache') + ' · ' + V('toothache') + ' · ' + V('stomachache') + ' · ' + V('earache') + ' · ' + V('backache'), 'Kopf- · Zahn- · Bauch- · Ohren- · Rückenschmerzen'], [V('sore throat') + ' · ' + V('cough') + ' · ' + V('cold'), 'Halsschmerzen · Husten · Erkältung'],
        [V('a temperature') + ' · ' + V('I feel sick') + ' · ' + V('I feel dizzy'), 'Fieber · mir ist übel · mir ist schwindlig'], [V('knee') + ' · ' + V('ankle') + ' · ' + V('back') + ' · ' + V('neck'), 'Knie · Knöchel · Rücken · Hals / Nacken'],
        [V('plaster') + ' · ' + V('bandage') + ' · ' + V('medicine'), 'Pflaster · Verband · Medizin'], [V('doctor') + ' · ' + V('chemist’s') + ' · ' + V('accident'), 'Arzt / Ärztin · Apotheke · Unfall']
      ])}
      <p>Im Gespräch: ${V('What’s the matter?')} (Was ist los?) · ${V('I’ve got a sore throat.')} · ${V('My knee hurts.')} · ${V('I feel terrible.')} · ${V('You should see a doctor.')} (Rat mit <i>should</i> aus Unit 3) · ${V('Get well soon!')} (Gute Besserung!). Achtung: „Ich habe Hunger“ ist <i>I’m hungry</i>, aber „Ich habe Kopfweh“ ist <i>I’ve got a headache</i>.</p>` },
    { h: 'Present Perfect: Aufbau', html: `
      <p>Das <b>Present Perfect</b> ist eine neue Zeit. Du bildest sie mit <b>have / has</b> und dem <b>Past Participle</b> (der 3. Form des Verbs): <i>I have broken my arm.</i> Sie sieht aus wie das deutsche Perfekt („ich habe mir den Arm gebrochen“) – aber sie wird <b>anders verwendet</b>, und das ist die Hauptsache dieses Kapitels.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('I’ve broken my arm.') + '<br>' + V('She’s cut her finger.'), 'Ich habe mir den Arm gebrochen. Sie hat sich in den Finger geschnitten.'],
        ['Verneinung', V('I haven’t seen a doctor.') + '<br>' + V('He hasn’t finished.'), 'Ich habe keinen Arzt gesehen. Er ist noch nicht fertig.'],
        ['Frage', V('Have you hurt yourself?') + '<br>' + V('Has she called the doctor?'), 'Hast du dir wehgetan? Hat sie den Arzt angerufen?'],
        ['Kurzantwort', V('Yes, I have. / No, I haven’t.') + '<br>' + V('Yes, she has. / No, she hasn’t.'), 'Ja. / Nein.']
      ])}
      <p><b>Das Past Participle:</b> Bei <b>regelmäßigen</b> Verben ist es gleich dem Past Simple (<i>-ed</i>): <i>play → played → played</i>. Bei <b>unregelmäßigen</b> Verben musst du es lernen – es ist die <b>dritte Spalte</b> im Verbtrainer: <i>break – broke – broken, see – saw – seen, eat – ate – eaten, cut – cut – cut</i>.</p>
      ${tab(['Typ', 'Beispiele (Grundform – Past Simple – Past Participle)'], [
        ['alle drei gleich', V('cut – cut – cut') + ' · ' + V('hurt – hurt – hurt') + ' · ' + V('put – put – put')], ['2. = 3. Form', V('lose – lost – lost') + ' · ' + V('find – found – found') + ' · ' + V('make – made – made')],
        ['3. Form mit -n', V('break – broke – broken') + ' · ' + V('fall – fell – fallen') + ' · ' + V('write – wrote – written') + ' · ' + V('see – saw – seen')], ['alle drei verschieden', V('go – went – gone') + ' · ' + V('do – did – done') + ' · ' + V('eat – ate – eaten')]
      ])}` },
    { h: 'Present Perfect oder Past Simple?', html: `
      <p>Der Hauptunterschied: Das <b>Present Perfect</b> zeigt eine Verbindung zur <b>Gegenwart</b> – das Ergebnis ist <b>jetzt</b> sichtbar oder wichtig. Das <b>Past Simple</b> erzählt etwas Abgeschlossenes mit einer <b>festen Zeit</b>.</p>
      ${tab(['Present Perfect (Ergebnis jetzt)', 'Past Simple (Zeitpunkt in der Vergangenheit)'], [
        [V('I’ve broken my arm.') + ' (Der Arm ist jetzt gebrochen.)', V('I broke my arm last year.')], [V('She’s lost her phone.') + ' (Sie hat es jetzt nicht.)', V('She lost her phone yesterday.')],
        [V('They’ve finished.') + ' (Sie sind jetzt fertig.)', V('They finished at six.')]
      ])}
      <p><b>Die Merkregel:</b> Wenn eine <b>Zeitangabe der Vergangenheit</b> dabei ist (<i>yesterday, last week, two days ago, in 2020</i>), muss es das <b>Past Simple</b> sein: <s>${E('I have seen him yesterday.')}</s> → ${E('I saw him yesterday.')} Das Present Perfect passt zu <i>just</i> (gerade eben), <i>already</i> (schon), <i>yet</i> (bisher / noch), <i>ever</i> und <i>never</i> (kommen in Unit 14) und wenn der <b>Zeitpunkt nicht wichtig</b> ist.</p>
      <p>Beim Deutschen ist es anders: „Ich habe ihn gestern gesehen“ ist völlig normal – im Englischen aber nicht. Hier lohnt sich besondere Aufmerksamkeit.</p>` },
    { h: 'Sagen, was passiert ist, und gute Besserung wünschen', html: `
      <p>Wenn jemand einen Unfall hatte, fragst du nach und tröstest. Mit dem Present Perfect beschreibst du die <b>Folge</b>: <i>What’s happened? – He’s fallen off his bike. – Has he hurt himself? – Yes, he has. He’s broken his arm.</i></p>
      ${tab(['Situation', 'Satz'], [
        ['Nachfragen', V('What’s happened?') + ' · ' + V('Are you OK?') + ' · ' + V('Have you hurt yourself?')],
        ['Mitgefühl', V('Oh no! I’m sorry to hear that.') + ' · ' + V('Poor you!')],
        ['Ratschlag', V('You should see a doctor.') + ' · ' + V('You shouldn’t walk on it.')],
        ['Wunsch', V('I hope you feel better soon.') + ' · ' + V('Get well soon!')]
      ])}
      <p>Eine <b>Nachricht</b> an einen Freund mit Unfall (erfunden): <i>Hi Max, I’ve just heard about your accident. I’m so sorry! Have you broken your leg? Does it hurt a lot? I hope you can go home soon. You should rest and watch lots of films. Get well soon! I’ll visit you on Saturday. Best wishes, Zoe</i></p>
      <p><b>Aussprache (Sounds right):</b> Unterscheide <b>/p/</b> und <b>/b/</b>: <i>pain</i> – <i>bane</i>; und <b>/æ/</b> und <b>/e/</b>: <i>bad</i> – <i>bed</i>, <i>man</i> – <i>men</i>. Sprich ${V('bad back')} und ${V('bed')} nacheinander und achte auf den Vokal.</p>` }
  ],
  merke: `<ul>
    <li><b>Present Perfect = have / has + Past Participle</b>: <i>I have broken my arm. She has lost her phone.</i> Kurzformen: <i>I’ve, she’s</i>.</li>
    <li>Verneinung <b>haven’t / hasn’t</b>, Frage <b>Have / Has + Subjekt + Past Participle?</b>, Kurzantwort <i>Yes, I have. / No, she hasn’t.</i></li>
    <li>Past Participle: regelmäßig <b>-ed</b>, unregelmäßig lernen (Verbtrainer, 3. Form).</li>
    <li><b>Mit Zeitangabe der Vergangenheit (yesterday, last week, ago) → Past Simple</b>, nicht Present Perfect.</li>
    <li>Beschwerden: <i>headache, toothache, sore throat, My knee hurts. What’s the matter? Get well soon!</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('I have broke my arm.')}</s> → ${E('I have broken my arm.')} · <s>${E('She have lost her key.')}</s> → ${E('She has lost her key.')} · <s>${E('I have seen him yesterday.')}</s> → ${E('I saw him yesterday.')} · <s>${E('Did you hurt yourself?')}</s> (wenn es um das Ergebnis jetzt geht) → ${E('Have you hurt yourself?')} · <s>${E('I have a headache since morning.')}</s> → ${E('I’ve had a headache since this morning.')} · <s>${E('I’ve cutted my finger.')}</s> → ${E('I’ve cut my finger.')}</p>`,
  eltern: `<ul>
    <li><b>Present Perfect</b> ist im Englischen oft schwieriger als im Deutschen, weil unser Perfekt anders verwendet wird („Ich habe ihn gestern gesehen“ ist im Englischen falsch, <i>I saw him yesterday</i> ist richtig). Gut merken: Mit „gestern, letzte Woche, vor zwei Tagen“ immer Past Simple.</li>
    <li>Die <b>unregelmäßigen Verben</b> (3. Form) lernen Sie am besten mit dem <b>Verbtrainer</b> der Seite („Konjugieren → Irregular verbs“ und „Present Perfect“).</li>
    <li>Ein Spiel für zwischendurch: „Was ist passiert?“ Eine Person mimt einen Unfall oder ein Missgeschick, die andere sagt: <i>She’s dropped her phone! He’s fallen off the chair!</i></li>
    <li>Das Thema „Krankheit“ sollte freundlich bleiben: Die Texte hier enthalten nur harmlose, erfundene Beispiele.</li></ul>`,
  karten: [
    ['headache', 'Kopfschmerzen'], ['toothache', 'Zahnschmerzen'], ['stomachache', 'Bauchschmerzen'], ['earache', 'Ohrenschmerzen'], ['sore throat', 'Halsschmerzen'], ['cough', 'Husten'], ['cold', 'Erkältung'],
    ['temperature', 'Fieber'], ['knee', 'Knie'], ['ankle', 'Knöchel'], ['back', 'Rücken'], ['plaster', 'Pflaster'], ['medicine', 'Medizin, Medikament'], ['accident', 'Unfall'], ['What’s the matter?', 'Was ist los?'],
    ['My head hurts.', 'Mein Kopf tut weh.'], ['I feel sick.', 'Mir ist übel.'], ['I’ve broken my arm.', 'Ich habe mir den Arm gebrochen.'], ['She has cut her finger.', 'Sie hat sich in den Finger geschnitten.'],
    ['break – broke – broken', 'brechen'], ['fall – fell – fallen', 'fallen'], ['hurt – hurt – hurt', 'wehtun, verletzen'], ['cut – cut – cut', 'schneiden'], ['Get well soon!', 'Gute Besserung!'],
    ['I’m sorry to hear that.', 'Das tut mir leid zu hören.'], ['Have you hurt yourself?', 'Hast du dir wehgetan?']
  ],
  pool: [
    A('Wie sagst du „Ich habe mir den Arm gebrochen“?', ['I’ve broken my arm.', 'I have broke my arm.', 'I have breaked my arm.', 'I broken my arm.'], 0, 'have + broken.'),
    A('Wie sagst du „Sie hat ihr Handy verloren“ (Ergebnis jetzt)?', ['She has lost her phone.', 'She has lose her phone.', 'She have lost her phone.', 'She has losed her phone.'], 0, 'has + lost.'),
    A('Wie ist das Past Participle von „eat“?', ['eaten', 'ate', 'eated', 'eating'], 0, 'eat – ate – eaten.'),
    A('Wie ist das Past Participle von „see“?', ['seen', 'saw', 'seed', 'seeing'], 0, 'see – saw – seen.'),
    A('Wie ist das Past Participle von „play“?', ['played', 'plaied', 'playd', 'plaid'], 0, 'regelmäßig: -ed.'),
    A('Welcher Satz ist richtig?', ['He hasn’t done his homework.', 'He haven’t done his homework.', 'He hasn’t did his homework.', 'He don’t done his homework.'], 0, 'hasn’t + done.'),
    A('Wie fragst du „Hast du dir wehgetan?“', ['Have you hurt yourself?', 'Has you hurt yourself?', 'Have you hurted yourself?', 'Are you hurt yourself?'], 0, 'Have + you + Past Participle.'),
    A('Welches Wort passt NICHT zum Present Perfect?', ['yesterday', 'just', 'already', 'never'], 0, 'yesterday verlangt Past Simple.'),
    A('Was bedeutet „headache“?', ['Kopfschmerzen', 'Zahnschmerzen', 'Bauchschmerzen', 'Ohrenschmerzen'], 0, 'head = Kopf.'),
    A('Was bedeutet „sore throat“?', ['Halsschmerzen', 'Husten', 'Schnupfen', 'Fieber'], 0, 'sore throat = Halsschmerzen.'),
    A('Wie fragst du „Was ist los?“', ['What’s the matter?', 'What is the problem with is?', 'What’s wrong of you?', 'What do you have?'], 0, 'What’s the matter?'),
    A('Wie sagst du „Gute Besserung!“?', ['Get well soon!', 'Good better!', 'Be good soon!', 'Have good again!'], 0, 'Get well soon!'),
    A('Welcher Satz mit Zeitangabe ist richtig?', ['I broke my leg last year.', 'I have broken my leg last year.', 'I has broke my leg last year.', 'I have break my leg last year.'], 0, 'last year → Past Simple.'),
    A('Wie sagst du „Er hat sich in den Finger geschnitten“?', ['He has cut his finger.', 'He has cutted his finger.', 'He have cut his finger.', 'He cutted his finger.'], 0, 'cut – cut – cut.'),
    A('Was bedeutet „plaster“ im britischen Englisch?', ['Pflaster', 'Medizin', 'Salbe', 'Spritze'], 0, 'plaster = Pflaster.'),
    A('Welches Hilfsverb gehört zu „she“?', ['has', 'have', 'is', 'does'], 0, 'she has + Past Participle.'),
    Z('Regelmäßig oder unregelmäßig (Past Participle)?', ['regelmäßig (-ed)', 'unregelmäßig'], [['played', 0], ['broken', 1], ['visited', 0], ['seen', 1], ['cut', 1], ['watched', 0], ['eaten', 1], ['finished', 0]], '-ed = regelmäßig.'),
    Z('Grundform oder Past Participle?', ['Grundform', 'Past Participle'], [['break', 0], ['broken', 1], ['fall', 0], ['fallen', 1], ['write', 0], ['written', 1], ['do', 0], ['done', 1]], 'break – broken usw.'),
    Z('Wo tut es weh?', ['Kopf / Hals', 'Bauch', 'Zähne / Ohren'], [['headache', 0], ['sore throat', 0], ['stomachache', 1], ['I feel sick', 1], ['toothache', 2], ['earache', 2]], 'Kopf, Hals / Bauch / Zähne, Ohren.'),
    Z('Present Perfect oder Past Simple?', ['Present Perfect', 'Past Simple'], [['I’ve lost my key.', 0], ['I lost my key yesterday.', 1], ['She has broken her arm.', 0], ['She broke her arm last week.', 1], ['We’ve finished.', 0], ['We finished at six.', 1]], 'have + Participle = Present Perfect; feste Zeit = Past Simple.'),
    L('I have ___ my arm. (break)', ['broken'], 'break – broken.', 'Setze das Past Participle ein.'),
    L('She has ___ her phone. (lose)', ['lost'], 'lose – lost.', 'Setze das Past Participle ein.'),
    L('We have ___ the film. (see)', ['seen'], 'see – seen.', 'Setze das Past Participle ein.'),
    L('He has ___ his homework. (do)', ['done'], 'do – done.', 'Setze das Past Participle ein.'),
    L('They have ___ football all afternoon. (play)', ['played'], 'play → played.', 'Setze das Past Participle ein.'),
    L('I haven’t ___ breakfast today. (eat)', ['eaten'], 'eat – eaten.', 'Setze das Past Participle ein.'),
    L('She ___ cut her finger. (hat)', ['has'], 'she → has.', 'Setze have oder has ein.'),
    L('___ you hurt yourself? – Yes, I have.', ['Have', 'have'], 'Have you …?', 'Setze have oder has ein.'),
    L('My brother ___ fallen off his bike.', ['has'], 'brother = he → has.', 'Setze have oder has ein.'),
    L('I’ve got a sore ___. (Hals)', ['throat'], 'throat = Hals.', 'Setze das fehlende Wort ein.'),
    L('Get ___ soon! (Gute Besserung)', ['well'], 'Get well soon!', 'Setze das fehlende Wort ein.'),
    L('What’s the ___? – I’ve got a toothache.', ['matter'], 'What’s the matter?', 'Setze das fehlende Wort ein.'),
    L('She has ___ a letter to her friend. (write)', ['written'], 'write – written.', 'Setze das Past Participle ein.'),
    L('We haven’t ___ lunch yet. (have)', ['had'], 'have – had – had.', 'Setze das Past Participle ein.'),
    K('Klicke alle Past Participles an.', 'I have *broken* my arm and she has *fallen* off her bike but we have *finished* our homework', 'broken, fallen, finished.'),
    K('Klicke alle Körperteile an.', 'My *knee* hurts and my *back* hurts and my *head* hurts too', 'knee, back, head.'),
    K('Klicke alle Hilfsverben des Present Perfect an.', 'I *have* lost my key and she *has* found it', 'have und has.'),
    K('Klicke alle Beschwerden an.', 'I’ve got a *headache* and a sore *throat* and a *cough*', 'headache, throat, cough.'),
    S('Ordne die Wörter zu einem Satz.', ['I', 'have', 'broken', 'my', 'arm'], 'I have broken my arm.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'has', 'lost', 'her', 'phone'], 'She has lost her phone.', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'hasn’t', 'done', 'his', 'homework'], 'He hasn’t done his homework.', true),
    S('Ordne die Wörter zu einer Frage.', ['Have', 'you', 'hurt', 'yourself'], 'Have you hurt yourself?', true),
    S('Ordne die Wörter zu einer Frage.', ['What’s', 'the', 'matter', 'with', 'your', 'leg'], 'What’s the matter with your leg?', true),
    H('Oh no! I’ve broken my arm. I fell off my bike.', 'Was ist passiert?', ['Die Person hat sich den Arm gebrochen.', 'Die Person hat sich das Bein gebrochen.', 'Das Fahrrad ist kaputt.', 'Die Person hat Fieber.'], 0, 'broken my arm.'),
    H('What’s the matter? – I’ve got a terrible headache. – You should drink some water and lie down.', 'Welchen Rat gibt die zweite Person?', ['Wasser trinken und hinlegen', 'zum Zahnarzt gehen', 'Tabletten nehmen', 'laufen gehen'], 0, 'drink water and lie down.'),
    H('She has cut her finger, but she hasn’t seen a doctor yet.', 'Was stimmt?', ['Sie war noch nicht beim Arzt.', 'Sie war beim Arzt.', 'Sie hat sich den Arm verletzt.', 'Sie hat Fieber.'], 0, 'hasn’t seen a doctor yet.'),
    H('My brother has fallen off his skateboard. He has hurt his knee.', 'Was hat er sich verletzt?', ['das Knie', 'den Arm', 'den Kopf', 'den Fuß'], 0, 'hurt his knee.'),
    D('I have broken my arm.', ['I have broken my arm.', 'I’ve broken my arm.'], 'Ich habe mir den Arm gebrochen.'),
    D('She has lost her phone.', ['She has lost her phone.', 'She’s lost her phone.'], 'Sie hat ihr Handy verloren.'),
    D('Have you hurt yourself?', ['Have you hurt yourself?'], 'Hast du dir wehgetan?'),
    D('Get well soon!', ['Get well soon!', 'Get well soon'], 'Gute Besserung!')
  ]
});
