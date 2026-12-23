/* Present Simple und Past Simple wiederholen, ein Wandbild für die Schule, Meinungen, E-Mail. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u1'), {
  lp: ['H3', 'L3a', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M'],
  inhalt: [
    { h: 'Present Simple und Past Simple im Vergleich', html: `
      <p>Das <b>Present Simple</b> beschreibt <b>Gewohnheiten und Tatsachen</b> (<i>She draws every day.</i>), das <b>Past Simple</b> beschreibt <b>abgeschlossene Handlungen</b> in der Vergangenheit (<i>She drew a tiger last night.</i>).</p>
      ${tab(['', 'Present Simple', 'Past Simple'], [
        ['Aussage', V('I paint at school.') + '<br>' + V('He mixes the colours.'), V('I painted a wall last year.') + '<br>' + V('He mixed the colours yesterday.')],
        ['Verneinung', V('We don’t like grey walls.') + '<br>' + V('She doesn’t draw.'), V('We didn’t like the first idea.') + '<br>' + V('She didn’t draw.')],
        ['Frage', V('Do you draw a lot?') + '<br>' + V('Does he help?'), V('Did you go to the workshop?') + '<br>' + V('Did he help?')],
        ['Signalwörter', 'every day, usually, often, never, on Mondays', 'yesterday, last week, two years ago, in 2020']
      ])}
      <p><b>Wiederholung:</b> Present Simple: bei <i>he / she / it</i> ein <b>-s</b> (<i>paints, goes, mixes</i>). Past Simple: regelmäßig <b>-ed</b> (<i>painted, mixed</i>), unregelmäßig lernen (<i>draw – drew, go – went, choose – chose</i>). In Verneinung und Frage steht <b>do / does / did + Grundform</b>: <i>Did she <b>draw</b>?</i> (nicht <s>drew</s>).</p>` },
    { h: 'Ein Wandbild für die Schule: Wortschatz', html: `
      <p>Eine Klasse möchte die graue Mauer hinter dem Turnsaal bemalen (erfunden). Ein großes <b>Wandbild</b> heißt <b>mural</b>. Wörter dazu:</p>
      ${tab(['English', 'Deutsch'], [
        [V('mural') + ' · ' + V('wall') + ' · ' + V('sketch') + ' · ' + V('design') + ' · ' + V('paintbrush') + ' · ' + V('bucket of paint'), 'Wandbild · Mauer, Wand · Skizze · Entwurf · Pinsel · Farbkübel'],
        [V('to draw') + ' · ' + V('to paint') + ' · ' + V('to mix') + ' · ' + V('to spray') + ' · ' + V('to choose') + ' · ' + V('to vote for an idea'), 'zeichnen · malen · mischen · sprühen · auswählen · für eine Idee stimmen'],
        [V('bright') + ' · ' + V('dark') + ' · ' + V('pale') + ' · ' + V('colourful') + ' · ' + V('dull'), 'hell, leuchtend · dunkel · blass · bunt · langweilig, matt'],
        [V('triangle') + ' · ' + V('circle') + ' · ' + V('stripe') + ' · ' + V('shadow') + ' · ' + V('background'), 'Dreieck · Kreis · Streifen · Schatten · Hintergrund']
      ])}
      <p>Über Bilder sprechen: ${V('What kind of pictures do you like?')} · ${V('I’m into comics.')} · ${V('My favourite colour is …')} · ${V('In the background you can see …')} · ${V('The colours are really bright.')} · ${V('It looks a bit empty.')} (Es sieht ein bisschen leer aus.)</p>` },
    { h: 'Meinungen geben und erfragen', html: `
      <p>Wenn du <b>nach einer Meinung fragst</b> oder <b>eine gibst</b>, brauchst du feste Wendungen. Wichtig ist, dass du <b>begründest</b> (<i>because</i>) und <b>höflich widersprichst</b>.</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Meinung erfragen', V('What do you think of the picture?') + ' · ' + V('How do you like it?') + ' · ' + V('Do you like it?')],
        ['Meinung geben', V('I think it’s great.') + ' · ' + V('In my opinion, it’s too dark.') + ' · ' + V('I love / quite like / don’t like it.')],
        ['Zustimmen', V('I agree.') + ' · ' + V('Me too.') + ' · ' + V('That’s what I think, too.')],
        ['Widersprechen', V('I see it differently.') + ' · ' + V('I’m not sure about that.') + ' · ' + V('I don’t agree because …')],
        ['Begründen', V('It’s great because the colours are so bright.')]
      ])}
      <p>Dialog (erfunden): <i>– What do you think of the sketch with the flying bikes? – I quite like it. The idea is funny. – I see it differently. The background is boring, in my opinion. – Maybe, but we could add some clouds!</i></p>` },
    { h: 'Eine E-Mail über ein Projekt schreiben', html: `
      <p>In einer <b>E-Mail</b> an eine Freundin oder einen Freund erzählst du <b>locker</b> von einem Erlebnis. Du verwendest meist das <b>Past Simple</b> und zeigst deine Gefühle.</p>
      <p>Muster (erfunden): <i>Hi Anna, How are you? Last Saturday we painted the wall behind our gym and it was amazing! We worked for six hours. First we drew the lines with chalk, then we mixed the colours. Paul stepped into a bucket of green paint, and he left green footprints everywhere! In the end we painted leaves around them, and now they look great. Do you want to come and see it? Write back soon! Best wishes, Tom</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Anrede', V('Hi Anna,') + ' · ' + V('Dear Anna,')],
        ['Einstieg', V('How are you?') + ' · ' + V('Thanks for your email.') + ' · ' + V('I’m writing to tell you about …')],
        ['Erzählen', V('We painted … last Saturday.') + ' · ' + V('It was great / amazing / awful.')],
        ['Schluss', V('Write back soon!') + ' · ' + V('Hope to see you soon!') + ' · ' + V('Best wishes, …')]
      ])}
      <p><b>Kleiner Artikel:</b> Für die Schulzeitung passt ein <b>kurzer Text</b> über das Projekt. Verwende lebendige Verben (<i>splashed, laughed, climbed</i>), Adjektive (<i>incredible, colourful</i>) und am Schluss einen <b>Satz mit Wirkung</b>: <i>A wall can say good morning, too.</i></p>` }
  ],
  merke: `<ul>
    <li><b>Present Simple:</b> Gewohnheiten, Tatsachen (<i>She draws every day.</i>), -s bei he / she / it.</li>
    <li><b>Past Simple:</b> abgeschlossen, mit Zeitangabe (<i>She drew yesterday.</i>), -ed oder unregelmäßig.</li>
    <li>Verneinung und Frage: <b>do / does / did + Grundform</b>.</li>
    <li>Meinung: <i>What do you think of …? I think … In my opinion … I agree. I see it differently.</i> – immer begründen (<i>because</i>).</li>
    <li>E-Mail über ein Projekt: Anrede – Einstieg – Erlebnis in der Vergangenheit – Schluss mit Gruß.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('She draw every day.')}</s> → ${E('She draws every day.')} · <s>${E('Did you went to the workshop?')}</s> → ${E('Did you go to the workshop?')} · <s>${E('He didn’t drew.')}</s> → ${E('He didn’t draw.')} · <s>${E('I think the picture is not good, because not interesting.')}</s> → ${E('I don’t think the picture is good because it isn’t interesting.')} · <s>${E('I like very much comics.')}</s> → ${E('I like comics very much.')}</p>`,
  eltern: `<ul>
    <li>Dieses Kapitel <b>wiederholt</b> Present Simple und Past Simple, die schon aus der ersten und zweiten Klasse bekannt sind. Wenn Ihr Kind hier sicher ist, ist das ein gutes Zeichen für die weiteren Kapitel.</li>
    <li>Ein Alltagstipp: Schauen Sie gemeinsam ein Bild an (zu Hause, in der Stadt, in einem Buch) und sagen Sie abwechselnd auf Englisch, was gefällt und was nicht (<i>I like … because …</i>).</li>
    <li>Die Meinungssätze sind für Gespräche und Aufsätze nützlich; am wichtigsten ist die <b>Begründung</b> mit <i>because</i>.</li>
    <li>Das Wandbild-Projekt und die E-Mail im Kapitel sind erfunden.</li></ul>`,
  karten: [
    ['mural', 'Wandbild'], ['sketch', 'Skizze'], ['paintbrush', 'Pinsel'], ['design', 'Entwurf'], ['draw – drew', 'zeichnen'], ['mix', 'mischen'], ['choose – chose', 'auswählen'],
    ['vote for', 'stimmen für'], ['bright', 'hell, leuchtend'], ['dark', 'dunkel'], ['pale', 'blass'], ['colourful', 'bunt'], ['dull', 'langweilig, matt'], ['triangle', 'Dreieck'], ['circle', 'Kreis'], ['stripe', 'Streifen'],
    ['shadow', 'Schatten'], ['background', 'Hintergrund'], ['What do you think of it?', 'Was hältst du davon?'], ['In my opinion, …', 'Meiner Meinung nach …'], ['I see it differently.', 'Ich sehe das anders.'],
    ['It looks a bit empty.', 'Es sieht ein bisschen leer aus.'], ['Write back soon!', 'Schreib bald zurück!'], ['I’m writing to tell you about …', 'Ich schreibe, um dir von … zu erzählen.']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['She draws every day.', 'She draw every day.', 'She drawing every day.', 'She does draws every day.'], 0, 'he / she / it + -s.'),
    A('Welcher Satz ist richtig?', ['Did you go to the workshop?', 'Did you went to the workshop?', 'Do you went to the workshop?', 'Did you going to the workshop?'], 0, 'Did + Grundform.'),
    A('Welcher Satz ist richtig?', ['He didn’t help.', 'He didn’t helped.', 'He not help.', 'He didn’t helps.'], 0, 'didn’t + Grundform.'),
    A('Welche Zeit passt zu „yesterday“?', ['Past Simple', 'Present Simple', 'Present Perfect', 'going to'], 0, 'yesterday → Past Simple.'),
    A('Welche Zeit passt zu „every day“?', ['Present Simple', 'Past Simple', 'Past Perfect', 'Past Continuous'], 0, 'every day → Present Simple.'),
    A('Wie ist die Past-Simple-Form von „choose“?', ['chose', 'choosed', 'chosen', 'chooses'], 0, 'choose – chose – chosen.'),
    A('Wie ist die Past-Simple-Form von „draw“?', ['drew', 'drawn', 'drawed', 'draw'], 0, 'draw – drew – drawn.'),
    A('Was bedeutet „mural“?', ['Wandbild', 'Mauer', 'Maler', 'Muster'], 0, 'mural = Wandbild.'),
    A('Was bedeutet „paintbrush“?', ['Pinsel', 'Farbkübel', 'Bürste für die Haare', 'Kreide'], 0, 'paintbrush = Pinsel.'),
    A('Was bedeutet „shadow“?', ['Schatten', 'Schaden', 'Licht', 'Form'], 0, 'shadow = Schatten.'),
    A('Wie fragst du nach der Meinung?', ['What do you think of the picture?', 'What do you think the picture?', 'How you like the picture?', 'What think you of the picture?'], 0, 'What do you think of …?'),
    A('Wie widersprichst du höflich?', ['I see it differently.', 'You are stupid.', 'No!', 'That’s rubbish.'], 0, 'höflich.'),
    A('Wie beginnst du eine E-Mail an eine Freundin?', ['Hi Anna,', 'Dear Sir or Madam,', 'To whom it may concern,', 'Yours faithfully,'], 0, 'informell: Hi / Dear Anna.'),
    A('Wie schließt du eine freundschaftliche E-Mail?', ['Write back soon! Best wishes, Tom', 'Yours faithfully, Tom', 'I look forward to your reply, Tom Brandt', 'Regards from the company'], 0, 'informell.'),
    A('Was gehört in eine E-Mail über ein Erlebnis?', ['Was passierte, wie es war, wie du dich fühltest', 'Eine Bewerbung mit Lebenslauf und Foto für eine Stelle', 'Ein Rezept', 'Eine Preisliste'], 0, 'Erlebnis.'),
    Z('Present Simple oder Past Simple?', ['Present Simple', 'Past Simple'], [['She paints flowers.', 0], ['She painted flowers yesterday.', 1], ['I draw comics.', 0], ['I drew comics last year.', 1], ['He doesn’t like grey.', 0], ['He didn’t like the sketch.', 1]], 'Gewohnheit vs. abgeschlossen.'),
    Z('Form oder Werkzeug?', ['Form', 'Werkzeug'], [['triangle', 0], ['circle', 0], ['stripe', 0], ['paintbrush', 1], ['bucket', 1], ['chalk', 1]], 'Formen / Dinge zum Malen.'),
    Z('Meinung: positiv oder negativ?', ['positiv', 'negativ'], [['I love it.', 0], ['It’s amazing.', 0], ['It’s great.', 0], ['It’s boring.', 1], ['It’s too dark.', 1], ['I don’t like it.', 1]], 'positiv / negativ.'),
    Z('Zustimmen oder widersprechen?', ['zustimmen', 'widersprechen'], [['Me too.', 0], ['I agree.', 0], ['That’s what I think, too.', 0], ['I see it differently.', 1], ['I’m not sure about that.', 1], ['I don’t agree because …', 1]], 'agree / disagree.'),
    L('She ___ every day. (draw)', ['draws'], 'she → draws.', 'Setze die Form ein.'),
    L('We ___ to a workshop last Saturday. (go)', ['went'], 'go – went.', 'Setze die Form ein.'),
    L('Did you ___ the sketch? (like)', ['like'], 'Did + Grundform.', 'Setze die Form ein.'),
    L('He ___ help us yesterday. (didn’t)', ['didn’t', 'did not'], 'didn’t + Grundform.', 'Setze die Form ein.'),
    L('We ___ for six hours last Saturday. (work)', ['worked'], 'work → worked.', 'Setze die Form ein.'),
    L('She ___ the blue design last week. (choose)', ['chose'], 'choose – chose.', 'Setze die Form ein.'),
    L('___ you draw a lot? – Yes, I do.', ['Do'], 'Do you …?', 'Setze do oder does ein.'),
    L('___ he like comics? – No, he doesn’t.', ['Does'], 'Does he …?', 'Setze do oder does ein.'),
    L('In my ___, the picture is great. (Meinung)', ['opinion'], 'in my opinion.', 'Setze das fehlende Wort ein.'),
    L('There are some clouds in the ___. (Hintergrund)', ['background'], 'background.', 'Setze das fehlende Wort ein.'),
    L('First we made a ___ on paper. (Skizze)', ['sketch'], 'sketch.', 'Setze das fehlende Wort ein.'),
    L('Write ___ soon! (zurück)', ['back'], 'write back.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Verben im Past Simple an.', 'We *painted* for six hours and Paul *stepped* into a bucket and everybody *laughed* a lot', 'painted, stepped, laughed.'),
    K('Klicke alle Verben im Present Simple an.', 'She *draws* comics and he *mixes* the colours and they *love* bright walls', 'draws, mixes, love.'),
    K('Klicke alle Wörter an, die zum Malen gehören.', 'The *sketch* was ready and we took a *paintbrush* and *paint* for the *mural* after lunch', 'sketch, paintbrush, paint, mural.'),
    K('Klicke alle Meinungs-Ausdrücke an.', '*In* *my* *opinion* the wall is great but I *see* it *differently* says Tom', 'In my opinion, see, differently.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'draws', 'a', 'picture', 'every', 'day'], 'She draws a picture every day.', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'painted', 'for', 'six', 'long', 'hours'], 'We painted for six long hours.', true),
    S('Ordne die Wörter zu einer Frage.', ['Did', 'you', 'go', 'to', 'the', 'workshop'], 'Did you go to the workshop?', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'do', 'you', 'think', 'of', 'the', 'picture'], 'What do you think of the picture?', true),
    H('Last Saturday we painted the wall behind our gym and it was amazing! We worked for six hours.', 'Wie lange arbeiteten sie?', ['sechs Stunden', 'eine Stunde', 'drei Stunden', 'zehn Minuten'], 0, 'six hours.'),
    H('What do you think of the sketch? – I quite like it. The idea is funny. – I see it differently. The background is boring.', 'Was findet die zweite Person?', ['Der Hintergrund ist langweilig.', 'Die Idee ist langweilig.', 'Das Bild ist zu dunkel.', 'Das Bild ist toll.'], 0, 'The background is boring.'),
    H('Do you draw? – Yes, I do. I draw comics and my brother paints model trains.', 'Was macht der Bruder?', ['Er bemalt Modellzüge.', 'Er zeichnet Comics.', 'Er baut Häuser.', 'Er malt Porträts.'], 0, 'paints model trains.'),
    D('She draws every day.', ['She draws every day.'], 'Sie zeichnet jeden Tag.'),
    D('We painted the wall last Saturday.', ['We painted the wall last Saturday.'], 'Wir haben letzten Samstag die Mauer bemalt.'),
    D('What do you think of the picture?', ['What do you think of the picture?'], 'Was hältst du von dem Bild?')
  ]
});
