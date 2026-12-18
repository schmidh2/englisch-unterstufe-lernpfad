/* ==========================================================================
   TEIL 1: DATEN (ohne Browser-Zugriff, wird von bauen.mjs auch in Node geprüft)
   Lehrplanpunkte, Themenstruktur, Kurzschreibweisen für Aufgaben, Verben.
   ========================================================================== */

/* Lehrplan: Verordnung über die Lehrpläne der allgemeinbildenden höheren Schulen (BGBl. Nr. 88/1985 idF BGBl. II Nr. 323/2026, RIS-Fassung vom 17.12.2026),
   Anlage A, Pflichtgegenstand „Erste Lebende Fremdsprache“, 1. bis 4. Klasse, Kompetenzbeschreibungen. Kurzfassung der Kann-Beschreibungen (sinngemäß).
   Schlüssel: Buchstabe = Kompetenzbereich (H Hören, L Lesen, G an Gesprächen teilnehmen, Z zusammenhängend sprechen, S Schreiben),
   Zahl = Klasse (Lernjahr), Kleinbuchstabe = Spiegelstrich. M, K, LS = übergreifende Vorgaben aus der Bildungs- und Lehraufgabe und den didaktischen Grundsätzen. */
const LP_NIVEAU = { 1: 'A1/A2', 2: 'A2', 3: 'A2+', 4: 'A2+ mit ausgewählten Deskriptoren aus B1' };
const LEHRPLAN = {
  H1a: ['Hören', 1, 'In kurzen Dialogen oder Monologen einfache Fragen und Sätze verstehen, die sich auf mich selbst und mein Umfeld beziehen (wenn sehr langsam, klar und deutlich gesprochen wird).'],
  H1b: ['Hören', 1, 'Einfache alltägliche Kommunikation im Unterricht verstehen.'],
  L1a: ['Lesen', 1, 'Einfache Arbeitsanweisungen und Mitteilungen verstehen.'],
  L1b: ['Lesen', 1, 'Sehr einfache Texte über vertraute Themen verstehen.'],
  G1a: ['An Gesprächen teilnehmen', 1, 'An Gesprächen zu alltäglichen und persönlichen Themen teilnehmen und mich mit Hilfe des Gesprächspartners auf einfache Art verständigen.'],
  G1b: ['An Gesprächen teilnehmen', 1, 'Einfache Fragen stellen und beantworten.'],
  Z1: ['Zusammenhängend sprechen', 1, 'In einfachen Sätzen über vertraute Themen sprechen (Familie, Freunde, Tagesablauf, Hobbys, Schule).'],
  S1a: ['Schreiben', 1, 'Über mich selbst und vertraute Themen (Familie, Freunde, Tagesablauf, Hobbys, Schule) in einfachen Sätzen schreiben.'],
  S1b: ['Schreiben', 1, 'Informationen in geschriebener Form weitergeben (persönliche Mitteilungen).'],
  H2a: ['Hören', 2, 'Anweisungen, Fragen und Auskünfte verstehen (wenn langsam, klar und deutlich gesprochen wird).'],
  H2b: ['Hören', 2, 'Kurze einfache Gespräche und Texte über vertraute Themen verstehen.'],
  L2a: ['Lesen', 2, 'Kurze einfache Geschichten, Briefe, E-Mails oder bebilderte Sachtexte verstehen.'],
  L2b: ['Lesen', 2, 'Kurzen vertrauten Alltagstexten wichtige Informationen entnehmen.'],
  G2a: ['An Gesprächen teilnehmen', 2, 'Kurze Gespräche über vertraute Themen führen.'],
  G2b: ['An Gesprächen teilnehmen', 2, 'In Alltagssituationen einfache Informationen geben, Fragen stellen und Vereinbarungen treffen.'],
  Z2: ['Zusammenhängend sprechen', 2, 'Über vertraute Themen (Dinge, Orte, Personen) sprechen und dabei Gefühle, Vorlieben, Stärken und Meinungen auf einfache Weise ausdrücken.'],
  S2a: ['Schreiben', 2, 'Aspekte des persönlichen Lebensumfeldes beschreiben (Personen, Orte, Pläne, Wünsche).'],
  S2b: ['Schreiben', 2, 'Die eigene Meinung ausdrücken und begründen.'],
  S2c: ['Schreiben', 2, 'Einfache Geschichten und Gebrauchstexte (E-Mails, Mitteilungen) schreiben und dabei auch über vergangene und zukünftige Ereignisse berichten.'],
  H3: ['Hören', 3, 'Einfache Gespräche, Erzählungen und kurze Medienbeiträge verstehen.'],
  L3a: ['Lesen', 3, 'Einfache und konkrete Artikel, altersadäquate Kinder- und Jugendbücher, Geschichten und Sachtexte sowie persönliche Texte verstehen.'],
  L3b: ['Lesen', 3, 'In einfachen Texten Wünsche und Gefühle verstehen.'],
  G3a: ['An Gesprächen teilnehmen', 3, 'Ein Gespräch beginnen, weiterführen und beenden.'],
  G3b: ['An Gesprächen teilnehmen', 3, 'Vereinbarungen treffen, Ratschläge erbitten und geben, einfache Begründungen, Meinungen und Gefühle ausdrücken und darauf reagieren.'],
  Z3: ['Zusammenhängend sprechen', 3, 'Über vertraute Themenbereiche erzählen und einfache (Buch-)Präsentationen halten.'],
  S3a: ['Schreiben', 3, 'Kurze zusammenhängende Texte über den Alltag im eigenen Umfeld und von Jugendlichen in verschiedenen Ländern schreiben.'],
  S3b: ['Schreiben', 3, 'Kurze Beschreibungen von Ereignissen, vergangenen und zukünftigen Handlungen und Erfahrungen verfassen und Meinungen und Gefühle ausdrücken.'],
  S3c: ['Schreiben', 3, 'Kurz über Eindrücke und Meinungen zu altersadäquaten Geschichten und Jugendliteratur schreiben.'],
  H4: ['Hören', 4, 'Gespräche, kurze Erzählungen, Präsentationen, Filme und kurze Medienbeiträge über vertraute Themen verstehen.'],
  L4a: ['Lesen', 4, 'Einfache, klar strukturierte Jugend- oder Sachliteratur lesen und Einstellungen der handelnden Personen oder Autoren erkennen.'],
  L4b: ['Lesen', 4, 'Einfache altersadäquate Texte verstehen und spezifische Informationen entnehmen.'],
  G4a: ['An Gesprächen teilnehmen', 4, 'Mich in Routinesituationen verständigen (Zustimmung oder Ablehnung ausdrücken, Vorschläge machen, über Pläne reden, Rat erbitten und geben, begründen, Meinung und Vermutungen formulieren).'],
  Z4a: ['Zusammenhängend sprechen', 4, 'Über (Alltags-)Ereignisse und vergangene sowie zukünftige Aktivitäten berichten und dabei Meinungen und Gefühle ausdrücken.'],
  Z4b: ['Zusammenhängend sprechen', 4, 'Einfache Präsentationen zu vertrauten Themen, Büchern, Filmen oder Themen von persönlichem Interesse halten.'],
  S4a: ['Schreiben', 4, 'Unkomplizierte, strukturierte Texte (Postings, E-Mails, Erfahrungsberichte) zu vertrauten Themen schreiben.'],
  S4b: ['Schreiben', 4, 'In einfacher Sprache Meinungen ausdrücken, Gefühle beschreiben und einfache Vermutungen anstellen.'],
  S4c: ['Schreiben', 4, 'Für Ansichten, Pläne oder Handlungen einfache Begründungen oder Erklärungen geben und Ideen präsentieren.'],
  M: ['Sprachliche Mittel', 0, 'Wortschatz und Grammatik in Phrasen und Sätzen, funktional und im Zusammenhang erarbeiten (sprachliche Mittel sind die Basis aller Kompetenzbereiche, kein eigener Bereich).'],
  K: ['Kultur und Gesellschaft', 0, 'Inter- und transkulturelle Aspekte altersadäquat erarbeiten (zentrales fachliches Konzept „Kultur und Gesellschaft“).'],
  LS: ['Lernstrategien', 0, 'Lernstrategien und Lerntechniken für das selbstständige Weiterlernen aufbauen (Bildungs- und Lehraufgabe).']
};

