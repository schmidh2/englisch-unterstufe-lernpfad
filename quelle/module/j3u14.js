/* More! 3, Unit 14: Into the wild (be going to, will, Pläne und Vorhersagen, Safari, Zusammenfassung, Abenteuergeschichte). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u14'), {
  kurz: 'Über Pläne, Vorhersagen und Abenteuer in der Natur sprechen, be going to, will und das Present Continuous für die Zukunft unterscheiden, eine Zusammenfassung und eine Abenteuergeschichte schreiben.',
  voraus: ['en8', 'en17', 'j3u13'],
  lp: ['H3', 'L3a', 'L3b', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'S3c', 'M'],
  inhalt: [
    { h: 'Zukunft: going to, will und Present Continuous', html: `
      <p>Es gibt mehrere Wege, über die <b>Zukunft</b> zu sprechen. Jeder hat eine eigene Aufgabe:</p>
      ${tab(['Form', 'wann', 'Beispiel'], [
        ['<b>be going to</b> + Grundform', 'Plan oder Absicht; Vorhersage mit Anzeichen', V('I’m going to visit Botswana next summer.') + '<br>' + V('Look at the sky! It’s going to rain.')],
        ['<b>will</b> + Grundform', 'spontane Entscheidung, Vermutung, Versprechen', V('I’ll help you.') + '<br>' + V('I think it will be hot tomorrow.')],
        ['<b>Present Continuous</b>', 'fest vereinbarter Termin', V('We’re flying to Gaborone on Monday.')],
        ['<b>Present Simple</b>', 'Fahrplan, Kalender', V('The plane leaves at nine.')]
      ])}
      <p><b>Wie unterscheide ich <i>going to</i> und <i>will</i>?</b> Fragen: <i>Habe ich es schon geplant?</i> → <b>going to</b>. <i>Entscheide ich es gerade jetzt?</i> → <b>will</b>. <i>Sehe ich schon Anzeichen?</i> → <b>going to</b>. <i>Ist es nur meine Meinung?</i> → <b>will</b> (mit <i>I think, probably</i>).</p>
      ${tab(['', 'Beispiel'], [
        ['Frage', V('Are you going to come?') + ' · ' + V('What are you going to do?')],
        ['Verneinung', V('I’m not going to tell her.') + ' · ' + V('They aren’t going to win.')],
        ['Wahrscheinlichkeit', V('I think it will rain.') + ' · ' + V('It might rain.') + ' · ' + V('It definitely won’t rain.')]
      ])}` },
    { h: 'Abenteuer in der Natur: Safari in Botswana', html: `
      <p><b>Botswana</b> ist ein Land im südlichen <b>Afrika</b>, bekannt für seine <b>Safaris</b> und das <b>Okavango-Delta</b>, ein riesiges Feuchtgebiet mit vielen Tieren. Wörter für eine Safari:</p>
      ${tab(['English', 'Deutsch'], [
        [V('safari') + ' · ' + V('wildlife') + ' · ' + V('national park') + ' · ' + V('delta') + ' · ' + V('savannah') + ' · ' + V('waterhole'), 'Safari · Tierwelt · Nationalpark · Delta · Savanne · Wasserloch'],
        [V('elephant') + ' · ' + V('lion') + ' · ' + V('zebra') + ' · ' + V('giraffe') + ' · ' + V('hippo') + ' · ' + V('crocodile') + ' · ' + V('antelope'), 'Elefant · Löwe · Zebra · Giraffe · Nilpferd · Krokodil · Antilope'],
        [V('tent') + ' · ' + V('binoculars') + ' · ' + V('camera') + ' · ' + V('sunscreen') + ' · ' + V('insect repellent') + ' · ' + V('torch') + ' · ' + V('first-aid kit'), 'Zelt · Fernglas · Kamera · Sonnencreme · Insektenschutz · Taschenlampe · Erste-Hilfe-Set'],
        [V('guide') + ' · ' + V('ranger') + ' · ' + V('jeep') + ' · ' + V('boat') + ' · ' + V('to spot') + ' · ' + V('to track') + ' · ' + V('to keep a safe distance'), 'Führer/in · Wildhüter/in · Geländewagen · Boot · entdecken · aufspüren · sicheren Abstand halten']
      ])}
      <p>Regeln auf einer Safari (allgemein): <i>Listen to your guide. Don’t feed the animals. Stay in the vehicle. Don’t make loud noises. Take only photos, leave only footprints.</i> Pläne mit <i>going to</i>: <i>We’re going to go on a boat trip. We’re going to see elephants. I’m going to take lots of photos. We aren’t going to leave the jeep.</i></p>` },
    { h: 'Eine Zusammenfassung (summary) schreiben', html: `
      <p>Eine <b>Zusammenfassung</b> gibt <b>kurz die wichtigsten Punkte</b> eines Textes oder Gesprächs wieder – in <b>eigenen Worten</b>, im <b>Present Simple</b>, ohne Einzelheiten und ohne eigene Meinung.</p>
      <p>Beispiel-Text (erfunden): <i>A family from Vienna travelled to Botswana. They stayed in tents near a waterhole. Every morning they went on a safari with a guide. They saw elephants, lions and zebras. One evening, a hippo came very close to their tent, but the guide stayed calm and everybody was safe. The family says it was the best holiday ever.</i></p>
      <p>Zusammenfassung: <i>A family from Vienna goes on a safari in Botswana. They stay in tents and see many wild animals with a guide. One evening a hippo comes close, but nobody is hurt. They enjoy the trip a lot.</i></p>
      ${tab(['Tipps', 'Erklärung'], [
        ['Länge', 'ein Drittel bis ein Viertel des Originals'],
        ['Zeit', 'Present Simple'],
        ['Inhalt', 'Wer? Wo? Was? Wie endet es?'],
        ['Nicht', 'wörtlich abschreiben, eigene Meinung, kleine Details']
      ])}` },
    { h: 'Eine Abenteuergeschichte schreiben', html: `
      <p>Eine <b>Abenteuergeschichte</b> besteht aus <b>Einleitung</b> (Ort, Figuren), <b>Spannungsaufbau</b> (Problem), <b>Höhepunkt</b> und <b>Schluss</b>. Du erzählst im <b>Past Simple</b>, mit <b>Past Continuous</b> für Szenen und Zeitwörtern (<i>suddenly, then, finally</i>). Plane die Handlung mit einer Stichwortliste, die auch <i>going to</i> für Ausblicke nutzt: <i>She knew that she was going to need help.</i></p>
      <p>Muster-Beginn (erfunden): <i>It was early morning, and the sun was rising over the savannah. Lena and her brother Tom were sitting in a jeep, holding their binoculars. “Look!” Tom whispered. “A lion is going to cross the road!” Suddenly, the engine stopped. …</i></p>
      ${tab(['Teil', 'Formeln'], [
        ['Einleitung', V('It was early morning when …') + ' · ' + V('The sun was setting …')],
        ['Problem', V('Suddenly, …') + ' · ' + V('Something strange happened.') + ' · ' + V('We were lost.')],
        ['Höhepunkt', V('To our surprise, …') + ' · ' + V('We couldn’t believe our eyes.')],
        ['Schluss', V('In the end, …') + ' · ' + V('From that day on, …') + ' · ' + V('It was the best adventure ever!')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>be going to</b> = Plan oder Vorhersage mit Anzeichen · <b>will</b> = spontane Entscheidung, Vermutung, Versprechen.</li>
    <li><b>Present Continuous</b> = fester Termin · <b>Present Simple</b> = Fahrplan.</li>
    <li>Safari: <i>wildlife, guide, binoculars, waterhole, to spot, keep a safe distance.</i></li>
    <li><b>Zusammenfassung:</b> kurz, eigene Worte, Present Simple, ohne Meinung.</li>
    <li>Abenteuergeschichte: Einleitung – Problem – Höhepunkt – Schluss, Past Simple + Past Continuous.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I will visit Botswana next summer.')}</s> (bereits geplant) → ${E('I’m going to visit Botswana next summer.')} · <s>${E('Look at the sky! It will rain!')}</s> → ${E('Look at the sky! It’s going to rain!')} · <s>${E('I’m going to going to the zoo.')}</s> → ${E('I’m going to go to the zoo.')} · <s>${E('I’ll to help you.')}</s> → ${E('I’ll help you.')} · <s>${E('We going to see elephants.')}</s> → ${E('We’re going to see elephants.')}</p>`,
  eltern: `<ul>
    <li>Die <b>Zukunftsformen</b> sind eine häufige Frage. Faustregel: <i>going to</i> für <b>Pläne</b> und Anzeichen („Ich habe vor …“), <i>will</i> für <b>spontane Entscheidungen</b> und Vermutungen („Ich helfe dir!“). In der Praxis sind beide oft austauschbar; das Kind soll sie verstehen und sicher bilden.</li>
    <li>Die <b>Zusammenfassung</b> ist wichtig für den Schulalltag und die spätere Matura-Vorbereitung. Üben Sie sie mit kurzen Texten: „Fasse in drei Sätzen zusammen.“</li>
    <li>Safari und Natur motivieren viele Kinder. Die Angaben zu Botswana sind grob; für Genaueres bitte einen Atlas verwenden. Die Geschichte der Familie aus Wien ist erfunden.</li>
    <li>Sie können gemeinsam eine <b>eigene Abenteuergeschichte</b> schreiben: Ihr Kind schreibt, Sie geben die Stichworte.</li></ul>`,
  karten: [
    ['safari', 'Safari'], ['wildlife', 'Tierwelt'], ['savannah', 'Savanne'], ['waterhole', 'Wasserloch'], ['guide', 'Führer/in'], ['ranger', 'Wildhüter/in'], ['binoculars', 'Fernglas'], ['insect repellent', 'Insektenschutz'],
    ['torch', 'Taschenlampe'], ['first-aid kit', 'Erste-Hilfe-Set'], ['spot', 'entdecken, sehen'], ['safe distance', 'sicherer Abstand'], ['I’m going to …', 'Ich habe vor …'], ['It’s going to rain.', 'Es wird regnen.'],
    ['I’ll help you.', 'Ich helfe dir.'], ['I think it will …', 'Ich glaube, es wird …'], ['summary', 'Zusammenfassung'], ['adventure', 'Abenteuer'], ['suddenly', 'plötzlich'], ['in the end', 'am Ende'],
    ['We couldn’t believe our eyes.', 'Wir trauten unseren Augen nicht.'], ['elephant', 'Elefant'], ['hippo', 'Nilpferd'], ['antelope', 'Antilope']
  ],
  pool: [
    A('Welcher Satz zeigt einen Plan?', ['I’m going to visit Botswana next summer.', 'I will probably visit Botswana.', 'I visit Botswana soon.', 'I visited Botswana.'], 0, 'going to = Plan.'),
    A('Welcher Satz zeigt eine spontane Entscheidung?', ['I’ll help you!', 'I’m going to help you.', 'I’m helping you tomorrow.', 'I help you tomorrow.'], 0, 'will = spontan.'),
    A('Wie sagst du „Es wird regnen“ (Anzeichen: dunkle Wolken)?', ['It’s going to rain.', 'It will to rain.', 'It is going rain.', 'It goes to rain.'], 0, 'going to.'),
    A('Welcher Satz zeigt einen fixen Termin?', ['We’re flying to Gaborone on Monday.', 'We will fly to Gaborone.', 'We fly to Gaborone someday.', 'We flew to Gaborone.'], 0, 'Present Continuous.'),
    A('Welcher Satz zeigt einen Fahrplan?', ['The plane leaves at nine.', 'The plane is leaving.', 'The plane will leave.', 'The plane left.'], 0, 'Present Simple.'),
    A('Welcher Satz ist richtig?', ['I’m going to go to the zoo.', 'I’m going to going to the zoo.', 'I’m going go to the zoo.', 'I going to go to the zoo.'], 0, 'going to + Grundform.'),
    A('Welcher Satz ist richtig?', ['We’re going to see elephants.', 'We going to see elephants.', 'We’re going see elephants.', 'We’re go to see elephants.'], 0, 'be going to.'),
    A('Wie verneinst du „going to“?', ['I’m not going to tell her.', 'I don’t going to tell her.', 'I’m going not to tell her.', 'I amn’t going to tell her.'], 0, 'I’m not going to.'),
    A('Was bedeutet „binoculars“?', ['Fernglas', 'Kamera', 'Taschenlampe', 'Lupe'], 0, 'binoculars = Fernglas.'),
    A('Was bedeutet „waterhole“?', ['Wasserloch', 'Brunnen', 'Fluss', 'Teich'], 0, 'waterhole.'),
    A('Was bedeutet „summary“?', ['Zusammenfassung', 'Überschrift', 'Einleitung', 'Zusatz'], 0, 'summary.'),
    A('In welcher Zeit schreibst du eine Zusammenfassung?', ['Present Simple', 'Past Simple', 'Future', 'Present Perfect'], 0, 'Present Simple.'),
    A('Was gehört nicht in eine Zusammenfassung?', ['die eigene Meinung', 'wer', 'wo', 'was passiert'], 0, 'keine Meinung.'),
    A('Was solltest du auf einer Safari tun?', ['auf den Führer hören', 'die Tiere füttern', 'laut schreien', 'aus dem Fahrzeug steigen'], 0, 'Safari-Regeln.'),
    A('Wie beginnst du eine Abenteuergeschichte gut?', ['It was early morning when …', 'In conclusion, …', 'To sum up, …', 'Dear Sir or Madam,'], 0, 'Einstieg.'),
    Z('going to oder will?', ['going to (Plan, Anzeichen)', 'will (spontan, Vermutung)'], [['We’ve booked the tickets. We ___ fly on Monday.', 0], ['Oh, the phone is ringing! I ___ answer it.', 1], ['Look at those clouds! It ___ rain.', 0], ['I think she ___ like the present.', 1]], 'Plan / spontan.'),
    Z('Safari: Tier oder Ausrüstung?', ['Tier', 'Ausrüstung'], [['elephant', 0], ['zebra', 0], ['hippo', 0], ['binoculars', 1], ['torch', 1], ['first-aid kit', 1]], 'Tiere / Ausrüstung.'),
    Z('Erlaubt oder verboten auf einer Safari?', ['erlaubt', 'verboten'], [['Take photos.', 0], ['Listen to the guide.', 0], ['Stay in the vehicle.', 0], ['Feed the animals.', 1], ['Make loud noises.', 1], ['Get out of the jeep.', 1]], 'Safari-Regeln.'),
    Z('Teil der Geschichte?', ['Einleitung', 'Problem / Höhepunkt', 'Schluss'], [['It was early morning when …', 0], ['The sun was rising …', 0], ['Suddenly, the engine stopped.', 1], ['We couldn’t believe our eyes.', 1], ['In the end, …', 2], ['From that day on, …', 2]], 'Aufbau.'),
    L('I’m ___ to visit Botswana next summer. (going)', ['going'], 'going to.', 'Setze das fehlende Wort ein.'),
    L('Look at the sky! It’s ___ to rain. (going)', ['going'], 'going to.', 'Setze das fehlende Wort ein.'),
    L('I’ll ___ you with your bags. (help)', ['help'], 'will + Grundform.', 'Setze das fehlende Wort ein.'),
    L('I think it ___ be hot tomorrow. (will)', ['will'], 'I think … will.', 'Setze das fehlende Wort ein.'),
    L('We ___ going to see elephants. (are)', ['are', '’re'], 'be going to.', 'Setze das fehlende Wort ein.'),
    L('They ___ going to win. (aren’t)', ['aren’t', 'are not'], 'aren’t going to.', 'Setze das fehlende Wort ein.'),
    L('___ you going to come? (Are)', ['Are'], 'Are you going to …?', 'Setze das fehlende Wort ein.'),
    L('We saw a lion at the ___. (Wasserloch)', ['waterhole'], 'waterhole.', 'Setze das fehlende Wort ein.'),
    L('Our ___ told us to stay in the jeep. (Führer)', ['guide'], 'guide.', 'Setze das fehlende Wort ein.'),
    L('We looked through our ___ to see the animals. (Fernglas)', ['binoculars'], 'binoculars.', 'Setze das fehlende Wort ein.'),
    L('A ___ is a short version of a text. (Zusammenfassung)', ['summary'], 'summary.', 'Setze das fehlende Wort ein.'),
    L('___, the engine stopped. (Plötzlich)', ['Suddenly'], 'Suddenly.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Zukunftsformen an.', 'I *’m* *going* *to* travel and she *will* help and we *are* *flying* on Monday', 'I’m going to, will, are flying.'),
    K('Klicke alle Tiere an.', 'On the safari we saw an *elephant* and a *lion* and a *zebra* and a *hippo*', 'elephant, lion, zebra, hippo.'),
    K('Klicke alle Ausrüstungsteile an.', 'Pack your *tent* and your *binoculars* and your *torch* and *sunscreen*', 'tent, binoculars, torch, sunscreen.'),
    K('Klicke alle Wörter an, die einen Höhepunkt einleiten.', '*Suddenly* the engine stopped and *to* *our* *surprise* a lion walked past and we *couldn’t* *believe* our eyes', 'Suddenly, to our surprise, couldn’t believe.'),
    S('Ordne die Wörter zu einem Satz.', ['I’m', 'going', 'to', 'visit', 'Botswana', 'next', 'summer'], 'I’m going to visit Botswana next summer.', true),
    S('Ordne die Wörter zu einem Satz.', ['Look', 'at', 'the', 'sky', 'It’s', 'going', 'to', 'rain'], 'Look at the sky It’s going to rain.', true),
    S('Ordne die Wörter zu einem Satz.', ['We', 'aren’t', 'going', 'to', 'leave', 'the', 'jeep'], 'We aren’t going to leave the jeep.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'are', 'you', 'going', 'to', 'do', 'tomorrow'], 'What are you going to do tomorrow?', true),
    H('We’re going to Botswana next summer. We’re going to stay in tents near a waterhole and go on a safari every morning.', 'Wo übernachten sie?', ['in Zelten', 'im Hotel', 'im Auto', 'bei Freunden'], 0, 'tents.'),
    H('Listen to your guide. Don’t feed the animals. Stay in the vehicle. Take only photos, leave only footprints.', 'Was sollst du nicht tun?', ['die Tiere füttern', 'Fotos machen', 'auf den Führer hören', 'im Fahrzeug bleiben'], 0, 'Don’t feed.'),
    H('A family from Vienna goes on a safari in Botswana. One evening a hippo comes close to their tent, but nobody is hurt.', 'Wer kommt zum Zelt?', ['ein Nilpferd', 'ein Löwe', 'ein Elefant', 'eine Schlange'], 0, 'hippo.'),
    D('I’m going to visit Botswana.', ['I’m going to visit Botswana.', 'I am going to visit Botswana.'], 'Ich werde Botswana besuchen.'),
    D('It’s going to rain.', ['It’s going to rain.', 'It is going to rain.'], 'Es wird regnen.'),
    D('We’re going to see elephants.', ['We’re going to see elephants.', 'We are going to see elephants.'], 'Wir werden Elefanten sehen.')
  ]
});
