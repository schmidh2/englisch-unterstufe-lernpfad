/* Numbers and age (Zahlen, Alter, Telefonnummern). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en2'), {
  inhalt: [
    { h: 'Zahlen von 0 bis 20', html: `
      ${tab(['Zahl', 'English', 'Zahl', 'English'], [
        ['0', V('zero') + ' · ' + V('oh', 'oh'), '11', V('eleven')], ['1', V('one'), '12', V('twelve')], ['2', V('two'), '13', V('thirteen')],
        ['3', V('three'), '14', V('fourteen')], ['4', V('four'), '15', V('fifteen')], ['5', V('five'), '16', V('sixteen')],
        ['6', V('six'), '17', V('seventeen')], ['7', V('seven'), '18', V('eighteen')], ['8', V('eight'), '19', V('nineteen')],
        ['9', V('nine'), '20', V('twenty')], ['10', V('ten'), '', '']
      ])}
      <p>Bei <b>13 bis 19</b> endet das Wort auf <b>-teen</b> und die Betonung liegt hinten: ${V('thirTEEN')}. Bei <b>30, 40 … 90</b> endet es auf <b>-ty</b> und die Betonung liegt vorne: ${V('THIRty')}. Hör genau hin, sonst verwechselst du 15 und 50!</p>` },
    { h: 'Zahlen von 21 bis 100', html: `
      <p>Zehner: ${V('twenty')} · ${V('thirty')} · ${V('forty')} (nicht „fourty“!) · ${V('fifty')} · ${V('sixty')} · ${V('seventy')} · ${V('eighty')} · ${V('ninety')} · ${V('a hundred')}.</p>
      <p>Dazwischen schreibst du Zehner und Einer mit einem <b>Bindestrich</b>, <b>ohne</b> „and“ und in der Reihenfolge <b>Zehner zuerst</b>: ${V('twenty-one')} (21), ${V('thirty-five')} (35), ${V('ninety-nine')} (99). Im Deutschen sagt man die Einer zuerst („fünfunddreißig“), im Englischen nicht.</p>` },
    { h: 'Alter: How old are you?', html: `
      ${tab(['English', 'Deutsch'], [
        [V('How old are you?'), 'Wie alt bist du?'],
        [V('I’m twelve.') + '<br>' + V('I’m twelve years old.'), 'Ich bin zwölf (Jahre alt).'],
        [V('How old is your sister?'), 'Wie alt ist deine Schwester?'],
        [V('She is seven.'), 'Sie ist sieben.'],
        [V('When is your birthday?'), `Wann hast du Geburtstag? (mehr dazu in ${kap('en14')})`]
      ])}
      <p>Das Alter sagst du mit <b>be</b> (<i>I am twelve</i>), nicht mit „have“. Das Wort „years old“ kannst du weglassen. Wenn du es sagst, steht es immer <b>nach</b> der Zahl: <i>twelve years old</i>.</p>` },
    { h: 'Telefonnummern und Rechnen', html: `
      <p>Telefonnummern sagst du Ziffer für Ziffer. Die 0 heißt dabei meistens <b>oh</b> (wie der Buchstabe O), bei Zahlen sagt man <b>zero</b>. Zwei gleiche Ziffern hintereinander: <b>double</b>.</p>
      ${ul([
        `${V('07 33 55 21', 'oh seven, three three, five five, two one')} sprichst du „oh seven, three three, five five, two one“ oder „oh seven, double three, double five, two one“.`,
        `${V('What’s your phone number?')} (Wie ist deine Telefonnummer?)`
      ])}
      ${tab(['Rechnung', 'So sagst du es'], [
        ['3 + 4 = 7', V('Three plus four is seven.', 'Three plus four is seven.')], ['10 − 6 = 4', V('Ten minus six is four.')],
        ['2 × 5 = 10', V('Two times five is ten.')], ['20 ÷ 4 = 5', V('Twenty divided by four is five.')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>-teen</b> (13 bis 19): Betonung hinten. <b>-ty</b> (30 bis 90): Betonung vorne. Schreibung: <b>forty</b>, <b>fifteen</b>, <b>eighteen</b>.</li>
    <li>21 bis 99: Zehner zuerst, mit Bindestrich: <b>twenty-one</b>, <b>sixty-five</b>.</li>
    <li>Alter: <b>I am twelve (years old).</b> Frage: <b>How old are you?</b></li>
    <li>Telefonnummern Ziffer für Ziffer, 0 = <b>oh</b>, zwei gleiche Ziffern = <b>double</b>.</li></ul>`,
  fehler: `<p>Im Deutschen „hat“ man ein Alter, im Englischen „ist“ man es: <s>${E('I have twelve years.')}</s> <s>${E('I have 12 years old.')}</s> → ${E('I am twelve.')} oder ${E('I am twelve years old.')} Auch <s>${E('I am twelve years.')}</s> ist falsch: Entweder „years old“ oder gar nichts. Bei Zahlen wie 25 sagst du nicht „five-and-twenty“, sondern ${E('twenty-five')}.</p>`,
  eltern: `<ul>
    <li>Zahlen lernen Kinder am besten im Alltag: Hausnummern, Preise, Seitenzahlen und Telefonnummern auf Englisch vorlesen lassen.</li>
    <li>Achten Sie auf den Unterschied <b>fifteen / fifty</b> (hinten oder vorne betont) – das ist die häufigste Verwechslung.</li>
    <li>Das Alter wird im Englischen mit „sein“ gebildet (<i>I am twelve</i>), nicht mit „haben“. Ein Satz wie „I have 12 years“ ist der klassische Fehler.</li></ul>`,
  karten: [
    ['How old are you?', 'Wie alt bist du?'], ['I’m twelve years old.', 'Ich bin zwölf Jahre alt.'], ['thirteen', 'dreizehn'], ['thirty', 'dreißig'], ['forty', 'vierzig'],
    ['twenty-one', 'einundzwanzig'], ['a hundred', 'hundert'], ['What’s your phone number?', 'Wie ist deine Telefonnummer?'], ['plus', 'plus'], ['minus', 'minus'],
    ['times', 'mal'], ['divided by', 'geteilt durch'], ['double five', 'zweimal die Fünf (55)']
  ],
  pool: [
    A('Wie fragst du nach dem Alter?', ['How old are you?', 'How many years have you?', 'What age are you?', 'How old have you?'], 0, 'How old are you? = Wie alt bist du?'),
    A('Wie sagst du „Ich bin elf“?', ['I am eleven.', 'I have eleven.', 'I am eleven years.', 'I have eleven years.'], 0, 'Das Alter sagst du mit be: I am eleven.'),
    A('Welches Wort bedeutet 14?', ['fourteen', 'forty', 'fourty', 'fortyfour'], 0, 'fourteen = 14, forty = 40 (ohne u!).'),
    A('Wie schreibst du 62?', ['sixty-two', 'two-sixty', 'sixty and two', 'sixtytwo'], 0, 'Zehner zuerst, mit Bindestrich: sixty-two.'),
    A('Was bedeutet „double seven“ in einer Telefonnummer?', ['77', '7 und 7 addiert', '70', '14'], 0, 'double = zweimal die gleiche Ziffer: 77.'),
    A('Welche Rechnung passt: „Six times two is twelve.“', ['6 × 2 = 12', '6 + 2 = 12', '6 − 2 = 12', '6 ÷ 2 = 12'], 0, 'times = mal.'),
    A('Wo liegt die Betonung bei „sixteen“?', ['hinten (sixTEEN)', 'vorne (SIXteen)', 'auf beiden gleich', 'gar nicht'], 0, 'Bei -teen liegt die Betonung hinten, bei -ty vorne.'),
    Z('Ordne zu: Zahlen mit -teen oder -ty?', ['-teen (13–19)', '-ty (30–90)'], [['fifteen', 0], ['fifty', 1], ['seventeen', 0], ['seventy', 1], ['nineteen', 0], ['ninety', 1]], '-teen = 13 bis 19, -ty = Zehner ab 30.'),
    Z('Ordne zu: Rechenzeichen.', ['plus', 'minus', 'times'], [['+', 0], ['−', 1], ['×', 2], ['3 + 4', 0], ['9 − 2', 1], ['2 × 8', 2]], 'plus = +, minus = −, times = ×.'),
    L('How ___ are you? – I’m twelve.', ['old'], 'How old are you? = Wie alt bist du?', 'Setze das fehlende Wort ein.'),
    L('I ___ thirteen years old.', ['am', '’m'], 'Alter mit be: I am thirteen years old.', 'Setze die richtige Form von „be“ ein.'),
    L('My brother is ___ . (14)', ['fourteen'], '14 = fourteen.', 'Schreibe die Zahl als Wort.'),
    L('Ten ___ two is eight. (10 − 2 = 8)', ['minus'], '10 − 2 = 8: minus.', 'Setze das fehlende Wort ein.'),
    L('There are ___ days in a week. (7)', ['seven'], '7 = seven.', 'Schreibe die Zahl als Wort.'),
    L('37 = thirty-___', ['seven'], '37 = thirty-seven (Zehner zuerst).', 'Schreibe das fehlende Wort.'),
    K('Klicke alle Zahlen an, die zwischen 30 und 90 liegen.', '*thirty* fifteen *sixty* nineteen *forty* thirteen *ninety*', 'Die Wörter auf -ty sind 30, 40 … 90.'),
    K('Klicke die Wörter an, die eine Rechenart nennen.', 'Two *plus* three is five but ten *minus* two is eight and four *times* two is eight', 'plus, minus und times sind Rechenarten.'),
    S('Ordne die Wörter zu einer Frage.', ['How', 'old', 'is', 'your', 'sister'], 'How old is your sister? = Wie alt ist deine Schwester?', true),
    S('Bringe die Zahlen in die richtige Reihenfolge (klein nach groß).', ['six', 'twelve', 'sixteen', 'twenty', 'sixty'], '6 – 12 – 16 – 20 – 60.', true),
    H('I’m thirteen years old.', 'Du hörst einen Satz. Wie alt ist die Person?', ['13', '30', '14', '40'], 0, 'thirteen = 13 (Betonung hinten), thirty = 30.'),
    H('My phone number is oh seven double three five.', 'Du hörst eine Telefonnummer. Welche ist es?', ['07 33 5', '07 3 35', '70 33 5', '07 53 3'], 0, 'oh = 0, seven = 7, double three = 33, five = 5.'),
    H('Fifty plus twenty is seventy.', 'Du hörst eine Rechnung. Welche ist es?', ['50 + 20 = 70', '15 + 20 = 35', '50 − 20 = 30', '15 + 20 = 70'], 0, 'fifty = 50, twenty = 20, seventy = 70.'),
    D('I am twelve years old.', ['I am twelve years old.', 'I’m twelve years old.'], 'I am twelve years old. = Ich bin zwölf Jahre alt.'),
    D('Twenty-five', ['Twenty-five', 'Twenty five'], '25 = twenty-five (Zehner zuerst).')
  ]
});
