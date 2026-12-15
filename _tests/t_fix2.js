const fs = require('fs');
const head = fs.readFileSync(__dirname + '/t_q2.js', 'utf8').split('\n').slice(0, 12).join('\n');
eval(head.replace(/const (src|lines|chunks)\b/g, "var $1"));
const d = 'C:/SillyTavern/data/default-user/chats/Брамм/';
const rows = fs.readFileSync(d + fs.readdirSync(d).sort().pop(), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
const st = JSON.parse(JSON.stringify(rows[0].chat_metadata.npc_notebook)); const chat = rows.slice(1);
globalThis.SillyTavern = { getContext: () => ({ name1: 'Марен Дикая', name2: 'Брамм', chat, saveMetadata() {} }) };
globalThis.settings = () => ({}); globalThis.extension_settings = {}; globalThis.logImageDiag = (a, b) => console.log('DIAG', a, String(b || '').slice(0, 160));
for (const c of chunks) { try { (0, eval)(c); } catch (e) {} }
globalThis.nnbAutoFillCastAppearance = async () => {};
(async () => {
  for (const [mid, cast] of [[14, ['Юрий', 'Ирма', 'Марен Дикая']], [8, ['Ирма', 'Марен Дикая', 'Брамм']], [12, ['Юрий', 'Брамм']]]) {
    console.log('=== mes', mid);
    const r = await nnbPreparePageCast(st, mid, { chunkText: chat[mid].mes }, cast, '');
    r.reg.forEach(h => console.log(' ', h.name, '| outfit:', String(h.outfit).slice(0, 150), '| removed:', JSON.stringify(h.removed)));
    console.log('  cast now:', cast.join(', '));
  }
  console.log('fix:', nnbNaiFixLookTags('1girl, small hunchbacked swamp hag, frog-like face, no bangs, jaw-length straight black hair'));
  console.log('shave:', nnbApplyIdentityLock('1boy, Bramm, stubble, short beard, black wolf ears', { ident: ['clean-shaven', 'black wolf ears'] }));
})();
setTimeout(() => {
  const t = chat[14].mes; console.log('---TEXT14---\n' + t);
  t.split(/(?<=[.!?…])\s+/).forEach((x, i) => { if (NNB_CLOTHES_CHANGE_RU_RE.test(x)) console.log('CHG', i, x.slice(0, 200)); });
}, 500);
setTimeout(async () => {
  const r = await nnbPreparePageCast(st, 14, { chunkText: chat[14].mes }, ['Юрий', 'Ирма', 'Марен Дикая'], '');
  const d = cleanSingleComicPanelPrompt('[HANDS] solo, hand focus, 1girl, close-up, pale slender fingers, Irma, pulling a fat black leech, campfire', 1, '');
  console.log('HANDIN:', d);
  console.log('HANDOUT:', nnbEnforcePageCastOnFrame(d, [], r.reg, ['Ирма'], st).desc);
}, 900);