/* Lernjahre (Klassen) der Unterstufe. Ausgearbeitet: 1. und 2. Lernjahr (More! 1 und 2). */
const LERNJAHRE = {
  1: { titel: '1. Lernjahr · 1. Klasse', niveau: 'Niveau A1/A2', frage: 'Sich vorstellen, Zahlen, Klassenzimmer, Familie, Gefühle, Tagesablauf, Essen, Kleidung, Haustiere, Einkaufen, Uhrzeit, Datum, Gestern und Pläne.' },
  2: { titel: '2. Lernjahr · 2. Klasse', niveau: 'Niveau A2', frage: 'Wiederholen, vergleichen, Ratschläge, Wege, Pläne, Present Perfect, Wetter und Tierpflege.' },
  3: { titel: '3. Lernjahr · 3. Klasse', niveau: 'Niveau A2+', frage: 'Erzählen, Bedingungen, Relativsätze, Present Perfect mit for und since, Erfindungen, Rechte, Passiv und Entscheidungen.' },
  4: { titel: '4. Lernjahr · 4. Klasse', niveau: 'Niveau A2+ mit B1-Deskriptoren', frage: 'Berichten (Past Perfect, indirekte Rede), Vermutungen, Bedingungen, Berufe, Bücher und Zukunft.' }
};
/* T(id, nr, Lernjahr, Titel, Kurztext, Voraussetzungen, Lehrplanpunkte) */
const T = (id, nr, jahr, titel, kurz, voraus, lp) => ({ id, nr, jahr, titel, kurz, voraus: voraus || [], lp: lp || [], more: '' });
const THEMEN = [
  /* 1. Lernjahr: Reihenfolge und Themen nach dem Inhaltsverzeichnis von „More!“ 1 (Units 1 bis 15), eigene Titel und eigene Texte */
  T('en0', 0, 1, 'Sounds and letters: Alphabet und Aussprache', 'Das englische Alphabet, Buchstabieren und die wichtigsten Aussprache-Regeln. Englisch wird nicht so gesprochen, wie es geschrieben wird.', [], ['H1a', 'H1b', 'G1a', 'M', 'LS']),
  T('en1', 1, 1, 'Hello! I am … : sich vorstellen mit be', 'Begrüßen, verabschieden, den Namen und die Herkunft sagen: I am, you are, he is, die Kurzformen und Fragen mit be.', ['en0'], ['H1a', 'G1a', 'G1b', 'Z1', 'S1a', 'S1b', 'M']),
  T('en2', 2, 1, 'Numbers and age: Zahlen und Alter', 'Zahlen von 0 bis 100, das Alter (I am 12, nicht „I have 12“), Telefonnummern und einfache Rechnungen.', ['en1'], ['H1a', 'G1a', 'G1b', 'Z1', 'S1a', 'M']),
  T('en3', 3, 1, 'In my classroom: a / an, Plural, Aufforderungen', 'Dinge im Klassenzimmer benennen: a und an, die Mehrzahl (books, boxes, children) und Befehle wie „Open your book.“', ['en1'], ['H1b', 'L1a', 'G1b', 'S1a', 'M']),
  T('en4', 4, 1, 'Where is it? there is, there are, Ortswörter', 'Sagen, was wo ist: there is, there are und in, on, under, next to, behind, in front of, between.', ['en3'], ['H1a', 'L1b', 'G1b', 'Z1', 'S1a', 'M']),
  T('en5', 5, 1, 'My family: have got und my / your / his', 'Die Familie und Personen beschreiben: have got / has got, my, your, his, her, our, their und das Genitiv-s (Tom’s sister).', ['en1', 'en2'], ['H1a', 'L1b', 'G1b', 'Z1', 'S1a', 'M']),
  T('en6', 6, 1, 'How do you feel? Gefühle, Wochentage, be verneint', 'Sagen, wie es dir geht: I’m happy, I’m not tired, Are you hungry? Dazu Wochentage und Tageszeiten.', ['en1'], ['H1a', 'L1b', 'G1a', 'G1b', 'Z1', 'S1a', 'M']),
  T('en7', 7, 1, 'I can …: can, can’t und Hobbys', 'Sagen, was du kannst (can, can’t), Hobbys und Sportarten (play, do, go) und Fragen mit can.', ['en1', 'en5'], ['H1a', 'L1b', 'G1a', 'G1b', 'Z1', 'S1a', 'M']),
  T('en8', 8, 1, 'My day: Present Simple', 'Den Tagesablauf erzählen: das Present Simple (I get up, he gets up), die -s-Regeln und a lot of.', ['en1', 'en2'], ['H1a', 'L1b', 'G1a', 'Z1', 'S1a', 'M']),
  T('en9', 9, 1, 'Food and drink: Essen, Verneinung, always / never', 'Essen und Trinken, I don’t like …, a / an / some und Häufigkeitswörter (always, usually, often, sometimes, never).', ['en8'], ['H1a', 'L1b', 'G1a', 'G1b', 'Z1', 'S1a', 'M']),
  T('en10', 10, 1, 'Clothes and colours: Fragen im Present Simple', 'Farben und Kleidung, Fragen mit do / does, Kurzantworten und Eigenschaftswörter vor dem Nomen.', ['en9'], ['H1b', 'L1b', 'G1a', 'G1b', 'Z1', 'S1a', 'M']),
  T('en11', 11, 1, 'Pets and questions: Fragewörter, him / her, Possessiv-s', 'Fragewörter (what, where, how often), Objektpronomen (me, him, her, them) und Haustiere beschreiben.', ['en10', 'en5'], ['H1a', 'H1b', 'L1b', 'G1a', 'G1b', 'S1a', 'S1b', 'M']),
  T('en12', 12, 1, 'In a shop: Zahlen bis 1000, Preise, this / that', 'Einkaufen: Preise (pounds, pence), this, that, these, those und „How much is / are …?“', ['en2', 'en3'], ['H1a', 'L1b', 'G1a', 'G1b', 'M']),
  T('en13', 13, 1, 'What’s the time? Uhrzeit und Present Progressive', 'Die Uhrzeit und was gerade passiert: am / is / are + -ing, die Schreibung der -ing-Form und der Unterschied zum Present Simple.', ['en8', 'en7'], ['H1a', 'L1b', 'G1b', 'Z1', 'S1a', 'M']),
  T('en14', 14, 1, 'Dates and birthdays: Datum, Ordnungszahlen, was / were', 'Monate, das Datum (the 5th of May), on / in / at bei Zeitangaben und die Vergangenheit von be: was und were.', ['en2', 'en6'], ['H1a', 'L1b', 'G1a', 'G1b', 'S1b', 'M', 'K']),
  T('en15', 15, 1, 'Yesterday: Past Simple (regelmäßige Verben)', 'Von gestern erzählen: played, watched, studied, und die Wörter and, but, because.', ['en14'], ['H1a', 'L1b', 'Z1', 'S1a', 'S2c', 'M']),
  T('en16', 16, 1, 'Irregular verbs: unregelmäßige Verben, didn’t', 'went, saw, ate …: die wichtigsten unregelmäßigen Verben, Verneinung mit didn’t und Fragen mit did.', ['en15'], ['H1a', 'L1b', 'Z1', 'S1a', 'S2c', 'M']),
  T('en17', 17, 1, 'Plans: going to', 'Über Pläne sprechen: I’m going to …, Fragen und Verneinung, und Zeitangaben wie tomorrow und next week.', ['en16', 'en13'], ['H1a', 'L1b', 'G1b', 'Z1', 'S1b', 'S2c', 'M']),
  /* 2. bis 4. Lernjahr: nur vorbereitet. Titel und Reihenfolge nach dem Inhaltsverzeichnis von „More!“ 2, 3 und 4 (Units); Kapitel folgen später */
  T('j2u1', 0, 2, "Unit 1: First day back at school", "Schulfächer; Present Simple und Past Simple wiederholen.", [], []),
  T('j2u2', 0, 2, "Unit 2: How embarrassing!", "Peinliche Geschichten erzählen: Past Simple verneint und Fragen, why und because.", [], []),
  T('j2u3', 0, 2, "Unit 3: Halloween", "Ratschläge geben: should und shouldn’t.", [], []),
  T('j2u4', 0, 2, "Unit 4: What an animal!", "Tiere vergleichen: Steigerung der Adjektive, as … as.", [], []),
  T('j2u5', 0, 2, "Unit 5: Where’s the supermarket?", "Den Weg beschreiben: Gebäude und Richtungen.", [], []),
  T('j2u6', 0, 2, "Unit 6: Time for adventure", "Regeln und Pflichten: have to, don’t have to.", [], []),
  T('j2u7', 0, 2, "Unit 7: Plans for the weekend", "Pläne und Möglichkeiten: going to verneint, might.", [], []),
  T('j2u8', 0, 2, "Unit 8: Out of this world", "Eine Geschichte erzählen: Past Simple und Zeitangaben der Vergangenheit.", [], []),
  T('j2u9', 0, 2, "Unit 9: Eating out", "Im Restaurant: some und any, one und ones.", [], []),
  T('j2u10', 0, 2, "Unit 10: Who’s in your family?", "Familie und Regeln: like + -ing, must und mustn’t.", [], []),
  T('j2u11', 0, 2, "Unit 11: Homes", "Wohnen und Besitz: whose, besitzanzeigende Fürwörter, Possessiv-s.", [], []),
  T('j2u12', 0, 2, "Unit 12: Feeling bad and feeling better", "Beschwerden: das Present Perfect und die Past Participles.", [], []),
  T('j2u13', 0, 2, "Unit 13: Rain and sun", "Wetter: das will-Futur und Adverbien der Art und Weise.", [], []),
  T('j2u14', 0, 2, "Unit 14: Move and keep fit!", "Sport: Present Perfect mit already, yet, ever, never.", [], []),
  T('j2u15', 0, 2, "Unit 15: Caring for animals", "Haustiere pflegen: So do I / Neither do I.", [], []),
  T('j3u1', 0, 3, "Unit 1: Music makes the world go round", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u2', 0, 3, "Unit 2: Would you believe it?", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u3', 0, 3, "Unit 3: What an adventure!", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u4', 0, 3, "Unit 4: Wild and dangerous?", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u5', 0, 3, "Unit 5: Superstitions", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u6', 0, 3, "Unit 6: We love London!", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u7', 0, 3, "Unit 7: Friends forever", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u8', 0, 3, "Unit 8: Inventors and inventions", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u9', 0, 3, "Unit 9: My world", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u10', 0, 3, "Unit 10: Know your rights!", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u11', 0, 3, "Unit 11: The Golden State", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u12', 0, 3, "Unit 12: Natural disasters", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u13', 0, 3, "Unit 13: Difficult decisions", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j3u14', 0, 3, "Unit 14: Into the wild", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u1', 0, 4, "Unit 1: The Emerald Isle", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u2', 0, 4, "Unit 2: Cybercrime on the rise", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u3', 0, 4, "Unit 3: The Big Apple", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u4', 0, 4, "Unit 4: The world of work", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u5', 0, 4, "Unit 5: Food for thought", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u6', 0, 4, "Unit 6: Kids rule!", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u7', 0, 4, "Unit 7: Adventures in Australia", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u8', 0, 4, "Unit 8: What I like", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u9', 0, 4, "Unit 9: More than looks", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u10', 0, 4, "Unit 10: A better and fairer future", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u11', 0, 4, "Unit 11: Read all about it", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u12', 0, 4, "Unit 12: The Great Unknown", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u13', 0, 4, "Unit 13: Summer is coming!", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], []),
  T('j4u14', 0, 4, "Unit 14: Animals have rights too!", 'Schwerpunkte folgen, sobald das Kapitel ausgearbeitet ist.', [], [])
];
/* Hinweis auf die passende Stelle im Buch „More!“ (Unit und Seite). Quelle: Inhaltsverzeichnis aus den Probe-PDFs des Verlags Helbling (siehe CLAUDE.md). Nur Gliederung, keine Buchtexte. */
const MORE = { en0: 'Unit 1, S. 8–15', en1: 'Unit 1, 2 und 4', en2: 'Unit 1 und Unit 10', en3: 'Unit 1, S. 8–15', en4: 'Unit 2, S. 16–21', en5: 'Unit 3 und 5 (und 9)', en6: 'Unit 4, S. 30–37',
  en7: 'Unit 5, S. 38–45', en8: 'Unit 6, S. 46–51', en9: 'Unit 7, S. 52–59', en10: 'Unit 8, S. 60–65', en11: 'Unit 9, S. 66–75', en12: 'Unit 10, S. 76–81', en13: 'Unit 11, S. 82–91',
  en14: 'Unit 12, S. 92–99', en15: 'Unit 13, S. 100–109', en16: 'Unit 14, S. 110–117', en17: 'Unit 15, S. 118–121',
  j2u1: 'Band 2, Unit 1, S. 8–15', j2u2: 'Band 2, Unit 2, S. 16–23', j2u3: 'Band 2, Unit 3, S. 24–31', j2u4: 'Band 2, Unit 4, S. 32–39', j2u5: 'Band 2, Unit 5, S. 40–47', j2u6: 'Band 2, Unit 6, S. 48–53', j2u7: 'Band 2, Unit 7, S. 54–61', j2u8: 'Band 2, Unit 8, S. 62–67', j2u9: 'Band 2, Unit 9, S. 68–77', j2u10: 'Band 2, Unit 10, S. 78–83', j2u11: 'Band 2, Unit 11, S. 84–91', j2u12: 'Band 2, Unit 12, S. 92–99', j2u13: 'Band 2, Unit 13, S. 100–107', j2u14: 'Band 2, Unit 14, S. 108–115', j2u15: 'Band 2, Unit 15, S. 116–121', j3u1: 'Band 3, Unit 1', j3u2: 'Band 3, Unit 2', j3u3: 'Band 3, Unit 3', j3u4: 'Band 3, Unit 4', j3u5: 'Band 3, Unit 5, S. 42–49', j3u6: 'Band 3, Unit 6, S. 50–57', j3u7: 'Band 3, Unit 7, S. 58–65', j3u8: 'Band 3, Unit 8, S. 66–73', j3u9: 'Band 3, Unit 9, S. 74–83', j3u10: 'Band 3, Unit 10, S. 84–91', j3u11: 'Band 3, Unit 11, S. 92–99', j3u12: 'Band 3, Unit 12, S. 100–107', j3u13: 'Band 3, Unit 13, S. 108–115', j3u14: 'Band 3, Unit 14, S. 116–123', j4u1: 'Band 4, Unit 1, S. 8–15', j4u2: 'Band 4, Unit 2, S. 16–23', j4u3: 'Band 4, Unit 3, S. 24–31', j4u4: 'Band 4, Unit 4, S. 32–39', j4u5: 'Band 4, Unit 5, S. 40–47', j4u6: 'Band 4, Unit 6, S. 48–55', j4u7: 'Band 4, Unit 7, S. 56–63', j4u8: 'Band 4, Unit 8, S. 64–71', j4u9: 'Band 4, Unit 9, S. 72–79', j4u10: 'Band 4, Unit 10, S. 80–89', j4u11: 'Band 4, Unit 11, S. 90–99', j4u12: 'Band 4, Unit 12, S. 100–109', j4u13: 'Band 4, Unit 13, S. 110–117', j4u14: 'Band 4, Unit 14, S. 118–123', j3u1: 'Band 3, Unit 1, S. 8–15', j3u2: 'Band 3, Unit 2, S. 16–23', j3u3: 'Band 3, Unit 3, S. 24–33', j3u4: 'Band 3, Unit 4, S. 34–41', j3u5: 'Band 3, Unit 5, S. 42–49', j3u6: 'Band 3, Unit 6, S. 50–57', j3u7: 'Band 3, Unit 7, S. 58–65', j3u8: 'Band 3, Unit 8, S. 66–73', j3u9: 'Band 3, Unit 9, S. 74–83', j3u10: 'Band 3, Unit 10, S. 84–91', j3u11: 'Band 3, Unit 11, S. 92–99', j3u12: 'Band 3, Unit 12, S. 100–107', j3u13: 'Band 3, Unit 13, S. 108–115', j3u14: 'Band 3, Unit 14, S. 116–123', j4u1: 'Band 4, Unit 1, S. 8–15', j4u2: 'Band 4, Unit 2, S. 16–23', j4u3: 'Band 4, Unit 3, S. 24–31', j4u4: 'Band 4, Unit 4, S. 32–39', j4u5: 'Band 4, Unit 5, S. 40–47', j4u6: 'Band 4, Unit 6, S. 48–55', j4u7: 'Band 4, Unit 7, S. 56–63', j4u8: 'Band 4, Unit 8, S. 64–71', j4u9: 'Band 4, Unit 9, S. 72–79', j4u10: 'Band 4, Unit 10, S. 80–89', j4u11: 'Band 4, Unit 11, S. 90–99', j4u12: 'Band 4, Unit 12, S. 100–109', j4u13: 'Band 4, Unit 13, S. 110–117', j4u14: 'Band 4, Unit 14, S. 118–123' };
