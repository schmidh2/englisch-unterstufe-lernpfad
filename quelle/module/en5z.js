{ const t = THEMEN.find(x => x.id === 'en5');
t.inhalt.push({"h":"Besitz ausdrücken: have got, my / your und das Genitiv-s", html: `
  <p>Im Deutschen drückst du Besitz mit „haben“ aus („Ich habe einen Bruder“) und mit dem Genitiv („das Buch meiner Schwester“) oder mit „von“. Das Englische kennt zwei Möglichkeiten für „haben“: <b>have</b> und <b>have got</b>. Im britischen Englisch sagst du meistens <i>I’ve got a brother</i>; <i>I have a brother</i> geht ebenso. Wichtig ist: Mit <b>have got</b> bildest du Fragen und Verneinung ohne <i>do</i> (<i>Have you got a pen? I haven’t got a pen.</i>), mit <b>have</b> allein braucht man <i>do</i> (<i>Do you have a pen?</i>).</p>
  <p>Eine Familie vorstellen (erfunden): <i>This is my family. I’ve got a brother and a sister. My brother Max is fourteen and my sister Lisa is nine. My mum is a nurse and my dad is a teacher. We’ve got a dog called Rex. Our grandparents live in Graz. Grandpa’s garden is big and Grandma’s cat is old. Have you got a big family?</i></p>
  <p><b>Besitzwörter:</b> <i>my, your, his, her, its, our, their</i>. Die Form richtet sich nach dem <b>Besitzer</b>, nicht nach dem Besitztum (auch im Deutschen hängt „sein“ oder „ihr“ vom Besitzer ab, aber zusätzlich ändert sich die Endung nach dem Besitztum: „sein Vater, seine Mutter“. Im Englischen gibt es keine Endungen: <i>his father, his mother</i>). <b>Stolpersteine:</b> (1) <i>her</i> heißt „ihr(e)“, <i>his</i> „sein(e)“, <i>its</i> bei Tieren und Dingen. (2) <i>Tom’s</i> (Besitz) und <i>Tom’s</i> (Tom is) sind gleich geschrieben. (3) Nach Mehrzahl-s steht nur ein Apostroph: <i>my parents’ car</i>.</p>` });
t.pool.push(
  A('Welche Form passt: „My parents ___ got a new car.“', ['have', 'has', 'are', 'is'], 0, 'parents = they → have got.'),
  A('Welche Form passt: „Tom ___ got a sister.“', ['has', 'have', 'is', 'does'], 0, 'Tom = he → has got.'),
  A('Wie sagst du „Ich habe keinen Bruder“?', ['I haven’t got a brother.', 'I don’t have got a brother.', 'I hasn’t got a brother.', 'I no have a brother.'], 0, 'haven’t got.'),
  A('Wie fragst du „Hat sie eine Katze?“', ['Has she got a cat?', 'Have she got a cat?', 'Does she got a cat?', 'Has she a got cat?'], 0, 'Has she got …?'),
  A('Welches Wort passt: „Ben and ___ dog are in the garden.“ (Bens Hund)', ['his', 'her', 'their', 'its'], 0, 'Ben ist männlich: his dog.'),
  A('Welches Wort passt: „We love ___ grandma.“ (unsere Oma)', ['our', 'my', 'their', 'your'], 0, 'we → our.'),
  A('Welches Wort passt: „Anna and Tom love ___ cat.“', ['their', 'her', 'his', 'our'], 0, 'they → their.'),
  A('Wie fragst du „Wessen Buch ist das?“', ['Whose book is this?', 'Who’s book is this?', 'Which book is whose?', 'Whose is book this?'], 0, 'Whose …?'),
  Z('Ordne zu: Wem gehört es?', ['my', 'your', 'his / her'], [['Das ist mein Bruder.', 0], ['Das ist dein Bruder.', 1], ['Das ist sein Bruder.', 2], ['Das ist ihr Bruder.', 2], ['Das ist meine Mutter.', 0], ['Das ist deine Mutter.', 1]], 'my = mein, your = dein, his/her = sein/ihr.'),
  Z('Ordne zu: Männlich oder weiblich?', ['männlich', 'weiblich'], [['uncle', 0], ['aunt', 1], ['grandfather', 0], ['grandmother', 1], ['son', 0], ['daughter', 1]], 'uncle, grandfather, son = männlich.'),
  L('I ___ got a small family. (haben)', ['have', '’ve'], 'I → have got.', 'Setze have oder has ein.'),
  L('She ___ got two brothers.', ['has', '’s'], 'she → has got.', 'Setze have oder has ein.'),
  L('He ___ got a dog. (nicht)', ['hasn’t', 'has not'], 'hasn’t got = hat nicht.', 'Setze die Verneinung ein.'),
  L('That is Mia’s mum. = That is ___ mum.', ['her'], 'Mia → her.', 'Setze das richtige Wort ein.'),
  L('That is my parents’ house. = That is ___ house.', ['their'], 'parents = they → their.', 'Setze das richtige Wort ein.'),
  L('___ you got a brother? – No, I haven’t.', ['have', 'Have'], 'Have you got …?', 'Setze have oder has ein.'),
  K('Klicke alle Besitzwörter an.', 'This is *my* aunt and that is *her* son *Tom* and *their* house is big', 'my, her, their zeigen Besitz.'),
  K('Klicke alle Familienmitglieder an.', 'My *cousin* and my *grandpa* and my *aunt* are at home but the dog is in the garden', 'cousin, grandpa, aunt.'),
  S('Ordne die Wörter zu einem Satz.', ['She', 'has', 'got', 'a', 'little', 'brother'], 'She has got a little brother.', true),
  S('Ordne die Wörter zu einem Satz.', ['This', 'is', 'my', 'aunt’s', 'house'], 'This is my aunt’s house.', true),
  H('I’ve got two brothers but I haven’t got a sister.', 'Du hörst einen Satz. Was hat die Person NICHT?', ['eine Schwester', 'einen Bruder', 'zwei Brüder', 'eine Tante'], 0, 'haven’t got a sister = hat keine Schwester.'),
  H('Whose bag is this? – It’s Mia’s.', 'Du hörst ein Gespräch. Wem gehört die Tasche?', ['Mia', 'Tom', 'dem Lehrer', 'dem Sprecher'], 0, 'Mia’s = Mias.'),
  D('I have got two brothers.', ['I have got two brothers.', 'I’ve got two brothers.'], 'I have got two brothers. = Ich habe zwei Brüder.'),
  D('Has he got a pet?', ['Has he got a pet?'], 'Has he got a pet? = Hat er ein Haustier?')
);
t.karten.push(['grandma', 'Oma'], ['grandpa', 'Opa'], ['daughter', 'Tochter'], ['son', 'Sohn'], ['pet', 'Haustier'], ['friend', 'Freund/in'], ['Whose book is this?', 'Wessen Buch ist das?'], ['his sister', 'seine Schwester'], ['her brother', 'ihr Bruder'], ['their house', 'ihr Haus (von ihnen)']);
}
