/* Present Simple für die Zukunft, want someone to do something, Theaterwoche, Ablaufplan. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u7'), {
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'S4a', 'S4c', 'M'],
  inhalt: [
    { h: 'Present Simple für die Zukunft: Fahrpläne und feste Termine', html: `
      <p>Das <b>Present Simple</b> beschreibt nicht nur Gewohnheiten, sondern auch <b>Zukünftiges, das fest geplant ist</b>, besonders bei <b>Fahrplänen, Programmen, Stundenplänen und Terminen</b>: <i>The plane leaves at nine tomorrow.</i> Im Deutschen sagst du dasselbe mit dem Präsens („Der Flug geht morgen um neun“).</p>
      ${tab(['Beispiel', 'Deutsch'], [
        [V('The train to Redmoor leaves at 8.15 tomorrow.'), 'Der Zug nach Redmoor (erfundener Ort) fährt morgen um 8.15 Uhr ab.'],
        [V('The museum opens at ten and closes at five.'), 'Das Museum öffnet um zehn und schließt um fünf.'],
        [V('Our holiday starts on Saturday.'), 'Unsere Ferien beginnen am Samstag.'],
        [V('What time does the film begin tonight?'), 'Wann beginnt der Film heute Abend?']
      ])}
      <p><b>Unterschied zu going to und Present Progressive:</b> <i>I’m going to visit my aunt.</i> (mein Plan) · <i>I’m flying to Madrid on Friday.</i> (fest vereinbart, Ticket gebucht) · <i>The flight leaves at six.</i> (Fahrplan, nicht meine Entscheidung). Nach <b>when, as soon as, before, after, if</b> steht in Zukunftssätzen ebenfalls das Present Simple: <i>I’ll call you when I arrive.</i> (nicht <s>when I will arrive</s>).</p>` },
    { h: 'want / ask / tell someone to do something', html: `
      <p>Im Deutschen sagst du „Ich will, dass du hilfst“. Im Englischen gibt es dafür eine kurze Form: <b>want + Person + to + Grundform</b>: <i>I want <b>you to help</b> me.</i> (nicht <s>I want that you help</s>). Dasselbe gilt für <i>ask, tell, would like, need, expect, allow, teach</i>.</p>
      ${tab(['Muster', 'Beispiel', 'Deutsch'], [
        ['want + Person + to', V('She wants me to come.'), 'Sie möchte, dass ich komme.'],
        ['ask + Person + to', V('The teacher asked us to stay together.'), 'Die Lehrerin bat uns, zusammenzubleiben.'],
        ['tell + Person + to', V('The pilot told everyone to sit down.'), 'Der Pilot sagte allen, sie sollen sich setzen.'],
        ['would like + Person + to', V('I’d like you to meet my cousin.'), 'Ich möchte, dass du meinen Cousin kennenlernst.'],
        ['verneint: not to', V('Mum told me not to touch the oven.'), 'Mama sagte mir, ich solle den Ofen nicht anfassen.']
      ])}
      <p><b>Wichtig:</b> Nach <i>want</i> steht das Objekt (<i>me, you, him, her, us, them</i>), nicht das Subjekt (<s>I want he to come</s> → <i>I want him to come</i>).</p>` },
    { h: 'Hinter der Bühne: eine Theaterwoche', html: `
      <p>Am Theater braucht man beides: einen festen <b>Zeitplan</b> (Present Simple) und viele <b>Bitten und Anweisungen</b> (want / ask / tell + Person + to). Das Stück und die Gruppe sind erfunden:</p>
      ${tab(['English', 'Deutsch'], [
        [V('Our theatre week starts on Monday.'), 'Unsere Theaterwoche beginnt am Montag.'],
        [V('The first rehearsal begins at nine and ends at noon.'), 'Die erste Probe beginnt um neun und endet zu Mittag.'],
        [V('The director wants the actors to speak louder.'), 'Die Regisseurin will, dass die Schauspieler lauter sprechen.'],
        [V('She asks Leo to hold the ladder.'), 'Sie bittet Leo, die Leiter zu halten.'],
        [V('The doors open at half past six on Friday.'), 'Am Freitag öffnen die Türen um halb sieben.']
      ])}
      <p>Wortschatz: ${V('stage')} · ${V('curtain')} · ${V('costume')} · ${V('rehearsal')} · ${V('director')} · ${V('actor')} · ${V('audience')} · ${V('spotlight')} (Bühne · Vorhang · Kostüm · Probe · Regisseur/in · Schauspieler/in · Publikum · Scheinwerfer).</p>` },
    { h: 'Einen Ablaufplan und eine Aufgabenliste schreiben', html: `
      <p>Ein <b>Ablaufplan</b> (<i>schedule</i>) nennt Uhrzeit und Ereignis im <b>Present Simple</b>. Eine <b>Aufgabenliste</b> sagt, wer was tun soll.</p>
      <p>Muster (erfunden): <i>Hi everyone! Here is the plan for Friday. The rehearsal starts at two. We have a break at four, and the show begins at seven. I want Amira to check the lights and I’d like Leo to open the curtain. Please don’t eat in your costumes! I’ll send you a message when the programme is ready. Thanks, Nora</i></p>
      ${tab(['Teil', 'Formel'], [
        ['Einleitung', V('Here is the plan for …')],
        ['Zeiten', V('… starts at … / … ends at …')],
        ['Aufgaben', V('I want … to … / I’d like … to …')],
        ['Verbot', V('Please don’t … / I asked you not to …')],
        ['Schluss', V('I’ll send you a message when …')]
      ])}
      <p>Rückfragen zum Plan: <i>What time does the break start? Who do you want to help you? When does the show finish?</i></p>` }
  ],
  merke: `<ul>
    <li><b>Present Simple für die Zukunft:</b> Fahrpläne, Programme, feste Termine (<i>The train leaves at eight. The film starts at seven.</i>).</li>
    <li>Nach <i>when, as soon as, before, after, if</i> steht in Zukunftssätzen das Present Simple (<i>I’ll call you when I arrive.</i>).</li>
    <li><b>want / ask / tell + Person + to + Grundform</b> (<i>She wants me to come.</i>); verneint <i>not to</i>.</li>
    <li>Nach want steht das <b>Objekt</b> (<i>me, him, us</i>), nicht das Subjekt.</li>
    <li>Ablaufplan: Uhrzeit + Present Simple; Aufgaben mit <i>want / would like + Person + to</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I want that you help me.')}</s> → ${E('I want you to help me.')} · <s>${E('She wants I come.')}</s> → ${E('She wants me to come.')} · <s>${E('The train will leave at eight tomorrow.')}</s> (Fahrplan) → ${E('The train leaves at eight tomorrow.')} · <s>${E('I’ll call you when I will arrive.')}</s> → ${E('I’ll call you when I arrive.')} · <s>${E('He told me to not touch it.')}</s> → ${E('He told me not to touch it.')}</p>`,
  eltern: `<ul>
    <li>Das <b>Present Simple für die Zukunft</b> gibt es im Deutschen genauso (Präsens für Fahrpläne). Der Stolperstein sind Sätze mit <i>when / if</i>: Dort steht kein <i>will</i>.</li>
    <li>Die Konstruktion <b>want someone to do something</b> fehlt im Deutschen („ich will, dass du …“). Üben Sie mit Alltag: „I want you to tidy your room.“ – „My teacher wants us to read the book.“</li>
    <li>Lassen Sie Ihr Kind einen echten Tagesplan auf Englisch schreiben (<i>The film starts at …, the bus leaves at …</i>) und Aufgaben verteilen (<i>I want you to …</i>).</li>
    <li>Die Theatergruppe, das Stück und der Ort Redmoor sind erfunden.</li></ul>`,
  karten: [
    ['stage', 'Bühne'], ['curtain', 'Vorhang'], ['costume', 'Kostüm'], ['rehearsal', 'Probe'], ['director', 'Regisseur/in'], ['actor', 'Schauspieler/in'], ['audience', 'Publikum'], ['spotlight', 'Scheinwerfer'],
    ['ladder', 'Leiter'], ['schedule', 'Zeitplan, Ablaufplan'], ['break', 'Pause'], ['leaves at eight', 'fährt um acht ab'], ['opens · closes', 'öffnet · schließt'],
    ['I want you to help me.', 'Ich möchte, dass du mir hilfst.'], ['She asked us to wait.', 'Sie bat uns zu warten.'], ['He told me not to touch it.', 'Er sagte mir, ich solle es nicht anfassen.'],
    ['I’d like you to meet my cousin.', 'Ich möchte, dass du meinen Cousin kennenlernst.'], ['script', 'Textbuch, Drehbuch'], ['noon', 'Mittag'], ['louder', 'lauter'], ['The show begins at …', 'Die Aufführung beginnt um …'],
    ['Here is the plan.', 'Hier ist der Plan.'], ['when I arrive', 'wenn ich ankomme']
  ],
  pool: [
    A('Welcher Satz zeigt einen Fahrplan richtig?', ['The train leaves at eight tomorrow.', 'The train will leaves at eight tomorrow.', 'The train is leave at eight tomorrow.', 'The train leaving at eight tomorrow.'], 0, 'Fahrplan: Present Simple.'),
    A('Welcher Satz ist richtig?', ['The museum opens at ten.', 'The museum open at ten.', 'The museum opens at ten o’clock the museum.', 'The museum is open at ten.'], 0, 'he/she/it: -s.'),
    A('Welcher Satz ist richtig?', ['I’ll call you when I arrive.', 'I’ll call you when I will arrive.', 'I’ll call you when I arrived.', 'I call you when I will arrive.'], 0, 'Nach when: Present Simple.'),
    A('Welcher Satz ist richtig?', ['I want you to help me.', 'I want that you help me.', 'I want you help me.', 'I want you helping me.'], 0, 'want + Person + to.'),
    A('Welcher Satz ist richtig?', ['She wants me to come.', 'She wants I to come.', 'She wants that I come.', 'She wants me come.'], 0, 'wants + me + to.'),
    A('Wie sagst du „Er sagte mir, ich solle es nicht anfassen“?', ['He told me not to touch it.', 'He told me to not touching it.', 'He said me not touch it.', 'He told not me to touch it.'], 0, 'told + me + not to + Grundform.'),
    A('Wie fragst du „Wann beginnt der Film?“', ['What time does the film start?', 'What time starts the film?', 'When the film starts?', 'What time the film does start?'], 0, 'does + Grundform.'),
    A('Was bedeutet „rehearsal“?', ['Probe', 'Pause', 'Aufführung', 'Einladung'], 0, 'rehearsal = Probe.'),
    A('Was bedeutet „audience“?', ['Publikum', 'Tonanlage', 'Bühne', 'Eintritt'], 0, 'audience = Publikum.'),
    A('Die Regisseurin möchte, dass Leo die Leiter hält. Welcher Satz passt?', ['She wants Leo to hold the ladder.', 'She wants that Leo holds the ladder.', 'She wants Leo hold the ladder.', 'She wants to Leo hold the ladder.'], 0, 'want + Person + to + Grundform.'),
    A('Welcher Satz passt in einen Ablaufplan?', ['The show begins at seven.', 'The show began at seven.', 'The show has begun at seven.', 'The show was beginning at seven.'], 0, 'Programm: Present Simple.'),
    A('Was bedeutet „curtain“?', ['Vorhang', 'Karton', 'Kostüm', 'Scheinwerfer'], 0, 'curtain = Vorhang.'),
    A('Was gehört nicht in einen Ablaufplan?', ['ein geheimer Tagebucheintrag', 'die Uhrzeit', 'die Pause', 'der Beginn der Aufführung'], 0, 'unpassend.'),
    A('Wie fragst du nach dem Ende der Aufführung?', ['When does the show finish?', 'When finishes the show?', 'When the show finishes?', 'When do the show finish?'], 0, 'does + Grundform.'),
    A('Was bedeutet „noon“?', ['Mittag', 'Mitternacht', 'Mond', 'Morgen'], 0, 'noon = 12 Uhr mittags.'),
    Z('Present Simple für die Zukunft oder für Gewohnheiten?', ['Zukunft (Fahrplan)', 'Gewohnheit'], [['The bus leaves at eight tomorrow.', 0], ['I take the bus every day.', 1], ['The film starts at seven tonight.', 0], ['She plays tennis on Mondays.', 1], ['Our flight departs on Friday.', 0], ['He gets up at six.', 1]], 'Fahrplan vs. Gewohnheit.'),
    Z('Richtig oder falsch?', ['richtig', 'falsch'], [['I’ll call you when I arrive.', 0], ['I’ll call you when I will arrive.', 1], ['I want you to help.', 0], ['I want that you help.', 1], ['She wants me to come.', 0], ['She wants I come.', 1]], 'Nach when: Present Simple; want + Person + to.'),
    Z('Welche Person gehört wohin?', ['Subjekt (I, you, he)', 'Objekt (me, you, him)'], [['I', 0], ['he', 0], ['they', 0], ['me', 1], ['him', 1], ['them', 1]], 'want + Objekt + to.'),
    Z('Person oder Sache am Theater?', ['Person', 'Sache'], [['director', 0], ['actor', 0], ['singer', 0], ['curtain', 1], ['costume', 1], ['spotlight', 1]], 'director, actor, singer / curtain, costume, spotlight.'),
    L('The train ___ at eight tomorrow. (leave)', ['leaves'], 'he/she/it: leaves.', 'Setze die Form ein.'),
    L('The shop ___ at nine and closes at six. (open)', ['opens'], 'opens.', 'Setze die Form ein.'),
    L('I’ll call you when I ___. (arrive)', ['arrive'], 'Present Simple nach when.', 'Setze die Form ein.'),
    L('She wants ___ to help her. (me)', ['me'], 'Objekt: me.', 'Setze das fehlende Wort ein.'),
    L('I want ___ to meet my friend. (you)', ['you'], 'want + you + to.', 'Setze das fehlende Wort ein.'),
    L('She told us ___ to eat in our costumes. (nicht)', ['not'], 'not to eat.', 'Setze das fehlende Wort ein.'),
    L('The director asked us to stay ___. (zusammen)', ['together'], 'together = zusammen.', 'Setze das fehlende Wort ein.'),
    L('The actors are standing on the ___. (Bühne)', ['stage'], 'stage = Bühne.', 'Setze das fehlende Wort ein.'),
    L('The first ___ begins at nine on Monday. (Probe)', ['rehearsal'], 'rehearsal = Probe.', 'Setze das fehlende Wort ein.'),
    L('What time ___ the museum close?', ['does'], 'does + Grundform.', 'Setze does oder do ein.'),
    L('The show ___ at seven on Friday. (begin)', ['begins'], 'Programm: Present Simple mit -s.', 'Setze die Form ein.'),
    L('I’d like Leo ___ open the curtain.', ['to'], 'would like + Person + to.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Verben an, die ein Fahrplan-Present-Simple zeigen.', 'The train *leaves* at eight and the museum *opens* at ten and the film *starts* at seven', 'leaves, opens, starts.'),
    K('Klicke alle Objektpronomen an.', 'She wants *me* to help *him* and he wants *us* to ask *them*', 'me, him, us, them.'),
    K('Klicke alle Wörter an, die zum Theater gehören.', 'The *actors* are on the *stage* and the *director* is waiting behind the *curtain*', 'actors, stage, director, curtain.'),
    K('Klicke alle Uhrzeiten und Tage an.', 'The rehearsal starts on *Monday* at *nine* and ends at *noon* in the big hall', 'Monday, nine, noon.'),
    S('Ordne die Wörter zu einem Satz.', ['The', 'train', 'leaves', 'at', 'eight', 'tomorrow'], 'The train leaves at eight tomorrow.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'wants', 'me', 'to', 'come'], 'She wants me to come.', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'told', 'me', 'not', 'to', 'touch', 'it'], 'He told me not to touch it.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'time', 'does', 'the', 'film', 'start'], 'What time does the film start?', true),
    H('The plane leaves at nine tomorrow morning, so I want you to be at the airport at seven.', 'Wann soll die Person am Flughafen sein?', ['um sieben', 'um neun', 'um acht', 'um zehn'], 0, 'at seven.'),
    H('The director asked us to stay behind the curtain because the audience was already coming in.', 'Warum sollen sie hinter dem Vorhang bleiben?', ['Das Publikum kommt schon herein.', 'Es ist kalt.', 'Die Bühne ist nass.', 'Die Probe ist zu Ende.'], 0, 'The audience was already coming in.'),
    H('The rehearsal starts at two, we have a break at four, and the show begins at seven.', 'Wann ist Pause?', ['um vier', 'um zwei', 'um sieben', 'um fünf'], 0, 'a break at four.'),
    D('The train leaves at eight.', ['The train leaves at eight.', 'The train leaves at eight o’clock.'], 'Der Zug fährt um acht ab.'),
    D('I want you to help me.', ['I want you to help me.'], 'Ich möchte, dass du mir hilfst.'),
    D('The show begins at seven.', ['The show begins at seven.', 'The show begins at seven o’clock.'], 'Die Aufführung beginnt um sieben.')
  ]
});
