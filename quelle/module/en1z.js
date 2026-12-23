{ const t = THEMEN.find(x => x.id === 'en1');
t.inhalt.push({"h":"be genauer: Warum steht das Pronomen immer dabei?", html: `
  <p>Im Deutschen erkennst du an der Verbform, wer gemeint ist: „Bin“ passt nur zu „ich“, „bist“ nur zu „du“. Im Englischen sind die Formen ähnlicher (<i>are</i> passt zu you, we, they), deshalb ist das <b>Pronomen Pflicht</b>: <i>I am, you are, he is</i>. Du kannst es nicht weglassen.</p>
  <p><b>Ein kleiner Dialog</b> (erfunden): <i>– Hello! I’m Lena. What’s your name? – Hi, Lena. I’m Max. Nice to meet you. – Nice to meet you too. Where are you from? – I’m from Austria. And you? – I’m from Germany, but my mum is from Italy. – Cool! Are you in class 1B? – No, I’m not. I’m in 1A.</i> Wenn du den Dialog laut mit einer Freundin oder einem Freund liest, übst du Vorstellen, Fragen und Kurzantworten zugleich.</p>
  <p><b>Wann Kurzform, wann Langform?</b> Im Sprechen und in E-Mails verwendest du meist die Kurzform (<i>I’m, he’s, we’re</i>). Die Langform brauchst du zur Betonung (<i>I am not!</i>) und in Kurzantworten (<i>Yes, I am.</i>). Das Apostroph (’) ersetzt die weggelassenen Buchstaben und darf in der Schule nicht fehlen. <b>Stolpersteine:</b> (1) <i>He’s</i> kann <i>he is</i> und <i>he has</i> bedeuten. (2) <i>It’s</i> (it is) und <i>its</i> (sein/ihr) sind verschieden. (3) <i>Are you Austrian?</i>: Nationalitäten schreibst du groß.</p>` });
t.pool.push(
  A('Welche Form passt: „They ___ in the garden.“', ['are', 'is', 'am', 'be'], 0, 'they → are.'),
  A('Welche Form passt: „It ___ a book.“', ['is', 'are', 'am', 'be'], 0, 'it → is.'),
  A('Wie sagst du „Ich bin nicht aus Linz“?', ['I’m not from Linz.', 'I not am from Linz.', 'I amn’t from Linz.', 'I don’t from Linz.'], 0, 'I am not / I’m not.'),
  A('Wie fragst du „Woher kommt sie?“', ['Where is she from?', 'Where she is from?', 'Where does she from?', 'From where she?'], 0, 'Fragewort + be + Person.'),
  A('Wie antwortest du auf „Are you tired?“ (ja)', ['Yes, I am.', 'Yes, I’m.', 'Yes, I do.', 'Yes, I are.'], 0, 'Kurzantwort nur in der Langform: Yes, I am.'),
  A('Was sagst du am Nachmittag zur Begrüßung?', ['Good afternoon.', 'Good morning.', 'Good night.', 'Good bye.'], 0, 'Good afternoon = am Nachmittag.'),
  A('Wie stellst du dich vor?', ['My name is Eva.', 'I am name Eva.', 'Me name Eva.', 'I name is Eva.'], 0, 'My name is … / I’m …'),
  Z('Ordne zu: Wer ist gemeint?', ['one person', 'more people'], [['he', 0], ['they', 1], ['she', 0], ['we', 1], ['it', 0], ['you (Mehrzahl)', 1]], 'he, she, it = eine Person; they, we = mehrere.'),
  Z('Ordne zu: Langform oder Kurzform?', ['Langform', 'Kurzform'], [['I am', 0], ['I’m', 1], ['he is', 0], ['he’s', 1], ['they are', 0], ['they’re', 1]], 'I am = I’m, he is = he’s, they are = they’re.'),
  L('He ___ from Germany.', ['is', '’s'], 'he → is.', 'Setze die richtige Form von „be“ ein.'),
  L('I ___ not from Italy.', ['am', '’m'], 'I am not.', 'Setze die richtige Form von „be“ ein.'),
  L('___ they at school? – No, they aren’t.', ['are', 'Are'], 'Frage: Are they …?', 'Setze die richtige Form von „be“ ein.'),
  L('My name ___ Anna.', ['is'], 'name → is.', 'Setze die richtige Form von „be“ ein.'),
  LX('Schreibe die Kurzform von „they are“: ___', ['they’re'], 'they are = they’re.', 'Schreibe die Kurzform (mit Apostroph).'),
  K('Klicke alle Pronomen an.', '*I* am happy and *you* are late but *he* is at home and *we* are here', 'I, you, he, we sind Pronomen.'),
  K('Klicke alle Begrüßungen an.', '*Hello* Tom and *Hi* Mia but Goodbye is *Bye*', 'Hello und Hi sind Begrüßungen (Bye ist ein Abschied; hier nicht markiert).'),
  S('Ordne die Wörter zu einer Frage.', ['Is', 'she', 'your', 'friend'], 'Is she your friend?', true),
  S('Ordne die Wörter zu einem Satz.', ['We', 'are', 'from', 'Vienna'], 'We are from Vienna.', true),
  H('Hello! I’m Anna. I’m from Salzburg.', 'Du hörst eine Vorstellung. Woher kommt Anna?', ['aus Salzburg', 'aus Wien', 'aus Graz', 'aus Linz'], 0, 'Salzburg.'),
  H('Is he your brother? – No, he isn’t. He’s my cousin.', 'Du hörst ein Gespräch. Wer ist er?', ['der Cousin', 'der Bruder', 'der Onkel', 'der Freund'], 0, 'cousin = Cousin.'),
  D('Where are you from?', ['Where are you from?', 'Where’re you from?'], 'Where are you from? = Woher kommst du?'),
  D('I’m not tired.', ['I’m not tired.', 'I am not tired.'], 'I’m not tired. = Ich bin nicht müde.')
);
t.karten.push(['Good evening.', 'Guten Abend.'], ['He’s from Germany.', 'Er kommt aus Deutschland.'], ['They aren’t at home.', 'Sie sind nicht zu Hause.'], ['Is she your friend?', 'Ist sie deine Freundin?'], ['Yes, she is.', 'Ja, ist sie.'],
  ['I’m not tired.', 'Ich bin nicht müde.'], ['We’re from Vienna.', 'Wir kommen aus Wien.'], ['Austrian', 'österreichisch, Österreicher/in'], ['German', 'deutsch, Deutsche/r'], ['at home', 'zu Hause']);
}
