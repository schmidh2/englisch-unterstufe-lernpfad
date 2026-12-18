/* More! 4, Unit 4: The world of work (Berufe, Fragen in der indirekten Rede, Bewerbung). Alle Texte, Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'j4u4'), {
  kurz: 'Berufe benennen, Fragen in der indirekten Rede wiedergeben (She asked if …), ein Vorstellungsgespräch führen und eine Bewerbung schreiben.',
  voraus: ['j4u3'],
  lp: ['H4', 'L4a', 'L4b', 'G4a', 'Z4a', 'Z4b', 'S4a', 'S4c', 'M'],
  inhalt: [
    { h: 'Berufe und Arbeit', html: `
      <p>Beim Beruf sagst du im Englischen <b>immer den Artikel</b>: <i>My mother is <b>a</b> nurse.</i> (nicht: <s>My mother is nurse</s>). Bei Vokalen heißt es <i>an</i>: <i>an engineer, an electrician</i>.</p>
      ${tab(['English', 'Deutsch'], [
        [V('doctor') + ' · ' + V('nurse') + ' · ' + V('dentist') + ' · ' + V('vet'), 'Arzt/Ärztin · Krankenpfleger/in · Zahnarzt/-ärztin · Tierarzt/-ärztin'],
        [V('teacher') + ' · ' + V('police officer') + ' · ' + V('firefighter') + ' · ' + V('pilot'), 'Lehrer/in · Polizist/in · Feuerwehrmann/-frau · Pilot/in'],
        [V('engineer') + ' · ' + V('electrician') + ' · ' + V('mechanic') + ' · ' + V('app developer'), 'Ingenieur/in · Elektriker/in · Mechaniker/in · App-Entwickler/in'],
        [V('journalist') + ' · ' + V('chef') + ' · ' + V('farmer') + ' · ' + V('shop assistant'), 'Journalist/in · Koch/Köchin · Landwirt/in · Verkäufer/in']
      ])}
      <p>Über die Arbeit sprechen: ${V('What do you do?')} (Was machst du beruflich?) · ${V('I work as a nurse.')} · ${V('I work in a hospital.')} · ${V('She works for a big company.')} · ${V('He works from home.')} · ${V('I like my job because it’s interesting.')} · ${V('The pay is good.')} (Das Gehalt ist gut.) · ${V('working hours')} (Arbeitszeiten).</p>` },
    { h: 'Fragen in der indirekten Rede', html: `
      <p>Auch <b>Fragen</b> kannst du wiedergeben. Dann gilt: Die Frage wird zu einem <b>normalen Aussagesatz</b> (<b>kein do / does / did</b>, <b>kein Fragezeichen</b>), und die Zeit rutscht wie in Unit 3 zurück. Je nach Frage brauchst du etwas anderes:</p>
      ${tab(['Frageart', 'Direkte Frage', 'Indirekte Frage'], [
        ['Ja/Nein-Frage → <b>if / whether</b>', V('“Do you like your job?”'), V('She asked me if I liked my job.')],
        ['Fragewort → Fragewort bleibt', V('“Where do you work?”'), V('He asked me where I worked.')],
        ['Fragewort mit Past Simple', V('“What did you study?”'), V('She asked what I had studied.')],
        ['mit will / can', V('“Can you start on Monday?”'), V('They asked if I could start on Monday.')]
      ])}
      <p><b>Achtung Wortstellung:</b> <s>${E('She asked me where did I work.')}</s> → ${E('She asked me where I worked.')} Nach <i>asked</i> steht <b>Subjekt vor Verb</b>, wie in einem normalen Satz. Außerdem: <i>asked</i> passt zu Fragen, <i>said / told</i> zu Aussagen, und <i>told</i> brauchst du bei Aufforderungen: <i>“Sit down,” she said. → She told me to sit down.</i></p>` },
    { h: 'Das Vorstellungsgespräch (job interview)', html: `
      <p>Bei einem <b>Vorstellungsgespräch</b> werden dir Fragen zu dir und deiner Eignung gestellt. Hier ein Mustergespräch (erfunden) für einen Ferialjob in einem Café:</p>
      <p><i>– Good morning. Please sit down. Why do you want this job? – I’d like to earn some money, and I enjoy working with people. – Have you got any experience? – Yes, I helped in my uncle’s shop last summer. – What are you good at? – I’m friendly, reliable and I learn quickly. – Can you work at weekends? – Yes, I can. – Thank you. We’ll call you next week.</i></p>
      ${tab(['Tipps', 'English'], [
        ['Pünktlich und freundlich sein', V('Thank you for inviting me.') + ' · ' + V('It’s nice to meet you.')],
        ['Stärken nennen', V('I’m reliable.') + ' · ' + V('I’m a good team player.') + ' · ' + V('I learn quickly.')],
        ['Erfahrung nennen', V('I have some experience in …') + ' · ' + V('I worked as a …')],
        ['Fragen stellen', V('What are the working hours?') + ' · ' + V('When will I hear from you?')]
      ])}
      <p>Wenn du etwas nicht verstanden hast: ${V('Sorry, could you repeat the question?')} · ${V('I’m not sure, but I think …')}.</p>` },
    { h: 'Eine Bewerbung (job application) schreiben', html: `
      <p>Eine <b>Bewerbung</b> ist formell: Du schreibst höflich, klar und in vollständigen Sätzen. Aufbau: Betreff – Anrede – warum du schreibst – deine Stärken und Erfahrung – Schluss mit Bitte um Antwort – Gruß.</p>
      <p>Muster (erfunden): <i>Subject: Summer job at the Sunny Café<br>Dear Sir or Madam,<br>I am writing to apply for the summer job at your café. I am fifteen years old and I live in Pressbaum. I am friendly and reliable, and I have some experience in helping at a shop. I can work at weekends and during the holidays. I enclose my CV. I would be happy to come for an interview.<br>I look forward to hearing from you.<br>Yours faithfully, Anna Berger</i></p>
      ${tab(['Teil', 'Formel'], [
        ['Anrede', V('Dear Sir or Madam,') + ' · ' + V('Dear Mr / Ms Smith,')],
        ['Grund', V('I am writing to apply for …') + ' · ' + V('I saw your advertisement for …')],
        ['Schluss', V('I look forward to hearing from you.') + ' · ' + V('Thank you for your time.')],
        ['Gruß', V('Yours faithfully,') + ' (bei Dear Sir or Madam) · ' + V('Yours sincerely,') + ' (bei Dear Mr Smith)']
      ])}
      <p><b>Aussprache (Sounds right):</b> Der Laut <b>/ə/</b> („Schwa“) ist der häufigste Vokal im Englischen und steht in unbetonten Silben: <i>teacher, doctor, about, a job</i>. Sprich ${V('doctor')} und ${V('teacher')} und achte auf das kurze, „faule“ <i>-er / -or</i>.</p>` }
  ],
  merke: `<ul>
    <li>Beruf: <b>immer mit Artikel</b>: <i>She is a nurse. He is an engineer.</i></li>
    <li><b>Fragen in der indirekten Rede:</b> Ja/Nein-Frage → <b>if / whether</b>; Fragewort bleibt; <b>Aussagesatz-Wortstellung, kein do / did, kein ?</b></li>
    <li><i>“Where do you work?” → He asked where I worked.</i> · <i>“Do you like it?” → She asked if I liked it.</i></li>
    <li>Aufforderung: <i>“Sit down!” → She told me to sit down.</i></li>
    <li>Bewerbung: <i>Dear Sir or Madam, I am writing to apply for … I look forward to hearing from you. Yours faithfully, …</i></li></ul>`,
  fehler: `<p>Typisch: <s>${E('My father is teacher.')}</s> → ${E('My father is a teacher.')} · <s>${E('She asked me where did I work.')}</s> → ${E('She asked me where I worked.')} · <s>${E('He asked me do I like my job.')}</s> → ${E('He asked me if I liked my job.')} · <s>${E('She asked if I liked my job?')}</s> (kein Fragezeichen) → ${E('She asked if I liked my job.')} · <s>${E('She told me sit down.')}</s> → ${E('She told me to sit down.')}</p>`,
  eltern: `<ul>
    <li>Bei <b>Berufen</b> vergessen Kinder gern den Artikel (<i>He is a doctor</i>), weil er im Deutschen fehlt („Er ist Arzt“).</li>
    <li>Die <b>Fragen in der indirekten Rede</b> unterscheiden sich vom Deutschen: Statt „ob“ steht <i>if / whether</i>, und die Wortstellung wird zur Satzstellung (<i>where I worked</i>, nicht <i>where did I work</i>).</li>
    <li>Üben Sie das <b>Vorstellungsgespräch</b> mit Ihrem Kind im Rollenspiel (Sie sind die Chefin oder der Chef). Der Musterdialog im Kapitel ist erfunden.</li>
    <li>Eine echte kleine Bewerbung (z. B. für einen Ferialjob) zu schreiben, ist eine schöne Übung. Bitte keine echten Daten ins Internet schreiben.</li></ul>`,
  karten: [
    ['doctor', 'Arzt, Ärztin'], ['nurse', 'Krankenpfleger/in'], ['dentist', 'Zahnarzt, Zahnärztin'], ['vet', 'Tierarzt, Tierärztin'], ['firefighter', 'Feuerwehrmann/-frau'], ['engineer', 'Ingenieur/in'],
    ['electrician', 'Elektriker/in'], ['mechanic', 'Mechaniker/in'], ['chef', 'Koch, Köchin'], ['journalist', 'Journalist/in'], ['farmer', 'Landwirt/in'], ['shop assistant', 'Verkäufer/in'],
    ['What do you do?', 'Was machst du beruflich?'], ['I work as a nurse.', 'Ich arbeite als Krankenpfleger/in.'], ['working hours', 'Arbeitszeiten'], ['pay', 'Bezahlung, Gehalt'], ['experience', 'Erfahrung'],
    ['reliable', 'zuverlässig'], ['interview', 'Vorstellungsgespräch'], ['apply for a job', 'sich um einen Job bewerben'], ['She asked if I liked it.', 'Sie fragte, ob es mir gefiel.'],
    ['He asked where I worked.', 'Er fragte, wo ich arbeitete.'], ['Dear Sir or Madam,', 'Sehr geehrte Damen und Herren,'], ['I look forward to hearing from you.', 'Ich freue mich auf Ihre Antwort.']
  ],
  pool: [
    A('Welcher Satz ist richtig?', ['My mother is a nurse.', 'My mother is nurse.', 'My mother is the nurse.', 'My mother nurse is.'], 0, 'Beruf mit Artikel: a nurse.'),
    A('Welcher Satz ist richtig?', ['He is an engineer.', 'He is a engineer.', 'He is engineer.', 'He is the engineer.'], 0, 'engineer beginnt mit Vokal: an.'),
    A('Wie fragst du „Was machst du beruflich?“', ['What do you do?', 'What are you doing?', 'What do you make?', 'What is your do?'], 0, 'What do you do?'),
    A('Wie lautet die indirekte Frage? “Do you like your job?” she asked.', ['She asked me if I liked my job.', 'She asked me did I like my job.', 'She asked me if do I like my job.', 'She asked me that I liked my job.'], 0, 'if + Aussagesatz, Zeit zurück.'),
    A('Wie lautet die indirekte Frage? “Where do you work?” he asked.', ['He asked me where I worked.', 'He asked me where did I work.', 'He asked me where I work do.', 'He asked me that where I worked.'], 0, 'Fragewort + Aussagesatz.'),
    A('Wie lautet die indirekte Frage? “What did you study?” she asked.', ['She asked what I had studied.', 'She asked what did I study.', 'She asked what I studied did.', 'She asked what I have studied.'], 0, 'Past Simple → Past Perfect.'),
    A('Wie lautet die indirekte Aufforderung? “Sit down,” she said.', ['She told me to sit down.', 'She told me sit down.', 'She said me to sit down.', 'She told me that sit down.'], 0, 'told + Person + to + Grundform.'),
    A('Welches Wort ersetzt „ob“ in der indirekten Frage?', ['if', 'that', 'what', 'do'], 0, 'if oder whether.'),
    A('Was bedeutet „reliable“?', ['zuverlässig', 'freundlich', 'schnell', 'berühmt'], 0, 'reliable = zuverlässig.'),
    A('Was bedeutet „experience“?', ['Erfahrung', 'Experiment', 'Prüfung', 'Erlebnis'], 0, 'experience = Erfahrung.'),
    A('Welche Anrede passt zu einem Brief an eine unbekannte Firma?', ['Dear Sir or Madam,', 'Hi guys,', 'Hello mate,', 'Dear friend,'], 0, 'formell: Dear Sir or Madam.'),
    A('Welcher Gruß passt zu „Dear Sir or Madam“?', ['Yours faithfully,', 'Yours sincerely,', 'Love,', 'See you!'], 0, 'Dear Sir or Madam → Yours faithfully.'),
    A('Was schreibst du am Ende einer Bewerbung?', ['I look forward to hearing from you.', 'Bye bye!', 'Write me soon, OK?', 'That’s all.'], 0, 'höflicher Schluss.'),
    A('Wie sagst du „Ich arbeite als Koch“?', ['I work as a chef.', 'I work like a chef.', 'I work chef.', 'I am work as chef.'], 0, 'work as a …'),
    A('Was passt zu einem Vorstellungsgespräch?', ['I’m a good team player.', 'I don’t like working with people.', 'I never arrive on time.', 'I don’t know.'], 0, 'positive Stärke nennen.'),
    Z('Welcher Beruf passt?', ['Gesundheit', 'Technik', 'Essen und Natur'], [['doctor', 0], ['nurse', 0], ['engineer', 1], ['electrician', 1], ['chef', 2], ['farmer', 2]], 'doctor, nurse / engineer, electrician / chef, farmer.'),
    Z('Direkte oder indirekte Frage?', ['direkte Frage', 'indirekte Frage'], [['Where do you work?', 0], ['She asked where I worked.', 1], ['Do you like it?', 0], ['He asked if I liked it.', 1], ['What did you study?', 0], ['She asked what I had studied.', 1]], 'indirekt: Aussagesatz, kein Fragezeichen.'),
    Z('Formell oder informell?', ['formell', 'informell'], [['Dear Sir or Madam,', 0], ['Hi Tom!', 1], ['Yours faithfully,', 0], ['See you soon!', 1], ['I look forward to hearing from you.', 0], ['Write soon!', 1]], 'Bewerbung = formell.'),
    Z('Wer arbeitet wo?', ['im Krankenhaus', 'in der Schule', 'in der Küche'], [['nurse', 0], ['doctor', 0], ['teacher', 1], ['headteacher', 1], ['chef', 2], ['cook', 2]], 'hospital / school / kitchen.'),
    L('She asked me ___ I liked my job. (ob)', ['if', 'whether'], 'if / whether = ob.', 'Setze das fehlende Wort ein.'),
    L('He asked me ___ I worked. (wo)', ['where'], 'where = wo.', 'Setze das fehlende Wort ein.'),
    L('She asked what I ___ studied. (had)', ['had'], 'Past Perfect.', 'Setze das fehlende Wort ein.'),
    L('He told me ___ sit down. (to)', ['to'], 'told + me + to + Grundform.', 'Setze das fehlende Wort ein.'),
    L('My father is ___ engineer. (a / an)', ['an'], 'engineer beginnt mit einem Vokal.', 'Setze a oder an ein.'),
    L('My aunt is ___ vet. (a / an)', ['a'], 'vet beginnt mit einem Konsonanten.', 'Setze a oder an ein.'),
    L('I work ___ a nurse. (als)', ['as'], 'work as a …', 'Setze das fehlende Wort ein.'),
    L('Dear Sir or Madam, I am ___ to apply for the job. (schreiben)', ['writing'], 'I am writing to apply.', 'Setze die -ing-Form ein.'),
    L('I look forward ___ hearing from you.', ['to'], 'look forward to + -ing.', 'Setze das fehlende Wort ein.'),
    L('Yours ___ (bei Dear Sir or Madam)', ['faithfully'], 'Yours faithfully.', 'Setze das fehlende Wort ein.'),
    L('I’m ___ and always arrive on time. (zuverlässig)', ['reliable'], 'reliable = zuverlässig.', 'Setze das fehlende Wort ein.'),
    L('She asked ___ I could start on Monday. (ob)', ['if', 'whether'], 'if = ob.', 'Setze das fehlende Wort ein.'),
    K('Klicke alle Berufe an.', 'My mother is a *nurse* and my father is a *mechanic* and my aunt is a *vet*', 'nurse, mechanic, vet.'),
    K('Klicke alle Wörter an, die eine indirekte Frage einleiten.', 'She *asked* me *if* I liked it and he asked me *where* I worked and they asked *whether* I could come', 'asked, if, where, whether.'),
    K('Klicke die Stärken an, die in eine Bewerbung passen.', 'I am *reliable* and *friendly* and I *learn* *quickly* but I am often late', 'reliable, friendly, learn, quickly.'),
    K('Klicke die formellen Wörter an.', '*Dear* Sir or Madam I look *forward* to hearing from you *Yours* faithfully', 'Dear, forward, Yours.'),
    S('Ordne die Wörter zu einem Satz.', ['She', 'asked', 'me', 'if', 'I', 'liked', 'my', 'job'], 'She asked me if I liked my job.', true),
    S('Ordne die Wörter zu einem Satz.', ['He', 'asked', 'where', 'I', 'worked'], 'He asked where I worked.', true),
    S('Ordne die Wörter zu einem Satz.', ['I', 'am', 'writing', 'to', 'apply', 'for', 'the', 'job'], 'I am writing to apply for the job.', true),
    S('Ordne die Wörter zu einer Frage.', ['What', 'are', 'the', 'working', 'hours'], 'What are the working hours?', true),
    H('Good morning. Please sit down. Why do you want this job? – I’d like to earn some money, and I enjoy working with people.', 'Warum möchte die Person den Job?', ['Sie möchte Geld verdienen und arbeitet gern mit Menschen.', 'Sie hat viel Freizeit.', 'Sie möchte reisen.', 'Ihre Eltern wollen es.'], 0, 'earn money, work with people.'),
    H('She asked me if I could work at weekends, and I said yes.', 'Was fragte sie?', ['ob die Person am Wochenende arbeiten kann', 'ob die Person Hunger hat', 'wo die Person wohnt', 'wie alt die Person ist'], 0, 'work at weekends.'),
    H('My uncle is a firefighter and my aunt is a vet.', 'Was ist der Onkel von Beruf?', ['Feuerwehrmann', 'Tierarzt', 'Koch', 'Lehrer'], 0, 'firefighter = Feuerwehrmann.'),
    D('What do you do?', ['What do you do?'], 'Was machst du beruflich?'),
    D('She asked me if I liked my job.', ['She asked me if I liked my job.', 'She asked me if I liked my job'], 'Sie fragte mich, ob mir mein Job gefiel.'),
    D('I look forward to hearing from you.', ['I look forward to hearing from you.', 'I look forward to hearing from you'], 'Ich freue mich auf Ihre Antwort.')
  ]
});
