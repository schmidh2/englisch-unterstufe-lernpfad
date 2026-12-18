{ const t = THEMEN.find(x => x.id === 'en12');
t.inhalt.push({ h: 'Zahlen, Preise und „this / that“ genauer erklärt', html: `
  <p><b>Warum „and“ nach hundert?</b> Im britischen Englisch trennst du Hunderter und den Rest mit <i>and</i>: <i>three hundred and twelve</i> (312). Bei „glatten“ Zahlen (300, 2000) entfällt es. Und weil <b>hundred</b> und <b>thousand</b> wie Maßwörter funktionieren, bleiben sie in der Einzahl: <i>two hundred, five thousand</i>. (Aber <i>hundreds of people</i> = „Hunderte von Leuten“.)</p>
  <p><b>Preise:</b> Beim Pfund gibt es kein „Komma“ wie bei Euro: £3.50 liest du <i>three pounds fifty</i>. Kleine Beträge heißen <i>pence</i>, in der Umgangssprache <i>p</i>: <i>forty p</i>. Wenn du in einem Geschäft in London etwas kaufst, hörst du: <i>That’s six pounds twenty, please.</i> Du antwortest: <i>Here you are.</i> Und die Verkäuferin sagt: <i>Thank you. Have a nice day!</i></p>
  <p><b>Dialog in einem Sportgeschäft (erfunden):</b> <i>– Can I help you? – Yes, please. I’m looking for trainers. – These are very popular. – How much are they? – They’re thirty-five pounds. – And those over there? – Those are forty-nine pounds ninety-nine. – I’ll take these. Thank you.</i> Achte auf <i>these</i> (hier, in der Hand) und <i>those</i> (dort drüben).</p>
  <p><b>Stolpersteine:</b> (1) <i>This / that</i> sind Einzahl, <i>these / those</i> Mehrzahl. (2) Bei den Preisen steht <i>is</i> bei einem Gegenstand (<i>How much is the bag?</i>) und <i>are</i> bei Mehrzahl (<i>How much are the socks?</i>). (3) „Wie viel“ ist <i>how much</i> bei Preisen und nicht zählbaren Dingen, „wie viele“ ist <i>how many</i>.</p>` });
t.pool.push(
  A('Wie sagst du „312“?', ['three hundred and twelve', 'three hundreds twelve', 'three hundred twelfty', 'three and hundred twelve'], 0, 'Hunderter in der Einzahl, and, Rest.'),
  A('Wie sagst du „£3.50“?', ['three pounds fifty', 'three point fifty', 'three pound fifteen', 'thirty fifty pounds'], 0, 'Pfund und Pence.'),
  A('Wie sagst du „45p“?', ['forty-five pence', 'fourteen-five pence', 'forty-five pounds', 'five and forty pence'], 0, 'pence = Pence.'),
  A('Wie sagst du „Ich nehme diese hier“ (Mehrzahl)?', ['I’ll take these.', 'I’ll take this.', 'I take those.', 'I’ll take those one.'], 0, 'these = diese hier.'),
  A('Welches Wort passt: „How ___ are the apples?“ (Preis)', ['much', 'many', 'long', 'old'], 0, 'Preis → how much.'),
  A('Welches Wort passt: „How ___ apples are there?“ (Anzahl)', ['many', 'much', 'long', 'old'], 0, 'Anzahl → how many.'),
  A('Wie sagst du „Es ist zu teuer“?', ['It’s too expensive.', 'It’s too much cheap.', 'It’s very much.', 'It costs too.'], 0, 'too expensive.'),
  Z('Ordne zu: this / these oder that / those?', ['this / these (nah)', 'that / those (weit)'], [['This bag here', 0], ['That bag over there', 1], ['These shoes here', 0], ['Those shoes over there', 1]], 'nah = this/these; weit = that/those.'),
  Z('Ordne zu: Betrag in Pfund oder in Pence?', ['pounds', 'pence'], [['£5', 0], ['50p', 1], ['£12', 0], ['20p', 1], ['£3.99', 0], ['99p', 1]], '£ = pounds, p = pence.'),
  L('How much ___ this book? – Seven pounds.', ['is'], 'Einzahl: is.', 'Setze is oder are ein.'),
  L('How much ___ these socks? – Four pounds.', ['are'], 'Mehrzahl: are.', 'Setze is oder are ein.'),
  L('Look at ___ man over there! (that)', ['that'], 'Einzahl, weit: that.', 'Setze das Wort ein.'),
  L('I like ___ shoes here. (diese)', ['these'], 'Mehrzahl, nah: these.', 'Setze das Wort ein.'),
  L('£1.20 = one pound ___', ['twenty'], 'one pound twenty.', 'Setze das fehlende Wort ein.'),
  L('300 = three ___ ', ['hundred'], 'three hundred.', 'Setze das fehlende Wort ein.'),
  K('Klicke alle Zahlwörter an, die über 100 liegen.', 'I have *thousand* ideas and ten friends and *hundred* books but only two cats', 'hundred und thousand sind Zahlwörter über 100 (Beispielsatz).'),
  K('Klicke alle Wörter an, die beim Einkaufen vorkommen.', 'It costs *five* *pounds* and it is *cheap* but that one is *expensive*', 'pounds, cheap, expensive gehören zum Einkaufen.'),
  S('Ordne die Wörter zu einem Satz.', ['I’m', 'looking', 'for', 'a', 'blue', 'jumper'], 'I’m looking for a blue jumper.', true),
  S('Ordne die Wörter zu einer Frage.', ['How', 'much', 'is', 'that', 'bag'], 'How much is that bag?', true),
  H('That’s six pounds twenty, please. – Here you are.', 'Du hörst ein Gespräch an der Kasse. Wie viel kostet es?', ['6,20 Pfund', '16,20 Pfund', '6,02 Pfund', '60,20 Pfund'], 0, 'six pounds twenty = £6.20.'),
  H('These jeans are thirty pounds and those are forty.', 'Du hörst einen Satz. Welche Jeans kosten 30 Pfund?', ['diese hier', 'die dort', 'beide', 'keine'], 0, 'These = diese hier.'),
  D('I’m looking for a jumper.', ['I’m looking for a jumper.', 'I am looking for a jumper.'], 'I’m looking for a jumper. = Ich suche einen Pullover.'),
  D('How much are these shoes?', ['How much are these shoes?'], 'How much are these shoes? = Wie viel kosten diese Schuhe?')
);
t.karten.push(['a pound', 'ein Pfund'], ['pence', 'Pence'], ['cheap', 'billig'], ['expensive', 'teuer'], ['shop', 'Geschäft'], ['price', 'Preis'], ['Here you are.', 'Bitte sehr.'], ['Have a nice day!', 'Schönen Tag noch!'], ['hundreds of people', 'Hunderte von Leuten'], ['five thousand', 'fünftausend']);
}
