/* Sounds and letters (Alphabet, Buchstabieren, Aussprache). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en0'), {
  inhalt: [
    { h: 'Das Alphabet (the alphabet)', html: `
      <p>Das englische Alphabet hat wie das deutsche <b>26 Buchstaben</b>, aber die Buchstaben heißen anders. Tippe auf 🔊 und sprich nach. Die Schreibung in Klammern ist nur eine Orientierung.</p>
      ${tab(['ABC', 'klingt wie', 'ABC', 'klingt wie'], [
        [V('A', 'A'), '„äi“', V('N', 'N'), '„en“'], [V('B', 'B'), '„bie“', V('O', 'O'), '„ou“'], [V('C', 'C'), '„sie“', V('P', 'P'), '„pie“'],
        [V('D', 'D'), '„die“', V('Q', 'Q'), '„kju“'], [V('E', 'E'), '„ie“', V('R', 'R'), '„a“ (lang)'], [V('F', 'F'), '„ef“', V('S', 'S'), '„es“'],
        [V('G', 'G'), '„dschie“', V('T', 'T'), '„tie“'], [V('H', 'H'), '„äitsch“', V('U', 'U'), '„ju“'], [V('I', 'I'), '„ai“', V('V', 'V'), '„wie“'],
        [V('J', 'J'), '„dschäi“', V('W', 'W'), '„dabl-ju“'], [V('K', 'K'), '„käi“', V('X', 'X'), '„eks“'], [V('L', 'L'), '„el“', V('Y', 'Y'), '„wai“'],
        [V('M', 'M'), '„em“', V('Z', 'Z'), '„sed“ mit summendem s (britisch)']
      ])}
      <p class="small">Britisch heißt Z „zed“, amerikanisch „zee“. In diesem Lernpfad gilt britisches Englisch.</p>` },
    { h: 'Buchstabieren (spelling)', html: `
      <p>Im Englischen musst du oft deinen Namen buchstabieren. So fragst du und so antwortest du:</p>
      ${ul([
        `${V('How do you spell your name?')} (Wie buchstabierst du deinen Namen?)`,
        `${V('It’s P-A-U-L.', 'It’s P, A, U, L.')} (Es ist P-A-U-L.)`,
        `${V('Can you repeat that, please?')} (Kannst du das bitte wiederholen?)`,
        `${V('Pardon?')} (Wie bitte?) · ${V('Sorry?')} (Wie bitte? Entschuldigung?)`
      ])}
      <p>Doppelte Buchstaben sagt man mit <b>double</b>: ${V('Emma = E, double M, A', 'Emma is E, double M, A')}. Einen Großbuchstaben nennt man <b>capital letter</b> (${V('capital T', 'capital T')}).</p>` },
    { h: 'Aussprache: Was ist anders als im Deutschen?', html: `
      <p>Englisch wird <b>nicht so gesprochen, wie es geschrieben wird</b>. Lerne neue Wörter deshalb immer mit dem Klang. Die wichtigsten Unterschiede:</p>
      ${tab(['Schreibung', 'Aussprache', 'Beispiele'], [
        [E('th'), 'Zungenspitze zwischen den Zähnen, ohne Stimme (wie gehauchtes s) oder mit Stimme', V('think') + ' · ' + V('three') + ' · ' + V('this') + ' · ' + V('the')],
        [E('w'), 'Lippen rund wie bei „u“, <b>nicht</b> wie deutsches „w“', V('we') + ' · ' + V('water') + ' · ' + V('window')],
        [E('v'), 'wie das deutsche „w“ (Zähne auf der Unterlippe)', V('very') + ' · ' + V('five') + ' · ' + V('visit')],
        [E('j'), 'wie „dsch“', V('jump') + ' · ' + V('juice') + ' · ' + V('January')],
        [E('sh, ch'), 'sh = „sch“, ch = „tsch“', V('shop') + ' · ' + V('fish') + ' · ' + V('chair') + ' · ' + V('lunch')],
        [E('stumme Buchstaben'), 'Manche Buchstaben hört man nicht', V('know') + ' · ' + V('write') + ' · ' + V('night') + ' · ' + V('walk')]
      ])}
      <p>Mehr Beispiele findest du im <a href="#/eltern/aussprache">Aussprache-Spickzettel</a> (auch für Eltern).</p>` },
    { h: 'Wörter für den Anfang', html: `
      ${tab(['English', 'Deutsch'], [
        [V('Hello!') + ' · ' + V('Hi!'), 'Hallo!'], [V('Goodbye!') + ' · ' + V('Bye!') + ' · ' + V('See you!'), 'Auf Wiedersehen! · Tschüss! · Bis bald!'],
        [V('Please.'), 'Bitte (wenn du etwas möchtest).'], [V('Thank you.') + ' · ' + V('Thanks.'), 'Danke.'], [V('You’re welcome.'), 'Gern geschehen.'],
        [V('Sorry.'), 'Entschuldigung, tut mir leid.'], [V('Excuse me.'), 'Entschuldigung (um jemanden anzusprechen).'], [V('Yes.') + ' · ' + V('No.'), 'Ja. · Nein.']
      ])}` }
  ],
  merke: `<ul>
    <li>Englisch wird anders gesprochen, als es geschrieben wird: Wörter immer mit Klang lernen (🔊).</li>
    <li><b>th</b>: Zungenspitze zwischen die Zähne. <b>w</b>: runde Lippen. <b>v</b>: wie deutsches „w“. <b>j</b>: „dsch“.</li>
    <li>Buchstabieren: <b>How do you spell it?</b> · Doppelbuchstaben mit <b>double</b> (double L).</li>
    <li>Wichtig im Unterricht: <b>Pardon? Sorry? Can you repeat that, please?</b></li></ul>`,
  fehler: `<p>Typisch ist, <b>w</b> und <b>v</b> zu verwechseln: Wer ${E('wery')} statt ${E('very')} sagt, wird missverstanden. Und das <b>th</b> wird oft wie „s“ oder „d“ gesprochen (${E('sink')} statt ${E('think')}): Lege die Zungenspitze leicht zwischen die Zähne.</p>`,
  eltern: `<ul>
    <li>Ihr Kind lernt in Englisch das Alphabet neu: Die Buchstaben heißen anders als im Deutschen. Das Buchstabieren des eigenen Namens ist eine gute Übung für zwischendurch.</li>
    <li>Wenn Sie selbst unsicher sind: Der Aussprache-Spickzettel (Eltern-Modus) spielt jedes Beispiel vor.</li>
    <li>Gute Gewohnheit: Neue Wörter erst <b>hören</b>, dann nachsprechen, dann schreiben.</li></ul>`,
  karten: [
    ['Hello!', 'Hallo!'], ['Goodbye!', 'Auf Wiedersehen!'], ['Please.', 'Bitte.'], ['Thank you.', 'Danke.'], ['You’re welcome.', 'Gern geschehen.'], ['Sorry.', 'Entschuldigung.'], ['Excuse me.', 'Entschuldigung (um etwas zu fragen).'],
    ['How do you spell your name?', 'Wie buchstabierst du deinen Namen?'], ['Can you repeat that, please?', 'Kannst du das bitte wiederholen?'], ['Pardon?', 'Wie bitte?'], ['the alphabet', 'das Alphabet'], ['capital letter', 'Großbuchstabe'], ['double L', 'zwei L (LL)'], ['See you!', 'Bis bald!']
  ],
  pool: [
    A('Wie viele Buchstaben hat das englische Alphabet?', ['26', '24', '27', '30'], 0, 'Wie im Deutschen 26, aber ohne ä, ö, ü und ß.'),
    A('Wie fragst du, wie man etwas schreibt?', ['How do you spell it?', 'How are you spell it?', 'What spell it?', 'Where do you spell it?'], 0, 'How do you spell it? = Wie buchstabiert man das?'),
    A('Was sagst du, wenn du etwas nicht verstanden hast?', ['Pardon?', 'Goodbye!', 'Please.', 'You’re welcome.'], 0, 'Pardon? oder Sorry? bedeutet „Wie bitte?“.'),
    A('Wie sagst du beim Buchstabieren das „mm“ in „Emma“?', ['double M', 'two M', 'M twice', 'big M'], 0, 'Doppelbuchstaben heißen im Englischen „double“ (double M).'),
    A('Wie wird das „w“ in „water“ gesprochen?', ['mit runden Lippen wie „u“', 'wie deutsches „w“', 'wie „f“', 'wie „b“'], 0, 'Englisches w: Lippen rund, wie ein kurzes „u“.'),
    A('Welcher Buchstabe wird in „know“ nicht gesprochen?', ['k', 'n', 'o', 'w'], 0, 'Das k in „know“ ist stumm: know klingt wie „nou“.'),
    A('Wie heißt ein Großbuchstabe auf Englisch?', ['capital letter', 'big letter', 'long letter', 'upper word'], 0, 'capital letter = Großbuchstabe.'),
    Z('Ordne zu: Begrüßung oder Verabschiedung?', ['Begrüßung', 'Verabschiedung'], [['Hello!', 0], ['Hi!', 0], ['Goodbye!', 1], ['Bye!', 1], ['See you!', 1], ['Good morning!', 0]], 'Hello und Hi sagst du beim Treffen, Goodbye, Bye und See you beim Abschied.'),
    Z('Welche Laute passen? Ordne die Wörter nach dem Anfangslaut.', ['„w“ (runde Lippen)', '„v“ (wie deutsches w)'], [['water', 0], ['very', 1], ['window', 0], ['five', 1], ['we', 0], ['visit', 1]], 'Bei w sind die Lippen rund, bei v berühren die oberen Zähne die Unterlippe.'),
    L('How do you ___ your name? (buchstabieren)', ['spell'], 'How do you spell your name? = Wie buchstabierst du deinen Namen?', 'Setze das fehlende Wort ein.'),
    L('Can you ___ that, please? (wiederholen)', ['repeat'], 'repeat = wiederholen.', 'Setze das fehlende Wort ein.'),
    L('Thank you. – You’re ___. (Bitte, gern!)', ['welcome'], 'You’re welcome. = Gern geschehen.', 'Setze das fehlende Wort ein.'),
    L('“Emma” has a ___ M. (doppeltes)', ['double'], 'Doppelbuchstaben: double M.', 'Setze das fehlende Wort ein.'),
    L('Das Wort „think“ beginnt mit den Buchstaben ___ .', ['th'], 'think beginnt mit th: Zungenspitze zwischen die Zähne.', 'Welche zwei Buchstaben fehlen?'),
    K('Klicke alle Wörter an, bei denen der erste Buchstabe stumm ist.', '*know* name *write* table *knee* *wrong* water', 'In know, write, knee und wrong hört man den ersten Buchstaben nicht (k, w, k, w).'),
    K('Klicke alle Verabschiedungen an.', 'Hello *Goodbye* Hi *Bye* Please *See* you', 'Goodbye, Bye und „See you“ sagst du zum Abschied.'),
    S('Ordne die Buchstaben: Buchstabiere „thanks“.', ['T', 'H', 'A', 'N', 'K', 'S'], 'thanks = T-H-A-N-K-S.', true),
    S('Ordne die Wörter zu einer Frage.', ['How', 'do', 'you', 'spell', 'your', 'name'], 'How do you spell your name?', true),
    H('Thank you very much.', 'Du hörst einen Satz. Was bedeutet er?', ['Vielen Dank.', 'Bitte sehr.', 'Entschuldigung.', 'Auf Wiedersehen.'], 0, 'Thank you very much = Vielen Dank.'),
    H('Goodbye. See you tomorrow.', 'Du hörst einen Satz. Was bedeutet er?', ['Auf Wiedersehen. Bis morgen.', 'Hallo. Wie geht es dir?', 'Danke. Gern geschehen.', 'Entschuldigung. Wie bitte?'], 0, 'Goodbye = Auf Wiedersehen, See you tomorrow = Bis morgen.'),
    H('Can you repeat that, please?', 'Du hörst eine Frage. Was möchte der Sprecher?', ['dass du es wiederholst', 'dass du es buchstabierst', 'dass du ihn begrüßt', 'dass du dich entschuldigst'], 0, 'Can you repeat that, please? = Kannst du das bitte wiederholen?'),
    D('Hello', ['Hello'], 'Hello = Hallo. Achte auf das doppelte l in der Mitte.'),
    D('Thank you very much.', ['Thank you very much.'], 'Thank you very much. = Vielen Dank.')
  ]
});
