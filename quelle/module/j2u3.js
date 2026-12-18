/* More! 2, Unit 3: Halloween (should / shouldn’t, Vorschläge machen). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u3'), {
  voraus: ['j2u2', 'en7', 'en17'],
  lp: ['H2b', 'L2a', 'G2b', 'S2a', 'S2b', 'M', 'K'],
  inhalt: [
    { h: 'Halloween: Wörter und Bräuche', html: `
      <p><b>Halloween</b> ist am Abend des <b>31. Oktober</b>. Die Bräuche kommen ursprünglich aus Irland und Großbritannien und wurden in den USA sehr beliebt; heute feiern viele Kinder auch bei uns eine Halloween-Party. In Österreich ist der traditionelle Feiertag <i>Allerheiligen</i> am 1. November – Halloween ist eher ein modernes Fest. Das ist ein schönes Thema für <b>Kultur und Gesellschaft</b>: Feste sind in jedem Land etwas anders.</p>
      ${tab(['English', 'Deutsch'], [
        [V('pumpkin') + ' · ' + V('lantern'), 'Kürbis · Laterne'], [V('ghost') + ' · ' + V('witch') + ' · ' + V('skeleton'), 'Geist · Hexe · Skelett'], [V('bat') + ' · ' + V('spider') + ' · ' + V('black cat'), 'Fledermaus · Spinne · schwarze Katze'],
        [V('costume') + ' · ' + V('mask'), 'Kostüm · Maske'], [V('sweets') + ' · ' + V('candle'), 'Süßigkeiten · Kerze'], [V('haunted house'), 'Spukhaus'], [V('scary') + ' · ' + V('spooky'), 'gruselig · schaurig'],
        [V('Trick or treat!'), 'Süßes oder Saures! (Kinder gehen von Haus zu Haus)']
      ])}
      <p>Ein kleiner Text (erfunden): <i>On Halloween night the street is full of ghosts, witches and skeletons. The children knock on doors and shout, “Trick or treat!” People give them sweets. In many houses there is a big pumpkin with a candle inside. It looks scary, but it’s fun!</i></p>` },
    { h: 'should und shouldn’t: Ratschläge geben', html: `
      <p><b>should</b> sagt: „Das ist <b>eine gute Idee</b>, das wäre gut für dich.“ Es entspricht dem deutschen „<b>du solltest</b>“. Es ist ein <b>Modalverb</b> – genau wie <i>can</i>, das du aus der 1. Klasse kennst. Deshalb gelten dieselben einfachen Regeln:</p>
      ${ul([
        '<b>Immer gleich</b> für alle Personen, <b>kein -s</b> bei he / she / it: ' + V('She should sleep more.'),
        '<b>Danach die Grundform ohne to</b>: ' + V('You should go to bed.') + ' – nicht <s>' + E('You should to go.') + '</s>.',
        '<b>Verneinung:</b> <i>should not</i> = ' + V('shouldn’t') + ': ' + V('You shouldn’t eat so many sweets.'),
        '<b>Frage:</b> <i>should</i> kommt nach vorn, <b>ohne do</b>: ' + V('Should I wear a costume?') + ' Kurzantwort: ' + V('Yes, you should.') + ' / ' + V('No, you shouldn’t.')
      ])}
      <p>Vergleiche mit <i>must</i>: <i>should</i> ist ein <b>Rat</b> („Das wäre klug“), <i>must</i> eine <b>Pflicht</b> („Das ist Vorschrift“, siehe Unit 10). Auf Deutsch hilft dir der Vergleich „sollte“ (Rat) – „muss“ (Pflicht).</p>
      ${tab(['Problem', 'Rat'], [
        [V('I’ve got a headache.'), V('You should drink some water.') + ' · ' + V('You should lie down.')],
        [V('I’m always tired.'), V('You should go to bed earlier.') + ' · ' + V('You shouldn’t use your phone at night.')],
        [V('I’m afraid of spiders.'), V('You shouldn’t look at them.') + ' · ' + V('You should talk to somebody.')]
      ])}` },
    { h: 'Vorschläge machen und darauf reagieren', html: `
      <p><i>should</i> gibst du <b>einer Person</b> als Rat. Wenn <b>ihr gemeinsam</b> etwas tun könnt, machst du einen <b>Vorschlag</b>. Dafür gibt es feste Wendungen – lerne sie als Ganzes:</p>
      ${tab(['Vorschlag', 'Danach kommt …', 'Beispiel'], [
        [V('Let’s …'), 'Grundform', V('Let’s make a pumpkin lantern.')],
        [V('Why don’t we …?'), 'Grundform', V('Why don’t we watch a scary film?')],
        [V('How about … ?') + ' / ' + V('What about … ?'), '-ing-Form oder Nomen', V('How about making pumpkin soup?') + ' · ' + V('What about a party?')],
        [V('We could …'), 'Grundform', V('We could ask Lena to come.')]
      ])}
      <p><b>Reaktionen:</b> zustimmen – ${V('Good idea!')} · ${V('Great, let’s do that.')} · ${V('Yes, why not?')} – oder höflich ablehnen – ${V('Sorry, I can’t. I’ve got a test.')} · ${V('I’d rather not, I don’t like scary films.')} · ${V('Maybe another time.')} Auch bei einer Ablehnung gehört ein Grund dazu (<i>because …</i>), das klingt freundlicher.</p>
      <p>Auf Deutsch sagen wir „Lass uns …“; im Englischen ist <i>Let’s</i> die Kurzform von <i>Let us</i> und wird <b>immer mit Apostroph</b> geschrieben.</p>` },
    { h: 'Eine Antwort-E-Mail mit Ratschlägen schreiben', html: `
      <p>Stell dir vor, ein Freund schreibt: „I’m always tired at school, and I don’t have time for my hobbies. What should I do?“ Mit einer kleinen Mindmap (Schlaf – Handy – Hobbys – Zeit einteilen) kannst du so antworten:</p>
      <p><i>Hi Jack, thanks for your email. I think you should go to bed earlier, because you need more sleep. You shouldn’t use your phone at night. Why don’t you make a timetable? You could write your homework times and your hobbies in it. How about asking your mum to help you? I hope this helps! Write soon, Anna</i></p>
      <p><b>Aufbau:</b> Anrede → Dank → <b>Ratschläge mit should / shouldn’t</b> (je mit Grund) → <b>Vorschläge mit Why don’t you / How about</b> → freundlicher Schluss (<i>I hope this helps!</i>). Drei bis fünf Ratschläge sind genug. Achte darauf, <b>nicht</b> nur Befehle zu geben: „You should …“ klingt viel höflicher als „Do this!“.</p>` }
  ],
  merke: `<ul>
    <li><b>should + Grundform</b> = Rat („du solltest“). Kein -s, kein to. Verneinung <b>shouldn’t</b>. Frage: <b>Should I …?</b> (ohne do).</li>
    <li>Vorschläge: <b>Let’s …</b> · <b>Why don’t we …?</b> · <b>How about + -ing?</b> · <b>We could …</b></li>
    <li>Reaktionen: <i>Good idea! / Sorry, I can’t. / I’d rather not.</i></li>
    <li>Halloween: <i>pumpkin, ghost, witch, costume, trick or treat</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('You should to go.')}</s> → ${E('You should go.')} · <s>${E('She shoulds sleep.')}</s> → ${E('She should sleep.')} · <s>${E('Do I should wear a costume?')}</s> → ${E('Should I wear a costume?')} · <s>${E('You don’t should eat sweets.')}</s> → ${E('You shouldn’t eat sweets.')} · <s>${E('How about go to the cinema?')}</s> → ${E('How about going to the cinema?')} · <s>${E('Lets go.')}</s> → ${E('Let’s go.')}</p>`,
  eltern: `<ul>
    <li><b>should</b> verhält sich wie <i>can</i> (Modalverb): kein -s, kein <i>to</i>, keine Hilfsverb-Frage mit <i>do</i>. Das ist die häufigste Fehlerquelle.</li>
    <li>Gute Übung: Das Kind gibt Ihnen (spielerisch) Ratschläge: <i>You should drink more water!</i> oder planen Sie gemeinsam etwas mit <i>Let’s …</i> und <i>Why don’t we …?</i>.</li>
    <li>Halloween ist ein Anlass, über Feste in verschiedenen Ländern zu sprechen (Kultur und Gesellschaft). Man muss Halloween natürlich nicht selbst feiern.</li>
    <li>Der Unterschied <i>should</i> (Rat) und <i>must</i> (Pflicht) wird in Kapitel 27 (Unit 10) vertieft.</li></ul>`,
  karten: [
    ['pumpkin', 'Kürbis'], ['ghost', 'Geist'], ['witch', 'Hexe'], ['skeleton', 'Skelett'], ['bat', 'Fledermaus'], ['spider', 'Spinne'], ['costume', 'Kostüm'], ['candle', 'Kerze'], ['sweets', 'Süßigkeiten'],
    ['Trick or treat!', 'Süßes oder Saures!'], ['haunted house', 'Spukhaus'], ['scary', 'gruselig'], ['should', 'sollte (Rat)'], ['shouldn’t', 'sollte nicht'], ['You should see a doctor.', 'Du solltest zum Arzt gehen.'],
    ['Should I come?', 'Soll ich kommen?'], ['Let’s go!', 'Lass uns gehen!'], ['Why don’t we play cards?', 'Warum spielen wir nicht Karten?'], ['How about making soup?', 'Wie wäre es, Suppe zu kochen?'],
    ['Good idea!', 'Gute Idee!'], ['I’d rather not.', 'Lieber nicht.'], ['advice', 'Rat, Ratschlag'], ['to suggest', 'vorschlagen'], ['to invite', 'einladen']
  ],
  pool: [
    A('Wie gibst du den Rat „Du solltest früher ins Bett gehen“?', ['You should go to bed earlier.', 'You should to go to bed earlier.', 'You shoulds go to bed earlier.', 'You should going to bed earlier.'], 0, 'should + Grundform.'),
    A('Welcher Satz ist richtig?', ['She should eat more fruit.', 'She shoulds eat more fruit.', 'She should eats more fruit.', 'She should to eat more fruit.'], 0, 'Kein -s bei should, kein to.'),
    A('Wie sagst du „Du solltest nicht so spät aufbleiben“?', ['You shouldn’t stay up so late.', 'You don’t should stay up so late.', 'You shouldn’t to stay up so late.', 'You not should stay up so late.'], 0, 'shouldn’t + Grundform.'),
    A('Wie fragst du „Soll ich ein Kostüm tragen?“', ['Should I wear a costume?', 'Do I should wear a costume?', 'Should I to wear a costume?', 'Am I should wear a costume?'], 0, 'Should + Subjekt + Grundform.'),
    A('Wie antwortest du auf „Should I take an umbrella?“ (ja)', ['Yes, you should.', 'Yes, you do.', 'Yes, you are.', 'Yes, you shoulds.'], 0, 'Kurzantwort wiederholt should.'),
    A('Welches Wort bedeutet „Kürbis“?', ['pumpkin', 'pancake', 'pocket', 'parrot'], 0, 'pumpkin = Kürbis.'),
    A('Was bedeutet „trick or treat“?', ['Süßes oder Saures', 'Verkleiden oder schlafen', 'Kuchen oder Eis', 'Spuk oder Spaß'], 0, 'Kinder fragen nach Süßigkeiten.'),
    A('Was bedeutet „ghost“?', ['Geist', 'Hexe', 'Skelett', 'Fledermaus'], 0, 'ghost = Geist.'),
    A('Welcher Satz macht einen gemeinsamen Vorschlag?', ['Let’s watch a scary film.', 'You should watch a scary film.', 'He watches a scary film.', 'I watched a scary film.'], 0, 'Let’s = lass uns.'),
    A('Wie schlägst du vor: „Wie wäre es mit Kürbissuppe?“', ['How about making pumpkin soup?', 'How about make pumpkin soup?', 'How about to make pumpkin soup?', 'What about we make pumpkin soup?'], 0, 'How about + -ing.'),
    A('Welche Antwort passt zu „Why don’t we go to the party?“', ['Good idea!', 'Yes, it did.', 'Because I do.', 'At six o’clock.'], 0, 'Zustimmung: Good idea!'),
    A('Du hast Kopfweh. Welcher Rat ist sinnvoll?', ['You should drink some water.', 'You should run a marathon.', 'You shouldn’t drink anything.', 'You should eat ten sweets.'], 0, 'Wasser trinken hilft.'),
    A('Welches Wort bedeutet „Kostüm“?', ['costume', 'custom', 'customer', 'cousin'], 0, 'costume = Kostüm.'),
    A('Wie lehnst du höflich ab?', ['I’d rather not.', 'I don’t.', 'I am not.', 'No, you.'], 0, 'I’d rather not = lieber nicht.'),
    A('Welcher Satz ist ein Rat?', ['You should sleep more.', 'You sleep more.', 'You slept more.', 'You are sleeping more.'], 0, 'should = Rat.'),
    A('Was bedeutet „haunted house“?', ['Spukhaus', 'Geisterbahn', 'Hexenhaus', 'Schloss'], 0, 'haunted = von Geistern heimgesucht.'),
    Z('Rat oder Vorschlag?', ['Rat (should)', 'Vorschlag (Let’s / How about)'], [['You should sleep more.', 0], ['Let’s go to the cinema.', 1], ['He shouldn’t eat so many sweets.', 0], ['How about playing cards?', 1], ['Why don’t we cook together?', 1], ['You shouldn’t stay up late.', 0]], 'should = Rat, Let’s / How about = Vorschlag.'),
    Z('Ordne die Halloween-Wörter zu.', ['Wesen / Tiere', 'Dinge'], [['bat', 0], ['spider', 0], ['ghost', 0], ['witch', 0], ['pumpkin', 1], ['costume', 1], ['candle', 1], ['sweets', 1]], 'Fledermaus, Spinne, Geist, Hexe sind Wesen.'),
    Z('Welcher Rat passt zu welchem Problem?', ['I’ve got a headache.', 'I’m tired.', 'I’m hungry.'], [['You should drink some water.', 0], ['You should go to bed early.', 1], ['You should eat a sandwich.', 2], ['You should take a rest.', 1], ['You should have some soup.', 2], ['You should lie down.', 0]], 'Kopfweh: trinken, hinlegen. Müde: ausruhen. Hunger: essen.'),
    Z('Richtig oder falsch gebildet?', ['richtig', 'falsch'], [['She should go.', 0], ['She shoulds go.', 1], ['He should to go.', 1], ['They shouldn’t shout.', 0], ['I should running.', 1], ['We should help.', 0]], 'should + Grundform, kein -s, kein to.'),
    L('You ___ go to bed earlier. (solltest)', ['should'], 'should + Grundform.', 'Setze das Modalverb ein.'),
    L('He ___ eat so many sweets. (sollte nicht)', ['shouldn’t', 'should not'], 'shouldn’t.', 'Setze die Verneinung ein.'),
    L('___ I wear a costume? – Yes, you should.', ['Should', 'should'], 'Should I …?', 'Setze das Modalverb ein.'),
    L('You should ___ some water. (drink)', ['drink'], 'Nach should: Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('How about ___ pumpkin soup? (make)', ['making'], 'How about + -ing.', 'Setze das Verb mit -ing ein.'),
    L('___ go to the party!', ['Let’s', 'Let us'], 'Let’s = Let us.', 'Setze den Vorschlag ein.'),
    L('Why don’t we ___ a film? (watch)', ['watch'], 'Why don’t we + Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('She should ___ more. (sleep)', ['sleep'], 'Nach should: Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('We shouldn’t ___ up too late. (stay)', ['stay'], 'stay up = aufbleiben.', 'Schreibe das Verb in der Grundform.'),
    L('Good ___! Let’s do it. (Idee)', ['idea'], 'Good idea!', 'Setze das fehlende Wort ein.'),
    L('Children shout “Trick or ___!”', ['treat'], 'Trick or treat!', 'Setze das fehlende Wort ein.'),
    L('On Halloween many people make a lantern from a ___.', ['pumpkin'], 'pumpkin = Kürbis.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Verben an, die nach should in der Grundform stehen.', 'You should *wear* a warm jacket and you shouldn’t *forget* your hat', 'wear und forget stehen in der Grundform.'),
    K('Klicke alle Halloween-Wörter an.', 'At the party I saw a *witch* and a *ghost* and a big *pumpkin* but no cakes', 'witch, ghost, pumpkin gehören zu Halloween.'),
    K('Klicke die Wörter an, die einen Rat ausdrücken.', 'You *should* eat well and you *shouldn’t* play games all night', 'should und shouldn’t geben einen Rat.'),
    K('Klicke die Wörter an, die einen Vorschlag einleiten.', '*Let’s* play a game and *why* *don’t* we eat pizza', 'Let’s und Why don’t we sind Vorschläge.'),
    S('Ordne die Wörter zu einem Satz.', ['You', 'should', 'go', 'to', 'bed', 'early'], 'You should go to bed early.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'shouldn’t', 'eat', 'so', 'much', 'chocolate'], 'She shouldn’t eat so much chocolate.', true),
    S('Ordne die Wörter zu einer Frage.', ['Should', 'I', 'wear', 'a', 'costume'], 'Should I wear a costume?', true),
    S('Ordne die Wörter zu einem Vorschlag.', ['Why', 'don’t', 'we', 'make', 'a', 'lantern'], 'Why don’t we make a lantern?', true),
    S('Ordne die Wörter zu einem Vorschlag.', ['Let’s', 'go', 'to', 'the', 'Halloween', 'party'], 'Let’s go to the Halloween party.', true),
    H('You look tired. You should go to bed early tonight.', 'Welchen Rat bekommt die Person?', ['früh ins Bett gehen', 'mehr Wasser trinken', 'einen Arzt anrufen', 'Hausübung machen'], 0, 'should go to bed early.'),
    H('On Halloween children dress up as ghosts and witches and ask for sweets.', 'Was machen die Kinder?', ['Sie verkleiden sich und bitten um Süßigkeiten.', 'Sie gehen schwimmen.', 'Sie lernen für die Schule.', 'Sie kochen Suppe.'], 0, 'dress up, ask for sweets.'),
    H('Why don’t we make a pumpkin lantern? – Good idea!', 'Was wollen sie machen?', ['eine Kürbislaterne basteln', 'Suppe kochen', 'ein Spiel spielen', 'Kostüme kaufen'], 0, 'make a pumpkin lantern.'),
    H('He shouldn’t eat so many sweets. His teeth hurt.', 'Was sollte er nicht tun?', ['so viele Süßigkeiten essen', 'zu viel schlafen', 'zu wenig trinken', 'zu laut singen'], 0, 'shouldn’t eat so many sweets.'),
    D('You should go to bed early.', ['You should go to bed early.'], 'Du solltest früh ins Bett gehen.'),
    D('Let’s go to the Halloween party.', ['Let’s go to the Halloween party.', 'Let us go to the Halloween party.'], 'Lass uns zur Halloween-Party gehen.'),
    D('She shouldn’t eat so many sweets.', ['She shouldn’t eat so many sweets.', 'She should not eat so many sweets.'], 'Sie sollte nicht so viele Süßigkeiten essen.'),
    D('How about making a costume?', ['How about making a costume?'], 'Wie wäre es, ein Kostüm zu basteln?')
  ]
});
