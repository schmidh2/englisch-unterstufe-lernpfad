/* be going to, will, Pläne und Vorhersagen, Seifenkistenrennen, Zusammenfassung, Renngeschichte. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u14'), {
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'S3c', 'M'],
  inhalt: [
    { h: 'Zukunft: going to, will und Present Continuous', html: `
      <p>Es gibt mehrere Wege, über die <b>Zukunft</b> zu sprechen. Jeder hat eine eigene Aufgabe:</p>
      ${tab(['Form', 'wann', 'Beispiel'], [
        ['<b>be going to</b> + Grundform', 'Plan oder Absicht; Vorhersage mit Anzeichen', V('I’m going to build a soapbox car.') + '<br>' + V('Look at the sky! It’s going to rain.')],
        ['<b>will</b> + Grundform', 'spontane Entscheidung, Vermutung, Versprechen', V('I’ll help you.') + '<br>' + V('I think it will be hot tomorrow.')],
        ['<b>Present Continuous</b>', 'fest vereinbarter Termin', V('We’re meeting the team on Monday.')],
        ['<b>Present Simple</b>', 'Fahrplan, Kalender', V('The plane leaves at nine.')]
      ])}
      <p><b>Wie unterscheide ich <i>going to</i> und <i>will</i>?</b> Fragen: <i>Habe ich es schon geplant?</i> → <b>going to</b>. <i>Entscheide ich es gerade jetzt?</i> → <b>will</b>. <i>Sehe ich schon Anzeichen?</i> → <b>going to</b>. <i>Ist es nur meine Meinung?</i> → <b>will</b> (mit <i>I think, probably</i>).</p>
      ${tab(['', 'Beispiel'], [
        ['Frage', V('Are you going to come?') + ' · ' + V('What are you going to do?')],
        ['Verneinung', V('I’m not going to tell her.') + ' · ' + V('They aren’t going to win.')],
        ['Wahrscheinlichkeit', V('I think it will rain.') + ' · ' + V('It might rain.') + ' · ' + V('It definitely won’t rain.')]
      ])}` },
    { h: 'Wir bauen eine Seifenkiste: Pläne für das große Rennen', html: `
      <p>Eine <b>Seifenkiste</b> (<i>soapbox car</i>) ist ein selbst gebautes Fahrzeug <b>ohne Motor</b>, das einen Hügel hinunterrollt. Das Rennen in <b>Hillbrook</b> ist erfunden. Wörter dafür:</p>
      ${tab(['English', 'Deutsch'], [
        [V('race') + ' · ' + V('track') + ' · ' + V('hill') + ' · ' + V('start') + ' · ' + V('finish line') + ' · ' + V('prize'), 'Rennen · Strecke · Hügel · Start · Ziellinie · Preis'],
        [V('wheel') + ' · ' + V('brakes') + ' · ' + V('steering wheel') + ' · ' + V('seat') + ' · ' + V('rope'), 'Rad · Bremsen · Lenkrad · Sitz · Seil'],
        [V('hammer') + ' · ' + V('nail') + ' · ' + V('spanner') + ' · ' + V('paint') + ' · ' + V('helmet') + ' · ' + V('first-aid kit'), 'Hammer · Nagel · Schraubenschlüssel · Farbe · Helm · Erste-Hilfe-Set'],
        [V('to build') + ' · ' + V('to fix') + ' · ' + V('to test') + ' · ' + V('to steer') + ' · ' + V('to brake') + ' · ' + V('to overtake'), 'bauen · reparieren · testen · lenken · bremsen · überholen']
      ])}
      <p>Regeln für das Rennen: <i>Wear a helmet. Test your brakes before the start. Don’t push other cars. Stay on the track.</i> Pläne mit <i>going to</i>: <i>We’re going to paint our car green. I’m going to steer, and Jan is going to push at the start. We aren’t going to use old wheels.</i></p>` },
    { h: 'Eine Zusammenfassung (summary) schreiben', html: `
      <p>Eine <b>Zusammenfassung</b> gibt <b>kurz die wichtigsten Punkte</b> eines Textes oder Gesprächs wieder – in <b>eigenen Worten</b>, im <b>Present Simple</b>, ohne Einzelheiten und ohne eigene Meinung.</p>
      <p>Beispiel-Text (erfunden): <i>Four friends from Hillbrook built a soapbox car in an old garage. They worked every Saturday for two months. On the day of the race, one wheel came off five minutes before the start. An older boy from another team gave them a new wheel. They finished in sixth place, and they invited the boy to join their team. They said it was the best sixth place ever.</i></p>
      <p>Zusammenfassung: <i>Four friends build a soapbox car for a race. Just before the start they lose a wheel, but a boy from another team helps them. They finish sixth, and the boy joins their team.</i></p>
      ${tab(['Tipps', 'Erklärung'], [
        ['Länge', 'ein Drittel bis ein Viertel des Originals'],
        ['Zeit', 'Present Simple'],
        ['Inhalt', 'Wer? Wo? Was? Wie endet es?'],
        ['Nicht', 'wörtlich abschreiben, eigene Meinung, kleine Details']
      ])}` },
    { h: 'Eine Renngeschichte schreiben', html: `
      <p>Eine spannende Geschichte besteht aus <b>Einleitung</b> (Ort, Figuren), <b>Problem</b>, <b>Höhepunkt</b> und <b>Schluss</b>. Du erzählst im <b>Past Simple</b>, mit <b>Past Continuous</b> für Szenen und Zeitwörtern (<i>suddenly, then, finally</i>). Auch in der Vergangenheit kannst du nach vorn schauen: <i>She knew that she was going to need help.</i></p>
      <p>Muster-Beginn (erfunden): <i>It was early morning, and fog was lying over the hill. Lena and her brother Tom were sitting in their green soapbox car. “Look at that wheel!” Tom whispered. “It’s going to fall off!” Suddenly, somebody waved the flag. …</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Einleitung', V('It was early morning when …') + ' · ' + V('The sun was setting …')],
        ['Problem', V('Suddenly, …') + ' · ' + V('Something strange happened.') + ' · ' + V('We were lost.')],
        ['Höhepunkt', V('To our surprise, …') + ' · ' + V('We couldn’t believe our eyes.')],
        ['Schluss', V('In the end, …') + ' · ' + V('From that day on, …') + ' · ' + V('We were tired but happy.')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>be going to</b> = Plan oder Vorhersage mit Anzeichen · <b>will</b> = spontane Entscheidung, Vermutung, Versprechen.</li>
    <li><b>Present Continuous</b> = fester Termin · <b>Present Simple</b> = Fahrplan.</li>
    <li>Rennen: <i>track, wheel, brakes, helmet, finish line, to steer, to overtake.</i></li>
    <li><b>Zusammenfassung:</b> kurz, eigene Worte, Present Simple, ohne Meinung.</li>
    <li>Geschichte: Einleitung – Problem – Höhepunkt – Schluss, Past Simple + Past Continuous.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I will build a car this summer.')}</s> (bereits geplant) → ${E('I’m going to build a car this summer.')} · <s>${E('Look at the sky! It will rain!')}</s> → ${E('Look at the sky! It’s going to rain!')} · <s>${E('I’m going to going to the zoo.')}</s> → ${E('I’m going to go to the zoo.')} · <s>${E('I’ll to help you.')}</s> → ${E('I’ll help you.')} · <s>${E('We going to win.')}</s> → ${E('We’re going to win.')}</p>`,
  eltern: `<ul>
    <li>Die <b>Zukunftsformen</b> sind eine häufige Frage. Faustregel: <i>going to</i> für <b>Pläne</b> und Anzeichen („Ich habe vor …“), <i>will</i> für <b>spontane Entscheidungen</b> und Vermutungen („Ich helfe dir!“). In der Praxis sind beide oft austauschbar; das Kind soll sie verstehen und sicher bilden.</li>
    <li>Die <b>Zusammenfassung</b> ist wichtig für den Schulalltag und die spätere Matura-Vorbereitung. Üben Sie sie mit kurzen Texten: „Fasse in drei Sätzen zusammen.“</li>
    <li>Das Rennen, der Ort Hillbrook und alle Personen sind erfunden.</li>
    <li>Planen Sie gemeinsam ein kleines Bastelprojekt auf Englisch: <i>What are we going to build? What do we need? Who is going to help?</i></li></ul>`,
  karten: [
    ['race', 'Rennen'], ['track', 'Strecke'], ['hill', 'Hügel'], ['finish line', 'Ziellinie'], ['wheel', 'Rad'], ['brakes', 'Bremsen'], ['helmet', 'Helm'], ['steering wheel', 'Lenkrad'],
    ['soapbox car', 'Seifenkiste'], ['first-aid kit', 'Erste-Hilfe-Set'], ['steer', 'lenken'], ['overtake', 'überholen'], ['I’m going to …', 'Ich habe vor …'], ['It’s going to rain.', 'Es wird regnen.'],
    ['I’ll help you.', 'Ich helfe dir.'], ['I think it will …', 'Ich glaube, es wird …'], ['summary', 'Zusammenfassung'], ['prize', 'Preis (Gewinn)'], ['suddenly', 'plötzlich'], ['in the end', 'am Ende'],
    ['We couldn’t believe our eyes.', 'Wir trauten unseren Augen nicht.'], ['hammer', 'Hammer'], ['nail', 'Nagel'], ['fix', 'reparieren']
  ],
  pool: [
    A('Welcher Satz zeigt einen Plan?', ['I’m going to build a soapbox car.', 'I will probably like the race.', 'I build cars every year.', 'I built a soapbox car.'], 0, 'going to = Plan.'),
    A('Welcher Satz zeigt eine spontane Entscheidung?', ['I’ll help you!', 'I’m going to help you.', 'I’m helping you tomorrow.', 'I help you tomorrow.'], 0, 'will = spontan.'),
    A('Wie sagst du „Es wird regnen“ (Anzeichen: dunkle Wolken)?', ['It’s going to rain.', 'It will to rain.', 'It is going rain.', 'It goes to rain.'], 0, 'going to.'),
    A('Welcher Satz zeigt einen fixen Termin?', ['We’re meeting the team on Monday.', 'We will meet the team, I think.', 'We usually meet the team.', 'We met the team.'], 0, 'Present Continuous.'),
    A('Welcher Satz zeigt einen Fahrplan?', ['The plane leaves at nine.', 'The plane is leaving.', 'The plane will leave.', 'The plane left.'], 0, 'Present Simple.'),
    A('Welcher Satz ist richtig?', ['I’m going to go to the zoo.', 'I’m going to going to the zoo.', 'I’m going go to the zoo.', 'I going to go to the zoo.'], 0, 'going to + Grundform.'),
    A('Welcher Satz ist richtig?', ['We’re going to paint the car.', 'We going to paint the car.', 'We’re going paint the car.', 'We’re go to paint the car.'], 0, 'be going to.'),
    A('Wie verneinst du „going to“?', ['I’m not going to tell her.', 'I don’t going to tell her.', 'I’m going not to tell her.', 'I amn’t going to tell her.'], 0, 'I’m not going to.'),
    A('Was bedeutet „brakes“?', ['Bremsen', 'Pausen', 'Räder', 'Lichter'], 0, 'brakes = Bremsen (breaks = Pausen).'),
    A('Was bedeutet „to overtake“?', ['überholen', 'übernehmen', 'umdrehen', 'anhalten'], 0, 'overtake = überholen.'),
    A('Was bedeutet „summary“?', ['Zusammenfassung', 'Überschrift', 'Einleitung', 'Zusatz'], 0, 'summary.'),
    A('In welcher Zeit schreibst du eine Zusammenfassung?', ['Present Simple', 'Past Simple', 'Future', 'Present Perfect'], 0, 'Present Simple.'),
    A('Was gehört nicht in eine Zusammenfassung?', ['die eigene Meinung', 'wer', 'wo', 'was passiert ist'], 0, 'keine Meinung.'),
    A('Was solltest du bei einem Seifenkistenrennen tun?', ['einen Helm tragen', 'andere Wagen schubsen', 'ohne Bremsen fahren', 'die Strecke verlassen'], 0, 'Wear a helmet.'),
    A('Wie beginnst du eine Geschichte gut?', ['It was early morning when …', 'In conclusion, I would say …', 'To sum up, …', 'Dear Sir or Madam,'], 0, 'Einstieg.'),
    Z('going to oder will?', ['going to (Plan, Anzeichen)', 'will (spontan, Vermutung)'], [['We’ve booked the tickets. We ___ fly on Monday.', 0], ['Oh, the phone is ringing! I ___ answer it.', 1], ['Look at those clouds! It ___ rain.', 0], ['I think she ___ like the present.', 1]], 'Plan / spontan.'),
    Z('Werkzeug oder Teil des Wagens?', ['Werkzeug', 'Teil des Wagens'], [['hammer', 0], ['spanner', 0], ['paintbrush', 0], ['wheel', 1], ['seat', 1], ['brakes', 1]], 'Werkzeuge / Teile.'),
    Z('Erlaubt oder verboten beim Rennen?', ['erlaubt', 'verboten'], [['Wear a helmet.', 0], ['Test your brakes.', 0], ['Stay on the track.', 0], ['Push other cars.', 1], ['Drive without a helmet.', 1], ['Leave the track.', 1]], 'Rennregeln.'),
    Z('Teil der Geschichte?', ['Einleitung', 'Problem / Höhepunkt', 'Schluss'], [['It was early morning when …', 0], ['The sun was rising …', 0], ['Suddenly, the engine stopped.', 1], ['We couldn’t believe our eyes.', 1], ['In the end, …', 2], ['From that day on, …', 2]], 'Aufbau.'),
    L('I’m ___ to build a soapbox car. (going)', ['going'], 'going to.', 'Setze das fehlende Wort ein.'),
    L('Look at the sky! It’s ___ to rain. (going)', ['going'], 'going to.', 'Setze das fehlende Wort ein.'),
    L('I’ll ___ you with your bags. (help)', ['help'], 'will + Grundform.', 'Setze das fehlende Wort ein.'),
    L('I think it ___ be hot tomorrow. (will)', ['will'], 'I think … will.', 'Setze das fehlende Wort ein.'),
    L('We ___ going to paint the car green. (are)', ['are', '’re'], 'be going to.', 'Setze das fehlende Wort ein.'),
    L('They ___ going to win. (aren’t)', ['aren’t', 'are not'], 'aren’t going to.', 'Setze das fehlende Wort ein.'),
    L('___ you going to come? (Are)', ['Are'], 'Are you going to …?', 'Setze das fehlende Wort ein.'),
    L('Always wear a ___ in a race. (Helm)', ['helmet'], 'helmet = Helm.', 'Setze das fehlende Wort ein.'),
    L('One ___ came off before the start. (Rad)', ['wheel'], 'wheel = Rad.', 'Setze das fehlende Wort ein.'),
    L('They crossed the finish ___ in sixth place. (Ziellinie)', ['line'], 'finish line = Ziellinie.', 'Setze das fehlende Wort ein.'),
    L('A ___ is a short version of a text. (Zusammenfassung)', ['summary'], 'summary.', 'Setze das fehlende Wort ein.'),
    L('___, the engine stopped. (Plötzlich)', ['Suddenly'], 'Suddenly.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Zukunftsformen an.', 'I *’m* *going* *to* travel and she *will* help and we *are* *flying* on Monday', 'I’m going to, will, are flying.'),
    K('Klicke alle Teile des Wagens an.', 'Our car has a *seat* and four *wheels* and good *brakes* but no engine', 'seat, wheels, brakes.'),
    K('Klicke alle Werkzeuge und Materialien an.', 'Bring your *hammer* and some *nails* and a *rope* and green *paint*', 'hammer, nails, rope, paint.'),
    K('Klicke alle Wörter an, die einen Höhepunkt einleiten.', '*Suddenly* a wheel came off and *to* *our* *surprise* another team helped and we *couldn’t* *believe* our eyes', 'Suddenly, to our surprise, couldn’t believe.'),
    S('Ordne die Wörter zu einem Satz.', ['I’m', 'going', 'to', 'build', 'a', 'soapbox', 'car'], 'I’m going to build a soapbox car.', true),
    S('Ordne die Wörter zu einem Satz.', ['Look', 'at', 'the', 'sky', 'It’s', 'going', 'to', 'rain'], 'Look at the sky It’s going to rain.', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'aren’t', 'going', 'to', 'use', 'old', 'wheels'], 'We aren’t going to use old wheels.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'are', 'you', 'going', 'to', 'do', 'tomorrow'], 'What are you going to do tomorrow?', true),
    H('We’re going to paint our car green. I’m going to steer, and Jan is going to push at the start.', 'Was macht Jan?', ['Er schiebt am Start an.', 'Er lenkt.', 'Er malt den Wagen an.', 'Er schaut zu.'], 0, 'Jan is going to push.'),
    H('Wear a helmet. Test your brakes before the start. Don’t push other cars. Stay on the track.', 'Was sollst du nicht tun?', ['andere Wagen schubsen', 'einen Helm tragen', 'die Bremsen testen', 'auf der Strecke bleiben'], 0, 'Don’t push other cars.'),
    H('Just before the start they lose a wheel, but a boy from another team helps them.', 'Wer hilft ihnen?', ['ein Bub aus einem anderen Team', 'ihr Lehrer', 'ein Mechaniker aus der Werkstatt', 'niemand'], 0, 'a boy from another team.'),
    D('I’m going to build a car.', ['I’m going to build a car.', 'I am going to build a car.'], 'Ich werde ein Auto bauen.'),
    D('It’s going to rain.', ['It’s going to rain.', 'It is going to rain.'], 'Es wird regnen.'),
    D('We’re going to win the race.', ['We’re going to win the race.', 'We are going to win the race.'], 'Wir werden das Rennen gewinnen.')
  ]
});
