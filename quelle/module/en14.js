/* Kapitel 14: Dates and birthdays (Monate, Datum, Ordnungszahlen, on / in / at, was / were). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en14'), {
  inhalt: [
    { h: 'Monate und Jahreszeiten', html: `
      <p>${V('January')} · ${V('February')} · ${V('March')} · ${V('April')} · ${V('May')} · ${V('June')} · ${V('July')} · ${V('August')} · ${V('September')} · ${V('October')} · ${V('November')} · ${V('December')}</p>
      <p>Monate und Wochentage schreibst du <b>immer groß</b>. Jahreszeiten (<i>seasons</i>) schreibst du klein: ${V('spring')} · ${V('summer')} · ${V('autumn')} (amerikanisch: <i>fall</i>) · ${V('winter')}.</p>` },
    { h: 'Ordnungszahlen (ordinal numbers)', html: `
      ${tab(['Zahl', 'English', 'Zahl', 'English'], [
        ['1.', V('first') + ' (1st)', '6.', V('sixth') + ' (6th)'], ['2.', V('second') + ' (2nd)', '7.', V('seventh') + ' (7th)'], ['3.', V('third') + ' (3rd)', '8.', V('eighth') + ' (8th)'],
        ['4.', V('fourth') + ' (4th)', '9.', V('ninth') + ' (9th)'], ['5.', V('fifth') + ' (5th)', '10.', V('tenth') + ' (10th)'], ['12.', V('twelfth') + ' (12th)', '20.', V('twentieth') + ' (20th)'],
        ['21.', V('twenty-first') + ' (21st)', '30.', V('thirtieth') + ' (30th)']
      ])}
      <p>Bei <b>first, second, third</b> sind die Formen unregelmäßig, ab <b>4</b> hängst du <b>-th</b> an (<i>fourth, sixth</i>). Aufpassen: <i>five → fifth</i>, <i>nine → ninth</i> (kein e), <i>twelve → twelfth</i>, <i>twenty → twentieth</i>. Das <b>th</b> in <i>fifth</i> spricht man mit Zungenspitze zwischen den Zähnen.</p>` },
    { h: 'Das Datum und der Geburtstag', html: `
      ${tab(['Geschrieben', 'Gesprochen'], [
        ['5 May · 5th May · May 5th', V('the fifth of May') + ' · ' + V('May the fifth')], ['21 June', V('the twenty-first of June')], ['1 January', V('the first of January')]
      ])}
      ${tab(['English', 'Deutsch'], [
        [V('When is your birthday?'), 'Wann hast du Geburtstag?'], [V('My birthday is on the 14th of March.'), 'Mein Geburtstag ist am 14. März.'], [V('What’s the date today?'), 'Welches Datum ist heute?'],
        [V('Happy birthday!'), 'Alles Gute zum Geburtstag!'], [V('Thank you!'), 'Danke!']
      ])}` },
    { h: 'on, in, at bei Zeitangaben', html: `
      ${tab(['Wort', 'bei', 'Beispiel'], [
        [E('on'), 'Tagen und Daten', V('on Monday') + ' · ' + V('on 12 May') + ' · ' + V('on my birthday')],
        [E('in'), 'Monaten, Jahreszeiten, Jahren, Tageszeiten', V('in May') + ' · ' + V('in summer') + ' · ' + V('in 2026') + ' · ' + V('in the morning')],
        [E('at'), 'Uhrzeiten, <i>night</i>, <i>the weekend</i> (britisch)', V('at six o’clock') + ' · ' + V('at night') + ' · ' + V('at the weekend')]
      ])}` },
    { h: 'was und were: Vergangenheit von be', html: `
      <p>Wenn du sagen willst, wie etwas <b>früher oder gestern</b> war, benutzt du <b>was</b> (I, he, she, it) und <b>were</b> (you, we, they). Das ist die Vergangenheit von <i>am / is / are</i>.</p>
      ${tab(['', 'Beispiel'], [
        ['Aussage', V('I was at home yesterday.') + ' · ' + V('They were at school.')],
        ['Verneinung', V('She wasn’t there.') + ' · ' + V('We weren’t late.')],
        ['Frage', V('Were you at the party?') + ' · ' + V('Where was he?')],
        ['Kurzantwort', V('Yes, I was.') + ' · ' + V('No, they weren’t.')]
      ])}
      <p>Zeitwörter: ${V('yesterday')} (gestern) · ${V('last week')} (letzte Woche) · ${V('last night')} (gestern Abend) · ${V('two days ago')} (vor zwei Tagen).</p>` }
  ],
  merke: `<ul>
    <li>Monate und Wochentage <b>groß</b>. Datum gesprochen: <b>the fifth of May</b>. Ordnungszahlen: <b>first, second, third, fourth … fifth, ninth, twelfth</b>.</li>
    <li><b>on</b> + Tag / Datum, <b>in</b> + Monat / Jahreszeit / Jahr, <b>at</b> + Uhrzeit / night / the weekend.</li>
    <li><b>was</b> (I, he, she, it) und <b>were</b> (you, we, they): Vergangenheit von be. Verneint <b>wasn’t / weren’t</b>. Frage: <b>Were you …?</b></li></ul>`,
  fehler: `<p>Typisch: <s>${E('in Monday')}</s> → ${E('on Monday')} · <s>${E('on May')}</s> → ${E('in May')} · <s>${E('in the summer')}</s> (meint die Jahreszeit allgemein) → ${E('in summer')} · <s>${E('I am born in May.')}</s> → ${E('I was born in May.')} · <s>${E('We was late.')}</s> → ${E('We were late.')} · <s>${E('the fiveth')}</s> → ${E('the fifth')}</p>`,
  eltern: `<ul>
    <li>„Am Montag“ = <i>on Monday</i>, „im Mai“ = <i>in May</i>, „um acht“ = <i>at eight</i>. Die drei kleinen Wörter sind schwer, weil sie im Deutschen alle „am / im / um“ heißen. Eine Merkhilfe: <b>on</b> für <b>Tage</b>, <b>in</b> für <b>Zeitabschnitte</b>, <b>at</b> für <b>Zeitpunkte</b>.</li>
    <li>Ein schönes Spiel: Das Kind erzählt, was es am Geburtstag der Familienmitglieder getan hat (<i>On Dad’s birthday we were in Salzburg</i>).</li>
    <li>Die Ordnungszahlen lernen Kinder gut beim Datum: Jeden Morgen <i>Today is the third of December.</i> sagen.</li></ul>`,
  karten: [
    ['January', 'Jänner (Januar)'], ['March', 'März'], ['May', 'Mai'], ['October', 'Oktober'], ['the first of May', 'der erste Mai'], ['the fifth', 'der Fünfte'], ['the twelfth', 'der Zwölfte'],
    ['When is your birthday?', 'Wann hast du Geburtstag?'], ['Happy birthday!', 'Alles Gute zum Geburtstag!'], ['on Monday · in May · at six', 'am Montag · im Mai · um sechs'], ['I was at home.', 'Ich war zu Hause.'],
    ['They were late.', 'Sie waren spät dran.'], ['Were you at the party?', 'Warst du auf der Party?'], ['yesterday', 'gestern'], ['last week', 'letzte Woche']
  ],
  pool: [
    A('Wie sagst du „am Montag“?', ['on Monday', 'in Monday', 'at Monday', 'to Monday'], 0, 'Tage: on.'),
    A('Wie sagst du „im Mai“?', ['in May', 'on May', 'at May', 'to May'], 0, 'Monate: in.'),
    A('Wie sagst du „um sechs Uhr“?', ['at six o’clock', 'on six o’clock', 'in six o’clock', 'to six o’clock'], 0, 'Uhrzeit: at.'),
    A('Wie sagst du „im Sommer“?', ['in summer', 'on summer', 'at summer', 'by summer'], 0, 'Jahreszeiten: in.'),
    A('Wie heißt „5.“ als Ordnungszahl?', ['fifth', 'fiveth', 'fifeth', 'five'], 0, 'fifth (5th).'),
    A('Wie heißt „9.“ als Ordnungszahl?', ['ninth', 'nineth', 'ninetieth', 'nine'], 0, 'ninth (kein e).'),
    A('Wie heißt „2.“ als Ordnungszahl?', ['second', 'twoth', 'twoeth', 'secund'], 0, 'second (2nd).'),
    A('Welche Form passt: „We ___ at the zoo yesterday.“', ['were', 'was', 'are', 'be'], 0, 'we → were.'),
    A('Welche Form passt: „She ___ ill last week.“', ['was', 'were', 'is', 'be'], 0, 'she → was.'),
    A('Wie fragst du „Warst du gestern zu Hause?“', ['Were you at home yesterday?', 'Was you at home yesterday?', 'Did you be at home yesterday?', 'Are you at home yesterday?'], 0, 'you → Were you …?'),
    Z('Ordne zu: on, in oder at?', ['on', 'in', 'at'], [['Friday', 0], ['June', 1], ['seven o’clock', 2], ['my birthday', 0], ['winter', 1], ['night', 2]], 'on: Tage; in: Monate, Jahreszeiten; at: Uhrzeit, night.'),
    Z('Ordne zu: was oder were?', ['was', 'were'], [['I', 0], ['you', 1], ['he', 0], ['we', 1], ['it', 0], ['they', 1]], 'I, he, she, it → was; you, we, they → were.'),
    L('My birthday is ___ the 3rd of April.', ['on'], 'bei Daten: on.', 'Setze on, in oder at ein.'),
    L('We have a holiday ___ July.', ['in'], 'Monat: in.', 'Setze on, in oder at ein.'),
    L('I get up ___ seven.', ['at'], 'Uhrzeit: at.', 'Setze on, in oder at ein.'),
    L('They ___ at the cinema yesterday.', ['were'], 'they → were.', 'Setze was oder were ein.'),
    L('I ___ at home last night.', ['was'], 'I → was.', 'Setze was oder were ein.'),
    L('He ___ at school. (nicht, gestern)', ['wasn’t', 'was not'], 'wasn’t = was not.', 'Setze die Verneinung ein.'),
    L('March, April, ___ , June', ['May', 'may'], 'Die Reihenfolge der Monate: March, April, May, June.', 'Welcher Monat fehlt?', false),
    K('Klicke alle Wörter an, die großgeschrieben werden müssen.', 'My birthday is in *May* and my sister’s is on *Monday* but winter is cold', 'Monate und Wochentage werden großgeschrieben, Jahreszeiten nicht.'),
    K('Klicke alle Vergangenheitsformen von „be“ an.', 'We *were* at home but Mia *was* at school and they *were* late', 'was und were sind Vergangenheitsformen von be.'),
    S('Ordne die Monate in der richtigen Reihenfolge.', ['January', 'February', 'March', 'April', 'May'], 'Januar bis Mai.', true),
    S('Ordne die Wörter zu einer Frage.', ['When', 'is', 'your', 'birthday'], 'When is your birthday?', true),
    H('My birthday is on the fifth of May.', 'Du hörst einen Satz. Wann ist der Geburtstag?', ['am 5. Mai', 'am 15. Mai', 'am 5. März', 'am 9. Mai'], 0, 'the fifth of May = 5. Mai.'),
    H('We were at the beach last summer.', 'Du hörst einen Satz. Wo waren sie?', ['am Strand', 'im Kino', 'in der Schule', 'zu Hause'], 0, 'beach = Strand, last summer = letzten Sommer.'),
    D('My birthday is in June.', ['My birthday is in June.'], 'My birthday is in June. = Mein Geburtstag ist im Juni.'),
    D('Were you at home?', ['Were you at home?'], 'Were you at home? = Warst du zu Hause?')
  ]
});
