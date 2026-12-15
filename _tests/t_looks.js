const fs = require('fs'), assert = require('assert');
const lines = fs.readFileSync('index.js', 'utf8').replace(/\r\n/g, '\n').split('\n');
for (let i = 0; i < lines.length; i++) {
  const L = lines[i], fm = L.match(/^(\s{0,2})(async )?function [A-Za-z0-9_$]+\s*\(/);
  if (!fm && !/^\s{0,2}const [A-Za-z0-9_]+ = /.test(L)) continue;
  const ind = fm ? fm[1] : ''; let j = i;
  if (fm || /[\[{(]\s*$/.test(L)) { j++; while (j < lines.length && !(lines[j].startsWith(ind + '}') || lines[j].startsWith(ind + ']'))) j++; }
  try { (0, eval)(lines.slice(i, j + 1).join('\n').replace(/^\s*const /, 'var ')); } catch (_) {} i = j;
}
const post = 'Брамм и Марен Дикая встретили кикимору. Кикимора поднялась из болота.';
globalThis.SillyTavern = { getContext: () => ({ name1:'Марен Дикая', name2:'Брамм', chat:[{mes:post,name:'Брамм'}], saveMetadata(){}, substituteParams:s=>s }) };
globalThis.settings = () => ({}); globalThis.logImageDiag = () => {};
const st = { npcs:[{name:'Брамм',appearanceEn:'black hair, blue eyes'}, {name:'Марен Дикая',appearanceEn:'red hair, green eyes'}], wardrobe:{}, scenes:[] };
const tags = ['small body','hunched posture','frog face','yellow eyes','reed hair','green skin','mossy cloak','peat covered body','root fingers','webbed feet'];
const raw = `CAST: Брамм, Марен Дикая, Кикимора\nLOOKS: Kikimora = ${tags.join(', ')}\nPANEL1: 1boy, Bramm, 1girl, Maren, forest\nPANEL2: Kikimora, frog face, green skin, swamp\nPANEL3: 1girl, Maren, close-up, red hair`;
nnbReadLooksPassports(st, raw);
assert.deepStrictEqual(st.castLooks['кикимора'].ident, tags);
const cast = ['Брамм','Марен Дикая','Кикимора'];
const panels = raw.split('\n').filter(x=>/^PANEL/.test(x)).map(x=>x.replace(/^PANEL\d+: /,''));
const out = panels.map((p,i)=>nnbStripNameTokensForNai(nnbApplyLooksPassports(st,p,cast,i+1),cast));
for (const tag of tags) assert(out[1].split(/,\s*/).includes(tag), tag);
assert(!/kikimora/i.test(out[1]));
for(const i of [0,2]) for(const tag of tags) assert(!out[i].split(/,\s*/).includes(tag));
const opts = {enabled:true,stripMode:true,framesPerPage:3,linesMode:'off'};
const req = scenePromptRequest(st,0,'third',null,'',opts);
assert(req.includes('Кикимора: [Tags: '+tags.join(', ')+']'));
assert(req.includes('omit entries for those with either'));
console.log('Паспорт внешности: OK');
console.log(req.split('\n').filter(x=>/^(CAST:|LOOKS:|PANEL[123]:)/.test(x)).join('\n'));
