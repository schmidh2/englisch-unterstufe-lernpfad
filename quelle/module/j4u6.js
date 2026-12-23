/* Adverbien der Art und Weise, Question Tags, seltene Handwerke, Biografie. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u6'), {
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'Z4b', 'S4a', 'S4b', 'M'],
  inhalt: [
    { h: 'Adverbien der Art und Weise (Wiederholung)', html: `
      <p>Ein <b>Adverb der Art und Weise</b> sagt, <b>wie</b> jemand etwas tut. Du bildest es meist mit <b>-ly</b>: <i>quick → quickly, careful → carefully, brave → bravely</i>. Das Adverb steht nach dem Verb oder nach dem Objekt: <i>She speaks clearly. He opened the door slowly.</i></p>
      ${tab(['Regel', 'Beispiele'], [
        ['Adjektiv + <b>-ly</b>', V('slow → slowly') + ' · ' + V('loud → loudly') + ' · ' + V('kind → kindly')],
        ['-y → <b>-ily</b>', V('happy → happily') + ' · ' + V('easy → easily') + ' · ' + V('angry → angrily')],
        ['-le → <b>-ly</b>', V('gentle → gently') + ' · ' + V('terrible → terribly')],
        ['<b>unregelmäßig</b>', V('good → well') + ' · ' + V('fast → fast') + ' · ' + V('hard → hard') + ' · ' + V('late → late')]
      ])}
      <p>Achtung: <i>He is a good singer. He sings <b>well</b>.</i> (nicht <s>good</s>). <i>hard</i> heißt „hart / schwer / fest“, <i>hardly</i> heißt „kaum“! <i>She works hard.</i> ≠ <i>She hardly works.</i> Beschreibe damit, <b>wie</b> jemand arbeitet: <i>She holds the tiny wheel carefully.</i></p>` },
    { h: 'Question Tags: „… , nicht wahr?“', html: `
      <p>Ein <b>Question Tag</b> ist eine kurze Frage am Satzende. Du fragst damit nach <b>Bestätigung</b>: <i>You like pizza, don’t you?</i> (= „Du magst Pizza, nicht wahr?“). Die Regel ist einfach: <b>Positiver Satz → negativer Tag. Negativer Satz → positiver Tag.</b> Das Hilfsverb ist dasselbe wie im Satz.</p>
      ${tab(['Satz', 'Tag', 'Beispiel'], [
        ['positiv', 'negativ', V('She is nice, isn’t she?') + '<br>' + V('They can swim, can’t they?')],
        ['negativ', 'positiv', V('He isn’t here, is he?') + '<br>' + V('You can’t swim, can you?')],
        ['Present Simple', 'do / does', V('You like pizza, don’t you?') + '<br>' + V('He plays chess, doesn’t he?')],
        ['Past Simple', 'did', V('She called you, didn’t she?')],
        ['Present Perfect', 'have / has', V('You’ve finished, haven’t you?')],
        ['<b>I am</b>', '<b>aren’t I?</b>', V('I’m late, aren’t I?')],
        ['<b>Let’s</b>', '<b>shall we?</b>', V('Let’s go, shall we?')]
      ])}
      <p>Die Stimme zeigt den Sinn: <b>fallende</b> Stimme = du bist fast sicher (<i>It’s nice, isn’t it?</i> ↘), <b>steigende</b> Stimme = du fragst wirklich (<i>You’re coming, aren’t you?</i> ↗). Antworte kurz: <i>Yes, it is. · No, he isn’t.</i> Beachte: Die Antwort richtet sich nach der Tatsache, nicht nach der Frage.</p>` },
    { h: 'Zustimmen und widersprechen', html: `
      <p>Im Gespräch zeigst du, ob du <b>einer Meinung</b> bist. Mit diesen Sätzen bleibst du höflich, auch wenn du <b>nicht</b> einverstanden bist:</p>
      ${tab(['Funktion', 'Sätze'], [
        ['zustimmen', V('I agree.') + ' · ' + V('That’s true.') + ' · ' + V('Exactly!') + ' · ' + V('You’re right.') + ' · ' + V('I think so too.')],
        ['teilweise zustimmen', V('I partly agree, but …') + ' · ' + V('That’s true, but …') + ' · ' + V('You have a point, but …')],
        ['widersprechen', V('I don’t agree.') + ' · ' + V('I see it differently.') + ' · ' + V('I’m afraid I disagree.') + ' · ' + V('I’m not so sure.')],
        ['Meinung begründen', V('In my opinion …') + ' · ' + V('I think … because …') + ' · ' + V('For example, …')]
      ])}
      <p>Mit Question Tags klingst du besonders natürlich: <i>It’s unfair, isn’t it? – Yes, it is. I agree.</i> Vermeide Schimpfwörter und Unhöfliches; sage lieber: <i>I see it differently.</i></p>` },
    { h: 'Seltene Handwerke und eine Biografie schreiben', html: `
      <p>Manche Menschen üben ein <b>Handwerk</b> (craft) aus, das kaum noch jemand kann: Sie bauen Uhren, gießen Glocken oder schnitzen Puppen. Wörter dazu: ${V('craft')} · ${V('clockmaker')} · ${V('puppet maker')} · ${V('workshop')} · ${V('apprentice')} · ${V('tool')} · ${V('to carve')} · ${V('to repair')} (Handwerk · Uhrmacher/in · Puppenmacher/in · Werkstatt · Lehrling · Werkzeug · schnitzen · reparieren).</p>
      <p>Eine <b>Biografie</b> erzählt das Leben eines Menschen in der <b>Vergangenheit</b>, meist in zeitlicher Reihenfolge. Muster (erfundene Person): <i>Rosa Winter was born in Steyr in 1951. When she was nine, she found a broken clock in a dustbin and took it apart carefully. She couldn’t put it together again, so she asked an old clockmaker for help. He let her work in his shop every Saturday. At fifteen she became his apprentice, and later she opened her own workshop. She repaired more than four thousand clocks. Today, Rosa is retired, but she still winds up the town clock every Sunday.</i></p>
      ${tab(['Teil', 'Formel'], [
        ['Anfang', V('… was born in … in …') + ' · ' + V('grew up in …')],
        ['Wendepunkt', V('When she was nine, …') + ' · ' + V('decided to …') + ' · ' + V('started …')],
        ['Erfolge', V('opened her own workshop') + ' · ' + V('won an award') + ' · ' + V('became well known')],
        ['Heute', V('Today, she …') + ' · ' + V('She still …') + ' · ' + V('Her story shows that …')]
      ])}
      <p>Tipp: Schreibe die Sätze im <b>Past Simple</b> und verbinde sie mit <i>when, after that, then, later, in the end, today</i>.</p>` }
  ],
  merke: `<ul>
    <li><b>Adverb der Art und Weise:</b> Adjektiv + <b>-ly</b> (<i>quickly</i>), <b>-y → -ily</b> (<i>happily</i>), unregelmäßig: <b>good → well</b>, fast → fast, hard → hard.</li>
    <li><b>Question Tag:</b> positiver Satz → negativer Tag, negativer Satz → positiver Tag (<i>She is nice, isn’t she?</i> · <i>He isn’t here, is he?</i>).</li>
    <li>Sonderfälle: <i>I am … aren’t I?</i> · <i>Let’s … shall we?</i> · Present Simple → <i>don’t you / doesn’t he</i>, Past Simple → <i>didn’t she</i>.</li>
    <li>Zustimmen: <i>I agree. You’re right.</i> · Widersprechen: <i>I don’t agree. I see it differently.</i></li>
    <li>Biografie: Past Simple, zeitliche Reihenfolge, <i>was born in …, decided to …, today …</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('He sings good.')}</s> → ${E('He sings well.')} · <s>${E('She is nice, is she?')}</s> → ${E('She is nice, isn’t she?')} · <s>${E('You like pizza, aren’t you?')}</s> → ${E('You like pizza, don’t you?')} · <s>${E('I’m late, amn’t I?')}</s> → ${E('I’m late, aren’t I?')} · <s>${E('Let’s go, don’t we?')}</s> → ${E('Let’s go, shall we?')} · <s>${E('She worked hardly.')}</s> → ${E('She worked hard.')}</p>`,
  eltern: `<ul>
    <li><b>Question Tags</b> entsprechen dem deutschen „… , nicht wahr?“ oder „… , oder?“. Im Englischen müssen sie aber zum Hilfsverb passen (do / does / did / is / can …). Üben Sie mit Alltagssätzen: „It’s cold, isn’t it?“ „You’ve done your homework, haven’t you?“</li>
    <li>Die <b>Adverbien auf -ly</b> sind einfach; Stolperstein ist <b>good / well</b> und <b>hard / hardly</b>.</li>
    <li>Kennt jemand in Ihrer Umgebung ein seltenes Handwerk? Ihr Kind kann nachfragen und eine kurze Biografie schreiben. Die Person im Kapitel ist erfunden.</li>
    <li>Beim <b>Widersprechen</b> hilft: höflich bleiben und begründen („I see it differently because …“).</li></ul>`,
  karten: [
    ['quickly', 'schnell'], ['carefully', 'vorsichtig'], ['bravely', 'mutig'], ['happily', 'glücklich'], ['easily', 'leicht'], ['well', 'gut (Adverb)'], ['hard', 'hart, schwer, fest'], ['hardly', 'kaum'],
    ['isn’t she?', 'nicht wahr (sie)?'], ['don’t you?', 'nicht wahr (du)?'], ['aren’t I?', 'nicht wahr (ich)?'], ['shall we?', 'sollen wir?'], ['I agree.', 'Ich stimme zu.'], ['I don’t agree.', 'Ich stimme nicht zu.'],
    ['You’re right.', 'Du hast recht.'], ['I see it differently.', 'Ich sehe das anders.'], ['craft', 'Handwerk'], ['clockmaker', 'Uhrmacher/in'], ['workshop', 'Werkstatt'], ['apprentice', 'Lehrling'],
    ['carve', 'schnitzen'], ['tool', 'Werkzeug'], ['repair', 'reparieren'], ['was born in …', 'wurde in … geboren']
  ],
  pool: [
    A('Wie heißt das Adverb von „quick“?', ['quickly', 'quick', 'quickily', 'quickful'], 0, 'quick → quickly.'),
    A('Wie heißt das Adverb von „happy“?', ['happily', 'happyly', 'happy', 'happi'], 0, 'y → ily.'),
    A('Wie heißt das Adverb von „good“?', ['well', 'goodly', 'good', 'gooder'], 0, 'good → well.'),
    A('Welcher Satz ist richtig?', ['She speaks clearly.', 'She speaks clear.', 'She speaks clearness.', 'She speaks more clear.'], 0, 'Adverb nach dem Verb.'),
    A('Was bedeutet „hardly“?', ['kaum', 'hart', 'schwer', 'sehr'], 0, 'hardly = kaum.'),
    A('Welcher Satz ist richtig?', ['He runs fast.', 'He runs fastly.', 'He runs fasty.', 'He runs fasting.'], 0, 'fast bleibt fast.'),
    A('Welcher Question Tag passt? She is nice, ___?', ['isn’t she', 'is she', 'doesn’t she', 'hasn’t she'], 0, 'positiv → negativ.'),
    A('Welcher Question Tag passt? He isn’t here, ___?', ['is he', 'isn’t he', 'does he', 'was he'], 0, 'negativ → positiv.'),
    A('Welcher Question Tag passt? You like pizza, ___?', ['don’t you', 'aren’t you', 'haven’t you', 'doesn’t you'], 0, 'Present Simple → don’t.'),
    A('Welcher Question Tag passt? She called you, ___?', ['didn’t she', 'doesn’t she', 'hasn’t she', 'wasn’t she'], 0, 'Past Simple → did.'),
    A('Welcher Question Tag passt? I’m late, ___?', ['aren’t I', 'amn’t I', 'am I not', 'isn’t I'], 0, 'Sonderfall: aren’t I.'),
    A('Welcher Question Tag passt? Let’s go, ___?', ['shall we', 'will we', 'do we', 'let us'], 0, 'Let’s → shall we.'),
    A('Wie stimmst du höflich zu?', ['You’re right.', 'You’re wrong.', 'I don’t care.', 'No way.'], 0, 'Zustimmung.'),
    A('Wie widersprichst du höflich?', ['I see it differently.', 'That’s stupid.', 'You know nothing.', 'Be quiet.'], 0, 'höflich widersprechen.'),
    A('Was bedeutet „apprentice“?', ['Lehrling', 'Meister/in', 'Werkzeug', 'Kundschaft'], 0, 'apprentice = Lehrling.'),
    Z('Adverb oder Adjektiv?', ['Adjektiv', 'Adverb'], [['slow', 0], ['slowly', 1], ['careful', 0], ['carefully', 1], ['easy', 0], ['easily', 1]], 'Adverb endet meist auf -ly.'),
    Z('Welcher Tag passt zu welchem Satz?', ['isn’t it?', 'is it?'], [['It’s nice, …', 0], ['It isn’t nice, …', 1], ['It’s cold today, …', 0], ['It isn’t cold today, …', 1]], 'positiv → negativ, negativ → positiv.'),
    Z('Zustimmen oder widersprechen?', ['zustimmen', 'widersprechen'], [['I agree.', 0], ['Exactly!', 0], ['That’s true.', 0], ['I don’t agree.', 1], ['I’m afraid I disagree.', 1], ['I’m not so sure.', 1]], 'agree / disagree.'),
    Z('Welches Wort gehört wohin?', ['Eigenschaft (Adjektiv)', 'Art und Weise (Adverb)'], [['brave', 0], ['bravely', 1], ['happy', 0], ['happily', 1], ['loud', 0], ['loudly', 1]], 'Adjektiv ↔ Adverb.'),
    L('She sings very ___. (good)', ['well'], 'good → well.', 'Setze das Adverb ein.'),
    L('He opened the door ___. (slow)', ['slowly'], 'slow → slowly.', 'Setze das Adverb ein.'),
    L('She held the tiny wheel ___. (careful)', ['carefully'], 'careful → carefully.', 'Setze das Adverb ein.'),
    L('She won the game ___. (easy)', ['easily'], 'easy → easily.', 'Setze das Adverb ein.'),
    L('He is a good player, ___ he? (is / isn’t)', ['isn’t', 'is not'], 'positiv → negativ.', 'Setze den Question Tag ein.'),
    L('You can’t swim, ___ you? (can / can’t)', ['can'], 'negativ → positiv.', 'Setze den Question Tag ein.'),
    L('You like pizza, ___ you? (do / don’t)', ['don’t', 'do not'], 'Present Simple.', 'Setze den Question Tag ein.'),
    L('She called you, ___ she? (did / didn’t)', ['didn’t', 'did not'], 'Past Simple.', 'Setze den Question Tag ein.'),
    L('I’m late, ___ I?', ['aren’t', 'are not'], 'aren’t I?', 'Setze den Question Tag ein.'),
    L('Let’s go, ___ we?', ['shall'], 'shall we?', 'Setze das fehlende Wort ein.'),
    L('I ___ with you. (Ich stimme zu.)', ['agree'], 'I agree.', 'Setze das fehlende Wort ein.'),
    L('She was ___ in Steyr in 1951. (geboren)', ['born'], 'was born.', 'Setze das fehlende Wort ein.'),
    L('He repairs clocks in his ___. (Werkstatt)', ['workshop'], 'workshop.', 'Setze das fehlende Wort ein.'),
    L('Making puppets is an old ___. (Handwerk)', ['craft'], 'craft = Handwerk.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Adverbien an.', 'She *quickly* opened the door and *carefully* looked inside and then spoke *quietly*', 'quickly, carefully, quietly.'),
    K('Klicke die Question Tags an.', 'You like pizza *don’t* *you* and she is nice *isn’t* *she*', 'don’t you, isn’t she.'),
    K('Klicke alle Wörter an, die Zustimmung zeigen.', '*Exactly* and *true* show agreement but disagree and no way do not', 'Exactly, true.'),
    K('Klicke alle Wörter an, die zum Handwerk passen.', 'The *clockmaker* showed her *apprentice* every *tool* in the *workshop* before lunch', 'clockmaker, apprentice, tool, workshop.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'is', 'nice', 'isn’t', 'she'], 'She is nice isn’t she?', true),
    S('Ordne die Wörter zu einem Satz.', ['You', 'like', 'pizza', 'don’t', 'you'], 'You like pizza don’t you?', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'opened', 'the', 'door', 'slowly'], 'He opened the door slowly.', true),
    S('Ordne die Wörter zu einem Satz.', ['Rosa', 'was', 'born', 'in', '1951'], 'Rosa was born in 1951.', true),
    H('She was nervous, but she took the old clock apart very carefully.', 'Wie zerlegte sie die Uhr?', ['vorsichtig', 'laut', 'schnell', 'wütend'], 0, 'carefully = vorsichtig.'),
    H('You like pizza, don’t you? – Yes, I do. – So do I!', 'Was bestätigt die zweite Person?', ['dass sie Pizza mag', 'dass sie keine Pizza mag', 'dass sie Hunger hat', 'dass sie kocht'], 0, 'Yes, I do.'),
    H('When she was nine, she found a broken clock in a dustbin. Later she opened her own workshop.', 'Was fand sie mit neun Jahren?', ['eine kaputte Uhr', 'ein Werkzeug', 'eine Puppe', 'einen Schlüssel'], 0, 'a broken clock.'),
    D('She is nice, isn’t she?', ['She is nice, isn’t she?', 'She’s nice, isn’t she?'], 'Sie ist nett, nicht wahr?'),
    D('He sings really well.', ['He sings really well.'], 'Er singt wirklich gut.'),
    D('I see it differently.', ['I see it differently.'], 'Ich sehe das anders.')
  ]
});
