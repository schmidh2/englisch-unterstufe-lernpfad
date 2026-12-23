{ const t = THEMEN.find(x => x.id === 'en0');
t.inhalt.push({"h":"Aussprache verstehen: Was ist im Englischen anders als im Deutschen?", html: `
  <p>Im Deutschen sprichst du fast jeden Buchstaben so, wie er geschrieben wird. Das Englische ist unregelmäßig, weil viele Wörter ihre Schreibung aus früheren Jahrhunderten behalten haben, aber die Aussprache sich geändert hat. Darum lernst du neue Wörter <b>immer</b> mit dem Klang: Sieh dir das Wort an, hör es mit 🔊, sprich es nach, schreib es auf.</p>
  <p><b>Drei Laute, die es im Deutschen nicht gibt:</b> (1) das <b>th</b>: Zungenspitze leicht zwischen die Zähne und Luft ausblasen (<i>think</i>) oder mit Stimme (<i>this</i>). (2) das <b>w</b>: Lippen rund wie bei „u“, ohne die Zähne zu berühren (<i>water</i>). (3) das lange <b>r</b>: Zunge zurückziehen, nicht rollen (<i>red</i>). Dazu kommt, dass <b>v</b> wie das deutsche „w“ klingt (<i>very</i>) und <b>w</b> wie „u“ (<i>we</i>): <i>wine</i> (Wein) und <i>vine</i> (Rebe) klingen unterschiedlich!</p>
  <p>Eine kleine Übung: Buchstabiere deinen Vor- und Nachnamen laut und frag dein Gegenüber, ob es sie schreiben kann. Wenn du es nicht verstehst, frag höflich: <i>Sorry, can you repeat that, please?</i> Lies auch den Aussprache-Spickzettel im Eltern-Bereich durch. <b>Stolpersteine:</b> (1) <i>e</i> und <i>i</i> heißen im Englischen „ie“ und „ai“, (2) <i>g</i> und <i>j</i> klingen ähnlich („dschie“ und „dschäi“), (3) <i>a</i> heißt „äi“ und <i>e</i> „ie“.</p>` });
t.pool.push(
  A('Welcher Buchstabe klingt wie „dschäi“?', ['J', 'G', 'K', 'Y'], 0, 'J = „dschäi“, G = „dschie“.'),
  A('Wie heißt Z im britischen Englisch?', ['zed', 'zee', 'set', 'zet'], 0, 'Britisch: zed. Amerikanisch: zee.'),
  A('Wie sagst du „Bis bald!“?', ['See you!', 'Thank you!', 'Excuse me!', 'Please!'], 0, 'See you! = Bis bald!'),
  A('Was sagst du, wenn du jemanden ansprechen willst?', ['Excuse me.', 'Goodbye.', 'You’re welcome.', 'Pardon?'], 0, 'Excuse me. = Entschuldigung (um etwas zu fragen).'),
  A('Wie sagst du „Gern geschehen“?', ['You’re welcome.', 'Thank you.', 'Please.', 'Sorry.'], 0, 'You’re welcome. antwortet auf Thank you.'),
  A('Welcher Laut steht am Anfang von „think“?', ['th (Zunge zwischen den Zähnen)', 's (scharfes Zischen am Gaumen)', 'f', 't'], 0, 'th wird mit der Zungenspitze zwischen den Zähnen gesprochen.'),
  Z('Ordne zu: sh oder ch?', ['sh („sch“)', 'ch („tsch“)'], [['shop', 0], ['chair', 1], ['fish', 0], ['lunch', 1], ['shoe', 0], ['cheese', 1]], 'sh = „sch“, ch = „tsch“.'),
  Z('Ordne zu: Höflichkeitswort oder Gruß?', ['Höflichkeitswort', 'Gruß'], [['please', 0], ['hello', 1], ['thanks', 0], ['hi', 1], ['sorry', 0], ['bye', 1]], 'please, thanks, sorry sind höflich; hello, hi, bye sind Grüße.'),
  L('Good ___ ! (vor dem Schlafen: Gute Nacht)', ['night', 'Night'], 'Good night. sagst du nur vor dem Schlafen.', 'Setze das fehlende Wort ein.'),
  L('Sorry? – Can you ___ that, please? (wiederholen)', ['repeat'], 'repeat = wiederholen.', 'Setze das fehlende Wort ein.'),
  L('Hello! – ___ ! (kurz: Hallo)', ['hi', 'Hi', 'hello', 'Hello'], 'Hi! und Hello! bedeuten beide Hallo.', 'Setze eine Antwort ein.'),
  K('Klicke alle Wörter an, die mit „th“ beginnen.', '*think* *this* sink *three* shop *the* sheep', 'think, this, three, the beginnen mit th.'),
  K('Klicke alle Höflichkeitswörter an.', '*Please* open the door and *thank* you *Sorry* I’m late', 'Please, thank you und Sorry sind höflich.'),
  S('Buchstabiere „name“ in der richtigen Reihenfolge.', ['N', 'A', 'M', 'E'], 'name = N-A-M-E.', true),
  S('Ordne die Wörter zu einer Bitte.', ['Can', 'you', 'repeat', 'that', 'please'], 'Can you repeat that, please?', true),
  H('P, A, U, L', 'Du hörst einen Namen buchstabiert. Wie heißt er?', ['Paul', 'Pablo', 'Paula', 'Peter'], 0, 'P-A-U-L = Paul.'),
  H('You’re welcome. See you tomorrow.', 'Du hörst zwei Sätze. Was bedeuten sie?', ['Gern geschehen. Bis morgen.', 'Danke. Bis bald.', 'Bitte. Tschüss.', 'Entschuldigung. Hallo.'], 0, 'You’re welcome = Gern geschehen. See you tomorrow = Bis morgen.'),
  D('Excuse me, how do you spell that?', ['Excuse me, how do you spell that?'], 'Excuse me, how do you spell that? = Entschuldigung, wie buchstabiert man das?'),
  D('Good night', ['Good night'], 'Good night = Gute Nacht (vor dem Schlafen).')
);
t.karten.push(['Good morning.', 'Guten Morgen.'], ['Good night.', 'Gute Nacht.'], ['capital T', 'großes T'], ['Sorry?', 'Wie bitte?'], ['Yes. · No.', 'Ja. · Nein.'], ['What’s this in English?', 'Wie heißt das auf Englisch?'], ['Hi!', 'Hallo!'], ['Bye!', 'Tschüss!'], ['Nice to meet you.', 'Schön, dich kennenzulernen.'], ['How do you spell that?', 'Wie buchstabiert man das?']);
}
