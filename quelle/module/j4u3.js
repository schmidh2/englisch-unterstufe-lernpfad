/* Indirekte Rede: Aussagen, Schulradio und Gerüchte, Kurzmeldung. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u3'), {
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'S4a', 'S4c', 'M'],
  inhalt: [
    { h: 'Reported Speech: sagen, was jemand gesagt hat', html: `
      <p>Wenn du wiedergibst, <b>was jemand gesagt hat</b>, benutzt du die <b>indirekte Rede</b> (Reported Speech). Statt der wörtlichen Rede (<i>“I like this programme,” she said.</i>) erzählst du: <i>She said (that) she liked that programme.</i> Das Wort <b>that</b> kannst du weglassen. Zwei Dinge ändern sich: die <b>Zeit</b> rutscht <b>einen Schritt zurück</b> (Backshift), und die <b>Personen</b> passen sich an.</p>
      ${tab(['Wörtliche Rede', 'Indirekte Rede'], [
        [V('“I work for the school radio.”'), V('She said (that) she worked for the school radio.')],
        [V('“We are interviewing the cook.”'), V('They said (that) they were interviewing the cook.')],
        [V('“I went to the studio.”') + ' (Past Simple)', V('He said (that) he had gone to the studio.') + ' (Past Perfect)'],
        [V('“I have seen the tortoise.”') + ' (Present Perfect)', V('She said (that) she had seen the tortoise.') + ' (Past Perfect)']
      ])}
      <p>Wenn der Einleitungssatz in der <b>Vergangenheit</b> steht (<i>said, told, asked</i>), rutscht die Zeit zurück. Heißt es <i>“I like pizza,” she says.</i>, bleibt die Zeit: <i>She says (that) she likes pizza.</i></p>` },
    { h: 'Die Zeiten und Zeitangaben rutschen zurück', html: `
      <p>So verändern sich Zeit, Hilfsverben und Zeitangaben bei der indirekten Rede:</p>
      ${tab(['Direkte Rede', 'Indirekte Rede'], [
        ['Present Simple (I like)', 'Past Simple (she liked)'],
        ['Present Progressive (I am going)', 'Past Progressive (she was going)'],
        ['Past Simple / Present Perfect (I went / I have gone)', 'Past Perfect (she had gone)'],
        ['will → ' + V('“I will call you.”'), 'would → ' + V('She said she would call me.')],
        ['can → ' + V('“I can swim.”'), 'could → ' + V('He said he could swim.')],
        ['now · today · tomorrow · yesterday', 'then · that day · the next day · the day before'],
        ['here · this', 'there · that']
      ])}
      <p>Beispiel mit mehreren Änderungen: <i>“I’m leaving here tomorrow,” Max said.</i> → <i>Max said he was leaving there the next day.</i> Und beachte: <b>say</b> hat <b>kein</b> Objekt (<i>He said that …</i>), <b>tell</b> hat <b>immer</b> eine Person (<i>He told me that …</i>).</p>` },
    { h: 'Beim Schulradio: Wer hat was gesagt?', html: `
      <p>Beim Radio ist genaues Wiedergeben wichtig, sonst entsteht ein <b>Gerücht</b> (<i>rumour</i>). Das Schulradio <b>Radio Paperclip</b> und die Geschichte sind erfunden:</p>
      ${tab(['Im Interview', 'In den Nachrichten'], [
        [V('Caretaker: “The school tortoise is missing.”'), V('The caretaker said that the school tortoise was missing.')],
        [V('Ella: “I saw it near the bike shed.”'), V('Ella told us that she had seen it near the bike shed.')],
        [V('Cook: “I can’t find my lettuce.”'), V('The cook said that he couldn’t find his lettuce.')],
        [V('Head teacher: “We will look for it together.”'), V('The head teacher said that they would look for it together.')]
      ])}
      <p>Wortschatz <b>Nachrichten</b>: ${V('news')} · ${V('rumour')} · ${V('reporter')} · ${V('listener')} · ${V('source')} · ${V('true')} · ${V('to claim')} · ${V('to check')} (Nachrichten · Gerücht · Reporter/in · Hörer/in · Quelle · wahr · behaupten · überprüfen).</p>
      <p>So wächst ein Gerücht (erfunden): <i>Ben said that the tortoise was in the garden. Mia told Tom that Ben had seen two tortoises. Tom told everybody that there was a zoo in the garden. In the end the reporter checked the facts: there was one tortoise, and it was asleep in the cook’s lettuce box.</i></p>` },
    { h: 'Eine Kurzmeldung schreiben', html: `
      <p>Eine <b>Kurzmeldung</b> (<i>news item</i>) fasst ein Ereignis in <b>drei bis fünf Sätzen</b> und <b>eigenen Worten</b> zusammen und sagt, <b>von wem</b> die Information kommt.</p>
      <ul><li>Beantworte zuerst: <b>Wer? Was? Wann? Wo?</b></li><li>Gib Aussagen in der <b>indirekten Rede</b> wieder.</li><li>Nenne die Quelle: <i>said, told us, according to …</i></li><li>Schreibe <b>keine Meinung</b> und nichts Ungeprüftes.</li></ul>
      <p>Muster (erfunden): <i>The school tortoise is back. On Tuesday the caretaker said that it was missing. A pupil told Radio Paperclip that she had seen it near the bike shed. According to the cook, it had eaten four heads of lettuce. The head teacher said that it would get a new home next to the library.</i></p>
      <p>Redewendungen: <i>According to …, … told us that …, … explained that …, … added that …</i></p>` }
  ],
  merke: `<ul>
    <li><b>Reported Speech:</b> <i>She said (that) she liked pizza.</i> – Zeit <b>einen Schritt zurück</b>, wenn said / told in der Vergangenheit steht.</li>
    <li>Present → Past, Past / Present Perfect → <b>Past Perfect</b>, will → would, can → could.</li>
    <li>now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there.</li>
    <li><b>say</b> ohne Person (<i>He said that …</i>), <b>tell</b> mit Person (<i>He told me that …</i>).</li>
    <li>Kurzmeldung: Wer? Was? Wann? Wo?, eigene Worte, Quelle nennen, keine Meinung.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('She said that she likes pizza.')}</s> (bei „said“) → ${E('She said that she liked pizza.')} · <s>${E('He said me that he was tired.')}</s> → ${E('He told me that he was tired.')} / ${E('He said that he was tired.')} · <s>${E('She said that she will come tomorrow.')}</s> → ${E('She said that she would come the next day.')} · <s>${E('They said that they have seen it.')}</s> → ${E('They said that they had seen it.')} · <s>${E('He told that he was late.')}</s> → ${E('He told me that he was late.')}</p>`,
  eltern: `<ul>
    <li>Die <b>indirekte Rede</b> kennt Ihr Kind aus dem Deutschen (Konjunktiv: „er sagte, er sei müde“). Im Englischen ändert sich stattdessen die <b>Zeitform</b> („rutscht zurück“) – das ist das Neue.</li>
    <li>Üben Sie mit Alltagssätzen: Eine Person sagt etwas Kurzes („I’m hungry.“), die andere gibt es wieder („She said she was hungry.“).</li>
    <li>Das Spiel „Stille Post“ auf Englisch zeigt, wie Gerüchte entstehen. Danach gibt Ihr Kind den ersten und den letzten Satz in indirekter Rede wieder.</li>
    <li>Das Radio, die Schule und alle Personen sind erfunden. Das Thema passt gut zu einem Gespräch darüber, wie man Nachrichten überprüft.</li></ul>`,
  karten: [
    ['news', 'Nachrichten'], ['rumour', 'Gerücht'], ['reporter', 'Reporter/in'], ['listener', 'Hörer/in'], ['source', 'Quelle'], ['check', 'überprüfen'], ['claim', 'behaupten'], ['missing', 'verschwunden, vermisst'],
    ['She said that she liked it.', 'Sie sagte, es gefalle ihr.'], ['He told me that he was tired.', 'Er sagte mir, er sei müde.'], ['said', 'sagte'], ['told', 'erzählte, sagte (jemandem)'],
    ['then', 'dann, damals'], ['that day', 'an diesem Tag'], ['the next day', 'am nächsten Tag'], ['the day before', 'am Tag davor'], ['there', 'dort'],
    ['tortoise', 'Schildkröte (Land)'], ['caretaker', 'Schulwart/in'], ['head teacher', 'Direktor/in'], ['add', 'hinzufügen'], ['true', 'wahr'], ['news item', 'Kurzmeldung'], ['According to the cook, …', 'Laut dem Koch …']
  ],
  pool: [
    A('Wie lautet die indirekte Rede? “I like music,” she said.', ['She said that she liked music.', 'She said that she likes music.', 'She said that I liked music.', 'She said that she had like music.'], 0, 'Present Simple → Past Simple.'),
    A('Wie lautet die indirekte Rede? “We are cleaning the studio,” they said.', ['They said that they were cleaning the studio.', 'They said that we were cleaning the studio.', 'They said that they are cleaning the studio.', 'They said that they cleaned the studio.'], 0, 'Present Progressive → Past Progressive.'),
    A('Wie lautet die indirekte Rede? “I went to the park,” he said.', ['He said that he had gone to the park.', 'He said that he went to the park.', 'He said that he has gone to the park.', 'He said that he was going to the park.'], 0, 'Past Simple → Past Perfect.'),
    A('Wie lautet die indirekte Rede? “I will call you,” she said.', ['She said that she would call me.', 'She said that she will call me.', 'She said that she called me.', 'She said that she would called me.'], 0, 'will → would.'),
    A('Wie lautet die indirekte Rede? “I can swim,” he said.', ['He said that he could swim.', 'He said that he can swim.', 'He said that he cans swim.', 'He said that he was able swim.'], 0, 'can → could.'),
    A('Was wird aus „tomorrow“ in der indirekten Rede?', ['the next day', 'the day before', 'that day', 'now'], 0, 'tomorrow → the next day.'),
    A('Was wird aus „yesterday“?', ['the day before', 'the next day', 'today', 'then'], 0, 'yesterday → the day before.'),
    A('Was wird aus „here“?', ['there', 'here', 'now', 'then'], 0, 'here → there.'),
    A('Welcher Satz ist richtig?', ['He told me that he was tired.', 'He said me that he was tired.', 'He told that he was tired.', 'He said to that he was tired.'], 0, 'tell + Person.'),
    A('Welcher Satz ist richtig?', ['She said that she was hungry.', 'She told that she was hungry.', 'She said me that she was hungry.', 'She tell that she was hungry.'], 0, 'say ohne Person.'),
    A('Wann bleibt die Zeit bei der indirekten Rede gleich?', ['Wenn der Einleitungssatz im Präsens steht (She says …).', 'Immer.', 'Nie.', 'Nur dann, wenn man eine Frage indirekt wiedergibt.'], 0, 'She says she likes it: keine Zeitverschiebung.'),
    A('Was bedeutet „rumour“?', ['Gerücht', 'Humor', 'Zimmer', 'Nachbar'], 0, 'rumour = Gerücht.'),
    A('Was bedeutet „source“?', ['Quelle', 'Soße', 'Kurs', 'Frage'], 0, 'source = Quelle (sauce = Soße).'),
    A('Was bedeutet „to check the facts“?', ['die Fakten überprüfen', 'die Fakten erfinden', 'die Fakten vergessen', 'die Fakten verkaufen'], 0, 'check = überprüfen.'),
    A('Was gehört in eine gute Kurzmeldung?', ['die wichtigsten Informationen mit Quelle', 'nur die eigene Meinung', 'ein Gerücht ohne Prüfung', 'möglichst viele unwichtige Nebensachen'], 0, 'Wer, was, wann, wo und von wem die Information kommt.'),
    Z('Direkte Rede → indirekte Rede: Was passt?', ['Direkte Rede', 'Indirekte Rede'], [['I am tired.', 0], ['She said she was tired.', 1], ['We will come.', 0], ['They said they would come.', 1], ['I can help.', 0], ['He said he could help.', 1]], 'Zeit rutscht zurück.'),
    Z('Zeitangaben: Direkt oder indirekt?', ['direkt', 'indirekt'], [['tomorrow', 0], ['the next day', 1], ['now', 0], ['then', 1], ['yesterday', 0], ['the day before', 1]], 'tomorrow → the next day usw.'),
    Z('Geprüft oder nur ein Gerücht?', ['geprüft', 'Gerücht'], [['The reporter has checked it.', 0], ['Two sources say the same.', 0], ['We have a photo of it.', 0], ['Somebody heard it somewhere.', 1], ['Nobody knows who said it.', 1], ['It might be true, but we didn’t ask.', 1]], 'Geprüft heißt: Es gibt einen Beleg.'),
    Z('say oder tell?', ['say (ohne Person)', 'tell (mit Person)'], [['He ___ that he was late.', 0], ['He ___ me that he was late.', 1], ['She ___ that she was ill.', 0], ['She ___ him that she was ill.', 1]], 'say + that; tell + Person.'),
    L('She said that she ___ the song. (like → Past)', ['liked'], 'like → liked.', 'Setze die Form der indirekten Rede ein.'),
    L('He said that he ___ tired. (am → Past)', ['was'], 'I am → he was.', 'Setze die Form der indirekten Rede ein.'),
    L('They said that they ___ come the next day. (will → ?)', ['would'], 'will → would.', 'Setze die Form der indirekten Rede ein.'),
    L('She said that she ___ swim. (can → ?)', ['could'], 'can → could.', 'Setze die Form der indirekten Rede ein.'),
    L('He said that he had ___ the tortoise. (see)', ['seen'], 'see – seen.', 'Setze das Past Participle ein.'),
    L('She told ___ that she was late. (me)', ['me'], 'tell + me.', 'Setze das fehlende Wort ein.'),
    L('He ___ that he was ill. (said / told)', ['said'], 'said ohne Person.', 'Setze das fehlende Wort ein.'),
    L('“I will come tomorrow.” → She said she would come the ___ day. (am nächsten Tag)', ['next', 'following'], 'tomorrow → the next day.', 'Setze das fehlende Wort ein.'),
    L('“I live here.” → He said he lived ___.', ['there'], 'here → there.', 'Setze das fehlende Wort ein.'),
    L('The ___ asked the cook some questions. (Reporterin)', ['reporter'], 'reporter = Reporter/in.', 'Setze das fehlende Wort ein.'),
    L('It wasn’t true, it was only a ___. (Gerücht)', ['rumour'], 'rumour = Gerücht.', 'Setze das fehlende Wort ein.'),
    L('According ___ the cook, the lettuce was gone.', ['to'], 'according to.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Verben in der indirekten Rede an, die sich verändert haben.', 'She said that she *liked* the programme and that she *had* *called* the studio the day before', 'liked, had called.'),
    K('Klicke alle Zeitangaben der indirekten Rede an.', 'He said that he would come *the* *next* *day* and that he had called *the* *day* *before*', 'the next day, the day before.'),
    K('Klicke alle Wörter an, die zum Radio passen.', 'The *reporter* read the *news* in the *studio* and every *listener* was happy', 'reporter, news, studio, listener.'),
    K('Klicke alle Einleitungsverben an.', 'She *said* that she was late and he *told* me that he was ill', 'said, told.'),
    S('Ordne die Wörter zu einem Satz.', ['Ella', 'said', 'that', 'she', 'liked', 'the', 'programme'], 'Ella said that she liked the programme.', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'told', 'me', 'that', 'he', 'was', 'tired'], 'He told me that he was tired.', true),
    S('Ordne die Wörter zu einem Satz.', ['They', 'said', 'that', 'they', 'would', 'help', 'us'], 'They said that they would help us.', true),
    S('Ordne die Wörter zu einem Satz.', ['Our', 'cook', 'said', 'that', 'he', 'couldn’t', 'find', 'it'], 'Our cook said that he couldn’t find it.', true),
    H('Ella said that she had seen the tortoise the day before.', 'Wann sah Ella die Schildkröte?', ['am Tag davor', 'heute', 'morgen', 'im Sommer'], 0, 'the day before = am Tag davor.'),
    H('The caretaker told the reporter that the tortoise was missing and that he was going to look in the garden.', 'Was hatte der Schulwart vor?', ['im Garten suchen', 'nach Hause gehen', 'die Polizei rufen', 'Salat kaufen'], 0, 'look in the garden.'),
    H('My friend said that she could not come because she was ill.', 'Warum kam die Freundin nicht?', ['Sie war krank.', 'Sie war müde.', 'Sie hatte keine Zeit.', 'Sie war im Urlaub.'], 0, 'ill = krank.'),
    D('She said that she was tired.', ['She said that she was tired.', 'She said she was tired.'], 'Sie sagte, sie sei müde.'),
    D('He told me that he would come.', ['He told me that he would come.', 'He told me he would come.'], 'Er sagte mir, er werde kommen.'),
    D('According to the cook, the box was empty.', ['According to the cook, the box was empty.', 'According to the cook the box was empty.'], 'Laut dem Koch war die Schachtel leer.')
  ]
});
