/* Vor- und Nachsilben, eine Woche ohne Bildschirm, Blogeintrag. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u13'), {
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
    { h: 'Eine Woche ohne Bildschirm: planen', html: `
      <p>Eine Klasse probiert (erfunden) eine <b>bildschirmfreie Woche</b> (screen-free week). Über solche <b>Pläne</b> sprichst du mit <b>going to</b> (Plan), dem <b>Present Progressive</b> (fest vereinbart) und dem <b>Present Simple</b> (fester Termin):</p>
      ${tab(['Situation', 'Satz'], [
        ['Plan', V('I’m going to read more.')],
        ['fest vereinbart', V('We’re meeting at the park on Friday.')],
        ['fester Termin', V('The week starts on Monday at eight.')],
        ['Möglichkeit', V('We might play cards.') + ' · ' + V('I might not manage it.')],
        ['fragen', V('What are your plans for the week?') + ' · ' + V('What are you doing on Friday?')]
      ])}
      <p>Beim Thema Bildschirm stecken viele Wörter voller Vor- und Nachsilben: ${V('to disconnect')} · ${V('to reconnect')} · ${V('to unplug')} · ${V('restless')} · ${V('sleepless')} · ${V('boredom')} · ${V('loneliness')} · ${V('enjoyable')} (trennen · wieder verbinden · ausstecken · unruhig · schlaflos · Langeweile · Einsamkeit · angenehm, unterhaltsam). Findest du die Bausteine?</p>` },
    { h: 'Einen Blogeintrag für die Schulzeitung schreiben', html: `
      <p>Ein <b>Blogeintrag</b> klingt <b>persönlich und locker</b> und spricht die Leserinnen und Leser direkt an. Er hat eine <b>Überschrift</b>, einen <b>Einstieg</b>, einen <b>Hauptteil</b> mit Erlebnissen oder Plänen und einen <b>Schluss</b> mit Frage oder Einladung zum Kommentar.</p>
      <p>Muster (erfunden): <b>Seven days unplugged</b> <i>Hi everyone! On Monday my class is starting a screen-free week. Impossible? We’ll see! I’m going to put my phone into a shoebox and give it to my grandma. I’m a bit nervous, because I’m hopeless without my alarm app, but I’m also curious. On Wednesday we’re meeting to play board games, and I might even finish my unfinished model ship. What about you? Could you do it? Tell me in the comments – I’ll read them in a week! Mia</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Einstieg', V('Hi everyone!') + ' · ' + V('I can’t wait for …')],
        ['Pläne', V('This week I’m going to …') + ' · ' + V('We’re meeting on …') + ' · ' + V('We might …')],
        ['Gefühle', V('I’m really looking forward to …') + ' · ' + V('I’m a bit nervous, but …')],
        ['Schluss', V('What about you?') + ' · ' + V('Tell me in the comments!')]
      ])}
      <p><b>Aussprache (Wortbetonung):</b> Bei <b>un-</b> und <b>dis-</b> liegt die Betonung meist auf dem Wortstamm (<i>unˈhappy, disˈagree</i>), bei <b>-ful, -less, -ness</b> bleibt die Betonung auf dem Stamm (<i>ˈhelpful, ˈcareless</i>).</p>` }
  ],
  merke: `<ul>
    <li><b>Vorsilben:</b> <i>un-, dis-, in-/im-/il-/ir-</i> = nicht · <i>re-</i> = noch einmal · <i>mis-</i> = falsch · <i>pre-</i> = vor.</li>
    <li><b>Nachsilben:</b> <i>-ful</i> = voll von · <i>-less</i> = ohne · <i>-ness, -ment</i> = Nomen · <i>-er, -or</i> = Person · <i>-ly</i> = Adverb.</li>
    <li>Wortfamilie: <i>care – careful – careless – carelessly</i>.</li>
    <li>Pläne: <i>going to</i> (Plan), <i>We’re meeting on …</i> (fest), Present Simple (fester Termin), <i>might</i> (Möglichkeit).</li>
    <li>Blog: persönlich, Leser ansprechen, Gefühle zeigen, Schluss mit Frage.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('unpossible')}</s> → ${E('impossible')} · <s>${E('disapear')}</s> → ${E('disappear')} · <s>${E('helpfull')}</s> → ${E('helpful')} · <s>${E('happyness')}</s> → ${E('happiness')} · <s>${E('I’m going to visiting my cousins.')}</s> → ${E('I’m going to visit my cousins.')} · <s>${E('carefull')}</s> → ${E('careful')} (im Wort nur ein l)</p>`,
  eltern: `<ul>
    <li><b>Vor- und Nachsilben</b> sind ein sehr effektiver Weg, den Wortschatz zu erweitern: Aus einem Wort werden fünf. Fragen Sie Ihr Kind: „Wie heißt das Gegenteil von happy?“ – „unhappy“.</li>
    <li>Die Rechtschreibung ist die Hauptschwierigkeit (<i>helpful</i> mit einem l, <i>disappear</i>, <i>unnecessary</i>). Üben Sie mit dem <b>Diktat</b> und mit dem Wörterbuch.</li>
    <li>Probieren Sie gemeinsam einen Abend ohne Bildschirm aus. Danach schreibt Ihr Kind einen kurzen Blogeintrag darüber (ohne Namen oder Ortsangaben ins Netz zu stellen).</li>
    <li>Die Klasse und der Blogeintrag im Kapitel sind erfunden.</li></ul>`,
  karten: [
    ['unhappy', 'unglücklich'], ['unfair', 'unfair'], ['dislike', 'nicht mögen'], ['disagree', 'nicht zustimmen'], ['impossible', 'unmöglich'], ['incorrect', 'falsch'], ['rewrite', 'neu schreiben'], ['reuse', 'wiederverwenden'],
    ['misunderstand', 'missverstehen'], ['prehistoric', 'prähistorisch'], ['helpful', 'hilfreich'], ['helpless', 'hilflos'], ['careful', 'vorsichtig'], ['careless', 'unvorsichtig'], ['happiness', 'Glück'], ['kindness', 'Freundlichkeit'],
    ['movement', 'Bewegung'], ['visitor', 'Besucher/in'], ['disconnect', 'trennen'], ['unplug', 'ausstecken'], ['restless', 'unruhig'], ['boredom', 'Langeweile'], ['I can’t wait for …', 'Ich kann es kaum erwarten …'],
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
    A('Welcher Satz zeigt etwas fest Vereinbartes?', ['We’re meeting at the park on Friday.', 'We might meet at the park.', 'We meet at the park someday.', 'We met at the park.'], 0, 'Present Progressive.'),
    A('Wie sagst du „Ich kann es kaum erwarten“?', ['I can’t wait.', 'I can wait not.', 'I can’t waiting.', 'I don’t can wait.'], 0, 'I can’t wait.'),
    A('Wie schließt du einen Blogeintrag?', ['What about you? Tell me in the comments!', 'Yours faithfully.', 'That’s all I have to say about it, bye.', 'Goodbye forever.'], 0, 'Leser einladen.'),
    A('Wie schreibst du richtig?', ['helpful', 'helpfull', 'helpfulle', 'helppful'], 0, 'nur ein l.'),
    Z('Vorsilbe: Welche Bedeutung?', ['nicht', 'noch einmal', 'falsch'], [['unfair', 0], ['disagree', 0], ['impossible', 0], ['rewrite', 1], ['rebuild', 1], ['misspell', 2]], 'un-, dis-, im- = nicht; re- = noch einmal; mis- = falsch.'),
    Z('Nachsilbe: Welche Wortart?', ['Adjektiv', 'Nomen', 'Adverb'], [['helpful', 0], ['careless', 0], ['kindness', 1], ['movement', 1], ['quickly', 2], ['carefully', 2]], '-ful, -less Adjektiv; -ness, -ment Nomen; -ly Adverb.'),
    Z('Mit -ful oder -less?', ['-ful (voll von)', '-less (ohne)'], [['beauty', 0], ['colour', 0], ['wonder', 0], ['home', 1], ['sleep', 1], ['end', 1]], 'beautiful, colourful, wonderful / homeless, sleepless, endless.'),
    Z('Plan oder Möglichkeit?', ['Plan', 'Möglichkeit'], [['I’m going to read.', 0], ['We’re meeting on Friday.', 0], ['We might play cards.', 1], ['It could be difficult.', 1]], 'Plan vs. Möglichkeit.'),
    L('The opposite of “fair” is ___. (un-)', ['unfair'], 'un + fair.', 'Bilde das Gegenteil.'),
    L('The opposite of “like” is ___. (dis-)', ['dislike'], 'dis + like.', 'Bilde das Gegenteil.'),
    L('The opposite of “correct” is ___. (in-)', ['incorrect'], 'in + correct.', 'Bilde das Gegenteil.'),
    L('You write something again: you ___ it. (re-)', ['rewrite'], 're + write.', 'Bilde das Wort.'),
    L('A person who is without hope is ___. (-less)', ['hopeless'], 'hope + less.', 'Bilde das Adjektiv.'),
    L('A person who always helps is ___. (-ful)', ['helpful'], 'help + ful.', 'Bilde das Adjektiv.'),
    L('The noun of “enjoy” is ___. (-ment)', ['enjoyment'], 'enjoy + ment.', 'Bilde das Nomen.'),
    L('The noun of “kind” is ___. (-ness)', ['kindness'], 'kind + ness.', 'Bilde das Nomen.'),
    L('A ___ is someone who visits. (-or)', ['visitor'], 'visit + or.', 'Bilde das Nomen.'),
    L('I’m really looking ___ to the week. (forward)', ['forward'], 'looking forward to.', 'Setze das fehlende Wort ein.'),
    L('We’re ___ to play board games on Wednesday. (going)', ['going'], 'going to.', 'Setze das fehlende Wort ein.'),
    L('We ___ play cards if we have time. (might)', ['might', 'may', 'could'], 'might.', 'Setze ein Modalverb ein.'),
    K('Klicke alle Wörter mit Vorsilbe un- oder dis- an.', 'He was *unhappy* and *disagreed* with the *unfair* rule but she *disliked* it too and was happy', 'unhappy, disagreed, unfair, disliked.'),
    K('Klicke alle Wörter mit der Nachsilbe -ful oder -less an.', 'The *careful* and *helpful* guide met a *homeless* man and gave a *hopeless* look', 'careful, helpful, homeless, hopeless.'),
    K('Klicke alle Wörter mit einer Vorsilbe an.', 'We *unplugged* the TV and *disconnected* the tablet and *rebuilt* the old model ship', 'unplugged, disconnected, rebuilt.'),
    K('Klicke alle Wörter an, die Gefühle zeigen.', 'I’m really *excited* and a bit *nervous* but also *proud* and I can’t wait', 'excited, nervous, proud.'),
    S('Ordne die Wörter zu einem Satz.', ['I’m', 'going', 'to', 'visit', 'my', 'cousins'], 'I’m going to visit my cousins.', true),
    S('Ordne die Wörter zu einem Satz.', ['We’re', 'meeting', 'at', 'the', 'park', 'on', 'Friday'], 'We’re meeting at the park on Friday.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'can’t', 'wait', 'for', 'Monday'], 'I can’t wait for Monday.', true),
    S('Ordne die Wörter zu einem Satz.', ['What', 'are', 'your', 'plans', 'for', 'the', 'week'], 'What are your plans for the week?', true),
    H('Hi everyone! On Monday my class is starting a screen-free week. I’m going to put my phone into a shoebox.', 'Was macht die Person mit dem Handy?', ['Sie legt es in eine Schuhschachtel.', 'Sie verkauft es.', 'Sie repariert es.', 'Sie nimmt es in die Schule mit.'], 0, 'into a shoebox.'),
    H('We might play board games outside, but it depends on the weather. If it rains, we will stay in the classroom.', 'Wann bleiben sie in der Klasse?', ['wenn es regnet', 'wenn es heiß ist', 'wenn sie müde sind', 'wenn die Spiele fehlen'], 0, 'If it rains.'),
    H('He was unhappy about the unfair rule, but she thought it was helpful.', 'Wer fand die Regel gut?', ['sie', 'er', 'beide', 'niemand'], 0, 'she thought it helpful.'),
    D('I can’t wait for Monday.', ['I can’t wait for Monday.', 'I cannot wait for Monday.'], 'Ich kann den Montag kaum erwarten.'),
    D('It is impossible.', ['It is impossible.', 'It’s impossible.'], 'Es ist unmöglich.'),
    D('She is careful and helpful.', ['She is careful and helpful.', 'She’s careful and helpful.'], 'Sie ist vorsichtig und hilfsbereit.')
  ]
});
