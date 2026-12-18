/* Spielerische Zusatzaufgaben für das 1. Lernjahr (Bild-Quiz, True or false, Paare verbinden) */
ergaenze('en0', [
  B('☀️', 'Es ist früh am Morgen. Was sagst du?', ['Good morning.', 'Good night.', 'Goodbye.', 'Sorry.'], 0, 'Good morning = Guten Morgen.'),
  B('🌙', 'Du gehst ins Bett. Was sagst du?', ['Good night.', 'Good morning.', 'Good afternoon.', 'Hello.'], 0, 'Good night = Gute Nacht.'),
  W('The letter W is called “double-u”.', true, 'W = double-u (zwei u).'),
  W('In British English the letter Z is called “zed”.', true, 'Im britischen Englisch heißt Z „zed“.'),
  W('“Thank you” means “Bitte”.', false, 'Thank you = Danke. Bitte = please oder you’re welcome.'),
  P(null, [['Hello', 'Hallo'], ['Goodbye', 'Auf Wiedersehen'], ['Please', 'Bitte (bei einer Bitte)'], ['Thank you', 'Danke'], ['Sorry', 'Entschuldigung']])
]);
ergaenze('en1', [
  B('👋', 'Jemand fragt: “What’s your name?” Was antwortest du?', ['My name is Mia.', 'I’m ten years old.', 'I’m fine, thanks.', 'Yes, I am.'], 0, 'My name is … = Ich heiße …'),
  B('😊', 'Jemand fragt: “How are you?” Dir geht es gut. Was sagst du?', ['I’m fine, thanks.', 'I’m from Vienna.', 'My name is Tom.', 'Nice to meet you.'], 0, 'I’m fine, thanks = Mir geht es gut, danke.'),
  W('“I’m” is the short form of “I am”.', true, 'I’m = I am.'),
  W('“Aren’t” is the short form of “am not”.', false, 'aren’t = are not. Für „I am not“ sagt man I’m not.'),
  W('We say “He is from Spain.”', true, 'Zu he gehört is.'),
  P(null, [['I am', 'ich bin'], ['you are', 'du bist'], ['he is', 'er ist'], ['we are', 'wir sind'], ['they are', 'sie sind']])
]);
ergaenze('en2', [
  B('✋', 'Wie viele Finger hat eine Hand? Eine Hand hat …', ['five', 'six', 'four', 'ten'], 0, 'five = fünf.'),
  B('🕷️', 'Wie viele Beine hat eine Spinne?', ['eight', 'six', 'ten', 'four'], 0, 'eight = acht.'),
  W('Thirteen comes before fourteen.', true, '13 kommt vor 14.'),
  W('“Forty” is spelled F-O-U-R-T-Y.', false, 'forty schreibt man ohne u: F-O-R-T-Y. (four und fourteen haben ein u.)'),
  W('“Thirty” is the number 30.', true, 'thirty = 30, thirteen = 13.'),
  P(null, [['six', 'sechs'], ['seven', 'sieben'], ['eight', 'acht'], ['nine', 'neun'], ['ten', 'zehn']])
]);
ergaenze('en3', [
  B('✏️', 'What is this?', ['a pencil', 'a ruler', 'a rubber', 'a bag'], 0, 'a pencil = ein Bleistift.'),
  B('📏', 'What is this?', ['a ruler', 'a pen', 'a book', 'a desk'], 0, 'a ruler = ein Lineal.'),
  B('🎒', 'What is this?', ['a bag', 'a book', 'a chair', 'a board'], 0, 'a bag = eine Tasche.'),
  W('The plural of “mouse” is “mice”.', true, 'one mouse, two mice.'),
  W('The plural of “child” is “childs”.', false, 'children ist die Mehrzahl von child.'),
  W('We say “an apple” because “apple” starts with a vowel sound.', true, 'Vor Vokal-Lauten steht an.'),
  P(null, [['book', 'Buch'], ['door', 'Tür'], ['window', 'Fenster'], ['chair', 'Stuhl'], ['board', 'Tafel']])
]);
ergaenze('en4', [
  B('🛏️', 'Was gibt es in einem Schlafzimmer? There is …', ['a bed', 'a car', 'a tree', 'a boat'], 0, 'a bed = ein Bett.'),
  B('🐧', 'Welches Tier ist das?', ['a penguin', 'a parrot', 'a monkey', 'a snake'], 0, 'a penguin = ein Pinguin.'),
  B('🐍', 'Welches Tier ist das?', ['a snake', 'a zebra', 'an elephant', 'a penguin'], 0, 'a snake = eine Schlange.'),
  W('“There are two chairs in my room” is correct.', true, 'Bei der Mehrzahl: there are.'),
  W('“Under” means “über”.', false, 'under = unter. über = over oder above.'),
  W('“Behind” means “hinter”.', true, 'behind = hinter.'),
  P(null, [['under', 'unter'], ['behind', 'hinter'], ['between', 'zwischen'], ['next to', 'neben'], ['in front of', 'vor (örtlich)']])
]);
ergaenze('en5', [
  B('👵', 'Wer ist das? Das ist meine …', ['grandmother', 'aunt', 'sister', 'mother'], 0, 'grandmother = Großmutter.'),
  B('👶', 'Wer ist das?', ['a baby', 'a teacher', 'a grandfather', 'a monkey'], 0, 'a baby = ein Baby.'),
  W('My mother’s brother is my uncle.', true, 'uncle = Onkel.'),
  W('“Whose bag is this?” asks who the bag belongs to.', true, 'Whose = wessen.'),
  W('“He’s got a sister” means “He has got a sister”.', true, '’s kann has bedeuten.'),
  P(null, [['mother', 'Mutter'], ['father', 'Vater'], ['aunt', 'Tante'], ['uncle', 'Onkel'], ['cousin', 'Cousin, Cousine']])
]);
ergaenze('en6', [
  B('😢', 'How does he feel?', ['sad', 'happy', 'angry', 'tired'], 0, 'sad = traurig.'),
  B('😴', 'How does she feel?', ['tired', 'excited', 'hungry', 'scared'], 0, 'tired = müde.'),
  B('😠', 'How does he feel?', ['angry', 'happy', 'thirsty', 'bored'], 0, 'angry = wütend.'),
  W('Saturday and Sunday are the weekend.', true, 'the weekend = das Wochenende.'),
  W('“Thirsty” means “hungrig”.', false, 'thirsty = durstig. hungry = hungrig.'),
  P(null, [['happy', 'glücklich'], ['sad', 'traurig'], ['angry', 'wütend'], ['scared', 'ängstlich'], ['bored', 'gelangweilt']])
]);
ergaenze('en7', [
  B('🏊', 'What can she do?', ['She can swim.', 'She can run.', 'She can sing.', 'She can cook.'], 0, 'swim = schwimmen.'),
  B('🎸', 'What can he play? He can play the …', ['guitar', 'piano', 'drums', 'flute'], 0, 'guitar = Gitarre.'),
  B('🚴', 'What can she do?', ['She can ride a bike.', 'She can swim.', 'She can dance.', 'She can draw.'], 0, 'ride a bike = Rad fahren.'),
  W('“I can swim” means “Ich kann schwimmen”.', true, 'can = können.'),
  W('We add -s to “can” after he / she / it.', false, 'Kein -s: She can dance.'),
  P(null, [['swim', 'schwimmen'], ['dance', 'tanzen'], ['sing', 'singen'], ['draw', 'zeichnen'], ['climb', 'klettern']])
]);
ergaenze('en8', [
  B('🚌', 'How does she go to school?', ['by bus', 'by bike', 'on foot', 'by car'], 0, 'by bus = mit dem Bus.'),
  B('🛌', 'Du bist müde und gehst jetzt …', ['I go to bed.', 'I get up.', 'I have lunch.', 'I brush my teeth.'], 0, 'go to bed = ins Bett gehen.'),
  B('🪥', 'Was machst du mit einer Zahnbürste?', ['brush your teeth', 'have a shower', 'do homework', 'watch TV'], 0, 'brush your teeth = Zähne putzen.'),
  W('“He watches TV”: watches has -es because watch ends in -ch.', true, 'Nach -ch, -sh, -s, -x, -o kommt -es.'),
  W('In the Present Simple we add -s to “I” and “you”.', false, 'Das -s kommt nur zu he / she / it.'),
  W('We say “He has breakfast”, not “He haves breakfast”.', true, 'have wird zu has.'),
  P(null, [['get up', 'aufstehen'], ['have breakfast', 'frühstücken'], ['go to bed', 'ins Bett gehen'], ['have a shower', 'duschen'], ['do homework', 'Hausübung machen']])
]);
ergaenze('en9', [
  B('🍕', 'What is this?', ['pizza', 'soup', 'bread', 'cheese'], 0, 'pizza = Pizza.'),
  B('🧀', 'What is this?', ['cheese', 'bread', 'fish', 'fruit'], 0, 'cheese = Käse.'),
  B('🥛', 'What is this?', ['milk', 'juice', 'tea', 'water'], 0, 'milk = Milch.'),
  W('In Britain “crisps” are Kartoffelchips.', true, 'crisps = Chips (zum Knabbern).'),
  W('In Britain “chips” are Pommes frites.', true, 'chips = Pommes frites.'),
  W('“Sometimes” means “immer”.', false, 'sometimes = manchmal. always = immer.'),
  P(null, [['bread', 'Brot'], ['cheese', 'Käse'], ['fish', 'Fisch'], ['meat', 'Fleisch'], ['soup', 'Suppe']])
]);
ergaenze('en10', [
  B('👕', 'What is this?', ['a T-shirt', 'a jumper', 'a skirt', 'a cap'], 0, 'a T-shirt = ein T-Shirt.'),
  B('👖', 'What are these?', ['jeans', 'socks', 'shoes', 'skirts'], 0, 'jeans = Jeans (Mehrzahl).'),
  B('🧢', 'What is this?', ['a cap', 'a dress', 'a jacket', 'a shoe'], 0, 'a cap = eine Kappe.'),
  W('“Trousers” and “jeans” are always plural: a pair of jeans.', true, 'a pair of jeans / trousers.'),
  W('“Does he like jeans?” is a correct question.', true, 'Bei he / she / it steht does.'),
  P(null, [['red', 'rot'], ['blue', 'blau'], ['green', 'grün'], ['yellow', 'gelb'], ['black', 'schwarz'], ['white', 'weiß']])
]);
ergaenze('en11', [
  B('🐶', 'What is this?', ['a dog', 'a cat', 'a rabbit', 'a horse'], 0, 'a dog = ein Hund.'),
  B('🐰', 'What is this?', ['a rabbit', 'a mouse', 'a horse', 'a goldfish'], 0, 'a rabbit = ein Kaninchen.'),
  B('🐴', 'What is this?', ['a horse', 'a dog', 'a parrot', 'a cat'], 0, 'a horse = ein Pferd.'),
  W('“Who feeds the dog?” asks about a person.', true, 'Who = wer.'),
  W('“Him” is for girls.', false, 'him = ihn (männlich). her = sie (weiblich).'),
  P(null, [['dog', 'Hund'], ['cat', 'Katze'], ['horse', 'Pferd'], ['rabbit', 'Kaninchen'], ['parrot', 'Papagei']])
]);
ergaenze('en12', [
  B('💷', 'Das ist britisches Geld. Es heißt …', ['pound', 'euro', 'dollar', 'cent'], 0, 'pound = Pfund (£).'),
  B('🛍️', 'Wo kaufst du ein?', ['in a shop', 'in a zoo', 'in a park', 'in a school'], 0, 'shop = Geschäft.'),
  W('There are 100 pence in a pound.', true, '1 pound = 100 pence.'),
  W('“Cheap” means “teuer”.', false, 'cheap = billig. expensive = teuer.'),
  W('“Those” is the plural of “that”.', true, 'that → those, this → these.'),
  P(null, [['cheap', 'billig'], ['expensive', 'teuer'], ['price', 'Preis'], ['shop', 'Geschäft'], ['pound', 'Pfund']])
]);
ergaenze('en13', [
  B('🕐', 'What time is it?', ['It’s one o’clock.', 'It’s two o’clock.', 'It’s half past one.', 'It’s ten past one.'], 0, '🕐 zeigt 1:00 Uhr.'),
  B('🕧', 'What time is it?', ['It’s half past twelve.', 'It’s twelve o’clock.', 'It’s quarter to one.', 'It’s ten past twelve.'], 0, '🕧 zeigt 12:30. half past twelve = halb eins.'),
  B('📖', 'What is she doing?', ['She’s reading.', 'She’s running.', 'She’s swimming.', 'She’s cooking.'], 0, 'She’s reading = Sie liest gerade.'),
  W('“Half past six” is 6:30.', true, 'half past six = 6:30, im Deutschen „halb sieben“.'),
  W('“Quarter to nine” is 8:45.', true, 'quarter to nine = Viertel vor neun.'),
  P(null, [['five past six', '6:05'], ['quarter past six', '6:15'], ['half past six', '6:30'], ['quarter to seven', '6:45'], ['ten to seven', '6:50']])
]);
ergaenze('en14', [
  B('🎂', 'Was feierst du einmal im Jahr?', ['my birthday', 'Christmas', 'Easter', 'Halloween'], 0, 'birthday = Geburtstag.'),
  B('🎄', 'Welches Fest ist das?', ['Christmas', 'Easter', 'Halloween', 'a birthday'], 0, 'Christmas = Weihnachten.'),
  B('🎃', 'Welches Fest ist das?', ['Halloween', 'Christmas', 'Easter', 'New Year'], 0, 'Halloween = 31. Oktober.'),
  W('“The first of May” is 1 May.', true, 'first = erster.'),
  W('We say “on May”.', false, 'Richtig: in May. Aber: on Monday, on 5 May.'),
  W('“I was at home” – “was” is the past of “am” and “is”.', true, 'was = war.'),
  P(null, [['January', 'Jänner'], ['February', 'Februar'], ['March', 'März'], ['May', 'Mai'], ['October', 'Oktober']])
]);
ergaenze('en15', [
  B('⚽', 'Yesterday I ___ football.', ['played', 'play', 'plays', 'playing'], 0, 'Gestern → Past Simple: played.'),
  B('📞', 'Yesterday she ___ her friend.', ['called', 'call', 'calls', 'calling'], 0, 'Past Simple: call → called.'),
  W('The Past Simple of “walk” is “walked”.', true, 'walk → walked.'),
  W('The Past Simple of “stop” is “stoped”.', false, 'Richtig: stopped (der Endkonsonant verdoppelt sich).'),
  W('“Yesterday” and “last week” often go with the Past Simple.', true, 'Das sind Signalwörter für die Vergangenheit.'),
  P(null, [['first', 'zuerst'], ['then', 'dann'], ['after that', 'danach'], ['in the end', 'am Ende'], ['yesterday', 'gestern']])
]);
ergaenze('en16', [
  B('🍽️', 'Yesterday I ___ lunch at school.', ['ate', 'eat', 'eaten', 'eating'], 0, 'eat → ate.'),
  B('🏊', 'Last summer she ___ in the sea.', ['swam', 'swim', 'swum', 'swims'], 0, 'swim → swam.'),
  W('The Past Simple of “go” is “went”.', true, 'go → went.'),
  W('The Past Simple of “have” is “haved”.', false, 'have → had.'),
  W('After “didn’t” we use the base form: I didn’t go.', true, 'didn’t + Grundform.'),
  P(null, [['went', 'ging (gehen)'], ['saw', 'sah (sehen)'], ['ate', 'aß (essen)'], ['bought', 'kaufte (kaufen)'], ['took', 'nahm (nehmen)']])
]);
ergaenze('en17', [
  B('☔', 'Look at the sky! It’s going to ___ .', ['rain', 'rains', 'rained', 'raining'], 0, 'going to + Grundform.'),
  B('🎂', 'Tomorrow is my birthday. I’m going to ___ a party.', ['have', 'having', 'had', 'has'], 0, 'going to + have.'),
  W('“I’m going to swim” is about a plan for the future.', true, 'going to = Plan, Vorhaben.'),
  W('After “going to” we use the base form: I’m going to play.', true, 'going to + Grundform.'),
  W('“Tomorrow” and “next week” often go with “going to”.', true, 'Zukunftswörter.'),
  P(null, [['tomorrow', 'morgen'], ['tonight', 'heute Abend'], ['next week', 'nächste Woche'], ['this summer', 'diesen Sommer'], ['in the holidays', 'in den Ferien']])
]);
