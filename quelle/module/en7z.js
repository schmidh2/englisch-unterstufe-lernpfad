{ const t = THEMEN.find(x => x.id === 'en7');
t.inhalt.push({ h: 'Hilfsverben: warum „can“ so einfach ist (und worauf du achten musst)', html: `
  <p>Das Deutsche „können“ verändert sich: <i>ich kann, du kannst, er kann, wir können</i>. Das englische <b>can</b> ist ein <b>Hilfsverb</b> und bleibt <b>immer gleich</b>: <i>I can, you can, he can, we can</i>. Es gibt auch keine Frage mit <i>do</i>: Du drehst einfach um (<i>Can you swim?</i>). Dafür muss dir klar sein: Nach <b>can</b> steht <b>nie</b> ein „to“ und das zweite Verb hat <b>nie</b> ein -s.</p>
  <p>Mit <b>can</b> drückst du mehr aus als Fähigkeit: ${V('Can I open the window?')} (Darf ich das Fenster öffnen?) ist eine höfliche Bitte oder Erlaubnis, ${V('Can you help me?')} eine Bitte. Der Unterschied zu <i>could</i> kommt später.</p>
  <p>Eine kleine Geschichte (erfunden): <i>Max is twelve. He can run very fast and he can swim, but he can’t dance. His sister Lena can play the piano and she can draw, but she can’t cook. They help each other: Lena draws a map and Max runs to the shop.</i> Frage dich selbst: Was kannst du, was kannst du (noch) nicht? Mit <i>yet</i> klingt es freundlicher: <i>I can’t swim yet.</i></p>
  <p><b>Stolpersteine:</b> (1) <i>I can swimming</i> ist falsch, nach can steht die Grundform. (2) Bei Sport gilt: <i>play</i> (Ball), <i>do</i> (Judo, Yoga), <i>go</i> (swimming). (3) <i>I like to swim</i> und <i>I like swimming</i> sind beide richtig; auf dieser Seite steht meist die -ing-Form.</p>` });
t.pool.push(
  A('Welcher Satz ist richtig?', ['Can she play the drums?', 'Does she can play the drums?', 'Can she plays the drums?', 'Is she can play the drums?'], 0, 'can: Frage ohne do, Grundform.'),
  A('Wie bittest du höflich um Hilfe?', ['Can you help me, please?', 'You help me!', 'Do you can help me, please?', 'Help me you can!'], 0, 'Can you …, please?'),
  A('Wie sagst du „Ich kann noch nicht schwimmen“?', ['I can’t swim yet.', 'I can’t swim already.', 'I not can swim yet.', 'I don’t can swim yet.'], 0, 'yet = noch (nicht).'),
  A('Welches Verb passt: „We ___ yoga on Wednesdays.“', ['do', 'play', 'go', 'have to'], 0, 'do yoga.'),
  A('Welches Verb passt: „She ___ chess every day.“', ['plays', 'does', 'goes', 'makes'], 0, 'play chess.'),
  A('Wie sagst du „Er kann gut zeichnen“?', ['He can draw well.', 'He can draws good.', 'He cans draw well.', 'He can to draw well.'], 0, 'can + Grundform; Adverb: well.'),
  A('Was bedeutet „I’m good at swimming“?', ['Ich bin gut im Schwimmen.', 'Ich schwimme jetzt.', 'Ich mag Schwimmen nicht.', 'Ich kann nicht schwimmen.'], 0, 'be good at + -ing.'),
  Z('Ordne zu: Fähigkeit oder Hobby?', ['can …', 'like …-ing'], [['I can run', 0], ['I like running', 1], ['She can sing', 0], ['She likes singing', 1], ['They can dance', 0], ['They like dancing', 1]], 'can + Grundform; like + -ing.'),
  Z('Ordne zu: Welches Instrument?', ['Saiten', 'Tasten / Schlag'], [['guitar', 0], ['piano', 1], ['violin', 0], ['drums', 1]], 'guitar, violin haben Saiten; piano hat Tasten, drums werden geschlagen.'),
  L('I ___ speak English. (kann)', ['can'], 'can.', 'Setze das fehlende Wort ein.'),
  L('She ___ play the violin. (kann nicht)', ['can’t', 'cannot'], 'can’t.', 'Setze die Verneinung ein.'),
  L('___ he swim? – Yes, he can.', ['can', 'Can'], 'Can he …?', 'Setze das fehlende Wort ein.'),
  L('We go ___ on Sundays. (cycle)', ['cycling'], 'go + -ing.', 'Schreibe das Wort mit -ing.'),
  L('I like ___ . (dance)', ['dancing'], 'e fällt weg: dancing.', 'Schreibe das Wort mit -ing.'),
  L('They ___ judo at school. (do)', ['do'], 'do judo.', 'Setze das fehlende Wort ein.'),
  K('Klicke alle Sportarten an.', 'We play *football* and *tennis* but we do *judo* and I like *chess*', 'football, tennis, judo sind Sportarten (chess ist ein Spiel).'),
  K('Klicke alle Verben an, die eine Bewegung beschreiben.', 'I can *run* and *jump* and *climb* but I can’t read in the car', 'run, jump, climb sind Bewegungen.'),
  S('Ordne die Wörter zu einem Satz.', ['He', 'can', 'run', 'but', 'he', 'can’t', 'swim'], 'He can run but he can’t swim.', true),
  S('Ordne die Wörter zu einem Satz.', ['I', 'like', 'playing', 'the', 'guitar'], 'I like playing the guitar.', true),
  H('Can you swim? – Yes, I can, but I can’t dive.', 'Du hörst ein Gespräch. Was kann die zweite Person NICHT?', ['tauchen', 'schwimmen', 'laufen', 'singen'], 0, 'can’t dive = kann nicht tauchen.'),
  H('My sister can play the piano and the violin.', 'Du hörst einen Satz. Was spielt die Schwester?', ['Klavier und Geige', 'Gitarre und Schlagzeug', 'nur Klavier', 'Flöte'], 0, 'piano = Klavier, violin = Geige.'),
  D('Can you play the guitar?', ['Can you play the guitar?'], 'Can you play the guitar? = Kannst du Gitarre spielen?'),
  D('He can’t swim yet.', ['He can’t swim yet.', 'He cannot swim yet.'], 'He can’t swim yet. = Er kann noch nicht schwimmen.')
);
t.karten.push(['dance', 'tanzen'], ['sing', 'singen'], ['cook', 'kochen'], ['ride a bike', 'Rad fahren'], ['play the piano', 'Klavier spielen'], ['play the drums', 'Schlagzeug spielen'], ['do yoga', 'Yoga machen'], ['go cycling', 'Rad fahren gehen'], ['I’m good at swimming.', 'Ich bin gut im Schwimmen.'], ['I can’t swim yet.', 'Ich kann noch nicht schwimmen.']);
}