THEMEN.forEach((t, i) => { t.nr = i; t.more = MORE[t.id] || ''; });
const BY = Object.fromEntries(THEMEN.map(t => [t.id, t]));
const verfuegbar = t => !!(t && t.pool && t.pool.length);

/* Kurzschreibweisen für Aufgaben ------------------------------------------ */
/* A = Auswahl (opt[ok] ist richtig), L = Lücke (Eingabe), Z = Zuordnen, K = Wörter anklicken, S = Sortieren.
   H = Hören und wählen (Englisch wird vorgelesen), D = Diktat (hören und tippen).                              */
const A = (frage, opt, ok, erkl) => ({ t: 'auswahl', frage, opt, ok, erkl });
const L = (satz, ok, erkl, frage, cs) => ({ t: 'luecke', frage: frage || 'Ergänze die Lücke.', satz, ok: [].concat(ok), erkl, cs });
/* LX = Lücke mit genau dieser Schreibweise (Kurzform und Langform zählen nicht als gleich), z. B. „Schreibe die Kurzform“ */
const LX = (satz, ok, erkl, frage) => Object.assign(L(satz, ok, erkl, frage), { exakt: true });
const Z = (frage, kat, items, erkl) => ({ t: 'zuordnen', frage, kat, items, erkl });
/* Wörter durch Leerzeichen getrennt; richtige Wörter mit *Sternen* markieren (ohne Satzzeichen im markierten Wort) */
const K = (frage, satz, erkl) => ({ t: 'anklicken', frage, erkl,
  items: satz.split(' ').map(w => w[0] === '*' ? { x: w.slice(1, -1), ok: true } : { x: w, ok: false }) });
