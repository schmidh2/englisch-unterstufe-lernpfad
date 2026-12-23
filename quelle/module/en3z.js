{ const t = THEMEN.find(x => x.id === 'en3');
t.inhalt.push({"h":"Mehrzahl, a / an und Befehle: Regeln mit Begründung", html: `
  <p><b>Warum a oder an?</b> <i>An</i> ist nur eine Hilfe, damit zwei Vokale nicht aufeinanderstoßen. Deshalb entscheidet der <b>Laut</b>, nicht die Schreibung: <i>an hour</i> (das h ist stumm), aber <i>a house</i> (das h wird gesprochen); <i>an umbrella</i>, aber <i>a university</i> (klingt „ju“); <i>an MP3 player</i> (klingt „em“). Auch vor einem Adjektiv zählt der Laut des nächsten Wortes: <i>a big apple</i>, <i>an old book</i>.</p>
  <p><b>Die Mehrzahl</b> ist im Englischen leicht, weil fast alle Nomen nur ein <b>-s</b> bekommen. Die Ausnahmen kommen aus der Geschichte der Sprache: <i>child – children, man – men, woman – women, foot – feet, tooth – teeth, mouse – mice, person – people</i>. Und einige Wörter sind in Einzahl und Mehrzahl gleich: <i>sheep, fish, deer</i>. Gewöhne dir an, bei jedem neuen Nomen im Heft die Mehrzahl dazuzuschreiben.</p>
  <p><b>Aufforderungen im Klassenzimmer</b> hörst du ständig: <i>Open your books. Listen to the audio. Look at the picture. Work in pairs. Don’t shout. Please be quiet. Let’s start.</i> Du verstehst sie auch, wenn du nicht jedes Wort kennst: Das Verb steht ganz vorne, und <i>please</i> macht sie freundlich. <b>Stolpersteine:</b> (1) Im Deutschen heißt es „Öffne das Buch“ oder „Öffnet das Buch“, im Englischen für beides <i>Open the book</i>. (2) <i>Don’t</i> brauchst du für Verbote (<i>Don’t run!</i>), nicht <i>not</i> allein. (3) <i>this</i> / <i>these</i> kommen in ${kap('en12')}.</p>` });
t.pool.push(
  A('Welches Wort passt: „I have ___ orange.“', ['an', 'a', 'two', 'any'], 0, 'orange beginnt mit einem Vokallaut: an orange.'),
  A('Wie heißt die Mehrzahl von „watch“?', ['watches', 'watchs', 'watchies', 'watchen'], 0, 'Nach ch kommt -es.'),
  A('Wie heißt die Mehrzahl von „man“?', ['men', 'mans', 'manes', 'mens'], 0, 'man → men.'),
  A('Wie heißt die Mehrzahl von „foot“?', ['feet', 'foots', 'feets', 'footes'], 0, 'foot → feet.'),
  A('Wie heißt die Mehrzahl von „person“ (üblich)?', ['people', 'persons', 'peoples', 'peopels'], 0, 'person → people.'),
  A('Wie sagst du „Lest den Text, bitte“?', ['Read the text, please.', 'You read the text, please.', 'Reads the text.', 'To read the text.'], 0, 'Aufforderung: Grundform.'),
  A('Wie sagst du „Schreibe nicht!“?', ['Don’t write!', 'Not write!', 'Doesn’t write!', 'No you write!'], 0, 'Don’t + Verb.'),
  A('Was bedeutet „Let’s go!“?', ['Gehen wir!', 'Lass ihn gehen!', 'Er geht.', 'Geh weg!'], 0, 'Let’s = Wir wollen …'),
  Z('Ordne zu: a oder an?', ['a', 'an'], [['book', 0], ['apple', 1], ['table', 0], ['orange', 1], ['hour', 1], ['university', 0]], 'Entscheidend ist der Laut: hour beginnt mit Vokallaut, university mit „ju“.'),
  Z('Ordne zu: Einzahl oder Mehrzahl?', ['Einzahl', 'Mehrzahl'], [['child', 0], ['children', 1], ['woman', 0], ['women', 1], ['tooth', 0], ['teeth', 1]], 'Unregelmäßige Mehrzahl.'),
  L('One box, two ___ .', ['boxes'], 'Nach x kommt -es.', 'Schreibe die Mehrzahl.'),
  L('One mouse, two ___ .', ['mice'], 'mouse → mice.', 'Schreibe die Mehrzahl.'),
  L('One story, two ___ .', ['stories'], 'Konsonant + y → ies.', 'Schreibe die Mehrzahl.'),
  L('One fish, two ___ .', ['fish'], 'fish bleibt fish.', 'Schreibe die Mehrzahl.'),
  L('___ the door, please. (Schließe)', ['close', 'Close', 'shut', 'Shut'], 'Aufforderung: Close the door.', 'Setze das fehlende Wort ein.'),
  L('Look ___ the board. (auf)', ['at'], 'look at = ansehen.', 'Setze das fehlende Wort ein.'),
  K('Klicke alle Gegenstände im Klassenzimmer an.', 'The *desk* and the *board* are in the room but the dog is in the garden with a *ruler*', 'desk, board, ruler sind Gegenstände im Klassenzimmer.'),
  K('Klicke alle Mehrzahlformen an.', 'My *friends* have two *dogs* and three *mice* and one *cat*', 'friends, dogs, mice sind Mehrzahlformen.'),
  S('Ordne die Wörter zu einem Satz.', ['Don’t', 'talk', 'in', 'class', 'please'], 'Don’t talk in class, please.', true),
  S('Ordne die Wörter zu einem Satz.', ['Listen', 'to', 'the', 'teacher'], 'Listen to the teacher.', true),
  H('Please close the door and sit down.', 'Du hörst eine Aufforderung. Was sollst du tun?', ['Tür schließen und hinsetzen', 'Tür öffnen und aufstehen', 'Fenster öffnen und gehen', 'Buch schließen und lesen'], 0, 'close = schließen, sit down = hinsetzen.'),
  H('This is an eraser. In Britain we say rubber.', 'Du hörst einen Satz. Was heißt „Radiergummi“ britisch?', ['rubber', 'eraser', 'ruler', 'pencil'], 0, 'Britisch: rubber.'),
  D('Open your books, please.', ['Open your books, please.'], 'Open your books, please. = Öffnet bitte eure Bücher.'),
  D('Let’s start!', ['Let’s start!', 'Let us start!'], 'Let’s start! = Fangen wir an!')
);
t.karten.push(['pencil', 'Bleistift'], ['bag', 'Tasche'], ['chair', 'Sessel, Stuhl'], ['window', 'Fenster'], ['door', 'Tür'], ['teacher', 'Lehrer/in'], ['two women', 'zwei Frauen'], ['two mice', 'zwei Mäuse'], ['Close the door, please.', 'Schließe bitte die Tür.'], ['Look at the board.', 'Schau auf die Tafel.']);
}
