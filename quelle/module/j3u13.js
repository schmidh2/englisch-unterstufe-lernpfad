/* More! 3, Unit 13: Difficult decisions (Second Conditional, Dilemmas, Rat geben). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u13'), {
  kurz: 'Über Entscheidungen und Dilemmas sprechen, den Second Conditional (if + Past, would) verwenden, Ratschläge geben und einen Dialog oder eine Nachricht schreiben.',
  voraus: ['j3u5', 'j3u9'],
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Second Conditional: Was wäre, wenn …?', html: `
      <p>Der <b>Second Conditional</b> (Bedingungssatz Typ 2) spricht über Dinge, die <b>unwahrscheinlich oder erfunden</b> sind: <i>If I won a million euros, I would travel the world.</i> Du bildest ihn mit <b>if + Past Simple</b> im Nebensatz und <b>would + Grundform</b> im Hauptsatz.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('If I had a pet, I would take it for a walk every day.') + '<br>' + V('I would be happy if I could fly.'), 'Wenn ich ein Haustier hätte, ginge ich täglich mit ihm spazieren. Ich wäre glücklich, wenn ich fliegen könnte.'],
        ['Verneinung', V('If I had more time, I wouldn’t be so stressed.'), 'Wenn ich mehr Zeit hätte, wäre ich nicht so gestresst.'],
        ['Frage', V('What would you do if you found a wallet?') + '<br>' + V('Would you tell someone if you saw a crime?'), 'Was würdest du tun, wenn du eine Geldbörse fändest? Würdest du es jemandem sagen, wenn du ein Verbrechen sähest?'],
        ['Kurzantwort', V('Yes, I would. / No, I wouldn’t.'), 'Ja. / Nein.']
      ])}
      <p><b>Wichtig:</b> Im if-Satz steht <b>Past Simple</b>, aber es geht um <b>Gegenwart oder Zukunft</b> (nicht Vergangenheit!). Bei <b>be</b> sagt man im Standardenglisch: <i>If I were you, I would …</i> (nicht <i>was</i>). Vergleich: <i>If it rains, we’ll stay in.</i> (möglich; First Conditional) – <i>If it rained, we would stay in.</i> (unwahrscheinlich; Second Conditional). Mit <i>could</i> oder <i>might</i> statt <i>would</i>: <i>If I had a car, I could drive to the lake.</i></p>` },
    { h: 'Ratschläge geben: If I were you, …', html: `
      <p>Die schönste Verwendung des Second Conditional: <b>jemandem einen Rat geben</b>.</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Rat mit if', V('If I were you, I would talk to her.') + ' · ' + V('If I were you, I wouldn’t tell him.')],
        ['Rat mit should', V('You should ask your teacher.') + ' · ' + V('You shouldn’t worry.')],
        ['Rat mit Why don’t you …?', V('Why don’t you write her a message?')],
        ['Rat mit had better', V('You’d better apologise.') + ' (dringend)'],
        ['Rat annehmen / ablehnen', V('That’s a good idea.') + ' · ' + V('I’ll think about it.') + ' · ' + V('I’m not sure that would work.')]
      ])}
      <p>Um ein <b>Problem zu schildern</b>: <i>I have a problem. I don’t know what to do. My best friend told me a secret, and now someone else is asking me about it.</i> Fragen zum Rat: <i>What should I do? What would you do in my situation?</i></p>` },
    { h: 'Dilemmas: schwierige Entscheidungen', html: `
      <p>Ein <b>Dilemma</b> ist eine Situation, in der <b>beide Möglichkeiten Nachteile haben</b>. Beispiele (erfunden):</p>
      ${tab(['Dilemma', 'Frage'], [
        ['Du findest 50 Euro auf der Straße.', V('What would you do if you found 50 euros?')],
        ['Dein bester Freund hat bei einem Test geschummelt.', V('Would you tell the teacher if your friend cheated?')],
        ['Du bist zu zwei Partys am gleichen Abend eingeladen.', V('Which party would you go to?')],
        ['Du hast ein Geheimnis versprochen, aber es ist wichtig.', V('Would you keep the secret?')]
      ])}
      <p>Wörter: ${V('dilemma')} · ${V('decision')} · ${V('to decide')} · ${V('choice')} · ${V('to choose')} · ${V('honest')} · ${V('dishonest')} · ${V('guilty')} · ${V('trust')} · ${V('secret')} · ${V('to regret')} · ${V('to apologise')} · ${V('consequence')} · ${V('on the one hand … on the other hand …')} (einerseits … andererseits …) · ${V('It depends.')}</p>
      <p>Beispiel-Antwort: <i>If I found 50 euros, I would take it to the police. On the one hand, I could use the money. On the other hand, someone has lost it and they might need it more than me. It depends on the situation, but I think I would feel guilty if I kept it.</i></p>` },
    { h: 'Einen Dialog und eine Textnachricht schreiben', html: `
      <p>Ein <b>Dialog</b> zeigt, wie sich Personen über ein Problem unterhalten. Mit <b>Textnachrichten</b> (text messages) sprichst du mit Freundinnen oder Freunden kurz und locker.</p>
      <p>Dialog (erfunden): <i>– Hi Kim, I have a problem. – What’s up? – Max told me a secret, but now Anna is asking me about it. – If I were you, I wouldn’t tell her. – But I don’t want to lie. – You could say that you can’t talk about it. – That’s a good idea. Thanks!</i></p>
      <p>Textnachricht: <i>Hi Anna! Sorry, I can’t tell you. If I told you, I would break my promise. Hope you understand! 😊</i></p>
      ${tab(['Funktion', 'Formeln'], [
        ['Problem schildern', V('I have a problem.') + ' · ' + V('I don’t know what to do.')],
        ['Rat geben', V('If I were you, I would …') + ' · ' + V('You could …')],
        ['Zustimmung', V('That’s a good idea.') + ' · ' + V('Thanks for your advice!')],
        ['Kurznachricht', V('Hi …!') + ' · ' + V('Sorry, …') + ' · ' + V('Hope you understand!')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>Second Conditional:</b> <i>if + Past Simple, would + Grundform</i> (<i>If I had a pet, I would walk it every day.</i>) – unwahrscheinlich oder erfunden.</li>
    <li><b>If I were you, I would …</b> = Rat geben (nach if auch bei I / he / she: <i>were</i>).</li>
    <li>First Conditional (möglich): if + Present, will · Second (unwahrscheinlich): if + Past, would.</li>
    <li>Rat: <i>should, Why don’t you …?, You’d better …</i></li>
    <li>Dilemma: <i>on the one hand … on the other hand …, It depends.</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('If I would have a pet, I would walk it.')}</s> → ${E('If I had a pet, I would walk it.')} · <s>${E('If I was you, I would go.')}</s> → ${E('If I were you, I would go.')} (Standard) · <s>${E('If I had a pet, I will walk it.')}</s> → ${E('If I had a pet, I would walk it.')} · <s>${E('What do you do if you found a wallet?')}</s> → ${E('What would you do if you found a wallet?')} · <s>${E('I would to go.')}</s> → ${E('I would go.')}</p>`,
  eltern: `<ul>
    <li>Der <b>Second Conditional</b> entspricht dem deutschen Konjunktiv II („Wenn ich ein Haustier hätte, würde ich …“). Die Vergangenheitsform im if-Satz bedeutet im Englischen nicht „früher“, sondern „unwahrscheinlich / erfunden“.</li>
    <li>„If I were you, I would …“ ist die wichtigste Wendung zum <b>Rat geben</b>. Üben Sie sie mit Alltagsproblemen.</li>
    <li>Dilemmas eignen sich hervorragend zum Gespräch („What would you do if …?“) und fördern das Argumentieren. Alle Beispiele sind erfunden und altersgerecht; gehen Sie auf die Antworten Ihres Kindes offen ein.</li>
    <li>Beim Schreiben von Kurznachrichten gelten lockere Formen, aber vollständige Sätze üben bleibt wichtig.</li></ul>`,
  karten: [
    ['dilemma', 'Dilemma'], ['decision', 'Entscheidung'], ['decide', 'entscheiden'], ['choice', 'Wahl'], ['choose', 'wählen'], ['honest', 'ehrlich'], ['guilty', 'schuldig'], ['trust', 'Vertrauen'], ['secret', 'Geheimnis'],
    ['regret', 'bereuen'], ['apologise', 'sich entschuldigen'], ['consequence', 'Folge'], ['It depends.', 'Es kommt darauf an.'], ['If I were you, I would …', 'An deiner Stelle würde ich …'], ['What would you do?', 'Was würdest du tun?'],
    ['You could …', 'Du könntest …'], ['You’d better …', 'Du solltest besser …'], ['Why don’t you …?', 'Warum … du nicht?'], ['on the one hand', 'einerseits'], ['on the other hand', 'andererseits'],
    ['I don’t know what to do.', 'Ich weiß nicht, was ich tun soll.'], ['Thanks for your advice!', 'Danke für deinen Rat!'], ['keep a secret', 'ein Geheimnis wahren'], ['break a promise', 'ein Versprechen brechen']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['If I had a pet, I would walk it every day.', 'If I would have a pet, I would walk it every day.', 'If I have a pet, I would walk it every day.', 'If I had a pet, I will walk it every day.'], 0, 'if + Past, would.'),
    A('Welcher Satz ist richtig?', ['If I were you, I would talk to her.', 'If I was you, I would to talk to her.', 'If I am you, I would talk to her.', 'If I were you, I will talk to her.'], 0, 'If I were you, I would.'),
    A('Welcher Satz ist richtig?', ['What would you do if you found a wallet?', 'What do you do if you would find a wallet?', 'What would you do if you will find a wallet?', 'What you would do if you found a wallet?'], 0, 'What would you do if …?'),
    A('Welcher Satz ist ein First Conditional?', ['If it rains, we’ll stay in.', 'If it rained, we’d stay in.', 'If it had rained, we would have stayed in.', 'If it would rain, we stay in.'], 0, 'if + Present, will.'),
    A('Welcher Satz ist ein Second Conditional?', ['If I won a million, I would travel the world.', 'If I win a million, I will travel the world.', 'If I had won a million, I would have travelled.', 'If I win a million, I would travel.'], 0, 'if + Past, would.'),
    A('Wie gibst du einen Rat?', ['If I were you, I would apologise.', 'If I am you, I apologise.', 'I were you, I would apologise.', 'If you I were, I would apologise.'], 0, 'If I were you.'),
    A('Wie sagst du „Du solltest besser …“?', ['You’d better …', 'You better would …', 'You had to better …', 'You should better to …'], 0, 'had better.'),
    A('Wie sagst du „Es kommt darauf an“?', ['It depends.', 'It comes on.', 'It goes on.', 'It stands on.'], 0, 'It depends.'),
    A('Was bedeutet „on the one hand“?', ['einerseits', 'andererseits', 'außerdem', 'zuletzt'], 0, 'einerseits.'),
    A('Was bedeutet „dilemma“?', ['schwierige Wahl, bei der beides Nachteile hat', 'ein Fehler', 'ein Geheimnis', 'ein Urteil'], 0, 'Dilemma.'),
    A('Was bedeutet „regret“?', ['bereuen', 'erinnern', 'verlieren', 'sich ärgern'], 0, 'regret = bereuen.'),
    A('Was bedeutet „consequence“?', ['Folge', 'Reihenfolge', 'Konsequenz im Satz', 'Entscheidung'], 0, 'consequence = Folge.'),
    A('Welche Antwort passt zu „Would you tell the teacher?“', ['Yes, I would.', 'Yes, I will.', 'Yes, I do.', 'Yes, I am.'], 0, 'Kurzantwort would.'),
    A('Welche Aussage über den Second Conditional stimmt?', ['Er spricht über unwahrscheinliche Dinge.', 'Er spricht über die Vergangenheit.', 'Er spricht über sichere Zukunft.', 'Er spricht über Gewohnheiten.'], 0, 'unwahrscheinlich.'),
    A('Wie schreibst du eine kurze Nachricht an eine Freundin?', ['Hi Anna! Sorry, I can’t tell you.', 'Dear Madam, I regret to inform you', 'To whom it may concern:', 'Yours sincerely, Anna'], 0, 'locker.'),
    Z('First oder Second Conditional?', ['First (möglich)', 'Second (unwahrscheinlich)'], [['If it rains, we’ll stay in.', 0], ['If I won a million, I’d travel.', 1], ['If you hurry, you’ll catch the bus.', 0], ['If I were a bird, I’d fly.', 1], ['If I see her, I’ll tell her.', 0], ['If I had a dragon, I’d ride it.', 1]], 'First / Second.'),
    Z('Rat oder Problem?', ['Problem', 'Rat'], [['I don’t know what to do.', 0], ['I have a problem.', 0], ['If I were you, I’d talk to her.', 1], ['You should ask the teacher.', 1]], 'Problem / Rat.'),
    Z('Ehrlich oder unehrlich?', ['ehrlich', 'unehrlich'], [['tell the truth', 0], ['return a wallet', 0], ['apologise', 0], ['cheat', 1], ['keep stolen money', 1], ['lie', 1]], 'honest / dishonest.'),
    Z('einerseits oder andererseits?', ['einerseits', 'andererseits'], [['On the one hand, I could keep it.', 0], ['On the one hand, it’s a lot of money.', 0], ['On the other hand, someone lost it.', 1], ['On the other hand, I’d feel guilty.', 1]], 'one hand / other hand.'),
    L('If I ___ a pet, I would walk it every day. (have)', ['had'], 'if + Past.', 'Setze die Form ein.'),
    L('If I won a million, I ___ travel the world. (would)', ['would'], 'would + Grundform.', 'Setze das fehlende Wort ein.'),
    L('If I ___ you, I would talk to her. (be)', ['were'], 'If I were you.', 'Setze die Form ein.'),
    L('What ___ you do if you found a wallet? (would)', ['would'], 'What would you do?', 'Setze das fehlende Wort ein.'),
    L('Would you tell the teacher? – Yes, I ___. (would)', ['would'], 'Kurzantwort.', 'Setze das fehlende Wort ein.'),
    L('If I had more time, I ___ be so stressed. (wouldn’t)', ['wouldn’t', 'would not'], 'wouldn’t.', 'Setze das fehlende Wort ein.'),
    L('If I ___ a car, I could drive to the lake. (have)', ['had'], 'if + Past.', 'Setze die Form ein.'),
    L('You’d ___ apologise. (besser)', ['better'], 'You’d better.', 'Setze das fehlende Wort ein.'),
    L('___ don’t you write her a message? (Warum)', ['Why'], 'Why don’t you?', 'Setze das fehlende Wort ein.'),
    L('It ___ on the situation. (hängt ab)', ['depends'], 'It depends.', 'Setze die Form ein.'),
    L('On the one ___, I could keep it. (Hand)', ['hand'], 'on the one hand.', 'Setze das fehlende Wort ein.'),
    L('I don’t know what to ___. (tun)', ['do'], 'what to do.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Verben im if-Satz (Past Simple) an.', 'If I *had* a pet and if I *won* a prize and if she *knew* the answer we would be happy', 'had, won, knew.'),
    K('Klicke alle would-Formen an.', 'I *would* travel and she *wouldn’t* worry and *would* you tell the teacher', 'would, wouldn’t, would.'),
    K('Klicke alle Wörter an, die Entscheidungen beschreiben.', 'It is a difficult *decision* and a *dilemma* so I must *choose* and *decide*', 'decision, dilemma, choose, decide.'),
    K('Klicke alle Ratschläge an.', '*If* *I* *were* *you* I would ask the teacher and you *should* talk to her or you *could* write a message', 'If I were you, should, could.'),
    S('Ordne die Wörter zu einem Satz.', ['If', 'I', 'had', 'a', 'pet', 'we', 'would', 'walk', 'it'], 'If I had a pet we would walk it.', true),
    S('Ordne die Wörter zu einem Satz.', ['If', 'she', 'were', 'you', 'I', 'would', 'apologise'], 'If she were you I would apologise.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'would', 'you', 'do', 'if', 'Tom', 'found', 'money'], 'What would you do if Tom found money?', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'depends', 'on', 'the', 'situation'], 'It depends on the situation.', true),
    H('If I found 50 euros, I would take it to the police. On the one hand, I could use the money. On the other hand, someone has lost it.', 'Was würde die Person tun?', ['das Geld zur Polizei bringen', 'das Geld behalten', 'das Geld ausgeben', 'das Geld verstecken'], 0, 'police.'),
    H('I have a problem. Max told me a secret, but now Anna is asking me about it. – If I were you, I wouldn’t tell her.', 'Was rät die zweite Person?', ['nichts zu verraten', 'alles zu erzählen', 'wegzulaufen', 'zu lügen'], 0, 'don’t tell.'),
    H('Hi Anna! Sorry, I can’t tell you. If I told you, I would break my promise.', 'Warum erzählt die Person nichts?', ['Sie würde ein Versprechen brechen.', 'Sie hat es vergessen.', 'Sie ist müde.', 'Sie kennt es nicht.'], 0, 'break promise.'),
    D('If I had a pet, I would walk it every day.', ['If I had a pet, I would walk it every day.', 'If I had a pet I would walk it every day.'], 'Wenn ich ein Haustier hätte, würde ich täglich mit ihm gehen.'),
    D('If I were you, I would talk to her.', ['If I were you, I would talk to her.', 'If I were you I would talk to her.'], 'An deiner Stelle würde ich mit ihr reden.'),
    D('What would you do?', ['What would you do?'], 'Was würdest du tun?')
  ]
});
