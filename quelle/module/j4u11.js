/* More! 4, Unit 11: Read all about it (Bücher, Reflexivpronomen, Bücher empfehlen, Buchbesprechung). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u11'), {
  kurz: 'Über Bücher und Lesen sprechen, Reflexivpronomen (myself, yourself …) richtig verwenden, Bücher empfehlen und eine Buchbesprechung schreiben.',
  voraus: ['en11', 'j2u11'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'Z4b', 'S4a', 'S4b', 'S4c', 'M'],
  inhalt: [
    { h: 'Reflexivpronomen: myself, yourself, himself …', html: `
      <p>Ein <b>Reflexivpronomen</b> verweist auf das <b>Subjekt</b> zurück: Wer etwas tut, tut es <b>sich selbst</b>. <i>I cut <b>myself</b>.</i> (Ich habe mich geschnitten.) Die Formen enden auf <b>-self</b> (Einzahl) und <b>-selves</b> (Mehrzahl):</p>
      ${tab(['Person', 'Reflexivpronomen', 'Beispiel'], [
        ['I', '<b>myself</b>', V('I taught myself to play the guitar.')],
        ['you (Einzahl)', '<b>yourself</b>', V('Be careful, you’ll hurt yourself.')],
        ['he', '<b>himself</b>', V('He looked at himself in the mirror.')],
        ['she', '<b>herself</b>', V('She made the cake herself.')],
        ['it', '<b>itself</b>', V('The cat washed itself.')],
        ['we', '<b>ourselves</b>', V('We enjoyed ourselves at the party.')],
        ['you (Mehrzahl)', '<b>yourselves</b>', V('Did you enjoy yourselves?')],
        ['they', '<b>themselves</b>', V('They built the house themselves.')]
      ])}
      <p><b>Zwei Verwendungen:</b> (1) Die Handlung geht auf das Subjekt zurück: <i>He hurt himself.</i> (2) Zur Betonung „selbst“: <i>I wrote the story myself.</i> (ohne Hilfe). Im Deutschen sagst du oft nur „sich“ oder „selbst“. Im Englischen <b>nicht</b> bei <b>wash, dress, shave, feel, relax, hurry</b> in der Alltagssprache: <i>He gets dressed. I feel tired. She relaxed.</i> (nicht <s>feels herself</s>).</p>
      <p>Gegenseitig heißt <b>each other</b>: <i>They looked at each other.</i> (Sie sahen einander an.) ≠ <i>They looked at themselves.</i> (Jeder sah sich selbst an.)</p>` },
    { h: 'Bücher: Arten und Wörter', html: `
      <p>Bücher gibt es in vielen <b>Genres</b>. Mit diesen Wörtern sagst du, was du gern liest:</p>
      ${tab(['English', 'Deutsch'], [
        [V('adventure') + ' · ' + V('fantasy') + ' · ' + V('science fiction') + ' · ' + V('mystery') + ' · ' + V('thriller'), 'Abenteuer · Fantasy · Science-Fiction · Rätsel / Krimi · Thriller'],
        [V('romance') + ' · ' + V('comedy') + ' · ' + V('horror') + ' · ' + V('historical novel') + ' · ' + V('comic'), 'Liebesgeschichte · Komödie · Grusel · historischer Roman · Comic'],
        [V('non-fiction') + ' · ' + V('biography') + ' · ' + V('poetry') + ' · ' + V('graphic novel'), 'Sachbuch · Biografie · Gedichte · grafischer Roman'],
        [V('author') + ' · ' + V('character') + ' · ' + V('plot') + ' · ' + V('setting') + ' · ' + V('chapter') + ' · ' + V('ending'), 'Autor/in · Figur · Handlung · Schauplatz · Kapitel · Ende']
      ])}
      <p>Über Bücher sprechen: ${V('What kind of books do you like?')} · ${V('I’m into fantasy.')} · ${V('I’m reading a really exciting novel.')} · ${V('It’s about …')} · ${V('The main character is …')} · ${V('I couldn’t put it down.')} (Ich konnte es nicht weglegen.)</p>` },
    { h: 'Bücher empfehlen', html: `
      <p>Wenn du ein Buch <b>empfiehlst</b>, sagst du, <b>wovon</b> es handelt, <b>warum</b> es dir gefällt und <b>für wen</b> es passt – ohne alles zu verraten (kein <b>Spoiler</b>!).</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Empfehlen', V('I can really recommend it.') + ' · ' + V('You should read it.') + ' · ' + V('If you like adventure, you’ll love this book.')],
        ['Inhalt (ohne Spoiler)', V('It’s about a girl who …') + ' · ' + V('It takes place in …') + ' · ' + V('The story starts when …')],
        ['Begründen', V('It’s exciting because …') + ' · ' + V('I liked it because the characters are realistic.')],
        ['Nachfragen', V('Is it worth reading?') + ' · ' + V('What’s it like?') + ' · ' + V('Who wrote it?')]
      ])}
      <p>Dialog (erfundenes Buch): <i>– What are you reading? – It’s called “The Secret Island”. It’s about two friends who find a hidden island. – Is it good? – It’s fantastic! I couldn’t put it down. If you like adventure, you should read it. – Who wrote it? – A British author. I borrowed it from the library, so you can ask for it there, too.</i></p>` },
    { h: 'Eine Buchbesprechung (book review) schreiben', html: `
      <p>Eine <b>Buchbesprechung</b> hat einen klaren Aufbau. Sie steht im <b>Present Simple</b> (Inhalt) und gibt deine <b>Meinung</b>.</p>
      <p>Muster (erfundenes Buch): <b>The Secret Island</b> by A. Writer. <i>“The Secret Island” is an adventure novel for young readers. It is about two friends, Mia and Jonas, who find a hidden island during their summer holidays. On the island they discover an old map and have to solve a riddle before the storm arrives. The main characters are brave and funny, and the setting is described very well. The only weakness is that the ending is a bit too quick. All in all, I really recommend this book to anyone who likes adventure. I give it four out of five stars.</i></p>
      ${tab(['Teil', 'Formel'], [
        ['Titel, Autor, Genre', V('“…” is a(n) … novel by …')],
        ['Inhalt (kurz, ohne Ende)', V('It is about …') + ' · ' + V('The story takes place in …')],
        ['Figuren und Stil', V('The main characters are …') + ' · ' + V('It is written in a …, style.')],
        ['Stärken / Schwächen', V('What I liked best was …') + ' · ' + V('The only weakness is …')],
        ['Fazit', V('All in all, …') + ' · ' + V('I recommend it to … / I give it … stars.')]
      ])}
      <p>Tipp: Nenne <b>kein Ende</b>. Und wenn du nur Auszüge kennst, schreibe: <i>In the part I read, …</i></p>` }
  ],
  merke: `<ul>
    <li><b>Reflexivpronomen:</b> myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.</li>
    <li>Betonung: <i>I did it <b>myself</b>.</i> (ohne Hilfe) · Rückbezug: <i>He cut <b>himself</b>.</i></li>
    <li>Kein Reflexivpronomen bei <i>wash, dress, shave, relax, feel</i> (<i>He gets dressed.</i>) · <b>each other</b> = einander.</li>
    <li>Genres: adventure, fantasy, mystery, non-fiction, biography … · Handlung = <i>plot</i>, Figur = <i>character</i>.</li>
    <li>Buchbesprechung: Titel / Autor – Inhalt (ohne Ende) – Stärken und Schwächen – Fazit.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('He cut him.')}</s> → ${E('He cut himself.')} · <s>${E('They enjoyed themself.')}</s> → ${E('They enjoyed themselves.')} · <s>${E('I feel myself tired.')}</s> → ${E('I feel tired.')} · <s>${E('They looked at themselves.')}</s> (wenn gegenseitig) → ${E('They looked at each other.')} · <s>${E('I made it by me.')}</s> → ${E('I made it myself.')} · <s>${E('hisself, ourself')}</s> → himself, ourselves</p>`,
  eltern: `<ul>
    <li>Das <b>Reflexivpronomen</b> entspricht dem deutschen „sich / mich / dich“. Im Englischen gibt es aber <b>keine Entsprechung bei vielen Verben</b>, die im Deutschen reflexiv sind (sich waschen → <i>wash</i>, sich ausruhen → <i>relax</i>, sich fühlen → <i>feel</i>). Das ist die häufigste Fehlerquelle.</li>
    <li><b>Lesen Sie gemeinsam</b> ein einfaches englisches Buch (Graded Reader, Comic) und lassen Sie sich in zwei Sätzen erzählen, was passiert ist (<i>It’s about … The main character is …</i>).</li>
    <li>Für die Buchbesprechung: Ihr Kind sollte <b>kein Ende verraten</b> und seine Meinung begründen. Das Beispielbuch im Kapitel ist erfunden.</li>
    <li>Die Stimme zum Vorlesen finden Sie im Kapitel mit 🔊.</li></ul>`,
  karten: [
    ['myself', 'mich, mir, selbst'], ['yourself', 'dich, dir, selbst'], ['himself', 'sich, selbst (er)'], ['herself', 'sich, selbst (sie)'], ['ourselves', 'uns, selbst'], ['themselves', 'sich, selbst (sie, Mehrzahl)'],
    ['each other', 'einander'], ['adventure', 'Abenteuer'], ['mystery', 'Rätsel, Krimi'], ['non-fiction', 'Sachbuch'], ['biography', 'Biografie'], ['author', 'Autor/in'], ['character', 'Figur'], ['plot', 'Handlung'],
    ['setting', 'Schauplatz'], ['chapter', 'Kapitel'], ['ending', 'Ende'], ['review', 'Besprechung, Rezension'], ['I couldn’t put it down.', 'Ich konnte es nicht weglegen.'], ['I can really recommend it.', 'Ich kann es sehr empfehlen.'],
    ['It’s about …', 'Es handelt von …'], ['The main character is …', 'Die Hauptfigur ist …'], ['All in all, …', 'Alles in allem …'], ['spoiler', 'Verrat des Endes']
  ],
  pool: [
    A('Welches Reflexivpronomen passt? I cut ___.', ['myself', 'me', 'my', 'mine'], 0, 'I → myself.'),
    A('Welches Reflexivpronomen passt? She taught ___ to play the piano.', ['herself', 'her', 'hers', 'she'], 0, 'she → herself.'),
    A('Welches Reflexivpronomen passt? We enjoyed ___ at the party.', ['ourselves', 'ourself', 'us', 'our'], 0, 'we → ourselves.'),
    A('Welches Reflexivpronomen passt? They built the house ___.', ['themselves', 'themself', 'them', 'theirs'], 0, 'they → themselves.'),
    A('Welches Reflexivpronomen passt? The cat washed ___.', ['itself', 'it', 'its', 'himself'], 0, 'it → itself.'),
    A('Welcher Satz ist richtig?', ['He gets dressed.', 'He gets himself dressed.', 'He dresses himself dressed.', 'He gets dress himself.'], 0, 'dress / get dressed ohne Reflexivpronomen.'),
    A('Welcher Satz ist richtig?', ['I feel tired.', 'I feel myself tired.', 'I feel me tired.', 'I feel tiredly.'], 0, 'feel ohne -self.'),
    A('Welcher Satz bedeutet „Sie sahen einander an“?', ['They looked at each other.', 'They looked at themselves.', 'They looked themselves.', 'They looked at one.'], 0, 'each other = einander.'),
    A('Was bedeutet „I did it myself“?', ['Ich habe es selbst gemacht.', 'Ich habe mich gemacht.', 'Ich bin es selbst.', 'Ich habe es für mich gemacht.'], 0, 'Betonung: selbst.'),
    A('Was bedeutet „plot“?', ['Handlung', 'Schauplatz', 'Figur', 'Kapitel'], 0, 'plot = Handlung.'),
    A('Was bedeutet „author“?', ['Autor/in', 'Verlag', 'Leser/in', 'Bibliothekar/in'], 0, 'author = Autor/in.'),
    A('Was bedeutet „non-fiction“?', ['Sachbuch', 'Roman', 'Gedicht', 'Märchen'], 0, 'non-fiction = Sachbuch.'),
    A('Was bedeutet „I couldn’t put it down.“?', ['Ich konnte das Buch nicht weglegen.', 'Ich konnte es nicht kaufen.', 'Ich konnte es nicht lesen.', 'Ich konnte es nicht finden.'], 0, 'sehr spannend.'),
    A('Was gehört in eine Buchbesprechung NICHT?', ['das Ende verraten', 'Genre und Autor', 'deine Meinung', 'ein Fazit'], 0, 'Kein Spoiler.'),
    A('Wie empfiehlst du ein Buch?', ['I can really recommend it.', 'I can really remember it.', 'I really remind it.', 'It recommends me.'], 0, 'recommend.'),
    Z('Genre: Fiktion oder Sachtext?', ['Fiktion', 'Sachtext'], [['fantasy', 0], ['adventure', 0], ['mystery', 0], ['biography', 1], ['non-fiction', 1], ['travel guide', 1]], 'fantasy, adventure, mystery / biography, non-fiction, travel guide.'),
    Z('Reflexivpronomen: Welche Person gehört dazu?', ['Einzahl', 'Mehrzahl'], [['myself', 0], ['himself', 0], ['itself', 0], ['ourselves', 1], ['yourselves', 1], ['themselves', 1]], '-self / -selves.'),
    Z('Welcher Teil einer Buchbesprechung?', ['Inhalt', 'Meinung'], [['It is about two friends.', 0], ['The story takes place in London.', 0], ['I really liked the characters.', 1], ['I give it four stars.', 1]], 'Inhalt vs. Meinung.'),
    Z('Mit oder ohne Reflexivpronomen?', ['mit -self', 'ohne -self'], [['He cut ___.', 0], ['She made it ___.', 0], ['I feel ___ tired.', 1], ['He gets ___ dressed.', 1]], 'cut himself / made it herself; feel tired / get dressed.'),
    L('I taught ___ to play the guitar. (myself)', ['myself'], 'I → myself.', 'Setze das Reflexivpronomen ein.'),
    L('You’ll hurt ___ if you’re not careful. (yourself)', ['yourself'], 'you → yourself.', 'Setze das Reflexivpronomen ein.'),
    L('He looked at ___ in the mirror. (himself)', ['himself'], 'he → himself.', 'Setze das Reflexivpronomen ein.'),
    L('She made the cake ___. (herself)', ['herself'], 'she → herself.', 'Setze das Reflexivpronomen ein.'),
    L('We built the tree house ___. (ourselves)', ['ourselves'], 'we → ourselves.', 'Setze das Reflexivpronomen ein.'),
    L('They looked at each ___. (other)', ['other'], 'each other.', 'Setze das fehlende Wort ein.'),
    L('The main ___ in the book is very brave. (Figur)', ['character'], 'character.', 'Setze das fehlende Wort ein.'),
    L('The ___ of the book is about a lost island. (Handlung)', ['plot'], 'plot = Handlung.', 'Setze das fehlende Wort ein.'),
    L('It’s a ___ novel about a dragon. (Fantasy)', ['fantasy'], 'fantasy.', 'Setze das fehlende Wort ein.'),
    L('All in ___, I really recommend this book. (allem)', ['all'], 'all in all.', 'Setze das fehlende Wort ein.'),
    L('I can really ___ it. (empfehlen)', ['recommend'], 'recommend.', 'Setze das fehlende Wort ein.'),
    L('It’s ___ a girl who finds a magic stone. (handelt von)', ['about'], 'It’s about …', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Reflexivpronomen an.', 'She hurt *herself* and we enjoyed *ourselves* and they built it *themselves* but I did it all *myself*', 'herself, ourselves, themselves, myself.'),
    K('Klicke alle Wörter an, die zu Büchern gehören.', 'The *author* wrote a *novel* with a *plot* and a *character* in every *chapter*', 'author, novel, plot, character, chapter.'),
    K('Klicke alle Genres an.', 'I like *fantasy* and *mystery* and *adventure* but not *horror* or biographies', 'fantasy, mystery, adventure, horror.'),
    K('Klicke alle Wörter an, die eine Meinung zeigen.', 'I *really* *liked* it and I can *recommend* it but the ending is a bit *weak*', 'really, liked, recommend, weak.'),
    S('Ordne die Wörter zu einem Satz.', ['He', 'cut', 'himself', 'with', 'a', 'knife'], 'He cut himself with a knife.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'made', 'the', 'cake', 'herself'], 'She made the cake herself.', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'is', 'about', 'two', 'friends'], 'It is about two friends.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'can', 'really', 'recommend', 'this', 'book'], 'I can really recommend this book.', true),
    H('He looked at himself in the mirror and laughed. – What’s so funny? – I cut my hair myself.', 'Was machte die Person selbst?', ['die Haare schneiden', 'ein Buch schreiben', 'einen Kuchen backen', 'ein Bild malen'], 0, 'I cut my hair myself.'),
    H('What are you reading? – It’s called The Secret Island. It’s about two friends who find a hidden island. I couldn’t put it down.', 'Was gefiel der Person am Buch?', ['Es war so spannend, dass sie es nicht weglegen konnte.', 'Es war sehr kurz.', 'Es war langweilig.', 'Es war ein Sachbuch.'], 0, 'couldn’t put it down.'),
    H('If you like adventure, you’ll love this book. I give it four out of five stars.', 'Wie bewertet die Person das Buch?', ['vier von fünf Sternen', 'drei von fünf Sternen', 'fünf von fünf Sternen', 'zwei von fünf Sternen'], 0, 'four out of five.'),
    D('She made the cake herself.', ['She made the cake herself.'], 'Sie hat den Kuchen selbst gemacht.'),
    D('I couldn’t put it down.', ['I couldn’t put it down.', 'I could not put it down.'], 'Ich konnte es nicht weglegen.'),
    D('All in all, I recommend this book.', ['All in all, I recommend this book.', 'All in all I recommend this book.'], 'Alles in allem empfehle ich dieses Buch.')
  ]
});
