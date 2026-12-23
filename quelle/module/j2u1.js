/* Schulfächer, Present Simple und Past Simple wiederholen. Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j2u1'), {
  lp: ['H2b', 'L2b', 'G2a', 'G2b', 'Z2', 'S2c', 'M'],
  inhalt: [
    { h: 'Schulfächer und der Stundenplan', html: `
      <p>Nach den Ferien beginnt die Schule wieder – und das ist ein guter Moment, um die wichtigsten Wörter rund um den Stundenplan (<i>timetable</i>) aufzufrischen. Im Englischen werden Schulfächer <b>mit Großbuchstaben</b> geschrieben, wenn sie als Namen stehen (<i>Maths, History, English</i>), und sie haben <b>keinen Artikel</b>: <i>I like Maths</i>, nicht „I like the Maths“.</p>
      ${tab(['English', 'Deutsch'], [
        [V('Maths'), 'Mathematik (britisch: mit -s!)'], [V('Biology') + ' · ' + V('Physics') + ' · ' + V('Chemistry'), 'Biologie · Physik · Chemie'], [V('Geography') + ' · ' + V('History'), 'Geografie · Geschichte'],
        [V('PE') + ' (Physical Education)', 'Bewegung und Sport'], [V('ICT') + ' (Information and Communication Technology)', 'Informatik / Computer'], [V('Art') + ' · ' + V('Music') + ' · ' + V('Drama'), 'Kunst · Musik · Theater'],
        [V('German') + ' · ' + V('English') + ' · ' + V('French'), 'Deutsch · Englisch · Französisch (Sprachen immer groß)']
      ])}
      <p>Wichtige Sätze für den Stundenplan: ${V('We have Maths on Monday.')} · ${V('My first lesson starts at eight.')} · ${V('What time does the lesson finish?')} · ${V('My favourite subject is Art.')} · ${V('I’m good at Science, but I’m not good at PE.')} Bei Wochentagen verwendest du <b>on</b> (<i>on Monday</i>), bei Uhrzeiten <b>at</b> (<i>at eight</i>).</p>
      <p><b>Britisch:</b> Man sagt <i>Maths</i> (nicht „Math“), <i>break</i> für die Pause und <i>lesson</i> für die Unterrichtsstunde. Für die große Pause sagen Schüler oft <i>break time</i>.</p>` },
    { h: 'Present Simple wiederholen', html: `
      <p>Das <b>Present Simple</b> verwendest du für <b>Gewohnheiten, Tatsachen und Stundenpläne</b>. Auf Deutsch benutzen wir dafür einfach die Gegenwart: „Ich gehe jeden Tag zu Fuß in die Schule.“ Im Englischen gilt dieselbe Idee, aber mit zwei festen Regeln:</p>
      ${ul([
        '<b>Bejahter Satz:</b> Grundform des Verbs, nur bei <b>he / she / it</b> kommt ein <b>-s</b> dazu: ' + V('She plays tennis.') + ' · ' + V('He studies French.') + ' · ' + V('The bus goes at eight.'),
        '<b>Verneinung und Frage</b> mit <b>do / does</b>: ' + V('I don’t like Physics.') + ' · ' + V('She doesn’t like Physics.') + ' · ' + V('Do you like Art?') + ' · ' + V('Does he play football?') + ' Nach <i>does</i> gibt es <b>kein -s mehr</b> am Verb!',
        '<b>Zeitangaben:</b> <i>every day, on Mondays, usually, often, never</i>. Häufigkeitswörter stehen <b>vor dem Verb</b>: ' + V('I often walk to school.') + ' – aber <b>nach</b> <i>am / is / are</i>: ' + V('She is always late.')
      ])}
      <p>Erzählend (erfunden): <i>Mia gets up at seven. She doesn’t eat a big breakfast, she usually has a banana and a glass of milk. Her school starts at eight. On Mondays she has Maths first. Her best friend Lena sits next to her, and they always share their pencils.</i> Siehst du alle Regeln? <i>gets, has, starts, has, sits, share</i> – bei Mia und Lena braucht das Verb ein -s (Lena <i>sits</i>), bei <i>they</i> nicht (<i>they share</i>).</p>` },
    { h: 'Past Simple wiederholen', html: `
      <p>Das <b>Past Simple</b> erzählt, was <b>abgeschlossen in der Vergangenheit</b> passiert ist – meist mit einer Zeitangabe wie <i>yesterday, last summer, two weeks ago, in 2023</i>. Im Deutschen erzählen wir das mündlich meist im Perfekt („Wir sind nach Italien gefahren“). Im Englischen nimmst du dafür das <b>Past Simple</b> (<i>We went to Italy.</i>) – nicht das Present Perfect, das kommt erst in ${kap('j2u12')}.</p>
      ${tab(['', 'Regelmäßig', 'Unregelmäßig'], [
        ['Aussage', V('We visited a castle.') + '<br>' + V('She studied a lot.'), V('We went to the sea.') + '<br>' + V('I saw a big fish.')],
        ['Verneinung', V('I didn’t watch TV.'), V('He didn’t go home.')],
        ['Frage', V('Did you enjoy it?'), V('Where did you go?')]
      ])}
      <p><b>Die wichtigste Regel:</b> Nach <i>did</i> und <i>didn’t</i> steht immer die <b>Grundform</b> – das Hilfsverb trägt schon die Vergangenheit. Falsch ist <s>${E('Did you went?')}</s>, richtig ist ${E('Did you go?')}.</p>
      <p>Schreibung der regelmäßigen Verben: Endung <b>-ed</b> (<i>play → played</i>), nach <b>-e</b> nur <b>-d</b> (<i>like → liked</i>), <b>Konsonant + y → -ied</b> (<i>study → studied</i>), und kurze Verben verdoppeln den Endkonsonanten (<i>stop → stopped</i>). Die unregelmäßigen Verben lernst du am besten im Verbtrainer: <i>go – went, see – saw, eat – ate, have – had, make – made, buy – bought</i>.</p>` },
    { h: 'Über die Ferien erzählen und eine E-Mail schreiben', html: `
      <p>Am ersten Schultag fragen Freunde einander: <i>Did you have a good summer? Where did you go? What did you do?</i> Mit den Mitteln aus diesem Kapitel kannst du gut antworten:</p>
      ${tab(['English', 'Deutsch'], [
        [V('I had a great holiday.'), 'Ich hatte tolle Ferien.'], [V('We stayed at my grandparents’ house.'), 'Wir waren im Haus meiner Großeltern.'], [V('We went swimming every day.'), 'Wir sind jeden Tag schwimmen gegangen.'],
        [V('The weather was hot and sunny.'), 'Das Wetter war heiß und sonnig.'], [V('I didn’t do any homework!'), 'Ich habe keine Hausübung gemacht!'], [V('I’m happy to be back at school.'), 'Ich freue mich, wieder in der Schule zu sein.']
      ])}
      <p>Eine E-Mail an einen Brieffreund (erfunden): <i>Hi Tom, thanks for your email! How was your holiday? Mine was great. We went to Croatia by car. We stayed in a small flat near the sea. Every morning we swam and in the afternoon we played volleyball. I also met a boy from Germany. We didn’t speak English all the time, but it was fun. Now I’m back at school. Today we have Maths, English and Art. Write soon! Best wishes, Nina</i></p>
      <p>So baust du eine solche E-Mail auf: <b>(1) Anrede</b> (<i>Hi Tom,</i>), <b>(2) Dank und Frage</b> (<i>Thanks for your email. How are you?</i>), <b>(3) Hauptteil</b> in Past Simple (<i>We went … We stayed …</i>), <b>(4) Gegenwart</b> (<i>Now I’m back at school.</i>), <b>(5) Schluss</b> (<i>Write soon! / Best wishes,</i>). Zeitwörter wie <i>first, then, after that, in the afternoon, the next day</i> halten die Geschichte zusammen.</p>` }
  ],
  merke: `<ul>
    <li><b>Schulfächer</b> groß schreiben, ohne Artikel: <i>I like Maths.</i> <i>on Monday</i>, <i>at eight</i>.</li>
    <li><b>Present Simple:</b> Grundform, bei he / she / it <b>-s</b>. Verneinung / Frage mit <b>do / does</b>, danach <b>ohne -s</b>.</li>
    <li><b>Past Simple:</b> <b>-ed</b> oder unregelmäßig (<i>went, saw</i>); Verneinung <b>didn’t</b> + Grundform, Frage <b>Did … + Grundform?</b></li>
    <li>Zeitsignale Vergangenheit: <i>yesterday, last week, two days ago</i>. Gewohnheit: <i>every day, usually, on Mondays</i>.</li></ul>`,
  fehler: `<p>Typisch: <s>${E('She like Art.')}</s> → ${E('She likes Art.')} · <s>${E('Does he likes Maths?')}</s> → ${E('Does he like Maths?')} · <s>${E('We goed to Italy.')}</s> → ${E('We went to Italy.')} · <s>${E('Did you went to school?')}</s> → ${E('Did you go to school?')} · <s>${E('I have Maths at Monday.')}</s> → ${E('I have Maths on Monday.')} · <s>${E('I like the Maths.')}</s> → ${E('I like Maths.')} · <s>${E('I am good in Maths.')}</s> → ${E('I’m good at Maths.')}</p>`,
  eltern: `<ul>
    <li>Dieses Kapitel ist eine <b>Wiederholung</b> aus der 1. Klasse (Present Simple, Past Simple). Wenn Ihr Kind sich unsicher fühlt, lohnt sich ein Blick auf die Kapitel ${BY.en8.nr}, ${BY.en9.nr}, ${BY.en10.nr}, ${BY.en15.nr} und ${BY.en16.nr}.</li>
    <li>Gute Übung für zu Hause: Das Kind erzählt auf Englisch den Stundenplan von morgen (<i>Tomorrow we have …</i>) oder die Ferien (<i>Last summer we went to …</i>).</li>
    <li>Häufige Fehlerquellen: das -s bei he / she / it, <i>do / does / did</i> plus Grundform und die Verwechslung von <i>on</i> (Tag) und <i>at</i> (Uhrzeit).</li>
    <li>Die Verbformen (<i>go – went, see – saw</i>) lassen sich im Verbtrainer abfragen.</li></ul>`,
  karten: [
    ['Maths', 'Mathematik'], ['Biology', 'Biologie'], ['Physics', 'Physik'], ['Chemistry', 'Chemie'], ['Geography', 'Geografie'], ['History', 'Geschichte'], ['PE (Physical Education)', 'Bewegung und Sport'], ['ICT', 'Informatik'],
    ['Art', 'Kunst'], ['Music', 'Musik'], ['Drama', 'Theater / Darstellendes Spiel'], ['timetable', 'Stundenplan'], ['lesson', 'Unterrichtsstunde'], ['break', 'Pause'], ['subject', 'Fach'],
    ['My favourite subject is Art.', 'Mein Lieblingsfach ist Kunst.'], ['I’m good at Maths.', 'Ich bin gut in Mathe.'], ['I’m not good at PE.', 'Ich bin nicht gut in Sport.'], ['What time does the lesson start?', 'Wann beginnt die Stunde?'],
    ['We have English on Tuesday.', 'Wir haben Englisch am Dienstag.'], ['Where did you go last summer?', 'Wohin bist du letzten Sommer gefahren?'], ['We went to Italy.', 'Wir sind nach Italien gefahren.'], ['two weeks ago', 'vor zwei Wochen'],
    ['every day', 'jeden Tag'], ['usually', 'normalerweise'], ['I didn’t do my homework.', 'Ich habe meine Hausübung nicht gemacht.']
  ],
  pool: [
    A('Wie sagst du „Wir haben am Montag Mathe“?', ['We have Maths on Monday.', 'We have Maths at Monday.', 'We has Maths on Monday.', 'We have Maths in Monday.'], 0, 'Wochentage: on; we → have.'),
    A('Welches Fach ist „Bewegung und Sport“?', ['PE', 'ICT', 'RE', 'Art'], 0, 'PE = Physical Education.'),
    A('Welches Fach ist „Geografie“?', ['Geography', 'History', 'Biology', 'Drama'], 0, 'Geography = Geografie.'),
    A('Welcher Satz ist richtig?', ['She likes Science.', 'She like Science.', 'She does likes Science.', 'She is like Science.'], 0, 'Bei she kommt ein -s.'),
    A('Wie fragst du „Mag er Geschichte?“', ['Does he like History?', 'Do he like History?', 'Does he likes History?', 'Is he like History?'], 0, 'Does + Grundform.'),
    A('Welcher Satz verneint richtig?', ['My brother doesn’t play football.', 'My brother don’t play football.', 'My brother doesn’t plays football.', 'My brother not play football.'], 0, 'doesn’t + Grundform.'),
    A('Welcher Satz ist richtig?', ['I often walk to school.', 'I walk often to school.', 'I walk to often school.', 'I walk to school often to.'], 0, 'Häufigkeitswörter stehen vor dem Verb.'),
    A('Wie sagst du „Letzten Sommer waren wir in Italien“?', ['Last summer we went to Italy.', 'Last summer we goed to Italy.', 'Last summer we go to Italy.', 'Last summer we are going to Italy.'], 0, 'go → went im Past Simple.'),
    A('Welche Vergangenheit von see ist richtig?', ['saw', 'seed', 'sawed', 'sees'], 0, 'see – saw.'),
    A('Wie fragst du „Wohin bist du gefahren?“', ['Where did you go?', 'Where you went?', 'Where did you went?', 'Where went you?'], 0, 'did + Grundform.'),
    A('Welcher Satz ist richtig?', ['I didn’t do my homework.', 'I didn’t did my homework.', 'I don’t did my homework.', 'I not did my homework.'], 0, 'didn’t + Grundform.'),
    A('Was bedeutet „two weeks ago“?', ['vor zwei Wochen', 'in zwei Wochen', 'zwei Wochen lang', 'jede zweite Woche'], 0, 'ago = vor (zeitlich).'),
    A('Welcher Satz steht im Present Simple?', ['She goes to school by bus every day.', 'She went to school by bus yesterday.', 'She was at school yesterday.', 'She didn’t go to school.'], 0, 'every day + goes = Gewohnheit.'),
    A('Wie sagst du „Mein Lieblingsfach ist Kunst“?', ['My favourite subject is Art.', 'My favourite subject are Art.', 'I favourite subject is Art.', 'Art is my favourite a subject.'], 0, 'My favourite subject is …'),
    A('Wie fragst du „Wann beginnt die erste Stunde?“', ['What time does the first lesson start?', 'What time the first lesson starts?', 'What time do the first lesson start?', 'When the first lesson does start?'], 0, 'What time does … + Grundform?'),
    A('Was bedeutet „I’m good at Maths“?', ['Ich bin gut in Mathe.', 'Ich mag Mathe nicht.', 'Ich habe Mathe gestern gemacht.', 'Ich bin in Mathe zu Hause.'], 0, 'be good at = gut sein in.'),
    Z('Ordne zu: Present Simple oder Past Simple?', ['Present Simple', 'Past Simple'], [['She plays tennis every Saturday.', 0], ['She played tennis last Saturday.', 1], ['We went to Spain.', 1], ['We go to school by bus.', 0], ['I didn’t see him.', 1], ['He doesn’t like fish.', 0]], 'every, usually = Present Simple; last, yesterday, went, didn’t = Past Simple.'),
    Z('Ordne die Fächer zu.', ['Naturwissenschaft', 'Sprache', 'Kreativ / Sport'], [['Biology', 0], ['Physics', 0], ['Chemistry', 0], ['German', 1], ['English', 1], ['French', 1], ['Art', 2], ['Music', 2], ['PE', 2], ['Drama', 2]], 'Biology, Physics, Chemistry = Naturwissenschaften.'),
    Z('Ordne die Zeitangaben zu.', ['Vergangenheit', 'Gewohnheit (Present Simple)'], [['yesterday', 0], ['last year', 0], ['three days ago', 0], ['every day', 1], ['on Mondays', 1], ['usually', 1]], 'yesterday, last, ago = Vergangenheit.'),
    Z('Ordne die englischen Wörter dem deutschen Fach zu.', ['Mathe', 'Geschichte', 'Geografie', 'Sport', 'Physik'], [['Maths', 0], ['History', 1], ['Geography', 2], ['PE', 3], ['Physics', 4], ['Mathematics', 0], ['Physical Education', 3]], 'PE ist die Abkürzung für Physical Education, also Sport. Das Fach Physik heißt Physics.'),
    L('We have Maths ___ Monday.', ['on'], 'Wochentag: on Monday.', 'Setze die fehlende Präposition ein.'),
    L('She ___ to school by bike. (go)', ['goes'], 'he / she / it: goes.', 'Setze das Verb in der richtigen Form ein.'),
    L('He ___ like Biology. (nicht)', ['doesn’t', 'does not'], 'doesn’t + Grundform.', 'Setze die Verneinung ein.'),
    L('___ you play the guitar? – No, I don’t.', ['Do', 'do'], 'Frage mit you: Do.', 'Setze das Hilfsverb ein.'),
    L('Last summer we ___ to Italy. (go)', ['went'], 'go – went.', 'Setze das Verb im Past Simple ein.'),
    L('I ___ a big ice cream. (eat)', ['ate'], 'eat – ate.', 'Setze das Verb im Past Simple ein.'),
    L('She didn’t ___ her homework. (do)', ['do'], 'Nach didn’t steht die Grundform.', 'Schreibe das Verb in der Grundform.'),
    L('___ you enjoy the holiday? – Yes, I did.', ['Did', 'did'], 'Frage im Past Simple: Did.', 'Setze das Hilfsverb ein.'),
    L('What time ___ your first lesson start?', ['does'], 'lesson = it → does.', 'Setze das Hilfsverb ein.'),
    L('We visited Paris two weeks ___. (vor zwei Wochen)', ['ago'], 'two weeks ago = vor zwei Wochen.', 'Setze das fehlende Wort ein.'),
    L('My mum ___ the news every evening. (watch)', ['watches'], 'watch → watches.', 'Setze das Verb in der richtigen Form ein.'),
    L('Yesterday I ___ a lot of animals. (see)', ['saw'], 'see – saw.', 'Setze das Verb im Past Simple ein.'),
    L('My sister ___ hard for the test yesterday. (study)', ['studied'], 'study → studied.', 'Setze das Verb im Past Simple ein.'),
    K('Klicke alle Verben im Past Simple an.', 'Last summer we *went* to Spain and *swam* in the sea and *visited* a castle', 'went, swam, visited sind Past Simple.'),
    K('Klicke alle Schulfächer an.', 'On Tuesday I have *Music* and *History* and then a long break', 'Music und History sind Fächer.'),
    K('Klicke alle Zeitangaben für die Vergangenheit an.', 'We went to the lake *yesterday* and two days *ago* we stayed at home', 'yesterday und ago zeigen die Vergangenheit.'),
    K('Klicke alle Verben mit -s (3. Person) an.', 'My brother *plays* football and my sister *studies* French but I walk the dog', 'plays und studies enden bei he / she mit -s.'),
    S('Ordne die Wörter zu einem Satz.', ['We', 'have', 'Maths', 'on', 'Monday'], 'We have Maths on Monday.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'time', 'does', 'the', 'lesson', 'start'], 'What time does the lesson start?', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'didn’t', 'do', 'my', 'homework'], 'I didn’t do my homework.', true),
    S('Ordne die Wörter zu einer Frage.', ['Where', 'did', 'you', 'go', 'last', 'summer'], 'Where did you go last summer?', true),
    S('Ordne die Wörter zu einem Satz.', ['She', 'usually', 'walks', 'to', 'school'], 'She usually walks to school.', true),
    H('On Tuesday we have Maths, English and Art.', 'Du hörst drei Fächer. Welches Fach kommt NICHT vor?', ['Music', 'Maths', 'English', 'Art'], 0, 'Genannt werden Maths, English und Art.'),
    H('Last summer I went to the sea with my cousins. We swam every day.', 'Was haben sie jeden Tag gemacht?', ['Sie sind geschwommen.', 'Sie sind gewandert.', 'Sie haben gelesen.', 'Sie haben gekocht.'], 0, 'swam = geschwommen.'),
    H('My lesson starts at eight and finishes at nine.', 'Wann beginnt die Stunde?', ['um acht', 'um neun', 'um sieben', 'um zehn'], 0, 'starts at eight.'),
    H('Does she like Science? – No, she doesn’t. She likes Art.', 'Welches Fach mag sie?', ['Kunst', 'Naturwissenschaft', 'Musik', 'Sport'], 0, 'She likes Art.'),
    D('My favourite subject is Geography.', ['My favourite subject is Geography.'], 'Mein Lieblingsfach ist Geografie.'),
    D('We have PE on Wednesday.', ['We have PE on Wednesday.'], 'Wir haben Sport am Mittwoch.'),
    D('Where did you go last summer?', ['Where did you go last summer?'], 'Wohin bist du letzten Sommer gefahren?'),
    D('I didn’t do my homework yesterday.', ['I didn’t do my homework yesterday.', 'I did not do my homework yesterday.'], 'Ich habe gestern meine Hausübung nicht gemacht.')
  ]
});
