/* First Conditional, unless, Backen und Folgen abschätzen. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u5'), {
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'First Conditional: Was passiert, wenn …?', html: `
      <p>Der <b>First Conditional</b> (Bedingungssatz Typ 1) beschreibt etwas, das in der <b>Zukunft wirklich eintreten kann</b>: <i>If it rains, we will stay at home.</i> Er besteht aus einem <b>if-Satz</b> (Bedingung) mit dem <b>Present Simple</b> und einem <b>Hauptsatz</b> mit <b>will + Grundform</b>.</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('If you forget the sugar, the cake will taste awful.') + '<br>' + V('She will pass the test if she studies.'), 'Wenn du den Zucker vergisst, schmeckt der Kuchen scheußlich. Sie besteht den Test, wenn sie lernt.'],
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
    { h: 'In der Backstube: Was passiert, wenn …?', html: `
      <p>Beim <b>Backen</b> hat jeder Schritt eine <b>Folge</b>. Darum passt der First Conditional hier besonders gut:</p>
      ${tab(['Das geht gut', 'Das geht schief'], [
        [V('to follow the recipe') + ' (sich ans Rezept halten)', V('to forget the sugar') + ' (den Zucker vergessen)'],
        [V('to weigh the flour') + ' (das Mehl abwiegen)', V('to burn the biscuits') + ' (die Kekse verbrennen)'],
        [V('to set a timer') + ' (eine Uhr stellen)', V('to drop an egg') + ' (ein Ei fallen lassen)'],
        [V('to let the cake cool') + ' (den Kuchen auskühlen lassen)', V('to spill the milk') + ' (die Milch verschütten)']
      ])}
      <p>Mehr Wortschatz: ${V('dough')} (Teig) · ${V('baking tray')} (Backblech) · ${V('oven')} (Backrohr) · ${V('bowl')} (Schüssel) · ${V('to stir')} (umrühren) · ${V('to rise')} (aufgehen) · ${V('sticky')} (klebrig) · ${V('recipe')} (Rezept). Eine Meinung dazu: <i>I don’t really like recipes, but I always set a timer. If I forget the time, the biscuits will be black.</i></p>` },
    { h: 'Ein Gespräch und eine Tippliste zum Backen schreiben', html: `
      <p>Für die <b>Tippliste</b> gibst du je Tipp zwei Dinge an: <b>was man tut</b> und <b>was dann passiert</b>. Verwende dafür den First Conditional:</p>
      <p><i>1. If you weigh everything first, you will save time. 2. If the dough is too sticky, a little flour will help. 3. If you don’t set a timer, you will burn the biscuits. 4. If you cut the cake while it’s hot, it will fall apart, but it will still taste good!</i></p>
      <p>Im <b>Dialog</b> darfst du eine eigene Meinung zeigen (erfunden):</p>
      <p><i>– Is the cake ready? – Not yet. If we take it out now, it will be raw inside. – And if we wait too long? – Then it will burn. – Shall I set a timer? – Good idea. Unless we hear it ring, we’ll forget the cake again!</i></p>
      ${tab(['Funktion', 'Sätze'], [
        ['Fragen', V('What will happen if we wait?') + ' · ' + V('Is it ready yet?')],
        ['Warnen', V('Be careful!') + ' · ' + V('If you touch it, you’ll burn your fingers.')],
        ['Zweifeln', V('I’m not sure about that.') + ' · ' + V('I don’t think it will work.')],
        ['Folgern', V('If you …, you’ll …')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>First Conditional:</b> <i>if + Present Simple, will + Grundform</i> (<i>If it rains, we will stay home.</i>).</li>
    <li>Im if-Satz <b>nie will</b>. Steht der if-Satz vorne → Komma.</li>
    <li><b>unless</b> = if … not (<i>Unless you hurry, you’ll miss it.</i>) – ohne zweites not.</li>
    <li><b>when</b> = sicher, <b>if</b> = unsicher; <b>as long as</b> = solange; <b>in case</b> = für den Fall, dass.</li>
    <li>Backen: <i>recipe, dough, oven, flour, to weigh, to stir, to burn.</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('If it will rain, we will stay home.')}</s> → ${E('If it rains, we will stay home.')} · <s>${E('If I will see her, I will tell her.')}</s> → ${E('If I see her, I will tell her.')} · <s>${E('Unless you don’t hurry, you will miss it.')}</s> → ${E('Unless you hurry, you will miss it.')} · <s>${E('If you will forget the sugar, it will taste awful.')}</s> → ${E('If you forget the sugar, it will taste awful.')} · <s>${E('I’ll call you if I will arrive.')}</s> → ${E('I’ll call you when I arrive.')}</p>`,
  eltern: `<ul>
    <li>Der <b>First Conditional</b> entspricht dem deutschen „Wenn … , dann …“. Der große Unterschied: Im Englischen steht im Nebensatz das <b>Present</b> (nicht Zukunft): <i>If it rains …</i> (nicht <i>if it will rain</i>).</li>
    <li>Üben Sie im Alltag: „What will you do if it rains tomorrow?“ – „If it rains, I’ll …“</li>
    <li>Backen oder kochen Sie gemeinsam und fragen Sie dabei: „What will happen if we forget the salt?“ Die Gespräche im Kapitel sind erfunden.</li>
    <li><b>unless</b> ist schwierig (wenn nicht): Üben Sie mit <i>if … not</i> als Umschreibung.</li></ul>`,
  karten: [
    ['recipe', 'Rezept'], ['dough', 'Teig'], ['flour', 'Mehl'], ['oven', 'Backrohr'], ['baking tray', 'Backblech'], ['bowl', 'Schüssel'], ['stir', 'umrühren'],
    ['weigh', 'abwiegen'], ['set a timer', 'eine Uhr stellen'], ['burn', 'verbrennen'], ['spill', 'verschütten'], ['drop', 'fallen lassen'], ['sticky', 'klebrig'],
    ['raw', 'roh'], ['follow the recipe', 'sich ans Rezept halten'], ['unless', 'wenn nicht, außer wenn'], ['as long as', 'solange'], ['in case', 'für den Fall, dass'], ['If it rains, we’ll stay home.', 'Wenn es regnet, bleiben wir zu Hause.'],
    ['I don’t think it will work.', 'Ich glaube nicht, dass es klappt.'], ['Is it ready yet?', 'Ist es schon fertig?'], ['fall apart', 'auseinanderfallen'], ['taste', 'schmecken'], ['Be careful!', 'Sei vorsichtig!']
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
    A('Was bedeutet „recipe“?', ['Rezept', 'Quittung', 'Empfang', 'Teig'], 0, 'recipe = Rezept (receipt = Quittung).'),
    A('Was bedeutet „set a timer“?', ['eine Uhr stellen', 'die Zeit vergessen', 'den Tisch decken', 'pünktlich kommen'], 0, 'set a timer.'),
    A('Was bedeutet „spill the milk“?', ['die Milch verschütten', 'die Milch trinken', 'die Milch kaufen', 'die Milch wärmen'], 0, 'spill = verschütten.'),
    A('Wie sagst du „sich ans Rezept halten“?', ['follow the recipe', 'hold the recipe', 'go the recipe', 'stop the recipe'], 0, 'follow the recipe.'),
    A('Welcher Satz drückt eine Möglichkeit statt Sicherheit aus?', ['If it’s sunny, we might go to the lake.', 'If it’s sunny, we will go to the lake.', 'If it’s sunny, we went to the lake.', 'If it were sunny, we go to the lake.'], 0, 'might.'),
    A('Was passiert, wenn der Kuchen zu lange im Backrohr bleibt?', ['It will burn.', 'It will freeze.', 'It will be raw.', 'It will rain.'], 0, 'burn = verbrennen.'),
    Z('Geht das gut oder schief?', ['gut', 'schief'], [['You follow the recipe.', 0], ['You weigh the flour.', 0], ['You set a timer.', 0], ['You burn the biscuits.', 1], ['You spill the milk.', 1], ['You drop the eggs.', 1]], 'burn, spill, drop = Missgeschicke.'),
    Z('if oder unless?', ['if', 'unless'], [['___ you hurry, you’ll catch the bus.', 0], ['___ you hurry, you’ll miss the bus.', 1], ['___ it rains, we’ll stay home.', 0], ['___ the weather improves, we’ll stay home.', 1]], 'if / unless.'),
    Z('Sicher oder unsicher?', ['when (sicher)', 'if (unsicher)'], [['___ I get home, I’ll eat.', 0], ['___ I get home early, I’ll eat.', 1], ['___ the film starts, be quiet.', 0], ['___ it’s sunny, we’ll go out.', 1]], 'when / if.'),
    Z('Welche Form passt in den if-Satz?', ['richtig', 'falsch'], [['If it rains', 0], ['If it will rain', 1], ['If you study', 0], ['If you will study', 1]], 'kein will im if-Satz.'),
    L('If it ___, we will stay home. (rain)', ['rains'], 'Present Simple.', 'Setze die Form ein.'),
    L('If you forget the timer, you ___ burn the biscuits. (will)', ['will'], 'will + Grundform.', 'Setze das fehlende Wort ein.'),
    L('If you ___ hurry, you won’t catch the bus. (don’t)', ['don’t', 'do not'], 'Verneinung im if-Satz.', 'Setze das fehlende Wort ein.'),
    L('___ you hurry, you will miss the bus. (wenn nicht)', ['Unless'], 'unless.', 'Setze das fehlende Wort ein.'),
    L('I won’t go ___ you come with me. (wenn nicht)', ['unless'], 'unless.', 'Setze das fehlende Wort ein.'),
    L('You can borrow it ___ long as you give it back. (solange)', ['as'], 'as long as.', 'Setze das fehlende Wort ein.'),
    L('Take an umbrella ___ case it rains. (für den Fall)', ['in'], 'in case.', 'Setze das fehlende Wort ein.'),
    L('Put the biscuits ___ the oven, please. (ins)', ['in', 'into'], 'in / into the oven.', 'Setze das fehlende Wort ein.'),
    L('He dropped an egg because the bowl was full of ___. (Teig)', ['dough'], 'dough = Teig.', 'Setze das fehlende Wort ein.'),
    L('If we follow the ___, the cake will be fine. (Rezept)', ['recipe'], 'recipe.', 'Setze das fehlende Wort ein.'),
    L('What will you do if it ___ tomorrow? (rain)', ['rains'], 'if + Present.', 'Setze die Form ein.'),
    L('If I ___ her, I will tell her. (see)', ['see'], 'if + Present.', 'Setze die Form ein.'),
    K('Klicke alle Dinge aus der Küche an.', 'We need a *bowl* and a *baking* *tray* and an *oven* but we don’t need a ladder', 'bowl, baking tray, oven.'),
    K('Klicke alle Bedingungswörter an.', '*If* you hurry and *unless* it rains we can go and *as* *long* *as* you are ready', 'If, unless, as long as.'),
    K('Klicke alle Verben im Present Simple im if-Satz an.', 'If it *rains* we stay home and if you *study* you will pass and if he *comes* we will start', 'rains, study, comes.'),
    K('Klicke alle Verben an, die beim Backen vorkommen.', 'First *weigh* the flour then *stir* the dough and *bake* the biscuits', 'weigh, stir, bake.'),
    S('Ordne die Wörter zu einem Satz.', ['If', 'it', 'rains', 'we', 'will', 'stay', 'home'], 'If it rains we will stay home.', true),
    S('Ordne die Wörter zu einem Satz.', ['You', 'will', 'burn', 'the', 'biscuits', 'if', 'we', 'forget', 'them'], 'You will burn the biscuits if we forget them.', true),
    S('Ordne die Wörter zu einem Satz.', ['Unless', 'we', 'hurry', 'you', 'will', 'miss', 'the', 'bus'], 'Unless we hurry you will miss the bus.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'will', 'you', 'do', 'if', 'it', 'rains'], 'What will you do if it rains?', true),
    H('If we take the cake out now, it will be raw inside. Let’s wait ten more minutes.', 'Warum warten sie noch?', ['Der Kuchen wäre innen roh.', 'Der Kuchen ist verbrannt.', 'Sie haben keinen Hunger.', 'Die Gäste sind noch nicht da.'], 0, 'raw inside = innen roh.'),
    H('Do you follow the recipe? – Not always, but I always set a timer before I bake.', 'Was macht die Person immer?', ['eine Uhr stellen', 'das Rezept befolgen', 'das Mehl abwiegen', 'den Tisch decken'], 0, 'always set a timer.'),
    H('Take an umbrella in case it rains. And unless you hurry, you’ll miss the bus.', 'Was soll man mitnehmen?', ['einen Regenschirm', 'eine warme Jacke', 'einen Hut', 'Geld'], 0, 'umbrella.'),
    D('If it rains, we will stay home.', ['If it rains, we will stay home.', 'If it rains, we’ll stay home.'], 'Wenn es regnet, bleiben wir zu Hause.'),
    D('Unless you hurry, you’ll miss the bus.', ['Unless you hurry, you’ll miss the bus.', 'Unless you hurry, you will miss the bus.'], 'Wenn du dich nicht beeilst, verpasst du den Bus.'),
    D('What will happen if we wait?', ['What will happen if we wait?'], 'Was passiert, wenn wir warten?')
  ]
});
