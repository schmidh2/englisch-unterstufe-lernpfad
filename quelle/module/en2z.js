{ const t = THEMEN.find(x => x.id === 'en2');
t.inhalt.push({"h":"Zahlen im Alltag: so hörst du sie wirklich", html: `
  <p>Zahlen begegnen dir ständig: im Bus (<i>Line fifty-two</i>), bei der Adresse (<i>Baker Street twenty-one</i>), beim Alter und bei Telefonnummern. Eine Tabelle zum Entdecken: 13 (<i>thirteen</i>) und 30 (<i>thirty</i>) klingen fast gleich. Der Unterschied: bei <b>-teen</b> wird die <b>zweite</b> Silbe betont und das <i>t</i> am Ende hörst du deutlich; bei <b>-ty</b> wird die <b>erste</b> betont. Sprich „thirTEEN, fourTEEN, fifTEEN“ und „THIRty, FORty, FIFty“ im Wechsel.</p>
  <p><b>Der Zahlenstrahl im Kopf:</b> 1 – 12 sind eigene Wörter, ab 13 bildet das Englische mit <b>-teen</b>: thirteen, fourteen … nineteen. Die Zehner enden auf <b>-ty</b>: twenty, thirty, forty … ninety. Dazwischen steht der Bindestrich: <i>twenty-one, thirty-two</i>. Kleine Merkhilfe für die Schreibung: <b>fi</b>fteen / <b>fi</b>fty (nicht fiveteen), <b>eigh</b>teen / <b>eigh</b>ty, <b>for</b>ty (nicht <s>fourty</s>), aber four<b>teen</b>.</p>
  <p><b>Alter erzählen:</b> <i>My brother is nine. My sister is fifteen. My mum is forty-three. How old is your granny?</i> Wenn du ein Alter schätzen willst, sagst du <i>She is about thirty.</i> Und noch ein kleiner Stolperstein: Eine <b>Million</b> heißt <i>a million</i>, eine <b>Milliarde</b> heißt <i>a billion</i> (tausend Millionen).</p>` });
t.pool.push(
  A('Wie schreibst du 40?', ['forty', 'fourty', 'fourteen', 'fortyy'], 0, 'forty (ohne u).'),
  A('Wie sagst du „99“?', ['ninety-nine', 'nine-ninety', 'ninety and nine', 'nineteen-nine'], 0, 'Zehner zuerst: ninety-nine.'),
  A('Wie heißt „18“?', ['eighteen', 'eighty', 'eightteen', 'eightyone'], 0, 'eighteen = 18, eighty = 80.'),
  A('Welche Rechnung stimmt? „Four times five is twenty.“', ['4 × 5 = 20', '4 + 5 = 20', '4 − 5 = 20', '4 ÷ 5 = 20'], 0, 'times = mal.'),
  A('Wie fragst du nach einer Telefonnummer?', ['What’s your phone number?', 'How old is your phone?', 'Where is your number?', 'Which phone you have?'], 0, 'What’s your phone number?'),
  A('Wie sagst du „Ich bin zehn Jahre alt“?', ['I’m ten years old.', 'I have ten years.', 'I am ten years.', 'I have ten years old.'], 0, 'Alter mit be: I’m ten years old.'),
  Z('Ordne zu: Welche Zahl ist es?', ['10er (-ty)', '10 bis 19 (-teen)'], [['sixty', 0], ['sixteen', 1], ['seventy', 0], ['seventeen', 1], ['eighty', 0], ['eighteen', 1]], '-ty = Zehner, -teen = 13 bis 19.'),
  Z('Ordne zu: gerade oder ungerade?', ['gerade', 'ungerade'], [['two', 0], ['three', 1], ['four', 0], ['seven', 1], ['six', 0], ['nine', 1]], 'two, four, six = gerade; three, seven, nine = ungerade.'),
  L('3 + 5 = 8: Three ___ five is eight.', ['plus'], 'plus = +.', 'Setze das fehlende Wort ein.'),
  L('20 ÷ 4 = 5: Twenty divided ___ four is five.', ['by'], 'divided by = geteilt durch.', 'Setze das fehlende Wort ein.'),
  L('2 × 6 = 12: Two ___ six is twelve.', ['times'], 'times = mal.', 'Setze das fehlende Wort ein.'),
  L('How old ___ your brother? – He’s nine.', ['is'], 'Frage mit be: How old is …?', 'Setze die richtige Form von „be“ ein.'),
  L('I am ___ . (11)', ['eleven'], '11 = eleven.', 'Schreibe die Zahl als Wort.'),
  L('There are ___ days in a week. (7)', ['seven'], '7 = seven.', 'Schreibe die Zahl als Wort.'),
  K('Klicke alle Zahlen an, die größer als 50 sind.', '*sixty* ten *eighty* fifteen *ninety* thirty *seventy*', 'sixty, eighty, ninety, seventy sind größer als 50.'),
  K('Klicke alle Zahlwörter an, die auf -teen enden.', 'I am *thirteen* and my sister is *seventeen* but my dad is forty and my mum is fifty', 'thirteen und seventeen enden auf -teen.'),
  S('Bringe die Zahlen in die richtige Reihenfolge (groß nach klein).', ['ninety', 'sixty', 'forty', 'fifteen', 'three'], '90 – 60 – 40 – 15 – 3.', true),
  S('Ordne die Wörter zu einem Satz.', ['I', 'am', 'twelve', 'years', 'old'], 'I am twelve years old.', true),
  H('My phone number is oh six, double four, one nine.', 'Du hörst eine Telefonnummer. Welche ist es?', ['06 44 19', '60 44 19', '06 4 19', '06 14 49'], 0, 'oh six = 06, double four = 44, one nine = 19.'),
  H('Seventeen minus eight is nine.', 'Du hörst eine Rechnung. Welche ist es?', ['17 − 8 = 9', '70 − 8 = 62', '17 + 8 = 25', '17 − 9 = 8'], 0, 'seventeen = 17, minus = −, eight = 8, nine = 9.'),
  D('Thirty-six plus four is forty.', ['Thirty-six plus four is forty.', 'Thirty six plus four is forty.'], '36 + 4 = 40.'),
  D('How old are you?', ['How old are you?'], 'How old are you? = Wie alt bist du?')
);
t.karten.push(['eleven', 'elf'], ['fifteen', 'fünfzehn'], ['fifty', 'fünfzig'], ['seventy', 'siebzig'], ['ninety', 'neunzig'], ['thirty-five', 'fünfunddreißig'], ['Ten plus five is fifteen.', 'Zehn plus fünf ist fünfzehn.'], ['oh', 'null (in Telefonnummern)'], ['zero', 'null'], ['double three', '33']);
}
