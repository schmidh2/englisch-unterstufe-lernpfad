# Englisch-Lernpfad Unterstufe – Projektnotizen

Selbstlern-Seite Englisch, AHS-Unterstufe (1. bis 4. Klasse), Lehrbuch „More!“ (Helbling), von Mag. Harald Schmidt (Gymnasium Sacré Coeur Pressbaum), privat, nichtkommerziell. **Völlig getrennt** von Deutsch, Digitale Grundbildung, Spanisch, Französisch, Textsortenatlas (dort nichts ändern). Technik = Kopie des Spanisch-Pfads (`../spanisch-unterstufe-lernpfad`), angepasst.

## Wichtig
- **Alle Inhalte stammen von Claude und müssen vor dem Einsatz von einer Englisch-Lehrkraft geprüft werden** (Liste unten).
- **Urheberrecht:** nichts aus „More!“ übernommen (keine Texte, Dialoge, Bilder, Vokabellisten). Nur Gliederung (Unit-Titel, Seiten, Grammatikthemen). Alle Sätze, Dialoge, Aufgaben sind erfunden. Die Kinder tippen Buchvokabeln selbst im Vokabeltrainer ein.
- Britisches Englisch (Helbling-Buch, Beispiele Cotswold/£; `AME`-Liste in `02-text.js`: amerikanische Schreibung = „fast richtig“).
- Öffentlich über GitHub Pages, **ohne Passwort, ohne Verschlüsselung**. **Veröffentlicht am 18.12.2026:** Repo https://github.com/schmidh2/englisch-unterstufe-lernpfad, Seite https://schmidh2.github.io/englisch-unterstufe-lernpfad/ (Pages aus `main`; beim Testen `?v=2` anhängen). Änderungen: `node bauen.mjs`, `index.html` einchecken, pushen. Commit-Adresse: nur die anonyme GitHub-Adresse (lokal gesetzt). Datenschutz: keine externen Anfragen (CSP), keine Spracherkennung, kein Mikrofon, Fortschritt nur `localStorage` (`eng.v1`, Vokabel-Sicherung `ENGV1:`).
- Commits enden mit `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`; anonyme GitHub-Adresse, keine Angaben zu Kindern/Familie.

## Quellen (Stand 17.12.2026)
- **Lehrplan:** Verordnung über die Lehrpläne der allgemeinbildenden höheren Schulen, BGBl. Nr. 88/1985 idF BGBl. II Nr. 323/2026, RIS-Fassung vom 17.12.2026 (https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008568). Anlage A, Achter Teil „Lehrpläne der einzelnen Unterrichtsgegenstände“, A. Pflichtgegenstände, 1. Unterstufe, **Erste Lebende Fremdsprache**, Kompetenzbeschreibungen 1. bis 4. Klasse (Lehrplan 2023).
- **Buch „More!“** (Helbling, Puchta/Holzmann u. a., Student’s Book 1 bis 4, laut Verlagsvermerk für den Englischunterricht der Unterstufe nach Lehrplan 2023 approbiert): Inhaltsverzeichnis aus den frei abrufbaren Verlags-Probe-PDFs (abgerufen 17.12.2026):
  - Band 1: https://www.helbling.com/sites/default/files/media/documents/371140000_Demo_1.pdf (15 Units, S. 4–7)
  - Band 2: https://www.helbling.com/sites/default/files/media/documents/371140021_Demo.pdf (15 Units)
  - Band 3: https://www.helbling.com/sites/default/files/media/documents/371140272_Demo.pdf (14 Units)
  - Band 4: https://www.helbling.com/sites/default/files/media/documents/371140414_MORE_4_SB_E-Book_WZ.pdf (14 Units)
- **Belegt:** Band 1 vollständig (Unit-Titel, Seiten, Vokabel- und Grammatikangaben je Unit). **Band 2 vollständig belegt (Stand 17.12.2026, nochmals gezielt geprüft):** Unit-Titel, Seiten und die Grammatik je Unit stehen im Inhaltsverzeichnis S. 4–7 des Verlags-PDFs (Zeilen „Vocabulary / Grammar / Speaking …“ je Unit-Block; die Blöcke stehen dort in anderer Reihenfolge als die Überschriften, die Zuordnung ergibt sich aus Inhalt und Seitenzahlen); die Grammatikübersicht S. 122–134 stimmt damit überein. Die frühere Schätzung hat sich als richtig erwiesen. **Band 3 und 4 (Stand 18.12.2026): Inhaltsverzeichnis (Unit-Titel, Seiten, Grammatikthemen) aus den Verlags-Leseproben gelesen; die PDFs wurden nach dem Lesen gelöscht, kein Buchtext übernommen.** Die Kapitel sind eigene Ausarbeitungen.
- Die Lehrkraft muss prüfen, welche Auflage die Klasse benutzt (hier: Ausgabe 2023, 3. Druck 2024).

