{ const t = THEMEN.find(x => x.id === 'en8');
t.inhalt.push({ h: 'Warum das -s? Ein Blick auf die Regel und auf das Deutsche', html: `
  <p>Im Deutschen hat <b>jede</b> Person eine eigene Endung (<i>ich spiele, du spielst, er spielt, wir spielen, ihr spielt, sie spielen</i>). Im Englischen ist fast alles gleich: <i>I play, you play, we play, they play</i> – nur <b>he / she / it</b> bekommt ein <b>-s</b>: <i>he plays</i>. Das ist eine Eigenheit, die Kinder beim Sprechen leicht vergessen, weil sie sich im Deutschen sonst nur nach dem Satzbau richten. Ein Merkspruch: <b>„Er, sie, es – das S muss mit!“</b></p>
  <p>Ein Tagesablauf (erfunden), erzählt von Lena: <i>I get up at half past six. I have a shower and I have breakfast. My dad drives me to school. Lessons start at eight. I have lunch in the canteen and then I do my homework with my friend Mia. In the evening I read a book and I go to bed at nine.</i> Und über ihren Bruder: <i>Ben gets up at seven. He has breakfast and goes to school by bike. He plays football after school and does his homework in the evening.</i> Achte auf die Verben: <i>gets, has, goes, plays, does</i>.</p>
  <p><b>Wann Present Simple?</b> Immer dann, wenn etwas <b>regelmäßig</b> geschieht (<i>every day, on Mondays, usually</i>) oder <b>immer gilt</b> (<i>The sun rises in the east</i>). <b>Stolpersteine:</b> (1) Aus <i>I go</i> wird <i>she goes</i> (nicht <s>she gos</s>). (2) <i>study → studies</i>, aber <i>play → plays</i>. (3) Im Present Simple steht <b>kein</b> <i>am / is / are</i> vor dem Verb. (4) Bei <b>have</b> sagst du <i>has</i>, sonst nichts: <i>She has a dog</i>.</p>` });
t.pool.push(
  A('Welche Form passt: „My dad ___ in an office.“', ['works', 'work', 'working', 'is work'], 0, 'he → works.'),
  A('Welche Form passt: „Lena ___ her friend after school.“', ['meets', 'meet', 'meeting', 'is meets'], 0, 'she → meets.'),
  A('Welche Form passt: „They ___ lunch at one.“', ['have', 'has', 'haves', 'having'], 0, 'they → have.'),
  A('Wie heißt „fly“ bei he / she / it?', ['flies', 'flys', 'flyes', 'fly'], 0, 'Konsonant + y → ies.'),
  A('Wie heißt „wash“ bei he / she / it?', ['washes', 'washs', 'washies', 'wash'], 0, 'Nach sh kommt -es.'),
  A('Wie sagst du „Ich gehe um zehn ins Bett“?', ['I go to bed at ten.', 'I am go to bed at ten.', 'I goes to bed at ten.', 'I going to bed at ten.'], 0, 'go to bed.'),
  A('Wie sagst du „Er hat viele Freunde“?', ['He has a lot of friends.', 'He have a lot friends.', 'He has many of friends.', 'He haves lots friends.'], 0, 'has + a lot of.'),
  Z('Ordne zu: Endet das Verb auf …?', ['+ s', '+ es', 'ies'], [['read', 0], ['go', 1], ['carry', 2], ['wash', 1], ['live', 0], ['try', 2]], 'read, live → +s; go, wash → +es; carry, try → ies.'),
  Z('Ordne zu: Gewohnheit oder jetzt?', ['jeden Tag', 'gerade jetzt'], [['every day', 0], ['now', 1], ['usually', 0], ['at the moment', 1], ['on Mondays', 0], ['look!', 1]], 'every day, usually, on Mondays → Present Simple.'),
  L('My mum ___ coffee every morning. (drink)', ['drinks'], 'she → drinks.', 'Setze die richtige Form ein.'),
  L('He ___ to school by bus. (go)', ['goes'], 'go → goes.', 'Setze die richtige Form ein.'),
  L('She ___ English at school. (teach)', ['teaches'], 'teach → teaches.', 'Setze die richtige Form ein.'),
  L('We ___ football after school. (play)', ['play'], 'we → Grundform.', 'Setze die richtige Form ein.'),
  L('It ___ at seven o’clock. (start)', ['starts'], 'it → starts.', 'Setze die richtige Form ein.'),
  L('Tom ___ his teeth twice a day. (brush)', ['brushes'], 'brush → brushes.', 'Setze die richtige Form ein.'),
  K('Klicke alle Verben mit -s oder -es an.', 'She *gets* up at seven and *brushes* her teeth and then she *has* breakfast', 'gets, brushes, has gehören zu she.'),
  K('Klicke alle Wörter an, die einen Zeitpunkt nennen.', 'I get up at *seven* and I go to school at *eight* and I get home at *four*', 'seven, eight, four sind Zeitpunkte.'),
  S('Ordne die Wörter zu einem Satz.', ['He', 'gets', 'up', 'at', 'seven', 'every', 'day'], 'He gets up at seven every day.', true),
  S('Ordne die Wörter zu einem Satz.', ['My', 'sister', 'does', 'her', 'homework', 'in', 'the', 'evening'], 'My sister does her homework in the evening.', true),
  H('Ben gets up at seven. He has breakfast and goes to school by bike.', 'Du hörst einen Satz. Wie kommt Ben zur Schule?', ['mit dem Fahrrad', 'mit dem Bus', 'zu Fuß', 'mit dem Auto'], 0, 'by bike = mit dem Fahrrad.'),
  H('We have lunch at one and then we do our homework.', 'Du hörst einen Satz. Was machen sie nach dem Mittagessen?', ['Hausübung', 'schlafen', 'fernsehen', 'einkaufen'], 0, 'homework = Hausübung.'),
  D('He goes to school by bus.', ['He goes to school by bus.'], 'He goes to school by bus. = Er fährt mit dem Bus zur Schule.'),
  D('She has breakfast at seven.', ['She has breakfast at seven.'], 'She has breakfast at seven. = Sie frühstückt um sieben.')
);
t.karten.push(['have a shower', 'duschen'], ['brush your teeth', 'sich die Zähne putzen'], ['go to bed', 'ins Bett gehen'], ['have lunch', 'zu Mittag essen'], ['every day', 'jeden Tag'], ['on Mondays', 'montags'], ['by bus · by bike', 'mit dem Bus · mit dem Rad'], ['He gets up at seven.', 'Er steht um sieben auf.'], ['She does her homework.', 'Sie macht ihre Hausübung.'], ['It starts at eight.', 'Es beginnt um acht.']);
}
