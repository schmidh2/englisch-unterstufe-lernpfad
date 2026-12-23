{ const t = THEMEN.find(x => x.id === 'en11');
t.inhalt.push({ h: 'Fragewörter genauer: Wortstellung, Vergleich mit dem Deutschen', html: `
  <p>Im Deutschen steht nach dem Fragewort das Verb: <i>Wo wohnt sie? Was frisst deine Katze?</i> Im Englischen folgt auf das Fragewort bei fast allen Verben <b>do / does</b>, dann die Person, dann das Verb in der Grundform: <b>Where does she live? What does your cat eat?</b> Du kannst dir die Reihenfolge als Zug merken: <b>Fragewort – do/does – Person – Verb – Rest</b>. Nur wenn das Fragewort <b>selbst die Person</b> ist (<i>Who feeds the dog? What happens?</i>), kommt kein do/does dazu.</p>
  <p>Ein Brief an ein Tierheim (erfunden): <i>Dear Sir or Madam, I’d like to adopt a cat. I live in a flat in Vienna with my parents and my sister. We haven’t got any pets, but we love animals. Can you tell me how much a cat costs? What does it eat? How often do I have to go to the vet? Best wishes, Hanna.</i> Du siehst: Mit Fragewörtern kannst du viel mehr herausfinden als mit Ja-Nein-Fragen.</p>
  <p><b>Objektpronomen:</b> Wenn die Person nicht handelt, sondern etwas „erleidet“, nimmst du me, you, him, her, it, us, them: <i>My dog loves me. I love him. Give her the ball. Look at us!</i> <b>Stolpersteine:</b> (1) <i>I like she</i> ist falsch (<i>I like her</i>). (2) <i>her</i> kann „ihr, ihre“ (<i>her dog</i>) oder „sie, ihr“ (<i>I like her</i>) heißen; der Satz entscheidet. (3) Nach Ortswörtern steht das Objektpronomen: <i>behind me, next to him, for them</i>.</p>` });
t.pool.push(
  A('Wie fragst du „Wann geht er mit dem Hund spazieren?“', ['When does he walk the dog?', 'When he walks the dog?', 'When do he walk the dog?', 'When walks he the dog?'], 0, 'When + does + he + walk.'),
  A('Wie fragst du „Wer hat einen Hund?“', ['Who has got a dog?', 'Who does have a dog?', 'Who do has a dog?', 'Who is have a dog?'], 0, 'Fragt who nach dem Subjekt, kommt kein do.'),
  A('Wie fragst du „Wie viele Haustiere hast du?“', ['How many pets have you got?', 'How much pets have you?', 'How many pets you have?', 'What many pets have you?'], 0, 'How many + Mehrzahl.'),
  A('Wie heißt das Objektpronomen zu „we“?', ['us', 'we', 'our', 'ours'], 0, 'we → us.'),
  A('Wie heißt das Objektpronomen zu „I“?', ['me', 'my', 'mine', 'myself'], 0, 'I → me.'),
  A('Welches Wort passt: „The cat is hungry. Feed ___ .“', ['it', 'he', 'its', 'they'], 0, 'Objekt zu it: it.'),
  A('Welches Wort passt: „My brother is nice. I like ___ .“', ['him', 'he', 'his', 'her'], 0, 'Objekt zu he: him.'),
  Z('Ordne zu: Wie wird gefragt?', ['nach dem Ort', 'nach der Zeit', 'nach der Anzahl'], [['where', 0], ['when', 1], ['how many', 2], ['what time', 1], ['which place', 0], ['how many pets', 2]], 'where = Ort, when/what time = Zeit, how many = Anzahl.'),
  Z('Ordne zu: Pronomen-Paare.', ['Subjekt', 'Objekt'], [['she', 0], ['her', 1], ['they', 0], ['them', 1], ['we', 0], ['us', 1]], 'Subjekt: handelt; Objekt: ist betroffen.'),
  L('___ does she live? – In Linz.', ['where', 'Where'], 'Ort: Where.', 'Setze das Fragewort ein.'),
  L('___ pets have you got? – Two.', ['how many', 'How many'], 'Anzahl: How many.', 'Setze das Fragewort ein.'),
  L('___ do you walk the dog? – Twice a day.', ['how often', 'How often'], 'wie oft = how often.', 'Setze das Fragewort ein.'),
  L('Look at the dog. I like ___ . (it)', ['it'], 'it bleibt it.', 'Setze das Pronomen ein.'),
  L('My friends are here. Come with ___ . (them)', ['them'], 'Objekt zu they: them.', 'Setze das Pronomen ein.'),
  L('One pony, two ___ .', ['ponies'], 'pony → ponies.', 'Schreibe die Mehrzahl.'),
  K('Klicke alle Haustiere an.', 'I’ve got a *hamster* and a *rabbit* and my friend has a *parrot* and a big house', 'hamster, rabbit und parrot sind Haustiere.'),
  K('Klicke alle Objektpronomen an.', 'She loves *me* and he loves *her* and we love *them* and they love *us*', 'me, her, them, us.'),
  S('Ordne die Wörter zu einer Frage.', ['Where', 'does', 'your', 'dog', 'sleep'], 'Where does your dog sleep?', true),
  S('Ordne die Wörter zu einem Satz.', ['My', 'cat', 'sleeps', 'under', 'the', 'bed'], 'My cat sleeps under the bed.', true),
  H('I’ve got two hamsters. They live in a big cage.', 'Du hörst einen Satz. Wo wohnen die Hamster?', ['in einem großen Käfig', 'im Garten hinterm Haus', 'im Bett', 'in der Schule'], 0, 'big cage = großer Käfig.'),
  H('How often do you feed your cat? – Twice a day.', 'Du hörst ein Gespräch. Wie oft wird die Katze gefüttert?', ['zweimal am Tag', 'einmal am Tag', 'dreimal am Tag', 'nie'], 0, 'twice a day = zweimal am Tag.'),
  D('How often do you walk the dog?', ['How often do you walk the dog?'], 'How often do you walk the dog? = Wie oft gehst du mit dem Hund spazieren?'),
  D('Where does your rabbit sleep?', ['Where does your rabbit sleep?'], 'Where does your rabbit sleep? = Wo schläft dein Kaninchen?')
);
t.karten.push(['horse', 'Pferd'], ['goldfish', 'Goldfisch'], ['parrot', 'Papagei'], ['feed', 'füttern'], ['walk the dog', 'mit dem Hund spazieren gehen'], ['cage', 'Käfig'], ['twice a day', 'zweimal am Tag'], ['How many pets have you got?', 'Wie viele Haustiere hast du?'], ['Who feeds the cat?', 'Wer füttert die Katze?'], ['vet', 'Tierarzt, Tierärztin']);
}
