// Самопроверка check.js: на каждое правило искусственная запись с нарушением + чистые записи.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const STYLE = 'artistA, artistB,, ';
const POST = '<rp_plan>Mood & Continuity: тихий вечер, Юри хочет остаться незамеченной у окна кафе</rp_plan>[Date: 23/10/2024, Wednesday | Time: 20:45]\nЮри сидит у окна. «Привет, Сиан», — говорит она тихо. Сиан пожимает плечами.';
const before = {
    persona: { name: 'Хана', description: 'She has long soft pink hair and rose-pink eyes.', wardrobeAppearanceEn: '' },
    mainChar: { name: 'Юль', appearanceEn: '1boy, short hair, Dark Magenta hair, purple eyes', altLooks: 'Юри = 1girl, long hair, black hair, purple eyes, black choker', outfitEn: '' },
    npcs: [{ name: 'Ын Сиан', appearanceEn: '1girl, light blue short hair, light blue eyes', altLooks: '', outfitEn: 'beige sweater' }],
    heroOutfits: { 'юль': { name: 'Юль', en: 'holding black velvet choker, coat rack', date: '2024-10-14' }, 'ын сиан': { name: 'Ын Сиан', en: 'red leather jacket', date: '2024-10-14' } },
    time: { date: '2024-10-14' },
};
function rec(id, mode, frames, quotes = []) {
    const diag = [], requests = [];
    frames.forEach(f => {
        diag.push(`[x] Страж внешности: кто в сцене: — | CAST: ${f.cast}`);
        if (f.who) diag.push(`[x] 🧬 Кадр с одним героем → «${f.who}»: сверено`);
        diag.push('[x] Запуск NovelAI (m): ПОЗИТИВ');
        requests.push({ input: STYLE + f.base, negative: f.neg || 'lowres', v4_prompt: f.slots ? { caption: { char_captions: f.slots.map(s => ({ char_caption: s })) } } : null });
    });
    diag.push('[x] Картинка успешно получена и сохранена!: /user/images/t/' + id + '.jpg');
    return { id, run: 't', case: id, chat: 'test', mode, ok: true, error: '', postRaw: POST, before, requests, diag, images: ['/user/images/t/' + id + '.jpg'],
        scene: { pages: { ['/user/images/t/' + id + '.jpg']: { comicQuotes: quotes } } } };
}
const C = 'юри, ын сиан';
const cases = [
    ['clean1', 'S', [{ cast: C, base: '2girls, cafe', slots: ['1girl, long hair, black hair, purple eyes', '1girl, light blue short hair, light blue eyes'] }], [{ panel: 1, kind: 'speech', speaker: 'Юри', text: 'Привет, Сиан' }], []],
    ['clean2', 'V', [{ cast: 'юри, хана', base: '1girl, pov, female pov, cafe, long hair, black hair, purple eyes' }], [], []],
    ['i1', 'K', [{ cast: C, base: '1girl, solo, green hair, cafe' }], [], ['И1']],
    ['i2', 'K', [{ cast: C, base: '2girls', slots: ['1girl, black hair, light blue eyes', '1girl, light blue short hair'] }], [], ['И2']],
    ['i3', 'K', [{ cast: 'юри', base: '3girls, cafe' }], [], ['И3']],
    ['i4', 'K', [{ cast: 'юри, юль', base: '1girl, solo, black hair, Dark Magenta hair' }], [], ['И4']],
    ['i5', 'K', [{ cast: 'юль', base: '1boy, solo, Dark Magenta hair, 1.3::coat rack::' }], [], ['И5']],
    ['i6', 'S', [{ cast: C, base: '1girl, solo, black hair' }], [{ panel: 1, kind: 'speech', speaker: 'Юри', text: 'Этого в посте нет вообще' }, { panel: 2, kind: 'narration', speaker: '', text: 'English caption here' }], ['И6']],
    ['i7', 'K', [{ cast: C, base: '1girl, solo, black hair, Mood & Continuity' }], [], ['И7']],
    ['i8', 'K', [{ cast: C, base: '1girl, Eun Sian, solo, light blue short hair' }], [], ['И8']],
    ['i9', 'P', [{ cast: 'юри, хана', base: '2girls, cafe', slots: ['1girl, black hair', '1girl, long soft pink hair'] }], [], ['И9', 'И3']],
    ['i10', 'K', [{ cast: C, who: 'Ын Сиан', base: '1girl, solo, hand focus, black hair' }], [], ['И10']],
    ['i11', 'K', [{ cast: 'юль', base: '1boy, solo, Dark Magenta hair, holding black wig' }], [], ['И11']],
];
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'nnbchk-'));
cases.forEach(([id, mode, frames, quotes]) => fs.writeFileSync(path.join(dir, `nnbtest_${id}.json`), JSON.stringify(rec(id, mode, frames, quotes))));
execFileSync(process.execPath, [path.join(__dirname, 'check.js'), dir, '--out', path.join(dir, 'r')]);
const rep = JSON.parse(fs.readFileSync(path.join(dir, 'r.json'), 'utf8'));
let fail = 0;
for (const [id, , , , want] of cases) {
    const got = [...new Set(rep.items.filter(x => x.id === id && x.level === 'нарушение').map(x => x.rule))].sort();
    const ok = JSON.stringify(got) === JSON.stringify([...want].sort());
    if (!ok) fail++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${id}: ждали [${want.join(',')}], получили [${got.join(',')}]${ok ? '' : '  ' + rep.items.filter(x => x.id === id).map(x => x.rule + ': ' + x.msg).join(' | ')}`);
}
if (rep.unknown.length) console.log('нераспознанное:', rep.unknown.join(' | '));
console.log(fail ? `ПРОВАЛ: ${fail}` : 'ВСЕ ПРАВИЛА ЛОВЯТСЯ');
process.exit(fail ? 1 : 0);
