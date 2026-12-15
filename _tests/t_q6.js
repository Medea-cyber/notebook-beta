const fs = require('fs');
const base = fs.readFileSync(__dirname + '/t_q2.js', 'utf8').split('\n').slice(0, 16).join('\n');
eval(base.replace(/^const post[\s\S]*$/m, ''));
const post = fs.readFileSync(__dirname + '/post6.txt', 'utf8');
const q = [{ panel: 1, kind: 'narration', speaker: '', text: 'Марен стояла на коленях у борта без накидки, в одной зелёной тунике с закатанными рукавами, и вела ладонью по чёрной воде.' }, { panel: 2, kind: 'narration', speaker: '', text: 'Серебряный гребень эльфа торчал у неё в камышовой причёске, как корона.' }, { panel: 3, kind: 'speech', speaker: 'Аврелий', text: 'Что?!' }];
for (const x of verifyComicQuotesAgainstStory(q, post, post, '', ['Марен Дикая', 'Кикимора', 'Аврелий'], ST, 3)) console.log(JSON.stringify([x.panel, x.kind, x.speaker, x.text]));
