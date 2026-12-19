/* Kapitel 6: How do you feel? (Gefühle, Wochentage, Tageszeiten, be verneint und Fragen). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en6'), {
  inhalt: [
    { h: 'Gefühle (feelings)', html: `
      ${tab(['English', 'Deutsch', 'English', 'Deutsch'], [
        [V('happy'), 'glücklich, froh', V('sad'), 'traurig'], [V('tired'), 'müde', V('hungry'), 'hungrig'], [V('thirsty'), 'durstig', V('angry'), 'wütend'],
        [V('scared'), 'ängstlich', V('bored'), 'gelangweilt'], [V('excited'), 'aufgeregt', V('cold'), 'kalt, mir ist kalt'], [V('hot'), 'heiß, mir ist heiß', V('ill'), 'krank']
      ])}
      <p>Im Deutschen „hat“ man Hunger oder Durst, im Englischen „ist“ man hungrig oder durstig: ${V('I’m hungry.')} · ${V('I’m thirsty.')} · ${V('I’m cold.')}</p>` },
    { h: 'be: verneint und gefragt', html: `
      ${tab(['', 'Beispiel'], [
        ['Verneinung', V('I’m not sad.') + ' · ' + V('He isn’t tired.') + ' · ' + V('We aren’t scared.')],
        ['Frage', V('Are you happy?') + ' · ' + V('Is she angry?') + ' · ' + V('Are they at home?')],
        ['Kurzantwort', V('Yes, I am.') + ' · ' + V('No, she isn’t.') + ' · ' + V('No, they aren’t.')],
        ['mit Fragewort', V('How are you?') + ' · ' + V('Why are you sad?') + ' · ' + V('Who is angry?')]
      ])}
      <p>Merke: Bei <b>I</b> gibt es nur <b>I’m not</b> (nicht „I amn’t“ und nicht „I aren’t“). Für Gefühle fragst du auch: ${V('How do you feel?')} – ${V('I feel tired.')}</p>` },
    { h: 'Wochentage und Tageszeiten', html: `
      <p>Die Wochentage und die Monate schreibst du im Englischen <b>immer groß</b>:</p>
      <p>${V('Monday')} · ${V('Tuesday')} · ${V('Wednesday')} · ${V('Thursday')} · ${V('Friday')} · ${V('Saturday')} · ${V('Sunday')}</p>
      <p><b>on</b> steht bei Wochentagen: ${V('on Monday')} (am Montag) · ${V('on Saturday morning')} (am Samstagvormittag). „Am Wochenende“ heißt im britischen Englisch <b>at the weekend</b>.</p>
      ${tab(['English', 'Deutsch'], [
        [V('in the morning'), 'am Vormittag, am Morgen'], [V('in the afternoon'), 'am Nachmittag'], [V('in the evening'), 'am Abend'], [V('at night'), 'in der Nacht'], [V('today · tomorrow · yesterday'), 'heute · morgen · gestern']
      ])}
      <p>Die Aussprache: <i>Tuesday</i> klingt wie „tjuhs-däi“, <i>Wednesday</i> wie „wenns-däi“ (das erste d spricht man nicht), <i>Thursday</i> hat ein th.</p>` }
  ],
  merke: `<ul>
    <li>Gefühle mit <b>be</b>: <b>I’m hungry, I’m cold, I’m tired.</b> Nicht „I have hunger“.</li>
    <li>Verneinung: <b>I’m not, he isn’t, we aren’t</b>. Frage: <b>Are you …? Is she …?</b></li>
    <li>Wochentage und Monate schreibst du <b>groß</b>. Bei Wochentagen steht <b>on</b>: <i>on Monday</i>.</li>
    <li><b>in the morning / afternoon / evening</b>, aber <b>at night</b>.</li></ul>`,
  fehler: `<p>Das deutsche „Ich habe Hunger / Durst / Angst / kalt“ wird gern wörtlich übersetzt: <s>${E('I have hunger.')}</s> <s>${E('I have cold.')}</s> → ${E('I’m hungry.')} ${E('I’m cold.')} Dazu: <s>${E('monday')}</s> → ${E('Monday')} (groß!) und <s>${E('at Monday')}</s> → ${E('on Monday')}.</p>`,
  eltern: `<ul>
    <li>Ein schönes Ritual: Jeden Tag fragt jemand <i>How are you today?</i> Das Kind antwortet mit einem ganzen Satz (<i>I’m happy. I’m a bit tired.</i>).</li>
    <li>Viele Kinder sagen „I have hunger“, weil es im Deutschen so heißt. Hier hilft die einfache Regel: <b>Gefühle und Zustände = be</b>.</li>
    <li>Wochentage auf Englisch an den Kühlschrank-Kalender schreiben und jeden Morgen laut sagen.</li></ul>`,
  karten: [
    ['happy', 'glücklich'], ['sad', 'traurig'], ['tired', 'müde'], ['hungry', 'hungrig'], ['thirsty', 'durstig'], ['angry', 'wütend'], ['scared', 'ängstlich'], ['bored', 'gelangweilt'],
    ['I’m cold.', 'Mir ist kalt.'], ['How do you feel?', 'Wie fühlst du dich?'], ['Monday', 'Montag'], ['Wednesday', 'Mittwoch'], ['Saturday', 'Samstag'], ['on Friday', 'am Freitag'],
    ['in the morning', 'am Vormittag'], ['at night', 'in der Nacht']
  ],
  pool: [
    A('Wie sagst du „Ich habe Hunger“?', ['I’m hungry.', 'I have hungry.', 'I have hunger.', 'I am hunger.'], 0, 'Zustände mit be: I’m hungry.'),
    A('Wie sagst du „Mir ist kalt“?', ['I’m cold.', 'I have cold.', 'It is cold me.', 'Me is cold.'], 0, 'I’m cold. (be + Adjektiv)'),
    A('Was bedeutet „bored“?', ['gelangweilt', 'wütend', 'ängstlich', 'aufgeregt'], 0, 'bored = gelangweilt.'),
    A('Wie fragst du „Ist sie müde?“', ['Is she tired?', 'Are she tired?', 'Does she tired?', 'She is tired?'], 0, 'Frage: Is she …?'),
    A('Wie antwortest du auf „Are you angry?“ (nein)', ['No, I’m not.', 'No, I amn’t.', 'No, I don’t.', 'No, I aren’t.'], 0, 'Bei I heißt die Verneinung I’m not.'),
    A('Wie schreibst du den ersten Tag der Woche richtig?', ['Monday', 'monday', 'Munday', 'Mondey'], 0, 'Wochentage schreibt man im Englischen groß: Monday.'),
    A('Welches Wort passt: „I have Maths ___ Tuesday.“', ['on', 'at', 'in', 'to'], 0, 'Bei Wochentagen steht on: on Tuesday.'),
    A('Wann sagst du „at night“?', ['in der Nacht', 'am Abend', 'am Morgen', 'am Nachmittag'], 0, 'at night = in der Nacht. Abend = in the evening.'),
    Z('Ordne zu: Gefühl oder Wochentag?', ['Gefühl', 'Wochentag'], [['happy', 0], ['Friday', 1], ['tired', 0], ['Sunday', 1], ['angry', 0], ['Thursday', 1]], 'happy, tired, angry sind Gefühle; die anderen Wochentage.'),
    Z('Ordne zu: Wann sagst du das?', ['am Morgen', 'am Abend'], [['Good morning.', 0], ['Good evening.', 1], ['I get up at seven.', 0], ['I go to bed at ten.', 1], ['breakfast', 0], ['dinner', 1]], 'Good morning, breakfast … = Morgen; Good evening, dinner … = Abend.'),
    L('I’m ___ . I want a glass of water. (durstig)', ['thirsty'], 'thirsty = durstig.', 'Setze das passende Gefühl ein.'),
    L('She ___ sad today. (nicht)', ['isn’t', 'is not'], 'She isn’t sad. = Sie ist nicht traurig.', 'Setze die Verneinung ein.'),
    L('___ you tired? – Yes, I am.', ['are', 'Are'], 'Frage: Are you tired?', 'Setze die richtige Form von „be“ ein.'),
    L('We have football ___ Wednesday.', ['on'], 'on + Wochentag.', 'Setze on, in oder at ein.'),
    L('I do my homework ___ the afternoon.', ['in'], 'in the afternoon = am Nachmittag.', 'Setze on, in oder at ein.'),
    L('How ___ you? – I’m fine, thanks.', ['are'], 'How are you? = Wie geht es dir?', 'Setze die richtige Form von „be“ ein.'),
    K('Klicke alle Wörter an, die großgeschrieben werden müssen.', 'On *Monday* and *Tuesday* we have school but on *Saturday* and *Sunday* we are at home', 'Wochentage schreibt man im Englischen groß.'),
    K('Klicke alle Gefühle an.', 'I’m *happy* today but my brother is *sad* and my sister is *tired* because she is at school', 'happy, sad, tired sind Gefühle.'),
    S('Ordne die Wörter zu einem Satz.', ['I’m', 'not', 'hungry', 'but', 'she', 'is', 'thirsty'], 'I’m not hungry but she is thirsty.', true),
    S('Ordne die Wochentage in der richtigen Reihenfolge.', ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], 'Montag bis Freitag: Monday, Tuesday, Wednesday, Thursday, Friday.', true),
    H('I’m not tired. I’m hungry.', 'Du hörst zwei Sätze. Wie geht es der Person?', ['Sie ist nicht müde, aber hungrig.', 'Sie ist müde und hungrig.', 'Sie ist nicht hungrig, aber müde.', 'Sie ist weder müde noch hungrig.'], 0, 'I’m not tired = nicht müde, I’m hungry = hungrig.'),
    H('We have English on Thursday morning.', 'Du hörst einen Satz. Wann ist Englisch?', ['am Donnerstagvormittag', 'am Dienstagvormittag', 'am Donnerstagabend', 'am Samstagvormittag'], 0, 'Thursday morning = Donnerstagvormittag.'),
    D('I’m not happy today.', ['I’m not happy today.', 'I am not happy today.'], 'I’m not happy today. = Ich bin heute nicht glücklich.'),
    D('See you on Friday.', ['See you on Friday.'], 'See you on Friday. = Bis Freitag.')
  ]
});
