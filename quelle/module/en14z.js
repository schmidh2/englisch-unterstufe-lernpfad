{ const t = THEMEN.find(x => x.id === 'en14');
t.inhalt.push({ h: 'Datum, Geburtstag und die Vergangenheit von „be“ – ausführlich', html: `
  <p><b>Schreiben und Sprechen des Datums:</b> Im britischen Englisch schreibst du <i>14 March</i> oder <i>14th March</i> (Tag zuerst, wie im Deutschen: 14.3.). Im amerikanischen Englisch steht der Monat zuerst (<i>3/14</i>), deshalb ist <b>4/5</b> in den USA der 5. April und in Großbritannien der 4. Mai! Beim Sprechen sagst du die <b>Ordnungszahl</b>: <i>the fourteenth of March</i> oder <i>March the fourteenth</i>.</p>
  <p><b>Ein Geburtstagseintrag (erfunden):</b> <i>My birthday is on the 21st of June. It’s in summer, so we usually have a party in the garden. Last year there were twelve children and we played games. My cake was blue, because blue is my favourite colour. My best friend wasn’t there, because she was ill. I was a bit sad, but she came the next day with a present.</i> Hier siehst du <i>was</i> und <i>were</i> in Aussage und Verneinung (<i>was, wasn’t, were</i>).</p>
  <p><b>Was und were verstehen:</b> Im Deutschen ändert sich „ich bin“ zu „ich war“. Im Englischen genauso: <i>am / is → was</i>, <i>are → were</i>. Frage und Verneinung bildest du <b>ohne do</b>, genau wie bei be in der Gegenwart: <i>Was she there? She wasn’t there. Were you late? No, we weren’t.</i> Zeitwörter für die Vergangenheit: <i>yesterday, last night, last week, last year, two days ago, in 2024</i>.</p>
  <p><b>Stolpersteine:</b> (1) <i>I am born</i> ist falsch, es heißt <i>I was born in 2014</i>. (2) <i>in the summer</i> meint einen bestimmten Sommer, <i>in summer</i> den Sommer allgemein. (3) <i>on Monday morning</i> (on, weil es der Tag ist), aber <i>in the morning</i>. (4) Ordnungszahlen: <i>twelfth</i> (12.), <i>twentieth</i> (20.), <i>twenty-first</i> (21.).</p>` });
t.pool.push(
  A('Wie sagst du „Ich wurde im Mai geboren“?', ['I was born in May.', 'I am born in May.', 'I were born in May.', 'I born in May.'], 0, 'I was born.'),
  A('Wie sagst du „Am Samstagabend“?', ['on Saturday evening', 'in Saturday evening', 'at Saturday evening', 'on the Saturday evening'], 0, 'on + Tag + Tageszeit.'),
  A('Wie sagst du „am Wochenende“ (britisch)?', ['at the weekend', 'in the weekend', 'on the weekend', 'by the weekend'], 0, 'britisch: at the weekend.'),
  A('Wie sagst du „im Jahr 2024“?', ['in 2024', 'on 2024', 'at 2024', 'by 2024'], 0, 'Jahre: in.'),
  A('Was bedeutet „last year“?', ['letztes Jahr', 'nächstes Jahr', 'dieses Jahr', 'jedes Jahr'], 0, 'last = letzte(r).'),
  A('Was bedeutet „two days ago“?', ['vor zwei Tagen', 'in zwei Tagen', 'zwei Tage lang', 'jeden zweiten Tag'], 0, 'ago = vor (zeitlich).'),
  A('Wie heißt „12.“ als Ordnungszahl?', ['twelfth', 'twelveth', 'tenth two', 'twelve-th'], 0, 'twelfth.'),
  A('Wie heißt „20.“ als Ordnungszahl?', ['twentieth', 'twentyth', 'twenty-th', 'twentith'], 0, 'twentieth.'),
  Z('Ordne zu: Welcher Monat?', ['Frühling / Sommer', 'Herbst / Winter'], [['April', 0], ['October', 1], ['June', 0], ['December', 1], ['July', 0], ['January', 1]], 'Auf der Nordhalbkugel (Österreich).'),
  Z('Ordne zu: Gegenwart oder Vergangenheit?', ['Gegenwart', 'Vergangenheit'], [['am', 0], ['was', 1], ['are', 0], ['were', 1], ['is', 0], ['wasn’t', 1]], 'am/are/is = Gegenwart; was/were = Vergangenheit.'),
  L('My birthday is ___ July. (im)', ['in'], 'Monat: in.', 'Setze on, in oder at ein.'),
  L('The party is ___ Saturday. (am)', ['on'], 'Wochentag: on.', 'Setze on, in oder at ein.'),
  L('The film starts ___ eight o’clock. (um)', ['at'], 'Uhrzeit: at.', 'Setze on, in oder at ein.'),
  L('I ___ at school yesterday. (war)', ['was'], 'I → was.', 'Setze was oder were ein.'),
  L('They ___ at home last night. (waren)', ['were'], 'they → were.', 'Setze was oder were ein.'),
  L('___ you ill last week? – No, I wasn’t.', ['were', 'Were'], 'Were you …?', 'Setze was oder were ein.'),
  L('The 3rd = the ___', ['third'], '3rd = third.', 'Schreibe die Ordnungszahl.'),
  K('Klicke alle Wörter an, die auf die Vergangenheit zeigen.', 'We were at home *yesterday* and *last* *week* we were in Salzburg and today we are in Vienna', 'yesterday und last week.'),
  K('Klicke alle Monate an.', 'My birthday is in *May* and my sister’s is in *October* but Sunday is a day', 'May und October sind Monate.'),
  S('Ordne die Wörter zu einem Satz.', ['My', 'birthday', 'is', 'on', 'the', 'fifth', 'of', 'June'], 'My birthday is on the fifth of June.', true),
  S('Ordne die Wörter zu einer Frage.', ['Were', 'you', 'at', 'the', 'party', 'last', 'night'], 'Were you at the party last night?', true),
  H('My birthday is on the second of April.', 'Du hörst einen Satz. Wann hat die Person Geburtstag?', ['am 2. April', 'am 12. April', 'am 2. August', 'am 20. April'], 0, 'second of April = 2. April.'),
  H('We weren’t at home yesterday. We were at the cinema.', 'Du hörst zwei Sätze. Wo waren sie gestern?', ['im Kino', 'zu Hause', 'in der Schule', 'im Park'], 0, 'at the cinema = im Kino.'),
  D('My birthday is on the first of May.', ['My birthday is on the first of May.', 'My birthday is on 1 May.'], 'My birthday is on the first of May. = Mein Geburtstag ist am 1. Mai.'),
  D('We were at the beach.', ['We were at the beach.'], 'We were at the beach. = Wir waren am Strand.')
);
t.karten.push(['February', 'Februar'], ['June', 'Juni'], ['July', 'Juli'], ['August', 'August'], ['September', 'September'], ['November', 'November'], ['December', 'Dezember'], ['the first of May', 'der 1. Mai'], ['I was born in 2014.', 'Ich wurde 2014 geboren.'], ['at the weekend', 'am Wochenende']);
}