## Lehrplan (Kurzfassung, Details `LEHRPLAN` in `01-daten.js`)
- **Vier Kompetenzbereiche**: Hören, Lesen, Sprechen (an Gesprächen teilnehmen / zusammenhängend sprechen), Schreiben. Die **sprachlichen Mittel** sind Basis, kein eigener Bereich (Schlüssel `M`); „Sprachbewusstsein“ ist **kein** eigener Bereich in dieser Fassung. Dazu `K` Kultur und Gesellschaft, `LS` Lernstrategien.
- Niveaus: 1. Kl. A1/A2 · 2. Kl. A2 · 3. Kl. A2+ · 4. Kl. A2+ mit ausgewählten B1-Deskriptoren. Wortschatz und Grammatik in Phrasen und Sätzen, funktional vor formal (didaktische Grundsätze).
- Je Kapitel `lp: [...]` (Pflicht, wird geprüft); angezeigt unter „Lehrplan: Das übt dieses Kapitel“. Kapitel 15 bis 17 (Past Simple, going to) liegen im Buch schon in Band 1, deshalb zusätzlich `S2c` (2. Klasse).

## Kapitel (1. Lernjahr = More! 1, 18 Kapitel, ~860 Aufgaben, ~430 Karten)
| Kap. | Thema | More! 1 | Lehrplanpunkte |
|---|---|---|---|
| en0 | Alphabet, Aussprache | Unit 1 | H1a H1b G1a M LS |
| en1 | be, sich vorstellen | Unit 1, 2, 4 | H1a G1a G1b Z1 S1a S1b M |
| en2 | Zahlen, Alter | Unit 1, 10 | H1a G1a G1b Z1 S1a M |
| en3 | Klassenzimmer, a/an, Plural, Imperativ | Unit 1 | H1b L1a G1b S1a M |
| en4 | there is/are, Ortswörter | Unit 2 | H1a L1b G1b Z1 S1a M |
| en5 | have got, Possessive, ’s | Unit 3, 5 (9) | H1a L1b G1b Z1 S1a M |
| en6 | Gefühle, Wochentage, be verneint | Unit 4 | H1a L1b G1a G1b Z1 S1a M |
| en7 | can, Hobbys, play/do/go | Unit 5 | H1a L1b G1a G1b Z1 S1a M |
| en8 | Present Simple, a lot of | Unit 6 | H1a L1b G1a Z1 S1a M |
| en9 | Essen, don’t/doesn’t, some/any, Häufigkeit | Unit 7 | H1a L1b G1a G1b Z1 S1a M |
| en10 | Kleidung, Farben, do/does-Fragen | Unit 8 | H1b L1b G1a G1b Z1 S1a M |
| en11 | Haustiere, Fragewörter, Objektpronomen | Unit 9 | H1a H1b L1b G1a G1b S1a S1b M |
| en12 | Einkaufen, Zahlen bis 1000, this/that | Unit 10 | H1a L1b G1a G1b M |
| en13 | Uhrzeit, Present Progressive | Unit 11 | H1a L1b G1b Z1 S1a M |
| en14 | Datum, Monate, on/in/at, was/were | Unit 12 | H1a L1b G1a G1b S1b M K |
| en15 | Past Simple regelmäßig, and/but/because | Unit 13 | H1a L1b Z1 S1a S2c M |
| en16 | unregelmäßige Verben, didn’t, did | Unit 14 | H1a L1b Z1 S1a S2c M |
| en17 | going to | Unit 15 | H1a L1b G1b Z1 S1b S2c M |
## Kapitel (2. Lernjahr = More! 2, 15 Kapitel Nr. 18 bis 32, ids `j2u1` bis `j2u15`, je ~47 Aufgaben, ~26 Karten; Dateien `module/j2uN.js`)
| Kap. | Thema | More! 2 | Lehrplanpunkte |
|---|---|---|---|
| j2u1 | Schulfächer, Present/Past Simple wiederholen | Unit 1 | H2b L2b G2a G2b Z2 S2c M |
| j2u2 | -ing/-ed-Adjektive, Past Simple Verneinung/Fragen, why/because | Unit 2 | H2b L2a G2a G2b Z2 S2b S2c M |
| j2u3 | Halloween, should/shouldn’t, Vorschläge | Unit 3 | H2b L2a G2b S2a S2b M K |
| j2u4 | Tiere vergleichen: Komparativ, as … as, Superlativ | Unit 4 | H2b L2a Z2 S2a S2b M |
| j2u5 | Gebäude, Wegbeschreibung | Unit 5 | H2a L2b G2a G2b S2a S2c M |
| j2u6 | Camp, have to / don’t have to | Unit 6 | H2a L2b G2b Z2 S2a S2c M |
| j2u7 | Wochenende, going to verneint, might, Einladungen | Unit 7 | H2a H2b L2b G2a G2b Z2 S2a S2c M |
| j2u8 | Science Fiction, Past Simple, Zeitangaben, -ed-Aussprache | Unit 8 | H2b L2a G2a Z2 S2a S2c M |
| j2u9 | Restaurant, some/any, one/ones | Unit 9 | H2a H2b L2b G2a G2b Z2 S2a S2c M |
| j2u10 | Familie, like + -ing, must/mustn’t | Unit 10 | H2a H2b L2a G2a G2b Z2 S2a M |
| j2u11 | Wohnen, whose, mine/yours, Possessiv-’s | Unit 11 | H2a L2b G2a G2b Z2 S2a M |
| j2u12 | Beschwerden, Present Perfect, Past Participles | Unit 12 | H2b L2a G2a G2b S2a S2c M |
| j2u13 | Wetter, will-Futur, Adverbien der Art und Weise | Unit 13 | H2a H2b L2b G2a Z2 S2a S2c M |
| j2u14 | Sport, Present Perfect mit already/yet/ever/never/just, been/gone, Bitten und Angebote | Unit 14 | H2b L2a G2a G2b Z2 S2a S2c M |
| j2u15 | Haustiere pflegen, So do I / Neither do I | Unit 15 | H2a H2b L2a G2a G2b Z2 S2a S2b M |
Neu im Verbtrainer: Zeit „Present Perfect“ (8 Verben, ab j2u12) und 14 weitere unregelmäßige Verben (`IRREG2`, ab j2u12). Kapitelnummern: `nr` = Position in `THEMEN` (en0 = 0, j2u1 = 18).
Noch offen: Unit-Themen aus Band 1 und 2 ohne eigenes Kapitel (Band 1: Körperteile Unit 3, Uhrzeitfragen im Alltag, Everyday English, Songs/Chants; Band 2: Everyday English, Songs und Gedichte, „The Twins“, „The Story of the Stones“, „Our Young World“, Sounds right nur teilweise).

