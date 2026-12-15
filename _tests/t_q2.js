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
const ST = { npcs: [{ name: 'Аврелий' }, { name: 'Юрий' }], mainCharCard: { name: 'Брамм' } };
globalThis.SillyTavern = { getContext: () => ({ name1: 'Марен Дикая', name2: 'Брамм', chat: [] }) };
globalThis.settings = () => ({}); globalThis.extension_settings = {}; globalThis.logImageDiag = (a, b) => console.log('DIAG', a, String(b || '').slice(0, 200));
for (const c of chunks) { try { (0, eval)(c); } catch (e) {} }
globalThis.SillyTavern = { getContext: () => ({ name1: 'Марен Дикая', name2: 'Брамм', chat: [] }) };
const post = require('fs').readFileSync(process.argv[2], 'utf8');
const chunk = process.argv[3] ? require('fs').readFileSync(process.argv[3], 'utf8') : post;
const q = [{ panel: 1, kind: 'narration', speaker: '', text: 'Брамм прыгнул вперёд и встал между тварью и Марен, щит грохнул о корень.' }, { panel: 2, kind: 'narration', speaker: '', text: 'Марен упала на колено и вдавила в грязь горсть семян почерневшими пальцами.' }, { panel: 3, kind: 'speech', speaker: 'Аврелий', text: 'Мой сон красоты!' }];
const assert = require('assert');
const result = verifyComicQuotesAgainstStory(q, post, chunk, '', ['Брамм', 'Марен Дикая', 'Аврелий', 'Трясинник'], ST, 3);
assert.deepStrictEqual(result.map(x => [x.panel, x.kind, x.speaker, x.text]), q.map(x => [x.panel, x.kind, x.speaker, x.text]));
for (const x of result) console.log(JSON.stringify([x.panel, x.kind, x.speaker, x.text]));
const extraSource = 'Снаружи стемнело. — Подожди, — сказала она. — Я иду. Дождь застучал по крыше. Фонарь мигнул и погас у двери. Ветер качал деревья. — Я вернусь! — крикнула она. Другой герой отвернулся.';
const extra = [
  { panel: 1, kind: 'speech', speaker: 'Ирма', text: 'Подожди, — сказала она. — Я иду.' },
  { panel: 2, kind: 'narration', speaker: 'Ирма', text: 'Фонарь мигнул и погас у двери.' },
  { panel: 3, kind: 'speech', speaker: 'Марен', text: 'Я вернусь!' },
];
const extraResult = verifyComicQuotesAgainstStory(extra, extraSource, extraSource, '', ['Ирма', 'Марен'], null, 3);
assert.deepStrictEqual(extraResult.map(x => [x.panel, x.kind, x.speaker, x.text]), [
  [1, 'speech', 'Ирма', 'Подожди. Я иду.'],
  [2, 'narration', '', 'Фонарь мигнул и погас у двери.'],
  [3, 'speech', 'Марен', 'Я вернусь!'],
]);
console.log('Дополнительные случаи: OK');
