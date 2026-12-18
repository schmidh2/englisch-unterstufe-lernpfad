/* More! 2, Unit 13: Rain and sun (Wetter, will-Futur, Adverbien der Art und Weise). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u13'), {
  voraus: ['en17', 'j2u4', 'j2u7'],
  lp: ['H2a', 'H2b', 'L2b', 'G2a', 'Z2', 'S2a', 'S2c', 'M'],
  inhalt: [
    { h: 'Das Wetter: Wörter und Wetterbericht', html: `
      <p>Das Wetter ist in Großbritannien ein beliebtes Gesprächsthema – nicht ohne Grund: Es ist oft wechselhaft („Four seasons in one day“). Mit den Wörtern unten kannst du jede Situation beschreiben. Merke: Bei Wetter steht fast immer das <b>Pronomen <i>it</i></b>: <i>It’s sunny. It’s raining.</i> (Im Deutschen auch: „Es regnet.“)</p>
      ${tab(['Adjektiv', 'Nomen / Verb', 'Deutsch'], [
        [V('sunny'), V('the sun'), 'sonnig · Sonne'], [V('cloudy'), V('a cloud'), 'wolkig · Wolke'], [V('rainy'), V('It’s raining. / the rain'), 'regnerisch · Es regnet. · Regen'], [V('windy'), V('the wind'), 'windig · Wind'],
        [V('foggy'), V('fog'), 'neblig · Nebel'], [V('snowy'), V('It’s snowing. / snow'), 'verschneit · Es schneit. · Schnee'], [V('stormy'), V('a storm') + ' · ' + V('thunder') + ' · ' + V('lightning'), 'stürmisch · Sturm · Donner · Blitz'],
        [V('hot') + ' · ' + V('warm') + ' · ' + V('mild') + ' · ' + V('cold') + ' · ' + V('freezing'), V('temperature') + ' · ' + V('degrees'), 'heiß · warm · mild · kalt · eiskalt · Temperatur · Grad']
      ])}
      <p>Fragen zum Wetter: ${V('What’s the weather like?')} (Wie ist das Wetter?) · ${V('What’s the forecast for tomorrow?')} (Wie ist die Vorhersage?) · ${V('How hot is it?')} Antworten: ${V('It’s 18 degrees and cloudy.')} · ${V('It’s pouring.')} (Es schüttet.) Ein kurzer Wetterbericht (erfunden): <i>Good morning! Today it’s cloudy in the north, but it’s sunny in the south. Tomorrow it will be windy, and on Friday it will rain all day.</i></p>` },
    { h: 'will: Vermutungen, spontane Entscheidungen, Versprechen', html: `
      <p>Neben <i>be going to</i> kennst du jetzt auch <b>will</b> für die Zukunft. Es ist ein <b>Modalverb</b> (wie <i>can, should, might, must</i>): <b>kein -s</b>, danach die <b>Grundform ohne to</b>. Kurzform: <b>’ll</b> (<i>I’ll, she’ll, it’ll</i>), Verneinung: <b>won’t</b> (= will not).</p>
      ${tab(['', 'Beispiel', 'Deutsch'], [
        ['Aussage', V('It will rain tomorrow.') + '<br>' + V('I’ll help you.'), 'Es wird morgen regnen. Ich helfe dir.'],
        ['Verneinung', V('It won’t snow.') + '<br>' + V('She won’t come.'), 'Es wird nicht schneien. Sie wird nicht kommen.'],
        ['Frage', V('Will it be sunny?') + '<br>' + V('What will the weather be like?'), 'Wird es sonnig sein? Wie wird das Wetter?'],
        ['Kurzantwort', V('Yes, it will. / No, it won’t.'), 'Ja. / Nein.']
      ])}
      <p><b>Wann nimmst du will?</b> Vier typische Fälle:</p>
      ${ul([
        '<b>Vermutung / Vorhersage:</b> ' + V('I think it will rain.') + ' · ' + V('The weather will be better on Sunday.') + ' (oft mit <i>I think, I hope, probably, perhaps</i>)',
        '<b>Spontane Entscheidung</b> (gerade beschlossen): ' + V('It’s cold. I’ll close the window.') + ' · ' + V('The phone’s ringing – I’ll answer it.'),
        '<b>Versprechen / Angebot:</b> ' + V('Don’t worry, I’ll help you.') + ' · ' + V('I promise I won’t be late.'),
        '<b>Hoffnung:</b> ' + V('I hope it won’t rain at the weekend.')
      ])}
      <p><b>will oder going to?</b> <i>going to</i> = ein <b>Plan</b> oder ein <b>Anzeichen</b> (<i>Look at those black clouds! It’s going to rain.</i>). <i>will</i> = <b>Vermutung ohne Anzeichen</b> oder <b>spontane Entscheidung</b>. Im Deutschen benutzen wir für beides meistens die Gegenwart („Es regnet bestimmt morgen“) – das Futur mit „werden“ ist selten. Im Englischen musst du dich entscheiden.</p>` },
    { h: 'Adverbien der Art und Weise: wie?', html: `
      <p>Ein <b>Adjektiv</b> beschreibt ein Nomen (<i>a quick runner</i>), ein <b>Adverb der Art und Weise</b> beschreibt ein <b>Verb</b> (<i>He runs quickly.</i>). Das Deutsche macht hier keinen Unterschied („er läuft schnell“, „ein schneller Läufer“) – das Englische schon.</p>
      ${tab(['Regel', 'Beispiele'], [
        ['Adjektiv + <b>-ly</b>', V('quick → quickly') + ' · ' + V('slow → slowly') + ' · ' + V('loud → loudly') + ' · ' + V('careful → carefully') + ' · ' + V('beautiful → beautifully')],
        ['<b>-y → -ily</b>', V('happy → happily') + ' · ' + V('easy → easily') + ' · ' + V('angry → angrily')],
        ['unverändert', V('fast → fast') + ' · ' + V('hard → hard') + ' · ' + V('early → early') + ' · ' + V('late → late')],
        ['<b>unregelmäßig</b>', V('good → well')]
      ])}
      <p><b>Wichtig:</b> Das Adverb steht <b>nach dem Verb</b> (oder nach dem Objekt): ${V('She sings beautifully.')} · ${V('He opened the door slowly.')} (Auch <i>He slowly opened the door</i> ist möglich, aber bleib für den Anfang bei „nach dem Verb“.) Und: <s>${E('She speaks English good.')}</s> → ${E('She speaks English well.')} Nach <i>be, feel, look, sound</i> brauchst du dagegen ein <b>Adjektiv</b>: <i>The music sounds beautiful.</i></p>` },
    { h: 'Über Wetter und Hoffnungen schreiben', html: `
      <p>Eine E-Mail über das Wetter im Urlaub (erfunden): <i>Hi Ben, greetings from Cornwall! The weather has been great so far. On Monday it was sunny and warm, so we swam in the sea. Yesterday it rained heavily, but we played cards in the hotel. The weather forecast says it will be cloudy tomorrow, but I hope it won’t rain. We’re going to visit a castle. I think you’ll love the photos! Write soon, Lena</i></p>
      <p>Dabei hast du <b>Past Simple</b> (<i>was, swam, rained</i>), <b>will</b> (<i>it will be cloudy</i>), <b>going to</b> (<i>we’re going to visit</i>) und <b>Adverbien</b> (<i>heavily</i>) verbunden. <b>Aussprache (Sounds right):</b> Das englische <b>/l/</b> sprichst du vorn mit der Zungenspitze hinter den oberen Zähnen: <i>cloudy, lovely, rainy, little</i>. Hör dir ${V('little lightning')} an und sprich nach.</p>` }
  ],
  merke: `<ul>
    <li><b>will + Grundform</b> (<i>’ll</i>, <i>won’t</i>): Vermutung (<i>I think it will rain</i>), spontane Entscheidung (<i>I’ll open it</i>), Versprechen, Hoffnung. Kein -s, kein to.</li>
    <li>Frage: <b>Will it …?</b> Kurzantwort: <b>Yes, it will. / No, it won’t.</b></li>
    <li><b>going to</b> = Plan oder Anzeichen, <b>will</b> = Vermutung oder spontan.</li>
    <li><b>Adverbien:</b> Adjektiv + <b>-ly</b> (<i>quickly</i>), <i>happy → happily</i>, <b>good → well</b>, <i>fast, hard, early, late</i> unverändert. Adverb steht nach dem Verb.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('It wills rain.')}</s> → ${E('It will rain.')} · <s>${E('It will to rain.')}</s> → ${E('It will rain.')} · <s>${E('It don’t will rain.')}</s> → ${E('It won’t rain.')} · <s>${E('She sings beautiful.')}</s> → ${E('She sings beautifully.')} · <s>${E('He plays good.')}</s> → ${E('He plays well.')} · <s>${E('He runs fastly.')}</s> → ${E('He runs fast.')} · <s>${E('Is it will be sunny?')}</s> → ${E('Will it be sunny?')}</p>`,
  eltern: `<ul>
    <li>Der Unterschied <b>will / going to</b> ist für Kinder (und Erwachsene) knifflig, weil das Deutsche nur eine Zukunftsform kennt. Faustregel: Gibt es einen <b>Plan oder ein sichtbares Zeichen</b> → <i>going to</i>; <b>Vermutung / Entschluss im Moment / Versprechen</b> → <i>will</i>.</li>
    <li>Wetter ist ein ideales Thema für den Alltag: Fragen Sie Ihr Kind morgens „What’s the weather like?“ und „What will it be like tomorrow?“.</li>
    <li><b>good / well:</b> <i>good</i> beschreibt ein Nomen (<i>a good singer</i>), <i>well</i> ein Verb (<i>sings well</i>). Das ist der häufigste Fehler bei den Adverbien.</li>
    <li>Wettervorhersagen (BBC) sind eine gute Hörübung; hier sind alle Texte erfunden.</li></ul>`,
  karten: [
    ['sunny', 'sonnig'], ['cloudy', 'wolkig'], ['rainy', 'regnerisch'], ['windy', 'windig'], ['foggy', 'neblig'], ['snowy', 'verschneit'], ['stormy', 'stürmisch'], ['thunder', 'Donner'], ['lightning', 'Blitz'],
    ['freezing', 'eiskalt'], ['forecast', 'Vorhersage'], ['degrees', 'Grad'], ['It will rain.', 'Es wird regnen.'], ['It won’t snow.', 'Es wird nicht schneien.'], ['I think …', 'Ich glaube …'], ['I hope …', 'Ich hoffe …'],
    ['probably', 'wahrscheinlich'], ['perhaps', 'vielleicht'], ['quickly', 'schnell'], ['slowly', 'langsam'], ['carefully', 'vorsichtig'], ['well', 'gut (Adverb)'], ['hard', 'hart, angestrengt'],
    ['loudly', 'laut'], ['beautifully', 'wunderschön'], ['What’s the weather like?', 'Wie ist das Wetter?']
  ],
  pool: [
    A('Wie sagst du „Es wird morgen regnen“?', ['It will rain tomorrow.', 'It wills rain tomorrow.', 'It will to rain tomorrow.', 'It will rains tomorrow.'], 0, 'will + Grundform.'),
    A('Wie sagst du „Es wird nicht schneien“?', ['It won’t snow.', 'It willn’t snow.', 'It doesn’t will snow.', 'It won’t to snow.'], 0, 'won’t = will not.'),
    A('Wie fragst du „Wird es morgen sonnig sein?“', ['Will it be sunny tomorrow?', 'Does it will be sunny tomorrow?', 'Will be it sunny tomorrow?', 'Is it will sunny tomorrow?'], 0, 'Will + Subjekt + Grundform.'),
    A('Welche Antwort passt auf „Will you help me?“ (ja)', ['Yes, I will.', 'Yes, I do.', 'Yes, I’m.', 'Yes, I help.'], 0, 'Kurzantwort mit will.'),
    A('Es klingelt an der Tür. Du entscheidest spontan:', ['I’ll open it!', 'I’m going to open it!', 'I open it!', 'I opened it!'], 0, 'spontan → will.'),
    A('Wie sagst du „Ich verspreche, ich helfe dir“?', ['I promise I’ll help you.', 'I promise I help you.', 'I promise I helped you.', 'I promise I’m help you.'], 0, 'Versprechen → will.'),
    A('Was ist das Adverb von „quick“?', ['quickly', 'quick', 'quickful', 'quickier'], 0, 'quick → quickly.'),
    A('Was ist das Adverb von „good“?', ['well', 'goodly', 'gooder', 'good'], 0, 'good → well.'),
    A('Was ist das Adverb von „happy“?', ['happily', 'happyly', 'happy', 'happly'], 0, 'happy → happily.'),
    A('Welcher Satz ist richtig?', ['She sings beautifully.', 'She sings beautiful.', 'She sings beautifuly.', 'She beautifully sing.'], 0, 'beautiful → beautifully.'),
    A('Welcher Satz ist richtig?', ['He runs fast.', 'He runs fastly.', 'He runs fasts.', 'He runs more fastly.'], 0, 'fast bleibt fast.'),
    A('Was bedeutet „foggy“?', ['neblig', 'windig', 'wolkig', 'stürmisch'], 0, 'fog = Nebel.'),
    A('Was bedeutet „forecast“?', ['Vorhersage', 'Wetter', 'Wolke', 'Sturm'], 0, 'weather forecast = Wettervorhersage.'),
    A('Was bedeutet „thunder“?', ['Donner', 'Blitz', 'Regen', 'Nebel'], 0, 'thunder = Donner.'),
    A('Welcher Satz ist richtig?', ['I think it will be hot.', 'I think it will is hot.', 'I think it be hot.', 'I think it wills be hot.'], 0, 'will + Grundform.'),
    A('Welcher Satz sagt eine Hoffnung?', ['I hope it won’t rain tomorrow.', 'I hoping it won’t rain tomorrow.', 'I hope it doesn’t will rain.', 'I hope it rains not.'], 0, 'I hope + will / won’t.'),
    Z('Gutes oder schlechtes Wetter?', ['gutes Wetter', 'schlechtes Wetter'], [['sunny', 0], ['warm', 0], ['clear', 0], ['rainy', 1], ['stormy', 1], ['foggy', 1], ['freezing', 1]], 'sunny, warm, clear = gutes Wetter.'),
    Z('Adjektiv oder Adverb?', ['Adjektiv', 'Adverb'], [['quick', 0], ['quickly', 1], ['careful', 0], ['carefully', 1], ['good', 0], ['well', 1], ['slow', 0], ['slowly', 1]], 'Adverb beschreibt ein Verb.'),
    Z('going to oder will?', ['going to (Plan / Anzeichen)', 'will (Vermutung / spontan)'], [['I’m going to visit Gran on Sunday.', 0], ['I think it will be cold.', 1], ['Look at those clouds! It’s going to rain.', 0], ['The phone is ringing. I’ll answer it.', 1], ['We’re going to have a picnic.', 0], ['I hope she’ll like it.', 1]], 'Plan / Anzeichen = going to.'),
    Z('Richtig oder falsch gebildet?', ['richtig', 'falsch'], [['It will snow.', 0], ['It wills snow.', 1], ['It won’t rain.', 0], ['It will to rain.', 1], ['Will it be cold?', 0], ['Does it will be cold?', 1]], 'will + Grundform.'),
    L('It ___ rain tomorrow. (wird)', ['will'], 'will + Grundform.', 'Setze das Modalverb ein.'),
    L('It ___ be sunny. (nicht)', ['won’t', 'will not'], 'won’t = will not.', 'Setze die Verneinung ein.'),
    L('___ it snow next week?', ['Will', 'will'], 'Will it …?', 'Setze das Modalverb ein.'),
    L('Don’t worry, I ___ help you. (will)', ['will'], 'I will help you.', 'Setze das Modalverb ein.'),
    L('She sings ___. (beautiful)', ['beautifully'], 'beautiful → beautifully.', 'Setze das Adverb ein.'),
    L('He runs very ___. (fast)', ['fast'], 'fast bleibt fast.', 'Setze das Adverb ein.'),
    L('They played ___. (good)', ['well'], 'good → well.', 'Setze das Adverb ein.'),
    L('He answered the question ___. (quick)', ['quickly'], 'quick → quickly.', 'Setze das Adverb ein.'),
    L('Please speak ___. (slow)', ['slowly'], 'slow → slowly.', 'Setze das Adverb ein.'),
    L('It’s very ___ today – take your umbrella. (Regen)', ['rainy'], 'rainy = regnerisch.', 'Setze das fehlende Wort ein.'),
    L('The weather ___ says it will be warm tomorrow. (Vorhersage)', ['forecast'], 'forecast = Vorhersage.', 'Setze das fehlende Wort ein.'),
    L('I hope it ___ rain on Saturday. (nicht)', ['won’t', 'will not'], 'I hope it won’t rain.', 'Setze die Verneinung ein.'),
    L('I think it will be ___ tomorrow. (neblig)', ['foggy'], 'foggy = neblig.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Adverbien der Art und Weise an.', 'He ran *quickly* and she sang *beautifully* but I played *badly*', 'quickly, beautifully, badly.'),
    K('Klicke alle Wetterwörter an.', 'Today it is *sunny* and *windy* but tomorrow it will be *rainy*', 'sunny, windy, rainy.'),
    K('Klicke alle Wörter an, die Zukunft mit will zeigen.', 'I think it *will* rain and she *won’t* come', 'will und won’t.'),
    K('Klicke alle Verben in der Grundform nach will an.', 'It will *snow* and we will *stay* at home', 'snow und stay stehen nach will.'),
    S('Ordne die Wörter zu einem Satz.', ['It', 'will', 'rain', 'tomorrow'], 'It will rain tomorrow.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'think', 'it', 'will', 'be', 'sunny'], 'I think it will be sunny.', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'won’t', 'snow', 'on', 'Sunday'], 'It won’t snow on Sunday.', true),
    S('Ordne die Wörter zu einer Frage.', ['Will', 'it', 'be', 'hot', 'next', 'week'], 'Will it be hot next week?', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'sings', 'very', 'beautifully'], 'She sings very beautifully.', true),
    H('Tomorrow it will be sunny in the south, but it will rain in the north.', 'Wo regnet es morgen?', ['im Norden', 'im Süden', 'im Osten', 'im Westen'], 0, 'rain in the north.'),
    H('I think it won’t snow this week, but it will be very cold.', 'Wie wird das Wetter?', ['kalt, aber ohne Schnee', 'warm und sonnig', 'Schnee und kalt', 'windig und warm'], 0, 'won’t snow, very cold.'),
    H('Will you help me? – Yes, I will. I’ll carry your bag.', 'Was verspricht die zweite Person?', ['die Tasche zu tragen', 'das Essen zu kochen', 'Hausübung zu machen', 'ein Taxi zu rufen'], 0, 'carry your bag.'),
    H('He plays the guitar very well and he sings loudly.', 'Wie spielt er Gitarre?', ['sehr gut', 'schlecht', 'leise', 'langsam'], 0, 'very well = sehr gut.'),
    D('It will rain tomorrow.', ['It will rain tomorrow.', 'It’ll rain tomorrow.'], 'Es wird morgen regnen.'),
    D('I think it won’t snow.', ['I think it won’t snow.', 'I think it will not snow.'], 'Ich glaube, es wird nicht schneien.'),
    D('She sings very beautifully.', ['She sings very beautifully.'], 'Sie singt sehr schön.'),
    D('Will it be sunny on Saturday?', ['Will it be sunny on Saturday?'], 'Wird es am Samstag sonnig sein?')
  ]
});