## Kapitel (3. Lernjahr = More! 3, 14 Kapitel, ids `j3u1` bis `j3u14`, Dateien `module/j3uN.js`, je ~45 Aufgaben, ~24 Karten; Stand 18.12.2026)
| id | Thema | Buch | Lehrplan |
|---|---|---|---|
| j3u1 | Musik, Talentshow, Present/Past Simple wiederholen, Meinungen, E-Mail Konzert | Unit 1 | H3 L3a G3a G3b Z3 S3a S3b M |
| j3u2 | Past Continuous (when/while), Zufälle, Geschichte, /w/ vs /v/ | Unit 2 | H3 L3a L3b G3a Z3 S3a S3b M |
| j3u3 | Reisen, Zeitwörter (time linkers), schlechter Urlaub, E-Mail | Unit 3 | H3 L3a G3a G3b Z3 S3a S3b M K |
| j3u4 | Steigerung, much/nearly/as … as, Tiere, Filmkritik, Steckbrief | Unit 4 | H3 L3a L3b G3a Z3 S3a S3b M |
| j3u5 | First Conditional, unless, Aberglaube | Unit 5 | H3 L3a L3b G3a G3b Z3 S3a S3b M |
| j3u6 | Relativsätze, Orte in der Stadt, Ausflug planen, /ð/ vs /θ/ | Unit 6 | H3 L3a L3b G3a G3b Z3 S3a S3b M |
| j3u7 | Present Perfect mit for/since, Freundschaft, Gesundheit, Leserbrief | Unit 7 | H3 L3a L3b G3a G3b Z3 S3a S3b M |
| j3u8 | Past Simple vs Present Perfect, Erfindungen, E-Mail | Unit 8 | H3 L3a L3b G3a G3b Z3 S3a S3b M |
| j3u9 | be allowed to / let / make, Freizeit, Gruppendiskussion, Bericht | Unit 9 | H3 L3a L3b G3a Z3 S3a S3b M K |
| j3u10 | could / was able to / was allowed to, Kinderrechte, Flyer | Unit 10 | H3 L3a L3b G3a G3b Z3 S3a S3b M |
| j3u11 | Present Perfect Continuous, Kalifornien, Postkarte | Unit 11 | H3 L3a L3b G3a G3b Z3 S3a S3b M |
| j3u12 | Passiv (Present/Past, by), Naturkatastrophen, Brandschutz | Unit 12 | H3 L3a L3b G3a G3b Z3 S3a S3b M |
| j3u13 | Second Conditional, Dilemmas, Rat geben | Unit 13 | H3 L3a L3b G3a G3b Z3 S3a S3b M |
| j3u14 | be going to / will / Present Continuous, Safari, Zusammenfassung | Unit 14 | H3 L3a L3b G3a G3b Z3 S3a S3b S3c M |

