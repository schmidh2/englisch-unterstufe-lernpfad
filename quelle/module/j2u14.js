/* More! 2, Unit 14: Move and keep fit! (Sport, Present Perfect mit already / yet / ever / never / just, Bitten und Angebote). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u14'), {
  voraus: ['j2u12', 'en7', 'j2u13'],
  lp: ['H2b', 'L2a', 'G2a', 'G2b', 'Z2', 'S2a', 'S2c', 'M'],
  inhalt: [
    { h: 'Sport und Fitness: Wörter', html: `
      <p>Sport ist ein gutes Thema, um Erfahrungen zu erzählen. Zuerst die Wörter. Erinnere dich an die Verben aus Kapitel 7: Bei Sportarten sagt man <b>play</b> (Ballspiele), <b>go</b> (Sportarten auf -ing) und <b>do</b> (Einzelsport ohne Ball).</p>
      ${tab(['Verb', 'Beispiele'], [
        ['<b>play</b> (Ballspiele und Spiele)', V('play volleyball') + ' · ' + V('play basketball') + ' · ' + V('play tennis') + ' · ' + V('play chess')],
        ['<b>go</b> (Sportarten auf -ing)', V('go swimming') + ' · ' + V('go climbing') + ' · ' + V('go skiing') + ' · ' + V('go sailing') + ' · ' + V('go surfing')],
        ['<b>do</b> (Einzelsport, Kampfsport, Turnen)', V('do judo') + ' · ' + V('do karate') + ' · ' + V('do gymnastics') + ' · ' + V('do athletics') + ' · ' + V('do yoga')]
      ])}
      ${tab(['English', 'Deutsch'], [
        [V('court') + ' · ' + V('pitch') + ' · ' + V('track') + ' · ' + V('pool') + ' · ' + V('gym'), 'Spielfeld (Tennis, Halle) · Fußballfeld · Laufbahn · Schwimmbecken · Turnhalle / Fitnessraum'],
        [V('racket') + ' · ' + V('net') + ' · ' + V('helmet') + ' · ' + V('trainers'), 'Schläger · Netz · Helm · Turnschuhe'], [V('to win') + ' · ' + V('to lose') + ' · ' + V('a team') + ' · ' + V('a match'), 'gewinnen · verlieren · Mannschaft · Spiel'],
        [V('to keep fit') + ' · ' + V('healthy') + ' · ' + V('exercise'), 'sich fit halten · gesund · Bewegung']
      ])}` },
    { h: 'Present Perfect mit ever und never', html: `
      <p>Aus Kapitel 29 kennst du das Present Perfect (<i>have / has + Past Participle</i>). Jetzt lernst du eine seiner wichtigsten Verwendungen: <b>Lebenserfahrung</b>. Die Frage lautet: „Hast du <b>schon einmal</b> …?“ – ohne zu sagen, <b>wann</b>.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Frage', V('Have you ever played golf?') + '<br>' + V('Has she ever been to London?'), 'Hast du schon einmal Golf gespielt? War sie schon einmal in London?'],
        ['Antwort ja', V('Yes, I have.') + ' · ' + V('Yes, I have. I played it last summer.'), 'Ja. · Ja, im letzten Sommer.'],
        ['Antwort nein', V('No, I haven’t.') + ' · ' + V('No, I’ve never played golf.'), 'Nein. · Nein, nie.']
      ])}
      <p><b>ever</b> (jemals) steht in <b>Fragen</b>, <b>never</b> (nie) in <b>Aussagen</b>. Beide stehen <b>zwischen <i>have / has</i> und dem Past Participle</b>: <i>Have you <b>ever</b> eaten sushi? · I’ve <b>never</b> eaten sushi.</i> <b>Nie doppelt verneinen:</b> <s>${E('I haven’t never played golf.')}</s> – <i>never</i> verneint schon.</p>
      <p><b>Folgefrage im Past Simple:</b> Sobald du <b>wann / wo / wie war es</b> fragst, wechselst du ins Past Simple: <i>Have you ever been to Italy? – Yes, I have. – When did you go? – Last summer. – What was it like? – It was great!</i></p>` },
    { h: 'already, yet und just', html: `
      <p>Drei kleine Wörter zeigen, wie nah etwas an der Gegenwart ist. Sie gehören zum Present Perfect und haben einen festen Platz:</p>
      ${tab(['Wort', 'Bedeutung', 'Position', 'Beispiel'], [
        ['<b>already</b>', 'schon (früher als gedacht)', 'zwischen have / has und Participle (oder am Satzende)', V('I’ve already finished.') + '<br>' + V('She’s already left.')],
        ['<b>yet</b>', 'bisher, schon, noch nicht', 'am <b>Ende</b> von Fragen und Verneinungen', V('Have you finished yet?') + '<br>' + V('I haven’t finished yet.')],
        ['<b>just</b>', 'gerade eben', 'zwischen have / has und Participle', V('He’s just arrived.') + '<br>' + V('We’ve just called.')]
      ])}
      <p><b>Auf Deutsch:</b> „Ich bin <b>schon</b> fertig“ = <i>I’ve <b>already</b> finished</i>; „Ich bin <b>noch nicht</b> fertig“ = <i>I haven’t finished <b>yet</b></i>. Das englische <i>yet</i> steht nie in Aussagen: <s>${E('I have yet finished.')}</s>. Und <i>yet</i> in einer Frage bedeutet „<b>schon</b>“: <i>Have you eaten yet?</i> = Hast du schon gegessen?</p>
      <p><b>been oder gone?</b> <i>She has <b>been</b> to the gym.</i> = Sie war dort und ist <b>wieder zurück</b>. <i>She has <b>gone</b> to the gym.</i> = Sie ist hingegangen und <b>noch dort</b>. Das ist ein feiner, aber wichtiger Unterschied.</p>` },
    { h: 'Bitten und Angebote machen', html: `
      <p>Beim Sport (und im Alltag) bittest du um etwas oder bietest Hilfe an. Dafür gibt es freundliche feste Wendungen:</p>
      ${tab(['Situation', 'Satz', 'Antworten'], [
        ['Bitte', V('Can you help me, please?') + '<br>' + V('Could you pass the ball, please?'), V('Sure. / No problem.') + '<br>' + V('Sorry, I can’t. I’m busy.')],
        ['Um Erlaubnis bitten', V('Can I borrow your racket?') + '<br>' + V('Could I use the pool?'), V('Of course. / Yes, go ahead.') + '<br>' + V('I’m afraid not.')],
        ['Hilfe anbieten', V('Shall I carry your bag?') + '<br>' + V('Would you like me to help?') + '<br>' + V('I’ll open the door.'), V('Yes, please. / Thanks, that’s kind.') + '<br>' + V('No, thanks. I’m fine.')]
      ])}
      <p><b>Could</b> klingt höflicher als <b>can</b>. <b>Shall I …?</b> ist ein britisches Angebot („Soll ich …?“). Beantworte Bitten freundlich – ein einfaches <i>No!</i> klingt schroff.</p>
      <p>Ein Text über Sport (erfunden): <i>I’ve done a lot of sports. I’ve played volleyball for two years, and last winter I went skiing for the first time. I’ve never done judo, but my cousin has – he’s already got a yellow belt! I haven’t tried climbing yet, but I’d love to. What sports have you tried?</i></p>` }
  ],
  merke: `<ul>
    <li><b>Present Perfect</b> für <b>Erfahrungen</b>: <i>Have you ever …?</i> – <i>Yes, I have. / No, I’ve never …</i> (nie doppelt verneinen).</li>
    <li><b>ever / never / already / just</b> stehen <b>zwischen have / has und Participle</b>; <b>yet</b> am <b>Satzende</b> (Frage, Verneinung).</li>
    <li><b>been</b> = da gewesen und zurück; <b>gone</b> = hingegangen und noch dort.</li>
    <li>Mit <b>when / where / what … like?</b> in die Vergangenheit wechseln: <i>When did you go?</i></li>
    <li>Bitten: <i>Could you …, please?</i> Angebote: <i>Shall I …? I’ll …</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('Did you ever play golf?')}</s> (Erfahrung) → ${E('Have you ever played golf?')} · <s>${E('I haven’t never been there.')}</s> → ${E('I’ve never been there.')} · <s>${E('I have yet finished.')}</s> → ${E('I haven’t finished yet.')} · <s>${E('I’ve already finished yet.')}</s> → ${E('I’ve already finished.')} · <s>${E('I have been to Italy last summer.')}</s> → ${E('I went to Italy last summer.')} · <s>${E('She has gone to London. She is back now.')}</s> → ${E('She has been to London.')} · <s>${E('I play climbing.')}</s> → ${E('I go climbing.')}</p>`,
  eltern: `<ul>
    <li>Das Present Perfect mit <b>ever / never / already / yet / just</b> ist <b>einer der schwierigsten Punkte im 2. Lernjahr</b>. Gute Übung: Jeden Tag eine Frage „Have you ever …?“ und eine Antwort mit <i>Yes, I have. / No, I’ve never …</i>.</li>
    <li>Die Stellung von <i>yet</i> (am Satzende) und <i>already</i> (in der Mitte) fällt vielen schwer. Ein Merkspruch: <b>yet = ans Ende, already = in die Mitte.</b></li>
    <li><b>been / gone:</b> Wenn jemand im Haus „weg“ ist, können Sie üben: <i>He’s gone to the shop.</i> (noch weg) – <i>He’s been to the shop.</i> (wieder da).</li>
    <li>Höfliche Bitten (<i>Could you …?</i>) sind im Englischen besonders wichtig – ein guter Anlass für freundliche Rollenspiele.</li></ul>`,
  karten: [
    ['volleyball', 'Volleyball'], ['gymnastics', 'Turnen'], ['athletics', 'Leichtathletik'], ['skiing', 'Skifahren'], ['climbing', 'Klettern'], ['sailing', 'Segeln'], ['surfing', 'Surfen'], ['skateboarding', 'Skateboardfahren'],
    ['court', 'Spielfeld (Tennis, Halle)'], ['pitch', 'Fußballfeld'], ['gym', 'Turnhalle, Fitnessraum'], ['racket', 'Schläger'], ['to keep fit', 'sich fit halten'], ['Have you ever …?', 'Hast du schon einmal …?'],
    ['I’ve never …', 'Ich habe noch nie …'], ['already', 'schon'], ['yet', 'noch nicht; schon (Frage)'], ['just', 'gerade eben'], ['been', 'gewesen (da gewesen)'], ['gone', 'gegangen (noch dort)'],
    ['I’ve already finished.', 'Ich bin schon fertig.'], ['I haven’t finished yet.', 'Ich bin noch nicht fertig.'], ['Could you help me, please?', 'Könnten Sie mir bitte helfen?'], ['Shall I carry your bag?', 'Soll ich deine Tasche tragen?'],
    ['Sure, no problem.', 'Klar, kein Problem.'], ['match', 'Spiel, Wettkampf'], ['team', 'Mannschaft']
  ],
  pool: [
    A('Wie fragst du „Warst du schon einmal in London?“', ['Have you ever been to London?', 'Did you ever be to London?', 'Have you ever gone London?', 'Are you ever been to London?'], 0, 'Have you ever been to …?'),
    A('Wie sagst du „Ich bin noch nie Ski gefahren“?', ['I’ve never skied.', 'I’ve ever skied.', 'I never have skied.', 'I haven’t never skied.'], 0, 'never statt not + ever.'),
    A('Welcher Satz ist richtig?', ['I’ve already finished.', 'I already have finished.', 'I’ve finished already yet.', 'I’ve already finish.'], 0, 'already zwischen have und Participle.'),
    A('Welcher Satz ist richtig?', ['I haven’t done my homework yet.', 'I haven’t do my homework yet.', 'I haven’t done my homework already.', 'I yet haven’t done my homework.'], 0, 'yet am Satzende.'),
    A('Wie fragst du „Hast du schon gegessen?“', ['Have you eaten yet?', 'Have you already eat?', 'Did you ever eat yet?', 'Have you yet eat?'], 0, 'Frage: yet am Ende.'),
    A('Wie sagst du „Er ist gerade gegangen“?', ['He has just left.', 'He just has leave.', 'He is just left.', 'He has leaved just.'], 0, 'has just + Participle.'),
    A('Welche Antwort passt zu „Have you ever played golf?“ (ja)', ['Yes, I have.', 'Yes, I did.', 'Yes, I was.', 'Yes, I do.'], 0, 'Kurzantwort mit have.'),
    A('Was bedeutet „She has been to Paris“?', ['Sie war schon in Paris (und ist zurück).', 'Sie ist nach Paris gefahren (und noch dort).', 'Sie fährt nach Paris.', 'Sie war nie in Paris.'], 0, 'been = hin und zurück.'),
    A('Was bedeutet „She has gone to Paris“?', ['Sie ist nach Paris gefahren und noch dort.', 'Sie war in Paris und ist zurück.', 'Sie war nie dort.', 'Sie wird hinfahren.'], 0, 'gone = noch dort.'),
    A('Wie sagst du „Ich spiele Volleyball“?', ['I play volleyball.', 'I go volleyball.', 'I do volleyball.', 'I make volleyball.'], 0, 'play + Ballspiel.'),
    A('Wie sagst du „Ich gehe klettern“?', ['I go climbing.', 'I play climbing.', 'I make climbing.', 'I am climb.'], 0, 'go + -ing.'),
    A('Welche Bitte ist höflich?', ['Could you open the window, please?', 'Open window!', 'You open the window.', 'I want window open.'], 0, 'Could you …, please?'),
    A('Wie bietest du Hilfe an?', ['Shall I carry your bag?', 'Do I carry your bag?', 'Am I carry your bag?', 'I carry your bag shall?'], 0, 'Shall I …?'),
    A('Welcher Ausdruck passt NICHT zum Present Perfect?', ['two hours ago', 'already', 'ever', 'yet'], 0, 'ago verlangt Past Simple.'),
    A('Was bedeutet „gymnastics“?', ['Turnen', 'Schwimmen', 'Reiten', 'Laufen'], 0, 'gymnastics = Turnen.'),
    A('Wie fragst du „Hast du schon einmal Sushi gegessen?“', ['Have you ever eaten sushi?', 'Did you ever ate sushi?', 'Have you ever ate sushi?', 'Do you ever eaten sushi?'], 0, 'eat – eaten.'),
    Z('already, yet oder just?', ['already (schon)', 'yet (noch nicht / schon?)', 'just (gerade)'], [['I’ve already seen it.', 0], ['I haven’t seen it yet.', 1], ['Have you finished yet?', 1], ['She’s already left.', 0], ['He has just arrived.', 2], ['They’ve just called.', 2]], 'already = schon, yet = noch nicht, just = gerade.'),
    Z('play, go oder do?', ['play', 'go', 'do'], [['basketball', 0], ['volleyball', 0], ['swimming', 1], ['climbing', 1], ['judo', 2], ['gymnastics', 2], ['skiing', 1], ['karate', 2], ['tennis', 0]], 'play + Ball, go + -ing, do + Einzelsport.'),
    Z('Ist die Person noch dort?', ['noch dort (gone)', 'wieder zurück (been)'], [['She has gone to the gym.', 0], ['She has been to the gym.', 1], ['They’ve gone to London.', 0], ['They’ve been to London twice.', 1], ['He’s gone shopping.', 0], ['I’ve never been to Spain.', 1]], 'gone = noch dort, been = war dort.'),
    Z('Frage mit ever oder Aussage mit never?', ['Frage (ever)', 'Aussage (never)'], [['Have you ever played golf?', 0], ['I’ve never played golf.', 1], ['Has she ever been to London?', 0], ['She’s never been to London.', 1], ['Have they ever tried sushi?', 0], ['They’ve never tried sushi.', 1]], 'ever in Fragen, never in Aussagen.'),
    L('Have you ___ been to Scotland?', ['ever'], 'Have you ever …?', 'Setze das fehlende Wort ein.'),
    L('I’ve ___ eaten sushi. (noch nie)', ['never'], 'never = nie.', 'Setze das fehlende Wort ein.'),
    L('We’ve ___ finished our homework. (schon)', ['already'], 'already = schon.', 'Setze das fehlende Wort ein.'),
    L('I haven’t seen the film ___. (noch nicht)', ['yet'], 'yet am Satzende.', 'Setze das fehlende Wort ein.'),
    L('She has ___ left. (gerade eben)', ['just'], 'just = gerade eben.', 'Setze das fehlende Wort ein.'),
    L('Have you ___ climbed a mountain? – Yes, I have.', ['ever'], 'ever in der Frage.', 'Setze das fehlende Wort ein.'),
    L('I have never ___ to Spain. (be)', ['been'], 'be – been.', 'Setze das Past Participle ein.'),
    L('He has ___ to the gym. He’s still there. (go)', ['gone'], 'gone = noch dort.', 'Setze das Past Participle ein.'),
    L('Have you ___ your lunch yet? (eat)', ['eaten'], 'eat – eaten.', 'Setze das Past Participle ein.'),
    L('I play volleyball, but I ___ judo. (do)', ['do'], 'do judo.', 'Setze das fehlende Verb ein.'),
    L('___ you open the window, please? (Könnten)', ['Could', 'could'], 'Could you …?', 'Setze das fehlende Wort ein.'),
    L('___ I carry your bag? (Soll ich)', ['Shall', 'shall'], 'Shall I …?', 'Setze das fehlende Wort ein.'),
    L('They have ___ played tennis. (noch nie)', ['never'], 'never = nie.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Signalwörter des Present Perfect an.', 'I have *already* finished and she hasn’t finished *yet* and they have *just* arrived', 'already, yet, just.'),
    K('Klicke alle Sportarten an.', 'I play *tennis* and my brother does *judo* and my sister goes *swimming*', 'tennis, judo, swimming.'),
    K('Klicke alle Past Participles an.', 'Have you ever *been* to Rome or *eaten* pizza there and *seen* the Colosseum', 'been, eaten, seen.'),
    K('Klicke die Wörter an, die eine Bitte oder ein Angebot einleiten.', '*Could* you help me please and *shall* I open the door', 'Could = Bitte, shall = Angebot.'),
    S('Ordne die Wörter zu einer Frage.', ['Have', 'you', 'ever', 'been', 'to', 'London'], 'Have you ever been to London?', true),
    S('Ordne die Wörter zu einem Satz.', ['I’ve', 'never', 'eaten', 'sushi'], 'I’ve never eaten sushi.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'has', 'already', 'finished', 'her', 'homework'], 'She has already finished her homework.', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'haven’t', 'seen', 'the', 'film', 'yet'], 'We haven’t seen the film yet.', true),
    S('Ordne die Wörter zu einer Bitte.', ['Could', 'you', 'open', 'the', 'window', 'please'], 'Could you open the window, please?', true),
    H('Have you ever been to Scotland? – No, I’ve never been there, but I’d love to go.', 'Was sagt die zweite Person?', ['Sie war noch nie dort.', 'Sie war schon dort.', 'Sie wohnt dort.', 'Sie fährt morgen hin.'], 0, 'never been = noch nie dort.'),
    H('Have you done your homework yet? – Yes, I’ve already finished it.', 'Was stimmt?', ['Die Hausübung ist fertig.', 'Die Hausübung ist nicht fertig.', 'Er hat noch nicht begonnen.', 'Er hat sie vergessen.'], 0, 'already finished.'),
    H('Where’s Tom? – He’s gone to the swimming pool.', 'Wo ist Tom jetzt?', ['im Schwimmbad', 'zu Hause', 'in der Schule', 'im Park'], 0, 'gone to = ist hingegangen.'),
    H('Could you open the window, please? – Sure, no problem.', 'Was bittet die erste Person?', ['das Fenster zu öffnen', 'die Tür zu schließen', 'das Licht anzuschalten', 'das Radio leiser zu stellen'], 0, 'open the window.'),
    D('Have you ever been to London?', ['Have you ever been to London?'], 'Warst du schon einmal in London?'),
    D('I’ve never eaten sushi.', ['I’ve never eaten sushi.', 'I have never eaten sushi.'], 'Ich habe noch nie Sushi gegessen.'),
    D('She has already finished her homework.', ['She has already finished her homework.', 'She’s already finished her homework.'], 'Sie hat ihre Hausübung schon fertig.'),
    D('Could you open the window, please?', ['Could you open the window, please?'], 'Könnten Sie bitte das Fenster öffnen?')
  ]
});
