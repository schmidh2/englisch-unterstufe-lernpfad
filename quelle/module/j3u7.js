/* More! 3, Unit 7: Friends forever (Present Perfect mit for und since, Freundschaft, Gesundheit, Mitgefühl, Leserbrief). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u7'), {
  kurz: 'Über Freundschaft und Gesundheit sprechen, das Present Perfect mit for und since verwenden, Mitgefühl zeigen und einen Brief an die Redaktion schreiben.',
  voraus: ['en16', 'j3u1', 'j3u3'],
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Present Perfect: have / has + Past Participle', html: `
      <p>Das <b>Present Perfect</b> verbindet <b>Vergangenheit und Gegenwart</b>: Es sagt, dass etwas <b>bis jetzt</b> gilt oder dass das Ergebnis jetzt noch wichtig ist. Du bildest es mit <b>have / has + Past Participle</b>.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('We have been friends for five years.') + '<br>' + V('She has lived here since 2020.'), 'Wir sind seit fünf Jahren Freunde. Sie wohnt seit 2020 hier.'],
        ['Verneinung', V('I haven’t seen him since Monday.') + '<br>' + V('He hasn’t called for a week.'), 'Ich habe ihn seit Montag nicht gesehen. Er hat eine Woche nicht angerufen.'],
        ['Frage', V('How long have you known her?') + '<br>' + V('Has he lived here long?'), 'Wie lange kennst du sie? Wohnt er schon lang hier?'],
        ['Kurzantwort', V('Yes, I have. / No, I haven’t.') + '<br>' + V('Yes, she has. / No, she hasn’t.'), 'Ja. / Nein.']
      ])}
      <p><b>have</b> bei <i>I, you, we, they</i>; <b>has</b> bei <i>he, she, it</i>. Die Past-Participle-Form regelmäßiger Verben endet auf <b>-ed</b> (<i>lived, worked</i>); unregelmäßige lernst du aus der Tabelle: <i>be – been, know – known, have – had, see – seen, go – gone / been</i>.</p>` },
    { h: 'for und since', html: `
      <p>Mit <b>for</b> sagst du <b>wie lange</b> (eine Zeitspanne), mit <b>since</b> sagst du <b>seit wann</b> (ein Zeitpunkt):</p>
      ${tab(['Wort', 'Frage', 'Beispiele'], [
        ['<b>for</b> + Zeitspanne', 'How long?', V('for two hours') + ' · ' + V('for a week') + ' · ' + V('for three years') + ' · ' + V('for ages') + ' · ' + V('for a long time')],
        ['<b>since</b> + Zeitpunkt', 'Since when?', V('since Monday') + ' · ' + V('since 2020') + ' · ' + V('since 8 o’clock') + ' · ' + V('since last summer') + ' · ' + V('since I was five')]
      ])}
      <p>Beispiele: <i>We’ve known each other <b>for</b> six years. We’ve known each other <b>since</b> primary school.</i> Der Unterschied zum Past Simple: <i>I lived in Graz for three years</i> (nicht mehr) – <i>I have lived in Graz for three years</i> (noch immer). Mit <b>ago</b> oder einer fixen Zeit (<i>last year, in 2019</i>) steht das <b>Past Simple</b>, nicht das Present Perfect: <i>I met her two years ago.</i></p>
      <p>Weitere Signalwörter: <b>ever</b> (jemals), <b>never</b>, <b>already</b> (schon), <b>yet</b> (noch nicht, schon in Fragen), <b>just</b> (gerade eben), <b>so far</b> (bisher): <i>Have you ever been to London? I’ve never been there. She has already finished.</i></p>` },
    { h: 'Freundschaft, Gesundheit und Mitgefühl', html: `
      <p>Wörter über Freundschaft: ${V('friendship')} · ${V('best friend')} · ${V('to get on with someone')} · ${V('to fall out with someone')} · ${V('to make up')} · ${V('to trust')} · ${V('loyal')} · ${V('honest')} · ${V('to share')} · ${V('to keep a secret')}</p>
      <p>Über Gesundheit sprichst du so (und das ist auch für den Arztbesuch wichtig):</p>
      ${tab(['English', 'Deutsch'], [
        [V('I’ve got a headache.') + ' · ' + V('I’ve got a sore throat.') + ' · ' + V('I’ve got a cold.') + ' · ' + V('I’ve got a temperature.'), 'Ich habe Kopfschmerzen. · Halsschmerzen · eine Erkältung · Fieber'],
        [V('My leg hurts.') + ' · ' + V('I feel sick.') + ' · ' + V('I’m tired.') + ' · ' + V('I’ve hurt my arm.'), 'Mein Bein tut weh. · Mir ist schlecht. · Ich bin müde. · Ich habe mir den Arm verletzt.'],
        [V('You should see a doctor.') + ' · ' + V('Take some medicine.') + ' · ' + V('Get some rest.') + ' · ' + V('Drink lots of water.'), 'Du solltest zum Arzt gehen. · Nimm Medizin. · Ruh dich aus. · Trink viel Wasser.']
      ])}
      <p><b>Mitgefühl zeigen:</b> ${V('I’m sorry to hear that.')} · ${V('Poor you!')} · ${V('Get well soon!')} · ${V('Is there anything I can do?')} · ${V('Take care!')} · ${V('Let me know if you need anything.')}</p>` },
    { h: 'Ein Brief an die Redaktion (letter to the editor)', html: `
      <p>Ein <b>Brief an die Redaktion</b> einer Schülerzeitung oder einer Zeitung ist ein <b>kurzer formeller Text</b>, in dem du <b>deine Meinung</b> zu einem Thema äußerst. Aufbau: <b>1. Anrede</b> (<i>Dear Editor,</i>) · <b>2.</b> Anlass (<i>I am writing about your article on …</i>) · <b>3.</b> Meinung mit Begründung · <b>4.</b> Schluss · <b>5.</b> Gruß (<i>Yours faithfully / sincerely</i>) und Name.</p>
      <p>Muster (erfunden): <i>Dear Editor, I am writing about your article “Are online friends real friends?”. In my opinion, online friends can be real friends. I have had a pen friend in Ireland since I was ten, and we have never met, but we have talked every week for three years. We trust each other and share our secrets. However, I think nothing is better than meeting in person. Yours faithfully, Sophie</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Anlass', V('I am writing about …') + ' · ' + V('I am writing in reply to …')],
        ['Meinung', V('In my opinion, …') + ' · ' + V('I strongly believe that …') + ' · ' + V('I don’t agree that …')],
        ['Begründen', V('This is because …') + ' · ' + V('For example, …') + ' · ' + V('I have … since / for …')],
        ['Schluss', V('I hope you will consider this.') + ' · ' + V('Thank you for reading.')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>Present Perfect = have / has + Past Participle</b>: von der Vergangenheit bis jetzt.</li>
    <li><b>for</b> + Zeitspanne (<i>for five years</i>); <b>since</b> + Zeitpunkt (<i>since 2020</i>).</li>
    <li>Mit <i>ago</i>, <i>yesterday</i>, <i>last year</i> → <b>Past Simple</b>.</li>
    <li>Signalwörter: <i>ever, never, already, yet, just, so far.</i></li>
    <li>Mitgefühl: <i>I’m sorry to hear that. Poor you! Get well soon!</i> · Brief an die Redaktion: Dear Editor – Anlass – Meinung – Gruß.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I live here for five years.')}</s> → ${E('I have lived here for five years.')} · <s>${E('I have lived here since five years.')}</s> → ${E('… for five years.')} · <s>${E('She has gone to London two years ago.')}</s> → ${E('She went to London two years ago.')} · <s>${E('I have seen him yesterday.')}</s> → ${E('I saw him yesterday.')} · <s>${E('How long do you know her?')}</s> → ${E('How long have you known her?')} · <s>${E('He have been here since Monday.')}</s> → ${E('He has been here since Monday.')}</p>`,
  eltern: `<ul>
    <li>Das <b>Present Perfect</b> ist eine der größten Hürden: Im Deutschen sagen wir „Ich wohne seit fünf Jahren hier“ (Präsens), im Englischen <i>I have lived here for five years</i>. Merksatz: „seit“ → <b>for / since</b> + <b>Present Perfect</b>.</li>
    <li><b>for</b> = „wie lange“ (Zeitspanne), <b>since</b> = „seit wann“ (Zeitpunkt). Üben Sie mit der Frage: „How long have you known your best friend?“</li>
    <li>Der Verbtrainer der App (Present Perfect) hilft, die <b>Past Participles</b> zu üben.</li>
    <li>Das Thema Gesundheit ist auch für den Urlaub nützlich. Der Brief an die Redaktion ist ein kleiner Schreibanlass; das Beispiel ist erfunden.</li></ul>`,
  karten: [
    ['friendship', 'Freundschaft'], ['best friend', 'beste/r Freund/in'], ['get on with', 'sich verstehen mit'], ['fall out with', 'sich zerstreiten mit'], ['make up', 'sich versöhnen'], ['trust', 'vertrauen'], ['loyal', 'treu'], ['honest', 'ehrlich'],
    ['for five years', 'seit fünf Jahren (Dauer)'], ['since 2020', 'seit 2020'], ['How long have you known her?', 'Wie lange kennst du sie?'], ['ever · never', 'jemals · nie'], ['already · yet', 'schon · noch nicht'], ['just', 'gerade eben'],
    ['headache', 'Kopfschmerzen'], ['sore throat', 'Halsschmerzen'], ['temperature', 'Fieber'], ['I feel sick.', 'Mir ist schlecht.'], ['I’m sorry to hear that.', 'Das tut mir leid.'], ['Get well soon!', 'Gute Besserung!'],
    ['Poor you!', 'Du Armer / Du Arme!'], ['Dear Editor,', 'Sehr geehrte Redaktion,'], ['In my opinion, …', 'Meiner Meinung nach …'], ['I am writing about …', 'Ich schreibe wegen …']
  ],
  pool: [
    A('Wie bildest du das Present Perfect?', ['have / has + Past Participle', 'was / were + -ing', 'did + Grundform', 'will + Grundform'], 0, 'have / has + Participle.'),
    A('Welcher Satz ist richtig?', ['I have lived here for five years.', 'I live here for five years.', 'I have lived here since five years.', 'I am living here for five years.'], 0, 'for + Present Perfect.'),
    A('Welcher Satz ist richtig?', ['She has lived here since 2020.', 'She has lived here for 2020.', 'She lives here since 2020.', 'She live here since 2020.'], 0, 'since + Zeitpunkt.'),
    A('Welcher Satz ist richtig?', ['How long have you known her?', 'How long do you know her?', 'How long did you known her?', 'How long are you knowing her?'], 0, 'How long have you known …?'),
    A('Welches Wort passt? We’ve been friends ___ primary school.', ['since', 'for', 'ago', 'during'], 0, 'since + Zeitpunkt.'),
    A('Welches Wort passt? We’ve been friends ___ six years.', ['for', 'since', 'ago', 'from'], 0, 'for + Zeitspanne.'),
    A('Welche Zeit passt: „I met her two years ___.“', ['ago → Past Simple', 'ago → Present Perfect', 'ago → Past Perfect', 'ago → Future'], 0, 'ago → Past Simple.'),
    A('Welcher Satz ist richtig?', ['I saw him yesterday.', 'I have seen him yesterday.', 'I have saw him yesterday.', 'I seen him yesterday.'], 0, 'yesterday → Past Simple.'),
    A('Wie heißt das Past Participle von „know“?', ['known', 'knew', 'knowed', 'know'], 0, 'know – knew – known.'),
    A('Wie heißt das Past Participle von „see“?', ['seen', 'saw', 'seed', 'sawn'], 0, 'see – saw – seen.'),
    A('Wie heißt das Past Participle von „be“?', ['been', 'was', 'being', 'were'], 0, 'be – was – been.'),
    A('Was bedeutet „Get well soon!“', ['Gute Besserung!', 'Bis bald!', 'Alles Gute!', 'Viel Glück!'], 0, 'Get well soon.'),
    A('Wie zeigst du Mitgefühl?', ['I’m sorry to hear that.', 'That’s funny.', 'Who cares?', 'Not my problem.'], 0, 'Mitgefühl.'),
    A('Wie beginnst du einen Brief an die Redaktion?', ['Dear Editor,', 'Hi mate!', 'Hey there,', 'Yo,'], 0, 'formell.'),
    A('Wie schließt du einen formellen Brief mit „Dear Editor“?', ['Yours faithfully,', 'See you!', 'Bye bye,', 'Love,'], 0, 'Yours faithfully.'),
    Z('for oder since?', ['for', 'since'], [['three years', 0], ['a week', 0], ['a long time', 0], ['Monday', 1], ['2020', 1], ['last summer', 1]], 'for = Dauer, since = Zeitpunkt.'),
    Z('Present Perfect oder Past Simple?', ['Present Perfect', 'Past Simple'], [['I have lived here for five years.', 0], ['I lived there in 2019.', 1], ['She has been ill since Monday.', 0], ['She was ill last week.', 1], ['We’ve known each other for ages.', 0], ['We met two years ago.', 1]], 'bis jetzt / abgeschlossen.'),
    Z('Welches Past Participle?', ['regelmäßig (-ed)', 'unregelmäßig'], [['lived', 0], ['worked', 0], ['played', 0], ['known', 1], ['been', 1], ['seen', 1]], 'regelmäßig / unregelmäßig.'),
    Z('Krankheit oder Ratschlag?', ['Beschwerde', 'Ratschlag'], [['I’ve got a headache.', 0], ['I feel sick.', 0], ['Get some rest.', 1], ['See a doctor.', 1]], 'Beschwerde / Ratschlag.'),
    L('We have ___ friends for five years. (be)', ['been'], 'be – been.', 'Setze das Participle ein.'),
    L('She has ___ here since 2020. (live)', ['lived'], 'lived.', 'Setze das Participle ein.'),
    L('I haven’t ___ him since Monday. (see)', ['seen'], 'see – seen.', 'Setze das Participle ein.'),
    L('How long ___ you known her? (have)', ['have'], 'have you known.', 'Setze das fehlende Wort ein.'),
    L('He ___ been here since eight. (has)', ['has'], 'he → has.', 'Setze das fehlende Wort ein.'),
    L('We’ve been friends ___ six years. (for)', ['for'], 'for + Dauer.', 'Setze for oder since ein.'),
    L('We’ve been friends ___ primary school. (since)', ['since'], 'since + Zeitpunkt.', 'Setze for oder since ein.'),
    L('I’ve got a sore ___. (Hals)', ['throat'], 'sore throat.', 'Setze das fehlende Wort ein.'),
    L('I’m sorry to ___ that. (hören)', ['hear'], 'hear that.', 'Setze das fehlende Wort ein.'),
    L('___ well soon! (Gute Besserung)', ['Get'], 'Get well soon.', 'Setze das fehlende Wort ein.'),
    L('Have you ___ been to London? (jemals)', ['ever'], 'ever.', 'Setze das fehlende Wort ein.'),
    L('I have ___ finished my homework. (schon)', ['already'], 'already.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Formen des Present Perfect an.', 'We *have* *been* friends and she *has* *lived* here but I *haven’t* *seen* him', 'have been, has lived, haven’t seen.'),
    K('Klicke alle Zeitangaben mit „since“ an.', 'We have known each other *since* *Monday* and *since* *2020* but also for *two* *years*', 'since Monday, since 2020.'),
    K('Klicke alle Beschwerden an.', 'I’ve got a *headache* and a *sore* *throat* and a *temperature* but my *leg* is fine', 'headache, sore throat, temperature.'),
    K('Klicke alle Wörter an, die Mitgefühl zeigen.', '*Poor* *you* and *I’m* *sorry* to hear that and *get* *well* *soon*', 'Poor you, I’m sorry, get well soon.'),
    S('Ordne die Wörter zu einem Satz.', ['We', 'have', 'been', 'friends', 'for', 'five', 'years'], 'We have been friends for five years.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'has', 'lived', 'here', 'since', '2020'], 'She has lived here since 2020.', true),
    S('Ordne die Wörter zu einer Frage.', ['How', 'long', 'have', 'you', 'known', 'her'], 'How long have you known her?', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'haven’t', 'seen', 'him', 'since', 'Monday'], 'I haven’t seen him since Monday.', true),
    H('We have been best friends for six years. We met at primary school.', 'Wie lange sind sie befreundet?', ['sechs Jahre', 'zwei Jahre', 'zehn Jahre', 'ein Jahr'], 0, 'six years.'),
    H('I’ve got a headache and a sore throat. – I’m sorry to hear that. You should get some rest and drink lots of water.', 'Was ist der Rat?', ['Ruhe und viel Wasser', 'Schule besuchen', 'Sport machen', 'Pizza essen'], 0, 'rest and water.'),
    H('I have had a pen friend in Ireland since I was ten. We have never met, but we talk every week.', 'Wo lebt der Brieffreund?', ['in Irland', 'in England', 'in Wales', 'in Schottland'], 0, 'Ireland.'),
    D('We have been friends for five years.', ['We have been friends for five years.', 'We’ve been friends for five years.'], 'Wir sind seit fünf Jahren befreundet.'),
    D('She has lived here since 2020.', ['She has lived here since 2020.', 'She’s lived here since 2020.'], 'Sie wohnt seit 2020 hier.'),
    D('I’m sorry to hear that.', ['I’m sorry to hear that.'], 'Das tut mir leid.')
  ]
});