## Kapitel (4. Lernjahr = More! 4, 14 Kapitel, ids `j4u1` bis `j4u14`, Dateien `module/j4uN.js`, je ~45 Aufgaben, ~24 Karten; Stand 18.12.2026)
Band 4 wurde zuerst gebaut (Wunsch des Nutzers); die Kapitel sind deshalb in sich verständlich, die Voraussetzungen (`voraus`) sind „weich“.
| id | Thema | Buch | Lehrplan |
|---|---|---|---|
| j4u1 | Irland, Past Continuous (while/when), Überraschung, Postkarte | Unit 1 | H4 L4a L4b G4a Z4a S4a S4b M K |
| j4u2 | Cyberkriminalität, Past Perfect, Beschwerden | Unit 2 | H4 L4a L4b G4a Z4a S4a S4b M |
| j4u3 | New York, indirekte Rede (Aussagen), say/tell, Zusammenfassung | Unit 3 | H4 L4a L4b G4a Z4a S4a S4b M |
| j4u4 | Berufe, indirekte Fragen (if/whether), Vorstellungsgespräch, Bewerbung | Unit 4 | H4 L4a L4b G4a Z4b S4a S4b M |
| j4u5 | Essen, Past Perfect mit just/after, Verbindungswörter, Rezept | Unit 5 | H4 L4a L4b G4a Z4a S4a S4b M |
| j4u6 | Adverbien der Art, Question Tags, Zustimmen/Widersprechen, Biografie | Unit 6 | H4 L4a L4b G4a Z4a S4a S4b M |
| j4u7 | Australien, Present Simple für die Zukunft, want/ask/tell someone to | Unit 7 | H4 L4a L4b G4a Z4a S4a S4b M |
| j4u8 | Present Perfect vs Past Simple, Erfahrungen, Entschuldigung | Unit 8 | H4 L4a L4b G4a Z4a S4a S4b M |
| j4u9 | might/may/could/must/can’t (Vermutungen), Aussehen, Hochzeitsbräuche | Unit 9 | H4 L4a L4b G4a Z4a S4a S4b M |
| j4u10 | 1st/2nd/3rd Conditional, Fair Trade, SDGs, Blogkommentar | Unit 10 | H4 L4a L4b G4a Z4a S4a S4b M |
| j4u11 | Reflexivpronomen, Buchgenres, Empfehlungen, Buchkritik | Unit 11 | H4 L4a L4b G4a Z4a S4a S4b M |
| j4u12 | Phrasal Verbs (trennbar/untrennbar), Weltraum, Bildergeschichte | Unit 12 | H4 L4a L4b G4a Z4a Z4b S4a S4b M |
| j4u13 | Vor- und Nachsilben, Ferienpläne, Blogeintrag, Wortbetonung | Unit 13 | H4 L4a L4b G4a Z4a Z4b S4a S4b M K |
| j4u14 | used to, Tierrechte, Gedicht und Haiku | Unit 14 | H4 L4a L4b G4a Z4a Z4b S4a S4b S4c M K |
Neu im Verbtrainer: Zeit „Past Perfect“ (8 Verben, ab j4u2). Die Seitenangaben je Unit (`MORE`) stammen aus dem Inhaltsverzeichnis der Verlags-Leseprobe.
Noch offen (Band 3 und 4): Unit-Themen ohne eigenes Kapitel (Everyday English, Songs und Gedichte, „Sounds right“ nur teilweise, Lesetexte des Buchs bewusst nicht abgebildet).

