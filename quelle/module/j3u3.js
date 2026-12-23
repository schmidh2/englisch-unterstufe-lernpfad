/* Zeitwörter zum Verbinden von Sätzen, ein Tag mit der Paketbotin, Pannenbericht, E-Mail. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j3u3'), {
  lp: ['H3', 'L3a', 'G3a', 'G3b', 'Z3', 'S3a', 'S3b', 'M', 'K'],
  inhalt: [
    { h: 'Unterwegs mit der Paketbotin: Wortschatz', html: `
      <p>Bis ein <b>Paket</b> ankommt, passiert vieles <b>der Reihe nach</b>. Mit diesen Wörtern kannst du davon erzählen:</p>
      ${tab(['English', 'Deutsch'], [
        [V('parcel') + ' · ' + V('letter') + ' · ' + V('address') + ' · ' + V('stamp') + ' · ' + V('label'), 'Paket · Brief · Adresse · Briefmarke · Etikett'],
        [V('courier') + ' · ' + V('sender') + ' · ' + V('customer') + ' · ' + V('neighbour'), 'Botin, Bote · Absender/in · Kundin, Kunde · Nachbar/in'],
        [V('van') + ' · ' + V('cargo bike') + ' · ' + V('warehouse') + ' · ' + V('doorbell') + ' · ' + V('letterbox'), 'Lieferwagen · Lastenrad · Lager · Türglocke · Briefkasten'],
        [V('to deliver') + ' · ' + V('to load') + ' · ' + V('to sign') + ' · ' + V('to ring the bell') + ' · ' + V('to pick up'), 'liefern, zustellen · beladen · unterschreiben · läuten · abholen'],
        [V('delay') + ' · ' + V('wrong address') + ' · ' + V('flat tyre') + ' · ' + V('to get lost') + ' · ' + V('damaged'), 'Verspätung · falsche Adresse · Reifenpanne · sich verirren · beschädigt']
      ])}
      <p>Fragen dazu: ${V('Where did you go first?')} · ${V('Who opened the door?')} · ${V('How long did it take?')} · ${V('What was the hardest part?')} Und mit <i>by</i> sagst du das Verkehrsmittel: <i>by van, by train, by bus, by car</i> (aber: <i>on foot, on a bike</i>).</p>` },
    { h: 'Time linkers: Sätze zeitlich verbinden', html: `
      <p>Mit <b>Zeitwörtern</b> (time linkers) erzählst du eine Geschichte <b>in der richtigen Reihenfolge</b>. Dein Text klingt dann flüssig, nicht wie eine Liste.</p>
      ${tab(['Wort', 'Bedeutung', 'Beispiel'], [
        ['<b>first, then, next, after that, finally</b>', 'Reihenfolge', V('First we loaded the van. Then we checked the list. Finally we drove off.')],
        ['<b>when</b>', 'als, wenn', V('When we arrived, it was dark.')],
        ['<b>while</b>', 'während (gleichzeitig)', V('While we were waiting, it started to rain.')],
        ['<b>before / after</b>', 'bevor / nachdem', V('Before we left, we checked the addresses.') + '<br>' + V('After we had lunch, we carried on.')],
        ['<b>as soon as</b>', 'sobald', V('As soon as we arrived, we rang the bell.')],
        ['<b>until</b>', 'bis', V('We waited until the lady opened the door.')],
        ['<b>during</b> + Nomen', 'während', V('During the break, I ate an apple.')],
        ['<b>suddenly, later, in the end</b>', 'plötzlich, später, am Ende', V('Suddenly, the van stopped.') + ' · ' + V('In the end, we found the house.')]
      ])}
      <p><b>Wichtig:</b> Nach <i>when, while, before, after, as soon as, until</i> steht ein <b>Satz</b> mit Subjekt und Verb; nach <i>during</i> steht ein <b>Nomen</b> (<i>during the break</i>). Steht der Zeitsatz vorne, kommt ein <b>Komma</b>: <i>When we arrived, it was dark.</i></p>` },
    { h: 'Von einem Tag erzählen, an dem alles schiefgeht', html: `
      <p>Manchmal geht bei der Arbeit <b>etwas schief</b>. Das kannst du lustig oder sachlich erzählen. So geht es (erfunden):</p>
      <p><i>Last Friday I helped my aunt Nora. She delivers parcels by cargo bike. It was a disaster! First, we had a flat tyre, so we started an hour late. Then it began to rain, and while we were looking for number 12, the wind blew our list into a pond. After that, a goose sat down on the smallest parcel and didn’t want to move. In the end, a friendly neighbour gave us some tea, and the goose got a piece of bread. As soon as she was eating, we grabbed the parcel and rang the last bell.</i></p>
      ${tab(['Funktion', 'Sätze'], [
        ['Problem nennen', V('The worst thing was …') + ' · ' + V('Unluckily, …') + ' · ' + V('Things went wrong.')],
        ['Gefühl', V('I was really disappointed.') + ' · ' + V('We were so tired.') + ' · ' + V('I felt terrible.')],
        ['Lösung / Humor', V('Luckily, …') + ' · ' + V('In the end, …') + ' · ' + V('We laughed about it later.')],
        ['Tipp geben', V('You should always …') + ' · ' + V('Don’t forget to …')]
      ])}
      <p>An der Tür helfen diese Sätze: <i>I’ve got a parcel for you. Could you sign here, please? Is this number 12? Could I leave it with your neighbour?</i></p>` },
    { h: 'Eine E-Mail oder Geschichte über einen langen Tag schreiben', html: `
      <p>Für die <b>E-Mail über einen Tag</b> (an Familie oder Freunde) gilt: kurz, persönlich, in der <b>Vergangenheit</b>, mit Zeitwörtern, mit einem Gefühl am Ende.</p>
      <p>Muster (erfunden): <i>Hi Lisa, What a day! First, we loaded forty parcels into the van. As soon as we were ready, we drove to the old town. During the morning, everything went well. But after lunch, while Nora was ringing a doorbell, I noticed that one parcel was making noises! We waited until the customer opened it: it was an alarm clock. In the end, we delivered everything before six o’clock. Next time you must come with us! Love, Eva</i></p>
      <p>Für eine <b>Geschichte für die Schülerzeitung</b> kannst du mehr ausschmücken: Beschreibe Orte (<i>the narrow streets, the dark stairs</i>), lass Personen sprechen (<i>“Look!” she shouted</i>) und nutze <b>Gefühle</b> (<i>nervous, thrilled, exhausted</i>).</p>
      ${tab(['Teil', 'Formeln'], [
        ['Anfang', V('One day, …') + ' · ' + V('Last Friday, …') + ' · ' + V('It all started when …')],
        ['Mitte', V('First, … Then, … After that, …') + ' · ' + V('Suddenly, …')],
        ['Ende', V('In the end, …') + ' · ' + V('Finally, …') + ' · ' + V('It was the best / worst day ever!')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>Reihenfolge:</b> first, then, next, after that, finally, in the end.</li>
    <li><b>when</b> (als) · <b>while</b> (während, gleichzeitig) · <b>before</b> (bevor) · <b>after</b> (nachdem) · <b>as soon as</b> (sobald) · <b>until</b> (bis) · <b>during</b> + Nomen.</li>
    <li>Zeitsatz vorne → Komma (<i>When we arrived, it was dark.</i>).</li>
    <li>Verkehrsmittel: <i>by van / train / bus / car, on foot, on a bike</i>; <i>parcel, address, delay, to deliver.</i></li>
    <li>Erzählung in der <b>Vergangenheit</b>, mit Gefühlen und einem Ende.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('During we waited, it rained.')}</s> → ${E('While we waited, it rained.')} / ${E('During the wait, it rained.')} · <s>${E('When we will arrive, I will call you.')}</s> → ${E('When we arrive, I will call you.')} · <s>${E('After we went to bed, …')}</s> (wenn vorher gegessen wurde) → ${E('After we had had dinner, we went to bed.')} · <s>${E('I went on the bus.')}</s> → ${E('I went by bus.')} · <s>${E('At the end we found it.')}</s> → ${E('In the end we found it.')}</p>`,
  eltern: `<ul>
    <li>Zeitwörter wie <b>when / while / after / before</b> sind im Deutschen „als / während / nachdem / bevor“. Wichtig: Nach diesen Wörtern steht ein <b>ganzer Satz</b>, nach <i>during</i> nur ein <b>Nomen</b> („während der Pause“).</li>
    <li>Lassen Sie Ihr Kind vom <b>gestrigen Tag</b> erzählen: mit mindestens vier Zeitwörtern (<i>first, then, after that, in the end</i>).</li>
    <li>Ein Tag, an dem alles schiefgeht, ist ein guter Anlass zum Erzählen mit Humor. Die Geschichten im Kapitel sind erfunden.</li>
    <li>Für die E-Mail: Anrede, zwei bis drei Erlebnisse, ein Gefühl und ein Gruß genügen.</li></ul>`,
  karten: [
    ['parcel', 'Paket'], ['address', 'Adresse'], ['stamp', 'Briefmarke'], ['label', 'Etikett'], ['courier', 'Botin, Bote'], ['van', 'Lieferwagen'], ['doorbell', 'Türglocke'], ['deliver', 'liefern, zustellen'],
    ['sign', 'unterschreiben'], ['delay', 'Verspätung'], ['flat tyre', 'Reifenpanne'], ['get lost', 'sich verirren'], ['ring the bell', 'läuten'], ['first · then · next', 'zuerst · dann · als Nächstes'],
    ['after that', 'danach'], ['finally', 'schließlich'], ['in the end', 'am Ende'], ['as soon as', 'sobald'], ['until', 'bis'], ['during', 'während (+ Nomen)'], ['by van · by train', 'mit dem Lieferwagen · mit dem Zug'],
    ['on foot', 'zu Fuß'], ['The worst thing was …', 'Das Schlimmste war …'], ['Luckily, …', 'Glücklicherweise …']
  ],
  pool: [
    A('Welches Wort passt? We waited ___ the bus came.', ['until', 'during', 'while', 'since'], 0, 'until = bis.'),
    A('Welches Wort passt? ___ the break, I ate an apple.', ['During', 'While', 'When', 'Until'], 0, 'during + Nomen.'),
    A('Welches Wort passt? ___ we were waiting, it started to rain.', ['While', 'During', 'Until', 'Since'], 0, 'while + Satz.'),
    A('Welches Wort passt? ___ we arrived, we rang the bell. (sobald)', ['As soon as', 'During', 'Until', 'Unless'], 0, 'as soon as.'),
    A('Welcher Satz ist richtig?', ['When we arrived, it was dark.', 'When we will arrive, it was dark.', 'When we arriving, it was dark.', 'When we arrive, it was dark yesterday.'], 0, 'when + Past Simple.'),
    A('Welcher Satz ist richtig?', ['I’ll call you when I arrive.', 'I’ll call you when I will arrive.', 'I’ll call you when I arrived.', 'I call you when I will arrive.'], 0, 'Zukunft: when + Present Simple.'),
    A('Welcher Satz ist richtig?', ['After we had eaten, we went to bed.', 'After we had ate, we went to bed.', 'After we eat, we went to bed.', 'After we eaten, we went to bed.'], 0, 'after + had + Participle.'),
    A('Wie sagst du „Ich bin mit dem Bus gefahren“?', ['I went by bus.', 'I went on the bus by.', 'I went with bus.', 'I went at the bus.'], 0, 'by bus.'),
    A('Wie sagst du „Wir gingen zu Fuß“?', ['We went on foot.', 'We went by foot.', 'We went with feet.', 'We went at foot.'], 0, 'on foot.'),
    A('Was bedeutet „parcel“?', ['Paket', 'Parkplatz', 'Brief', 'Teilstück'], 0, 'parcel = Paket.'),
    A('Was bedeutet „delay“?', ['Verspätung', 'Lieferung', 'Ankunft', 'Adresse'], 0, 'delay = Verspätung.'),
    A('Was bedeutet „get lost“?', ['sich verirren', 'etwas verlieren', 'gewinnen', 'verschwinden'], 0, 'get lost = sich verirren.'),
    A('Wie beginnt man eine Erzählung gut?', ['Last Friday I helped my aunt …', 'In conclusion …', 'To whom it may concern …', 'Please find attached …'], 0, 'Einstieg.'),
    A('Was sagst du, wenn du etwas Gutes nach einem Problem berichtest?', ['Luckily, …', 'Unluckily, …', 'I don’t know, …', 'However, …'], 0, 'Luckily = glücklicherweise.'),
    A('Welches Wort zeigt die letzte Handlung?', ['finally', 'first', 'next', 'then'], 0, 'finally = schließlich.'),
    Z('Reihenfolge: Anfang, Mitte oder Ende?', ['Anfang', 'Mitte', 'Ende'], [['first', 0], ['one day', 0], ['then', 1], ['after that', 1], ['finally', 2], ['in the end', 2]], 'Zeitwörter.'),
    Z('Welches Verkehrsmittel?', ['by + Verkehrsmittel', 'on + Fortbewegung'], [['by van', 0], ['by train', 0], ['by car', 0], ['on foot', 1], ['on a bike', 1], ['on a horse', 1]], 'by + Verkehrsmittel; on foot / on a bike.'),
    Z('Alles in Ordnung oder ein Problem?', ['in Ordnung', 'Problem'], [['right address', 0], ['on time', 0], ['friendly customer', 0], ['flat tyre', 1], ['delay', 1], ['damaged parcel', 1]], 'flat tyre, delay, damaged = Probleme.'),
    Z('when oder while?', ['when (+ kurze Handlung)', 'while (+ längere Handlung)'], [['___ the phone rang, I was cooking.', 0], ['___ I was cooking, the phone rang.', 1], ['___ we arrived, it was dark.', 0], ['___ we were walking, it got dark.', 1]], 'when vs. while.'),
    L('We waited ___ the bus came. (bis)', ['until'], 'until.', 'Setze das fehlende Wort ein.'),
    L('___ the break, I ate an apple. (während)', ['During'], 'during + Nomen.', 'Setze das fehlende Wort ein.'),
    L('___ we were waiting, it started to rain. (während)', ['While'], 'while + Satz.', 'Setze das fehlende Wort ein.'),
    L('___ soon as we arrived, we rang the bell. (so)', ['As'], 'as soon as.', 'Setze das fehlende Wort ein.'),
    L('We went to the warehouse ___ van. (mit dem)', ['by'], 'by van.', 'Setze das fehlende Wort ein.'),
    L('We went ___ foot to the old town. (zu)', ['on'], 'on foot.', 'Setze das fehlende Wort ein.'),
    L('First we loaded the van, ___ we checked the list. (dann)', ['then'], 'then.', 'Setze das fehlende Wort ein.'),
    L('___ the end, we found the house. (Am)', ['In'], 'in the end.', 'Setze das fehlende Wort ein.'),
    L('We had a flat tyre, so we started an hour ___. (spät)', ['late'], 'late.', 'Setze das fehlende Wort ein.'),
    L('Could you sign here? I’ve got a ___ for you. (Paket)', ['parcel'], 'parcel.', 'Setze das fehlende Wort ein.'),
    L('Before we left, we ___ the addresses. (check)', ['checked'], 'check → checked.', 'Setze die Form ein.'),
    L('After we had lunch, we ___ back to the van. (go)', ['went'], 'go – went.', 'Setze die Form ein.'),
    K('Klicke alle Zeitwörter an.', '*First* we loaded the van and *then* we drove off and *after* *that* it rained and *finally* we arrived', 'First, then, after that, finally.'),
    K('Klicke alle Verkehrsmittel an.', 'We went by *van* and then by *train* and by *bus* and we also rode a *bike*', 'van, train, bus, bike.'),
    K('Klicke alle Wörter an, die ein Problem zeigen.', 'The *delay* was bad and one parcel was *damaged* and we *missed* a customer', 'delay, damaged, missed.'),
    K('Klicke alle Gefühle an.', 'I was *nervous* and *tired* but also *thrilled* and *happy* in the end', 'nervous, tired, thrilled, happy.'),
    S('Ordne die Wörter zu einem Satz.', ['First', 'we', 'took', 'the', 'van', 'then', 'a', 'bike'], 'First we took the van then a bike.', true),
    S('Ordne die Wörter zu einem Satz.', ['When', 'we', 'arrived', 'it', 'was', 'dark'], 'When we arrived it was dark.', true),
    S('Ordne die Wörter zu einem Satz.', ['While', 'we', 'were', 'waiting', 'it', 'started', 'to', 'rain'], 'While we were waiting it started to rain.', true),
    S('Ordne die Wörter zu einem Satz.', ['In', 'the', 'end', 'we', 'found', 'their', 'house'], 'In the end we found their house.', true),
    H('First we loaded the van, then we checked the list. As soon as we arrived, we rang the bell.', 'Was taten sie nach der Ankunft?', ['Sie läuteten.', 'Sie gingen essen.', 'Sie beluden den Wagen.', 'Sie prüften die Liste.'], 0, 'rang the bell.'),
    H('We had a flat tyre, so we started an hour late. Then it started to rain.', 'Wie viel Verspätung hatten sie?', ['eine Stunde', 'zwei Stunden', 'drei Stunden', 'zehn Minuten'], 0, 'an hour late.'),
    H('In the end, a friendly neighbour gave us some tea, and the goose got a piece of bread.', 'Was bekam die Gans?', ['Brot', 'Tee', 'Suppe', 'Kuchen'], 0, 'a piece of bread.'),
    D('First we loaded the van, then we checked the list.', ['First we loaded the van, then we checked the list.', 'First, we loaded the van, then we checked the list.'], 'Zuerst beluden wir den Wagen, dann prüften wir die Liste.'),
    D('As soon as we arrived, we rang the bell.', ['As soon as we arrived, we rang the bell.', 'As soon as we arrived we rang the bell.'], 'Sobald wir ankamen, läuteten wir.'),
    D('In the end, we found the house.', ['In the end, we found the house.', 'In the end we found the house.'], 'Am Ende fanden wir das Haus.')
  ]
});
