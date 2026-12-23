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

/* Lernjahre (Klassen) der Unterstufe. */
const LERNJAHRE = {
  1: { titel: '1. Lernjahr · 1. Klasse', niveau: 'Niveau A1/A2', frage: 'Von den ersten Sätzen mit be über Dinge, Besitz und Alltag bis zu Plänen und Erlebnissen.' },
  2: { titel: '2. Lernjahr · 2. Klasse', niveau: 'Niveau A2', frage: 'Genauer beschreiben, spannender erzählen, Rat und Regeln ausdrücken, vorausschauen und von Erfahrungen berichten.' },
  3: { titel: '3. Lernjahr · 3. Klasse', niveau: 'Niveau A2+', frage: 'Bewerten, erzählen, Vergangenheit und Gegenwart verbinden, über Erlaubnis reden und Bedingungen stellen.' },
  4: { titel: '4. Lernjahr · 4. Klasse', niveau: 'Niveau A2+ mit B1-Deskriptoren', frage: 'Zurückblicken, wiedergeben, was andere sagen, vermuten, abwägen und treffend formulieren.' }
};
/* Eigene Gliederung: Etappen nach Kann-Zielen und Grammatiksträngen (Grundlage: Lehrplan und eigene Lernlogik).
   Die Reihenfolge der Kapitel in THEMEN ergibt sich aus dieser Liste. Die ids sind nur interne Schlüssel für den
   gespeicherten Lernfortschritt: nie ändern, sie sagen nichts über die Reihenfolge aus. */