## Aufbau
- `quelle/app.template.html` Gerüst mit CSP; `schriften.css` (Fira Sans, Ubuntu als `data:`); `stil.css`.
- `quelle/teile/01-daten.js` (`LEHRPLAN`, `LERNJAHRE`, `THEMEN`, `MORE`, Kurzschreibweisen, `VERBEN`, `IRREG`), `02-text.js` (tolerante Prüfung), `04…11` Browser-Teile (Kern/Vorlesen, Aufgaben-Engine, Avatar, Seiten, Lernspiel, Vokabeln, Verben, Eltern, Router).
- `quelle/module/enN.js` Kapitel (Inhalt, `merke`, `fehler`, `eltern`, `karten`, `pool`), `enNz.js` Zusatz (weiterer Erklärabschnitt, mehr Aufgaben/Karten; lädt nach `enN.js`, Dateiname mit `z`).
- `bauen.mjs` prüft in Node (`--pruefen`: ≥15 Aufgaben, alle Typen inkl. Hören `H` und Diktat `D`, ≥8 Karten, `merke`/`fehler`/`eltern`/`lp`, Lösungen werden als richtig erkannt, keine doppelten Sortier-/Auswahlteile, Verbtabellen) und baut `index.html` (eingecheckt).
- Kurzschreibweisen: `A` Auswahl, `L`/`LX` Lücke (X = Kurz- und Langform unterschieden), `Z` Zuordnen, `K` Anklicken (`*Wort*`, ohne Satzzeichen im Stern), `S` Sortieren (Teile eindeutig), `H` Hören, `D` Diktat; Bausteine `E()`, `V()` (mit 🔊), `tab()`, `ul()`.
- Neues Kapitel: Eintrag in `THEMEN` (+ `MORE`), Datei `module/<id>.js`, `node bauen.mjs`.

## Englisch-Besonderheiten
- Tolerante Prüfung (`pruefeAntwort`): Groß/Klein und Satzzeichen egal, Kurz- = Langform (I’m = I am), fehlender Apostroph oder amerikanische Schreibung = „fast richtig“ (0,5). Keine Sonderzeichenleiste.
- Vorlesen: `speechSynthesis`, nur lokale englische Stimmen (en-GB zuerst), Tempo 0,9 / langsam 0,55; keine Online-Stimmen, keine Spracherkennung. Hinweis zur Stimmeninstallation in der App.
- Verbtrainer (`#/konjugieren`): Present Simple, Present Progressive, Present Perfect, ~64 unregelmäßige Verben (Past Simple / Past Participle). Vokabeltrainer (Leitner), Eltern-Modus mit Aussprache-Spickzettel, Lernspiel nach 100 % wie im Spanisch-Pfad.
- Lokal testen **nur aus einem Scratch-Ordner**: `index.html` kopieren, dort `python3 -m http.server <freier Port>`.