/* Teile in der richtigen Reihenfolge; inline = Teile nebeneinander (Wörter), sonst untereinander */
const S = (frage, items, erkl, inline) => ({ t: 'sortieren', frage, items, erkl, inline: inline !== false });
/* B = Bild-Quiz: ein großes Emoji als „Bild“ (Emojis sind Teil des Geräts, keine Bilddatei). Optionen wie bei A. */
const B = (emoji, frage, opt, ok, erkl) => Object.assign(A(frage, opt, ok, erkl), { emoji });
/* W = Wahr oder falsch: ein englischer Satz (zeige) wird eingeblendet, Antwort True / False (feste Reihenfolge). */
const W = (satz, wahr, erkl, frage) => Object.assign(A(frage || 'True or false? Stimmt das?', ['True', 'False'], wahr ? 0 : 1, erkl), { zeige: satz, fix: true });
/* P = Paare verbinden: Tippe ein englisches Wort und dann die passende Bedeutung. items = [[englisch, deutsch], …] (4 bis 6 Paare, alle verschieden) */
const P = (frage, items, erkl) => ({ t: 'paare', frage: frage || 'Match the pairs. Verbinde die passenden Paare.', items, erkl: erkl || 'Alle Paare gehören zusammen.' });
/* ergaenze(id, aufgaben): hängt Aufgaben an den Vorrat eines Kapitels (für die Spiel-Pakete) */
const ergaenze = (id, aufgaben) => { const t = BY[id]; if (!t || !t.pool) throw new Error('ergaenze: Kapitel ' + id + ' nicht gefunden'); t.pool.push(...aufgaben); };
/* H: Englisch wird vorgelesen (audio), du wählst die richtige Antwort. */
const H = (audio, frage, opt, ok, erkl) => Object.assign(A(frage, opt, ok, erkl), { audio });
/* D: Diktat. Du hörst das Englische (audio) und tippst es. ok = Schreibweise(n), die gelten. */
const D = (audio, ok, erkl, frage) => Object.assign(L('___', ok || audio, erkl, frage || 'Hör zu und schreibe, was du hörst.', false), { audio, diktat: true });

