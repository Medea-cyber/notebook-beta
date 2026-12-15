const src = require('fs').readFileSync('C:/SillyTavern/data/default-user/extensions/notebook-beta/index.js', 'utf8').replace(/\r\n/g, '\n');
const lines = src.split('\n'); const chunks = [];
for (let i = 0; i < lines.length; i++) {
  const L = lines[i];
  const fm = L.match(/^(\s{0,2})(async )?function [A-Za-z0-9_$]+\s*\(/);
  const cm = /^\s{0,2}const [A-Za-z0-9_]+ = /.test(L);
  if (!fm && !cm) continue;
  const ind = fm ? fm[1] : '';
  let j = i;
  if (fm || /[\[{(]\s*$/.test(L)) { j = i + 1; while (j < lines.length && !(lines[j].startsWith(ind + '}') || lines[j].startsWith(ind + ']')) ) j++; }
  chunks.push(lines.slice(i, j + 1).join('\n').replace(/^\s*const /, 'var ')); i = j;
}
const ST = { npcs: [{ name: 'Сатору Годжо' }, { name: 'Сугуру Гэто' }] };
globalThis.SillyTavern = { getContext: () => ({ name1: 'Viktoria', name2: 'Сатору и Сугуру [ПОСЛЕ СМЕНЫ]', chat: [] }) };
globalThis.settings = () => ({}); globalThis.extension_settings = {}; globalThis.logImageDiag = () => {};
let ok = 0, bad = 0;
for (const c of chunks) { try { (0, eval)(c); ok++; } catch (e) { bad++; } }
globalThis.SillyTavern = { getContext: () => ({ name1: 'Аня', name2: 'Кайлар', chat: [] }) };
const ST2 = { npcs: [{ name: 'Кайлар' }, { name: 'Марта' }] };
const posts = [
 [`Кайлар отложил книгу «Война и мир» и посмотрел на Аню.\n— Ты опять не спала? — спросил он, хмурясь.\n— Немного, — призналась Аня. — Работа.\nМарта заглянула в комнату: «Ужин готов!»`,
  [{ kind: 'speech', speaker: 'Кайлар', text: 'Ты опять не спала?' }, { kind: 'speech', speaker: 'Аня', text: 'Немного, — призналась Аня. — Работа.' }, { kind: 'speech', speaker: 'Марта', text: 'Ужин готов!' }]],
 [`*Он опять опаздывает*, подумала Аня. Она взяла телефон и написала: «Где ты?»\nКайлар ответил через минуту: «Уже бегу, прости».`,
  [{ kind: 'thought', speaker: 'Аня', text: 'Он опять опаздывает' }, { kind: 'speech', speaker: 'Аня', text: 'Где ты?' }, { kind: 'speech', speaker: 'Кайлар', text: 'Уже бегу, прости' }]],
 [`"Stay here," Kylar said, drawing his sword. Anya nodded, clutching the lantern. "Be careful," she whispered.`,
  [{ kind: 'speech', speaker: 'Kylar', text: 'Stay here' }, { kind: 'speech', speaker: 'Anya', text: 'Be careful' }, { kind: 'narration', speaker: '', text: 'Anya nodded, clutching the lantern.' }]],
];
for (const [p, q] of posts) console.log(JSON.stringify(verifyComicQuotesAgainstStory(q, p, p, '', ['Аня', 'Кайлар', 'Марта'], ST2, 3).map(x => [x.kind, x.speaker, x.text])));
