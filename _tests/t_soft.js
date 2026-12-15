const fs = require('fs');
const head = fs.readFileSync(__dirname + '/t_q2.js', 'utf8').split('\n').slice(0, 12).join('\n');
eval(head.replace(/const (src|lines|chunks)\b/g, 'var $1'));
const rows = fs.readFileSync(process.env.NNB_CHAT || 'C:/SillyTavern/data/default-user/backups/chat_______fa7f342c_20261215-202050.jsonl', 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
const st = JSON.parse(JSON.stringify(rows[0].chat_metadata.npc_notebook)); const chat = rows.slice(1);
const nbSet = JSON.parse(fs.readFileSync('C:/SillyTavern/data/default-user/settings.json', 'utf8')).extension_settings.npc_notebook;
const meta = JSON.parse(JSON.stringify(rows[0].chat_metadata)); meta.npc_notebook = st;
globalThis.SillyTavern = { getContext: () => ({ name1: 'Марен Дикая', name2: 'Брамм', chat, chatMetadata: meta, chatId: 'test', extensionSettings: { npc_notebook: nbSet }, characters: [{ name: 'Брамм', avatar: 'Брамм.png', description: 'Bram, a tall wolf-eared mercenary.' }], characterId: 0, substituteParams: (x) => x, getRequestHeaders: () => ({}), saveMetadata() {} }) };
globalThis.settings = () => nbSet; globalThis.extension_settings = { npc_notebook: nbSet }; globalThis.logImageDiag = (a, b) => console.log('DIAG', a, '\n    ', String(b || '').slice(0, 400));
globalThis.store = () => st; globalThis.toastr = { info() {}, warning() {}, success() {}, error() {} };
for (const c of chunks) { try { (0, eval)(c); } catch (e) {} }
const RU = /(член|вош[её]л в неё|входил в неё|оседлал|взяла его в рот|языком|сзади, прижимая)/i;
const EN = /\b(penis|pussy|vaginal|fellatio|cunnilingus|penetration|nsfw|explicit|18\+ RULE|\[EXPLICIT\] \(18)/i;
let bad = 0;
for (const i of [16, 20, 22, 24]) {
  let req = '';
  try { req = scenePromptRequest(st, i, 'third', ['Брамм', 'Марен Дикая'], '', { enabled: true, stripMode: true, framesPerPage: 3, styleId: 'my_nai_comic', linesMode: 'auto', chunkIndex: 0, chunkTotal: 1, chunkText: chat[i].mes, fullPost: false }); } catch (e) { console.log('REQ ERR', i, e.message); continue; }
  const soft = nnbSoftenWriterRequest(req);
  const ru = soft.match(RU), en = soft.match(EN);
  console.log(`== ${i}: len ${req.length} → ${soft.length}; marks ${(soft.match(/Интимная близость №\d+/g) || []).join(', ')}; INTIMATE rule ${/INTIMATE RULE/.test(soft)}; left RU=${ru ? ru[0] : '-'} EN=${en ? en[0] : '-'}`);
  if (ru || en) { bad++; const k = soft.indexOf((ru || en)[0]); console.log('   ...' + soft.slice(Math.max(0, k - 200), k + 120).replace(/\n/g, ' ⏎ ')); }
  // ответ модели с [INTIMATE N]
  const n = Number(((soft.match(/Интимная близость №(\d+)/) || [])[1]) || 0);
  const fake = `CAST: Брамм, Марен Дикая\nPANEL1: 1boy, 1girl, medium shot, tent interior, rain || CHAR1: 1boy, Bram || CHAR2: 1girl, Maren\nPANEL2: [INTIMATE ${n}] tent interior, rain, dim light\nPANEL3: 1girl, solo, close-up, portrait, Maren, tent interior\nQUOTE1: SPEECH | Брамм | Слушаюсь.`;
  console.log('   →', nnbIntimateFramesToExplicit(fake, chat[i].mes).split('\n')[2]);
  const noMark = fake.replace(`[INTIMATE ${n}] `, '[REACTION] 1boy, 1girl, kissing, ');
  console.log('   fallback →', nnbIntimateFramesToExplicit(noMark, chat[i].mes).split('\n')[2].slice(0, 200));
}
console.log(bad ? `SOFT_BAD ${bad}` : 'SOFT_OK');
