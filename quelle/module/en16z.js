{ const t = THEMEN.find(x => x.id === 'en16');
t.inhalt.push({ h: 'Unregelmäßige Verben lernen: Tipps und Gruppen', html: `
  <p>Im Deutschen kennst du viele unregelmäßige Verben: <i>gehen – ging – gegangen, sehen – sah – gesehen, essen – aß – gegessen</i>. Genauso gibt es im Englischen rund 200, aber nur etwa 50 sind wirklich wichtig. Sie sind leichter zu lernen, wenn du sie in <b>Gruppen</b> sortierst:</p>
  ${tab(['Gruppe', 'Beispiele'], [
    ['alle drei Formen gleich', V('put – put – put') + ' · ' + V('cut – cut – cut') + ' · ' + V('read – read – read') + ' (Aussprache: red)'],
    ['mit -ought / -aught', V('buy – bought') + ' · ' + V('think – thought') + ' · ' + V('catch – caught') + ' · ' + V('teach – taught')],
    ['Vokalwechsel i → a', V('drink – drank') + ' · ' + V('swim – swam') + ' · ' + V('sing – sang') + ' · ' + V('sit – sat')],
    ['mit -t am Ende', V('send – sent') + ' · ' + V('spend – spent') + ' · ' + V('leave – left') + ' · ' + V('feel – felt')],
    ['ganz anders', V('go – went') + ' · ' + V('be – was / were') + ' · ' + V('do – did') + ' · ' + V('have – had')]
  ])}
  <p>Eine Erzählung (erfunden): <i>Last weekend we went to the lake. I got up early and ate a big breakfast. My brother took the bag and my dad bought some ice cream. We swam, saw some ducks and made a fire. In the evening I felt tired and slept in the car. I didn’t see the sunset, but my sister took a photo.</i></p>
  <p><b>Fragen und Verneinung:</b> Hier ist der wichtigste Satz des Kapitels: <b>Nach <i>did</i> und <i>didn’t</i> steht immer die Grundform.</b> <i>I went</i> → <i>I didn’t go</i> → <i>Did you go?</i>. Das Hilfsverb trägt die Vergangenheit, das Verb muss sie nicht mehr zeigen. Eine Ausnahme: <i>be</i> (<i>was / were</i>) braucht kein <i>did</i>.</p>` });
t.pool.push(
  A('Wie heißt „think“ im Past Simple?', ['thought', 'thinked', 'thoughted', 'thank'], 0, 'think → thought.'),
  A('Wie heißt „swim“ im Past Simple?', ['swam', 'swimmed', 'swum', 'swom'], 0, 'swim → swam.'),
  A('Wie heißt „take“ im Past Simple?', ['took', 'taked', 'taken', 'tooked'], 0, 'take → took.'),
  A('Wie heißt „leave“ im Past Simple?', ['left', 'leaved', 'lefted', 'leaft'], 0, 'leave → left.'),
  A('Wie heißt „drink“ im Past Simple?', ['drank', 'drinked', 'drunk', 'drunken'], 0, 'drink → drank.'),
  A('Wie heißt „write“ im Past Simple?', ['wrote', 'writed', 'written', 'wroted'], 0, 'write → wrote.'),
  A('Wie heißt „come“ im Past Simple?', ['came', 'comed', 'come', 'camed'], 0, 'come → came.'),
  A('Wie fragst du „Was hast du gestern gegessen?“', ['What did you eat yesterday?', 'What did you ate yesterday?', 'What you ate yesterday?', 'What do you eat yesterday?'], 0, 'did + Grundform.'),
  A('Wie sagst du „Er hat nicht angerufen“?', ['He didn’t call.', 'He didn’t called.', 'He not called.', 'He doesn’t called.'], 0, 'didn’t + Grundform.'),
  Z('Ordne zu: Grundform oder Past Simple?', ['Grundform', 'Past Simple'], [['buy', 0], ['bought', 1], ['sit', 0], ['sat', 1], ['feel', 0], ['felt', 1]], 'buy, sit, feel = Grundform.'),
  Z('Ordne zu: Welche Gruppe?', ['bought, thought', 'sang, swam'], [['buy', 0], ['sing', 1], ['think', 0], ['swim', 1]], 'buy/think → -ought; sing/swim → i→a.'),
  L('We ___ a lot of ice cream. (eat)', ['ate'], 'eat → ate.', 'Schreibe das Verb im Past Simple.'),
  L('I ___ my keys at home. (leave)', ['left'], 'leave → left.', 'Schreibe das Verb im Past Simple.'),
  L('He ___ me a present. (give)', ['gave'], 'give → gave.', 'Schreibe das Verb im Past Simple.'),
  L('She ___ a cake for my birthday. (make)', ['made'], 'make → made.', 'Schreibe das Verb im Past Simple.'),
  L('They didn’t ___ the match. (win)', ['win'], 'Nach didn’t Grundform.', 'Schreibe das Verb in der Grundform.'),
  L('Did he ___ his homework? (do)', ['do'], 'Nach did Grundform.', 'Schreibe das Verb in der Grundform.'),
  L('I ___ him at the shop. (see)', ['saw'], 'see → saw.', 'Schreibe das Verb im Past Simple.'),
  K('Klicke alle unregelmäßigen Vergangenheitsformen an.', 'We *went* to the lake and *swam* and *saw* ducks and played games', 'went, swam, saw sind unregelmäßig.'),
  K('Klicke alle Verben in der Grundform nach „did / didn’t“ an.', 'Did you *go* and did she *see* it and I didn’t *eat* anything', 'go, see, eat stehen nach did / didn’t in der Grundform.'),
  S('Ordne die Wörter zu einem Satz.', ['We', 'went', 'to', 'the', 'lake', 'and', 'swam'], 'We went to the lake and swam.', true),
  S('Ordne die Wörter zu einer Frage.', ['Did', 'you', 'see', 'the', 'film', 'last', 'night'], 'Did you see the film last night?', true),
  H('We went to the lake and I swam for an hour.', 'Du hörst einen Satz. Was machte die Person im See?', ['schwimmen', 'angeln', 'segeln', 'tauchen'], 0, 'swam = schwamm.'),
  H('Did you see the match? – Yes, I did. We won three to one.', 'Du hörst ein Gespräch. Wie ging das Spiel aus?', ['3 : 1 gewonnen', '1 : 3 verloren', '3 : 3 unentschieden', 'Das Spiel fiel aus'], 0, 'won three to one = 3:1 gewonnen.'),
  D('I didn’t see the film.', ['I didn’t see the film.', 'I did not see the film.'], 'I didn’t see the film. = Ich habe den Film nicht gesehen.'),
  D('What did you eat yesterday?', ['What did you eat yesterday?'], 'What did you eat yesterday? = Was hast du gestern gegessen?')
);
t.karten.push(['think – thought', 'denken – dachte'], ['swim – swam', 'schwimmen – schwamm'], ['write – wrote', 'schreiben – schrieb'], ['give – gave', 'geben – gab'], ['leave – left', 'verlassen – verließ'], ['drink – drank', 'trinken – trank'], ['sit – sat', 'sitzen – saß'], ['come – came', 'kommen – kam'], ['do – did', 'tun – tat'], ['win – won', 'gewinnen – gewann']);
}
