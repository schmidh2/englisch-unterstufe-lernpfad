/* More! 3, Unit 1: Music makes the world go round (Musikstile, Present Simple und Past Simple wiederholen, Meinungen, E-Mail über ein Konzert). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u1'), {
  kurz: 'Über Musik und Talentshows sprechen, Present Simple und Past Simple wiederholen, Meinungen geben und erfragen und eine E-Mail über ein Konzert schreiben.',
  voraus: ['en8', 'en16', 'j2u1'],
  lp: ['H3', 'L3a', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Present Simple und Past Simple im Vergleich', html: `
      <p>Das <b>Present Simple</b> beschreibt <b>Gewohnheiten und Tatsachen</b> (<i>She plays the violin every day.</i>), das <b>Past Simple</b> beschreibt <b>abgeschlossene Handlungen</b> in der Vergangenheit (<i>She played at a concert last night.</i>).</p>
      ${tab(['', 'Present Simple', 'Past Simple'], [
        ['Aussage', V('I sing in a choir.') + '<br>' + V('He plays the guitar.'), V('I sang in a choir last year.') + '<br>' + V('He played the guitar yesterday.')],
        ['Verneinung', V('We don’t like jazz.') + '<br>' + V('She doesn’t sing.'), V('We didn’t like the show.') + '<br>' + V('She didn’t sing.')],
        ['Frage', V('Do you play an instrument?') + '<br>' + V('Does he sing?'), V('Did you go to the concert?') + '<br>' + V('Did he win?')],
        ['Signalwörter', 'every day, usually, often, never, on Mondays', 'yesterday, last week, two years ago, in 2020']
      ])}
      <p><b>Wiederholung:</b> Present Simple: bei <i>he / she / it</i> ein <b>-s</b> (<i>sings, goes, watches</i>). Past Simple: regelmäßig <b>-ed</b> (<i>played, danced</i>), unregelmäßig lernen (<i>sing – sang, go – went, win – won</i>). In Verneinung und Frage steht <b>do / does / did + Grundform</b>: <i>Did she <b>sing</b>?</i> (nicht <s>sang</s>).</p>` },
    { h: 'Musik und Talentshows: Wortschatz', html: `
      <p>Bei einer <b>Talentshow</b> zeigen Menschen vor einer Jury, was sie können. Wörter dazu (alles erfunden und allgemein):</p>
      ${tab(['English', 'Deutsch'], [
        [V('audition') + ' · ' + V('to audition for a show') + ' · ' + V('judge') + ' · ' + V('contestant') + ' · ' + V('audience'), 'Vorsingen / Vorspielen · sich vorstellen · Jurymitglied · Teilnehmer/in · Publikum'],
        [V('to rehearse') + ' · ' + V('to perform') + ' · ' + V('to compete') + ' · ' + V('to win a prize') + ' · ' + V('to get nervous'), 'proben · auftreten · antreten · einen Preis gewinnen · nervös werden'],
        [V('pop') + ' · ' + V('rock') + ' · ' + V('rap') + ' · ' + V('jazz') + ' · ' + V('classical music') + ' · ' + V('folk music') + ' · ' + V('electronic music'), 'Pop · Rock · Rap · Jazz · klassische Musik · Volksmusik · elektronische Musik'],
        [V('singer') + ' · ' + V('band') + ' · ' + V('choir') + ' · ' + V('orchestra') + ' · ' + V('DJ') + ' · ' + V('violinist'), 'Sänger/in · Band · Chor · Orchester · DJ · Geiger/in']
      ])}
      <p>Über Musik sprechen: ${V('What kind of music do you like?')} · ${V('I’m into rock.')} · ${V('My favourite band is …')} · ${V('I listen to music on my phone.')} · ${V('I play the keyboard.')} · ${V('The song has a great beat.')} (Rhythmus) · ${V('The lyrics are really meaningful.')} (Text)</p>` },
    { h: 'Meinungen geben und erfragen', html: `
      <p>Wenn du <b>nach einer Meinung fragst</b> oder <b>eine gibst</b>, brauchst du feste Wendungen. Wichtig ist, dass du <b>begründest</b> (<i>because</i>) und <b>höflich widersprichst</b>.</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Meinung erfragen', V('What do you think of the song?') + ' · ' + V('How do you like it?') + ' · ' + V('Do you like it?')],
        ['Meinung geben', V('I think it’s great.') + ' · ' + V('In my opinion, it’s too loud.') + ' · ' + V('I love / quite like / don’t like it.')],
        ['Zustimmen', V('I agree.') + ' · ' + V('Me too.') + ' · ' + V('That’s what I think, too.')],
        ['Widersprechen', V('I see it differently.') + ' · ' + V('I’m not sure about that.') + ' · ' + V('I don’t agree because …')],
        ['Begründen', V('It’s great because the singer has an amazing voice.')]
      ])}
      <p>Dialog (erfunden): <i>– What do you think of the new song by The Greens? – I quite like it. The beat is great. – I see it differently. The lyrics are boring, in my opinion. – Maybe, but it makes me want to dance!</i></p>` },
    { h: 'Eine E-Mail über ein Konzert schreiben', html: `
      <p>In einer <b>E-Mail</b> an eine Freundin oder einen Freund erzählst du <b>locker</b> von einem Erlebnis. Du verwendest meist das <b>Past Simple</b> und zeigst deine Gefühle.</p>
      <p>Muster (erfunden): <i>Hi Anna, How are you? I went to a concert last Saturday and it was amazing! The band played for two hours and they sang all my favourite songs. The singer talked to the audience a lot, and she was really funny. We danced all night, and I lost my voice! I’ve never seen a better show. Do you want to come with me next time? Write back soon! Best wishes, Tom</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Anrede', V('Hi Anna,') + ' · ' + V('Dear Anna,')],
        ['Einstieg', V('How are you?') + ' · ' + V('Thanks for your email.') + ' · ' + V('I’m writing to tell you about …')],
        ['Erzählen', V('I went to … last Saturday.') + ' · ' + V('It was great / amazing / awful.')],
        ['Schluss', V('Write back soon!') + ' · ' + V('Hope to see you soon!') + ' · ' + V('Best wishes, …')]
      ])}
      <p><b>Kleiner Wettbewerbstext:</b> Bei einem Schreibwettbewerb kann ein <b>kurzer Artikel</b> über ein Konzert Punkte bringen. Verwende lebendige Verben (<i>shouted, clapped, jumped</i>), Adjektive (<i>incredible, loud</i>) und am Schluss einen <b>Satz mit Wirkung</b>: <i>Music can make a whole room smile.</i></p>` }
  ],
  merke: `<ul>
    <li><b>Present Simple:</b> Gewohnheiten, Tatsachen (<i>She plays every day.</i>), -s bei he / she / it.</li>
    <li><b>Past Simple:</b> abgeschlossen, mit Zeitangabe (<i>She played yesterday.</i>), -ed oder unregelmäßig.</li>
    <li>Verneinung und Frage: <b>do / does / did + Grundform</b>.</li>
    <li>Meinung: <i>What do you think of …? I think … In my opinion … I agree. I see it differently.</i> – immer begründen (<i>because</i>).</li>
    <li>E-Mail über ein Konzert: Anrede – Einstieg – Erlebnis in der Vergangenheit – Schluss mit Gruß.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('She play the guitar every day.')}</s> → ${E('She plays the guitar every day.')} · <s>${E('Did you went to the concert?')}</s> → ${E('Did you go to the concert?')} · <s>${E('He didn’t sang.')}</s> → ${E('He didn’t sing.')} · <s>${E('I think the song is not good, because not interesting.')}</s> → ${E('I don’t think the song is good because it isn’t interesting.')} · <s>${E('I like very much music.')}</s> → ${E('I like music very much.')}</p>`,
  eltern: `<ul>
    <li>Dieses Kapitel <b>wiederholt</b> Present Simple und Past Simple, die schon aus der ersten und zweiten Klasse bekannt sind. Wenn Ihr Kind hier sicher ist, ist das ein gutes Zeichen für die weiteren Kapitel.</li>
    <li>Ein schöner Alltagstipp: <b>Hören Sie gemeinsam englische Lieder</b> und lassen Sie Ihr Kind 5 Wörter aus dem Text heraushören und notieren. Danach: Was gefällt Ihnen, was nicht (<i>I like … because …</i>)?</li>
    <li>Die Meinungssätze sind für Gespräche und Aufsätze nützlich; am wichtigsten ist die <b>Begründung</b> mit <i>because</i>.</li>
    <li>Die E-Mail im Kapitel und die Band „The Greens“ sind erfunden.</li></ul>`,
  karten: [
    ['audition', 'Vorsingen, Vorspielen'], ['judge', 'Jurymitglied'], ['contestant', 'Teilnehmer/in'], ['audience', 'Publikum'], ['rehearse', 'proben'], ['perform', 'auftreten, aufführen'], ['compete', 'an einem Wettbewerb teilnehmen'],
    ['win a prize', 'einen Preis gewinnen'], ['pop', 'Pop'], ['rock', 'Rock'], ['jazz', 'Jazz'], ['classical music', 'klassische Musik'], ['singer', 'Sänger/in'], ['band', 'Band'], ['choir', 'Chor'], ['orchestra', 'Orchester'],
    ['beat', 'Rhythmus, Takt'], ['lyrics', 'Liedtext'], ['What do you think of it?', 'Was hältst du davon?'], ['In my opinion, …', 'Meiner Meinung nach …'], ['I see it differently.', 'Ich sehe das anders.'],
    ['It makes me want to dance.', 'Es macht mir Lust zu tanzen.'], ['Write back soon!', 'Schreib bald zurück!'], ['I’m writing to tell you about …', 'Ich schreibe, um dir von … zu erzählen.']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['She plays the guitar every day.', 'She play the guitar every day.', 'She playing the guitar every day.', 'She does plays the guitar every day.'], 0, 'he / she / it + -s.'),
    A('Welcher Satz ist richtig?', ['Did you go to the concert?', 'Did you went to the concert?', 'Do you went to the concert?', 'Did you going to the concert?'], 0, 'Did + Grundform.'),
    A('Welcher Satz ist richtig?', ['He didn’t sing.', 'He didn’t sang.', 'He not sing.', 'He didn’t sings.'], 0, 'didn’t + Grundform.'),
    A('Welche Zeit passt zu „yesterday“?', ['Past Simple', 'Present Simple', 'Present Perfect', 'going to'], 0, 'yesterday → Past Simple.'),
    A('Welche Zeit passt zu „every day“?', ['Present Simple', 'Past Simple', 'Past Perfect', 'Past Continuous'], 0, 'every day → Present Simple.'),
    A('Wie ist die Past-Simple-Form von „win“?', ['won', 'winned', 'wan', 'wins'], 0, 'win – won.'),
    A('Wie ist die Past-Simple-Form von „sing“?', ['sang', 'sung', 'singed', 'sing'], 0, 'sing – sang – sung.'),
    A('Was bedeutet „audience“?', ['Publikum', 'Jury', 'Band', 'Bühne'], 0, 'audience = Publikum.'),
    A('Was bedeutet „rehearse“?', ['proben', 'auftreten', 'hören', 'gewinnen'], 0, 'rehearse = proben.'),
    A('Was bedeutet „lyrics“?', ['Liedtext', 'Rhythmus', 'Melodie', 'Instrument'], 0, 'lyrics = Liedtext.'),
    A('Wie fragst du nach der Meinung?', ['What do you think of the song?', 'What do you think the song?', 'How you like the song?', 'What think you of the song?'], 0, 'What do you think of …?'),
    A('Wie widersprichst du höflich?', ['I see it differently.', 'You are stupid.', 'No!', 'That’s rubbish.'], 0, 'höflich.'),
    A('Wie beginnst du eine E-Mail an eine Freundin?', ['Hi Anna,', 'Dear Sir or Madam,', 'To whom it may concern,', 'Yours faithfully,'], 0, 'informell: Hi / Dear Anna.'),
    A('Wie schließt du eine freundschaftliche E-Mail?', ['Write back soon! Best wishes, Tom', 'Yours faithfully, Tom', 'I look forward to your reply, Tom Brandt', 'Regards from the company'], 0, 'informell.'),
    A('Was gehört in einen Konzertbericht?', ['Was passierte, wie es war, wie du dich fühltest', 'Eine Bewerbung', 'Ein Rezept', 'Eine Wegbeschreibung'], 0, 'Erlebnis.'),
    Z('Present Simple oder Past Simple?', ['Present Simple', 'Past Simple'], [['She plays the violin.', 0], ['She played the violin yesterday.', 1], ['I sing in a choir.', 0], ['I sang in a choir last year.', 1], ['He doesn’t like jazz.', 0], ['He didn’t like the show.', 1]], 'Gewohnheit vs. abgeschlossen.'),
    Z('Welcher Musikstil?', ['Musikstil', 'Musiker'], [['pop', 0], ['jazz', 0], ['rap', 0], ['singer', 1], ['violinist', 1], ['DJ', 1]], 'Stile / Personen.'),
    Z('Meinung: positiv oder negativ?', ['positiv', 'negativ'], [['I love it.', 0], ['It’s amazing.', 0], ['It’s great.', 0], ['It’s boring.', 1], ['It’s too loud.', 1], ['I don’t like it.', 1]], 'positiv / negativ.'),
    Z('Zustimmen oder widersprechen?', ['zustimmen', 'widersprechen'], [['Me too.', 0], ['I agree.', 0], ['That’s what I think, too.', 0], ['I see it differently.', 1], ['I’m not sure about that.', 1], ['I don’t agree because …', 1]], 'agree / disagree.'),
    L('She ___ the guitar every day. (play)', ['plays'], 'she → plays.', 'Setze die Form ein.'),
    L('We ___ to a concert last Saturday. (go)', ['went'], 'go – went.', 'Setze die Form ein.'),
    L('Did you ___ the show? (like)', ['like'], 'Did + Grundform.', 'Setze die Form ein.'),
    L('He ___ sing at the audition. (didn’t)', ['didn’t', 'did not'], 'didn’t + Grundform.', 'Setze die Form ein.'),
    L('The band ___ for two hours. (play)', ['played'], 'play → played.', 'Setze die Form ein.'),
    L('She ___ the singing contest last year. (win)', ['won'], 'win – won.', 'Setze die Form ein.'),
    L('___ you play an instrument? – Yes, I do.', ['Do'], 'Do you …?', 'Setze do oder does ein.'),
    L('___ he sing in a choir? – No, he doesn’t.', ['Does'], 'Does he …?', 'Setze do oder does ein.'),
    L('In my ___, the song is great. (Meinung)', ['opinion'], 'in my opinion.', 'Setze das fehlende Wort ein.'),
    L('The ___ are really meaningful. (Liedtext)', ['lyrics'], 'lyrics.', 'Setze das fehlende Wort ein.'),
    L('The ___ clapped and shouted. (Publikum)', ['audience'], 'audience.', 'Setze das fehlende Wort ein.'),
    L('Write ___ soon! (zurück)', ['back'], 'write back.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Verben im Past Simple an.', 'The band *played* for two hours and the singer *talked* to the audience and we *danced* all night', 'played, talked, danced.'),
    K('Klicke alle Verben im Present Simple an.', 'She *plays* the violin and he *sings* in a choir and they *love* jazz', 'plays, sings, love.'),
    K('Klicke alle Musikwörter an.', 'The *singer* and the *band* gave a *concert* with great *lyrics* and a good *beat*', 'singer, band, concert, lyrics, beat.'),
    K('Klicke alle Meinungs-Ausdrücke an.', '*In* *my* *opinion* the song is great but I *see* it *differently* says Tom', 'In my opinion, see, differently.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'plays', 'the', 'violin', 'every', 'day'], 'She plays the violin every day.', true),
    S('Ordne die Wörter zu einem Satz.', ['The', 'band', 'played', 'for', 'two', 'hours'], 'The band played for two hours.', true),
    S('Ordne die Wörter zu einer Frage.', ['Did', 'you', 'go', 'to', 'the', 'concert'], 'Did you go to the concert?', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'do', 'you', 'think', 'of', 'the', 'song'], 'What do you think of the song?', true),
    H('I went to a concert last Saturday and it was amazing! The band played for two hours.', 'Wie lange spielte die Band?', ['zwei Stunden', 'eine Stunde', 'drei Stunden', 'zehn Minuten'], 0, 'two hours.'),
    H('What do you think of the song? – I quite like it. The beat is great. – I see it differently. The lyrics are boring.', 'Was findet die zweite Person?', ['Der Text ist langweilig.', 'Der Rhythmus ist langweilig.', 'Das Lied ist zu laut.', 'Das Lied ist toll.'], 0, 'The lyrics are boring.'),
    H('Do you play an instrument? – Yes, I do. I play the keyboard and my brother plays the drums.', 'Was spielt der Bruder?', ['Schlagzeug', 'Keyboard', 'Gitarre', 'Geige'], 0, 'drums.'),
    D('She plays the violin every day.', ['She plays the violin every day.'], 'Sie spielt jeden Tag Geige.'),
    D('We went to a concert last night.', ['We went to a concert last night.'], 'Wir waren gestern Abend in einem Konzert.'),
    D('What do you think of the song?', ['What do you think of the song?'], 'Was hältst du von dem Lied?')
  ]
});
