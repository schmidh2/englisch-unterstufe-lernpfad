/* More! 4, Unit 7: Adventures in Australia (Outback, Present Simple für die Zukunft, want someone to do something, Beschreibung eines Tieres). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u7'), {
  kurz: 'Über Australien und das Outback sprechen, mit dem Present Simple Fahrpläne und feste Termine ausdrücken, want someone to do something und ein Tier beschreiben.',
  voraus: ['en8', 'en17'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'S4a', 'S4c', 'M', 'K'],
  inhalt: [
    { h: 'Present Simple für die Zukunft: Fahrpläne und feste Termine', html: `
      <p>Das <b>Present Simple</b> beschreibt nicht nur Gewohnheiten, sondern auch <b>Zukünftiges, das fest geplant ist</b>, besonders bei <b>Fahrplänen, Programmen, Stundenplänen und Terminen</b>: <i>The plane leaves at nine tomorrow.</i> Im Deutschen sagst du dasselbe mit dem Präsens („Der Flug geht morgen um neun“).</p>
      ${tab(['Beispiel', 'Deutsch'], [
        [V('The train to Sydney leaves at 8.15 tomorrow.'), 'Der Zug nach Sydney fährt morgen um 8.15 Uhr ab.'],
        [V('The museum opens at ten and closes at five.'), 'Das Museum öffnet um zehn und schließt um fünf.'],
        [V('Our holiday starts on Saturday.'), 'Unsere Ferien beginnen am Samstag.'],
        [V('What time does the film begin tonight?'), 'Wann beginnt der Film heute Abend?']
      ])}
      <p><b>Unterschied zu going to und Present Progressive:</b> <i>I’m going to visit Uluru.</i> (mein Plan) · <i>I’m flying to Alice Springs on Friday.</i> (fest vereinbart, Ticket gebucht) · <i>The flight leaves at six.</i> (Fahrplan, nicht meine Entscheidung). Nach <b>when, as soon as, before, after, if</b> steht in Zukunftssätzen ebenfalls das Present Simple: <i>I’ll call you when I arrive.</i> (nicht <s>when I will arrive</s>).</p>` },
    { h: 'want / ask / tell someone to do something', html: `
      <p>Im Deutschen sagst du „Ich will, dass du hilfst“. Im Englischen gibt es dafür eine kurze Form: <b>want + Person + to + Grundform</b>: <i>I want <b>you to help</b> me.</i> (nicht <s>I want that you help</s>). Dasselbe gilt für <i>ask, tell, would like, need, expect, allow, teach</i>.</p>
      ${tab(['Muster', 'Beispiel', 'Deutsch'], [
        ['want + Person + to', V('She wants me to come.'), 'Sie möchte, dass ich komme.'],
        ['ask + Person + to', V('The guide asked us to stay together.'), 'Der Guide bat uns, zusammenzubleiben.'],
        ['tell + Person + to', V('The pilot told everyone to sit down.'), 'Der Pilot sagte allen, sie sollen sich setzen.'],
        ['would like + Person + to', V('I’d like you to meet my cousin.'), 'Ich möchte, dass du meinen Cousin kennenlernst.'],
        ['verneint: not to', V('Mum told me not to touch the snake.'), 'Mama sagte mir, ich solle die Schlange nicht anfassen.']
      ])}
      <p><b>Wichtig:</b> Nach <i>want</i> steht das Objekt (<i>me, you, him, her, us, them</i>), nicht das Subjekt (<s>I want he to come</s> → <i>I want him to come</i>).</p>` },
    { h: 'Australien und das Outback', html: `
      <p>Australien ist ein Land und zugleich ein Kontinent. Die <b>Hauptstadt</b> ist <b>Canberra</b> (nicht Sydney oder Melbourne). Das <b>Outback</b> ist das weite, trockene Innere des Landes. Einfache, eigene Sätze:</p>
      ${tab(['English', 'Deutsch'], [
        [V('The outback is hot, dry and very big.'), 'Das Outback ist heiß, trocken und sehr groß.'],
        [V('Uluru is a huge red rock in the middle of Australia.'), 'Uluru ist ein riesiger roter Felsen in der Mitte Australiens.'],
        [V('Kangaroos, koalas and emus live only in Australia in the wild.'), 'Kängurus, Koalas und Emus leben in freier Natur nur in Australien.'],
        [V('The Great Barrier Reef is the biggest coral reef in the world.'), 'Das Great Barrier Reef ist das größte Korallenriff der Welt.'],
        [V('When it’s summer in Austria, it’s winter in Australia.'), 'Wenn bei uns Sommer ist, ist dort Winter.']
      ])}
      <p>Wortschatz: ${V('desert')} · ${V('dust')} · ${V('farm')} · ${V('distance')} · ${V('emergency')} · ${V('flying doctor')} · ${V('wildlife')} · ${V('dangerous')} (Wüste · Staub · Farm · Entfernung · Notfall · fliegender Arzt · Tierwelt · gefährlich). Weil im Outback die nächste Stadt oft sehr weit weg ist, kommen Ärztinnen und Ärzte mit dem Flugzeug: ${V('a flying doctor')}. Die Kinder lernen manchmal über Funk oder Internet („School of the Air“).</p>` },
    { h: 'Ein Tier beschreiben und über Urlaub in einem anderen Land sprechen', html: `
      <p>Eine <b>Tierbeschreibung</b> hat meist vier Teile: <b>Was ist es?</b> – <b>Wie sieht es aus?</b> – <b>Wo und wie lebt es?</b> – <b>Was ist besonders?</b> Sie steht im <b>Present Simple</b>.</p>
      <p>Muster (erfunden, sachlich): <i>The koala is a small grey animal from Australia. It has big round ears and a black nose. Koalas live in eucalyptus trees and sleep for about 18 hours a day. They eat only eucalyptus leaves. Koalas are not bears, they are marsupials: the babies grow in their mothers’ pouches.</i></p>
      ${tab(['Teil', 'Formel'], [
        ['Einleitung', V('The … is a … animal from …')],
        ['Aussehen', V('It has … ears / a long tail / thick fur.')],
        ['Lebensraum', V('It lives in … / It lives on …')],
        ['Nahrung', V('It eats … / It feeds on …')],
        ['Besonderes', V('It can … / It is famous for …')]
      ])}
      <p>Und über einen <b>Urlaub im Ausland</b> sprichst du so: <i>Where are you going? How are you going to travel? What do you want to see? The journey takes about … hours. I want you to send me a postcard!</i> Ein <b>Reiseblog</b> besteht aus kurzen Tagebuchsätzen: <i>Today we saw a kangaroo! Tomorrow we are flying to Uluru.</i></p>` }
  ],
  merke: `<ul>
    <li><b>Present Simple für die Zukunft:</b> Fahrpläne, Programme, feste Termine (<i>The train leaves at eight. The film starts at seven.</i>).</li>
    <li>Nach <i>when, as soon as, before, after, if</i> steht in Zukunftssätzen das Present Simple (<i>I’ll call you when I arrive.</i>).</li>
    <li><b>want / ask / tell + Person + to + Grundform</b> (<i>She wants me to come.</i>); verneint <i>not to</i>.</li>
    <li>Nach want steht das <b>Objekt</b> (<i>me, him, us</i>), nicht das Subjekt.</li>
    <li>Tierbeschreibung: Was – Aussehen – Lebensraum – Nahrung – Besonderes (Present Simple).</li></ul>`,
  fehler: `<p>Typisch: <s>${E('I want that you help me.')}</s> → ${E('I want you to help me.')} · <s>${E('She wants I come.')}</s> → ${E('She wants me to come.')} · <s>${E('The train will leave at eight tomorrow.')}</s> (Fahrplan) → ${E('The train leaves at eight tomorrow.')} · <s>${E('I’ll call you when I will arrive.')}</s> → ${E('I’ll call you when I arrive.')} · <s>${E('He told me to not touch it.')}</s> → ${E('He told me not to touch it.')}</p>`,
  eltern: `<ul>
    <li>Das <b>Present Simple für die Zukunft</b> gibt es im Deutschen genauso (Präsens für Fahrpläne). Der Stolperstein sind Sätze mit <i>when / if</i>: Dort steht kein <i>will</i>.</li>
    <li>Die Konstruktion <b>want someone to do something</b> fehlt im Deutschen („ich will, dass du …“). Üben Sie mit Alltag: „I want you to tidy your room.“ – „My teacher wants us to read the book.“</li>
    <li>Das Land Australien eignet sich für ein Gespräch über Landkarten, Jahreszeiten (Südhalbkugel) und Tiere. Hauptstadt: Canberra.</li>
    <li>Die Tierbeschreibung im Kapitel (Koala) ist einfach gehalten; schauen Sie sich gemeinsam ein Foto an und beschreiben Sie das Tier auf Englisch.</li></ul>`,
  karten: [
    ['outback', 'das Outback'], ['desert', 'Wüste'], ['dust', 'Staub'], ['farm', 'Farm, Bauernhof'], ['distance', 'Entfernung'], ['wildlife', 'Tierwelt'], ['kangaroo', 'Känguru'], ['koala', 'Koala'],
    ['coral reef', 'Korallenriff'], ['flying doctor', 'fliegender Arzt / Ärztin'], ['capital', 'Hauptstadt'], ['leaves at eight', 'fährt um acht ab'], ['opens · closes', 'öffnet · schließt'],
    ['I want you to help me.', 'Ich möchte, dass du mir hilfst.'], ['She asked us to wait.', 'Sie bat uns zu warten.'], ['He told me not to touch it.', 'Er sagte mir, ich solle es nicht anfassen.'],
    ['I’d like you to meet my cousin.', 'Ich möchte, dass du meinen Cousin kennenlernst.'], ['fur', 'Fell'], ['tail', 'Schwanz'], ['pouch', 'Beutel (Tasche)'], ['leaves', 'Blätter'], ['It lives in …', 'Es lebt in …'],
    ['The journey takes …', 'Die Reise dauert …'], ['when I arrive', 'wenn ich ankomme']
  ],
  pool: [
    A('Welcher Satz zeigt einen Fahrplan richtig?', ['The train leaves at eight tomorrow.', 'The train will leaves at eight tomorrow.', 'The train is leave at eight tomorrow.', 'The train leaving at eight tomorrow.'], 0, 'Fahrplan: Present Simple.'),
    A('Welcher Satz ist richtig?', ['The museum opens at ten.', 'The museum open at ten.', 'The museum opens at ten o’clock the museum.', 'The museum is open at ten.'], 0, 'he/she/it: -s.'),
    A('Welcher Satz ist richtig?', ['I’ll call you when I arrive.', 'I’ll call you when I will arrive.', 'I’ll call you when I arrived.', 'I call you when I will arrive.'], 0, 'Nach when: Present Simple.'),
    A('Welcher Satz ist richtig?', ['I want you to help me.', 'I want that you help me.', 'I want you help me.', 'I want you helping me.'], 0, 'want + Person + to.'),
    A('Welcher Satz ist richtig?', ['She wants me to come.', 'She wants I to come.', 'She wants that I come.', 'She wants me come.'], 0, 'wants + me + to.'),
    A('Wie sagst du „Er sagte mir, ich solle es nicht anfassen“?', ['He told me not to touch it.', 'He told me to not touching it.', 'He said me not touch it.', 'He told not me to touch it.'], 0, 'told + me + not to + Grundform.'),
    A('Wie fragst du „Wann beginnt der Film?“', ['What time does the film start?', 'What time starts the film?', 'When the film starts?', 'What time the film does start?'], 0, 'does + Grundform.'),
    A('Wie ist die Hauptstadt von Australien?', ['Canberra', 'Sydney', 'Melbourne', 'Perth'], 0, 'Hauptstadt: Canberra.'),
    A('Was ist das Outback?', ['das weite, trockene Innere Australiens', 'eine große Stadt', 'eine Insel im Meer', 'ein Berg'], 0, 'outback = Hinterland.'),
    A('Welches Tier lebt in freier Natur nur in Australien?', ['das Känguru', 'der Elefant', 'der Löwe', 'der Wolf'], 0, 'kangaroo.'),
    A('Was ist im Juli in Australien?', ['Winter', 'Sommer', 'Frühling', 'Regenzeit überall'], 0, 'Südhalbkugel: Juli = Winter.'),
    A('Was bedeutet „flying doctor“?', ['ein Arzt, der mit dem Flugzeug zu Patienten fliegt', 'ein Arzt mit Flügeln', 'ein Piloten-Doktor', 'ein Flugzeugmechaniker'], 0, 'Ärztinnen und Ärzte fliegen zu entfernten Patienten.'),
    A('Was gehört nicht in eine Tierbeschreibung?', ['der Name deines Lieblings-Fußballvereins', 'Aussehen', 'Lebensraum', 'Nahrung'], 0, 'unpassend.'),
    A('Welche Zeit verwendest du für eine Tierbeschreibung?', ['Present Simple', 'Past Perfect', 'Past Continuous', 'going to'], 0, 'Tatsachen → Present Simple.'),
    A('Was bedeutet „coral reef“?', ['Korallenriff', 'Küste', 'Sandstrand', 'Meer'], 0, 'coral reef = Korallenriff.'),
    Z('Present Simple für die Zukunft oder für Gewohnheiten?', ['Zukunft (Fahrplan)', 'Gewohnheit'], [['The bus leaves at eight tomorrow.', 0], ['I take the bus every day.', 1], ['The film starts at seven tonight.', 0], ['She plays tennis on Mondays.', 1], ['Our flight departs on Friday.', 0], ['He gets up at six.', 1]], 'Fahrplan vs. Gewohnheit.'),
    Z('Richtig oder falsch?', ['richtig', 'falsch'], [['I’ll call you when I arrive.', 0], ['I’ll call you when I will arrive.', 1], ['I want you to help.', 0], ['I want that you help.', 1], ['She wants me to come.', 0], ['She wants I come.', 1]], 'Nach when: Present Simple; want + Person + to.'),
    Z('Welche Person gehört wohin?', ['Subjekt (I, you, he)', 'Objekt (me, you, him)'], [['I', 0], ['he', 0], ['they', 0], ['me', 1], ['him', 1], ['them', 1]], 'want + Objekt + to.'),
    Z('Tier oder Landschaft?', ['Tier', 'Landschaft'], [['kangaroo', 0], ['koala', 0], ['emu', 0], ['desert', 1], ['outback', 1], ['coral reef', 1]], 'kangaroo, koala, emu / desert, outback, coral reef.'),
    L('The train ___ at eight tomorrow. (leave)', ['leaves'], 'he/she/it: leaves.', 'Setze die Form ein.'),
    L('The shop ___ at nine and closes at six. (open)', ['opens'], 'opens.', 'Setze die Form ein.'),
    L('I’ll call you when I ___. (arrive)', ['arrive'], 'Present Simple nach when.', 'Setze die Form ein.'),
    L('She wants ___ to help her. (me)', ['me'], 'Objekt: me.', 'Setze das fehlende Wort ein.'),
    L('I want ___ to meet my friend. (you)', ['you'], 'want + you + to.', 'Setze das fehlende Wort ein.'),
    L('He told us ___ to touch the snake. (nicht)', ['not'], 'not to touch.', 'Setze das fehlende Wort ein.'),
    L('The guide asked us to stay ___. (zusammen)', ['together'], 'together = zusammen.', 'Setze das fehlende Wort ein.'),
    L('The capital of Australia is ___.', ['Canberra'], 'Canberra.', 'Setze das fehlende Wort ein.'),
    L('Kangaroos live in the Australian ___. (Outback)', ['outback'], 'outback.', 'Setze das fehlende Wort ein.'),
    L('What time ___ the museum close?', ['does'], 'does + Grundform.', 'Setze does oder do ein.'),
    L('The koala eats only eucalyptus ___. (Blätter)', ['leaves'], 'leaves = Blätter.', 'Setze das fehlende Wort ein.'),
    L('The baby koala grows in its mother’s ___. (Beutel)', ['pouch'], 'pouch = Beutel.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Verben an, die ein Fahrplan-Present-Simple zeigen.', 'The train *leaves* at eight and the museum *opens* at ten and the film *starts* at seven', 'leaves, opens, starts.'),
    K('Klicke alle Objektpronomen an.', 'She wants *me* to help *him* and he wants *us* to ask *them*', 'me, him, us, them.'),
    K('Klicke alle Wörter an, die zu Australien gehören.', 'The *outback* is hot and *dry* and *kangaroos* live there and the *capital* is Canberra', 'outback, dry, kangaroos, capital.'),
    K('Klicke alle Wörter an, die zu einer Tierbeschreibung gehören.', 'It has *fur* and a long *tail* and it lives in *trees* and it *eats* leaves', 'fur, tail, trees, eats.'),
    S('Ordne die Wörter zu einem Satz.', ['The', 'train', 'leaves', 'at', 'eight', 'tomorrow'], 'The train leaves at eight tomorrow.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'wants', 'me', 'to', 'come'], 'She wants me to come.', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'told', 'me', 'not', 'to', 'touch', 'it'], 'He told me not to touch it.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'time', 'does', 'the', 'film', 'start'], 'What time does the film start?', true),
    H('The plane leaves at nine tomorrow morning, so I want you to be at the airport at seven.', 'Wann soll die Person am Flughafen sein?', ['um sieben', 'um neun', 'um acht', 'um zehn'], 0, 'at seven.'),
    H('The guide asked us to stay together because the desert is very big and dangerous.', 'Warum sollen sie zusammenbleiben?', ['Die Wüste ist groß und gefährlich.', 'Es ist kalt.', 'Es wird dunkel.', 'Es gibt wenig Wasser im Bus.'], 0, 'big and dangerous.'),
    H('The koala is a small grey animal. It lives in trees and eats only leaves.', 'Was frisst das Tier?', ['nur Blätter', 'nur Fleisch', 'Früchte und Insekten', 'Gras und Wurzeln'], 0, 'only leaves.'),
    D('The train leaves at eight.', ['The train leaves at eight.', 'The train leaves at eight o’clock.'], 'Der Zug fährt um acht ab.'),
    D('I want you to help me.', ['I want you to help me.'], 'Ich möchte, dass du mir hilfst.'),
    D('The outback is hot and dry.', ['The outback is hot and dry.'], 'Das Outback ist heiß und trocken.')
  ]
});
