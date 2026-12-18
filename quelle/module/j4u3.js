/* More! 4, Unit 3: The Big Apple (New York, indirekte Rede: Aussagen). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u3'), {
  kurz: 'Über New York und Gefahr sprechen, Aussagen in der indirekten Rede wiedergeben (He said that …) und eine kurze Zusammenfassung schreiben.',
  voraus: ['j4u1', 'j4u2'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'S4a', 'S4c', 'M', 'K'],
  inhalt: [
    { h: 'Reported Speech: sagen, was jemand gesagt hat', html: `
      <p>Wenn du wiedergibst, <b>was jemand gesagt hat</b>, benutzt du die <b>indirekte Rede</b> (Reported Speech). Statt der wörtlichen Rede (<i>“I like New York,” she said.</i>) erzählst du: <i>She said (that) she liked New York.</i> Das Wort <b>that</b> kannst du weglassen. Zwei Dinge ändern sich: die <b>Zeit</b> rutscht <b>einen Schritt zurück</b> (Backshift), und die <b>Personen</b> passen sich an.</p>
      ${tab(['Wörtliche Rede', 'Indirekte Rede'], [
        [V('“I live in Brooklyn.”'), V('She said (that) she lived in Brooklyn.')],
        [V('“We are visiting the museum.”'), V('They said (that) they were visiting the museum.')],
        [V('“I went to the park.”') + ' (Past Simple)', V('He said (that) he had gone to the park.') + ' (Past Perfect)'],
        [V('“I have seen the statue.”') + ' (Present Perfect)', V('She said (that) she had seen the statue.') + ' (Past Perfect)']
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
    { h: 'New York: „The Big Apple“', html: `
      <p><b>New York City</b> hat den Spitznamen <b>The Big Apple</b>. Mit eigenen, einfachen Sätzen:</p>
      ${tab(['English', 'Deutsch'], [
        [V('New York is the biggest city in the USA.'), 'New York ist die größte Stadt der USA.'],
        [V('The Statue of Liberty stands on Liberty Island. France gave it to the USA as a present.'), 'Die Freiheitsstatue steht auf Liberty Island. Frankreich schenkte sie den USA.'],
        [V('Central Park is a huge park in the middle of Manhattan.'), 'Der Central Park ist ein riesiger Park mitten in Manhattan.'],
        [V('The High Line is a park on an old railway above the street.'), 'Die High Line ist ein Park auf einer alten Hochbahn über der Straße.'],
        [V('In January 2009, a plane landed safely on the Hudson River. Everybody survived.'), 'Im Jänner 2009 landete ein Flugzeug sicher auf dem Hudson River. Alle überlebten.']
      ])}
      <p>Wortschatz <b>Gefahr</b>: ${V('danger')} · ${V('dangerous')} · ${V('safe')} · ${V('rescue')} · ${V('survive')} · ${V('emergency')} · ${V('pilot')} · ${V('passenger')} (Gefahr · gefährlich · sicher · retten · überleben · Notfall · Pilot/in · Fahrgast).</p>
      <p>Kleine Erzählung mit indirekter Rede (erfunden): <i>The pilot told the passengers that there was a problem. He said that they were going to land on the river. A passenger said that she was scared, but the crew told everybody to stay calm.</i></p>` },
    { h: 'Eine Zusammenfassung (summary) schreiben', html: `
      <p>Eine <b>Zusammenfassung</b> ist kurz, in <b>eigenen Worten</b> und gibt nur die <b>wichtigsten</b> Informationen wieder. Sie steht meist in der Vergangenheit und verwendet oft die indirekte Rede.</p>
      <ul><li>Lies den Text und streiche die <b>Hauptpunkte</b> an (Wer? Was? Wann? Wo? Warum?).</li><li>Schreibe 3 bis 5 Sätze mit eigenen Worten (nicht abschreiben!).</li><li>Verbinde die Sätze: <i>first, then, after that, finally, because, so</i>.</li><li>Gib keine eigene Meinung wieder, außer die Aufgabe verlangt es.</li></ul>
      <p>Muster (erfunden): <i>Last Saturday, a small plane had a problem over New York. The pilot decided to land on the river. All the passengers were rescued by boats. Later, people said that the pilot had saved everybody’s life.</i></p>
      <p>Redewendungen für die Wiedergabe: <i>The text says that …, The author explains that …, According to the article, …</i></p>` }
  ],
  merke: `<ul>
    <li><b>Reported Speech:</b> <i>She said (that) she liked New York.</i> – Zeit <b>einen Schritt zurück</b>, wenn said / told in der Vergangenheit steht.</li>
    <li>Present → Past, Past / Present Perfect → <b>Past Perfect</b>, will → would, can → could.</li>
    <li>now → then, today → that day, tomorrow → the next day, yesterday → the day before, here → there.</li>
    <li><b>say</b> ohne Person (<i>He said that …</i>), <b>tell</b> mit Person (<i>He told me that …</i>).</li>
    <li>Zusammenfassung: kurz, eigene Worte, nur die Hauptpunkte.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('She said that she likes pizza.')}</s> (bei „said“) → ${E('She said that she liked pizza.')} · <s>${E('He said me that he was tired.')}</s> → ${E('He told me that he was tired.')} / ${E('He said that he was tired.')} · <s>${E('She said that she will come tomorrow.')}</s> → ${E('She said that she would come the next day.')} · <s>${E('They said that they have seen it.')}</s> → ${E('They said that they had seen it.')} · <s>${E('He told that he was late.')}</s> → ${E('He told me that he was late.')}</p>`,
  eltern: `<ul>
    <li>Die <b>indirekte Rede</b> kennt Ihr Kind aus dem Deutschen (Konjunktiv: „er sagte, er sei müde“). Im Englischen ändert sich stattdessen die <b>Zeitform</b> („rutscht zurück“) – das ist das Neue.</li>
    <li>Üben Sie mit Alltagssätzen: Eine Person sagt etwas Kurzes („I’m hungry.“), die andere gibt es wieder („She said she was hungry.“).</li>
    <li>Die Zusammenfassung gelingt am besten mit der Frage: „Was sind die drei wichtigsten Dinge, die passiert sind?“</li>
    <li>Die Landeskunde zu New York ist einfach und sachlich gehalten; die Geschichte vom Flugzeug auf dem Hudson ist ein tatsächliches Ereignis mit gutem Ausgang.</li></ul>`,
  karten: [
    ['danger', 'Gefahr'], ['dangerous', 'gefährlich'], ['safe', 'sicher'], ['rescue', 'retten'], ['survive', 'überleben'], ['emergency', 'Notfall'], ['pilot', 'Pilot/in'], ['passenger', 'Fahrgast'],
    ['She said that she liked it.', 'Sie sagte, es gefalle ihr.'], ['He told me that he was tired.', 'Er sagte mir, er sei müde.'], ['said', 'sagte'], ['told', 'erzählte, sagte (jemandem)'],
    ['then', 'dann, damals'], ['that day', 'an diesem Tag'], ['the next day', 'am nächsten Tag'], ['the day before', 'am Tag davor'], ['there', 'dort'],
    ['The Big Apple', 'Spitzname von New York'], ['Statue of Liberty', 'Freiheitsstatue'], ['river', 'Fluss'], ['land', 'landen'], ['stay calm', 'ruhig bleiben'], ['summary', 'Zusammenfassung'], ['According to the text, …', 'Laut dem Text …']
  ],
  pool: [
    A('Wie lautet die indirekte Rede? “I like New York,” she said.', ['She said that she liked New York.', 'She said that she likes New York.', 'She said that I liked New York.', 'She said that she had like New York.'], 0, 'Present Simple → Past Simple.'),
    A('Wie lautet die indirekte Rede? “We are visiting the museum,” they said.', ['They said that they were visiting the museum.', 'They said that we were visiting the museum.', 'They said that they are visiting the museum.', 'They said that they visited the museum.'], 0, 'Present Progressive → Past Progressive.'),
    A('Wie lautet die indirekte Rede? “I went to the park,” he said.', ['He said that he had gone to the park.', 'He said that he went to the park.', 'He said that he has gone to the park.', 'He said that he was going to the park.'], 0, 'Past Simple → Past Perfect.'),
    A('Wie lautet die indirekte Rede? “I will call you,” she said.', ['She said that she would call me.', 'She said that she will call me.', 'She said that she called me.', 'She said that she would called me.'], 0, 'will → would.'),
    A('Wie lautet die indirekte Rede? “I can swim,” he said.', ['He said that he could swim.', 'He said that he can swim.', 'He said that he cans swim.', 'He said that he was able swim.'], 0, 'can → could.'),
    A('Was wird aus „tomorrow“ in der indirekten Rede?', ['the next day', 'the day before', 'that day', 'now'], 0, 'tomorrow → the next day.'),
    A('Was wird aus „yesterday“?', ['the day before', 'the next day', 'today', 'then'], 0, 'yesterday → the day before.'),
    A('Was wird aus „here“?', ['there', 'here', 'now', 'then'], 0, 'here → there.'),
    A('Welcher Satz ist richtig?', ['He told me that he was tired.', 'He said me that he was tired.', 'He told that he was tired.', 'He said to that he was tired.'], 0, 'tell + Person.'),
    A('Welcher Satz ist richtig?', ['She said that she was hungry.', 'She told that she was hungry.', 'She said me that she was hungry.', 'She tell that she was hungry.'], 0, 'say ohne Person.'),
    A('Wann bleibt die Zeit bei der indirekten Rede gleich?', ['Wenn der Einleitungssatz im Präsens steht (She says …).', 'Immer.', 'Nie.', 'Nur bei Fragen.'], 0, 'She says she likes it: keine Zeitverschiebung.'),
    A('Wo steht die Freiheitsstatue?', ['auf Liberty Island', 'im Central Park', 'in Brooklyn', 'in Washington'], 0, 'Statue of Liberty: Liberty Island.'),
    A('Was bedeutet „survive“?', ['überleben', 'retten', 'landen', 'zusammenfassen'], 0, 'survive = überleben.'),
    A('Was bedeutet „dangerous“?', ['gefährlich', 'sicher', 'ruhig', 'berühmt'], 0, 'dangerous = gefährlich.'),
    A('Was gehört in eine gute Zusammenfassung?', ['die wichtigsten Informationen in eigenen Worten', 'der ganze Text, abgeschrieben', 'nur die eigene Meinung', 'möglichst viele Details'], 0, 'kurz, eigene Worte, Hauptpunkte.'),
    Z('Direkte Rede → indirekte Rede: Was passt?', ['Direkte Rede', 'Indirekte Rede'], [['I am tired.', 0], ['She said she was tired.', 1], ['We will come.', 0], ['They said they would come.', 1], ['I can help.', 0], ['He said he could help.', 1]], 'Zeit rutscht zurück.'),
    Z('Zeitangaben: Direkt oder indirekt?', ['direkt', 'indirekt'], [['tomorrow', 0], ['the next day', 1], ['now', 0], ['then', 1], ['yesterday', 0], ['the day before', 1]], 'tomorrow → the next day usw.'),
    Z('Gefahr oder Sicherheit?', ['Gefahr', 'Sicherheit'], [['emergency', 0], ['dangerous', 0], ['in danger', 0], ['safe', 1], ['stay calm', 1], ['rescue', 1]], 'emergency, dangerous, in danger / safe, stay calm, rescue.'),
    Z('say oder tell?', ['say (ohne Person)', 'tell (mit Person)'], [['He ___ that he was late.', 0], ['He ___ me that he was late.', 1], ['She ___ that she was ill.', 0], ['She ___ him that she was ill.', 1]], 'say + that; tell + Person.'),
    L('She said that she ___ New York. (like → Past)', ['liked'], 'like → liked.', 'Setze die Form der indirekten Rede ein.'),
    L('He said that he ___ tired. (am → Past)', ['was'], 'I am → he was.', 'Setze die Form der indirekten Rede ein.'),
    L('They said that they ___ come the next day. (will → ?)', ['would'], 'will → would.', 'Setze die Form der indirekten Rede ein.'),
    L('She said that she ___ swim. (can → ?)', ['could'], 'can → could.', 'Setze die Form der indirekten Rede ein.'),
    L('He said that he had ___ the statue. (see)', ['seen'], 'see – seen.', 'Setze das Past Participle ein.'),
    L('She told ___ that she was late. (me)', ['me'], 'tell + me.', 'Setze das fehlende Wort ein.'),
    L('He ___ that he was ill. (said / told)', ['said'], 'said ohne Person.', 'Setze das fehlende Wort ein.'),
    L('“I will come tomorrow.” → She said she would come the ___ day.', ['next'], 'tomorrow → the next day.', 'Setze das fehlende Wort ein.'),
    L('“I live here.” → He said he lived ___.', ['there'], 'here → there.', 'Setze das fehlende Wort ein.'),
    L('The pilot landed the plane on the ___. (Fluss)', ['river'], 'river = Fluss.', 'Setze das fehlende Wort ein.'),
    L('Everybody was ___ by boats. (gerettet: rescue)', ['rescued'], 'rescue → rescued.', 'Setze die Form ein.'),
    L('According ___ the article, the plane landed safely.', ['to'], 'according to.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Verben in der indirekten Rede an, die sich verändert haben.', 'She said that she *liked* the city and that she *had* *visited* the park the day before', 'liked, had visited.'),
    K('Klicke alle Zeitangaben der indirekten Rede an.', 'He said that he would come *the* *next* *day* and that he had called *the* *day* *before*', 'the next day, the day before.'),
    K('Klicke alle Wörter an, die zu Gefahr und Rettung passen.', 'The *pilot* said there was an *emergency* but all the *passengers* were *rescued* and *survived*', 'pilot, emergency, passengers, rescued, survived.'),
    K('Klicke alle Einleitungsverben an.', 'She *said* that she was late and he *told* me that he was ill', 'said, told.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'said', 'that', 'she', 'liked', 'New', 'York'], 'She said that she liked New York.', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'told', 'me', 'that', 'he', 'was', 'tired'], 'He told me that he was tired.', true),
    S('Ordne die Wörter zu einem Satz.', ['They', 'said', 'that', 'they', 'would', 'come', 'tomorrow'], 'They said that they would come tomorrow.', true),
    S('Ordne die Wörter zu einem Satz.', ['Our', 'pilot', 'landed', 'the', 'plane', 'on', 'water'], 'Our pilot landed the plane on water.', true),
    H('She said that she had visited the Statue of Liberty the day before.', 'Wann besuchte sie die Statue?', ['am Tag davor', 'heute', 'morgen', 'im Sommer'], 0, 'the day before = am Tag davor.'),
    H('The pilot told the passengers that there was a problem and that they were going to land on the river.', 'Was kündigte der Pilot an?', ['Das Flugzeug landet auf dem Fluss.', 'Das Flugzeug fliegt weiter.', 'Das Flugzeug kehrt zurück.', 'Alle springen ab.'], 0, 'land on the river.'),
    H('My friend said that she could not come because she was ill.', 'Warum kam die Freundin nicht?', ['Sie war krank.', 'Sie war müde.', 'Sie hatte keine Zeit.', 'Sie war im Urlaub.'], 0, 'ill = krank.'),
    D('She said that she was tired.', ['She said that she was tired.', 'She said she was tired.'], 'Sie sagte, sie sei müde.'),
    D('He told me that he would come.', ['He told me that he would come.', 'He told me he would come.'], 'Er sagte mir, er werde kommen.'),
    D('According to the article, everybody survived.', ['According to the article, everybody survived.', 'According to the article everybody survived.'], 'Laut dem Artikel überlebten alle.')
  ]
});