/* Hilfen für die Kapiteltexte (HTML-Text) -------------------------------------- */
const E = t => `<span lang="en-GB" class="en">${t}</span>`;
/* Englisches Wort mit Lautsprecher-Knopf (liest lokal am Gerät vor) */
const V = (t, sprechen) => `<span lang="en-GB" class="en">${t}</span><button type="button" class="spk" data-sp="${(sprechen || t).replace(/"/g, '&quot;')}" aria-label="Vorlesen: ${t.replace(/"/g, '&quot;')}">🔊</button>`;
const tab = (kopf, zeilen) => `<div class="tablewrap"><table class="reg"><tr>${kopf.map(k => `<th>${k}</th>`).join('')}</tr>${zeilen.map(z => `<tr>${z.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
const ul = liste => `<ul>${liste.map(x => `<li>${x}</li>`).join('')}</ul>`;

/* Personen für die Verbformen */
const PERSONEN = ['I', 'you', 'he / she / it', 'we', 'you (Mehrzahl)', 'they'];
const PERS_KURZ = ['I', 'you', 'he', 'we', 'you', 'they'];
const PERS_DE = ['ich', 'du', 'er / sie / es', 'wir', 'ihr', 'sie'];
const PRON_EN = ['I', 'You', 'He', 'We', 'You', 'They'];

/* Verbtabellen. Felder: inf, de (Bedeutung), typ, zeit, ab (erstes Kapitel), formen (je Person; bei unregelmäßigen Verben: Simple Past und Past Participle),
   bsp (je Form ein Beispielsatz), hl (Endung zum Hervorheben je Person), dform (deutsche Form je Person), fragen (welche Personen im Training dran kommen),
   labels (Beschriftung der Zeilen, wenn nicht Personen), loes (Liste erlaubter Antworten je Form). */
const VERBEN = [];
const deReg = st => ['e', 'st', 't', 'en', 't', 'en'].map((e, i) => PERS_DE[i] + ' ' + st + e);
const presFormen = (b, s3) => [b, b, s3, b, b, b];
const satzAus = (formen, rest) => formen.map((f, i) => `${PRON_EN[i]} ${f} ${rest}.`);
function psVerb(inf, de, ab, b, s3, rest, hl, dform) {
  const formen = presFormen(b, s3);
  VERBEN.push({ inf, de, typ: 'regelmäßig', zeit: 'Present Simple', ab, formen, bsp: satzAus(formen, rest), hl: hl ? ['', '', hl, '', '', ''] : null, dform, fragen: [0, 2] });
}
VERBEN.push({ inf: 'be', de: 'sein', typ: 'unregelmäßig', zeit: 'Present Simple', ab: 'en1', formen: ['am', 'are', 'is', 'are', 'are', 'are'],
  bsp: ['I am from Austria.', 'You are in my class.', 'She is my friend.', 'We are twelve years old.', 'You are very late.', 'They are at school.'],
  dform: ['ich bin', 'du bist', 'er / sie / es ist', 'wir sind', 'ihr seid', 'sie sind'], fragen: [0, 1, 2, 3, 5] });
VERBEN.push({ inf: 'have got', de: 'haben', typ: 'unregelmäßig', zeit: 'Present Simple', ab: 'en5', formen: ['have got', 'have got', 'has got', 'have got', 'have got', 'have got'],
  bsp: satzAus(['have got', 'have got', 'has got', 'have got', 'have got', 'have got'], 'a pet'), dform: ['ich habe', 'du hast', 'er / sie / es hat', 'wir haben', 'ihr habt', 'sie haben'], fragen: [0, 2] });
psVerb('like', 'mögen, gernhaben', 'en8', 'like', 'likes', 'pizza', 's', ['ich mag', 'du magst', 'er / sie / es mag', 'wir mögen', 'ihr mögt', 'sie mögen']);
psVerb('play', 'spielen', 'en8', 'play', 'plays', 'football', 's', deReg('spiel'));
psVerb('go', 'gehen, fahren', 'en8', 'go', 'goes', 'to school', 'es', ['ich gehe', 'du gehst', 'er / sie / es geht', 'wir gehen', 'ihr geht', 'sie gehen']);
psVerb('watch', 'anschauen', 'en8', 'watch', 'watches', 'TV', 'es', deReg('schau'));
psVerb('study', 'lernen, studieren', 'en8', 'study', 'studies', 'English', 'ies', deReg('lern'));
psVerb('do', 'tun, machen', 'en8', 'do', 'does', 'my homework', 'es', ['ich mache', 'du machst', 'er / sie / es macht', 'wir machen', 'ihr macht', 'sie machen']);
psVerb('have', 'haben, essen, nehmen', 'en8', 'have', 'has', 'breakfast at seven', null, ['ich esse', 'du isst', 'er / sie / es isst', 'wir essen', 'ihr esst', 'sie essen']);
psVerb('get up', 'aufstehen', 'en8', 'get up', 'gets up', 'at seven', null, ['ich stehe auf', 'du stehst auf', 'er / sie / es steht auf', 'wir stehen auf', 'ihr steht auf', 'sie stehen auf']);
VERBEN.push({ inf: 'can', de: 'können', typ: 'regelmäßig', zeit: 'Present Simple', ab: 'en7', formen: ['can', 'can', 'can', 'can', 'can', 'can'],
  bsp: satzAus(['can', 'can', 'can', 'can', 'can', 'can'], 'swim'), dform: ['ich kann', 'du kannst', 'er / sie / es kann', 'wir können', 'ihr könnt', 'sie können'], fragen: [0, 2] });
/* Present Progressive: be + -ing */
const BE = ['am', 'are', 'is', 'are', 'are', 'are'];
function prVerb(inf, de, ing, rest, deSt) {
  const formen = BE.map(b => b + ' ' + ing);
  VERBEN.push({ inf, de, typ: 'regelmäßig', zeit: 'Present Progressive', ab: 'en13', formen, bsp: satzAus(formen, rest), hl: formen.map(() => 'ing'), dform: deSt.map(x => x + ' gerade'), fragen: [0, 2, 5] });
}
prVerb('play', 'spielen', 'playing', 'football', deReg('spiel'));
prVerb('read', 'lesen', 'reading', 'a book', ['ich lese', 'du liest', 'er / sie / es liest', 'wir lesen', 'ihr lest', 'sie lesen']);
prVerb('run', 'laufen (Verdopplung: running)', 'running', 'in the park', ['ich laufe', 'du läufst', 'er / sie / es läuft', 'wir laufen', 'ihr lauft', 'sie laufen']);
prVerb('swim', 'schwimmen (Verdopplung: swimming)', 'swimming', 'in the lake', deReg('schwimm'));
prVerb('write', 'schreiben (das e fällt weg: writing)', 'writing', 'a letter', deReg('schreib'));
prVerb('study', 'lernen (das y bleibt: studying)', 'studying', 'English', deReg('lern'));

/* Unregelmäßige Verben: Infinitiv, Deutsch, Simple Past, Past Participle, deutsches Präteritum, deutsches Partizip, Ergänzung für die Beispielsätze (, erlaubte Antworten für Simple Past) */
const IRREG = [
  ['be', 'sein', 'was / were', 'been', 'war', 'gewesen', 'at home', ['was', 'were', 'was / were', 'was/were']],
  ['become', 'werden', 'became', 'become', 'wurde', 'geworden', 'very tired'], ['begin', 'beginnen', 'began', 'begun', 'begann', 'begonnen', 'at nine'],
  ['bring', 'bringen, mitbringen', 'brought', 'brought', 'brachte', 'gebracht', 'my book'], ['buy', 'kaufen', 'bought', 'bought', 'kaufte', 'gekauft', 'a new bag'],
  ['come', 'kommen', 'came', 'come', 'kam', 'gekommen', 'home'], ['do', 'tun, machen', 'did', 'done', 'tat', 'getan', 'my homework'],
  ['draw', 'zeichnen', 'drew', 'drawn', 'zeichnete', 'gezeichnet', 'a picture'], ['drink', 'trinken', 'drank', 'drunk', 'trank', 'getrunken', 'some tea'],
  ['drive', 'fahren (Auto)', 'drove', 'driven', 'fuhr', 'gefahren', 'to the lake'], ['eat', 'essen', 'ate', 'eaten', 'aß', 'gegessen', 'an apple'],
  ['fall', 'fallen', 'fell', 'fallen', 'fiel', 'gefallen', 'in the garden'], ['feel', 'fühlen', 'felt', 'felt', 'fühlte', 'gefühlt', 'tired'],
  ['find', 'finden', 'found', 'found', 'fand', 'gefunden', 'my pen'], ['fly', 'fliegen', 'flew', 'flown', 'flog', 'geflogen', 'to London'],
  ['forget', 'vergessen', 'forgot', 'forgotten', 'vergaß', 'vergessen', 'my book'], ['get', 'bekommen, werden', 'got', 'got', 'bekam', 'bekommen', 'a letter'],
  ['give', 'geben', 'gave', 'given', 'gab', 'gegeben', 'her a present'], ['go', 'gehen, fahren', 'went', 'gone', 'ging', 'gegangen', 'home'],
  ['have', 'haben', 'had', 'had', 'hatte', 'gehabt', 'a pet'], ['hear', 'hören', 'heard', 'heard', 'hörte', 'gehört', 'a noise'],
  ['know', 'wissen, kennen', 'knew', 'known', 'wusste', 'gewusst', 'her name'], ['leave', 'verlassen, abfahren', 'left', 'left', 'verließ', 'verlassen', 'the room'],
  ['lose', 'verlieren', 'lost', 'lost', 'verlor', 'verloren', 'my key'], ['make', 'machen, herstellen', 'made', 'made', 'machte', 'gemacht', 'a cake'],
  ['meet', 'treffen', 'met', 'met', 'traf', 'getroffen', 'my friend'], ['put', 'legen, stellen', 'put', 'put', 'legte', 'gelegt', 'the book on the desk'],
  ['read', 'lesen (Aussprache: red)', 'read', 'read', 'las', 'gelesen', 'a book'], ['ride', 'reiten, (Rad) fahren', 'rode', 'ridden', 'ritt', 'geritten', 'a bike'],
  ['run', 'laufen, rennen', 'ran', 'run', 'lief', 'gelaufen', 'to the bus'], ['say', 'sagen', 'said', 'said', 'sagte', 'gesagt', 'hello'],
  ['see', 'sehen', 'saw', 'seen', 'sah', 'gesehen', 'a film'], ['sell', 'verkaufen', 'sold', 'sold', 'verkaufte', 'verkauft', 'old books'],
  ['send', 'schicken', 'sent', 'sent', 'schickte', 'geschickt', 'an email'], ['sing', 'singen', 'sang', 'sung', 'sang', 'gesungen', 'a song'],
  ['sit', 'sitzen', 'sat', 'sat', 'saß', 'gesessen', 'at my desk'], ['sleep', 'schlafen', 'slept', 'slept', 'schlief', 'geschlafen', 'well'],
  ['speak', 'sprechen', 'spoke', 'spoken', 'sprach', 'gesprochen', 'English'], ['swim', 'schwimmen', 'swam', 'swum', 'schwamm', 'geschwommen', 'in the lake'],
  ['take', 'nehmen', 'took', 'taken', 'nahm', 'genommen', 'the bus'], ['teach', 'unterrichten', 'taught', 'taught', 'lehrte', 'gelehrt', 'English'],
  ['tell', 'erzählen, sagen', 'told', 'told', 'erzählte', 'erzählt', 'a story'], ['think', 'denken, glauben', 'thought', 'thought', 'dachte', 'gedacht', 'about it'],
  ['understand', 'verstehen', 'understood', 'understood', 'verstand', 'verstanden', 'the question'], ['wear', 'tragen (Kleidung)', 'wore', 'worn', 'trug', 'getragen', 'a red hat'],
  ['win', 'gewinnen', 'won', 'won', 'gewann', 'gewonnen', 'the game'], ['write', 'schreiben', 'wrote', 'written', 'schrieb', 'geschrieben', 'a letter']
];
IRREG.forEach(([inf, de, past, pp, dp, dpp, ob, loes]) => {
  const p1 = past.split(' / ')[0];
  VERBEN.push({ inf, de, typ: 'unregelmäßig', zeit: 'Irregular verbs', ab: 'en16', formen: [past, pp], labels: ['Simple Past', 'Past Participle'],
    bsp: [`Yesterday I ${p1} ${ob}.`, `I have ${pp} ${ob}.`], dform: [dp, dpp], fragen: [0, 1], loes: [loes || [past], [pp]] });
});
/* Weitere unregelmäßige Verben (ab More! 2, Unit 12: Present Perfect) */
const IRREG2 = [
  ['break', 'brechen, kaputt machen', 'broke', 'broken', 'brach', 'gebrochen', 'my pencil'], ['build', 'bauen', 'built', 'built', 'baute', 'gebaut', 'a sandcastle'],
  ['catch', 'fangen', 'caught', 'caught', 'fing', 'gefangen', 'the ball'], ['choose', 'wählen, aussuchen', 'chose', 'chosen', 'wählte', 'gewählt', 'a book'],
  ['cut', 'schneiden', 'cut', 'cut', 'schnitt', 'geschnitten', 'the paper'], ['hide', 'verstecken', 'hid', 'hidden', 'versteckte', 'versteckt', 'my present'],
  ['hold', 'halten', 'held', 'held', 'hielt', 'gehalten', 'her hand'], ['hurt', 'wehtun, verletzen', 'hurt', 'hurt', 'verletzte', 'verletzt', 'my knee'],
  ['keep', 'behalten, aufbewahren', 'kept', 'kept', 'behielt', 'behalten', 'a secret'], ['lend', 'leihen (verleihen)', 'lent', 'lent', 'lieh', 'geliehen', 'him my pen'],
  ['pay', 'bezahlen', 'paid', 'paid', 'bezahlte', 'bezahlt', 'for the tickets'], ['spend', 'verbringen, ausgeben', 'spent', 'spent', 'verbrachte', 'verbracht', 'a lot of time there'],
  ['stand', 'stehen', 'stood', 'stood', 'stand', 'gestanden', 'in the queue'], ['throw', 'werfen', 'threw', 'thrown', 'warf', 'geworfen', 'the ball']
];
IRREG2.forEach(([inf, de, past, pp, dp, dpp, ob, loes]) => {
  VERBEN.push({ inf, de, typ: 'unregelmäßig', zeit: 'Irregular verbs', ab: 'j2u12', formen: [past, pp], labels: ['Simple Past', 'Past Participle'],
    bsp: [`Yesterday I ${past.split(' / ')[0]} ${ob}.`, `I have ${pp} ${ob}.`], dform: [dp, dpp], fragen: [0, 1], loes: [loes || [past], [pp]] });
});
/* Present Perfect: have / has + Past Participle (More! 2, Unit 12 und 14) */
const HAVE = ['have', 'have', 'has', 'have', 'have', 'have'];
const dePerf = pp => ['ich habe ', 'du hast ', 'er / sie / es hat ', 'wir haben ', 'ihr habt ', 'sie haben '].map(x => x + pp);
function pfVerb(inf, de, pp, rest, dpp, hl) {
  const formen = HAVE.map(b => b + ' ' + pp);
  VERBEN.push({ inf, de, typ: hl ? 'regelmäßig' : 'unregelmäßig', zeit: 'Present Perfect', ab: 'j2u12', formen, bsp: satzAus(formen, rest), hl: hl ? formen.map(() => hl) : null, dform: dePerf(dpp), fragen: [0, 2] });
}
pfVerb('play', 'spielen', 'played', 'football', 'gespielt', 'ed'); pfVerb('watch', 'anschauen', 'watched', 'a film', 'angeschaut', 'ed');
pfVerb('visit', 'besuchen', 'visited', 'London', 'besucht', 'ed'); pfVerb('finish', 'beenden, fertig machen', 'finished', 'my homework', 'beendet', 'ed');
pfVerb('see', 'sehen', 'seen', 'that film', 'gesehen'); pfVerb('eat', 'essen', 'eaten', 'breakfast', 'gegessen');
pfVerb('write', 'schreiben', 'written', 'an email', 'geschrieben'); pfVerb('do', 'tun, machen', 'done', 'my homework', 'gemacht');
/* Past Perfect: had + Past Participle (More! 4, Unit 2 und 5) */
const dePlus = pp => ['ich hatte ', 'du hattest ', 'er / sie / es hatte ', 'wir hatten ', 'ihr hattet ', 'sie hatten '].map(x => x + pp);
function ppVerb(inf, de, pp, rest, dpp, hl) {
  const formen = ['had', 'had', 'had', 'had', 'had', 'had'].map(b => b + ' ' + pp);
  VERBEN.push({ inf, de, typ: hl ? 'regelmäßig' : 'unregelmäßig', zeit: 'Past Perfect', ab: 'j4u2', formen, bsp: satzAus(formen, rest), hl: hl ? formen.map(() => hl) : null, dform: dePlus(dpp), fragen: [0, 2] });
}
ppVerb('play', 'spielen', 'played', 'before dinner', 'gespielt', 'ed'); ppVerb('call', 'anrufen', 'called', 'the police', 'angerufen', 'ed');
ppVerb('arrive', 'ankommen', 'arrived', 'at six', 'angekommen', 'ed'); ppVerb('finish', 'beenden, fertig machen', 'finished', 'my homework', 'beendet', 'ed');
ppVerb('go', 'gehen, fahren', 'gone', 'home', 'gegangen'); ppVerb('see', 'sehen', 'seen', 'the film', 'gesehen');
ppVerb('eat', 'essen', 'eaten', 'dinner', 'gegessen'); ppVerb('leave', 'verlassen, abfahren', 'left', 'the house', 'verlassen');
/* Zeiten in der Reihenfolge der Anzeige */
const ZEITEN = ['Present Simple', 'Present Progressive', 'Irregular verbs', 'Present Perfect', 'Past Perfect'];
const ZEIT_INFO = {
  'Present Simple': 'Gewohnheiten, Tatsachen, Zeitpläne: Nur bei he / she / it kommt ein -s dazu.',
  'Present Progressive': 'Was gerade passiert: am / is / are + Verb mit -ing.',
  'Irregular verbs': 'Diese Formen musst du auswendig lernen: Infinitive – Simple Past – Past Participle. Im Buch beginnen sie in Band 1, Unit 14 (Kapitel 16); die Past Participles brauchst du ab Band 2, Unit 12 (Kapitel 29).',
  'Present Perfect': 'have / has + Past Participle: etwas ist passiert und hat mit jetzt zu tun. Bei regelmäßigen Verben ist das Past Participle = Simple Past (-ed).',
  'Past Perfect': 'had + Past Participle: etwas war schon passiert, bevor etwas anderes in der Vergangenheit geschah (Vorvergangenheit). Für alle Personen gleich: had.'
};
VERBEN.forEach(v => { v.id = v.inf + '|' + v.zeit; });
const VERB_BY = Object.fromEntries(VERBEN.map(v => [v.id, v]));
/* Deutsche Spalte: die deutsche Form (Orientierung) */
const deutscheFormen = v => v.dform || null;
