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
globalThis.SillyTavern = { getContext: () => ({ name1: 'Марен Дикая', name2: 'Брамм', chat: [] }) };
globalThis.settings = () => ({}); globalThis.extension_settings = {}; globalThis.logImageDiag = (a, b) => console.log('DIAG', a, String(b || '').slice(0, 300));
for (const c of chunks) { try { (0, eval)(c); } catch (e) {} }
const P3 = "wide panel, wide shot, 1girl, 1girl, cold misty bog camp, crackling campfire between them, morning grey fog, overturned wooden rowboat, fallen pine trunk, eye contact, solemn negotiation || CHAR1: 1girl, fox girl, Maren Дикая, slender, long straight copper hair tied back with leather cord, fox ears, fluffy fox tail, moss green eyes, sitting by fire, fitted dark green linen tunic || CHAR2: 1girl, adult woman, Ирма, tall, jaw-length straight wet black hair, pale face, sitting on overturned rowboat, red royal tabard, dark oiled cloak";
const pp = parsePanelTextAndCharSlots(P3);
console.log('parsed caps', pp.charCaptions.length, '| prompt', pp.prompt.slice(0, 120));
const cl = cleanSingleComicPanelPrompt(pp.prompt, 2, '');
console.log('cleaned', cl.slice(0, 200));
console.log('merge:', nnbMergeRepeatedCountTags('wide shot, 1girl, 1girl, bog camp, eye contact'), '|', nnbMergeRepeatedCountTags('1girl, 1boy, fire'), '|', nnbMergeRepeatedCountTags('2girls, 1girl, x'));
const r = buildRefsForSingleComicFrame({ charCaptions: [] }, cl, pp.charCaptions, 2, []);
console.log('slots kept:', r.charCaptions.length);
const st = { castLooks: {} };
nnbReadLooksPassports(st, 'CAST: Брамм, Марен Дикая, Ирма\nLOOKS: Ирма = 1girl, adult woman, tall, pale skin, jaw-length hair, wet black hair, serious expression, sitting on overturned rowboat, red royal tabard, leather bird mask on lap');
console.log('passport:', JSON.stringify(st.castLooks['ирма']));
const P3b = "wide panel, wide shot, 1boy, 1girl, Bramm, Maren, spring, bubble, CHAR1: 1boy, Bramm, tall, black wolf ears || CHAR2: 1girl, Maren, fox girl, copper hair";
const pb = parsePanelTextAndCharSlots(P3b); console.log('comma slot:', pb.charCaptions.length, '|', pb.prompt);
const pc = parsePanelTextAndCharSlots("a, b | CHAR1: 1girl, x || CHAR2: 1boy, y"); console.log('single bar:', pc.charCaptions.length, '|', pc.prompt);
console.log('hands:', cleanSingleComicPanelPrompt('[HANDS] solo, hand focus, 1girl, close-up, pale slender fingers, pulling leech', 1, ''));
const rh = buildRefsForSingleComicFrame({ extraNeg: '' }, cleanSingleComicPanelPrompt('[HANDS] solo, hand focus, 1girl, pale fingers, pulling leech', 1, ''), [], 1, []);
console.log('neg has face:', /\bface, head\b/.test(rh.extraNeg));
const rl = buildRefsForSingleComicFrame({ extraNeg: '' }, 'extreme close-up, lips, holding cup, head out of frame', [], 1, []);
console.log('lips neg has face:', /\bface, head\b/.test(rl.extraNeg || ''));
console.log('quote re:', NNB_QUOTE_LINE_RE.test('PANEL3: x\n\nQUOTE1: SPEECH | A | b'), NNB_QUOTE_LINE_RE.test('PANEL3: 1girl, solo, close-up, night, swamp camp'), NNB_QUOTE_LINE_RE.test('**QUOTE 2:** NARRATION | x'));
console.log('hair1:', nnbNaiHairLengthTags('1girl, pale skin, jaw-length straight black hair, dark eyes'));
console.log('hair2:', nnbNaiHairLengthTags('2girls, jaw-length straight black hair, long straight copper hair'));
console.log('hair3:', nnbNaiHairLengthTags('1girl, short hair, chin-length hair'));
console.log('hair4:', nnbNaiHairLengthTags('1boy, shoulder-length messy brown hair'));
console.log('hair5:', nnbNaiHairLengthTags('1girl, long straight copper hair'));
console.log('set1:', JSON.stringify(nnbSettingTokens('1boy, 1girl, medium shot, Yuri undressing on muddy riverbank, stepping into dark stream, thick fog, morning mist, cattails, reeds, swamp stream, early dawn')));
console.log('set3:', JSON.stringify(nnbSettingTokens('1boy, solo, lying on sandbank, shallow water, pink morning mist, sunrise light')));
{ settings = () => ({}); const st0 = {}; const ids = new Set(); for (let i = 0; i < 60; i++) ids.add(nnbPickPageLayout(st0, 3, true, 'он ласкал её языком медленно').id);
  console.log('LAYOUTS-NSFW:', [...ids].join(','), [...ids].some(id => nnbLayoutHasStrip(nnbFindPageLayout(id, 3), 3)) ? 'HAS STRIP' : 'no strip'); }
