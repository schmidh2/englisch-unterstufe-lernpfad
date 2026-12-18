{ const t = THEMEN.find(x => x.id === 'en4');
t.inhalt.push({"h":"there is / there are: Wie das Englische „es gibt“ sagt", html: `
  <p>Im Deutschen sagst du „Es gibt einen Tisch“ oder „Da steht ein Tisch“. Das Englische hat kein „es gibt“. Es nimmt dafür das Wort <b>there</b> und das Verb <b>be</b>: <i>There is a table.</i> Das ist kein Ortswort, sondern ein kleines Startwort. Danach entscheidet das <b>Nomen</b>, ob <i>is</i> oder <i>are</i> steht: <i>There is a lamp. There are two lamps.</i></p>
  <p>Ein Zimmer beschreiben (erfunden): <i>This is my room. There is a bed next to the window and there is a desk in front of the bed. There are two shelves on the wall and there is a poster of a football team. My cat sleeps under the desk. There isn’t a TV in my room, but there are lots of books.</i> Beachte, wie jeder Satz eine neue Sache einführt (<i>there is</i>) und die Lage sagt (<i>next to, in front of, on, under</i>).</p>
  <p><b>Wo steht es? Der Trick mit den Präpositionen.</b> Zeichne ein Bild mit einem Würfel und lege einen Ball <i>on</i> den Würfel, <i>under</i>, <i>next to</i>, <i>in front of</i>, <i>behind</i>, <i>between</i> zwei Würfeln. So merkst du dir die Wörter mit dem Bild, nicht mit der Übersetzung. <b>Stolpersteine:</b> (1) <i>in the wall</i> ist falsch, es heißt <i>on the wall</i>. (2) Die Frage nach Mehrzahl heißt <i>Are there any … ?</i> (3) <i>There’s</i> ist die übliche Kurzform von <i>there is</i>; bei <i>there are</i> schreibst du die Langform.</p>` });
t.pool.push(
  A('Wie sagst du „Es gibt keinen Fernseher in meinem Zimmer“?', ['There isn’t a TV in my room.', 'It hasn’t a TV in my room.', 'There don’t a TV in my room.', 'No TV is in room.'], 0, 'there isn’t + Einzahl.'),
  A('Welche Form passt: „There ___ a lot of books.“', ['are', 'is', 'am', 'does'], 0, 'a lot of books = Mehrzahl: there are.'),
  A('Wo ist der Hund? „The dog is ___ the sofa.“ (auf)', ['on', 'in', 'at', 'between'], 0, 'on = auf.'),
  A('Wo ist der Ball? „The ball is ___ the two boxes.“ (zwischen)', ['between', 'behind', 'under', 'next'], 0, 'between = zwischen.'),
  A('Wie fragst du „Gibt es ein Sofa im Zimmer?“', ['Is there a sofa in the room?', 'Are there a sofa in the room?', 'Has the room a sofa?', 'There is a sofa in the room?'], 0, 'Is there …?'),
  A('Was bedeutet „in front of“?', ['vor', 'hinter', 'neben', 'zwischen'], 0, 'in front of = vor.'),
  A('Was bedeutet „elephant“?', ['Elefant', 'Pinguin', 'Papagei', 'Affe'], 0, 'elephant = Elefant.'),
  Z('Ordne zu: Welches Ortswort passt zum Bild? (Katze und Bett)', ['auf dem Bett', 'unter dem Bett'], [['on', 0], ['under', 1], ['on top of', 0], ['below', 1]], 'on = auf, under = unter.'),
  Z('Ordne zu: Tier oder Möbel?', ['Tier', 'Möbel'], [['parrot', 0], ['sofa', 1], ['zebra', 0], ['bed', 1], ['monkey', 0], ['desk', 1]], 'parrot, zebra, monkey = Tiere.'),
  L('There ___ a lamp on my desk.', ['is', '’s'], 'a lamp = Einzahl.', 'Setze is oder are ein.'),
  L('There ___ three birds in the tree.', ['are'], 'three birds = Mehrzahl.', 'Setze is oder are ein.'),
  L('___ there any apples? – No, there aren’t.', ['are', 'Are'], 'Mehrzahl: Are there any …?', 'Setze is oder are ein.'),
  L('There ___ a pencil in my bag. (nicht)', ['isn’t', 'is not'], 'There isn’t a pencil.', 'Setze die Verneinung ein.'),
  L('The cat is ___ the bed. (unter)', ['under'], 'under = unter.', 'Setze das fehlende Wort ein.'),
  L('The picture is ___ the wall. (an)', ['on'], 'an der Wand = on the wall.', 'Setze das fehlende Wort ein.'),
  K('Klicke alle Möbelstücke an.', 'There is a *bed* and a *desk* and a *sofa* but there are two cats', 'bed, desk, sofa sind Möbel.'),
  K('Klicke alle Ortswörter an.', 'The ball is *behind* the box and the cat is *between* the chairs and the dog is *under* the table', 'behind, between, under sind Ortswörter.'),
  S('Ordne die Wörter zu einem Satz.', ['There', 'are', 'two', 'chairs', 'in', 'my', 'room'], 'There are two chairs in my room.', true),
  S('Ordne die Wörter zu einer Frage.', ['Is', 'there', 'a', 'sofa', 'in', 'your', 'room'], 'Is there a sofa in your room?', true),
  H('There isn’t a TV but there are two lamps.', 'Du hörst einen Satz. Was gibt es?', ['zwei Lampen, aber keinen Fernseher', 'einen Fernseher und zwei Lampen', 'zwei Fernseher', 'keine Lampen'], 0, 'isn’t a TV = kein Fernseher, are two lamps = zwei Lampen.'),
  H('The bag is under the desk and the ball is behind the door.', 'Du hörst einen Satz. Wo ist der Ball?', ['hinter der Tür', 'unter dem Tisch', 'vor der Tür', 'neben dem Tisch'], 0, 'behind the door = hinter der Tür.'),
  D('There is a cat under my bed.', ['There is a cat under my bed.', 'There’s a cat under my bed.'], 'There is a cat under my bed. = Unter meinem Bett ist eine Katze.'),
  D('Are there any chairs?', ['Are there any chairs?'], 'Are there any chairs? = Gibt es Stühle?')
);
t.karten.push(['sofa', 'Sofa'], ['lamp', 'Lampe'], ['zebra', 'Zebra'], ['snake', 'Schlange'], ['There isn’t a TV.', 'Es gibt keinen Fernseher.'], ['Are there any books?', 'Gibt es Bücher?'], ['on the wall', 'an der Wand'], ['The cat is under the bed.', 'Die Katze ist unter dem Bett.'], ['Where are my shoes?', 'Wo sind meine Schuhe?'], ['There’s a bird in the tree.', 'Im Baum ist ein Vogel.']);
}
