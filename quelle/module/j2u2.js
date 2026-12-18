/* More! 2, Unit 2: How embarrassing! (Adjektive, Past Simple Verneinung und Fragen, why und because). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u2'), {
  voraus: ['j2u1', 'en14', 'en15', 'en16'],
  lp: ['H2b', 'L2a', 'G2a', 'G2b', 'Z2', 'S2b', 'S2c', 'M'],
  inhalt: [
    { h: 'Gefühle und Geschichten: -ing oder -ed?', html: `
      <p>Wenn du eine Geschichte erzählst, brauchst du Adjektive, die sagen, <b>wie etwas war</b> und <b>wie du dich gefühlt hast</b>. Im Englischen gibt es hier eine Falle, die im Deutschen so nicht existiert: Viele Adjektive gibt es in <b>zwei Formen</b>.</p>
      ${tab(['Endung', 'beschreibt …', 'Beispiel'], [
        ['<b>-ing</b>', 'die <b>Sache</b>, die Situation, die Person (sie löst das Gefühl aus)', V('The film was boring.') + '<br>' + V('It was an embarrassing story.')],
        ['<b>-ed</b>', 'das <b>Gefühl</b> der Person (wie ich mich fühle)', V('I was bored.') + '<br>' + V('I felt embarrassed.')]
      ])}
      <p>Beispielpaare: <i>boring – bored</i> (langweilig – gelangweilt), <i>exciting – excited</i> (aufregend – aufgeregt), <i>embarrassing – embarrassed</i> (peinlich – verlegen), <i>surprising – surprised</i> (überraschend – überrascht), <i>tiring – tired</i> (anstrengend – müde). Merkhilfe: <b>-ing = Auslöser, -ed = Betroffener.</b> Auf Deutsch sagen wir dafür oft zwei ganz verschiedene Wörter (peinlich / verlegen), im Englischen unterscheidet nur die Endung.</p>
      <p>Weitere nützliche Adjektive für Geschichten: ${V('funny')} · ${V('silly')} · ${V('strange')} · ${V('terrible')} · ${V('awful')} · ${V('scary')} · ${V('lucky')} · ${V('kind')}. Mit <b>so</b> und <b>very</b> kannst du sie verstärken: ${V('The sketch was so funny!')} · ${V('I was very embarrassed.')}</p>` },
    { h: 'Past Simple: Verneinung und Fragen', html: `
      <p>Aus der 1. Klasse kennst du: <b>didn’t + Grundform</b> (Verneinung) und <b>Did + Subjekt + Grundform?</b> (Frage). Jetzt kommen <b>Fragewörter</b> dazu, und die Reihenfolge bleibt gleich: <b>Fragewort + did + Subjekt + Grundform</b>.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Verneinung', V('I didn’t laugh.') + '<br>' + V('She didn’t see the teacher.'), 'Ich habe nicht gelacht. · Sie hat die Lehrerin nicht gesehen.'],
        ['Ja / Nein-Frage', V('Did you see the sketch?') + '<br>' + V('Yes, I did. / No, I didn’t.'), 'Hast du den Sketch gesehen? Ja. / Nein.'],
        ['Wh-Frage', V('What did you do?') + '<br>' + V('Where did they go?') + '<br>' + V('How did he feel?'), 'Was hast du gemacht? Wohin sind sie gegangen? Wie hat er sich gefühlt?'],
        ['mit be', V('Were you at the party?') + '<br>' + V('Why was she sad?'), 'Warst du auf der Party? Warum war sie traurig?']
      ])}
      <p><b>Zwei Stolpersteine:</b> (1) Das Hilfsverb <i>did</i> trägt die Vergangenheit, das Verb bleibt in der <b>Grundform</b>: <s>${E('What did you saw?')}</s> → ${E('What did you see?')}. (2) <b>be</b> (<i>was / were</i>) bildet Frage und Verneinung <b>ohne did</b>: <s>${E('Did you were tired?')}</s> → ${E('Were you tired?')}</p>
      <p>Eine kleine Besonderheit: Wenn das Fragewort <b>selbst das Subjekt</b> ist, kommt kein <i>did</i>: ${V('Who broke the window?')} (Wer hat das Fenster zerbrochen?) · ${V('What happened?')} (Was ist passiert?). Hier bleibt die Wortstellung wie in einer Aussage.</p>` },
    { h: 'Why? – Because …: Gründe nennen', html: `
      <p><b>Why</b> fragt nach dem Grund, <b>because</b> nennt ihn. Beides ist uns vertraut: warum – weil. Im Englischen ist der Satz nach <i>because</i> aber ein <b>ganz normaler Aussagesatz</b>: Subjekt, Verb, Rest – das Verb rutscht <b>nicht</b> ans Ende wie im Deutschen („… weil es lustig <u>war</u>“).</p>
      ${tab(['English', 'Deutsch'], [
        [V('Why did you laugh?') + '<br>' + V('Because it was funny.'), 'Warum hast du gelacht? Weil es lustig war.'],
        [V('I stayed at home because I was ill.'), 'Ich bin zu Hause geblieben, weil ich krank war.'],
        [V('She cried because she lost her phone.'), 'Sie hat geweint, weil sie ihr Handy verloren hat.'],
        [V('Because I was late, I ran to school.'), 'Weil ich spät dran war, bin ich zur Schule gerannt. (Hier steht der Grund vorn, danach ein Beistrich.)']
      ])}
      <p>Eine kurze Antwort mit <i>Because …</i> allein ist erlaubt – aber ein <b>ganzer</b> Satz mit <i>because</i> klingt besser. Man schreibt <i>because</i> nie getrennt („be cause“), und <i>because</i> ist <b>nicht</b> dasselbe wie <i>why</i>: <s>${E('I laughed why it was funny.')}</s>.</p>` },
    { h: 'Meinung sagen und eine Geschichte in Bildern erzählen', html: `
      <p>Wenn du eine Geschichte erzählst oder bewertest, hilft dir ein Satzbaukasten: <i>I think / I don’t think …</i> · <i>In my opinion …</i> · <i>I agree. / I don’t agree.</i> · <i>That’s true. / That’s not true.</i> Danach kommt der Grund mit <i>because</i>: ${V('I think the sketch was funny because the waiter was so silly.')}</p>
      <p>Für den Ablauf: <b>First / At first</b> (zuerst) → <b>then</b> (dann) → <b>after that</b> (danach) → <b>suddenly</b> (plötzlich) → <b>in the end</b> (am Ende). Eine Bildgeschichte (erfunden): <i>At first Ben was very happy because he had a new phone. Then he went to the canteen. Suddenly he dropped his tray and the soup went on the floor. Everyone looked at him. Ben was so embarrassed! In the end his friend Zoe laughed and said, “Don’t worry. I did the same thing last week!”</i></p>
      <p>Probiere selbst: Wähle eine peinliche (erfundene!) Situation, erzähle sie in 5 Sätzen im Past Simple und gib am Ende deine Meinung mit <i>because</i> dazu.</p>` }
  ],
  merke: `<ul>
    <li><b>-ing</b> beschreibt die Sache (<i>boring</i>), <b>-ed</b> das Gefühl der Person (<i>bored</i>).</li>
    <li>Past Simple: <b>didn’t + Grundform</b>, <b>Did + Subjekt + Grundform?</b>, mit Fragewort: <b>What did you do?</b> Nach did nie die Past-Form.</li>
    <li><b>be</b> in der Vergangenheit: <i>was / were</i>, Frage <i>Were you …?</i> – <b>ohne did</b>.</li>
    <li><b>Why?</b> fragt, <b>because</b> antwortet. Nach <i>because</i> normale Wortstellung: <i>because it was funny</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I was very bored film.')}</s> → ${E('The film was boring.')} · <s>${E('I’m boring.')}</s> (wenn du dich langweilst) → ${E('I’m bored.')} · <s>${E('Did you saw it?')}</s> → ${E('Did you see it?')} · <s>${E('I no laughed.')}</s> → ${E('I didn’t laugh.')} · <s>${E('Did you were there?')}</s> → ${E('Were you there?')} · <s>${E('I laughed because was funny.')}</s> → ${E('I laughed because it was funny.')}</p>`,
  eltern: `<ul>
    <li>Der Unterschied <b>boring / bored</b> ist für Deutsch sprechende Kinder schwierig, weil es im Deutschen keine Entsprechung gibt. Wenn das Kind „I’m boring“ sagt, bedeutet das „Ich bin langweilig“ – ein guter Anlass für ein Lachen und eine Erklärung.</li>
    <li>Gute Übung: Das Kind erzählt eine erfundene peinliche Geschichte in 5 Sätzen und begründet am Ende mit <i>because</i>.</li>
    <li>Nach <i>did</i> steht immer die Grundform, <i>be</i> braucht kein <i>did</i>: Das sind die zwei häufigsten Fehler.</li>
    <li>Nach <i>because</i> bleibt die englische Wortstellung gleich (anders als nach „weil“).</li></ul>`,
  karten: [
    ['embarrassing', 'peinlich'], ['embarrassed', 'verlegen, peinlich berührt'], ['boring', 'langweilig'], ['bored', 'gelangweilt'], ['exciting', 'aufregend'], ['excited', 'aufgeregt'], ['funny', 'lustig'], ['silly', 'albern'],
    ['strange', 'seltsam'], ['terrible', 'schrecklich'], ['scary', 'gruselig'], ['lucky', 'glücklich (Glück habend)'], ['Why?', 'Warum?'], ['because', 'weil'], ['What happened?', 'Was ist passiert?'],
    ['I didn’t laugh.', 'Ich habe nicht gelacht.'], ['Did you see it?', 'Hast du es gesehen?'], ['Where did you go?', 'Wohin bist du gegangen?'], ['to drop', 'fallen lassen'], ['to lose (lost)', 'verlieren'],
    ['I think it was funny.', 'Ich finde, es war lustig.'], ['I agree.', 'Ich stimme zu.'], ['I don’t agree.', 'Ich bin nicht deiner Meinung.'], ['In my opinion …', 'Meiner Meinung nach …'],
    ['at first', 'zuerst'], ['suddenly', 'plötzlich'], ['in the end', 'am Ende'], ['story', 'Geschichte']
  ],
  pool: [
    A('The lesson was so ___ that I almost fell asleep.', ['boring', 'bored', 'bore', 'borrowing'], 0, 'Die Stunde (Sache) ist boring.'),
    A('Ich war sehr verlegen, als ich vom Sessel fiel: „I was very ___.“', ['embarrassed', 'embarrassing', 'embarrass', 'embarrassment'], 0, 'Gefühl der Person: -ed.'),
    A('Wie sagst du „Ich habe nicht gelacht“?', ['I didn’t laugh.', 'I don’t laughed.', 'I didn’t laughed.', 'I not laugh.'], 0, 'didn’t + Grundform.'),
    A('Wie fragst du „Warum hast du geweint?“', ['Why did you cry?', 'Why you cried?', 'Why did you cried?', 'Why do you cry?'], 0, 'Why + did + Subjekt + Grundform.'),
    A('Welche Antwort passt zu „Why did she laugh?“', ['Because it was funny.', 'Because was funny.', 'Why it was funny.', 'Because it funny.'], 0, 'Because + ganzer Satz.'),
    A('Was bedeutet „because“?', ['weil', 'warum', 'aber', 'dann'], 0, 'because = weil.'),
    A('Was bedeutet „why“?', ['warum', 'weil', 'wann', 'wo'], 0, 'why = warum.'),
    A('Wie lautet die Kurzantwort auf „Did you see the film?“ (nein)', ['No, I didn’t.', 'No, I don’t.', 'No, I wasn’t.', 'No, I not.'], 0, 'Kurzantwort wiederholt did.'),
    A('Welche Frage ist richtig?', ['What happened yesterday?', 'What happen yesterday?', 'What did happened yesterday?', 'What does happened yesterday?'], 0, 'Fragewort ist hier das Subjekt: kein did.'),
    A('Wie fragst du „Wo warst du gestern?“', ['Where were you yesterday?', 'Where did you were yesterday?', 'Where you were yesterday?', 'Where was you yesterday?'], 0, 'be: Where were you?'),
    A('Welche Frage ist richtig?', ['Did she lose her phone?', 'Did she lost her phone?', 'Does she lost her phone?', 'Was she lose her phone?'], 0, 'Did + Grundform.'),
    A('Wie sagst du höflich, dass du anderer Meinung bist?', ['I don’t agree. I think it was funny.', 'You are wrong!', 'No!', 'That is stupid.'], 0, 'I don’t agree + Begründung.'),
    A('Welches Wort bedeutet „peinlich“ (für die Situation)?', ['embarrassing', 'embarrassed', 'excited', 'exciting'], 0, 'Sache: -ing.'),
    A('The story was exciting, so we were ___.', ['excited', 'exciting', 'excite', 'excites'], 0, 'Gefühl der Personen: -ed.'),
    A('Welcher Satz mit because ist richtig?', ['I laughed because it was funny.', 'I laughed because was funny.', 'I laughed because funny it was.', 'Because I laughed it was funny.'], 0, 'because + Subjekt + Verb.'),
    A('Wie sagst du „Ich finde, der Film war langweilig“?', ['I think the film was boring.', 'I think the film was bored.', 'I mean the film was boring.', 'I find think boring.'], 0, 'I think … (nicht I mean).'),
    Z('Beschreibt das Wort die Sache oder das Gefühl der Person?', ['Sache / Situation (-ing)', 'Gefühl der Person (-ed)'], [['boring', 0], ['bored', 1], ['exciting', 0], ['excited', 1], ['embarrassing', 0], ['embarrassed', 1]], '-ing = Auslöser, -ed = Betroffener.'),
    Z('Ordne zu: Frage oder Antwort?', ['Frage mit why', 'Antwort mit because'], [['Why did you laugh?', 0], ['Because it was funny.', 1], ['Why are you sad?', 0], ['Because I lost my phone.', 1], ['Why did he run?', 0], ['Because he was late.', 1]], 'Why = Frage, because = Antwort.'),
    Z('Ordne zu: Present Simple oder Past Simple?', ['Present Simple', 'Past Simple'], [['Do you like cake?', 0], ['Did you like the cake?', 1], ['Does she live here?', 0], ['Did she live there?', 1], ['Where do they play?', 0], ['Where did they play?', 1]], 'do / does = Present Simple, did = Past Simple.'),
    Z('Grundform oder Past Simple?', ['Grundform', 'Past Simple'], [['see', 0], ['saw', 1], ['make', 0], ['made', 1], ['laughed', 1], ['laugh', 0]], 'Nach did steht die Grundform.'),
    L('I ___ laugh when he fell. (nicht)', ['didn’t', 'did not'], 'didn’t + Grundform.', 'Setze die Verneinung ein.'),
    L('___ did you cry? – Because I was sad.', ['Why', 'why'], 'Why fragt nach dem Grund.', 'Setze das Fragewort ein.'),
    L('I stayed at home ___ it was raining.', ['because'], 'because = weil.', 'Setze das fehlende Wort ein.'),
    L('Did you ___ the dumplings? (eat)', ['eat'], 'Nach did: Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('The film was so ___ that I fell asleep. (boring / bored)', ['boring'], 'Der Film (Sache) ist boring.', 'Setze boring oder bored ein.'),
    L('I was ___ because the lesson was so long. (boring / bored)', ['bored'], 'Ich (Person) fühle mich bored.', 'Setze boring oder bored ein.'),
    L('Where ___ you yesterday? – I was at the dentist.', ['were'], 'be: were.', 'Setze was oder were ein.'),
    L('What ___ in the story? (happen)', ['happened'], 'happen – happened.', 'Setze das Verb im Past Simple ein.'),
    L('He ___ his key and could not open the door. (lose)', ['lost'], 'lose – lost.', 'Setze das Verb im Past Simple ein.'),
    L('Did she ___ to the party? (come)', ['come'], 'Nach did: Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('Mrs Wu ___ the dumplings on the floor. (drop)', ['dropped'], 'drop → dropped (p verdoppelt).', 'Setze das Verb im Past Simple ein.'),
    L('Why ___ he sad? – Because he lost the match.', ['was'], 'he → was.', 'Setze was oder were ein.'),
    K('Klicke alle Gefühls-Adjektive für Personen (-ed) an.', 'I was *embarrassed* and my friend was *bored* but the teacher was *surprised*', 'embarrassed, bored und surprised beschreiben Gefühle.'),
    K('Klicke alle Wörter an, die einen Grund einleiten.', 'He cried *because* he lost his phone and I laughed *because* it was funny', 'because leitet den Grund ein.'),
    K('Klicke alle Verben in der Grundform nach did / didn’t an.', 'Did you *see* the sketch and did she *laugh* but they didn’t *clap*', 'Nach did steht die Grundform.'),
    K('Klicke alle Fragewörter an.', '*Why* did you cry and *where* did you go and *who* helped you', 'why, where, who sind Fragewörter.'),
    S('Ordne die Wörter zu einer Frage.', ['Why', 'did', 'you', 'laugh'], 'Why did you laugh?', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'laughed', 'because', 'it', 'was', 'funny'], 'I laughed because it was funny.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'didn’t', 'like', 'the', 'story'], 'She didn’t like the story.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'happened', 'after', 'the', 'lesson'], 'What happened after the lesson?', true),
    S('Ordne die Wörter zu einer Frage.', ['Did', 'you', 'see', 'the', 'sketch'], 'Did you see the sketch?', true),
    H('I dropped my tray in the canteen. Everybody looked at me. I was so embarrassed!', 'Wie hat sich die Person gefühlt?', ['verlegen, peinlich berührt', 'glücklich', 'müde', 'wütend'], 0, 'embarrassed = verlegen.'),
    H('Why did you cry? – Because I lost my phone.', 'Warum hat die Person geweint?', ['Sie hat ihr Handy verloren.', 'Sie war müde.', 'Sie hat den Bus verpasst.', 'Sie war krank.'], 0, 'lost my phone.'),
    H('I didn’t like the film because it was boring.', 'Warum mochte die Person den Film nicht?', ['Er war langweilig.', 'Er war zu lang.', 'Er war zu laut.', 'Er war gruselig.'], 0, 'boring = langweilig.'),
    H('Did you go to the party? – No, I didn’t. I stayed at home.', 'Was hat die Person gemacht?', ['Sie ist zu Hause geblieben.', 'Sie ging zur Party.', 'Sie ging ins Kino.', 'Sie besuchte Oma.'], 0, 'stayed at home.'),
    D('I laughed because it was funny.', ['I laughed because it was funny.'], 'Ich habe gelacht, weil es lustig war.'),
    D('Why did you cry?', ['Why did you cry?'], 'Warum hast du geweint?'),
    D('She didn’t like the story.', ['She didn’t like the story.', 'She did not like the story.'], 'Sie mochte die Geschichte nicht.'),
    D('What happened after the lesson?', ['What happened after the lesson?'], 'Was ist nach der Stunde passiert?')
  ]
});
