/* More! 4, Unit 13: Summer is coming! (Ferienpläne, Vor- und Nachsilben, Sommer in der Welt, Blogeintrag). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u13'), {
  kurz: 'Über Ferienpläne und Sommerfeste sprechen, Wörter mit Vorsilben (un-, dis-, re-) und Nachsilben (-ful, -less, -ness, -ment) bilden und einen Blogeintrag schreiben.',
  voraus: ['en17', 'j2u7', 'j4u7'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'Z4b', 'S4a', 'S4b', 'M', 'K'],
  inhalt: [
    { h: 'Vorsilben (prefixes): Wörter ändern ihre Bedeutung', html: `
      <p>Mit einer <b>Vorsilbe</b> (prefix) vor dem Wort änderst du seine Bedeutung, ohne ein neues Wort zu lernen. Die wichtigsten:</p>
      ${tab(['Vorsilbe', 'Bedeutung', 'Beispiele'], [
        ['<b>un-</b>', 'nicht, das Gegenteil', V('happy → unhappy') + ' · ' + V('fair → unfair') + ' · ' + V('tidy → untidy') + ' · ' + V('lucky → unlucky')],
        ['<b>dis-</b>', 'nicht, das Gegenteil', V('like → dislike') + ' · ' + V('agree → disagree') + ' · ' + V('appear → disappear')],
        ['<b>in- / im- / il- / ir-</b>', 'nicht', V('possible → impossible') + ' · ' + V('correct → incorrect') + ' · ' + V('legal → illegal')],
        ['<b>re-</b>', 'noch einmal, zurück', V('write → rewrite') + ' · ' + V('use → reuse') + ' · ' + V('build → rebuild')],
        ['<b>mis-</b>', 'falsch', V('understand → misunderstand') + ' · ' + V('spell → misspell')],
        ['<b>pre-</b>', 'vor', V('historic → prehistoric') + ' · ' + V('heat → preheat')],
        ['<b>over- / under-</b>', 'zu viel / zu wenig', V('cook → overcook') + ' · ' + V('estimate → underestimate')]
      ])}
      <p>Die Schreibung des Wortes bleibt unverändert: <i>un + natural = unnatural</i> (zwei n!), <i>dis + appear = disappear</i> (ein s, zwei p). Ob <i>in-, im-, il-, ir-</i> richtig ist, musst du bei jedem Wort <b>nachsehen</b> (Wörterbuch).</p>` },
    { h: 'Nachsilben (suffixes): neue Wortarten', html: `
      <p>Mit einer <b>Nachsilbe</b> (suffix) bildest du aus einem Wort ein <b>neues</b> mit anderer Wortart:</p>
      ${tab(['Nachsilbe', 'Wirkung', 'Beispiele'], [
        ['<b>-ful</b>', 'voll von (Adjektiv)', V('help → helpful') + ' · ' + V('care → careful') + ' · ' + V('beauty → beautiful')],
        ['<b>-less</b>', 'ohne (Adjektiv)', V('help → helpless') + ' · ' + V('care → careless') + ' · ' + V('home → homeless')],
        ['<b>-ness</b>', 'Zustand (Nomen)', V('happy → happiness') + ' · ' + V('kind → kindness') + ' · ' + V('ill → illness')],
        ['<b>-ment</b>', 'Ergebnis (Nomen)', V('move → movement') + ' · ' + V('enjoy → enjoyment') + ' · ' + V('agree → agreement')],
        ['<b>-er / -or</b>', 'Person (Nomen)', V('teach → teacher') + ' · ' + V('act → actor') + ' · ' + V('visit → visitor')],
        ['<b>-ly</b>', 'Adverb', V('quick → quickly') + ' · ' + V('careful → carefully')],
        ['<b>-able / -ible</b>', 'möglich zu …', V('drink → drinkable') + ' · ' + V('enjoy → enjoyable')]
      ])}
      <p>Mit einem <b>Wortfamilien-Gedanken</b> lernst du schneller: <i>care → careful → carefully → careless → carelessly → carer.</i> Achte auf die Schreibung: <i>happy → happiness</i> (y wird i), <i>beauty → beautiful</i>, <i>enjoy → enjoyable</i>.</p>` },
    { h: 'Ferienpläne: Sommer in der Welt', html: `
      <p>Über <b>Ferienpläne</b> sprichst du mit <b>going to</b> (Plan), dem <b>Present Progressive</b> (fest vereinbart) und dem <b>Present Simple</b> (Fahrplan):</p>
      ${tab(['Situation', 'Satz'], [
        ['Plan', V('I’m going to visit my grandparents in July.')],
        ['fest vereinbart', V('We’re flying to Spain on 3 July.')],
        ['Fahrplan', V('Our train leaves at seven.')],
        ['Möglichkeit', V('We might go camping.') + ' · ' + V('I might not have time.')],
        ['fragen', V('What are your plans for the summer?') + ' · ' + V('Where are you going this year?')]
      ])}
      <p>Der Sommer wird überall anders gefeiert (alles allgemein und sachlich): In Großbritannien gibt es <b>Open-Air-Festivals</b> und das Tennisturnier in Wimbledon; in Südindien feiern Menschen im Sommer Feste mit Musik und Tanz; in Österreich gibt es Freibäder, Wanderungen und Seefeste. ${V('festival')} · ${V('tournament')} · ${V('campsite')} · ${V('sunscreen')} · ${V('backpack')} · ${V('sightseeing')} · ${V('to relax')} (Festival · Turnier · Campingplatz · Sonnencreme · Rucksack · Sehenswürdigkeiten · sich entspannen).</p>` },
    { h: 'Einen Blogeintrag für die Schulzeitung schreiben', html: `
      <p>Ein <b>Blogeintrag</b> klingt <b>persönlich und locker</b> und spricht die Leserinnen und Leser direkt an. Er hat eine <b>Überschrift</b>, einen <b>Einstieg</b>, einen <b>Hauptteil</b> mit Erlebnissen oder Plänen und einen <b>Schluss</b> mit Frage oder Einladung zum Kommentar.</p>
      <p>Muster (erfunden): <b>My summer plans</b> <i>Hi everyone! Summer is coming and I can’t wait! This year I’m going to spend two weeks at a sailing camp by the lake. I’ve never tried sailing before, so I’m a bit nervous, but I’m also really excited. After that, we’re going to visit my cousins in Salzburg. If the weather is good, we might go hiking in the mountains. What about you? Tell me your plans in the comments! See you soon, Mia</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Einstieg', V('Hi everyone!') + ' · ' + V('I can’t wait for …')],
        ['Pläne', V('This year I’m going to …') + ' · ' + V('We’re flying to …') + ' · ' + V('We might …')],
        ['Gefühle', V('I’m really looking forward to …') + ' · ' + V('I’m a bit nervous, but …')],
        ['Schluss', V('What about you?') + ' · ' + V('Tell me your plans in the comments!')]
      ])}
      <p><b>Aussprache (Wortbetonung):</b> Bei <b>un-</b> und <b>dis-</b> liegt die Betonung meist auf dem Wortstamm (<i>unˈhappy, disˈagree</i>), bei <b>-ful, -less, -ness</b> bleibt die Betonung auf dem Stamm (<i>ˈhelpful, ˈcareless</i>).</p>` }
  ],
  merke: `<ul>
    <li><b>Vorsilben:</b> <i>un-, dis-, in-/im-/il-/ir-</i> = nicht · <i>re-</i> = noch einmal · <i>mis-</i> = falsch · <i>pre-</i> = vor.</li>
    <li><b>Nachsilben:</b> <i>-ful</i> = voll von · <i>-less</i> = ohne · <i>-ness, -ment</i> = Nomen · <i>-er, -or</i> = Person · <i>-ly</i> = Adverb.</li>
    <li>Wortfamilie: <i>care – careful – careless – carelessly</i>.</li>
    <li>Ferienpläne: <i>going to</i> (Plan), <i>I’m flying on …</i> (fest), Present Simple (Fahrplan), <i>might</i> (Möglichkeit).</li>
    <li>Blog: persönlich, Leser ansprechen, Gefühle zeigen, Schluss mit Frage.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('unpossible')}</s> → ${E('impossible')} · <s>${E('disapear')}</s> → ${E('disappear')} · <s>${E('helpfull')}</s> → ${E('helpful')} · <s>${E('happyness')}</s> → ${E('happiness')} · <s>${E('I’m going to visiting my cousins.')}</s> → ${E('I’m going to visit my cousins.')} · <s>${E('carefull')}</s> → ${E('careful')} (im Wort nur ein l)</p>`,
  eltern: `<ul>
    <li><b>Vor- und Nachsilben</b> sind ein sehr effektiver Weg, den Wortschatz zu erweitern: Aus einem Wort werden fünf. Fragen Sie Ihr Kind: „Wie heißt das Gegenteil von happy?“ – „unhappy“.</li>
    <li>Die Rechtschreibung ist die Hauptschwierigkeit (<i>helpful</i> mit einem l, <i>disappear</i>, <i>unnecessary</i>). Üben Sie mit dem <b>Diktat</b> und mit dem Wörterbuch.</li>
    <li>Ferienpläne sind ein schönes Gesprächsthema. Lassen Sie Ihr Kind einen kurzen Blogeintrag über die eigenen Pläne schreiben (ohne Namen oder Ortsangaben ins Netz zu stellen).</li>
    <li>Die Beispiele zu Festivals und Sommerfesten im Kapitel sind allgemein und erfunden gehalten.</li></ul>`,
  karten: [
    ['unhappy', 'unglücklich'], ['unfair', 'unfair'], ['dislike', 'nicht mögen'], ['disagree', 'nicht zustimmen'], ['impossible', 'unmöglich'], ['incorrect', 'falsch'], ['rewrite', 'neu schreiben'], ['reuse', 'wiederverwenden'],
    ['misunderstand', 'missverstehen'], ['prehistoric', 'prähistorisch'], ['helpful', 'hilfreich'], ['helpless', 'hilflos'], ['careful', 'vorsichtig'], ['careless', 'unvorsichtig'], ['happiness', 'Glück'], ['kindness', 'Freundlichkeit'],
    ['movement', 'Bewegung'], ['visitor', 'Besucher/in'], ['festival', 'Festival'], ['campsite', 'Campingplatz'], ['sunscreen', 'Sonnencreme'], ['sightseeing', 'Sehenswürdigkeiten besichtigen'], ['I can’t wait for …', 'Ich kann es kaum erwarten …'],
    ['I’m looking forward to …', 'Ich freue mich auf …']
  ],
  pool: [
    A('Wie heißt das Gegenteil von „happy“?', ['unhappy', 'dishappy', 'inhappy', 'mishappy'], 0, 'un + happy.'),
    A('Wie heißt das Gegenteil von „agree“?', ['disagree', 'unagree', 'misagree', 'reagree'], 0, 'dis + agree.'),
    A('Wie heißt das Gegenteil von „possible“?', ['impossible', 'unpossible', 'dispossible', 'mispossible'], 0, 'im + possible.'),
    A('Was bedeutet „rewrite“?', ['neu schreiben', 'falsch schreiben', 'vorher schreiben', 'nicht schreiben'], 0, 're- = noch einmal.'),
    A('Was bedeutet „misunderstand“?', ['missverstehen', 'nicht verstehen wollen', 'zu viel verstehen', 'vorher verstehen'], 0, 'mis- = falsch.'),
    A('Was bedeutet „helpless“?', ['hilflos', 'hilfreich', 'hilfsbereit', 'Hilfe'], 0, '-less = ohne.'),
    A('Was bedeutet „careful“?', ['vorsichtig', 'sorglos', 'unvorsichtig', 'pflegebedürftig'], 0, '-ful = voll von.'),
    A('Wie heißt das Nomen zu „kind“?', ['kindness', 'kindly', 'kindful', 'kinder'], 0, 'kind + ness.'),
    A('Wie heißt das Nomen zu „happy“?', ['happiness', 'happyness', 'happyment', 'happily'], 0, 'y → i + ness.'),
    A('Wie heißt eine Person, die „visit“ (besucht)?', ['visitor', 'visiting', 'visitless', 'visitful'], 0, 'visit + or.'),
    A('Welcher Satz ist richtig?', ['I’m going to visit my cousins.', 'I’m going to visiting my cousins.', 'I’m going visit my cousins.', 'I go to visit my cousins.'], 0, 'going to + Grundform.'),
    A('Welcher Satz zeigt etwas fest Vereinbartes?', ['We’re flying to Spain on 3 July.', 'We might fly to Spain.', 'We fly to Spain someday.', 'We flew to Spain.'], 0, 'Present Progressive.'),
    A('Wie sagst du „Ich kann es kaum erwarten“?', ['I can’t wait.', 'I can wait not.', 'I can’t waiting.', 'I don’t can wait.'], 0, 'I can’t wait.'),
    A('Wie schließt du einen Blogeintrag?', ['What about you? Tell me in the comments!', 'Yours faithfully.', 'That’s all I have to say.', 'Goodbye forever.'], 0, 'Leser einladen.'),
    A('Wie schreibst du richtig?', ['helpful', 'helpfull', 'helpfulle', 'helppful'], 0, 'nur ein l.'),
    Z('Vorsilbe: Welche Bedeutung?', ['nicht', 'noch einmal', 'falsch'], [['unfair', 0], ['disagree', 0], ['impossible', 0], ['rewrite', 1], ['rebuild', 1], ['misspell', 2]], 'un-, dis-, im- = nicht; re- = noch einmal; mis- = falsch.'),
    Z('Nachsilbe: Welche Wortart?', ['Adjektiv', 'Nomen', 'Adverb'], [['helpful', 0], ['careless', 0], ['kindness', 1], ['movement', 1], ['quickly', 2], ['carefully', 2]], '-ful, -less Adjektiv; -ness, -ment Nomen; -ly Adverb.'),
    Z('Mit -ful oder -less?', ['-ful (voll von)', '-less (ohne)'], [['beauty', 0], ['colour', 0], ['wonder', 0], ['home', 1], ['sleep', 1], ['end', 1]], 'beautiful, colourful, wonderful / homeless, sleepless, endless.'),
    Z('Plan oder Möglichkeit?', ['Plan', 'Möglichkeit'], [['I’m going to swim.', 0], ['We’re flying on Friday.', 0], ['We might go camping.', 1], ['It could rain.', 1]], 'Plan vs. Möglichkeit.'),
    L('The opposite of “fair” is ___. (un-)', ['unfair'], 'un + fair.', 'Bilde das Gegenteil.'),
    L('The opposite of “like” is ___. (dis-)', ['dislike'], 'dis + like.', 'Bilde das Gegenteil.'),
    L('The opposite of “correct” is ___. (in-)', ['incorrect'], 'in + correct.', 'Bilde das Gegenteil.'),
    L('You write something again: you ___ it. (re-)', ['rewrite'], 're + write.', 'Bilde das Wort.'),
    L('A person who is without hope is ___. (-less)', ['hopeless'], 'hope + less.', 'Bilde das Adjektiv.'),
    L('A person who always helps is ___. (-ful)', ['helpful'], 'help + ful.', 'Bilde das Adjektiv.'),
    L('The noun of “enjoy” is ___. (-ment)', ['enjoyment'], 'enjoy + ment.', 'Bilde das Nomen.'),
    L('The noun of “kind” is ___. (-ness)', ['kindness'], 'kind + ness.', 'Bilde das Nomen.'),
    L('A ___ is someone who visits. (-or)', ['visitor'], 'visit + or.', 'Bilde das Nomen.'),
    L('I’m really looking ___ to the holidays. (forward)', ['forward'], 'looking forward to.', 'Setze das fehlende Wort ein.'),
    L('We’re ___ to visit my cousins in July. (going)', ['going'], 'going to.', 'Setze das fehlende Wort ein.'),
    L('We ___ go camping if the weather is good. (might)', ['might', 'may', 'could'], 'might.', 'Setze ein Modalverb ein.'),
    K('Klicke alle Wörter mit Vorsilbe un- oder dis- an.', 'He was *unhappy* and *disagreed* with the *unfair* rule but she *disliked* it too and was happy', 'unhappy, disagreed, unfair, disliked.'),
    K('Klicke alle Wörter mit der Nachsilbe -ful oder -less an.', 'The *careful* and *helpful* guide met a *homeless* man and gave a *hopeless* look', 'careful, helpful, homeless, hopeless.'),
    K('Klicke alle Ferienwörter an.', 'We packed our *backpack* and *sunscreen* and went to a *campsite* and a *festival*', 'backpack, sunscreen, campsite, festival.'),
    K('Klicke alle Wörter an, die Gefühle zeigen.', 'I’m really *excited* and a bit *nervous* but also *proud* and I can’t wait', 'excited, nervous, proud.'),
    S('Ordne die Wörter zu einem Satz.', ['I’m', 'going', 'to', 'visit', 'my', 'cousins'], 'I’m going to visit my cousins.', true),
    S('Ordne die Wörter zu einem Satz.', ['We’re', 'flying', 'to', 'Spain', 'on', 'Friday'], 'We’re flying to Spain on Friday.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'can’t', 'wait', 'for', 'summer'], 'I can’t wait for summer.', true),
    S('Ordne die Wörter zu einem Satz.', ['What', 'are', 'your', 'plans', 'for', 'the', 'summer'], 'What are your plans for the summer?', true),
    H('Hi everyone! This year I’m going to spend two weeks at a sailing camp. I’ve never tried sailing before, so I’m a bit nervous.', 'Was möchte die Person tun?', ['in einem Segelcamp Urlaub machen', 'in den Bergen wandern', 'ihre Cousins besuchen', 'ans Meer fliegen'], 0, 'sailing camp.'),
    H('We might go camping, but it depends on the weather. If it rains, we will stay at home.', 'Wann bleiben sie zu Hause?', ['wenn es regnet', 'wenn es heiß ist', 'wenn sie müde sind', 'wenn sie kein Zelt haben'], 0, 'If it rains.'),
    H('He was unhappy about the unfair rule, but she thought it was helpful.', 'Wer fand die Regel gut?', ['sie', 'er', 'beide', 'niemand'], 0, 'she thought it helpful.'),
    D('I can’t wait for summer.', ['I can’t wait for summer.', 'I cannot wait for summer.'], 'Ich kann den Sommer kaum erwarten.'),
    D('It is impossible.', ['It is impossible.', 'It’s impossible.'], 'Es ist unmöglich.'),
    D('She is careful and helpful.', ['She is careful and helpful.', 'She’s careful and helpful.'], 'Sie ist vorsichtig und hilfsbereit.')
  ]
});