const ETAPPEN = {
  1: [
    ['Ich und du: Sätze mit be', ['en0', 'en1', 'en6', 'en2', 'en14']],
    ['Dinge zeigen, zählen und zuordnen', ['en3', 'en12', 'en4', 'en5']],
    ['Alltag erzählen und nachfragen', ['en8', 'en9', 'en7', 'en10', 'en11']],
    ['Jetzt, demnächst, gestern', ['en13', 'en17', 'en15', 'en16']]
  ],
  2: [
    ['Auffrischen und genauer beschreiben', ['j2u1', 'j2u5', 'j2u11', 'j2u9', 'j2u4']],
    ['Spannender erzählen', ['j2u2', 'j2u8']],
    ['Rat, Pflicht und Verbot', ['j2u3', 'j2u6', 'j2u10']],
    ['Vorausschauen', ['j2u7', 'j2u13']],
    ['Erfahrungen austauschen', ['j2u12', 'j2u14', 'j2u15']]
  ],
  3: [
    ['Beschreiben und bewerten', ['j3u4', 'j3u1', 'j3u6']],
    ['Szenen und Abläufe erzählen', ['j3u2', 'j3u3']],
    ['Von früher bis jetzt', ['j3u7', 'j3u11', 'j3u8']],
    ['Vorgänge und Regeln', ['j3u12', 'j3u9', 'j3u10']],
    ['Pläne, Bedingungen, Gedankenspiele', ['j3u14', 'j3u5', 'j3u13']]
  ],
  4: [
    ['Zurückblicken', ['j4u8', 'j4u1', 'j4u14', 'j4u2', 'j4u5']],
    ['Wiedergeben, was andere sagen und wollen', ['j4u3', 'j4u4', 'j4u7']],
    ['Vermuten und abwägen', ['j4u9', 'j4u10']],
    ['Treffend formulieren', ['j4u6', 'j4u11', 'j4u13', 'j4u12']]
  ]
};
/* T(id, Lernjahr, Titel, Kurztext, Voraussetzungen, Lehrplanpunkte) */
const T = (id, jahr, titel, kurz, voraus, lp) => ({ id, nr: 0, jahr, titel, kurz, voraus: voraus || [], lp: lp || [] });
const THEMEN = [
  /* 1. Lernjahr */
  T('en0', 1, 'Buchstaben und Laute: das Alphabet', 'Das Alphabet aufsagen, Wörter buchstabieren und verstehen, warum Englisch anders klingt, als es aussieht.', [], ['H1a', 'H1b', 'G1a', 'M', 'LS']),
  T('en1', 1, 'Erste Sätze mit be: Wer bin ich?', 'Grüßen, sich verabschieden, Namen und Herkunft nennen: I am, you are, he is, dazu Kurzformen und Fragen.', ['en0'], ['H1a', 'G1a', 'G1b', 'Z1', 'S1a', 'S1b', 'M']),
  T('en6', 1, 'Nein und Fragen mit be: Wie geht es dir?', 'Gefühle nennen, verneinen und nachfragen: I’m not tired. Are you hungry? Dazu Wochentage und Tageszeiten.', ['en1'], ['H1a', 'L1b', 'G1a', 'G1b', 'Z1', 'S1a', 'M']),
  T('en2', 1, 'Zahlen bis 100: Alter und Telefonnummer', 'Zählen, einfach rechnen, Telefonnummern ansagen und das Alter nennen (I am 12, nicht „I have 12“).', ['en1'], ['H1a', 'G1a', 'G1b', 'Z1', 'S1a', 'M']),
  T('en14', 1, 'Datum und Geburtstag, dazu was und were', 'Monate, Ordnungszahlen und das Datum, on / in / at bei Zeitangaben und be in der Vergangenheit.', ['en2', 'en6'], ['H1a', 'L1b', 'G1a', 'G1b', 'S1b', 'M', 'K']),
  T('en3', 1, 'Eins oder viele: a, an und die Mehrzahl', 'Schulsachen benennen, a und an unterscheiden, Mehrzahlen bilden (books, boxes, children) und Aufforderungen verstehen.', ['en1'], ['H1b', 'L1a', 'G1b', 'S1a', 'M']),
  T('en12', 1, 'Das hier, das dort: this, that und Preise', 'Auf Dinge zeigen (this, that, these, those), Zahlen bis 1000 und Preise in pounds und pence verstehen.', ['en2', 'en3'], ['H1a', 'L1b', 'G1a', 'G1b', 'M']),
  T('en4', 1, 'Was ist wo? there is, there are', 'Sagen, was es gibt und wo es ist: in, on, under, next to, behind, in front of, between.', ['en3'], ['H1a', 'L1b', 'G1b', 'Z1', 'S1a', 'M']),
  T('en5', 1, 'Wem gehört was? have got, my, your, ’s', 'Besitz und Verwandtschaft ausdrücken: have got / has got, my, your, his, her, our, their und das Genitiv-s.', ['en1', 'en2'], ['H1a', 'L1b', 'G1b', 'Z1', 'S1a', 'M']),
  T('en8', 1, 'Was ich täglich tue: Present Simple', 'Vom Tagesablauf berichten (I get up, he gets up), die -s-Regeln anwenden und a lot of verwenden.', ['en1', 'en2'], ['H1a', 'L1b', 'G1a', 'Z1', 'S1a', 'M']),
  T('en9', 1, 'Mag ich nicht: don’t, doesn’t und Häufigkeit', 'Vorlieben beim Essen und Trinken verneinen, a / an / some wählen und sagen, wie oft etwas passiert.', ['en8'], ['H1a', 'L1b', 'G1a', 'G1b', 'Z1', 'S1a', 'M']),
  T('en7', 1, 'Können und Freizeit: can, can’t', 'Sagen und fragen, was jemand kann, und play, do oder go richtig mit Hobbys verbinden.', ['en1', 'en5'], ['H1a', 'L1b', 'G1a', 'G1b', 'Z1', 'S1a', 'M']),
  T('en10', 1, 'Fragen mit do und does: Was trägst du gern?', 'Fragen und Kurzantworten im Present Simple bilden und Dinge mit Farben und Eigenschaftswörtern beschreiben.', ['en9'], ['H1b', 'L1b', 'G1a', 'G1b', 'Z1', 'S1a', 'M']),
  T('en11', 1, 'Genauer nachfragen: Fragewörter, him und her', 'Mit what, where, how often nachfragen, me, him, her, them einsetzen und von Tieren zu Hause erzählen.', ['en10', 'en5'], ['H1a', 'H1b', 'L1b', 'G1a', 'G1b', 'S1a', 'S1b', 'M']),
  T('en13', 1, 'Gerade jetzt: Uhrzeit und Present Progressive', 'Die Uhrzeit sagen und beschreiben, was im Moment passiert: am / is / are + -ing im Vergleich zum Present Simple.', ['en8', 'en7'], ['H1a', 'L1b', 'G1b', 'Z1', 'S1a', 'M']),
  T('en17', 1, 'Was ich vorhabe: going to', 'Von Vorhaben erzählen, danach fragen, sie verneinen und Zeitangaben wie tomorrow und next week setzen.', ['en13'], ['H1a', 'L1b', 'G1b', 'Z1', 'S1b', 'S2c', 'M']),
  T('en15', 1, 'Was gestern war: Verben mit -ed', 'Regelmäßige Verben im Past Simple bilden und sprechen und Sätze mit and, but, because verbinden.', ['en14'], ['H1a', 'L1b', 'Z1', 'S1a', 'S2c', 'M']),
  T('en16', 1, 'went, saw, ate: unregelmäßige Verben und did', 'Die wichtigsten unregelmäßigen Verben im Past Simple, Verneinung mit didn’t und Fragen mit did.', ['en15'], ['H1a', 'L1b', 'Z1', 'S1a', 'S2c', 'M']),
  /* 2. bis 4. Lernjahr (die Lehrplanpunkte stehen in den Kapiteldateien) */
  T('j2u1', 2, 'Zwei Zeiten auffrischen: Gegenwart und Vergangenheit', 'Present Simple und Past Simple nebeneinander üben, vom Stundenplan und von den Ferien erzählen.', ['en8', 'en10', 'en15', 'en16'], []),
  T('j2u5', 2, 'Den Weg erklären: Orte und Richtungen', 'Höflich nach dem Weg fragen, Richtungen angeben und eine Wegbeschreibung aufschreiben.', ['en4', 'en13', 'en17'], []),
  T('j2u11', 2, 'Meins oder deins? whose, mine, yours', 'Nach dem Besitzer fragen, mine, yours, hers verwenden und das eigene Zimmer beschreiben.', ['en4', 'en5'], []),
  T('j2u9', 2, 'Welches möchtest du? some, any, one, ones', 'Mengen angeben, Wiederholungen mit one und ones vermeiden und höflich etwas bestellen.', ['en9', 'en12'], []),
  T('j2u4', 2, 'Vergleichen: bigger, the biggest, as … as', 'Eigenschaften steigern und gegenüberstellen und aus Vergleichen einen kurzen Steckbrief machen.', ['en5', 'en14'], []),
  T('j2u2', 2, 'Nachfragen und begründen: did, why, because', 'Vergangenes verneinen und erfragen, Gründe nennen und Adjektive auf -ing und -ed unterscheiden.', ['j2u1', 'en14', 'en15', 'en16'], []),
  T('j2u8', 2, 'Geschichten ordnen: Past Simple und Zeitangaben', 'Eine erfundene Geschichte der Reihe nach erzählen, mit ago, last und Wörtern wie suddenly und finally.', ['j2u1', 'j2u2', 'en16'], []),
  T('j2u3', 2, 'Einen Rat geben: should und shouldn’t', 'Ratschläge und Vorschläge machen, darauf reagieren und einen Rat schriftlich geben.', ['j2u2', 'en7', 'en17'], []),
  T('j2u6', 2, 'Muss ich das? have to, don’t have to', 'Notwendiges von Freiwilligem unterscheiden und Aufgaben in einer Gruppe besprechen.', ['en8', 'en10', 'j2u3'], []),
  T('j2u10', 2, 'Gern tun und nicht dürfen: like + -ing, mustn’t', 'Vorlieben mit -ing ausdrücken, Pflicht und Verbot formulieren und Regeln daheim beschreiben.', ['en5', 'j2u3', 'j2u6'], []),
  T('j2u7', 2, 'Fest geplant oder nur vielleicht? going to, might', 'Sicheres und Unsicheres unterscheiden, Vorhaben verneinen, einladen, zusagen und absagen.', ['en17', 'en7', 'j2u3'], []),
  T('j2u13', 2, 'Vorhersagen mit will, Adverbien auf -ly', 'Vermutungen, Versprechen und spontane Entschlüsse ausdrücken und sagen, wie etwas geschieht.', ['en17', 'j2u4', 'j2u7'], []),
  T('j2u12', 2, 'Was ist passiert? Einstieg ins Present Perfect', 'have / has mit Past Participle bilden, von Verletzungen berichten und gute Besserung wünschen.', ['en16', 'en13', 'j2u3', 'j2u8'], []),
  T('j2u14', 2, 'Schon einmal? ever, never, already, yet', 'Nach Erfahrungen fragen, sagen, was schon oder noch nicht erledigt ist, um etwas bitten und Hilfe anbieten.', ['j2u12', 'en7', 'j2u13'], []),
  T('j2u15', 2, 'Ich auch, ich auch nicht: So do I, Neither do I', 'Kurz zustimmen oder sich anschließen, dazu Gespräche und ein Text über eine Sammlung.', ['en11', 'j2u10', 'j2u14'], []),
  T('j3u1', 3, 'Meinung sagen, Zeiten sicher wählen', 'Eigene Ansichten äußern und andere erfragen, dabei Present Simple und Past Simple sicher auseinanderhalten.', ['en8', 'en16', 'j2u1'], []),
  T('j3u4', 3, 'Feiner vergleichen: much, nearly, as … as', 'Vergleiche abstufen, Dinge bewerten und die Bewertung in einer kurzen Kritik begründen.', ['en14', 'j2u4'], []),
  T('j3u6', 3, 'Genauer sagen, wer oder was: Relativsätze', 'Mit who, which, that, whose und where Personen, Dinge und Orte erklären.', ['en10', 'en12'], []),
  T('j3u2', 3, 'Mitten im Geschehen: Past Continuous', 'Beschreiben, was gerade lief, als etwas dazwischenkam, und daraus eine Geschichte machen.', ['en13', 'en15', 'j3u1'], []),
  T('j3u3', 3, 'Der Reihe nach: while, before, as soon as', 'Ereignisse mit Zeitwörtern verknüpfen und erzählen, was an einem langen Tag schiefgehen kann.', ['en15', 'en16', 'j3u2'], []),
  T('j3u7', 3, 'Seit wann, wie lange? for und since', 'Mit dem Present Perfect sagen, was bis heute andauert, Anteil nehmen und schriftlich Stellung beziehen.', ['en16', 'j3u1', 'j3u3'], []),
  T('j3u11', 3, 'Noch immer dabei: Present Perfect Continuous', 'Mit have been + -ing betonen, wie lange etwas schon läuft, und einen Zwischenbericht schreiben.', ['j3u7'], []),
  T('j3u8', 3, 'Abgeschlossen oder noch wichtig? Zwei Zeiten im Vergleich', 'Zwischen Past Simple und Present Perfect entscheiden und alte Dinge und ihre Reparatur beschreiben.', ['j3u1', 'j3u7'], []),
  T('j3u12', 3, 'Was getan wird: das Passiv', 'Mit is / was und Past Participle den Vorgang in den Mittelpunkt stellen, in Anleitungen, Berichten und Werkstattregeln.', ['j3u7', 'j3u8'], []),
  T('j3u9', 3, 'Darf ich? be allowed to, let, make', 'Über Erlaubnis und Zwang sprechen, in der Gruppe diskutieren und das Ergebnis festhalten.', ['en11', 'en17'], []),
  T('j3u10', 3, 'Konnte oder durfte? could, was able to', 'Fähigkeit, Gelegenheit und Erlaubnis in der Vergangenheit unterscheiden und einen Flyer gestalten.', ['j3u9', 'en11'], []),
  T('j3u14', 3, 'Drei Wege in die Zukunft', 'going to, will und Present Continuous nach Absicht, Vermutung und Termin auswählen und Texte zusammenfassen.', ['en8', 'en17'], []),
  T('j3u5', 3, 'Wenn das passiert, dann …: First Conditional', 'Mögliche Folgen mit if, unless und when ausdrücken und übers Backen reden.', ['en11', 'en17', 'j3u3'], []),
  T('j3u13', 3, 'Was wäre, wenn …? Second Conditional', 'Gedankenspiele mit if und would formulieren, schwierige Entscheidungen abwägen und Rat geben.', ['j3u5', 'j3u9'], []),
  T('j4u8', 4, 'Erlebt oder vorbei? Present Perfect und Past Simple', 'Von Erfahrungen berichten, for, since und ago richtig setzen und sich schriftlich entschuldigen.', ['j2u12', 'j2u14'], []),
  T('j4u1', 4, 'Szenen schildern: while und when', 'Hintergrund und Ereignis mit dem Past Continuous verbinden, Erstaunen zeigen und einen Tagebucheintrag schreiben.', ['en16', 'j2u8'], []),
  T('j4u14', 4, 'Früher war das anders: used to', 'Vergangene Gewohnheiten beschreiben, mit heute vergleichen, Argumente abwägen und mit kurzen Versen spielen.', ['en15'], []),
  T('j4u2', 4, 'Was vorher geschah: Past Perfect', 'Mit had und Past Participle Vorgeschichten erzählen und Missverständnisse aufklären.', ['j2u12', 'en16'], []),
  T('j4u5', 4, 'Kaum war das getan …: just, after, although', 'Abläufe mit dem Past Perfect ordnen, Gedanken mit Bindewörtern verknüpfen und Anleitungen schreiben.', ['j4u2', 'en9'], []),
  T('j4u3', 4, 'Aussagen weitergeben: indirekte Rede', 'Berichten, was jemand gesagt hat, dabei Zeiten und Zeitangaben anpassen und Texte zusammenfassen.', ['j4u1', 'j4u2'], []),
  T('j4u4', 4, 'Fragen weitergeben: She asked if …', 'Fragen indirekt wiedergeben und sich mündlich und schriftlich um eine Arbeit bewerben.', ['j4u3'], []),
  T('j4u7', 4, 'Bitten und Fahrpläne: want someone to', 'Sagen, was andere tun sollen, und mit dem Present Simple über feste Zeiten sprechen.', ['en8', 'en17'], []),
  T('j4u9', 4, 'Wie sicher bin ich? might, must, can’t', 'Vermutungen nach Sicherheit abstufen, Gegenstände genau beschreiben und Besitzer finden.', ['j2u7', 'j2u10'], []),
  T('j4u10', 4, 'Möglich, denkbar, verpasst: drei if-Sätze', 'Die drei Bedingungssätze unterscheiden und eine eigene Meinung begründen.', ['j4u2', 'j4u9'], []),
  T('j4u6', 4, 'Nicht wahr? Question Tags und Adverbien', 'Sich rückversichern, zustimmen und widersprechen und das Leben eines Menschen lebendig beschreiben.', ['j2u13', 'j4u5'], []),
  T('j4u11', 4, 'Selbst gemacht: myself, yourself, themselves', 'Reflexivpronomen richtig setzen und anderen begründet etwas zum Anhören empfehlen.', ['en11', 'j2u11'], []),
  T('j4u13', 4, 'Wörter bauen: Vor- und Nachsilben', 'Mit un-, dis-, re-, -ful, -less, -ness und -ment neue Wörter bilden und in einem Blogeintrag verwenden.', ['en17', 'j2u7', 'j4u7'], []),
  T('j4u12', 4, 'Kleine Wörter, neue Bedeutung: Phrasal Verbs', 'Trennbare und untrennbare Verben erkennen, das Objekt richtig stellen und zu Bildern erzählen.', ['j2u8', 'j4u9'], [])
];
{ const platz = {}; Object.values(ETAPPEN).flat().flatMap(e => e[1]).forEach((id, i) => { platz[id] = i; });
  THEMEN.sort((a, b) => platz[a.id] - platz[b.id]).forEach((t, i) => { t.nr = i; }); }
