{ const t = THEMEN.find(x => x.id === 'en15');
t.inhalt.push({ h: 'Past Simple: Erzählen mit klarer Zeit', html: `
  <p>Das <b>Past Simple</b> ist die „Erzählzeit“. Du benutzt es für Dinge, die zu einem bestimmten Zeitpunkt in der Vergangenheit passiert und abgeschlossen sind: <i>Yesterday I played football. Last summer we visited London. In 2020 my brother started school.</i> Im Deutschen sagst du dafür oft das Perfekt („Ich habe gespielt“) oder das Präteritum („Ich spielte“). Im Englischen gibt es für beide <b>eine</b> Form: <i>I played</i>.</p>
  <p>Eine Erzählung (erfunden): <i>Last Saturday was a great day. First I cleaned my room and then I helped my mum in the kitchen. In the afternoon my friend Tim visited me. We played computer games and watched a film. Later we walked to the park and Tim stayed for dinner. I wanted to play more, but it was late.</i> Wenn du selbst etwas erzählst, helfen dir Wörter wie <b>first, then, later, after that, in the end</b>.</p>
  <p><b>Aussprache:</b> Das <i>-ed</i> wird nach <b>p, k, s, ch, sh</b> wie „t“ gesprochen (<i>walked, stopped</i>), nach t und d wie „id“ (<i>wanted, needed</i>), sonst wie „d“ (<i>played, opened</i>). Sprich beim Üben jedes Wort laut: Viele Kinder sagen <i>walked</i> mit zwei Silben, es ist aber nur <i>wɔːkt</i>.</p>
  <p><b>Stolpersteine:</b> (1) Bei <b>allen</b> Personen bleibt es <i>-ed</i>: <i>she played</i> (nicht <s>she playeds</s>). (2) Wer <i>yesterday</i> sagt, braucht Vergangenheit: <s>Yesterday I play</s>. (3) <i>study → studied</i>, aber <i>play → played</i>. (4) <i>stop → stopped</i>: Verdopplung nach kurzem Vokal.</p>` });
t.pool.push(
  A('Wie heißt „help“ im Past Simple?', ['helped', 'helpped', 'helping', 'helpd'], 0, 'help + ed.'),
  A('Wie heißt „plan“ im Past Simple?', ['planned', 'planed', 'plannd', 'planning'], 0, 'Verdopplung: planned.'),
  A('Wie heißt „try“ im Past Simple?', ['tried', 'tryed', 'trid', 'tryd'], 0, 'y → ied.'),
  A('Wie heißt „dance“ im Past Simple?', ['danced', 'danceed', 'dancd', 'dancing'], 0, 'nur +d.'),
  A('Welcher Satz ist richtig?', ['We visited London last summer.', 'We visit London last summer.', 'We visiting London last summer.', 'We did visited London last summer.'], 0, 'Zeitangabe → Past Simple.'),
  A('Wie sagst du „Ich habe gestern Hausübung gemacht“?', ['I did my homework yesterday.', 'I have done my homework yesterday.', 'I do my homework yesterday.', 'I doed my homework yesterday.'], 0, 'did = Past Simple von do.'),
  A('Wie klingt das -ed in „needed“?', ['„id“', '„t“', '„d“', 'gar nicht'], 0, 'nach d → „id“.'),
  A('Welches Wort bedeutet „danach“?', ['then', 'because', 'but', 'so'], 0, 'then = dann, danach.'),
  Z('Ordne zu: Welche Endung?', ['+ ed', '+ d', 'verdoppelt'], [['walk', 0], ['live', 1], ['stop', 2], ['clean', 0], ['dance', 1], ['plan', 2]], 'walk, clean → +ed; live, dance → +d; stop, plan → doppelt.'),
  Z('Ordne zu: Reihenfolge einer Erzählung.', ['Anfang', 'Ende'], [['first', 0], ['in the end', 1], ['then', 0], ['finally', 1]], 'first, then = Anfang; in the end, finally = Ende.'),
  L('Last week we ___ our grandma. (visit)', ['visited'], 'visit + ed.', 'Schreibe das Verb im Past Simple.'),
  L('He ___ the door. (open)', ['opened'], 'open + ed.', 'Schreibe das Verb im Past Simple.'),
  L('I ___ for the bus. (wait)', ['waited'], 'wait + ed.', 'Schreibe das Verb im Past Simple.'),
  L('She ___ her friend a letter. (send)', ['sent'], 'send ist unregelmäßig: sent.', 'Schreibe das Verb im Past Simple.'),
  L('We ___ TV last night. (watch)', ['watched'], 'watch + ed.', 'Schreibe das Verb im Past Simple.'),
  L('First I ate, ___ I went out. (dann)', ['then'], 'then = dann.', 'Setze das fehlende Wort ein.'),
  K('Klicke alle Wörter an, die im Past Simple stehen.', 'Last week I *cleaned* my room and *helped* my mum and *played* with my cat', 'cleaned, helped, played.'),
  K('Klicke alle Wörter an, die die Reihenfolge anzeigen.', '*First* I got up and *then* I had breakfast and *after* *that* I went to school', 'First, then, after that.'),
  S('Ordne die Wörter zu einem Satz.', ['Yesterday', 'we', 'walked', 'to', 'the', 'lake'], 'Yesterday we walked to the lake.', true),
  S('Ordne die Wörter zu einem Satz.', ['She', 'started', 'school', 'in', '2020'], 'She started school in 2020.', true),
  H('Last Saturday I cleaned my room and helped my mum.', 'Du hörst einen Satz. Wem hat die Person geholfen?', ['der Mutter', 'dem Vater', 'dem Bruder', 'der Oma'], 0, 'helped my mum = half der Mutter.'),
  H('We walked to the park and played football.', 'Du hörst einen Satz. Was haben sie gespielt?', ['Fußball', 'Tennis', 'Basketball', 'Karten'], 0, 'football = Fußball.'),
  D('I cleaned my room yesterday.', ['I cleaned my room yesterday.'], 'I cleaned my room yesterday. = Ich habe gestern mein Zimmer aufgeräumt.'),
  D('We played games and watched TV.', ['We played games and watched TV.'], 'We played games and watched TV. = Wir spielten und sahen fern.')
);
t.karten.push(['help – helped', 'helfen – half'], ['clean – cleaned', 'putzen – putzte'], ['walk – walked', 'gehen – ging'], ['start – started', 'beginnen – begann'], ['wait – waited', 'warten – wartete'], ['first · then · after that', 'zuerst · dann · danach'], ['in the end', 'am Ende'], ['last Saturday', 'letzten Samstag'], ['I wanted to play.', 'Ich wollte spielen.'], ['It was late.', 'Es war spät.']);
}
