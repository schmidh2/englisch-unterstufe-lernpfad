/* More! 3, Unit 3: What an adventure! (Reisen, Zeitwörter zum Verbinden von Sätzen, schlechte Urlaubserlebnisse, E-Mail über eine Reise). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u3'), {
  kurz: 'Über Reisen und Abenteuer erzählen, Zeitwörter (time linkers) verwenden, ein schlechtes Urlaubserlebnis schildern und eine E-Mail oder Geschichte über eine Reise schreiben.',
  voraus: ['en15', 'en16', 'j3u2'],
  lp: ['H3', 'L3a', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M', 'K'],
  inhalt: [
    { h: 'Reisen: Wortschatz', html: `
      <p>Wenn du von einer <b>Reise</b> erzählst, brauchst du Wörter für Verkehrsmittel, Unterkunft und Erlebnisse:</p>
      ${tab(['English', 'Deutsch'], [
        [V('journey') + ' · ' + V('trip') + ' · ' + V('travel') + ' · ' + V('holiday') + ' · ' + V('adventure'), 'Reise (Fahrt) · Ausflug · reisen · Urlaub · Abenteuer'],
        [V('flight') + ' · ' + V('airport') + ' · ' + V('passport') + ' · ' + V('luggage') + ' · ' + V('ticket') + ' · ' + V('departure') + ' · ' + V('arrival'), 'Flug · Flughafen · Reisepass · Gepäck · Fahrkarte · Abfahrt · Ankunft'],
        [V('hotel') + ' · ' + V('hostel') + ' · ' + V('campsite') + ' · ' + V('tent') + ' · ' + V('to book a room'), 'Hotel · Jugendherberge · Campingplatz · Zelt · ein Zimmer buchen'],
        [V('sightseeing') + ' · ' + V('beach') + ' · ' + V('mountains') + ' · ' + V('souvenir') + ' · ' + V('backpack'), 'Sehenswürdigkeiten · Strand · Berge · Souvenir · Rucksack'],
        [V('delay') + ' · ' + V('lost luggage') + ' · ' + V('to miss the train') + ' · ' + V('to get lost') + ' · ' + V('cancelled'), 'Verspätung · verlorenes Gepäck · den Zug verpassen · sich verirren · abgesagt']
      ])}
      <p>Fragen zum Reisen: ${V('Where did you go?')} · ${V('How did you travel?')} · ${V('How long did you stay?')} · ${V('What was the best part?')} Und mit <i>by</i> sagst du das Verkehrsmittel: <i>by plane, by train, by bus, by car, on foot</i> (aber: <i>on a bike</i>).</p>` },
    { h: 'Time linkers: Sätze zeitlich verbinden', html: `
      <p>Mit <b>Zeitwörtern</b> (time linkers) erzählst du eine Geschichte <b>in der richtigen Reihenfolge</b>. Dein Text klingt dann flüssig, nicht wie eine Liste.</p>
      ${tab(['Wort', 'Bedeutung', 'Beispiel'], [
        ['<b>first, then, next, after that, finally</b>', 'Reihenfolge', V('First we took the train. Then we got a taxi. Finally we arrived.')],
        ['<b>when</b>', 'als, wenn', V('When we arrived, it was dark.')],
        ['<b>while</b>', 'während (gleichzeitig)', V('While we were waiting, it started to rain.')],
        ['<b>before / after</b>', 'bevor / nachdem', V('Before we left, we packed our bags.') + '<br>' + V('After we had dinner, we went to bed.')],
        ['<b>as soon as</b>', 'sobald', V('As soon as we arrived, we called Mum.')],
        ['<b>until</b>', 'bis', V('We waited until the bus came.')],
        ['<b>during</b> + Nomen', 'während', V('During the flight, I slept.')],
        ['<b>suddenly, later, in the end</b>', 'plötzlich, später, am Ende', V('Suddenly, the train stopped.') + ' · ' + V('In the end, we found the hotel.')]
      ])}
      <p><b>Wichtig:</b> Nach <i>when, while, before, after, as soon as, until</i> steht ein <b>Satz</b> mit Subjekt und Verb; nach <i>during</i> steht ein <b>Nomen</b> (<i>during the trip</i>). Steht der Zeitsatz vorne, kommt ein <b>Komma</b>: <i>When we arrived, it was dark.</i></p>` },
    { h: 'Von einem schlechten Urlaub erzählen', html: `
      <p>Manchmal geht auf Reisen <b>etwas schief</b>. Das kannst du lustig oder sachlich erzählen. So geht es (erfunden):</p>
      <p><i>Last summer my family went to a campsite by a lake. It was a disaster! First, we missed the train, so we arrived two hours late. Then it started to rain, and while we were putting up the tent, the wind blew it into the lake. After that, the campsite shop was closed, so we had nothing to eat. In the end, a friendly neighbour gave us some soup, and we laughed about it for the rest of the week.</i></p>
      ${tab(['Funktion', 'Sätze'], [
        ['Problem nennen', V('The worst thing was …') + ' · ' + V('Unluckily, …') + ' · ' + V('Things went wrong.')],
        ['Gefühl', V('I was really disappointed.') + ' · ' + V('We were so tired.') + ' · ' + V('I felt terrible.')],
        ['Lösung / Humor', V('Luckily, …') + ' · ' + V('In the end, …') + ' · ' + V('We laughed about it later.')],
        ['Tipp geben', V('You should always …') + ' · ' + V('Don’t forget to …')]
      ])}
      <p>Mit <b>recommending</b> (empfehlen) und <b>checking information</b> (nachfragen) kannst du im Gespräch helfen: <i>I recommend the old town. Is it open on Sundays? Could you tell me how to get there?</i></p>` },
    { h: 'Eine E-Mail oder Geschichte über eine Reise schreiben', html: `
      <p>Für die <b>E-Mail über eine Reise</b> (an Familie oder Freunde) gilt: kurz, persönlich, in der <b>Vergangenheit</b>, mit Zeitwörtern, mit einem Gefühl am Ende.</p>
      <p>Muster (erfunden): <i>Hi Lisa, We’re back from Scotland! First, we flew to Edinburgh. As soon as we arrived, we took a bus to the old town. During the week, we visited a castle and walked in the mountains. One day, while we were hiking, we got lost, but a friendly farmer showed us the way. In the end, it was an amazing adventure. Next time you must come with us! Love, Eva</i></p>
      <p>Für eine <b>Geschichte für die Schülerzeitung</b> kannst du mehr ausschmücken: Beschreibe Orte (<i>the narrow streets, the huge mountains</i>), lass Personen sprechen (<i>“Look!” she shouted</i>) und nutze <b>Gefühle</b> (<i>nervous, thrilled, exhausted</i>).</p>
      ${tab(['Teil', 'Formeln'], [
        ['Anfang', V('One day, …') + ' · ' + V('Last summer, …') + ' · ' + V('It all started when …')],
        ['Mitte', V('First, … Then, … After that, …') + ' · ' + V('Suddenly, …')],
        ['Ende', V('In the end, …') + ' · ' + V('Finally, …') + ' · ' + V('It was the best / worst trip ever!')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>Reihenfolge:</b> first, then, next, after that, finally, in the end.</li>
    <li><b>when</b> (als) · <b>while</b> (während, gleichzeitig) · <b>before</b> (bevor) · <b>after</b> (nachdem) · <b>as soon as</b> (sobald) · <b>until</b> (bis) · <b>during</b> + Nomen.</li>
    <li>Zeitsatz vorne → Komma (<i>When we arrived, it was dark.</i>).</li>
    <li>Reisen: <i>by plane / train / bus / car, on foot</i>; <i>journey, trip, flight, luggage, delay.</i></li>
    <li>Reiseerzählung in der <b>Vergangenheit</b>, mit Gefühlen und einem Ende.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('During we waited, it rained.')}</s> → ${E('While we waited, it rained.')} / ${E('During the wait, it rained.')} · <s>${E('When we will arrive, I will call you.')}</s> → ${E('When we arrive, I will call you.')} · <s>${E('After we went to bed, …')}</s> (wenn vorher gegessen wurde) → ${E('After we had had dinner, we went to bed.')} · <s>${E('I went on the bus.')}</s> → ${E('I went by bus.')} · <s>${E('At the end we found it.')}</s> → ${E('In the end we found it.')}</p>`,
  eltern: `<ul>
    <li>Zeitwörter wie <b>when / while / after / before</b> sind im Deutschen „als / während / nachdem / bevor“. Wichtig: Nach diesen Wörtern steht ein <b>ganzer Satz</b>, nach <i>during</i> nur ein <b>Nomen</b> („während des Fluges“).</li>
    <li>Lassen Sie Ihr Kind von der <b>letzten Reise</b> oder dem letzten Ausflug erzählen: mit mindestens vier Zeitwörtern (<i>first, then, after that, in the end</i>).</li>
    <li>Das „schlechte Urlaubserlebnis“ ist ein guter Anlass zum Erzählen mit Humor. Die Geschichten im Kapitel sind erfunden.</li>
    <li>Für die E-Mail: Anrede, zwei bis drei Erlebnisse, ein Gefühl und ein Gruß genügen.</li></ul>`,
  karten: [
    ['journey', 'Reise (Fahrt)'], ['trip', 'Ausflug'], ['flight', 'Flug'], ['airport', 'Flughafen'], ['passport', 'Reisepass'], ['luggage', 'Gepäck'], ['ticket', 'Fahrkarte'], ['departure', 'Abfahrt'],
    ['arrival', 'Ankunft'], ['delay', 'Verspätung'], ['cancelled', 'abgesagt'], ['get lost', 'sich verirren'], ['miss the train', 'den Zug verpassen'], ['first · then · next', 'zuerst · dann · als Nächstes'],
    ['after that', 'danach'], ['finally', 'schließlich'], ['in the end', 'am Ende'], ['as soon as', 'sobald'], ['until', 'bis'], ['during', 'während (+ Nomen)'], ['by plane · by train', 'mit dem Flugzeug · mit dem Zug'],
    ['on foot', 'zu Fuß'], ['The worst thing was …', 'Das Schlimmste war …'], ['Luckily, …', 'Glücklicherweise …']
  ],
  pool: [
    A('Welches Wort passt? We waited ___ the bus came.', ['until', 'during', 'while', 'since'], 0, 'until = bis.'),
    A('Welches Wort passt? ___ the flight, I slept.', ['During', 'While', 'When', 'Until'], 0, 'during + Nomen.'),
    A('Welches Wort passt? ___ we were waiting, it started to rain.', ['While', 'During', 'Until', 'Since'], 0, 'while + Satz.'),
    A('Welches Wort passt? ___ we arrived, we called Mum. (sobald)', ['As soon as', 'During', 'Until', 'Unless'], 0, 'as soon as.'),
    A('Welcher Satz ist richtig?', ['When we arrived, it was dark.', 'When we will arrive, it was dark.', 'When we arriving, it was dark.', 'When we arrive, it was dark yesterday.'], 0, 'when + Past Simple.'),
    A('Welcher Satz ist richtig?', ['I’ll call you when I arrive.', 'I’ll call you when I will arrive.', 'I’ll call you when I arrived.', 'I call you when I will arrive.'], 0, 'Zukunft: when + Present Simple.'),
    A('Welcher Satz ist richtig?', ['After we had eaten, we went to bed.', 'After we had ate, we went to bed.', 'After we eat, we went to bed.', 'After we eaten, we went to bed.'], 0, 'after + had + Participle.'),
    A('Wie sagst du „Ich bin mit dem Bus gefahren“?', ['I went by bus.', 'I went on the bus by.', 'I went with bus.', 'I went at the bus.'], 0, 'by bus.'),
    A('Wie sagst du „Wir gingen zu Fuß“?', ['We went on foot.', 'We went by foot.', 'We went with feet.', 'We went at foot.'], 0, 'on foot.'),
    A('Was bedeutet „luggage“?', ['Gepäck', 'Fahrkarte', 'Flug', 'Reisepass'], 0, 'luggage = Gepäck.'),
    A('Was bedeutet „delay“?', ['Verspätung', 'Abfahrt', 'Ankunft', 'Reise'], 0, 'delay = Verspätung.'),
    A('Was bedeutet „get lost“?', ['sich verirren', 'etwas verlieren', 'gewinnen', 'verschwinden'], 0, 'get lost = sich verirren.'),
    A('Wie beginnt man eine Reiseerzählung gut?', ['Last summer my family went to …', 'In conclusion …', 'To whom it may concern …', 'Please find attached …'], 0, 'Einstieg.'),
    A('Was sagst du, wenn du etwas Gutes nach einem Problem berichtest?', ['Luckily, …', 'Unluckily, …', 'I don’t know, …', 'However, …'], 0, 'Luckily = glücklicherweise.'),
    A('Welches Wort zeigt die letzte Handlung?', ['finally', 'first', 'next', 'then'], 0, 'finally = schließlich.'),
    Z('Reihenfolge: Anfang, Mitte oder Ende?', ['Anfang', 'Mitte', 'Ende'], [['first', 0], ['one day', 0], ['then', 1], ['after that', 1], ['finally', 2], ['in the end', 2]], 'Zeitwörter.'),
    Z('Welches Verkehrsmittel?', ['by + Verkehrsmittel', 'on + Fortbewegung'], [['by plane', 0], ['by train', 0], ['by car', 0], ['on foot', 1], ['on a bike', 1], ['on a horse', 1]], 'by + Verkehrsmittel; on foot / on a bike.'),
    Z('Wo wohnst du im Urlaub?', ['feste Unterkunft', 'draußen'], [['hotel', 0], ['hostel', 0], ['apartment', 0], ['tent', 1], ['campsite', 1], ['sleeping bag', 1]], 'Unterkunft vs. Camping.'),
    Z('when oder while?', ['when (+ kurze Handlung)', 'while (+ längere Handlung)'], [['___ the phone rang, I was cooking.', 0], ['___ I was cooking, the phone rang.', 1], ['___ we arrived, it was dark.', 0], ['___ we were walking, it got dark.', 1]], 'when vs. while.'),
    L('We waited ___ the bus came. (bis)', ['until'], 'until.', 'Setze das fehlende Wort ein.'),
    L('___ the flight, I slept. (während)', ['During'], 'during + Nomen.', 'Setze das fehlende Wort ein.'),
    L('___ we were waiting, it started to rain. (während)', ['While'], 'while + Satz.', 'Setze das fehlende Wort ein.'),
    L('___ soon as we arrived, we called Mum. (so)', ['As'], 'as soon as.', 'Setze das fehlende Wort ein.'),
    L('We went to Scotland ___ plane. (mit dem)', ['by'], 'by plane.', 'Setze das fehlende Wort ein.'),
    L('We went ___ foot to the old town. (zu)', ['on'], 'on foot.', 'Setze das fehlende Wort ein.'),
    L('First we took the train, ___ we took a taxi. (dann)', ['then'], 'then.', 'Setze das fehlende Wort ein.'),
    L('___ the end, we found the hotel. (Am)', ['In'], 'in the end.', 'Setze das fehlende Wort ein.'),
    L('We missed the train, so we arrived two hours ___. (spät)', ['late'], 'late.', 'Setze das fehlende Wort ein.'),
    L('My ___ was lost at the airport. (Gepäck)', ['luggage'], 'luggage.', 'Setze das fehlende Wort ein.'),
    L('Before we left, we ___ our bags. (pack)', ['packed'], 'pack → packed.', 'Setze die Form ein.'),
    L('After we had dinner, we ___ to bed. (go)', ['went'], 'go – went.', 'Setze die Form ein.'),
    K('Klicke alle Zeitwörter an.', '*First* we flew and *then* we took a bus and *after* *that* we walked and *finally* we arrived', 'First, then, after that, finally.'),
    K('Klicke alle Verkehrsmittel an.', 'We went by *plane* and then by *train* and by *bus* and we also rode a *bike*', 'plane, train, bus, bike.'),
    K('Klicke alle Wörter an, die ein Problem zeigen.', 'The *delay* was bad and the *luggage* was *lost* and we *missed* the train', 'delay, luggage, lost, missed.'),
    K('Klicke alle Gefühle an.', 'I was *nervous* and *tired* but also *thrilled* and *happy* in the end', 'nervous, tired, thrilled, happy.'),
    S('Ordne die Wörter zu einem Satz.', ['First', 'we', 'took', 'the', 'train', 'then', 'a', 'taxi'], 'First we took the train then a taxi.', true),
    S('Ordne die Wörter zu einem Satz.', ['When', 'we', 'arrived', 'it', 'was', 'dark'], 'When we arrived it was dark.', true),
    S('Ordne die Wörter zu einem Satz.', ['While', 'we', 'were', 'waiting', 'it', 'started', 'to', 'rain'], 'While we were waiting it started to rain.', true),
    S('Ordne die Wörter zu einem Satz.', ['In', 'the', 'end', 'we', 'found', 'our', 'hotel'], 'In the end we found our hotel.', true),
    H('First we took the train, then we got a taxi. As soon as we arrived, we called Mum.', 'Was taten sie nach der Ankunft?', ['Sie riefen die Mama an.', 'Sie gingen essen.', 'Sie gingen schlafen.', 'Sie holten das Gepäck.'], 0, 'called Mum.'),
    H('We missed the train, so we arrived two hours late. Then it started to rain.', 'Wie viel Verspätung hatten sie?', ['zwei Stunden', 'eine Stunde', 'drei Stunden', 'zehn Minuten'], 0, 'two hours.'),
    H('Luckily, a friendly neighbour gave us some soup, and we laughed about it for the rest of the week.', 'Was gab der Nachbar?', ['Suppe', 'Brot', 'Tee', 'Kuchen'], 0, 'soup.'),
    D('First we took the train, then a taxi.', ['First we took the train, then a taxi.', 'First, we took the train, then a taxi.'], 'Zuerst nahmen wir den Zug, dann ein Taxi.'),
    D('As soon as we arrived, we called Mum.', ['As soon as we arrived, we called Mum.', 'As soon as we arrived we called Mum.'], 'Sobald wir ankamen, riefen wir Mama an.'),
    D('In the end, we found the hotel.', ['In the end, we found the hotel.', 'In the end we found the hotel.'], 'Am Ende fanden wir das Hotel.')
  ]
});
