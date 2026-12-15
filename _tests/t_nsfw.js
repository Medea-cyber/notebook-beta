const fs = require('fs');
const head = fs.readFileSync(__dirname + '/t_q2.js', 'utf8').split('\n').slice(0, 12).join('\n');
eval(head.replace(/const (src|lines|chunks)\b/g, 'var $1'));
const d = 'C:/SillyTavern/data/default-user/chats/Брамм/';
const rows = fs.readFileSync(process.env.NNB_CHAT || (d + fs.readdirSync(d).sort().pop()), 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
const st = JSON.parse(JSON.stringify(rows[0].chat_metadata.npc_notebook)); const chat = rows.slice(1);
globalThis.SillyTavern = { getContext: () => ({ name1: 'Марен Дикая', name2: 'Брамм', chat, saveMetadata() {} }) };
globalThis.settings = () => ({}); globalThis.extension_settings = {}; globalThis.logImageDiag = (a, b) => console.log('DIAG', a, String(b || '').slice(0, 200));
for (const c of chunks) { try { (0, eval)(c); } catch (e) {} }
globalThis.nnbAutoFillCastAppearance = async () => {};
(async () => {
  const r = await nnbPreparePageCast(st, 16, { chunkText: chat[16].mes }, ['Брамм', 'Марен Дикая'], '');
  const cases = {
    explicit: '[EXPLICIT] nsfw, explicit, 1boy, 1girl, hetero, close-up, lower body, head out of frame, sex, vaginal, penis, pussy, penetration, legs wrapped around waist, glowing green runes on thighs, dark cloak on moss, night',
    modelDetail: 'nsfw, explicit, 1boy, 1girl, Bram, Maren Wild, penetration close-up, pussy focus, sex, vaginal, penis, sweat, moonlight || CHAR1: 1boy, Bram, black wolf ears || CHAR2: 1girl, Maren Wild, fox ears',
    embrace: '[REACTION] nsfw, explicit, 1boy, 1girl, hetero, close-up, from side, sex, missionary, kissing, breasts, nude || CHAR1: 1boy, Bram, black wolf ears || CHAR2: 1girl, Maren Wild, fox ears',
    oral: '[EXPLICIT] nsfw, explicit, 1boy, 1girl, fellatio, penis, close-up, kneeling',
  };
  for (const [k, raw] of Object.entries(cases)) {
    const pp = parsePanelTextAndCharSlots(raw);
    const c = cleanSingleComicPanelPrompt(pp.prompt || raw, 1, '');
    const caps = (nnbIsNsfwActPrompt(c) && isDetailOrMacroPanelPrompt(c)) ? [] : pp.charCaptions;
    const e = nnbEnforcePageCastOnFrame(c, caps, r.reg, [], st, false);
    const refs = buildRefsForSingleComicFrame({ extraNeg: '' }, e.desc, e.caps, 1, []);
    console.log(`\n== ${k}\n caps in: ${pp.charCaptions.length} -> ${e.caps.length}\n detail: ${isDetailOrMacroPanelPrompt(c)}\n PROMPT: ${e.desc}\n NEG has horror: ${/disembodied penis/.test(refs?.extraNeg || '')} face: ${/\bface, head\b/.test(refs?.extraNeg || '')} slots: ${(refs?.charCaptions || []).length}`);
  }
  console.log('\nslots:', JSON.stringify(parsePanelTextAndCharSlots('a, b, looking down || CHAR1: 1boy, x | CHAR2: 1girl, y, wolf tail || CHAR3: z').charCaptions));
})();
setTimeout(async () => {
  const r = await nnbPreparePageCast(st, 16, { chunkText: chat[16].mes }, ['Брамм', 'Марен Дикая'], '');
  r.reg.forEach(h => console.log('REG', h.name, h.gender, (h.ident || []).filter(t => /tail|skin|scar|tattoo|muscular/.test(t)).join('; ')));
  console.log('MATCH boy:', nnbMatchHero(r.reg, 'nsfw, 1boy, 1girl, sex', 'boy', '', [])?.name);
}, 800);
setTimeout(async () => {
  const r = await nnbPreparePageCast(st, 16, { chunkText: chat[16].rows ? '' : chat[16].mes.replace(/\n/g, ' ') }, ['Марен Дикая', 'Брамм'], '');
  const f1 = 'tall panel, 1girl, Maren Wild, solo, full body, standing, fox ears, fitted dark green linen tunic, laced front, brown suede fitted pants, grey-green wool moss-textured cloak, wooden wolf skull brooch, arms crossed';
  console.log('F1OUT:', nnbEnforcePageCastOnFrame(f1, [], r.reg, [], st, !r.clothesChange).desc);
}, 1200);
setTimeout(async () => {
  const r = await nnbPreparePageCast(st, 16, { chunkText: chat[16].mes.replace(/\n/g, ' ') }, ['Марен Дикая', 'Брамм'], '');
  console.log('TOPLESS flags:', r.reg.map(h => h.name + ':' + !!h.toplessOnPage).join(' '));
  const f3 = '1boy, Bram, solo, close-up, portrait, upper body, black wolf ears, sweaty skin, whispering';
  console.log('F3OUT:', nnbEnforcePageCastOnFrame(f3, [], r.reg, [], st, !r.clothesChange).desc.slice(-120));
  const ex = cleanSingleComicPanelPrompt('[EXPLICIT] nsfw, explicit, 1boy, 1girl, hetero, sex, vaginal, penis, pussy', 1, '');
  console.log('EX:', nnbEnforcePageCastOnFrame(ex, [], r.reg, [], st, false).desc);
}, 1500);
setTimeout(() => {
  const x = 'nsfw, explicit, close-up, uncensored, lower body, head out of frame, 1boy, 1girl, hetero, sex, Bolotnitsa, in water';
  console.log('PASS-EX:', nnbApplyLooksPassports(st, x, ['Юрий', 'Болотница'], 2, [], false));
  console.log('PASS-NSFW:', nnbApplyLooksPassports(st, 'nsfw, explicit, 1girl, nude, sex, Bolotnitsa, upper body', ['Болотница'], 2, [], false));
}, 1800);
setTimeout(() => {
  console.log('RE:', String(nnbNameLatinRe('Болотница')), !!nnbCastLooksFor(st, 'Болотница'), !!nnbLooksCard(st, 'Болотница'));
}, 1900);
setTimeout(async () => {
  const r = await nnbPreparePageCast(st, 16, { chunkText: chat[16].mes.replace(/\n/g, ' ') }, ['Марен Дикая', 'Брамм'], '');
  const o = cleanSingleComicPanelPrompt('[EXPLICIT] nsfw, explicit, cunnilingus, oral sex, pussy, one leg over shoulder, male hands gripping female thighs, close-up, extreme close-up, head out of frame, cropped, campfire light', 1, '');
  console.log('ORAL1:', o);
  console.log('ORAL2:', nnbEnforcePageCastOnFrame(o, [], r.reg, [], st, false).desc);
}, 2100);
setTimeout(async () => {
  const r = await nnbPreparePageCast(st, 26, { chunkText: chat[26].mes.replace(/\n/g, ' ') }, ['Юрий', 'Брамм', 'Марен Дикая'], '');
  console.log('DAY2:', r.reg.map(h => h.name + ' outfit=[' + h.outfit + '] removed=' + JSON.stringify(h.removed)).join(' || '));
}, 2400);
