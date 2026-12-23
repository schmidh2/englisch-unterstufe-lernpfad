{ const t = THEMEN.find(x => x.id === 'en10');
t.inhalt.push({ h: 'Fragen im Present Simple: do / does erklärt', html: `
  <p>Im Deutschen drehst du das Verb um: <i>Du magst Pizza. → Magst du Pizza?</i> Im Englischen wäre <s>Like you pizza?</s> falsch. Das Verb <b>like</b> darf nicht wandern, stattdessen kommt <b>do</b> oder <b>does</b> an den Anfang: <b>Do you like pizza?</b> Das Hilfsverb ist das „Fragezeichen“ des Satzes. Wichtig: Wenn <b>does</b> da ist, verliert das Hauptverb sein -s: <i>She likes pizza. → Does she like pizza?</i> (das -s ist nach <i>does</i> gewandert).</p>
  <p>Ein Gespräch im Kleidergeschäft (erfunden): <i>– Do you like this jacket? – Yes, I do. It’s nice. – Does it come in blue? – No, it doesn’t, but we’ve got a green one. – Do you have it in my size? – I’ll check.</i> Und ein Schulgespräch: <i>– Do you wear a uniform at your school? – No, we don’t. We wear jeans and T-shirts. – What does your teacher wear? – She usually wears a jumper and trousers.</i></p>
  <p><b>Fragewörter</b> stehen <b>vor</b> do / does: <i>What do you wear? Where does she buy her shoes? Which colour does he like? How often do you wash your jeans?</i> Die Wortstellung bleibt gleich: <b>Fragewort – do/does – Person – Grundform</b>. <b>Stolpersteine:</b> (1) <i>Does he likes?</i> ist falsch. (2) Bei <b>be</b> und <b>can</b> brauchst du kein <i>do</i>. (3) Kurzantworten wiederholen <i>do / does</i>: <i>Yes, I do.</i> nicht <s>Yes, I like.</s></p>` });
t.pool.push(
  A('Wie fragst du „Trägst du eine Uniform?“', ['Do you wear a uniform?', 'Wear you a uniform?', 'Does you wear a uniform?', 'Are you wear a uniform?'], 0, 'Do you wear …?'),
  A('Wie fragst du „Was trägt sie?“', ['What does she wear?', 'What she wears?', 'What do she wear?', 'What wears she?'], 0, 'What does she wear?'),
  A('Wie fragst du „Welche Jacke magst du?“', ['Which jacket do you like?', 'Which jacket you like?', 'Which jacket does you like?', 'Which jacket like you?'], 0, 'Fragewort + do + you + Grundform.'),
  A('Wie antwortest du auf „Does he wear glasses?“ (ja)', ['Yes, he does.', 'Yes, he wears.', 'Yes, he is.', 'Yes, he do.'], 0, 'Yes, he does.'),
  A('Wie heißt „Turnschuhe“ britisch?', ['trainers', 'sneakers', 'slippers', 'boots'], 0, 'Britisch: trainers.'),
  A('Wie heißt „Pullover“ britisch?', ['jumper', 'pullover bag', 'sweaty', 'top coat'], 0, 'Britisch: jumper.'),
  A('Was bedeutet „a pair of jeans“?', ['eine Jeans', 'zwei Jeans', 'ein Paar Schuhe', 'eine Hose und ein Hemd'], 0, 'a pair of jeans = eine Jeans (ein „Paar“).'),
  Z('Ordne zu: Oberteil oder Unterteil?', ['Oberteil', 'Hose / Rock'], [['T-shirt', 0], ['jeans', 1], ['jumper', 0], ['skirt', 1], ['jacket', 0], ['shorts', 1]], 'T-shirt, jumper, jacket = oben; jeans, skirt, shorts = unten.'),
  Z('Ordne zu: do oder does?', ['do', 'does'], [['Do you', 0], ['Does she', 1], ['Do they', 0], ['Does it', 1], ['Do we', 0], ['Does he', 1]], 'I, you, we, they → do; he, she, it → does.'),
  L('___ she like blue? – Yes, she does.', ['does', 'Does'], 'Does she …?', 'Setze do oder does ein.'),
  L('___ they wear uniforms? – No, they don’t.', ['do', 'Do'], 'Do they …?', 'Setze do oder does ein.'),
  L('What colour ___ you like?', ['do'], 'What colour do you like?', 'Setze do oder does ein.'),
  L('Where ___ he buy his shoes?', ['does'], 'Where does he buy …?', 'Setze do oder does ein.'),
  L('A ___ T-shirt. (gelb)', ['yellow'], 'yellow = gelb.', 'Schreibe die Farbe.'),
  L('A pair of ___ . (Socken)', ['socks'], 'socks = Socken.', 'Schreibe das Wort.'),
  L('My ___ colour is green. (Lieblings-)', ['favourite', 'favorite'], 'favourite (britisch).', 'Schreibe das Wort.', false),
  K('Klicke alle Kleidungsstücke an.', 'I wear a *jacket* and *jeans* and *trainers* to the park with my dog', 'jacket, jeans, trainers.'),
  K('Klicke alle Farben an.', 'My bag is *black* and my shoes are *white* and my cap is *pink*', 'black, white, pink.'),
  S('Ordne die Wörter zu einer Frage.', ['Does', 'she', 'wear', 'a', 'dress', 'to', 'school'], 'Does she wear a dress to school?', true),
  S('Ordne die Wörter zu einer Frage.', ['What', 'colour', 'do', 'you', 'like'], 'What colour do you like?', true),
  H('Do you like my new red jumper? – Yes, I do. It’s nice.', 'Du hörst ein Gespräch. Welche Farbe hat der Pullover?', ['rot', 'blau', 'grün', 'gelb'], 0, 'red = rot.'),
  H('She wears a blue skirt and white socks.', 'Du hörst einen Satz. Was trägt sie?', ['einen blauen Rock und weiße Socken', 'ein blaues Kleid und eine weiße Jacke', 'eine weiße Hose', 'blaue Schuhe'], 0, 'skirt = Rock, socks = Socken.'),
  D('Do you like my jumper?', ['Do you like my jumper?'], 'Do you like my jumper? = Gefällt dir mein Pullover?'),
  D('Does he wear a uniform?', ['Does he wear a uniform?'], 'Does he wear a uniform? = Trägt er eine Uniform?')
);
t.karten.push(['shoes', 'Schuhe'], ['dress', 'Kleid'], ['jacket', 'Jacke'], ['cap', 'Kappe'], ['uniform', 'Uniform'], ['wear', 'tragen'], ['What do you wear?', 'Was trägst du?'], ['red · blue · green', 'rot · blau · grün'], ['yellow · pink · purple', 'gelb · rosa · lila'], ['black · white · grey', 'schwarz · weiß · grau']);
}
