// node gallery.js <папка с nnbtest_*.json> <out.html> — страница со всеми картинками прогона и нарушениями из report.json
'use strict';
const fs = require('fs'), path = require('path');
const [dir, out] = process.argv.slice(2);
const files = fs.readdirSync(dir).filter(f => /^nnbtest_.*\.json$/.test(f) && !/migration/.test(f)).sort();
let rep = { items: [] }; try { rep = JSON.parse(fs.readFileSync(path.join(dir, 'report.json'), 'utf8')); } catch (e) { /* нет отчёта */ }
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const MODE = { K: 'взгляд со стороны', V: 'чистый взгляд из глаз', P: 'из глаз с рукой', S: 'одна страница манхвы', G: 'глава манхвы' };
let h = '<!doctype html><meta charset="utf-8"><title>Прогон картинок</title><style>body{font:14px sans-serif;background:#222;color:#ddd;margin:16px}.c{border-top:1px solid #555;padding:10px 0}img{max-height:420px;margin:4px;border:1px solid #444}.v{color:#f88}.w{color:#db8}</style>';
h += `<h2>Прогон: ${files.length} случаев</h2>`;
for (const f of files) {
    const r = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
    const its = rep.items.filter(x => x.id === r.id);
    h += `<div class="c"><b>${esc(r.id)}</b> · ${esc(r.case)} · ${esc(MODE[r.mode] || r.mode)} · повтор ${r.rep} · сообщение ${r.mesId} ${r.ok ? '' : '<span class="v">НЕ НАРИСОВАНО: ' + esc(r.error) + '</span>'}`;
    for (const x of its) h += `<div class="${x.level === 'нарушение' ? 'v' : 'w'}">${esc(x.rule)} кадр ${x.frame}: ${esc(x.msg)}</div>`;
    h += '<div>' + (r.images || []).map(u => `<a href="${esc(u)}" target="_blank"><img src="${esc(u)}" loading="lazy"></a>`).join('') + '</div></div>';
}
fs.writeFileSync(out, h, 'utf8');
console.log('ok', files.length);
