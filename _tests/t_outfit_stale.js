// Одежда прошлого дня не должна попадать в кадр (ошибка 21.12: Юль в футболке 23.10 получил блузку и юбку от 14.10)
const fs = require('fs'), assert = require('assert');
const lines = fs.readFileSync('index.js', 'utf8').replace(/\r\n/g, '\n').split('\n');
for (let i = 0; i < lines.length; i++) {
  const L = lines[i], fm = L.match(/^(\s{0,2})(async )?function [A-Za-z0-9_$]+\s*\(/);
  if (!fm && !/^\s{0,2}(const|let) [A-Za-z0-9_]+ = /.test(L)) continue;
  const ind = fm ? fm[1] : ''; let j = i;
  if (fm || /[\[{(]\s*$/.test(L)) { j++; while (j < lines.length && !(lines[j].startsWith(ind + '}') || lines[j].startsWith(ind + ']'))) j++; }
  try { (0, eval)(lines.slice(i, j + 1).join('\n').replace(/^\s*(const|let) /, 'var ')); } catch (_) {} i = j;
}
const rec = JSON.parse(fs.readFileSync(process.argv[2] || '_tests/fixtures/outfit_stale_r1_002.json', 'utf8'));
const chat = Array.from({ length: rec.mesId + 1 }, (_, i) => ({ mes: i === rec.mesId ? rec.postRaw : 'текст', name: 'Юль' }));
globalThis.SillyTavern = { getContext: () => ({ name1: 'Хана', name2: 'Юль', chat, saveMetadata() {}, substituteParams: s => s, chatMetadata: {} }) };
globalThis.settings = () => ({}); globalThis.logImageDiag = () => {};
const b = rec.before;
const st = { mainCharCard: { ...b.mainChar }, npcs: b.npcs.map(n => ({ ...n })), heroOutfits: JSON.parse(JSON.stringify(b.heroOutfits)), castLooks: {}, wardrobe: {}, time: { date: b.time.date }, direction: { time: b.time.directionTime } };
nnbOutfitMesCtx = rec.mesId;
console.log('outfitDay', nnbOutfitDay(st));
console.log('memory', JSON.stringify(nnbHeroOutfitMemory(st)));
const reg = nnbBuildPageCast(st, ['юль'], '', nnbHeroOutfitMemory(st));
console.log('reg', JSON.stringify(reg.map(h => ({ name: h.name, outfit: h.outfit, removed: h.removed }))));
const r = nnbEnforcePageCastOnFrame('1boy, solo, standing on balcony, thin worn white t-shirt', [], reg, [], st, true);
console.log('frame', r.desc);
assert(!/blouse|skirt/.test(r.desc), 'вчерашняя одежда попала в кадр');
console.log('OK');
