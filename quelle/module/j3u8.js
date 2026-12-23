/* Past Simple und Present Perfect im Vergleich, Reparaturwerkstatt und Dachbodenfunde. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u8'), {
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Past Simple oder Present Perfect?', html: `
      <p>Beide Zeiten sprechen über die Vergangenheit, aber mit einem wichtigen Unterschied:</p>
      ${tab(['', 'Past Simple', 'Present Perfect'], [
        ['Wann?', 'Zeitpunkt in der Vergangenheit bekannt oder genannt', 'Zeitpunkt unwichtig oder bis jetzt'],
        ['Beispiel', V('Grandpa bought this radio in 1968.') + '<br>' + V('I lost my keys yesterday.'), V('We have repaired many old things.') + '<br>' + V('I’ve lost my keys. (Ich finde sie jetzt nicht.)')],
        ['Signalwörter', 'yesterday, last week, in 1990, two years ago, when', 'ever, never, already, yet, just, so far, for, since, recently']
      ])}
      <p><b>Faustregel:</b> Steht eine <b>genaue Zeitangabe</b> (<i>in 1968, last year, yesterday, ago</i>), dann <b>Past Simple</b>. Geht es um <b>Erfahrungen</b> (<i>Have you ever …?</i>) oder um etwas, das <b>jetzt noch wichtig</b> ist, dann <b>Present Perfect</b>. Nach der ersten Erwähnung im Present Perfect wechselt man oft zum Past Simple für Details: <i>I’ve found an old camera. I found it last Sunday in a box under the stairs.</i></p>
      <p><b>Fragen mit ever / never:</b> <i>Have you ever used a sewing machine? – Yes, I have. I used one at school last year. – No, I haven’t. I’ve never tried it.</i></p>` },
    { h: 'Alte Dinge: finden, reparieren, weiterverwenden', html: `
      <p>Auf Dachböden und in Kellern liegen oft Dinge, die noch gut sind. In einer <b>Reparaturwerkstatt</b> (repair shop) bekommen sie ein zweites Leben:</p>
      ${tab(['Fundstücke', 'Deutsch'], [
        [V('a sewing machine') + ' · ' + V('a radio') + ' · ' + V('an alarm clock'), 'Nähmaschine · Radio · Wecker'],
        [V('a wooden chair') + ' · ' + V('a suitcase') + ' · ' + V('a lamp'), 'Holzsessel · Koffer · Lampe'],
        [V('a typewriter') + ' · ' + V('a camera') + ' · ' + V('a coffee grinder'), 'Schreibmaschine · Fotoapparat · Kaffeemühle']
      ])}
      <p>Beispiele (erfunden): <i>Nora found a radio in the attic last month. Her grandpa bought it in 1968, and he listened to it every evening. Then it stopped working. Nora has cleaned it and has replaced one cable. It has worked perfectly since Saturday.</i></p>
      <p>Wörter: ${V('to repair')} · ${V('to replace')} · ${V('to clean')} · ${V('to throw away')} · ${V('owner')} · ${V('tool')} · ${V('screwdriver')} · ${V('cable')} · ${V('spare part')} · ${V('device')} · ${V('useful')} · ${V('broken')}. Unterschied: <b>repair</b> = etwas Kaputtes <b>reparieren</b>; <b>replace</b> = etwas durch ein neues Teil <b>ersetzen</b>.</p>` },
    { h: 'Wie funktioniert das? Einen Gegenstand beschreiben', html: `
      <p>Wenn du einen Gegenstand beschreibst, sagst du, <b>wofür</b> er gut ist (<i>It’s used for …</i>), <b>woraus</b> er besteht und <b>wie</b> er funktioniert:</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Zweck', V('It’s used for …-ing.') + ' · ' + V('You can use it to …') + ' · ' + V('It helps people to …')],
        ['Material', V('It’s made of wood / metal / glass.')],
        ['Funktion', V('It works with batteries / electricity.') + ' · ' + V('You turn the handle and it starts.')],
        ['Vorteil / Nachteil', V('The advantage is that …') + ' · ' + V('The disadvantage is that …')]
      ])}
      <p>Ein Beispiel (erfunden): <i>This is my aunt’s old coffee grinder. It’s made of wood and metal. You put the beans in, turn the handle and wait. It’s used for making coffee powder. The advantage is that it doesn’t need electricity; the disadvantage is that your arm gets tired.</i> Such dir daheim einen alten Gegenstand und beschreibe ihn genauso!</p>` },
    { h: 'E-Mail über ein Fundstück', html: `
      <p>Für die <b>E-Mail</b> wählst du ein Fundstück und schreibst, <b>wem es gehörte</b>, <b>was damit passiert ist</b> und <b>was seither anders ist</b>. Verwende das Past Simple für die Geschichte von früher und das Present Perfect für das Ergebnis bis heute.</p>
      <p>Muster (erfunden): <i>Hi Ben, Last weekend we tidied up our cellar and I found a green suitcase. It belonged to my great-aunt Rosa. She worked on a ship, and she took the suitcase on every trip. In 1974 she put it in the cellar and forgot it. I have cleaned it and I have replaced the handle. Since then I have kept my drawings in it. What about you? Have you ever found something old? Write back soon! Mia</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Einstieg', V('Last weekend I found …') + ' · ' + V('I’m writing to tell you about …')],
        ['Früher (Past Simple)', V('It belonged to …') + ' · ' + V('She bought it in …') + ' · ' + V('He used it every day.')],
        ['Seither (Present Perfect)', V('I have cleaned it.') + ' · ' + V('It has worked since Saturday.')],
        ['Schluss', V('What about you?') + ' · ' + V('Have you ever found something old?')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>Past Simple:</b> Zeitpunkt genannt oder bekannt (<i>in 1968, last year, ago</i>).</li>
    <li><b>Present Perfect:</b> Erfahrungen, Ergebnis jetzt wichtig, Dauer bis jetzt (<i>ever, never, already, yet, just, for, since</i>).</li>
    <li>Nach <i>Have you ever …?</i> Details im Past Simple (<i>I went there last year.</i>).</li>
    <li><b>repair</b> = reparieren, <b>replace</b> = ersetzen.</li>
    <li>Gegenstand beschreiben: <i>It’s used for …-ing. It’s made of … It works with …</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('I have seen him yesterday.')}</s> → ${E('I saw him yesterday.')} · <s>${E('Grandpa has bought this radio in 1968.')}</s> → ${E('Grandpa bought this radio in 1968.')} · <s>${E('I saw never a typewriter.')}</s> → ${E('I have never seen a typewriter.')} · <s>${E('Did you ever try sushi?')}</s> (Erfahrung bis jetzt) → ${E('Have you ever tried sushi?')} · <s>${E('We repaired the old battery with a new one.')}</s> → ${E('We replaced the old battery with a new one.')}</p>`,
  eltern: `<ul>
    <li>Dieses Kapitel ist die wichtigste <b>Wiederholung</b> der zwei Zeiten: Past Simple (abgeschlossen, mit Zeit) und Present Perfect (bis jetzt oder Erfahrung). Für Kinder hilft die Frage: „Wird eine genaue Zeit genannt?“ – dann Past Simple.</li>
    <li>Der Verbtrainer der App (Present Perfect und Past Simple) hilft beim Üben der <b>unregelmäßigen Formen</b>.</li>
    <li>Alle Personen und Fundstücke im Kapitel sind erfunden.</li>
    <li>Ein schönes Projekt: Suchen Sie daheim gemeinsam einen <b>alten Gegenstand</b>. Ihr Kind fragt nach seiner Geschichte und erzählt sie auf Englisch.</li></ul>`,
  karten: [
    ['repair', 'reparieren'], ['replace', 'ersetzen'], ['throw away', 'wegwerfen'], ['owner', 'Besitzer/in'], ['tool', 'Werkzeug'], ['screwdriver', 'Schraubenzieher'], ['spare part', 'Ersatzteil'], ['cable', 'Kabel'],
    ['machine', 'Maschine'], ['device', 'Gerät'], ['useful', 'nützlich'], ['broken', 'kaputt'], ['sewing machine', 'Nähmaschine'], ['suitcase', 'Koffer'], ['alarm clock', 'Wecker'], ['typewriter', 'Schreibmaschine'],
    ['It’s used for …-ing.', 'Es wird benutzt für …'], ['It’s made of plastic.', 'Es ist aus Plastik.'], ['It works with batteries.', 'Es funktioniert mit Batterien.'], ['advantage', 'Vorteil'], ['disadvantage', 'Nachteil'],
    ['Have you ever …?', 'Hast du jemals …?'], ['I’ve never tried it.', 'Ich habe es noch nie probiert.'], ['It belonged to my aunt.', 'Es gehörte meiner Tante.']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['Grandpa bought this radio in 1968.', 'Grandpa has bought this radio in 1968.', 'Grandpa buys this radio in 1968.', 'Grandpa have bought this radio in 1968.'], 0, 'in 1968 → Past Simple.'),
    A('Welcher Satz ist richtig?', ['Have you ever used a sewing machine?', 'Did you ever used a sewing machine?', 'Do you ever used a sewing machine?', 'Have you ever use a sewing machine?'], 0, 'Erfahrung: Present Perfect.'),
    A('Welcher Satz ist richtig?', ['I’ve lost my keys. I can’t find them.', 'I lost my keys. I can’t find them now.', 'I’ve lost my keys yesterday.', 'I lose my keys yesterday.'], 0, 'Ergebnis jetzt wichtig.'),
    A('Welche Zeit passt zu „yesterday“?', ['Past Simple', 'Present Perfect', 'Past Perfect', 'Present Simple'], 0, 'yesterday → Past Simple.'),
    A('Welche Zeit passt zu „ever“?', ['Present Perfect', 'Past Simple', 'Past Continuous', 'going to'], 0, 'ever → Present Perfect.'),
    A('Welcher Satz ist richtig?', ['She has never seen a typewriter.', 'She never has seen a typewriter.', 'She has seen never a typewriter.', 'She never saw a typewriter yet.'], 0, 'has never seen.'),
    A('Was bedeutet „repair“?', ['reparieren', 'ersetzen', 'vorbereiten', 'wiederholen'], 0, 'repair = reparieren.'),
    A('Was bedeutet „replace“?', ['ersetzen', 'reparieren', 'verlieren', 'verstecken'], 0, 'replace = ersetzen.'),
    A('Was bedeutet „throw away“?', ['wegwerfen', 'wegfahren', 'weglaufen', 'weitergeben'], 0, 'throw away = wegwerfen.'),
    A('Wofür wird ein Wecker benutzt?', ['zum Aufwachen', 'zum Kochen', 'zum Nähen', 'zum Schreiben'], 0, 'alarm clock = Wecker.'),
    A('Wie sagst du „Es ist aus Metall“?', ['It’s made of metal.', 'It’s made by metal.', 'It makes from metal.', 'It’s making of metal.'], 0, 'made of.'),
    A('Wie sagst du „Es funktioniert mit Batterien“?', ['It works with batteries.', 'It works by battery of.', 'It is work with batteries.', 'It working with batteries.'], 0, 'works with.'),
    A('Wie fragst du nach der Erfahrung?', ['Have you ever tried sushi?', 'Did you ever try sushi yesterday?', 'Do you ever tried sushi?', 'Have you ever try sushi?'], 0, 'Have you ever tried …?'),
    A('Was bedeutet „advantage“?', ['Vorteil', 'Nachteil', 'Vorsicht', 'Vorschlag'], 0, 'advantage = Vorteil.'),
    A('Wie sagst du „Es gehörte meiner Tante“?', ['It belonged to my aunt.', 'It belongs my aunt.', 'It has belonged my aunt.', 'It was belong to my aunt.'], 0, 'belong to → belonged to.'),
    Z('Past Simple oder Present Perfect?', ['Past Simple', 'Present Perfect'], [['in 1968', 0], ['two years ago', 0], ['last week', 0], ['ever', 1], ['already', 1], ['so far', 1]], 'Zeitangabe → Past Simple.'),
    Z('Welche Zeit steht im Satz?', ['Past Simple', 'Present Perfect'], [['I lost my keys yesterday.', 0], ['I’ve lost my keys.', 1], ['She won a prize in 2010.', 0], ['She has won three prizes.', 1], ['We met two years ago.', 0], ['We have known each other for years.', 1]], 'Past / Perfect.'),
    Z('repair oder replace?', ['repair', 'replace'], [['Fix the old lamp.', 0], ['Make the radio work again.', 0], ['Mend the broken chair.', 0], ['Put in a new battery.', 1], ['Buy a new cable for the old one.', 1], ['Take out the old bulb and put in a new one.', 1]], 'reparieren / durch Neues ersetzen.'),
    Z('Vorteil oder Nachteil?', ['Vorteil', 'Nachteil'], [['It is cheap.', 0], ['It is easy to use.', 0], ['It is heavy.', 1], ['It is noisy.', 1]], 'advantage / disadvantage.'),
    L('Grandpa ___ this radio in 1968. (buy)', ['bought'], 'buy – bought.', 'Setze die Form ein.'),
    L('I ___ never seen a typewriter. (have)', ['have', '’ve'], 'have never seen.', 'Setze das fehlende Wort ein.'),
    L('She has ___ three prizes. (win)', ['won'], 'win – won – won.', 'Setze das Participle ein.'),
    L('Have you ___ tried sushi? (jemals)', ['ever'], 'ever.', 'Setze das fehlende Wort ein.'),
    L('I ___ him yesterday. (see)', ['saw'], 'Past Simple.', 'Setze die Form ein.'),
    L('We have ___ finished. (schon)', ['already'], 'already.', 'Setze das fehlende Wort ein.'),
    L('The chair is made ___ wood. (aus)', ['of'], 'made of.', 'Setze das fehlende Wort ein.'),
    L('It works ___ batteries. (mit)', ['with'], 'works with.', 'Setze das fehlende Wort ein.'),
    L('A sewing machine is ___ for making clothes. (benutzt)', ['used'], 'used for.', 'Setze das fehlende Wort ein.'),
    L('The suitcase ___ to my aunt when she was young. (belong)', ['belonged'], 'belong → belonged.', 'Setze die Form ein.'),
    L('My sister ___ an old camera last Sunday. (find)', ['found'], 'find – found.', 'Setze die Form ein.'),
    L('The advantage is ___ it’s cheap. (dass)', ['that'], 'that.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Verben im Past Simple an.', 'Nora *found* a radio and *took* it to the shop and her grandpa *bought* a new cable', 'found, took, bought.'),
    K('Klicke alle Verben im Present Perfect an.', 'We *have* *repaired* the lamp and I *have* *never* *seen* a typewriter', 'have repaired, have never seen.'),
    K('Klicke alle Geräte an.', 'The *radio* and the *sewing* *machine* and the *camera* are old but the box is new', 'radio, sewing machine, camera.'),
    K('Klicke alle Wörter an, die einen Zweck nennen.', 'It’s *used* *for* cooking and you can *use* it *to* make soup and it *helps* people', 'used for, use it to, helps.'),
    S('Ordne die Wörter zu einem Satz.', ['Grandpa', 'bought', 'this', 'old', 'radio', 'in', '1968'], 'Grandpa bought this old radio in 1968.', true),
    S('Ordne die Wörter zu einer Frage.', ['Have', 'you', 'ever', 'used', 'a', 'sewing', 'machine'], 'Have you ever used a sewing machine?', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'is', 'made', 'of', 'plastic', 'and', 'metal'], 'It is made of plastic and metal.', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'has', 'worked', 'perfectly', 'since', 'Saturday'], 'It has worked perfectly since Saturday.', true),
    H('Nora found a radio in the attic last month. She has cleaned it, and now it works again.', 'Was fand Nora?', ['ein Radio', 'eine Lampe', 'einen Koffer', 'eine Kamera'], 0, 'a radio.'),
    H('It’s an old coffee grinder. It’s made of wood and metal. You turn the handle, so you never need electricity.', 'Wie funktioniert das Gerät?', ['Man dreht an der Kurbel.', 'mit Batterien', 'mit Strom', 'mit Wasser aus der Leitung'], 0, 'turn the handle.'),
    H('Have you ever used a sewing machine? – Yes, I have. I used one at school last year. – Cool! – It was great.', 'Wo benutzte die Person die Nähmaschine?', ['in der Schule', 'zu Hause', 'im Museum', 'im Urlaub'], 0, 'at school.'),
    D('Grandpa bought this radio in 1968.', ['Grandpa bought this radio in 1968.'], 'Opa kaufte dieses Radio 1968.'),
    D('Have you ever used a sewing machine?', ['Have you ever used a sewing machine?'], 'Hast du jemals eine Nähmaschine benutzt?'),
    D('It’s made of plastic and metal.', ['It’s made of plastic and metal.', 'It is made of plastic and metal.'], 'Es ist aus Plastik und Metall.')
  ]
});
