const fs = require('fs');
const base = fs.readFileSync(__dirname + '/t_q2.js', 'utf8').split('\n').slice(0, 16).join('\n');
eval(base.replace(/^const post[\s\S]*$/m, ''));
const post = fs.readFileSync(__dirname + '/post6.txt', 'utf8');
console.log('change re:', NNB_CLOTHES_CHANGE_RU_RE.test(post), NNB_CLOTHES_CHANGE_RU_RE.source.slice(0, 300));
const st = { npcs: [], wardrobe: { items: [] }, personaGender: "girl" };
try { const r = nnbSyncOutfitMemoryWithPost(st, post, ['Марен Дикая', 'Брамм', 'Аврелий']); console.log('sync', JSON.stringify(r).slice(0, 600)); } catch (e) { console.log('ERR', e.message); }
const items = nnbPostClothes(post, ['Марен Дикая', 'Брамм', 'Аврелий'], st);
console.log('items', JSON.stringify(items.map(i => ({ hero: i.hero, ru: i.ru, en: i.en, cat: i.cat, remove: i.remove, mat: i.mat }))));
const u = 'Марен сбрасывает тяжёлую моховую накидку на руки Юрию, закатывает рукава туники и первой лезет в плоскодонку.';
console.log('items2', JSON.stringify(nnbPostClothes(u, ['Марен Дикая', 'Юрий'], st).map(i => ({ hero: i.hero, ru: i.ru, en: i.en, cat: i.cat, remove: i.remove }))));
const s1 = 'Марен стояла на коленях у борта без накидки, в одной зелёной тунике.';
const low = s1.toLowerCase();
console.log('subs', JSON.stringify(nnbSubjectsInSpan(low, 0, low.indexOf('накидки'), ['Марен Дикая', 'Брамм'], st)), 'g', nnbGenderOfName('Марен Дикая', st));
const outfit = 'fitted dark green linen tunic, laced front, grey-green wool moss-textured cloak, wooden wolf skull brooch, brown suede fitted pants, soft leather moccasins';
console.log('lock', nnbApplyOutfitLock('1girl, solo, kneeling in boat, fox ears', outfit, null, [{ cat: 'outer', sig: 'cloak' }], false));
console.log('lock2', nnbApplyOutfitLock('1girl, solo, kneeling in boat, grey-green wool moss-textured cloak', outfit, null, [{ cat: 'outer', sig: 'cloak' }], false));
console.log('lockfull', nnbApplyOutfitLock('1girl, solo, kneeling in boat', outfit, null, [{ cat: 'outer', sig: 'cloak' }], true));
console.log('lockfull-noremove', nnbApplyOutfitLock('1girl, solo, kneeling in boat', outfit, null, null, true));