## Spielerische Aufgaben (Stand 18.12.2026)
- Neue Aufgabentypen in `01-daten.js` / `05-aufgaben.js`: `B` Bild-Quiz (großes Emoji als „Bild“, keine Bilddateien), `W` True or false (feste Reihenfolge True/False, Satz in `zeige`), `P` Paare verbinden (Typ `paare`, 4 bis 6 Paare, Paare eindeutig). Je Kapitel in `module/spiele1.js` (Band 1) und `spiele2.js` (Band 2) per `ergaenze(id, [...])` ergänzt (ca. 5 bis 7 je Kapitel, zusammen 207).
- Automatisch: Jede Übungsrunde bekommt zwei Aufgaben aus den Abfragekarten des Kapitels (`autoAufgaben` in `04-kern.js`): Paare verbinden und ein Hör-Wort (nur mit englischer Stimme). Doppelte Abfragekarten (gleicher englischer Text) werden beim Start je Kapitel entfernt.
- Lernspiel (nach 100 %): zusätzlich zu Memory, Blitz, Buchstabensalat jetzt **Ballon-Rätsel** (Wort/Wendung raten, 6 Fehler; auch Wendungen mit Leerzeichen und Apostroph), **True or false?** (stimmt die Übersetzung) und **Hör-Blitz** (Wort wird vorgelesen, Bedeutung wählen; nur mit lokaler englischer Stimme).
- Geprüft im Browser (Desktop und 375 px): alle 207 Spielaufgaben und 66 Auto-Aufgaben mit der Musterlösung = richtig; Ballon, True or false, Hör-Blitz gespielt, keine Konsolenfehler. Fachliche Prüfung durch die Lehrkraft steht aus (Emoji-Bilder: auf manchen Geräten sehen sie anders aus).

## Stand 18.12.2026
- Geprüft: `node bauen.mjs --pruefen` und Bau fehlerfrei (61 Kapitel, 3276 Aufgaben inkl. Spielaufgaben, 1489 Karten, 94 Verbtabellen). Browser-Test siehe unten (Band 3 und 4 beim Anlegen nur stichprobenartig im Browser geprüft). Nicht geprüft: iPad, jede Aufgabe einzeln im Browser.
- Offen: Auflage der Klasse bestätigen lassen; fachliche Prüfung aller Kapitel durch eine Englisch-Lehrkraft (alle Inhalte sind von Claude erstellt).
- Veröffentlichung siehe oben (GitHub Pages, Aktualisieren: `node bauen.mjs`, `index.html` committen, pushen).

## Prüfliste für die Englisch-Lehrkraft
- Passt die Reihenfolge zu dem, was die Klasse wirklich hatte (Units 1 bis 15)? Sind Kapitel zu groß oder zu klein?
- Aussprachehinweise (th, w/v, -ed als t/d/id, Betonung -teen/-ty, Wednesday/Tuesday) und Buchstabennamen („zed“).
- Uhrzeit: „half past six“ gegen deutsches „halb sieben“; Datum britisch (Tag zuerst), „at the weekend“.
- have got / have, Possessivbegleiter, ’s (Regeln und Beispiele), „some/any“, Zählbares und Nicht-Zählbares (en9).
- Present Simple (-s-Regeln), do/does-Fragen, Present Progressive (Schreibung der -ing-Form, Zustandsverben), Past Simple (-ed-Aussprache, didn’t/did), going to: vereinfachte Darstellungen ok?
- Britische Wörter: rubber, jumper, trainers, crisps/chips, mum, favourite, autumn.
- Wortschatzauswahl in `karten` (kein Abschreiben des Buchs; passt sie zum Stand der Klasse?), alle Hör-/Diktattexte, Zuordnungs- und Klickaufgaben (Eindeutigkeit der Lösungen).
- Verbtabellen und deutsche Formen in `VERBEN` / `IRREG`.
- Lehrplanzuordnung (`lp`) je Kapitel: stimmig?
- Band 2: Present Perfect (j2u12, j2u14) und der Unterschied zum Past Simple; been/gone; will/going to (j2u13); may/might/must/mustn’t/don’t have to (j2u6, j2u7, j2u10); So do I / Neither do I (j2u15); -ed-Aussprache (j2u8); Hinweise zu Halloween (j2u3, Allerheiligen) und Tierhaltung (j2u15) angemessen?
- Band 3 und 4 (neu): Past Continuous (j3u2, j4u1), First/Second/Third Conditional (j3u5, j3u13, j4u10), Relativsätze (j3u6), Present Perfect Continuous (j3u11), Passiv (j3u12), indirekte Rede (j4u3, j4u4), Past Perfect (j4u2, j4u5, auch im Verbtrainer), Phrasal Verbs (j4u12), used to (j4u14); Hinweise zu Aberglaube (j3u5), Kinderrechten (j3u10), Naturkatastrophen (j3u12), Dilemmas (j3u13), Cybercrime (j4u2), Tierrechten (j4u14) und Bräuchen (j4u9) angemessen und sachlich? Erfundene Personen, Filme und Firmen (z. B. „The Wild Pack“, „Maria Lang“) unbedenklich?
