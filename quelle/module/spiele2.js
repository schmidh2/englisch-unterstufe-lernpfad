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
  B('🎃', 'What is this?', ['a pumpkin', 'an apple', 'a ball', 'a lamp'], 0, 'pumpkin = Kürbis.'),
  B('👻', 'What is this?', ['a ghost', 'a bat', 'a spider', 'a cat'], 0, 'ghost = Geist.'),
  B('🦇', 'What is this?', ['a bat', 'a bird', 'a ghost', 'a mouse'], 0, 'bat = Fledermaus.'),
  W('“Should” is used for advice.', true, 'You should … = Du solltest …'),
  W('After “should” we use the base form: You should go.', true, 'should + Grundform.'),
  W('“Shouldn’t” means “müssen”.', false, 'shouldn’t = sollte nicht.'),
  P(null, [['ghost', 'Geist'], ['pumpkin', 'Kürbis'], ['bat', 'Fledermaus'], ['costume', 'Kostüm'], ['spider', 'Spinne']])
]);
ergaenze('j2u4', [
  B('🐘', 'An elephant is ___ than a mouse.', ['bigger', 'big', 'biggest', 'more big'], 0, 'Komparativ: big → bigger.'),
  B('🐢', 'A tortoise is ___ than a rabbit.', ['slower', 'slow', 'slowest', 'more slow'], 0, 'slow → slower.'),
  B('🐆', 'The cheetah is the ___ animal.', ['fastest', 'faster', 'fast', 'most fast'], 0, 'Superlativ: fast → the fastest.'),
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
  B('⛺', 'What is this?', ['a tent', 'a house', 'a bed', 'a boat'], 0, 'tent = Zelt.'),
  B('🔥', 'What is this?', ['a campfire', 'a lamp', 'a sun', 'a torch'], 0, 'campfire = Lagerfeuer.'),
  B('🔦', 'What do you use in the dark? (British English)', ['a torch', 'a rubber', 'a ruler', 'a map'], 0, 'torch = Taschenlampe (britisch).'),
  W('“You don’t have to” means “du musst nicht”.', true, 'Es ist nicht nötig.'),
  W('“You mustn’t” and “You don’t have to” mean the same.', false, 'mustn’t = nicht dürfen (verboten). don’t have to = nicht müssen.'),
  P(null, [['tent', 'Zelt'], ['campfire', 'Lagerfeuer'], ['torch', 'Taschenlampe'], ['sleeping bag', 'Schlafsack'], ['map', 'Landkarte']])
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
  B('🚀', 'What is this?', ['a rocket', 'a plane', 'a car', 'a boat'], 0, 'rocket = Rakete.'),
  B('👽', 'What is this?', ['an alien', 'a robot', 'a ghost', 'a monkey'], 0, 'alien = Außerirdische(r).'),
  B('🤖', 'What is this?', ['a robot', 'an alien', 'a computer', 'a ghost'], 0, 'robot = Roboter.'),
  W('The Past Simple of “land” is “landed”.', true, 'land → landed.'),
  W('The -ed in “wanted” is pronounced /ɪd/.', true, 'Nach t und d spricht man -ed als /ɪd/.'),
  P(null, [['rocket', 'Rakete'], ['alien', 'Außerirdische(r)'], ['robot', 'Roboter'], ['planet', 'Planet'], ['space', 'Weltraum']])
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
  B('⚽', 'What sport is this?', ['football', 'tennis', 'basketball', 'golf'], 0, 'football = Fußball.'),
  B('🎾', 'What sport is this?', ['tennis', 'football', 'swimming', 'skiing'], 0, 'tennis = Tennis.'),
  B('🏀', 'What sport is this?', ['basketball', 'tennis', 'football', 'rugby'], 0, 'basketball = Basketball.'),
  W('“He’s been to London” means that he is back from London.', true, 'been = war dort und ist zurück.'),
  W('“Already” is often used in positive sentences.', true, 'I’ve already finished.'),
  W('“Yet” is used in questions and negative sentences.', true, 'Have you finished yet? I haven’t finished yet.'),
  P(null, [['already', 'schon'], ['yet', 'schon / noch (in Fragen, Verneinung)'], ['ever', 'jemals'], ['never', 'nie'], ['just', 'gerade eben']])
]);
ergaenze('j2u15', [
  B('🦴', 'What does a dog like?', ['a bone', 'a book', 'a bag', 'a bike'], 0, 'bone = Knochen.'),
  B('🐟', 'What is this?', ['a fish', 'a bird', 'a cat', 'a frog'], 0, 'fish = Fisch.'),
  W('“So do I” means “Ich auch”.', true, 'Nach einem positiven Satz: A: I like pizza. B: So do I.'),
  W('“Neither do I” means “Ich auch nicht”.', true, 'Nach einem verneinten Satz.'),
  W('After “I don’t like fish” we say “So do I”.', false, 'Richtig: Neither do I.'),
  P(null, [['lead', 'Leine'], ['cage', 'Käfig'], ['vet', 'Tierarzt'], ['collar', 'Halsband'], ['bowl', 'Napf, Schüssel']])
]);
