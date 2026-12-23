/* Wochenpflege: laufend ergänzte Aufgaben und Abfragekarten (eigene Sätze). Lädt nach allen Kapiteln. */
const mehrKarten = (id, k) => BY[id].karten.push(...k);
/* 21.12.2026 */
ergaenze('en0', [
  A('Welcher Buchstabe wird in „write“ nicht gesprochen?', ['w', 'r', 't', 'i'], 0, 'Man spricht nur „rait“; das w ist stumm. (Das e am Ende hört man auch nicht, es steht hier nicht zur Wahl.)'),
  A('Welches Wort beginnt mit demselben Laut wie „city“?', ['sun', 'cat', 'shoe', 'king'], 0, 'Das c in „city“ klingt wie s in „sun“.'),
  L('What’s this ___ English? (auf)', 'in', 'auf Englisch = in English.'),
  K('Klicke alle Wörter an, die mit einem k-Laut beginnen.', '*cake* city *kitchen* knee *colour*', 'Bei „city“ hörst du s, bei „knee“ ist das k stumm.'),
  H('A, N, N, A', 'Du hörst einen Namen buchstabiert. Wie heißt er?', ['Anna', 'Emma', 'Hanna', 'Ella'], 0, 'A – N – N – A = Anna.')
]);
ergaenze('en2', [
  A('Welche Zahl kommt nach „nineteen“?', ['twenty', 'ninety', 'eighteen', 'twelve'], 0, 'nineteen = 19, twenty = 20.'),
  L('My sister is five years ___ . (alt)', 'old', 'Beim Alter: … years old.'),
  L('100 = a ___', 'hundred', 'a hundred = hundert.'),
  S('Ordne die Wörter zu einem Satz.', ['My', 'cousin', 'is', 'sixteen', 'years', 'old.'], 'My cousin is sixteen years old.'),
  H('Eighteen plus two is twenty.', 'Du hörst eine Rechnung. Welche ist es?', ['18 + 2 = 20', '80 + 2 = 82', '8 + 12 = 20', '18 − 2 = 16'], 0, 'eighteen = 18, eighty = 80.')
]);
ergaenze('j3u3', [
  A('Welches Wort passt? The parcel had a ___ of two days.', ['delay', 'stamp', 'label', 'van'], 0, 'delay = Verspätung.'),
  L('We got ___ in the old town because we had no map. (verirrt)', 'lost', 'get lost – got lost = sich verirren.'),
  L('___ dinner, we talked about our day. (während)', 'During', 'Vor einem Nomen steht during, vor einem ganzen Satz while.'),
  S('Ordne die Wörter zu einem Satz.', ['As', 'soon', 'as', 'we', 'arrived,', 'I', 'texted', 'my', 'dad.'], 'As soon as we arrived, I texted my dad.'),
  D('We waited until midnight.', 'We waited until midnight.', 'until = bis.')
]);
mehrKarten('en0', [['letter', 'Buchstabe'], ['word', 'Wort'], ['repeat', 'wiederholen'], ['spell', 'buchstabieren']]);
mehrKarten('en2', [['twelve', 'zwölf'], ['twenty', 'zwanzig'], ['eighty', 'achtzig'], ['number', 'Zahl, Nummer']]);
mehrKarten('j3u3', [['sender', 'Absender/in'], ['warehouse', 'Lager'], ['letterbox', 'Briefkasten'], ['damaged', 'beschädigt']]);

