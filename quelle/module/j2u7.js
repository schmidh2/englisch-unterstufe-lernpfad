/* More! 2, Unit 7: Plans for the weekend (going to verneint, might, Einladungen). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u7'), {
  voraus: ['en17', 'en7', 'j2u3'],
  lp: ['H2a', 'H2b', 'L2b', 'G2a', 'G2b', 'Z2', 'S2a', 'S2c', 'M'],
  inhalt: [
    { h: 'Das Wochenende: Aktivitäten', html: `
      <p>Am Montag fragen sich alle: <i>What did you do at the weekend?</i> – und am Freitag: <i>What are you going to do?</i> Dafür brauchst du Wörter für Freizeitpläne. Achte auf die <b>festen Verbindungen</b>: man sagt <i>go cycling</i>, <i>go shopping</i>, <i>have a party</i>, <i>play board games</i> – nicht „make a party“.</p>
      ${tab(['English', 'Deutsch'], [
        [V('go to the cinema') + ' · ' + V('go shopping'), 'ins Kino gehen · einkaufen gehen'], [V('go cycling') + ' · ' + V('go swimming'), 'Rad fahren · schwimmen gehen'], [V('have a party') + ' · ' + V('have a sleepover'), 'eine Party feiern · eine Übernachtungsparty machen'],
        [V('visit my grandparents'), 'meine Großeltern besuchen'], [V('play board games') + ' · ' + V('bake a cake'), 'Brettspiele spielen · einen Kuchen backen'], [V('stay at home') + ' · ' + V('relax'), 'zu Hause bleiben · sich entspannen'],
        [V('have a picnic') + ' · ' + V('go for a walk'), 'ein Picknick machen · spazieren gehen']
      ])}
      <p>Zeitangaben: ${V('at the weekend')} (britisch! Amerikaner sagen <i>on the weekend</i>) · ${V('on Saturday')} · ${V('on Saturday morning')} · ${V('this weekend')} · ${V('next weekend')} · ${V('tomorrow afternoon')}.</p>` },
    { h: 'going to: Verneinung und Fragen', html: `
      <p>Aus Band 1 kennst du <b>be going to + Grundform</b> für feste Pläne. Heute geht es um die <b>Verneinung</b> und um Fragen, die Pläne <b>ablehnen oder erfragen</b>. Du brauchst immer die richtige Form von <i>be</i> (<i>am / is / are</i>) und vor <i>going</i> das <i>not</i>.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('We’re going to play tennis.'), 'Wir werden Tennis spielen.'],
        ['Verneinung', V('I’m not going to watch TV.') + '<br>' + V('She isn’t going to come.') + '<br>' + V('They aren’t going to stay.'), 'Ich werde nicht fernsehen. Sie wird nicht kommen. Sie werden nicht bleiben.'],
        ['Frage', V('Are you going to go shopping?') + '<br>' + V('What are they going to do?'), 'Wirst du einkaufen gehen? Was werden sie tun?'],
        ['Kurzantwort', V('Yes, I am. / No, I’m not.') + '<br>' + V('Yes, she is. / No, she isn’t.'), 'Ja. / Nein.']
      ])}
      <p>Stolpersteine: <b>(1)</b> Das <i>am / is / are</i> darf nie fehlen: <s>${E('I not going to swim.')}</s>. <b>(2)</b> Kein <i>do</i> in Verneinung und Frage: <s>${E('I don’t going to swim.')}</s>. <b>(3)</b> Kurzantworten wiederholen <i>be</i>, nicht <i>do</i>: <i>No, I’m not.</i> – nicht <s>${E('No, I don’t.')}</s>. Und: Bei der Kurzform <i>I’m not</i> gibt es <b>keine</b> Kurzform wie „amn’t“.</p>` },
    { h: 'might: Es könnte sein', html: `
      <p>Wenn du dir <b>nicht sicher</b> bist, benutzt du <b>might</b>. Es steht für „<b>vielleicht / es könnte sein, dass …</b>“. Es ist ein Modalverb wie <i>can</i> und <i>should</i> – es hat also <b>kein -s</b>, danach folgt die <b>Grundform ohne to</b>.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Möglichkeit', V('I might go to the cinema.') + '<br>' + V('It might rain tomorrow.') + '<br>' + V('She might come to the party.'), 'Vielleicht gehe ich ins Kino. Vielleicht regnet es morgen. Vielleicht kommt sie zur Party.'],
        ['Verneinung', V('We might not go.') + '<br>' + V('He might not like it.'), 'Vielleicht gehen wir nicht. Vielleicht gefällt es ihm nicht.']
      ])}
      <p><b>Wie sicher bist du?</b> Eine Skala hilft: <i>I’m going to … (fast sicher, ein Plan) → I might … (50 : 50) → I’m not going to … (sicher nicht)</i>. Beispiel: <i>I’m going to visit Gran on Saturday. On Sunday I might go cycling, but I’m not sure. I’m not going to do homework!</i></p>
      <p>Bei <i>might</i> bildest du <b>keine Frage</b> mit <i>Might I …?</i> – das klingt sehr förmlich. Stattdessen fragst du: <i>Are you going to come? / Do you think it will rain?</i> und antwortest mit <i>I might.</i> Die Kurzantwort <b>I might.</b> bedeutet „Vielleicht.“. Auch <b>maybe</b> (vielleicht) ist ein gutes Wort: <i>Maybe I’ll stay home.</i> (<i>maybe</i> steht am Satzanfang, <i>might</i> mitten im Satz.)</p>` },
    { h: 'Einladungen, Karten und Kinokarten', html: `
      <p>Einladungen sind kurz, freundlich und enthalten immer: <b>Anlass, Ort, Zeit, Wunsch zu antworten.</b> Eine erfundene Einladung: <i>Hi Lena! I’m having a birthday party on Saturday 12th April at 3 o’clock at my house. Would you like to come? We’re going to play games, eat pizza and watch a film. Please tell me by Wednesday. Love, Mia</i></p>
      ${tab(['Zusagen', 'Absagen'], [
        [V('Great, I’d love to come!') + '<br>' + V('Yes, please! Thanks for inviting me.') + '<br>' + V('That sounds like fun.'), V('Sorry, I can’t come. I have to study.') + '<br>' + V('I’m afraid I’m busy on Saturday.') + '<br>' + V('Thanks, but I might be away.')]
      ])}
      <p>Eine <b>Geburtstagskarte</b>: <i>Dear Tom, Happy birthday! I hope you have a great day. Here’s a small present for you. See you at the party! Best wishes, Anna</i></p>
      <p>Am Kinoschalter: ${V('Two tickets for the five o’clock film, please.')} – ${V('That’s eleven pounds, please.')} – ${V('Oh no, it’s sold out! What a pity.')} Wenn du enttäuscht bist, sagst du: <i>What a pity! / That’s a shame. / Oh no!</i> und schlägst etwas Neues vor: <i>Let’s go tomorrow instead.</i></p>` }
  ],
  merke: `<ul>
    <li><b>be going to</b> = Plan. Verneinung: <b>I’m not / isn’t / aren’t going to + Grundform</b>. Kurzantwort mit <b>be</b>: <i>No, I’m not.</i></li>
    <li><b>might + Grundform</b> = vielleicht, es könnte sein. Kein -s, kein to. Verneinung: <b>might not</b>.</li>
    <li>Einladen: <i>Would you like to come?</i> – zusagen: <i>I’d love to.</i> – absagen: <i>Sorry, I can’t. I have to …</i></li>
    <li><i>at the weekend</i> (britisch).</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I don’t going to swim.')}</s> → ${E('I’m not going to swim.')} · <s>${E('She might comes.')}</s> → ${E('She might come.')} · <s>${E('I might to go.')}</s> → ${E('I might go.')} · <s>${E('He doesn’t might come.')}</s> → ${E('He might not come.')} · <s>${E('Are you going to come? – No, I don’t.')}</s> → ${E('No, I’m not.')} · <s>${E('on the weekend')}</s> → ${E('at the weekend')} (britisch)</p>`,
  eltern: `<ul>
    <li>Der Unterschied zwischen <b>Plan</b> (<i>going to</i>) und <b>Möglichkeit</b> (<i>might</i>) lässt sich gut am Wochenende üben: „Was ist sicher? Was könnte sein?“</li>
    <li>Häufiger Fehler: <i>I don’t going to</i> (<i>do</i> gehört nicht zu <i>going to</i>) und das -s bei <i>might</i>.</li>
    <li>Einladungen schreiben ist eine praktische Übung: eine kurze, erfundene Einladung zum Geburtstag oder zum Spieleabend.</li>
    <li><i>Might</i> gibt es im Deutschen nicht als einzelnes Wort; „vielleicht“ und „könnte“ zusammen kommen der Bedeutung am nächsten.</li></ul>`,
  karten: [
    ['invitation', 'Einladung'], ['party', 'Party, Feier'], ['birthday card', 'Geburtstagskarte'], ['present', 'Geschenk'], ['sleepover', 'Übernachtungsparty'], ['weekend', 'Wochenende'], ['ticket', 'Eintrittskarte, Fahrkarte'],
    ['I might go to the cinema.', 'Vielleicht gehe ich ins Kino.'], ['It might rain.', 'Es regnet vielleicht.'], ['She might not come.', 'Vielleicht kommt sie nicht.'], ['maybe', 'vielleicht'],
    ['I’m not going to watch TV.', 'Ich werde nicht fernsehen.'], ['Would you like to come?', 'Möchtest du kommen?'], ['I’d love to.', 'Sehr gerne.'], ['Sorry, I can’t.', 'Tut mir leid, ich kann nicht.'],
    ['What a pity!', 'Wie schade!'], ['to be busy', 'beschäftigt sein'], ['to stay at home', 'zu Hause bleiben'], ['to go cycling', 'Rad fahren gehen'], ['to have a picnic', 'ein Picknick machen'],
    ['board game', 'Brettspiel'], ['Happy birthday!', 'Alles Gute zum Geburtstag!'], ['See you on Saturday!', 'Bis Samstag!'], ['Thanks for inviting me.', 'Danke für die Einladung.']
  ],
  pool: [
    A('Wie sagst du „Ich werde nicht fernsehen“?', ['I’m not going to watch TV.', 'I don’t going to watch TV.', 'I’m not go to watch TV.', 'I not going to watch TV.'], 0, 'am not going to + Grundform.'),
    A('Wie sagst du „Vielleicht gehe ich ins Kino“?', ['I might go to the cinema.', 'I might to go to the cinema.', 'I mights go to the cinema.', 'I might going to the cinema.'], 0, 'might + Grundform.'),
    A('Welcher Satz ist richtig?', ['She might come to the party.', 'She might comes to the party.', 'She mights come to the party.', 'She might to come to the party.'], 0, 'Kein -s, kein to.'),
    A('Wie sagst du „Vielleicht regnet es nicht“?', ['It might not rain.', 'It doesn’t might rain.', 'It might not to rain.', 'It not might rain.'], 0, 'might not + Grundform.'),
    A('Welcher Satz drückt einen festen Plan aus?', ['We’re going to visit our grandma on Sunday.', 'We might visit our grandma on Sunday.', 'We could visit our grandma.', 'Maybe we visit our grandma.'], 0, 'going to = Plan.'),
    A('Welcher Satz drückt eine Möglichkeit aus?', ['I might stay at home.', 'I’m going to stay at home.', 'I stay at home.', 'I stayed at home.'], 0, 'might = vielleicht.'),
    A('Wie fragst du „Wirst du am Samstag einkaufen gehen?“', ['Are you going to go shopping on Saturday?', 'Do you going to go shopping on Saturday?', 'Are you go shopping on Saturday?', 'Will you going shopping on Saturday?'], 0, 'Are you going to …?'),
    A('Welche Antwort passt auf „Are you going to come?“ (nein)', ['No, I’m not.', 'No, I don’t.', 'No, I won’t going.', 'No, I not.'], 0, 'Kurzantwort mit be.'),
    A('Was bedeutet „invitation“?', ['Einladung', 'Information', 'Investition', 'Imitation'], 0, 'invitation = Einladung.'),
    A('Wie lädst du jemanden ein?', ['Would you like to come to my party?', 'You come to my party!', 'Do you to come to my party?', 'Come you to my party?'], 0, 'Would you like to …?'),
    A('Wie lehnst du freundlich ab?', ['Sorry, I can’t. I have to study.', 'No, I don’t want.', 'I not come.', 'Never!'], 0, 'Absage mit Grund.'),
    A('Was bedeutet „I might not go“?', ['Vielleicht gehe ich nicht.', 'Ich darf nicht gehen.', 'Ich will nicht gehen.', 'Ich gehe nicht.'], 0, 'might not = vielleicht nicht.'),
    A('Welcher Satz ist richtig?', ['We’re not going to play football because it’s raining.', 'We don’t going to play football because it’s raining.', 'We’re not going play football because it’s raining.', 'We not going to play football because it’s raining.'], 0, 'be not going to.'),
    A('Wie sagst du „Wie schade!“?', ['What a pity!', 'What a shameless!', 'It’s a pity not.', 'That’s sorry.'], 0, 'What a pity!'),
    A('Wie bittest du um zwei Kinokarten?', ['Two tickets for the five o’clock film, please.', 'Two tickets of the five film.', 'I want two ticket five.', 'Please two ticket five o’clock film.'], 0, 'Two tickets for …, please.'),
    A('Welches Wort bedeutet „Geburtstagskarte“?', ['birthday card', 'birthday cake', 'birthday party', 'birthday present'], 0, 'card = Karte.'),
    Z('Plan (going to) oder Möglichkeit (might)?', ['Plan', 'Möglichkeit'], [['I’m going to see my cousin.', 0], ['I might see my cousin.', 1], ['We’re going to have a picnic.', 0], ['We might have a picnic.', 1], ['She might not come.', 1], ['She isn’t going to come.', 0]], 'going to = Plan, might = vielleicht.'),
    Z('Zusage oder Absage?', ['Zusage', 'Absage'], [['Great, I’d love to come!', 0], ['Sorry, I can’t come.', 1], ['Yes, please!', 0], ['I’m afraid I’m busy.', 1], ['That sounds fun.', 0], ['Thanks, but I’d rather not.', 1]], 'Zusagen sind positiv.'),
    Z('Drinnen oder draußen?', ['drinnen', 'draußen'], [['play board games', 0], ['watch a film at home', 0], ['bake a cake', 0], ['go cycling', 1], ['have a picnic', 1], ['play football', 1]], 'Brettspiel, Film, Kuchen = drinnen.'),
    Z('Richtig oder falsch gebildet?', ['richtig', 'falsch'], [['He might go.', 0], ['He mights go.', 1], ['She might not come.', 0], ['She doesn’t might come.', 1], ['I might to see.', 1], ['We might win.', 0]], 'might + Grundform, kein -s, kein to.'),
    L('I’m not ___ to watch TV tonight.', ['going'], 'not going to.', 'Setze das fehlende Wort ein.'),
    L('She ___ come to the party. (vielleicht)', ['might'], 'might = vielleicht.', 'Setze das Modalverb ein.'),
    L('It ___ not rain tomorrow. (vielleicht)', ['might'], 'might not.', 'Setze das Modalverb ein.'),
    L('We aren’t going ___ play tennis.', ['to'], 'going to.', 'Setze das fehlende Wort ein.'),
    L('He might ___ at home. (stay)', ['stay'], 'Nach might: Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('Are you ___ to go shopping? – No, I’m not.', ['going'], 'Are you going to …?', 'Setze das fehlende Wort ein.'),
    L('Would you like to ___ to my party? (kommen)', ['come'], 'Would you like to + Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('Thank you for the ___. I’d love to come. (Einladung)', ['invitation'], 'invitation = Einladung.', 'Setze das fehlende Wort ein.'),
    L('I’m afraid I can’t come. I ___ to study.', ['have'], 'have to = müssen.', 'Setze die richtige Form von have ein.'),
    L('What a ___! The film is sold out.', ['pity', 'shame'], 'What a pity! = Wie schade!', 'Setze das fehlende Wort ein.'),
    L('Happy birthday! This ___ is for you. (Geburtstagskarte)', ['card'], 'card = Karte.', 'Setze das fehlende Wort ein.'),
    L('She isn’t going to ___ the match. (watch)', ['watch'], 'Nach going to: Grundform.', 'Schreibe das Verb in der Grundform.'),
    K('Klicke alle Wörter an, die eine Möglichkeit ausdrücken (might).', 'I *might* go swimming and my sister *might* come too', 'might = vielleicht.'),
    K('Klicke alle Wörter an, die einen Plan zeigen.', 'We are *going* to visit Gran and they are *going* to stay at home', 'going to = Plan.'),
    K('Klicke alle Wörter an, die zu einer Einladung gehören.', 'You’re *invited* to my *party* on Saturday at three *please* come', 'invited, party, please gehören zur Einladung.'),
    K('Klicke alle Verben in der Grundform nach might an.', 'She might *call* me and he might *come* later', 'Nach might: Grundform.'),
    S('Ordne die Wörter zu einem Satz.', ['I’m', 'not', 'going', 'to', 'watch', 'TV'], 'I’m not going to watch TV.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'might', 'come', 'to', 'the', 'party'], 'She might come to the party.', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'might', 'not', 'rain', 'tomorrow'], 'It might not rain tomorrow.', true),
    S('Ordne die Wörter zu einer Frage.', ['Are', 'you', 'going', 'to', 'play', 'football'], 'Are you going to play football?', true),
    S('Ordne die Wörter zu einer Frage.', ['Can', 'you', 'come', 'to', 'my', 'party'], 'Can you come to my party?', true),
    H('I’m going to visit my grandma on Saturday, but on Sunday I might go cycling.', 'Was ist am Sonntag nur möglich?', ['Radfahren', 'Oma besuchen', 'Einkaufen', 'Schwimmen'], 0, 'might go cycling.'),
    H('Would you like to come to my party on Friday? – Sorry, I can’t. I have to study.', 'Was sagt die zweite Person?', ['Sie kann nicht kommen.', 'Sie kommt gern.', 'Sie kommt später.', 'Sie bringt einen Kuchen.'], 0, 'Sorry, I can’t.'),
    H('It might rain tomorrow, so we might not go to the park.', 'Was ist möglich?', ['Sie gehen vielleicht nicht in den Park.', 'Sie gehen sicher in den Park.', 'Sie gehen sicher schwimmen.', 'Es regnet sicher.'], 0, 'might not go.'),
    H('Two tickets for the five o’clock film, please. – That’s eleven pounds.', 'Was kosten die Karten?', ['elf Pfund', 'fünf Pfund', 'zwölf Pfund', 'sieben Pfund'], 0, 'eleven pounds.'),
    D('I’m not going to watch TV.', ['I’m not going to watch TV.', 'I am not going to watch TV.'], 'Ich werde nicht fernsehen.'),
    D('I might go to the cinema.', ['I might go to the cinema.'], 'Vielleicht gehe ich ins Kino.'),
    D('Would you like to come to my party?', ['Would you like to come to my party?'], 'Möchtest du zu meiner Party kommen?'),
    D('It might not rain tomorrow.', ['It might not rain tomorrow.'], 'Morgen regnet es vielleicht nicht.')
  ]
});
