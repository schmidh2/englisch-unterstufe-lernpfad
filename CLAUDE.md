# Englisch-Lernpfad Unterstufe – Projektnotizen

Selbstlern-Seite Englisch, AHS-Unterstufe (1. bis 4. Klasse), Lehrbuch „More!“ (Helbling), von Mag. Harald Schmidt (Gymnasium Sacré Coeur Pressbaum), privat, nichtkommerziell. **Völlig getrennt** von Deutsch, Digitale Grundbildung, Spanisch, Französisch, Textsortenatlas (dort nichts ändern). Technik = Kopie des Spanisch-Pfads (`../spanisch-unterstufe-lernpfad`), angepasst.

## Wichtig
- **Alle Inhalte stammen von Claude und müssen vor dem Einsatz von einer Englisch-Lehrkraft geprüft werden** (Liste unten).
- **Urheberrecht:** nichts aus „More!“ übernommen (keine Texte, Dialoge, Bilder, Vokabellisten). Nur Gliederung (Unit-Titel, Seiten, Grammatikthemen). Alle Sätze, Dialoge, Aufgaben sind erfunden. Die Kinder tippen Buchvokabeln selbst im Vokabeltrainer ein.
- Britisches Englisch (Helbling-Buch, Beispiele Cotswold/£; `AME`-Liste in `02-text.js`: amerikanische Schreibung = „fast richtig“).
- Öffentlich über GitHub Pages, **ohne Passwort, ohne Verschlüsselung**. Repo und Veröffentlichung **erst nach Rückfrage**. Bis dahin nur lokales Git. Datenschutz: keine externen Anfragen (CSP), keine Spracherkennung, kein Mikrofon, Fortschritt nur `localStorage` (`eng.v1`, Vokabel-Sicherung `ENGV1:`).
- Commits enden mit `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`; anonyme GitHub-Adresse, keine Angaben zu Kindern/Familie.

## Quellen (Stand 17.12.2026)
- **Lehrplan:** Verordnung über die Lehrpläne der allgemeinbildenden höheren Schulen, BGBl. Nr. 88/1985 idF BGBl. II Nr. 323/2026, RIS-Fassung vom 17.12.2026 (https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008568). Anlage A, Achter Teil „Lehrpläne der einzelnen Unterrichtsgegenstände“, A. Pflichtgegenstände, 1. Unterstufe, **Erste Lebende Fremdsprache**, Kompetenzbeschreibungen 1. bis 4. Klasse (Lehrplan 2023).
- **Buch „More!“** (Helbling, Puchta/Holzmann u. a., Student’s Book 1 bis 4, laut Verlagsvermerk für den Englischunterricht der Unterstufe nach Lehrplan 2023 approbiert): Inhaltsverzeichnis aus den frei abrufbaren Verlags-Probe-PDFs (abgerufen 17.12.2026):
  - Band 1: https://www.helbling.com/sites/default/files/media/documents/371140000_Demo_1.pdf (15 Units, S. 4–7)
  - Band 2: https://www.helbling.com/sites/default/files/media/documents/371140021_Demo.pdf (15 Units)
  - Band 3: https://www.helbling.com/sites/default/files/media/documents/371140272_Demo.pdf (14 Units)
  - Band 4: https://www.helbling.com/sites/default/files/media/documents/371140414_MORE_4_SB_E-Book_WZ.pdf (14 Units)
- **Belegt:** Band 1 vollständig (Unit-Titel, Seiten, Vokabel- und Grammatikangaben je Unit). Band 2: Unit-Titel und Seiten belegt; die **Grammatikzuordnung je Unit ist aus der (durcheinandergeratenen) Textextraktion geschätzt**. Band 3 und 4: nur Unit-Titel (Band 3 Unit 1 bis 4 ohne Seiten); Seiten für Band 4 aus dem Verzeichnis. Die Platzhalter `j2u…`, `j3u…`, `j4u…` sind noch ohne Kapitel.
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
Noch offen: 2. bis 4. Lernjahr (43 Platzhalter), Unit-Themen aus Band 1 ohne eigenes Kapitel (Körperteile Unit 3, Uhrzeitfragen im Alltag, Everyday English, Songs/Chants).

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
- Verbtrainer (`#/konjugieren`): Present Simple, Present Progressive, ~50 unregelmäßige Verben (Past Simple / Past Participle). Vokabeltrainer (Leitner), Eltern-Modus mit Aussprache-Spickzettel, Lernspiel nach 100 % wie im Spanisch-Pfad.
- Lokal testen **nur aus einem Scratch-Ordner**: `index.html` kopieren, dort `python3 -m http.server <freier Port>`.

## Stand 17.12.2026
- Geprüft: `node bauen.mjs --pruefen` und Bau fehlerfrei; im Browser (Desktop) alle Kapitel- und Übungsrouten sowie Vokabeln, Verben, Eltern, Vorlesen, Avatar, Datenschutz ohne Konsolenfehler; Stimme „Daniel“ (en-GB) vorhanden. Nicht geprüft: iPad, jede Aufgabe einzeln im Browser, Handybreite.
- Offen: Repo/Pages erst nach Rückfrage; 2. bis 4. Lernjahr; Auflage der Klasse bestätigen lassen.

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
