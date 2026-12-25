// Одежда, названная в посте, главнее памяти и карточки (25.12: на Юле толстовка со скелетом, а рисовалась водолазка)
const fs = require('fs'), assert = require('assert');
const lines = fs.readFileSync('index.js', 'utf8').replace(/\r\n/g, '\n').split('\n');
for (let i = 0; i < lines.length; i++) {
  const L = lines[i], fm = L.match(/^(\s{0,2})(async )?function [A-Za-z0-9_$]+\s*\(/);
  if (!fm && !/^\s{0,2}(const|let) [A-Za-z0-9_]+ = /.test(L)) continue;
  const ind = fm ? fm[1] : ''; let j = i;
  if (fm || /[\[{(]\s*$/.test(L)) { j++; while (j < lines.length && !(lines[j].startsWith(ind + '}') || lines[j].startsWith(ind + ']'))) j++; }
  try { (0, eval)(lines.slice(i, j + 1).join('\n').replace(/^\s*(const|let) /, 'var ')); } catch (_) {} i = j;
}
globalThis.settings = () => ({ autoAppearance: false }); globalThis.logImageDiag = () => {};
const mk = (mem, card) => ({ mainCharCard: { name: 'Юль', appearanceEn: '1boy, short hair, purple eyes', outfitEn: card || '' }, npcs: [{ name: 'Ын Сиан', appearanceEn: '1girl, black hair', card: 'девушка' }],
  heroOutfits: mem ? { 'юль': { name: 'Юль', en: mem, date: '2024-10-31' } } : {}, castLooks: {}, wardrobe: {}, time: { date: '2024-10-31' }, direction: { time: true } });
async function run(post, mem, card, frame) {
  const chat = [{ mes: post, name: 'Юль' }];
  globalThis.SillyTavern = { getContext: () => ({ name1: 'Хана', name2: 'Юль', chat, saveMetadata() {}, substituteParams: s => s, chatMetadata: {} }) };
  const st = mk(mem, card);
  const p = await nnbPreparePageCast(st, 0, { chunkText: post }, ['Юль'], '');
  const h = p.reg.find(x => x.name === 'Юль');
  const f = frame ? nnbEnforcePageCastOnFrame(frame, [], p.reg, [], st, !p.clothesChange).desc : '';
  return { outfit: h.outfit, frame: f };
}
(async () => {
  const T = 'black turtleneck, black pants, sneakers', F = '1boy, solo, standing, black hoodie, moon pendant, black pants';
  const cases = [
    ['память', 'На Юле была толстовка со скелетом, на шее висела подвеска в виде луны. Он улыбнулся.', T, '', F, /skeleton print/, /turtleneck/],
    ['карточка', 'Юль стоял у двери. На нём была толстовка со скелетом и подвеска-луна.', '', T, F, /skeleton print/, /turtleneck/],
    ['в толстовке', 'Юль ждал у входа в чёрной толстовке с нарисованным скелетом.', T, '', F, /black skeleton print hoodie/, /turtleneck/],
    ['модель написала водолазку', 'На Юле толстовка со скелетом.', T, '', '1boy, solo, black turtleneck, moon pendant', /skeleton print hoodie/, /turtleneck/],
    ['смотрит на чужую', 'Юль посмотрел на толстовку со скелетом в витрине.', T, '', '1boy, solo, black turtleneck', /turtleneck/, /hoodie/],
    ['уткнулся', 'Юль уткнулся лбом в толстовку Сиан.', T, '', '1boy, solo, black turtleneck', /turtleneck/, /hoodie/],
    ['речь', 'Юль усмехнулся. «На мне была толстовка со скелетом», — вспомнил он.', T, '', '1boy, solo, black turtleneck', /turtleneck/, /hoodie/],
    ['пальто поверх', 'Юль пришёл в сером пальто.', T, '', '1boy, solo, black turtleneck', /turtleneck/, /hoodie/],
    ['без одежды в тексте', 'Юль улыбнулся.', T, '', '1boy, solo, black turtleneck', /turtleneck/, /skeleton/],
  ];
  let bad = 0;
  for (const [n, post, mem, card, frame, must, not] of cases) {
    const r = await run(post, mem, card, frame);
    const ok = must.test(r.frame) && !not.test(r.frame); if (!ok) bad++;
    console.log(ok ? 'ok  ' : 'FAIL', n, '| outfit:', r.outfit, '| frame:', r.frame);
  }
  assert(!bad, bad + ' случаев не прошло'); console.log('OK');
})().catch(e => { console.error(e.message); process.exit(1); });