const BY = Object.fromEntries(THEMEN.map(t => [t.id, t]));
/* Verweis auf ein anderes Kapitel im Text: immer kap('id'), nie eine feste Nummer */
const kap = id => BY[id].nr ? 'Kapitel ' + BY[id].nr : 'dem Einstieg';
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
const V = (t, sprechen) => { const x = `<span lang="en-GB" class="en">${t}</span><button type="button" class="spk" data-sp="${(sprechen || t).replace(/"/g, '&quot;')}" aria-label="Vorlesen: ${t.replace(/"/g, '&quot;')}">🔊</button>`; return t.length <= 2 ? `<span class="kurz">${x}</span>` : x; };
/* Tabelle. Stehen zwei oder drei gleich aufgebaute Blöcke nebeneinander und wäre das fürs Handy zu breit, gibt es zusätzlich
   eine schmale Fassung, in der die Blöcke untereinander stehen (Umschaltung im CSS: .t-breit / .t-schmal). */
const tab = (kopf, zeilen) => {
  const eine = (k, z, art) => `<div class="tablewrap${art}"><table class="reg${k.length >= 4 ? ' viel' : ''}"><tr>${k.map(x => `<th>${x}</th>`).join('')}</tr>${z.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const n = kopf.length;
  const p = [2, 3].find(p => n >= 2 * p && n % p === 0 && kopf.every((x, i) => i % p !== p - 1 || x === kopf[p - 1]) && (p === 2 || kopf.every((x, i) => x === kopf[i % p])));
  if (!p) return eine(kopf, zeilen, '');
  /* geschätzte Mindestbreite: je Spalte das längste Wort, mindestens der Lautsprecher-Knopf */
  const breite = kopf.reduce((s, x, i) => s + 11 + [x, ...zeilen.map(r => r[i] || '')].reduce((m, c) => {
    const wort = String(c).replace(/<button[\s\S]*?<\/button>/g, '').replace(/<[^>]*>/g, '').split(/\s+/).reduce((a, w) => Math.max(a, w.length), 0);
    return Math.max(m, wort * 8.5, String(c).includes('<button') ? 40 : 0);
  }, 0), 0);
  if (breite <= 290) return eine(kopf, zeilen, '');
  const bloecke = [];
  for (let g = 0; g < n; g += p) bloecke.push({ k: kopf.slice(g, g + p), z: zeilen.map(r => r.slice(g, g + p)).filter(r => r.some(c => c !== '' && c !== undefined)) });
  const gleich = bloecke.every(b => b.k.join('|') === bloecke[0].k.join('|'));
  const schmal = gleich ? eine(bloecke[0].k, bloecke.flatMap(b => b.z), ' t-schmal') : bloecke.map(b => eine(b.k, b.z, ' t-schmal')).join('');
  return eine(kopf, zeilen, ' t-breit') + schmal;
};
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
/* Weitere unregelmäßige Verben (ab dem Present Perfect im 2. Lernjahr) */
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
/* Present Perfect: have / has + Past Participle */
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
/* Past Perfect: had + Past Participle */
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
  'Irregular verbs': 'Diese Formen musst du auswendig lernen: Infinitive – Simple Past – Past Participle. Das Past Simple brauchst du ab ' + kap('en16') + ', die Past Participles ab ' + kap('j2u12') + '.',
  'Present Perfect': 'have / has + Past Participle: etwas ist passiert und hat mit jetzt zu tun. Bei regelmäßigen Verben ist das Past Participle = Simple Past (-ed).',
  'Past Perfect': 'had + Past Participle: etwas war schon passiert, bevor etwas anderes in der Vergangenheit geschah (Vorvergangenheit). Für alle Personen gleich: had.'
};
VERBEN.forEach(v => { v.id = v.inf + '|' + v.zeit; });
const VERB_BY = Object.fromEntries(VERBEN.map(v => [v.id, v]));
/* Deutsche Spalte: die deutsche Form (Orientierung) */
const deutscheFormen = v => v.dform || null;
