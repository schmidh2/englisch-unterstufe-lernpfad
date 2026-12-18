/* Kapitel 11: Pets and questions (Fragewörter, Objektpronomen, Possessiv-s, Haustiere). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'en11'), {
  inhalt: [
    { h: 'Haustiere (pets)', html: `
      ${tab(['English', 'Deutsch', 'English', 'Deutsch'], [
        [V('dog'), 'Hund', V('cat'), 'Katze'], [V('rabbit'), 'Kaninchen', V('hamster'), 'Hamster'], [V('guinea pig'), 'Meerschweinchen', V('goldfish'), 'Goldfisch'],
        [V('parrot'), 'Papagei', V('mouse'), 'Maus (Mehrzahl: mice)'], [V('pony'), 'Pony (Mehrzahl: ponies)', V('tortoise'), 'Schildkröte']
      ])}
      <p>Mehrzahl: <b>mouse → mice</b>, <b>pony → ponies</b> (Konsonant + y), <b>fish → fish</b> (gleich), <b>goldfish → goldfish</b>.</p>` },
    { h: 'Fragewörter (question words)', html: `
      ${tab(['English', 'Deutsch', 'Beispiel'], [
        [E('what'), 'was', V('What does your cat eat?')], [E('where'), 'wo', V('Where does your rabbit sleep?')], [E('who'), 'wer', V('Who feeds your dog?')],
        [E('when'), 'wann', V('When do you walk the dog?')], [E('why'), 'warum', V('Why do you like cats?')], [E('how often'), 'wie oft', V('How often does she brush the horse?')],
        [E('how many'), 'wie viele', V('How many pets have you got?')], [E('which'), 'welche(r)', V('Which pet is your favourite?')]
      ])}
      <p>Wortstellung bei Fragen mit Fragewort im Present Simple: <b>Fragewort + do / does + Person + Grundform</b>. Ausnahme: Fragt <b>who</b> nach dem Subjekt, steht kein do: <i>Who feeds the dog?</i> (Wer füttert den Hund?).</p>` },
    { h: 'Objektpronomen: me, you, him, her, it, us, them', html: `
      ${tab(['Wer macht etwas', 'Wen / was betrifft es', 'Beispiel'], [
        [E('I'), E('me'), V('Look at me.')], [E('you'), E('you'), V('I like you.')], [E('he'), E('him'), V('I can see him.')], [E('she'), E('her'), V('Can you help her?')],
        [E('it'), E('it'), V('Feed it.')], [E('we'), E('us'), V('Come with us.')], [E('they'), E('them'), V('I love them.')]
      ])}
      <p>Das <b>Objektpronomen</b> steht <b>nach</b> dem Verb oder nach einem Ortswort: <i>She talks to me. This is for them.</i> Nicht verwechseln: <b>her</b> kann „ihr, ihre“ (Besitz) <b>und</b> „sie / ihr“ (Objekt) bedeuten: <i>her dog</i> (ihr Hund) – <i>I like her</i> (ich mag sie).</p>` },
    { h: 'Noch einmal: das Genitiv-s und mehr Mehrzahlen', html: `
      <p>Besitz mit <b>’s</b> (Kapitel 5): ${V('Mia’s hamster')} · ${V('my dog’s ball')} · ${V('the children’s pets')} (bei unregelmäßiger Mehrzahl auch ’s). Bei Mehrzahl auf -s nur ein Apostroph: ${V('the rabbits’ food')}.</p>
      <p>Eine E-Mail an ein Haustier-Forum (erfunden): <i>Dear Mr Brown, my hamster doesn’t eat. What can I do? Please help me. Thanks, Eva.</i> Mit <b>Dear …</b> beginnst du Briefe und E-Mails, mit <b>Thanks</b> oder <b>Best wishes</b> endest du.</p>` }
  ],
  merke: `<ul>
    <li>Fragewörter: <b>what, where, who, when, why, how often, how many, which</b>.</li>
    <li>Fragewort + <b>do / does</b> + Person + Grundform: <i>Where does she live?</i> (nicht bei <i>Who</i> als Subjekt).</li>
    <li>Objektpronomen: <b>me, you, him, her, it, us, them</b> (nach dem Verb).</li>
    <li><b>mouse → mice</b>, <b>pony → ponies</b>, <b>fish → fish</b>. Besitz: <b>Mia’s hamster</b>.</li></ul>`,
  fehler: `<p>Typisch sind die Wortstellung und die Pronomen: <s>${E('Where she lives?')}</s> → ${E('Where does she live?')} · <s>${E('What your cat eats?')}</s> → ${E('What does your cat eat?')} · <s>${E('I like she.')}</s> → ${E('I like her.')} · <s>${E('Look at he.')}</s> → ${E('Look at him.')} · <s>${E('two mouses')}</s> → ${E('two mice')}</p>`,
  eltern: `<ul>
    <li>Bei Fragen mit Fragewort ist die Wortstellung entscheidend: <b>Fragewort – do/does – Person – Verb</b>. Das Kind soll sie wie ein Muster sprechen: <i>Where – does – she – live?</i></li>
    <li>Das Kind kann über echte oder Wunsch-Haustiere sprechen (und Fragen an Sie stellen). Das übt Fragewörter, <i>has got</i> und Gefühle zusammen.</li>
    <li>Die Objektpronomen (<i>me, him, her, them</i>) sind im Deutschen ähnlich (mich, ihn, sie, sie), aber <i>you</i> und <i>it</i> bleiben unverändert.</li></ul>`,
  karten: [
    ['dog', 'Hund'], ['cat', 'Katze'], ['rabbit', 'Kaninchen'], ['guinea pig', 'Meerschweinchen'], ['mouse, mice', 'Maus, Mäuse'], ['What does your cat eat?', 'Was frisst deine Katze?'],
    ['Where does she live?', 'Wo wohnt sie?'], ['How often do you walk the dog?', 'Wie oft gehst du mit dem Hund spazieren?'], ['Why do you like cats?', 'Warum magst du Katzen?'], ['Who feeds the dog?', 'Wer füttert den Hund?'],
    ['I like him.', 'Ich mag ihn.'], ['Help me, please.', 'Hilf mir bitte.'], ['This is for them.', 'Das ist für sie.'], ['Mia’s hamster', 'Mias Hamster']
  ],
  pool: [
    A('Wie fragst du „Wo wohnt dein Hund?“', ['Where does your dog live?', 'Where your dog lives?', 'Where do your dog live?', 'Where lives your dog?'], 0, 'Fragewort + does + Person + Grundform.'),
    A('Wie fragst du „Was isst deine Katze?“', ['What does your cat eat?', 'What your cat eats?', 'What eats your cat?', 'What do your cat eat?'], 0, 'What does your cat eat?'),
    A('Wie fragst du „Wie oft gehst du spazieren?“', ['How often do you go for a walk?', 'How often you go for a walk?', 'How many do you go for a walk?', 'How long do you go for a walk?'], 0, 'how often = wie oft.'),
    A('Welches Pronomen passt: „I like Tom. I like ___ .“', ['him', 'he', 'his', 'her'], 0, 'Objekt zu he: him.'),
    A('Welches Pronomen passt: „Mia is nice. Can you help ___ ?“', ['her', 'she', 'his', 'hers'], 0, 'Objekt zu she: her.'),
    A('Welches Pronomen passt: „The dogs are hungry. Give ___ some food.“', ['them', 'they', 'their', 'it'], 0, 'Objekt zu they: them.'),
    A('Wie heißt die Mehrzahl von „mouse“?', ['mice', 'mouses', 'mices', 'meese'], 0, 'mouse → mice.'),
    A('Wie heißt die Mehrzahl von „pony“?', ['ponies', 'ponys', 'ponyes', 'ponis'], 0, 'Konsonant + y → ies: ponies.'),
    Z('Ordne zu: Subjekt (wer macht es) oder Objekt (wen betrifft es)?', ['Subjekt (I, he …)', 'Objekt (me, him …)'], [['I', 0], ['me', 1], ['he', 0], ['him', 1], ['they', 0], ['them', 1]], 'I, he, they sind Subjekte; me, him, them Objekte.'),
    Z('Ordne zu: Fragt das Wort nach Ort, Zeit oder Grund?', ['Ort', 'Zeit', 'Grund'], [['where', 0], ['when', 1], ['why', 2], ['what time', 1], ['which place', 0], ['why not', 2]], 'where = Ort, when = Zeit, why = Grund.'),
    L('___ does your rabbit live? – In the garden.', ['where', 'Where'], 'Frage nach dem Ort: Where.', 'Setze das Fragewort ein.'),
    L('___ do you feed the cat? – In the morning.', ['when', 'When'], 'Frage nach der Zeit: When.', 'Setze das Fragewort ein.'),
    L('___ do you like hamsters? – Because they are cute.', ['why', 'Why'], 'Frage nach dem Grund: Why.', 'Setze das Fragewort ein.'),
    L('This is my dog. I love ___ . (it)', ['it'], 'Objekt zu it: it.', 'Setze das Pronomen ein.'),
    L('These are my friends. Do you know ___ ?', ['them'], 'Objekt zu they: them.', 'Setze das Pronomen ein.'),
    L('Two mice, one ___ . (Maus)', ['mouse'], 'Einzahl: mouse.', 'Schreibe das Wort.'),
    K('Klicke alle Fragewörter an.', '*Where* does she live and *why* does she like it and *when* does she walk the dog', 'where, why, when sind Fragewörter.'),
    K('Klicke alle Objektpronomen an.', 'I like *her* and she likes *me* but my dog loves *them* and he always sees *him*', 'her, me, them, him sind Objektpronomen.'),
    S('Ordne die Wörter zu einer Frage.', ['Where', 'does', 'your', 'cat', 'sleep'], 'Where does your cat sleep?', true),
    S('Ordne die Wörter zu einer Frage.', ['How', 'often', 'do', 'you', 'feed', 'your', 'fish'], 'How often do you feed your fish?', true),
    H('Where does your hamster sleep? – In a small box.', 'Du hörst ein Gespräch. Wo schläft der Hamster?', ['in einer kleinen Box', 'im Garten', 'im Bett', 'unter dem Tisch'], 0, 'In a small box = in einer kleinen Box.'),
    H('I like her but she doesn’t like me.', 'Du hörst einen Satz. Wer mag wen?', ['Ich mag sie, aber sie mag mich nicht.', 'Sie mag mich, aber ich mag sie nicht.', 'Wir mögen uns beide.', 'Wir mögen uns beide nicht.'], 0, 'her = sie, me = mich.'),
    D('Where does she live?', ['Where does she live?'], 'Where does she live? = Wo wohnt sie?'),
    D('How many pets have you got?', ['How many pets have you got?'], 'How many pets have you got? = Wie viele Haustiere hast du?')
  ]
});