/* 23.12.2026 */
ergaenze('j3u2', [
  L('While Mia ___ (do) her homework, the lights went out.', 'was doing', 'Lange Handlung mit while: Past Continuous (was + -ing).'),
  A('Welche Form passt? We ___ football when it started to snow.', ['were playing', 'played always', 'are playing', 'was playing'], 0, 'we → were; das Spielen lief schon, als es zu schneien begann.'),
  S('Ordne die Wörter zu einer Frage.', ['What', 'were', 'you', 'doing', 'at', 'eight', 'o’clock?'], 'Fragewort + was/were + Person + -ing.'),
  L('I ___ (not listen), so I didn’t hear the question.', ['wasn’t listening', 'was not listening'], 'wasn’t / was not + -ing.'),
  W('„Suddenly“ heißt „plötzlich“.', true, 'suddenly = plötzlich.')
]);
ergaenze('j3u5', [
  L('If you ___ (help) me, we’ll finish before lunch.', 'help', 'Im if-Satz steht Present Simple, im Hauptsatz will.'),
  A('Which sentence is correct?', ['If it is sunny, we’ll have a picnic.', 'If it will be sunny, we have a picnic.', 'If it is sunny, we had a picnic.', 'If it was sunny, we’ll have a picnic.'], 0, 'First Conditional: if + Present Simple, will + Grundform.'),
  L('We’ll miss the bus ___ we hurry. (außer wenn)', 'unless', 'unless = if … not.'),
  S('Ordne die Wörter zu einem Satz.', ['I’ll', 'call', 'you', 'if', 'the', 'train', 'is', 'late.'], 'Hauptsatz zuerst: dann steht kein Beistrich vor if.'),
  Z('if-Satz oder Hauptsatz?', ['if-Satz', 'Hauptsatz'], [['if I find your key', 0], ['I’ll send you a message', 1], ['if she has time', 0], ['she will join us', 1]], 'will steht im Hauptsatz, nicht nach if.')
]);
ergaenze('j3u6', [
  L('A baker is a person ___ makes bread.', ['who', 'that'], 'Für Personen: who (auch that).'),
  L('That’s the shop ___ I bought my new pens. (wo)', 'where', 'where = wo (Ort).'),
  L('I have a friend ___ mother is a pilot. (dessen/deren)', 'whose', 'whose zeigt Besitz.'),
  A('Which word fits? This is the bus ___ goes to the castle.', ['which', 'who', 'where', 'whose'], 0, 'Für Dinge: which.'),
  S('Ordne die Wörter zu einem Satz.', ['The', 'park', 'which', 'we', 'like', 'is', 'near', 'the', 'river.'], 'The park which we like is near the river.')
]);
ergaenze('j3u7', [
  L('We have known each other ___ first grade. (seit)', 'since', 'since + Zeitpunkt.'),
  L('My brother has had a cold ___ three days. (seit)', 'for', 'for + Zeitraum.'),
  Z('for oder since?', ['for', 'since'], [['two weeks', 0], ['Monday', 1], ['ten minutes', 0], ['last summer', 1], ['a long time', 0]], 'for: Zeitraum; since: Beginn.'),
  A('How do you say „Ich wohne seit 2021 hier“?', ['I have lived here since 2021.', 'I live here since 2021.', 'I am living here for 2021.', 'I lived here since 2021.'], 0, 'Dauer bis jetzt: Present Perfect.'),
  L('___ long have you had your bike?', 'How', 'How long …? fragt nach der Dauer.')
]);
ergaenze('j3u8', [
  L('I ___ (see) that film last Friday.', 'saw', 'last Friday: abgeschlossene Zeit, Past Simple.'),
  L('She has never ___ (fly) in a helicopter.', 'flown', 'never ohne Zeitpunkt: Present Perfect (has + flown).'),
  Z('Past Simple oder Present Perfect?', ['Past Simple', 'Present Perfect'], [['yesterday', 0], ['in 2019', 0], ['so far', 1], ['not yet', 1], ['two hours ago', 0]], 'Fertiger Zeitpunkt → Past Simple; Verbindung zu jetzt → Present Perfect.'),
  A('Which question is correct?', ['When did you buy your phone?', 'When have you bought your phone?', 'When you bought your phone?', 'When did you bought your phone?'], 0, 'Frage mit when: Past Simple, did + Grundform.'),
  W('The sentence „I have been to Rome last year.“ is correct.', false, 'Mit „last year“ steht Past Simple: I went to Rome last year.')
]);
ergaenze('j3u12', [
  L('Many cards ___ sold at the school fair last week.', 'were', 'Passiv in der Vergangenheit: was/were + 3. Form; cards ist Mehrzahl.'),
  L('The machine is ___ (test) every month.', 'tested', 'is + 3. Form.'),
  A('Which sentence is passive?', ['The road was closed by the police.', 'The police closed the road.', 'The police were closing the road.', 'The police have a car.'], 0, 'was + closed + by …'),
  S('Ordne die Wörter zu einem Passivsatz.', ['The', 'lost', 'dog', 'was', 'found', 'by', 'two', 'children.'], 'was found by = wurde gefunden von.'),
  L('All the windows are ___ (break).', 'broken', 'break – broke – broken.')
]);
ergaenze('j3u13', [
  L('If I ___ (have) a garden, I would grow tomatoes.', 'had', 'Second Conditional: if + Past Simple, would + Grundform.'),
  L('What would you do if you ___ (find) a wallet?', 'found', 'find – found.'),
  A('Which sentence gives advice?', ['If I were you, I would tell the truth.', 'I told the truth yesterday.', 'Tell me the time, please.', 'I am you.'], 0, 'If I were you, … = Ich an deiner Stelle …'),
  S('Ordne die Wörter zu einem Satz.', ['I', 'would', 'ask', 'a', 'friend', 'if', 'things', 'got', 'difficult.'], 'would im Hauptsatz, Past Simple nach if.'),
  Z('Welcher Satz ist First, welcher Second Conditional?', ['First (möglich)', 'Second (nur gedacht)'], [['If it rains, I’ll take an umbrella.', 0], ['If I were a bird, I would fly south.', 1], ['If you call, I’ll answer.', 0], ['If I had a robot, it would tidy my room.', 1]], 'First: will. Second: would.')
]);
ergaenze('j4u3', [
  L('„I am hungry,“ said Ben. → Ben said that he ___ hungry.', 'was', 'In der indirekten Rede rückt am/is zu was.'),
  L('„I can swim,“ she said. → She said that she ___ swim.', 'could', 'can → could.'),
  L('He ___ me that the museum was closed. (sagte)', 'told', 'tell + Person: He told me. say steht ohne direkte Person.'),
  A('„We will come tomorrow.“ → They said that they would come …', ['the next day', 'yesterday', 'the day before', 'last day'], 0, 'tomorrow → the next day.'),
  S('Ordne die Wörter zu einem Satz.', ['She', 'said', 'that', 'she', 'had', 'a', 'new', 'bike.'], '„I have …“ wird zu „she had …“.')
]);
ergaenze('j4u4', [
  L('She asked me ___ I liked working in a team. (ob)', ['if', 'whether'], 'Indirekte Ja/Nein-Frage: if oder whether.'),
  A('„Where do you live?“ → He asked me where …', ['I lived.', 'did I live.', 'do I live.', 'lived I.'], 0, 'In der indirekten Frage: normale Wortstellung ohne do/did.'),
  S('Ordne die Wörter zu einer höflichen Frage.', ['Can', 'you', 'tell', 'me', 'when', 'the', 'shop', 'opens?'], 'Nach „Can you tell me …“ folgt die Wortstellung eines Aussagesatzes.'),
  L('I would like to apply ___ the job as a shop assistant.', 'for', 'apply for a job = sich um eine Stelle bewerben.'),
  W('„She asked what did I want.“ is correct English.', false, 'Richtig: She asked what I wanted.')
]);
ergaenze('j4u10', [
  L('If we had left earlier, we ___ have caught the train.', ['would', 'could', 'might'], 'Third Conditional: would/could/might have + 3. Form.'),
  L('If I ___ (know) about the long queue, I would have come earlier.', 'had known', 'if + Past Perfect.'),
  Z('Welcher Conditional?', ['1st', '2nd', '3rd'], [['If you ask, we will help.', 0], ['If I were rich, I would share.', 1], ['If she had asked, I would have helped.', 2], ['If we plan ahead, we will waste less.', 0]], '1st: will; 2nd: would; 3rd: would have.'),
  A('What does „run out of milk“ mean?', ['keine Milch mehr haben', 'Milch verschütten', 'Milch holen', 'zu viel Milch haben'], 0, 'run out of = ausgehen.'),
  S('Ordne die Wörter zu einem Satz.', ['If', 'everyone', 'helped,', 'the', 'park', 'would', 'be', 'cleaner.'], '2nd Conditional: helped … would be.')
]);
mehrKarten('j3u2', [['neighbour', 'Nachbar, Nachbarin'], ['stranger', 'Fremder, Fremde'], ['remember', 'sich erinnern'], ['surprise', 'Überraschung']]);
mehrKarten('j3u5', [['biscuit', 'Keks'], ['butter', 'Butter'], ['umbrella', 'Regenschirm'], ['hurry', 'sich beeilen']]);
mehrKarten('j3u6', [['library', 'Bibliothek'], ['fountain', 'Brunnen'], ['station', 'Bahnhof'], ['corner', 'Ecke']]);
mehrKarten('j3u7', [['advice', 'Rat'], ['argument', 'Streit'], ['forgive', 'verzeihen'], ['cough', 'Husten']]);
mehrKarten('j3u8', [['battery', 'Batterie, Akku'], ['handle', 'Griff, Kurbel'], ['attic', 'Dachboden'], ['wheel', 'Rad']]);
mehrKarten('j3u12', [['glue', 'Klebstoff'], ['cardboard', 'Karton'], ['apron', 'Schürze'], ['overnight', 'über Nacht']]);
mehrKarten('j3u13', [['truth', 'Wahrheit'], ['promise', 'versprechen, Versprechen'], ['mistake', 'Fehler'], ['borrow', 'sich ausleihen']]);
mehrKarten('j4u3', [['headline', 'Schlagzeile'], ['interview', 'Interview'], ['fact', 'Tatsache'], ['explain', 'erklären']]);
mehrKarten('j4u4', [['salary', 'Gehalt'], ['training', 'Ausbildung, Schulung'], ['skill', 'Fähigkeit'], ['application', 'Bewerbung']]);
mehrKarten('j4u10', [['change', 'Wechselgeld; ändern'], ['bill', 'Rechnung'], ['receipt', 'Kassabon'], ['opening hours', 'Öffnungszeiten']]);
