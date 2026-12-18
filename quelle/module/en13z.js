{ const t = THEMEN.find(x => x.id === 'en13');
t.inhalt.push({ h: 'Die zwei Gegenwarten: Present Simple oder Present Progressive?', html: `
  <p>Im Deutschen reicht „Ich lese“ für beides: „Ich lese jeden Tag eine Stunde“ und „Ich lese gerade“. Im Englischen musst du dich entscheiden. <b>Present Simple</b> sagt: „So ist es immer / so mache ich es regelmäßig.“ <b>Present Progressive</b> sagt: „Genau jetzt passiert es, es läuft noch.“ Stell dir ein Foto (Progressive: ein Moment) und einen Film der Woche (Simple: wiederholte Szenen) vor.</p>
  <p>Zwei Telefonate (erfunden): <i>– Hi, Mia. What are you doing? – I’m doing my homework. And you? – I’m watching a film with my brother. – Do you watch films every evening? – No, I usually read a book. Tonight is special, because it’s Friday.</i> Die Frage <b>What are you doing?</b> fragt immer nach dem Moment, <b>What do you do?</b> nach dem Beruf oder der Gewohnheit.</p>
  <p><b>Die Uhrzeit:</b> Im Englischen gibt es zwei Zählweisen: Du sagst entweder „Minuten + <b>past</b> / <b>to</b> + Stunde“ (<i>ten past six, twenty to seven</i>) oder die Ziffern (<i>six ten, six forty</i>). Bei „halb“ denkst du: <i>half past</i> = „halb nach“, die Stunde davor steht also <b>vorne</b>: 6:30 ist <i>half past six</i>. Fürs Amtliche und Digitale: <i>a.m.</i> (vormittags) und <i>p.m.</i> (nachmittags): <i>7 a.m.</i>, <i>7 p.m.</i></p>
  <p><b>Stolpersteine:</b> (1) <i>I am playing every day</i> ist falsch (Gewohnheit → Simple). (2) <i>I like</i>, <i>I want</i>, <i>I know</i> nie mit -ing. (3) Das Verb <b>have</b>: <i>I’m having lunch</i> (essen) ist richtig, <i>I’m having a dog</i> ist falsch. (4) Die Frage <i>What time is it?</i> hat <b>kein</b> do.</p>` });
t.pool.push(
  A('Welche Form passt: „Look! The dog ___ in the garden.“', ['is running', 'runs', 'run', 'running'], 0, 'Look! → Progressive.'),
  A('Welche Form passt: „I ___ TV every evening.“', ['watch', 'am watching', 'watching', 'watches'], 0, 'every evening → Present Simple.'),
  A('Welche Form passt: „She ___ a book at the moment.“', ['is reading', 'reads', 'read', 'reading'], 0, 'at the moment → Progressive.'),
  A('Wie sagst du „Es ist zehn nach sechs“?', ['It’s ten past six.', 'It’s ten to six.', 'It’s six past ten.', 'It’s ten six.'], 0, 'ten past six = 6:10.'),
  A('Wie sagst du 6:50?', ['ten to seven', 'ten past six', 'fifty past six', 'six to ten'], 0, 'ten to seven = 6:50.'),
  A('Wie heißt „sit“ mit -ing?', ['sitting', 'siting', 'sitiing', 'sittting'], 0, 'Kurzer Vokal + ein Konsonant: doppelt.'),
  A('Wie heißt „dance“ mit -ing?', ['dancing', 'danceing', 'dancting', 'dancng'], 0, 'e fällt weg.'),
  A('Welcher Satz ist richtig?', ['I want an ice cream.', 'I’m wanting an ice cream.', 'I am want an ice cream.', 'I wanting an ice cream.'], 0, 'want steht nicht im Progressive.'),
  Z('Ordne zu: Present Simple oder Progressive?', ['Simple', 'Progressive'], [['every day', 0], ['now', 1], ['usually', 0], ['at the moment', 1], ['always', 0], ['today (jetzt gerade)', 1]], 'Gewohnheit → Simple; jetzt → Progressive.'),
  Z('Ordne zu: vor oder nach der halben Stunde?', ['past', 'to'], [['ten past eight', 0], ['ten to nine', 1], ['quarter past two', 0], ['quarter to three', 1], ['five past one', 0], ['five to two', 1]], 'past = nach, to = vor.'),
  L('It’s five ___ eight. (8:05)', ['past'], 'past = nach.', 'Setze past oder to ein.'),
  L('It’s twenty ___ eight. (7:40)', ['to'], 'to = vor.', 'Setze past oder to ein.'),
  L('We ___ having lunch now. (be)', ['are', '’re'], 'we → are.', 'Setze die richtige Form von „be“ ein.'),
  L('He is ___ his bike. (ride)', ['riding'], 'e fällt weg: riding.', 'Setze die richtige Form ein.'),
  L('They are ___ football. (play)', ['playing'], 'play + ing.', 'Setze die richtige Form ein.'),
  L('What time ___ it? – It’s noon.', ['is'], 'What time is it?', 'Setze die richtige Form von „be“ ein.'),
  K('Klicke alle Wörter an, die eine Uhrzeit angeben.', 'It’s *quarter* *past* *eight* and school starts at *half* *past* *eight*', 'quarter past eight und half past eight sind Uhrzeiten.'),
  K('Klicke alle Verben an, die NICHT mit -ing stehen.', 'I *like* pizza and I *want* a cake and I *know* her but I am eating', 'like, want, know stehen nicht im Progressive.'),
  S('Ordne die Wörter zu einem Satz.', ['It’s', 'half', 'past', 'seven', 'in', 'the', 'morning'], 'It’s half past seven in the morning.', true),
  S('Ordne die Wörter zu einer Frage.', ['What', 'is', 'your', 'brother', 'doing', 'now'], 'What is your brother doing now?', true),
  H('What are you doing? – I’m cooking dinner.', 'Du hörst ein Gespräch. Was macht die Person gerade?', ['kocht das Abendessen', 'liest ein Buch', 'schaut fern', 'schläft'], 0, 'cooking dinner = kocht das Abendessen.'),
  H('The bus leaves at ten to eight.', 'Du hörst einen Satz. Wann fährt der Bus ab?', ['7:50', '8:10', '8:50', '7:10'], 0, 'ten to eight = 7:50.'),
  D('What time is it?', ['What time is it?', 'What’s the time?'], 'What time is it? = Wie spät ist es?'),
  D('They are playing in the park.', ['They are playing in the park.', 'They’re playing in the park.'], 'They’re playing in the park. = Sie spielen gerade im Park.')
);
t.karten.push(['noon', 'Mittag'], ['midnight', 'Mitternacht'], ['a.m. · p.m.', 'vormittags · nachmittags'], ['What time is it?', 'Wie spät ist es?'], ['five past six', 'fünf nach sechs'], ['twenty to seven', 'zwanzig vor sieben'], ['I’m having lunch.', 'Ich esse gerade zu Mittag.'], ['He isn’t listening.', 'Er hört gerade nicht zu.'], ['What do you do?', 'Was machst du (beruflich / gewöhnlich)?'], ['Are you listening?', 'Hörst du gerade zu?']);
}
