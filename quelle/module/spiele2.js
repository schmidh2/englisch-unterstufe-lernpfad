/* Spielerische Zusatzaufgaben für das 2. Lernjahr (Bild-Quiz, True or false, Paare verbinden) */
ergaenze('j2u1', [
  B('🧪', 'Which school subject is this?', ['Science', 'History', 'Music', 'Art'], 0, 'Science = Naturwissenschaften.'),
  B('🎨', 'Which school subject is this?', ['Art', 'Maths', 'Geography', 'PE'], 0, 'Art = Kunst.'),
  B('➗', 'Which school subject is this?', ['Maths', 'Music', 'English', 'History'], 0, 'Maths = Mathematik (britisch).'),
  W('“Maths” is the British short form of “mathematics”.', true, 'In den USA heißt es math.'),
  W('“Geography” is about maps and countries.', true, 'Geography = Geografie.'),
  P(null, [['History', 'Geschichte'], ['Geography', 'Geografie'], ['Music', 'Musik'], ['Art', 'Kunst'], ['PE', 'Turnen']])
]);
ergaenze('j2u2', [
  B('🥱', 'The film is …', ['boring', 'bored', 'bore', 'borrow'], 0, 'Die Sache ist boring, du bist bored.'),
  B('🤩', 'I’m … about the trip.', ['excited', 'exciting', 'excite', 'excites'], 0, 'Du bist excited, die Reise ist exciting.'),
  W('We say “The lesson is boring” (not “bored”).', true, '-ing beschreibt die Sache.'),
  W('“I’m interested” means that I want to know more about something.', true, 'interested = interessiert.'),
  W('The Past Simple of “play” is “played”.', true, 'play → played.'),
  P(null, [['boring', 'langweilig'], ['bored', 'gelangweilt'], ['exciting', 'spannend'], ['excited', 'aufgeregt'], ['interesting', 'interessant']])
]);
ergaenze('j2u3', [
  B('🎈', 'What is this?', ['a balloon', 'an apple', 'a ball', 'a lamp'], 0, 'balloon = Luftballon.'),
  B('🍿', 'What is this?', ['popcorn', 'soup', 'bread', 'cheese'], 0, 'popcorn = Popcorn.'),
  B('🔊', 'The music is very …', ['loud', 'quiet', 'sweet', 'cold'], 0, 'loud = laut.'),
  W('“Should” is used for advice.', true, 'You should … = Du solltest …'),
  W('After “should” we use the base form: You should go.', true, 'should + Grundform.'),
  W('“Shouldn’t” means “müssen”.', false, 'shouldn’t = sollte nicht.'),
  P(null, [['guest', 'Gast'], ['balloon', 'Luftballon'], ['prize', 'Preis'], ['invitation', 'Einladung'], ['speaker', 'Lautsprecher']])
]);
ergaenze('j2u4', [
  B('🍉', 'A melon is ___ than an orange.', ['bigger', 'big', 'biggest', 'more big'], 0, 'Komparativ: big → bigger.'),
  B('🍋', 'A lemon is ___ than a cherry.', ['more sour', 'most sour', 'sour', 'the sourest'], 0, 'Komparativ mit than: more sour (auch: sourer).'),
  B('🥕', 'This is the ___ carrot of all.', ['longest', 'longer', 'long', 'most long'], 0, 'Superlativ: long → the longest.'),
  W('“good – better – best” are irregular.', true, 'Unregelmäßige Steigerung.'),
  W('The comparative of “big” is “bigger”.', true, 'Der Endkonsonant verdoppelt sich.'),
  W('The superlative of “beautiful” is “beautifulest”.', false, 'Richtig: the most beautiful.'),
  P(null, [['big', 'groß'], ['small', 'klein'], ['fast', 'schnell'], ['slow', 'langsam'], ['heavy', 'schwer']])
]);
ergaenze('j2u5', [
  B('🏥', 'What is this building?', ['a hospital', 'a school', 'a bank', 'a church'], 0, 'hospital = Krankenhaus.'),
  B('🏫', 'What is this building?', ['a school', 'a hospital', 'a shop', 'a park'], 0, 'school = Schule.'),
  B('🏦', 'What is this building?', ['a bank', 'a school', 'a station', 'a cinema'], 0, 'bank = Bank.'),
  W('“Turn left” means “bieg rechts ab”.', false, 'left = links, right = rechts.'),
  W('“Go straight on” means “geh geradeaus”.', true, 'straight on = geradeaus.'),
  P(null, [['turn left', 'links abbiegen'], ['turn right', 'rechts abbiegen'], ['go straight on', 'geradeaus gehen'], ['opposite', 'gegenüber'], ['corner', 'Ecke']])
]);
ergaenze('j2u6', [
  B('🧤', 'What do we have to wear?', ['gloves', 'boots', 'hats', 'scarves'], 0, 'gloves = Handschuhe.'),
  B('🍽️', 'What is on the table?', ['a plate', 'a mop', 'a tray', 'a bin'], 0, 'plate = Teller.'),
  B('🧼', 'What do you have to use when you wash your hands?', ['soap', 'sugar', 'salt', 'paint'], 0, 'soap = Seife.'),
  W('“You don’t have to” means “du musst nicht”.', true, 'Es ist nicht nötig.'),
  W('“You mustn’t” and “You don’t have to” mean the same.', false, 'mustn’t = nicht dürfen (verboten). don’t have to = nicht müssen.'),
  P(null, [['apron', 'Schürze'], ['tray', 'Tablett'], ['fridge', 'Kühlschrank'], ['customer', 'Kunde, Kundin'], ['till', 'Kassa']])
]);
ergaenze('j2u7', [
  B('🎬', 'Let’s go to the …', ['cinema', 'bank', 'hospital', 'library'], 0, 'cinema = Kino.'),
  B('🏊', 'We’re going to the swimming pool. We’re going to …', ['swim', 'read', 'cook', 'sleep'], 0, 'swim = schwimmen.'),
  W('“Might” shows that something is possible.', true, 'might = könnte, vielleicht.'),
  W('“I might go” means “Ich gehe sicher”.', false, 'might = vielleicht. Sicher wäre: I’m going to go.'),
  W('“Would you like to come to my party?” is an invitation.', true, 'Das ist eine Einladung.'),
  P(null, [['invite', 'einladen'], ['party', 'Party'], ['maybe', 'vielleicht'], ['I’d love to.', 'Sehr gern.'], ['Sorry, I can’t.', 'Tut mir leid, ich kann nicht.']])
]);
ergaenze('j2u8', [
  B('🔍', 'Who uses this to look for clues?', ['a detective', 'a baker', 'a singer', 'a pilot'], 0, 'detective = Detektiv(in).'),
  B('👣', 'What are these?', ['footprints', 'gloves', 'keys', 'stairs'], 0, 'footprints = Fußabdrücke.'),
  B('🔑', 'What is this?', ['a key', 'a clue', 'a spoon', 'a box'], 0, 'key = Schlüssel.'),
  W('The Past Simple of “follow” is “followed”.', true, 'follow → followed.'),
  W('The -ed in “wanted” is pronounced /ɪd/.', true, 'Nach t und d spricht man -ed als /ɪd/.'),
  P(null, [['clue', 'Hinweis'], ['thief', 'Dieb(in)'], ['witness', 'Zeuge, Zeugin'], ['cellar', 'Keller'], ['attic', 'Dachboden']])
]);
ergaenze('j2u9', [
  B('🥗', 'What is this?', ['a salad', 'a cake', 'a soup', 'a sandwich'], 0, 'salad = Salat.'),
  B('🍰', 'What is this?', ['a cake', 'a salad', 'a pizza', 'a burger'], 0, 'cake = Kuchen, Torte.'),
  B('🧾', 'In a restaurant, you ask for the …', ['bill', 'menu', 'plate', 'fork'], 0, 'bill = Rechnung.'),
  W('“Can I have the bill, please?” asks for the check.', true, 'bill = Rechnung.'),
  W('We use “any” in questions and negative sentences.', true, 'Have you got any …? I haven’t got any …'),
  P(null, [['menu', 'Speisekarte'], ['waiter', 'Kellner'], ['bill', 'Rechnung'], ['starter', 'Vorspeise'], ['dessert', 'Nachspeise']])
]);
ergaenze('j2u10', [
  B('👶', 'What is this?', ['a baby', 'a teacher', 'a grandfather', 'a monkey'], 0, 'baby = Baby.'),
  B('👴', 'Who is this?', ['a grandfather', 'a baby', 'a sister', 'an aunt'], 0, 'grandfather = Großvater.'),
  W('“I like swimming” is correct.', true, 'like + -ing.'),
  W('“You mustn’t run in the corridor” means “Du darfst nicht rennen”.', true, 'mustn’t = nicht dürfen.'),
  W('“Must” means “müssen”.', true, 'must = müssen.'),
  P(null, [['grandparents', 'Großeltern'], ['niece', 'Nichte'], ['nephew', 'Neffe'], ['twins', 'Zwillinge'], ['relatives', 'Verwandte']])
]);
ergaenze('j2u11', [
  B('🛋️', 'What is this?', ['a sofa', 'a bed', 'a table', 'a lamp'], 0, 'sofa = Sofa.'),
  B('🚿', 'You have a wash in the …', ['shower', 'kitchen', 'garden', 'bedroom'], 0, 'shower = Dusche.'),
  W('“Whose” asks who something belongs to.', true, 'Whose bag is this?'),
  W('“This book is mine” means “Das Buch gehört mir”.', true, 'mine = meins.'),
  W('We say “yours book”.', false, 'Vor einem Nomen heißt es your book. yours steht allein: The book is yours.'),
  P(null, [['kitchen', 'Küche'], ['bathroom', 'Badezimmer'], ['living room', 'Wohnzimmer'], ['bedroom', 'Schlafzimmer'], ['garden', 'Garten']])
]);
ergaenze('j2u12', [
  B('🤒', 'The boy is ill. He’s got a …', ['temperature', 'torch', 'tent', 'ticket'], 0, 'a temperature = Fieber.'),
  B('🦷', 'What’s the matter?', ['I’ve got a toothache.', 'I’ve got a headache.', 'I’ve got a cold.', 'I’ve got a cough.'], 0, 'toothache = Zahnschmerzen.'),
  W('The Present Perfect is made with have / has and the past participle.', true, 'have/has + Partizip.'),
  W('The past participle of “go” is “went”.', false, 'go – went – gone.'),
  W('The past participle of “eat” is “eaten”.', true, 'eat – ate – eaten.'),
  P(null, [['headache', 'Kopfschmerzen'], ['toothache', 'Zahnschmerzen'], ['stomach ache', 'Bauchschmerzen'], ['sore throat', 'Halsschmerzen'], ['cough', 'Husten']])
]);
ergaenze('j2u13', [
  B('☀️', 'What’s the weather like?', ['It’s sunny.', 'It’s rainy.', 'It’s snowy.', 'It’s foggy.'], 0, 'sunny = sonnig.'),
  B('🌧️', 'What’s the weather like?', ['It’s rainy.', 'It’s sunny.', 'It’s windy.', 'It’s hot.'], 0, 'rainy = regnerisch.'),
  B('❄️', 'What’s the weather like?', ['It’s snowing.', 'It’s raining.', 'It’s sunny.', 'It’s hot.'], 0, 'snow = Schnee.'),
  W('“Will” is used for predictions and promises.', true, 'I’ll help you.'),
  W('Adverbs of manner often end in -ly, for example “quickly”.', true, 'quick → quickly.'),
  W('The adverb of “good” is “well”.', true, 'He plays well.'),
  P(null, [['sunny', 'sonnig'], ['cloudy', 'bewölkt'], ['windy', 'windig'], ['foggy', 'neblig'], ['stormy', 'stürmisch']])
]);
ergaenze('j2u14', [
  B('🪁', 'What has she built?', ['a kite', 'a boat', 'a house', 'a bridge'], 0, 'kite = Drachen.'),
  B('🍞', 'What has he baked?', ['bread', 'soup', 'cheese', 'juice'], 0, 'bread = Brot.'),
  B('🌳', 'What have they planted?', ['a tree', 'a chair', 'a stone', 'a lamp'], 0, 'tree = Baum.'),
  W('“He’s been to London” means that he is back from London.', true, 'been = war dort und ist zurück.'),
  W('“Already” is often used in positive sentences.', true, 'I’ve already finished.'),
  W('“Yet” is used in questions and negative sentences.', true, 'Have you finished yet? I haven’t finished yet.'),
  P(null, [['already', 'schon'], ['yet', 'schon / noch (in Fragen, Verneinung)'], ['ever', 'jemals'], ['never', 'nie'], ['just', 'gerade eben']])
]);
ergaenze('j2u15', [
  B('🪙', 'What is this?', ['a coin', 'a button', 'a stone', 'a shell'], 0, 'coin = Münze.'),
  B('🪶', 'What is this?', ['a feather', 'a leaf', 'a stamp', 'a badge'], 0, 'feather = Feder.'),
  W('“So do I” means “Ich auch”.', true, 'Nach einem positiven Satz: A: I like pizza. B: So do I.'),
  W('“Neither do I” means “Ich auch nicht”.', true, 'Nach einem verneinten Satz.'),
  W('After “I don’t like fish” we say “So do I”.', false, 'Richtig: Neither do I.'),
  P(null, [['shelf', 'Regal'], ['jar', 'Glas mit Deckel'], ['shell', 'Muschel'], ['badge', 'Anstecker'], ['swap', 'tauschen']])
]);
