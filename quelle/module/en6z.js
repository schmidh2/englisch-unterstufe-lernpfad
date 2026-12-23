{ const t = THEMEN.find(x => x.id === 'en6');
t.inhalt.push({ h: 'Warum „sein“ und nicht „haben“? Der Vergleich mit dem Deutschen', html: `
  <p>Im Deutschen sagen wir „Ich <b>habe</b> Hunger, Durst, Angst, Recht, Glück“. Im Englischen beschreibst du diese Zustände mit <b>be</b> und einem Eigenschaftswort: <i>I’m hungry, I’m thirsty, I’m scared, I’m right, I’m lucky</i>. Die Idee dahinter: Im Englischen <b>bist</b> du in einem Zustand, du „besitzt“ ihn nicht. Das Gleiche gilt für das Alter (<i>I’m twelve</i>) und für Temperatur (<i>I’m cold</i>, <i>I’m hot</i>).</p>
  <p>Eine kleine Szene (erfunden): <i>Anna comes home from school. – Hi, Mum! I’m tired and I’m really hungry. – Are you thirsty too? – Yes, I am. – Here is some juice. Are you happy with your test? – No, I’m not. I’m a bit sad.</i> Lies den Text laut mit 🔊 und achte darauf, wie oft <i>I’m</i> vorkommt.</p>
  <p><b>Stolpersteine:</b> (1) <i>I am cold</i> heißt „Mir ist kalt“, <i>It is cold</i> heißt „Es ist kalt (draußen)“. (2) Wochentage und Monate schreibst du <b>groß</b>, im Deutschen sind sie es auch, bei den englischen Wörtern vergisst man es aber leicht. (3) Das Wort <b>bored</b> (gelangweilt) und <b>boring</b> (langweilig) sind verschieden: <i>I’m bored</i> – <i>The film is boring</i>.</p>` });
t.pool.push(
  A('Wie sagst du „Ich habe Angst“?', ['I’m scared.', 'I have scared.', 'I have fear.', 'I am fear.'], 0, 'Zustand mit be: I’m scared.'),
  A('Wie sagst du „Es ist kalt“ (draußen)?', ['It’s cold.', 'I have cold.', 'Is cold.', 'It has cold.'], 0, 'It’s cold.'),
  A('Was passt: „The film is ___ .“ (langweilig)', ['boring', 'bored', 'bore', 'bores'], 0, 'boring = langweilig, bored = gelangweilt.'),
  A('Was passt: „I’m ___ because the film is boring.“', ['bored', 'boring', 'bore', 'boredom'], 0, 'bored = gelangweilt.'),
  A('Wie sagst du „Am Donnerstag“?', ['on Thursday', 'in Thursday', 'at Thursday', 'Thursday on'], 0, 'on + Tag.'),
  A('Wie sagst du „am Abend“?', ['in the evening', 'at the evening', 'on the evening', 'by evening'], 0, 'in the evening.'),
  A('Wie fragst du „Warum bist du traurig?“', ['Why are you sad?', 'Why you are sad?', 'Why do you sad?', 'How you are sad?'], 0, 'Why + be + Person.'),
  Z('Ordne zu: Positiv oder negativ?', ['positives Gefühl', 'negatives Gefühl'], [['happy', 0], ['sad', 1], ['excited', 0], ['angry', 1], ['great', 0], ['scared', 1]], 'happy, excited, great sind positiv.'),
  Z('Ordne zu: Vor- oder Nachmittag?', ['Vormittag', 'Nachmittag / Abend'], [['in the morning', 0], ['in the afternoon', 1], ['breakfast', 0], ['dinner', 1], ['at nine a.m.', 0], ['at six p.m.', 1]], 'morning = Vormittag, afternoon/evening = später.'),
  L('I’m ___ . I want to sleep. (müde)', ['tired'], 'tired = müde.', 'Setze das passende Gefühl ein.'),
  L('We aren’t ___ . We’re happy! (traurig)', ['sad'], 'sad = traurig.', 'Setze das passende Gefühl ein.'),
  L('He ___ angry. (nicht)', ['isn’t', 'is not'], 'He isn’t angry.', 'Setze die Verneinung ein.'),
  L('___ she hungry? – Yes, she is.', ['is', 'Is'], 'Frage: Is she …?', 'Setze die richtige Form von „be“ ein.'),
  L('The day after Monday is ___ .', ['Tuesday'], 'Tuesday.', 'Schreibe den Wochentag.'),
  L('The day before Friday is ___ .', ['Thursday'], 'Thursday.', 'Schreibe den Wochentag.'),
  K('Klicke alle Wochentage an.', 'On *Monday* and *Friday* I am at school but on *Sunday* I am at home in May', 'Monday, Friday, Sunday sind Wochentage.'),
  K('Klicke alle Zeitangaben an.', 'I do my homework in the *afternoon* and I read at *night* and I get up in the *morning*', 'afternoon, night, morning sind Tageszeiten.'),
  S('Ordne die Wörter zu einem Satz.', ['I', 'am', 'not', 'angry', 'but', 'she', 'is', 'sad'], 'I am not angry but she is sad.', true),
  S('Ordne die Wörter zu einer Frage.', ['Are', 'you', 'happy', 'today'], 'Are you happy today?', true),
  H('I’m cold and I’m hungry. Can I have some soup?', 'Du hörst zwei Sätze. Was braucht die Person?', ['etwas Warmes zum Essen', 'ein kaltes Getränk', 'ein Bett', 'einen Mantel'], 0, 'cold = kalt, hungry = hungrig, soup = Suppe.'),
  H('We’re excited! It’s Friday and we’re going to the cinema.', 'Du hörst einen Satz. Wie fühlen sich die Kinder?', ['aufgeregt', 'müde', 'traurig', 'wütend'], 0, 'excited = aufgeregt.'),
  D('Are you tired today?', ['Are you tired today?'], 'Are you tired today? = Bist du heute müde?'),
  D('I’m hungry and thirsty.', ['I’m hungry and thirsty.', 'I am hungry and thirsty.'], 'hungry = hungrig, thirsty = durstig.')
);
t.karten.push(['excited', 'aufgeregt'], ['ill', 'krank'], ['hot', 'heiß'], ['great', 'toll'], ['Tuesday', 'Dienstag'], ['Thursday', 'Donnerstag'], ['Friday', 'Freitag'], ['Sunday', 'Sonntag'], ['in the evening', 'am Abend'], ['today · tomorrow · yesterday', 'heute · morgen · gestern']);
}
