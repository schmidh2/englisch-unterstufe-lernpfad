{ const t = THEMEN.find(x => x.id === 'en17');
t.inhalt.push({ h: 'Zukunft ausdrücken: going to, Present Progressive und mehr', html: `
  <p>Das Deutsche braucht für die Zukunft oft nur die Gegenwart: „Morgen gehe ich ins Kino.“ Das Englische hat mehrere Möglichkeiten. <b>be going to</b> benutzt du, wenn du <b>schon einen Plan oder eine Absicht</b> hast: <i>I’m going to buy a new bike.</i> Auch wenn du aufgrund von Anzeichen etwas voraussiehst: <i>Look at the sky! It’s going to rain.</i> Das <b>Present Progressive</b> passt bei einem festen Termin: <i>I’m meeting Tim at five.</i> Das <b>will-Futur</b> lernst du später für spontane Entscheidungen und Vorhersagen.</p>
  <p>Eine E-Mail an einen Brieffreund (erfunden): <i>Hi Sam! Thanks for your email. At the weekend I’m going to visit my grandparents in Graz. My cousin is going to come too, so we’re going to play games and go swimming. On Sunday my mum is going to cook a big lunch. What are you going to do? Are you going to see your friends? Write soon! Best wishes, Lena</i></p>
  <p><b>Die Wortstellung</b> ist immer: <b>Person + am / is / are + (not) + going to + Grundform</b>. Die Frage dreht <i>am / is / are</i> um: <i>Are you going to come?</i>, mit Fragewort: <i>What are you going to eat?</i> Die Verneinung: <i>I’m not going to … / She isn’t going to …</i>.</p>
  <p><b>Stolpersteine:</b> (1) <i>I going to</i> – das <i>am</i> darf nicht fehlen. (2) <i>She is going to goes</i> ist falsch: nach <i>to</i> steht die Grundform. (3) <i>going to go</i> darf man zu <i>going to</i> verkürzen: <i>I’m going to the cinema.</i> (4) <i>tomorrow, next week, in two days</i> zeigen die Zukunft, <i>last week, yesterday, ago</i> die Vergangenheit.</p>` });
t.pool.push(
  A('Wie sagst du „Es wird gleich regnen“ (du siehst dunkle Wolken)?', ['It’s going to rain.', 'It goes to rain.', 'It going to rain.', 'It is go to rain.'], 0, 'going to + Grundform.'),
  A('Wie sagst du „Ich werde morgen Pizza essen“?', ['I’m going to eat pizza tomorrow.', 'I going to eat pizza tomorrow.', 'I am going eating pizza tomorrow.', 'I’m go to eat pizza tomorrow.'], 0, 'am going to + Grundform.'),
  A('Wie fragst du „Was wirst du essen?“', ['What are you going to eat?', 'What you are going to eat?', 'What do you going to eat?', 'What are you going eat?'], 0, 'Fragewort + are + you + going to + Grundform.'),
  A('Wie antwortest du auf „Are you going to swim?“ (ja)', ['Yes, I am.', 'Yes, I’m going.', 'Yes, I do.', 'Yes, I will.'], 0, 'Kurzantwort mit am.'),
  A('Wie sagst du „Er wird nicht kommen“?', ['He isn’t going to come.', 'He doesn’t going to come.', 'He not going to come.', 'He isn’t go to come.'], 0, 'isn’t going to.'),
  A('Welches Wort bedeutet „nächsten Monat“?', ['next month', 'last month', 'this month', 'each month'], 0, 'next month.'),
  A('Welches Wort bedeutet „in drei Tagen“?', ['in three days', 'three days ago', 'for three days', 'three days last'], 0, 'in + Zeit = in (zukünftig).'),
  A('Was ist richtig?', ['I’m going to the cinema.', 'I going the cinema.', 'I’m go the cinema.', 'I’m going at the cinema.'], 0, 'going to (Ort).'),
  Z('Ordne zu: Plan oder Vergangenheit?', ['Plan / Zukunft', 'Vergangenheit'], [['I’m going to swim.', 0], ['I swam.', 1], ['She’s going to read.', 0], ['She read.', 1], ['We’re going to visit.', 0], ['We visited.', 1]], 'going to = Plan.'),
  Z('Ordne zu: Welche Form von be?', ['am', 'is', 'are'], [['I', 0], ['he', 1], ['we', 2], ['they', 2], ['it', 1], ['she', 1]], 'I am, he/she/it is, we/they are.'),
  L('I’m ___ to meet my friend at five.', ['going'], 'going to.', 'Setze das fehlende Wort ein.'),
  L('We ___ going to play tennis. (nicht)', ['aren’t', 'are not'], 'aren’t going to.', 'Setze die Verneinung ein.'),
  L('___ you going to come? – Yes, I am.', ['are', 'Are'], 'Are you going to …?', 'Setze die richtige Form von „be“ ein.'),
  L('She is going to ___ a letter. (write)', ['write'], 'Nach going to Grundform.', 'Schreibe das Verb in der Grundform.'),
  L('He’s going to ___ at home. (stay)', ['stay'], 'Nach going to Grundform.', 'Schreibe das Verb in der Grundform.'),
  L('What are they going to ___ ? (do)', ['do'], 'Nach going to Grundform.', 'Schreibe das Verb in der Grundform.'),
  K('Klicke alle Wörter an, die Zukunft anzeigen.', 'We are going to swim *tomorrow* and *next* week and *in* two days', 'tomorrow, next, in.'),
  K('Klicke alle Formen von „be“ an.', 'I *am* going to swim and she *is* going to read and they *are* going to play', 'am, is, are.'),
  S('Ordne die Wörter zu einem Satz.', ['She', 'is', 'going', 'to', 'play', 'football', 'tomorrow'], 'She is going to play football tomorrow.', true),
  S('Ordne die Wörter zu einer Frage.', ['Are', 'you', 'going', 'to', 'visit', 'your', 'grandma'], 'Are you going to visit your grandma?', true),
  H('Look at the sky! It’s going to rain.', 'Du hörst einen Satz. Was passiert gleich?', ['Es regnet gleich.', 'Es schneit.', 'Die Sonne scheint.', 'Es ist neblig.'], 0, 'going to rain = wird regnen.'),
  H('At the weekend I’m going to visit my grandparents and we’re going to cook together.', 'Du hörst einen Satz. Was haben sie vor?', ['die Großeltern besuchen und zusammen kochen', 'ins Schwimmbad gehen und dort ein Eis essen', 'ins Kino gehen', 'zu Hause bleiben'], 0, 'visit my grandparents + cook together.'),
  D('I’m going to buy a new bike.', ['I’m going to buy a new bike.', 'I am going to buy a new bike.'], 'I’m going to buy a new bike. = Ich werde ein neues Fahrrad kaufen.'),
  D('What are you going to do tomorrow?', ['What are you going to do tomorrow?'], 'What are you going to do tomorrow? = Was wirst du morgen tun?')
);
t.karten.push(['It’s going to rain.', 'Es wird regnen.'], ['I’m going to buy a bike.', 'Ich werde ein Fahrrad kaufen.'], ['We’re going to play games.', 'Wir werden spielen.'], ['She isn’t going to come.', 'Sie wird nicht kommen.'], ['next month', 'nächsten Monat'], ['at the weekend', 'am Wochenende'], ['in the holidays', 'in den Ferien'], ['plan', 'Plan'], ['Write soon!', 'Schreib bald!'], ['Best wishes', 'Alles Gute (Briefschluss)']);
}
