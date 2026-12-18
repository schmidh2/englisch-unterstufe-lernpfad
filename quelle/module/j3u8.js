/* More! 3, Unit 8: Inventors and inventions (Past Simple und Present Perfect im Vergleich, Erfindungen, Biografie). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u8'), {
  kurz: 'Über Erfindungen und Erfinder sprechen, Past Simple und Present Perfect richtig unterscheiden und eine E-Mail über eine Erfinderin oder einen Erfinder schreiben.',
  voraus: ['j3u1', 'j3u7'],
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Past Simple oder Present Perfect?', html: `
      <p>Beide Zeiten sprechen über die Vergangenheit, aber mit einem wichtigen Unterschied:</p>
      ${tab(['', 'Past Simple', 'Present Perfect'], [
        ['Wann?', 'Zeitpunkt in der Vergangenheit bekannt oder genannt', 'Zeitpunkt unwichtig oder bis jetzt'],
        ['Beispiel', V('Edison invented the light bulb in 1879.') + '<br>' + V('I lost my keys yesterday.'), V('Scientists have invented many things.') + '<br>' + V('I’ve lost my keys. (Ich finde sie jetzt nicht.)')],
        ['Signalwörter', 'yesterday, last week, in 1990, two years ago, when', 'ever, never, already, yet, just, so far, for, since, recently']
      ])}
      <p><b>Faustregel:</b> Steht eine <b>genaue Zeitangabe</b> (<i>in 1879, last year, yesterday, ago</i>), dann <b>Past Simple</b>. Geht es um <b>Erfahrungen</b> (<i>Have you ever …?</i>) oder um etwas, das <b>jetzt noch wichtig</b> ist, dann <b>Present Perfect</b>. Nach der ersten Erwähnung im Present Perfect wechselt man oft zum Past Simple für Details: <i>I’ve been to London. I went there last summer and I visited the museum.</i></p>
      <p><b>Fragen mit ever / never:</b> <i>Have you ever used a 3D printer? – Yes, I have. I used one at school last year. – No, I haven’t. I’ve never tried it.</i></p>` },
    { h: 'Erfindungen und Erfinder', html: `
      <p>Bekannte Erfindungen (allgemein und stark vereinfacht):</p>
      ${tab(['Erfindung', 'Beispiel'], [
        [V('the telephone') + ' · ' + V('the light bulb') + ' · ' + V('the printing press'), 'Telefon · Glühbirne · Buchdruck'],
        [V('the aeroplane') + ' · ' + V('the car') + ' · ' + V('the bicycle'), 'Flugzeug · Auto · Fahrrad'],
        [V('the computer') + ' · ' + V('the internet') + ' · ' + V('the smartphone') + ' · ' + V('the robot'), 'Computer · Internet · Smartphone · Roboter'],
        [V('the vaccine') + ' · ' + V('penicillin') + ' · ' + V('the X-ray'), 'Impfstoff · Penicillin · Röntgenstrahlen']
      ])}
      <p>Beispiele im Past Simple: <i>Alexander Graham Bell invented the telephone in the 1870s. Marie Curie discovered two new elements, and she won two Nobel Prizes. The Wright brothers made the first powered flight in 1903.</i> (Allgemein bekannte Angaben.)</p>
      <p>Wörter: ${V('to invent')} · ${V('to discover')} · ${V('to develop')} · ${V('to improve')} · ${V('invention')} · ${V('inventor')} · ${V('scientist')} · ${V('experiment')} · ${V('machine')} · ${V('device')} · ${V('useful')} · ${V('revolutionary')}. Unterschied: <b>invent</b> = etwas Neues <b>erfinden</b>; <b>discover</b> = etwas <b>entdecken</b>, das schon da war.</p>` },
    { h: 'Wie funktioniert das? Eine Erfindung beschreiben', html: `
      <p>Wenn du eine Erfindung beschreibst, sagst du <b>wofür</b> sie gut ist (<i>It’s used for …</i>), <b>woraus</b> sie besteht und <b>wie</b> sie funktioniert:</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Zweck', V('It’s used for …-ing.') + ' · ' + V('You can use it to …') + ' · ' + V('It helps people to …')],
        ['Material', V('It’s made of plastic / metal / glass.')],
        ['Funktion', V('It works with batteries / electricity.') + ' · ' + V('You press the button and it starts.')],
        ['Vorteil / Nachteil', V('The advantage is that …') + ' · ' + V('The disadvantage is that …')]
      ])}
      <p>Eine eigene (erfundene) Erfindung: <i>Meet the “Lunch Buddy”, a small robot that keeps your sandwich fresh. It’s made of plastic and metal. It works with a solar panel, so you never need batteries. It’s used for keeping food cold. The advantage is that your lunch tastes fresh; the disadvantage is that it’s a bit heavy.</i> Schreibe oder zeichne eine eigene Erfindung dazu!</p>` },
    { h: 'E-Mail über eine Erfinderin oder einen Erfinder', html: `
      <p>Für die <b>E-Mail</b> wählst du eine Person (oder eine eigene Erfindung) und schreibst, <b>wer sie war / ist</b>, <b>was sie getan hat</b> und <b>was ihre Erfindung heute bedeutet</b>. Verwende das Past Simple für die Lebensgeschichte und das Present Perfect für Folgen bis heute.</p>
      <p>Muster (erfunden, mit einer fiktiven Person): <i>Hi Ben, Last week we did a project about inventors. I chose Maria Lang, a made-up inventor from the 1920s. She was born in a small village, and she loved science from a young age. In 1925 she invented a lamp that doesn’t need electricity. Her invention has helped many people in places without power. Since then, many other inventors have improved her idea. What do you think? Which invention is the most important for you? Write back soon! Mia</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Einstieg', V('We did a project about …') + ' · ' + V('I’m writing to tell you about …')],
        ['Leben (Past Simple)', V('She was born in …') + ' · ' + V('In 1925, she invented …') + ' · ' + V('She won …')],
        ['Folgen (Present Perfect)', V('Her invention has helped …') + ' · ' + V('Many people have improved it.')],
        ['Schluss', V('What do you think?') + ' · ' + V('Which invention is the most important for you?')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>Past Simple:</b> Zeitpunkt genannt oder bekannt (<i>in 1879, last year, ago</i>).</li>
    <li><b>Present Perfect:</b> Erfahrungen, Ergebnis jetzt wichtig, Dauer bis jetzt (<i>ever, never, already, yet, just, for, since</i>).</li>
    <li>Nach <i>Have you ever …?</i> Details im Past Simple (<i>I went there last year.</i>).</li>
    <li><b>invent</b> = erfinden, <b>discover</b> = entdecken.</li>
    <li>Erfindung beschreiben: <i>It’s used for …-ing. It’s made of … It works with …</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('I have seen him yesterday.')}</s> → ${E('I saw him yesterday.')} · <s>${E('Edison has invented the light bulb in 1879.')}</s> → ${E('Edison invented the light bulb in 1879.')} · <s>${E('I saw never a robot.')}</s> → ${E('I have never seen a robot.')} · <s>${E('Did you ever try sushi?')}</s> (Erfahrung bis jetzt) → ${E('Have you ever tried sushi?')} · <s>${E('She discovered the telephone.')}</s> → ${E('She invented the telephone.')}</p>`,
  eltern: `<ul>
    <li>Dieses Kapitel ist die wichtigste <b>Wiederholung</b> der zwei Zeiten: Past Simple (abgeschlossen, mit Zeit) und Present Perfect (bis jetzt oder Erfahrung). Für Kinder hilft die Frage: „Wird eine genaue Zeit genannt?“ – dann Past Simple.</li>
    <li>Der Verbtrainer der App (Present Perfect und Past Simple) hilft beim Üben der <b>unregelmäßigen Formen</b>.</li>
    <li>Die Angaben zu Erfindungen sind allgemein bekannt und stark vereinfacht; die Person „Maria Lang“ und die „Lunch Buddy“-Erfindung sind erfunden. Genaue Daten finden Sie in Lexika.</li>
    <li>Ein schönes Projekt: Ihr Kind zeichnet eine <b>eigene Erfindung</b> und beschreibt sie auf Englisch.</li></ul>`,
  karten: [
    ['invent', 'erfinden'], ['invention', 'Erfindung'], ['inventor', 'Erfinder/in'], ['discover', 'entdecken'], ['develop', 'entwickeln'], ['improve', 'verbessern'], ['scientist', 'Wissenschaftler/in'], ['experiment', 'Experiment'],
    ['machine', 'Maschine'], ['device', 'Gerät'], ['useful', 'nützlich'], ['light bulb', 'Glühbirne'], ['telephone', 'Telefon'], ['aeroplane', 'Flugzeug'], ['robot', 'Roboter'], ['vaccine', 'Impfstoff'],
    ['It’s used for …-ing.', 'Es wird benutzt für …'], ['It’s made of plastic.', 'Es ist aus Plastik.'], ['It works with batteries.', 'Es funktioniert mit Batterien.'], ['advantage', 'Vorteil'], ['disadvantage', 'Nachteil'],
    ['Have you ever …?', 'Hast du jemals …?'], ['I’ve never tried it.', 'Ich habe es noch nie probiert.'], ['She was born in …', 'Sie wurde in … geboren.']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['Edison invented the light bulb in 1879.', 'Edison has invented the light bulb in 1879.', 'Edison invents the light bulb in 1879.', 'Edison had invented the light bulb in 1879.'], 0, 'in 1879 → Past Simple.'),
    A('Welcher Satz ist richtig?', ['Have you ever used a 3D printer?', 'Did you ever used a 3D printer?', 'Do you ever used a 3D printer?', 'Have you ever use a 3D printer?'], 0, 'Erfahrung: Present Perfect.'),
    A('Welcher Satz ist richtig?', ['I’ve lost my keys. I can’t find them.', 'I lost my keys. I can’t find them now.', 'I’ve lost my keys yesterday.', 'I lose my keys yesterday.'], 0, 'Ergebnis jetzt wichtig.'),
    A('Welche Zeit passt zu „yesterday“?', ['Past Simple', 'Present Perfect', 'Past Perfect', 'Present Simple'], 0, 'yesterday → Past Simple.'),
    A('Welche Zeit passt zu „ever“?', ['Present Perfect', 'Past Simple', 'Past Continuous', 'going to'], 0, 'ever → Present Perfect.'),
    A('Welcher Satz ist richtig?', ['She has never seen a robot.', 'She never has seen a robot.', 'She has seen never a robot.', 'She never saw a robot yet.'], 0, 'has never seen.'),
    A('Was bedeutet „invent“?', ['erfinden', 'entdecken', 'verbessern', 'erproben'], 0, 'invent = erfinden.'),
    A('Was bedeutet „discover“?', ['entdecken', 'erfinden', 'verlieren', 'finden und behalten'], 0, 'discover = entdecken.'),
    A('Wer erfand das Telefon? (allgemein bekannt)', ['Alexander Graham Bell', 'Marie Curie', 'Albert Einstein', 'Thomas Edison'], 0, 'Bell.'),
    A('Wofür wird eine Glühbirne benutzt?', ['für Licht', 'zum Kochen', 'zum Fahren', 'zum Hören'], 0, 'light.'),
    A('Wie sagst du „Es ist aus Metall“?', ['It’s made of metal.', 'It’s made by metal.', 'It makes from metal.', 'It’s making of metal.'], 0, 'made of.'),
    A('Wie sagst du „Es funktioniert mit Batterien“?', ['It works with batteries.', 'It works by battery of.', 'It is work with batteries.', 'It working with batteries.'], 0, 'works with.'),
    A('Wie fragst du nach der Erfahrung?', ['Have you ever tried sushi?', 'Did you ever try sushi yesterday?', 'Do you ever tried sushi?', 'Have you ever try sushi?'], 0, 'Have you ever tried …?'),
    A('Was bedeutet „advantage“?', ['Vorteil', 'Nachteil', 'Vorsicht', 'Vorschlag'], 0, 'advantage = Vorteil.'),
    A('Wie sagst du „Sie wurde in Wien geboren“?', ['She was born in Vienna.', 'She is born in Vienna.', 'She has born in Vienna.', 'She borned in Vienna.'], 0, 'was born.'),
    Z('Past Simple oder Present Perfect?', ['Past Simple', 'Present Perfect'], [['in 1879', 0], ['two years ago', 0], ['last week', 0], ['ever', 1], ['already', 1], ['so far', 1]], 'Zeitangabe → Past Simple.'),
    Z('Welche Zeit steht im Satz?', ['Past Simple', 'Present Perfect'], [['I lost my keys yesterday.', 0], ['I’ve lost my keys.', 1], ['She won a prize in 2010.', 0], ['She has won three prizes.', 1], ['We met two years ago.', 0], ['We have known each other for years.', 1]], 'Past / Perfect.'),
    Z('invent oder discover?', ['invent', 'discover'], [['the telephone', 0], ['the light bulb', 0], ['the robot', 0], ['a new planet', 1], ['a new element', 1], ['a cave', 1]], 'erfinden / entdecken.'),
    Z('Vorteil oder Nachteil?', ['Vorteil', 'Nachteil'], [['It is cheap.', 0], ['It is easy to use.', 0], ['It is heavy.', 1], ['It is noisy.', 1]], 'advantage / disadvantage.'),
    L('Edison ___ the light bulb in 1879. (invent)', ['invented'], 'Past Simple.', 'Setze die Form ein.'),
    L('I ___ never seen a robot. (have)', ['have', '’ve'], 'have never seen.', 'Setze das fehlende Wort ein.'),
    L('She has ___ three prizes. (win)', ['won'], 'win – won – won.', 'Setze das Participle ein.'),
    L('Have you ___ tried sushi? (jemals)', ['ever'], 'ever.', 'Setze das fehlende Wort ein.'),
    L('I ___ him yesterday. (see)', ['saw'], 'Past Simple.', 'Setze die Form ein.'),
    L('We have ___ finished. (schon)', ['already'], 'already.', 'Setze das fehlende Wort ein.'),
    L('It’s made ___ plastic. (aus)', ['of'], 'made of.', 'Setze das fehlende Wort ein.'),
    L('It works ___ batteries. (mit)', ['with'], 'works with.', 'Setze das fehlende Wort ein.'),
    L('The telephone is ___ for calling people. (benutzt)', ['used'], 'used for.', 'Setze das fehlende Wort ein.'),
    L('She was ___ in 1990. (geboren)', ['born'], 'was born.', 'Setze das fehlende Wort ein.'),
    L('Marie Curie ___ two Nobel Prizes. (win)', ['won'], 'win – won.', 'Setze die Form ein.'),
    L('The advantage is ___ it’s cheap. (dass)', ['that'], 'that.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Verben im Past Simple an.', 'Edison *invented* the bulb and Bell *made* the telephone and the Wright brothers *flew* in 1903', 'invented, made, flew.'),
    K('Klicke alle Verben im Present Perfect an.', 'Many scientists *have* *discovered* new things and I *have* *never* *seen* a robot', 'have discovered, have never seen.'),
    K('Klicke alle Erfindungen an.', 'The *telephone* and the *light* *bulb* and the *computer* are inventions but the moon is not', 'telephone, light bulb, computer.'),
    K('Klicke alle Wörter an, die einen Zweck nennen.', 'It’s *used* *for* cooking and you can *use* it *to* make soup and it *helps* people', 'used for, use it to, helps.'),
    S('Ordne die Wörter zu einem Satz.', ['Edison', 'invented', 'the', 'light', 'bulb', 'in', '1879'], 'Edison invented the light bulb in 1879.', true),
    S('Ordne die Wörter zu einer Frage.', ['Have', 'you', 'ever', 'used', 'a', '3D', 'printer'], 'Have you ever used a 3D printer?', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'is', 'made', 'of', 'plastic', 'and', 'metal'], 'It is made of plastic and metal.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'was', 'born', 'in', 'a', 'small', 'village'], 'She was born in a small village.', true),
    H('Alexander Graham Bell invented the telephone in the 1870s. Today, billions of people use smartphones.', 'Was erfand Bell?', ['das Telefon', 'die Glühbirne', 'das Flugzeug', 'das Fahrrad'], 0, 'telephone.'),
    H('It’s a small robot. It’s made of plastic and metal. It works with a solar panel, so you never need batteries.', 'Womit funktioniert der Roboter?', ['mit einem Solarpanel', 'mit Batterien', 'mit Wasser', 'mit Gas'], 0, 'solar panel.'),
    H('Have you ever used a 3D printer? – Yes, I have. I used one at school last year. – Cool! – It was great.', 'Wo benutzte die Person den 3D-Drucker?', ['in der Schule', 'zu Hause', 'im Museum', 'im Urlaub'], 0, 'at school.'),
    D('Edison invented the light bulb in 1879.', ['Edison invented the light bulb in 1879.'], 'Edison erfand 1879 die Glühbirne.'),
    D('Have you ever used a 3D printer?', ['Have you ever used a 3D printer?', 'Have you ever used a 3D-printer?'], 'Hast du jemals einen 3D-Drucker benutzt?'),
    D('It’s made of plastic and metal.', ['It’s made of plastic and metal.', 'It is made of plastic and metal.'], 'Es ist aus Plastik und Metall.')
  ]
});
