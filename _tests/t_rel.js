// Связи: факты и нерешённое вместо вывода о чувствах (25.12: отношения у всех становились приторными)
const fs = require('fs'), assert = require('assert');
const lines = fs.readFileSync('index.js', 'utf8').replace(/\r\n/g, '\n').split('\n');
for (let i = 0; i < lines.length; i++) {
  const L = lines[i], fm = L.match(/^(\s{0,2})(async )?function [A-Za-z0-9_$]+\s*\(/);
  if (!fm && !/^\s{0,2}(const|let) [A-Za-z0-9_]+ = /.test(L)) continue;
  const ind = fm ? fm[1] : ''; let j = i;
  if (fm || /[\[{(]\s*$/.test(L)) { j++; while (j < lines.length && !(lines[j].startsWith(ind + '}') || lines[j].startsWith(ind + ']'))) j++; }
  try { (0, eval)(lines.slice(i, j + 1).join('\n').replace(/^\s*(const|let) /, 'var ')); } catch (_) {} i = j;
}
const chat = [{ mes: 'Марта молчит.', name: 'Марк' }];
globalThis.settings = () => ({ tokenSaverMode: false });
globalThis.SillyTavern = { getContext: () => ({ name1: 'Марта', name2: 'Марк', chat, saveMetadata() {}, substituteParams: s => s, chatMetadata: {} }) };
const mk = rels => ({ npcs: [{ id: 1, name: 'Лев', card: 'сосед и друг детства, живёт этажом ниже много лет' }], mainCharCard: { name: 'Марк', isMainChar: true, card: 'хозяин лавки', friendship: 90, romance: 90 },
  relationships: rels || [], nextRelId: 10, nextNpcId: 5, direction: { npcs: true, rels: true }, arcs: [], evolved: [], notes: [], intrigues: [], archive: [], topics: [], map: { places: [] }, time: {}, wardrobe: {}, worldProfile: {} });
const oldV = () => ({ id: 1, a: 'Марк', b: 'Марта', arrow: '↔', type: 'полная преданность', desc: 'безоговорочно любит', locked: false, at: 0 });
const T = {
  'старый вывод о героине в ролевую не идёт'() { const st = mk([oldV()]); assert.equal(nnbRelInjection(st), ''); assert(/OLD FORMAT/.test(formatRelationships(st, true))); },
  'персону переименовали: старый вывод всё равно не идёт'() { const st = mk([{ ...oldV(), b: 'Дикая Роза' }]); assert.equal(nnbRelInjection(st), ''); },
  'старая запись между NPC идёт'() { const st = mk([{ ...oldV(), b: 'Лев' }]); assert(/полная преданность/.test(nnbRelInjection(st))); },
  'записанное руками идёт'() { const st = mk([{ ...oldV(), locked: true }]); assert(/полная преданность/.test(nnbRelInjection(st))); },
  'пустой чат'() { const st = mk(); assert.equal(nnbRelInjection(st), ''); assert(/none yet/.test(formatRelationships(st, true))); },
  'REL переписывает старую'() { const st = mk([oldV()]); parseAndApply('REL [Марк ↔ Марта]: встречаются | он соврал про долг, она вернула ключ', st); assert.equal(st.relationships.length, 1); const s = nnbRelInjection(st); assert(/вернула ключ/.test(s) && !/преданность/.test(s)); },
  'нерешённое добавляется без повторов'() { const st = mk([oldV()]); parseAndApply('UNSETTLED [Марта ↔ Марк]: Марк соврал про долг отца, Марта знает и молчит\nUNSETTLED #R1: Марк соврал про долг своего отца, а Марта знает\nUNSETTLED [Марк ↔ Марта]: не ответил, поедет ли с ней', st); assert.equal(st.relationships[0].open.length, 2); const s = nnbRelInjection(st); assert(/still unsettled: Марк соврал/.test(s) && !/преданность/.test(s)); },
  'нерешённое без связи заводит её'() { const st = mk(); parseAndApply('UNSETTLED [Лев → Марта]: просил не приходить, она пришла', st); assert.equal(st.relationships.length, 1); },
  'SETTLED только с объяснением'() { const st = mk([oldV()]); parseAndApply('UNSETTLED [Марк ↔ Марта]: соврал про долг отца', st); parseAndApply('SETTLED #R1.1', st); assert.equal(st.relationships[0].open.length, 1); parseAndApply('SETTLED #R1.1: признался и показал расписку', st); assert.equal(st.relationships[0].open.length, 0); assert.equal(st.relationships[0].settled.length, 1); assert(/settled: соврал/.test(formatRelationships(st, true))); },
  'номера не повторяются'() { const st = mk([oldV()]); parseAndApply('UNSETTLED #R1: соврал про долг отца\nUNSETTLED #R1: забыл годовщину знакомства', st); parseAndApply('SETTLED #R1.2: извинился, поужинали вместе', st); parseAndApply('UNSETTLED #R1: прячет письма бывшей жены', st); assert.deepEqual(st.relationships[0].open.map(o => o.id), [1, 3]); },
  'DROP не стирает нерешённое и ручное'() { const st = mk([oldV(), { ...oldV(), id: 2, b: 'Лев', locked: true }, { ...oldV(), id: 3, a: 'Лев' }]); parseAndApply('UNSETTLED #R1: соврал про долг отца\nDROP #R1\nDROP #R2\nDROP #R3', st); assert.deepEqual(st.relationships.map(r => r.id), [1, 2]); },
  'имя с дефисом'() { const st = mk(); parseAndApply('REL [Марк ↔ Жан-Поль]: соседи | делят двор', st); assert.equal(st.relationships[0].b, 'Жан-Поль'); assert.equal(st.relationships[0].desc, 'делят двор'); },
  'без скобок и стрелка ->'() { const st = mk(); parseAndApply('REL Марк -> Лев: должник | занял тысячу', st); assert.equal(st.relationships[0].arrow, '→'); assert.equal(st.relationships[0].b, 'Лев'); },
  'похожие имена не путаются'() { for (const [a, b, e] of [['Марк', 'Марта', false], ['Мария', 'Марина', false], ['Лена', 'Лену', true], ['Марк', 'Марком', true], ['Наоя', 'Наоя Дзэнин', true], ['Виктора', 'Виктор Морозов', true], ['Мария', 'Марией', true], ['Алекс', 'Александр', true], ['Дмитрий', 'Дмитрия', true]]) assert.equal(matchesCharacterName(a, b), e, a + '/' + b); },
  'модуль выключен'() { const st = mk([oldV()]); st.direction.rels = false; parseAndApply('UNSETTLED #R1: соврал про долг отца', st); assert(!st.relationships[0].open); assert(!/UNSETTLED/.test(buildNpcSection(st))); },
  'шкалы только размышлению'() { const st = mk(); const a = formatNpcs(st.npcs, false, st), b = formatNpcs(st.npcs, true, st); assert(!/глубок|близкие|друзья|дружба|romantically|internal/i.test(a), a); assert(!/undefined|\n\s*\n/.test(a)); assert(/дружба 90\/100/.test(b)); },
  'SCALE идёт вниз'() { const st = mk(); parseAndApply('SCALE [Марк]: дружба=-15 | романтика=-5', st); assert.equal(st.mainCharCard.friendship, 75); assert.equal(st.mainCharCard.romance, 85); },
};
let bad = 0;
for (const [n, f] of Object.entries(T)) { try { f(); console.log('ok  ', n); } catch (e) { bad++; console.log('FAIL', n, '|', String(e.message).slice(0, 300)); } }
if (bad) process.exit(1); console.log('OK');
