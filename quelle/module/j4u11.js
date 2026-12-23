/* Reflexivpronomen, Podcasts, empfehlen, Besprechung. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u11'), {
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'Z4b', 'S4a', 'S4b', 'S4c', 'M'],
  inhalt: [
    { h: 'Reflexivpronomen: myself, yourself, himself …', html: `
      <p>Ein <b>Reflexivpronomen</b> verweist auf das <b>Subjekt</b> zurück: Wer etwas tut, tut es <b>sich selbst</b>. <i>I cut <b>myself</b>.</i> (Ich habe mich geschnitten.) Die Formen enden auf <b>-self</b> (Einzahl) und <b>-selves</b> (Mehrzahl):</p>
      ${tab(['Person', 'Reflexivpronomen', 'Beispiel'], [
        ['I', '<b>myself</b>', V('I taught myself to play the guitar.')],
        ['you (Einzahl)', '<b>yourself</b>', V('Be careful, you’ll hurt yourself.')],
        ['he', '<b>himself</b>', V('He looked at himself in the mirror.')],
        ['she', '<b>herself</b>', V('She made the cake herself.')],
        ['it', '<b>itself</b>', V('The cat washed itself.')],
        ['we', '<b>ourselves</b>', V('We enjoyed ourselves at the party.')],
        ['you (Mehrzahl)', '<b>yourselves</b>', V('Did you enjoy yourselves?')],
        ['they', '<b>themselves</b>', V('They built the house themselves.')]
      ])}
      <p><b>Zwei Verwendungen:</b> (1) Die Handlung geht auf das Subjekt zurück: <i>He hurt himself.</i> (2) Zur Betonung „selbst“: <i>I wrote the story myself.</i> (ohne Hilfe). Im Deutschen sagst du oft nur „sich“ oder „selbst“. Im Englischen <b>nicht</b> bei <b>wash, dress, shave, feel, relax, hurry</b> in der Alltagssprache: <i>He gets dressed. I feel tired. She relaxed.</i> (nicht <s>feels herself</s>).</p>
      <p>Gegenseitig heißt <b>each other</b>: <i>They looked at each other.</i> (Sie sahen einander an.) ≠ <i>They looked at themselves.</i> (Jeder sah sich selbst an.)</p>` },
    { h: 'Podcasts: Arten und Wörter', html: `
      <p>Ein <b>Podcast</b> ist eine Sendung zum Anhören, wann du willst. Manche machen sogar selbst einen: <i>We recorded it ourselves!</i> Mit diesen Wörtern sagst du, was du gern hörst:</p>
      ${tab(['English', 'Deutsch'], [
        [V('news') + ' · ' + V('comedy') + ' · ' + V('interview') + ' · ' + V('quiz show') + ' · ' + V('audio drama'), 'Nachrichten · Comedy · Interview · Quizsendung · Hörspiel'],
        [V('science') + ' · ' + V('history') + ' · ' + V('sport') + ' · ' + V('nature') + ' · ' + V('advice'), 'Wissenschaft · Geschichte · Sport · Natur · Ratgeber'],
        [V('host') + ' · ' + V('guest') + ' · ' + V('episode') + ' · ' + V('season') + ' · ' + V('listener') + ' · ' + V('voice'), 'Moderator/in · Gast · Folge · Staffel · Hörer/in · Stimme'],
        [V('to record') + ' · ' + V('to edit') + ' · ' + V('microphone') + ' · ' + V('background noise') + ' · ' + V('to subscribe to'), 'aufnehmen · bearbeiten, schneiden · Mikrofon · Hintergrundgeräusch · abonnieren']
      ])}
      <p>Über Podcasts sprechen: ${V('What kind of podcasts do you like?')} · ${V('I’m into comedy.')} · ${V('I’m listening to a really exciting audio drama.')} · ${V('It’s about …')} · ${V('The host is …')} · ${V('I couldn’t stop listening.')} (Ich konnte nicht aufhören zuzuhören.)</p>` },
    { h: 'Einen Podcast empfehlen', html: `
      <p>Wenn du einen Podcast <b>empfiehlst</b>, sagst du, <b>worum</b> es geht, <b>warum</b> er dir gefällt und <b>für wen</b> er passt – ohne alles zu verraten (kein <b>Spoiler</b>!).</p>
      ${tab(['Funktion', 'Sätze'], [
        ['Empfehlen', V('I can really recommend it.') + ' · ' + V('You should listen to it.') + ' · ' + V('If you like comedy, you’ll love this podcast.')],
        ['Inhalt (ohne Spoiler)', V('It’s about a girl who …') + ' · ' + V('Every episode is about …') + ' · ' + V('In the first episode, …')],
        ['Begründen', V('It’s funny because …') + ' · ' + V('I like it because the hosts are so different.')],
        ['Nachfragen', V('Is it worth listening to?') + ' · ' + V('What’s it like?') + ' · ' + V('Who makes it?')]
      ])}
      <p>Dialog (erfundener Podcast): <i>– What are you listening to? – It’s called “Seven Odd Socks”. It’s about things that people have lost. – Is it good? – It’s fantastic! I couldn’t stop listening. If you like funny stories, you should try it. – Who makes it? – Two sisters. They record everything themselves, in their wardrobe!</i></p>` },
    { h: 'Eine Besprechung (review) schreiben', html: `
      <p>Eine <b>Besprechung</b> hat einen klaren Aufbau. Sie steht im <b>Present Simple</b> (Inhalt) und gibt deine <b>Meinung</b>.</p>
      <p>Muster (erfundener Podcast): <b>Seven Odd Socks</b> <i>“Seven Odd Socks” is a comedy podcast for young listeners. In every episode, the sisters Mia and Jo talk about one lost thing and try to find out where it is. In the best episode, they look for a trumpet and find it in a fridge. The hosts are quick and funny, and the sound effects, which they make themselves, are great. The only weakness is that some episodes are a bit too long. All in all, I really recommend this podcast to anyone who likes silly stories. I give it four out of five stars.</i></p>
      ${tab(['Teil', 'Formel'], [
        ['Titel und Art', V('“…” is a … podcast for …')],
        ['Inhalt (kurz, ohne Ende)', V('It is about …') + ' · ' + V('In every episode, …')],
        ['Personen und Stil', V('The hosts are …') + ' · ' + V('The sound effects are …')],
        ['Stärken / Schwächen', V('What I liked best was …') + ' · ' + V('The only weakness is …')],
        ['Fazit', V('All in all, …') + ' · ' + V('I recommend it to … / I give it … stars.')]
      ])}
      <p>Tipp: Verrate <b>nicht das Ende</b>. Und wenn du nur eine Folge kennst, schreibe: <i>In the episode I listened to, …</i></p>` }
  ],
  merke: `<ul>
    <li><b>Reflexivpronomen:</b> myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.</li>
    <li>Betonung: <i>I did it <b>myself</b>.</i> (ohne Hilfe) · Rückbezug: <i>He cut <b>himself</b>.</i></li>
    <li>Kein Reflexivpronomen bei <i>wash, dress, shave, relax, feel</i> (<i>He gets dressed.</i>) · <b>each other</b> = einander.</li>
    <li>Podcasts: news, comedy, interview, audio drama … · Folge = <i>episode</i>, Moderator/in = <i>host</i>.</li>
    <li>Besprechung: Titel / Art – Inhalt (ohne Ende) – Stärken und Schwächen – Fazit.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('He cut him.')}</s> → ${E('He cut himself.')} · <s>${E('They enjoyed themself.')}</s> → ${E('They enjoyed themselves.')} · <s>${E('I feel myself tired.')}</s> → ${E('I feel tired.')} · <s>${E('They looked at themselves.')}</s> (wenn gegenseitig) → ${E('They looked at each other.')} · <s>${E('I made it by me.')}</s> → ${E('I made it myself.')} · <s>${E('hisself, ourself')}</s> → himself, ourselves</p>`,
  eltern: `<ul>
    <li>Das <b>Reflexivpronomen</b> entspricht dem deutschen „sich / mich / dich“. Im Englischen gibt es aber <b>keine Entsprechung bei vielen Verben</b>, die im Deutschen reflexiv sind (sich waschen → <i>wash</i>, sich ausruhen → <i>relax</i>, sich fühlen → <i>feel</i>). Das ist die häufigste Fehlerquelle.</li>
    <li><b>Hören Sie gemeinsam</b> eine kurze englische Sendung und lassen Sie sich in zwei Sätzen erzählen, worum es ging (<i>It’s about … The host is …</i>).</li>
    <li>Für die Besprechung: Ihr Kind sollte <b>das Ende nicht verraten</b> und seine Meinung begründen. Der Podcast im Kapitel ist erfunden.</li>
    <li>Mit dem Handy lässt sich eine eigene Zwei-Minuten-Folge aufnehmen, nur für die Familie.</li></ul>`,
  karten: [
    ['myself', 'mich, mir, selbst'], ['yourself', 'dich, dir, selbst'], ['himself', 'sich, selbst (er)'], ['herself', 'sich, selbst (sie)'], ['ourselves', 'uns, selbst'], ['themselves', 'sich, selbst (sie, Mehrzahl)'],
    ['each other', 'einander'], ['episode', 'Folge'], ['host', 'Moderator/in'], ['guest', 'Gast'], ['listener', 'Hörer/in'], ['audio drama', 'Hörspiel'], ['record', 'aufnehmen'], ['edit', 'bearbeiten, schneiden'],
    ['voice', 'Stimme'], ['season', 'Staffel; Jahreszeit'], ['background noise', 'Hintergrundgeräusch'], ['review', 'Besprechung, Rezension'], ['I couldn’t stop listening.', 'Ich konnte nicht aufhören zuzuhören.'], ['I can really recommend it.', 'Ich kann es sehr empfehlen.'],
    ['It’s about …', 'Es handelt von …'], ['The host is …', 'Die Moderatorin / der Moderator ist …'], ['All in all, …', 'Alles in allem …'], ['spoiler', 'Verrat des Endes']
  ],
  pool: [
    A('Welches Reflexivpronomen passt? I cut ___.', ['myself', 'me', 'my', 'mine'], 0, 'I → myself.'),
    A('Welches Reflexivpronomen passt? She taught ___ to play the piano.', ['herself', 'her', 'hers', 'she'], 0, 'she → herself.'),
    A('Welches Reflexivpronomen passt? We enjoyed ___ at the party.', ['ourselves', 'ourself', 'us', 'our'], 0, 'we → ourselves.'),
    A('Welches Reflexivpronomen passt? They built the house ___.', ['themselves', 'themself', 'them', 'theirs'], 0, 'they → themselves.'),
    A('Welches Reflexivpronomen passt? The cat washed ___.', ['itself', 'it', 'its', 'himself'], 0, 'it → itself.'),
    A('Welcher Satz ist richtig?', ['He gets dressed.', 'He gets himself dressed.', 'He dresses himself dressed.', 'He gets dress himself.'], 0, 'dress / get dressed ohne Reflexivpronomen.'),
    A('Welcher Satz ist richtig?', ['I feel tired.', 'I feel myself tired.', 'I feel me tired.', 'I feel tiredly.'], 0, 'feel ohne -self.'),
    A('Welcher Satz bedeutet „Sie sahen einander an“?', ['They looked at each other.', 'They looked at themselves.', 'They looked themselves.', 'They looked at one.'], 0, 'each other = einander.'),
    A('Was bedeutet „I did it myself“?', ['Ich habe es selbst gemacht.', 'Ich habe mich gemacht.', 'Ich bin es selbst.', 'Ich habe es für mich gemacht.'], 0, 'Betonung: selbst.'),
    A('Was bedeutet „episode“?', ['Folge', 'Staffel', 'Sendung im Fernsehen', 'Gast'], 0, 'episode = Folge.'),
    A('Was bedeutet „host“ bei einem Podcast?', ['Moderator/in', 'Hörer/in', 'Gast', 'Techniker/in'], 0, 'host = Moderator/in.'),
    A('Was bedeutet „record“ als Verb?', ['aufnehmen', 'erinnern', 'abspielen', 'löschen'], 0, 'record = aufnehmen.'),
    A('Was bedeutet „I couldn’t stop listening.“?', ['Ich konnte nicht aufhören zuzuhören.', 'Ich konnte nichts hören.', 'Ich wollte nicht zuhören.', 'Ich habe aufgehört zuzuhören.'], 0, 'sehr spannend.'),
    A('Was gehört in eine Besprechung NICHT?', ['das Ende verraten', 'Titel und Art', 'deine Meinung', 'ein Fazit'], 0, 'Kein Spoiler.'),
    A('Wie empfiehlst du etwas?', ['I can really recommend it.', 'I can really remember it.', 'I really remind it.', 'It recommends me.'], 0, 'recommend.'),
    Z('Erfunden oder über echte Dinge?', ['erfundene Geschichte', 'echte Dinge'], [['audio drama', 0], ['fairy tale', 0], ['ghost story', 0], ['news', 1], ['interview', 1], ['science show', 1]], 'audio drama, fairy tale, ghost story / news, interview, science show.'),
    Z('Reflexivpronomen: Welche Person gehört dazu?', ['Einzahl', 'Mehrzahl'], [['myself', 0], ['himself', 0], ['itself', 0], ['ourselves', 1], ['yourselves', 1], ['themselves', 1]], '-self / -selves.'),
    Z('Welcher Teil einer Besprechung?', ['Inhalt', 'Meinung'], [['It is about lost things.', 0], ['In the first episode, they look for a trumpet.', 0], ['I really liked the hosts.', 1], ['I give it four stars.', 1]], 'Inhalt vs. Meinung.'),
    Z('Mit oder ohne Reflexivpronomen?', ['mit -self', 'ohne -self'], [['He cut ___.', 0], ['She made it ___.', 0], ['I feel ___ tired.', 1], ['He gets ___ dressed.', 1]], 'cut himself / made it herself; feel tired / get dressed.'),
    L('I taught ___ to play the guitar. (myself)', ['myself'], 'I → myself.', 'Setze das Reflexivpronomen ein.'),
    L('You’ll hurt ___ if you’re not careful. (yourself)', ['yourself'], 'you → yourself.', 'Setze das Reflexivpronomen ein.'),
    L('He looked at ___ in the mirror. (himself)', ['himself'], 'he → himself.', 'Setze das Reflexivpronomen ein.'),
    L('She made the cake ___. (herself)', ['herself'], 'she → herself.', 'Setze das Reflexivpronomen ein.'),
    L('We built the tree house ___. (ourselves)', ['ourselves'], 'we → ourselves.', 'Setze das Reflexivpronomen ein.'),
    L('They looked at each ___. (other)', ['other'], 'each other.', 'Setze das fehlende Wort ein.'),
    L('The ___ asks her guests funny questions. (Moderatorin)', ['host'], 'host.', 'Setze das fehlende Wort ein.'),
    L('The first ___ is about a lost trumpet. (Folge)', ['episode'], 'episode = Folge.', 'Setze das fehlende Wort ein.'),
    L('We want to ___ our own podcast. (aufnehmen)', ['record'], 'record.', 'Setze das fehlende Wort ein.'),
    L('All in ___, I really recommend this podcast. (allem)', ['all'], 'all in all.', 'Setze das fehlende Wort ein.'),
    L('I can really ___ it. (empfehlen)', ['recommend'], 'recommend.', 'Setze das fehlende Wort ein.'),
    L('It’s ___ two sisters who look for lost things. (handelt von)', ['about'], 'It’s about …', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Reflexivpronomen an.', 'She hurt *herself* and we enjoyed *ourselves* and they built it *themselves* but I did it all *myself*', 'herself, ourselves, themselves, myself.'),
    K('Klicke alle Wörter an, die zu Podcasts gehören.', 'The *host* asked her *guest* to speak into the *microphone* for the new *episode* on Monday', 'host, guest, microphone, episode.'),
    K('Klicke alle Arten von Sendungen an.', 'I like *comedy* and *news* and *interviews* but not *quizzes* in the morning', 'comedy, news, interviews, quizzes.'),
    K('Klicke alle Wörter an, die eine Meinung zeigen.', 'I *really* *liked* it and I can *recommend* it but the last episode is a bit *weak*', 'really, liked, recommend, weak.'),
    S('Ordne die Wörter zu einem Satz.', ['He', 'cut', 'himself', 'with', 'a', 'knife'], 'He cut himself with a knife.', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'made', 'the', 'cake', 'herself'], 'She made the cake herself.', true),
    S('Ordne die Wörter zu einem Satz.', ['It', 'is', 'about', 'two', 'sisters'], 'It is about two sisters.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'can', 'really', 'recommend', 'this', 'podcast'], 'I can really recommend this podcast.', true),
    H('He looked at himself in the mirror and laughed. – What’s so funny? – I cut my hair myself.', 'Was machte die Person selbst?', ['die Haare schneiden', 'einen Podcast aufnehmen', 'einen Kuchen backen', 'ein Bild malen'], 0, 'I cut my hair myself.'),
    H('What are you listening to? – It’s called Seven Odd Socks. It’s about lost things. I couldn’t stop listening.', 'Was gefiel der Person am Podcast?', ['Er war so spannend, dass sie nicht aufhören konnte.', 'Er war sehr kurz.', 'Er war langweilig.', 'Er war auf Deutsch und deshalb leicht zu verstehen.'], 0, 'couldn’t stop listening.'),
    H('If you like comedy, you’ll love this podcast. I give it four out of five stars.', 'Wie bewertet die Person den Podcast?', ['vier von fünf Sternen', 'drei von fünf Sternen', 'fünf von fünf Sternen', 'zwei von fünf Sternen'], 0, 'four out of five.'),
    D('She made the cake herself.', ['She made the cake herself.'], 'Sie hat den Kuchen selbst gemacht.'),
    D('I couldn’t stop listening.', ['I couldn’t stop listening.', 'I could not stop listening.'], 'Ich konnte nicht aufhören zuzuhören.'),
    D('We recorded it ourselves.', ['We recorded it ourselves.'], 'Wir haben es selbst aufgenommen.')
  ]
});
