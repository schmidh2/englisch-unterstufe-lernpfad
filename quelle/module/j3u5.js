/* More! 3, Unit 5: Superstitions (First Conditional, unless, Glück und Aberglaube). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u5'), {
  kurz: 'Über Aberglauben und Glück sprechen, den First Conditional (if + Present, will) und unless verwenden und einen Text oder ein Gespräch über Aberglauben schreiben.',
  voraus: ['en11', 'en17', 'j3u3'],
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'First Conditional: Was passiert, wenn …?', html: `
      <p>Der <b>First Conditional</b> (Bedingungssatz Typ 1) beschreibt etwas, das in der <b>Zukunft wirklich eintreten kann</b>: <i>If it rains, we will stay at home.</i> Er besteht aus einem <b>if-Satz</b> (Bedingung) mit dem <b>Present Simple</b> und einem <b>Hauptsatz</b> mit <b>will + Grundform</b>.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('If you break a mirror, you will have bad luck.') + '<br>' + V('She will pass the test if she studies.'), 'Wenn du einen Spiegel zerbrichst, hast du Pech. Sie besteht den Test, wenn sie lernt.'],
        ['Verneinung', V('If you don’t hurry, you won’t catch the bus.'), 'Wenn du dich nicht beeilst, erwischst du den Bus nicht.'],
        ['Frage', V('What will you do if it rains?') + '<br>' + V('Will he come if you ask him?'), 'Was wirst du tun, wenn es regnet? Kommt er, wenn du ihn fragst?'],
        ['Reihenfolge', V('If it rains, we’ll stay at home.') + ' = ' + V('We’ll stay at home if it rains.'), 'Steht der if-Satz vorne, kommt ein Komma.']
      ])}
      <p><b>Wichtig:</b> Im if-Satz steht <b>nie will</b> (<s>If it will rain</s> → <i>If it rains</i>). Statt <i>will</i> kannst du im Hauptsatz auch <i>can, may, might</i> oder einen Befehl verwenden: <i>If you see him, tell him.</i> · <i>If it’s sunny, we might go to the lake.</i></p>` },
    { h: 'unless, as long as, when', html: `
      <p><b>unless</b> bedeutet <b>„wenn nicht“</b> (<i>if … not</i>) und leitet eine Ausnahme ein: <i>Unless you hurry, you’ll miss the bus.</i> = <i>If you don’t hurry, you’ll miss the bus.</i> Nach <i>unless</i> steht <b>kein not</b> (<s>unless you don’t hurry</s>).</p>
      ${tab(['Wort', 'Bedeutung', 'Beispiel'], [
        ['<b>if</b>', 'wenn, falls', V('If I see her, I’ll tell her.')],
        ['<b>unless</b>', 'wenn nicht, außer wenn', V('I won’t go unless you come with me.')],
        ['<b>as long as</b>', 'solange, vorausgesetzt', V('You can borrow it as long as you give it back.')],
        ['<b>when</b>', 'wenn (sicher)', V('When I arrive, I’ll call you.')],
        ['<b>in case</b>', 'für den Fall, dass', V('Take an umbrella in case it rains.')]
      ])}
      <p>Unterschied <i>if</i> und <i>when</i>: Mit <b>when</b> ist es <b>sicher</b> (<i>When I get home, I’ll eat.</i> – ich komme heim), mit <b>if</b> ist es <b>unsicher</b> (<i>If I get home early, I’ll eat.</i> – vielleicht).</p>` },
    { h: 'Glück und Aberglaube', html: `
      <p><b>Aberglaube</b> heißt <b>superstition</b>. Viele Menschen glauben an Dinge, die Glück (<i>luck</i>) oder Pech (<i>bad luck</i>) bringen. Wichtig: Das sind <b>Überzeugungen</b>, keine Tatsachen. Beispiele, die auch in Österreich bekannt sind:</p>
      ${tab(['Glück bringt …', 'Pech bringt …'], [
        [V('a four-leaf clover') + ' (vierblättriges Kleeblatt)', V('breaking a mirror') + ' (einen Spiegel zerbrechen)'],
        [V('a ladybird') + ' (Marienkäfer) · ' + V('a chimney sweep') + ' (Schornsteinfeger)', V('a black cat crossing your path') + ' (schwarze Katze von links)'],
        [V('finding a penny') + ' (eine Münze finden)', V('walking under a ladder') + ' (unter einer Leiter durchgehen)'],
        [V('crossing your fingers') + ' (Daumen drücken)', V('Friday the 13th') + ' (Freitag der 13.)']
      ])}
      <p>Mehr Wortschatz: ${V('lucky')} · ${V('unlucky')} · ${V('lucky charm')} (Glücksbringer) · ${V('to touch wood')} (auf Holz klopfen) · ${V('to believe in')} · ${V('to make a wish')} · ${V('to come true')} · ${V('fortune')} (Schicksal, Glück) · ${V('nonsense')}. Eine Meinung dazu: <i>I don’t really believe in superstitions, but I always cross my fingers before a test. If I touch wood, nothing bad will happen.</i></p>` },
    { h: 'Ein Gespräch und eine Liste über Aberglauben schreiben', html: `
      <p>Für die <b>Liste</b> gibst du je Aberglaube zwei Dinge an: <b>was man tut</b> und <b>was passiert</b>. Verwende dafür den First Conditional:</p>
      <p><i>1. If you see a four-leaf clover, you will have good luck. 2. If you break a mirror, you will have seven years of bad luck. 3. If you cross your fingers, your wish will come true. 4. If a black cat crosses your path, you’ll have bad luck, but only in some countries!</i></p>
      <p>Im <b>Dialog</b> darfst du eine eigene Meinung zeigen:</p>
      <p><i>– Are you superstitious? – A bit. I always touch wood before a test. – Do you think it helps? – No, but if I don’t do it, I’ll feel nervous. – I don’t believe in it. I think if you study well, you’ll do well. – You’re probably right, but I’ll still touch wood!</i></p>
      ${tab(['Funktion', 'Sätze'], [
        ['Fragen', V('Are you superstitious?') + ' · ' + V('Do you believe in luck?')],
        ['Zugeben', V('A bit.') + ' · ' + V('I know it’s silly, but …')],
        ['Zweifeln', V('I don’t believe in it.') + ' · ' + V('I think it’s nonsense.')],
        ['Folgern', V('If you …, you’ll …')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>First Conditional:</b> <i>if + Present Simple, will + Grundform</i> (<i>If it rains, we will stay home.</i>).</li>
    <li>Im if-Satz <b>nie will</b>. Steht der if-Satz vorne → Komma.</li>
    <li><b>unless</b> = if … not (<i>Unless you hurry, you’ll miss it.</i>) – ohne zweites not.</li>
    <li><b>when</b> = sicher, <b>if</b> = unsicher; <b>as long as</b> = solange; <b>in case</b> = für den Fall, dass.</li>
    <li>Aberglaube = <i>superstition</i>; <i>lucky / unlucky, luck, bad luck.</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('If it will rain, we will stay home.')}</s> → ${E('If it rains, we will stay home.')} · <s>${E('If I will see her, I will tell her.')}</s> → ${E('If I see her, I will tell her.')} · <s>${E('Unless you don’t hurry, you will miss it.')}</s> → ${E('Unless you hurry, you will miss it.')} · <s>${E('If you will break a mirror, you will have bad luck.')}</s> → ${E('If you break a mirror, you will have bad luck.')} · <s>${E('I’ll call you if I will arrive.')}</s> → ${E('I’ll call you when I arrive.')}</p>`,
  eltern: `<ul>
    <li>Der <b>First Conditional</b> entspricht dem deutschen „Wenn … , dann …“. Der große Unterschied: Im Englischen steht im Nebensatz das <b>Present</b> (nicht Zukunft): <i>If it rains …</i> (nicht <i>if it will rain</i>).</li>
    <li>Üben Sie im Alltag: „What will you do if it rains tomorrow?“ – „If it rains, I’ll …“</li>
    <li>Aberglaube ist ein lustiges Gesprächsthema. Die Beispiele sind weit bekannt; die Gespräche im Kapitel sind erfunden.</li>
    <li><b>unless</b> ist schwierig (wenn nicht): Üben Sie mit <i>if … not</i> als Umschreibung.</li></ul>`,
  karten: [
    ['superstition', 'Aberglaube'], ['luck', 'Glück'], ['bad luck', 'Pech'], ['lucky', 'glücklich, mit Glück'], ['unlucky', 'unglücklich, mit Pech'], ['lucky charm', 'Glücksbringer'], ['touch wood', 'auf Holz klopfen'],
    ['cross your fingers', 'Daumen drücken'], ['make a wish', 'sich etwas wünschen'], ['come true', 'wahr werden'], ['four-leaf clover', 'vierblättriges Kleeblatt'], ['ladybird', 'Marienkäfer'], ['mirror', 'Spiegel'],
    ['ladder', 'Leiter'], ['believe in', 'glauben an'], ['unless', 'wenn nicht, außer wenn'], ['as long as', 'solange'], ['in case', 'für den Fall, dass'], ['If it rains, we’ll stay home.', 'Wenn es regnet, bleiben wir zu Hause.'],
    ['I think it’s nonsense.', 'Ich halte es für Unsinn.'], ['Are you superstitious?', 'Bist du abergläubisch?'], ['fortune', 'Schicksal, Glück'], ['chimney sweep', 'Schornsteinfeger'], ['Friday the 13th', 'Freitag der 13.']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['If it rains, we will stay home.', 'If it will rain, we will stay home.', 'If it rained, we will stay home.', 'If it rains, we stay home tomorrow will.'], 0, 'if + Present, will.'),
    A('Welcher Satz ist richtig?', ['If I see her, I will tell her.', 'If I will see her, I will tell her.', 'If I saw her, I will tell her.', 'If I see her, I told her.'], 0, 'if + Present.'),
    A('Wie bildest du die Verneinung?', ['If you don’t hurry, you won’t catch the bus.', 'If you won’t hurry, you don’t catch the bus.', 'If you not hurry, you not catch the bus.', 'If you don’t hurry, you didn’t catch the bus.'], 0, 'don’t / won’t.'),
    A('Was bedeutet „unless“?', ['wenn nicht', 'bis', 'weil', 'während'], 0, 'unless = if … not.'),
    A('Welcher Satz ist richtig?', ['Unless you hurry, you’ll miss the bus.', 'Unless you don’t hurry, you’ll miss the bus.', 'Unless you will hurry, you’ll miss the bus.', 'Unless you hurry not, you’ll miss the bus.'], 0, 'kein not.'),
    A('Welcher Satz sagt dasselbe? „If you don’t study, you’ll fail.“', ['Unless you study, you’ll fail.', 'Unless you don’t study, you’ll fail.', 'If you study unless, you’ll fail.', 'Unless you studied, you’ll fail.'], 0, 'unless = if not.'),
    A('Wo steht ein Komma?', ['If it rains, we’ll stay home.', 'We’ll stay home, if it rains.', 'If, it rains we’ll stay home.', 'If it rains we’ll, stay home.'], 0, 'if-Satz vorne → Komma.'),
    A('Welches Wort passt: „I’ll call you ___ I arrive.“ (sicher)', ['when', 'if', 'unless', 'as long as'], 0, 'when = sicher.'),
    A('Was bedeutet „as long as“?', ['solange', 'sobald', 'bis', 'obwohl'], 0, 'as long as = solange.'),
    A('Was bedeutet „superstition“?', ['Aberglaube', 'Überraschung', 'Vermutung', 'Vorsicht'], 0, 'superstition.'),
    A('Was bedeutet „touch wood“?', ['auf Holz klopfen', 'Holz anfassen müssen', 'Holz sammeln', 'ein Haus bauen'], 0, 'touch wood.'),
    A('Was bedeutet „cross your fingers“?', ['Daumen drücken', 'Finger kreuzen, um zu streiten', 'Hände falten', 'etwas zählen'], 0, 'Daumen drücken.'),
    A('Wie sagst du „glauben an“?', ['believe in', 'believe on', 'believe at', 'believe by'], 0, 'believe in.'),
    A('Welcher Satz drückt eine Möglichkeit statt Sicherheit aus?', ['If it’s sunny, we might go to the lake.', 'If it’s sunny, we will go to the lake.', 'If it’s sunny, we went to the lake.', 'If it were sunny, we go to the lake.'], 0, 'might.'),
    A('Was bringt (nach dem Aberglauben) Pech?', ['einen Spiegel zerbrechen', 'ein vierblättriges Kleeblatt finden', 'einen Marienkäfer sehen', 'Daumen drücken'], 0, 'breaking a mirror.'),
    Z('Glück oder Pech?', ['Glück', 'Pech'], [['four-leaf clover', 0], ['ladybird', 0], ['chimney sweep', 0], ['broken mirror', 1], ['black cat', 1], ['Friday the 13th', 1]], 'luck / bad luck.'),
    Z('if oder unless?', ['if', 'unless'], [['___ you hurry, you’ll catch the bus.', 0], ['___ you hurry, you’ll miss the bus.', 1], ['___ it rains, we’ll stay home.', 0], ['___ the weather improves, we’ll stay home.', 1]], 'if / unless.'),
    Z('Sicher oder unsicher?', ['when (sicher)', 'if (unsicher)'], [['___ I get home, I’ll eat.', 0], ['___ I get home early, I’ll eat.', 1], ['___ the film starts, be quiet.', 0], ['___ it’s sunny, we’ll go out.', 1]], 'when / if.'),
    Z('Welche Form passt in den if-Satz?', ['richtig', 'falsch'], [['If it rains', 0], ['If it will rain', 1], ['If you study', 0], ['If you will study', 1]], 'kein will im if-Satz.'),
    L('If it ___, we will stay home. (rain)', ['rains'], 'Present Simple.', 'Setze die Form ein.'),
    L('If you break a mirror, you ___ have bad luck. (will)', ['will'], 'will + Grundform.', 'Setze das fehlende Wort ein.'),
    L('If you ___ hurry, you won’t catch the bus. (don’t)', ['don’t', 'do not'], 'Verneinung im if-Satz.', 'Setze das fehlende Wort ein.'),
    L('___ you hurry, you will miss the bus. (wenn nicht)', ['Unless'], 'unless.', 'Setze das fehlende Wort ein.'),
    L('I won’t go ___ you come with me. (wenn nicht)', ['unless'], 'unless.', 'Setze das fehlende Wort ein.'),
    L('You can borrow it ___ long as you give it back. (solange)', ['as'], 'as long as.', 'Setze das fehlende Wort ein.'),
    L('Take an umbrella ___ case it rains. (für den Fall)', ['in'], 'in case.', 'Setze das fehlende Wort ein.'),
    L('Do you believe ___ luck?', ['in'], 'believe in.', 'Setze das fehlende Wort ein.'),
    L('She crossed her fingers and made a ___. (Wunsch)', ['wish'], 'wish.', 'Setze das fehlende Wort ein.'),
    L('I hope my wish will come ___. (wahr)', ['true'], 'come true.', 'Setze das fehlende Wort ein.'),
    L('What will you do if it ___ tomorrow? (rain)', ['rains'], 'if + Present.', 'Setze die Form ein.'),
    L('If I ___ her, I will tell her. (see)', ['see'], 'if + Present.', 'Setze die Form ein.'),
    K('Klicke alle Glücksbringer an.', 'A *four-leaf* *clover* and a *ladybird* and a *chimney* *sweep* bring luck but a broken mirror does not', 'four-leaf clover, ladybird, chimney sweep.'),
    K('Klicke alle Bedingungswörter an.', '*If* you hurry and *unless* it rains we can go and *as* *long* *as* you are ready', 'If, unless, as long as.'),
    K('Klicke alle Verben im Present Simple im if-Satz an.', 'If it *rains* we stay home and if you *study* you will pass and if he *comes* we will start', 'rains, study, comes.'),
    K('Klicke alle Wörter an, die zu Aberglauben passen.', 'A *superstition* is a belief in *luck* and *bad* *luck* and a *lucky* *charm*', 'superstition, luck, bad luck, lucky, charm.'),
    S('Ordne die Wörter zu einem Satz.', ['If', 'it', 'rains', 'we', 'will', 'stay', 'home'], 'If it rains we will stay home.', true),
    S('Ordne die Wörter zu einem Satz.', ['You', 'will', 'have', 'bad', 'luck', 'if', 'you', 'break', 'a', 'mirror'], 'You will have bad luck if you break a mirror.', true),
    S('Ordne die Wörter zu einem Satz.', ['Unless', 'we', 'hurry', 'you', 'will', 'miss', 'the', 'bus'], 'Unless we hurry you will miss the bus.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'will', 'you', 'do', 'if', 'it', 'rains'], 'What will you do if it rains?', true),
    H('If you break a mirror, you will have seven years of bad luck. But I don’t believe in it. I think it’s nonsense.', 'Was denkt die Person?', ['Es ist Unsinn.', 'Es stimmt.', 'Sie hat Angst.', 'Sie weiß es nicht.'], 0, 'nonsense.'),
    H('Are you superstitious? – A bit. I always touch wood before a test.', 'Wann klopft die Person auf Holz?', ['vor einem Test', 'nach einem Test', 'beim Essen', 'am Abend'], 0, 'before a test.'),
    H('Take an umbrella in case it rains. And unless you hurry, you’ll miss the bus.', 'Was soll man mitnehmen?', ['einen Regenschirm', 'eine Jacke', 'einen Hut', 'Geld'], 0, 'umbrella.'),
    D('If it rains, we will stay home.', ['If it rains, we will stay home.', 'If it rains, we’ll stay home.'], 'Wenn es regnet, bleiben wir zu Hause.'),
    D('Unless you hurry, you’ll miss the bus.', ['Unless you hurry, you’ll miss the bus.', 'Unless you hurry, you will miss the bus.'], 'Wenn du dich nicht beeilst, verpasst du den Bus.'),
    D('Are you superstitious?', ['Are you superstitious?'], 'Bist du abergläubisch?')
  ]
});
