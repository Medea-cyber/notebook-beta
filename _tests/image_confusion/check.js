// Проверка правил И1–И11 (PLAN.md) по записям прогонщика nnbtest_*.json.
// node check.js <папка> [--out <префикс отчёта>]  → <префикс>.md и <префикс>.json
'use strict';
const fs = require('fs');
const path = require('path');

// ---------- цвета ----------
const COLOR = {
    black: 'black', raven: 'black', white: 'white', blonde: 'blonde', blond: 'blonde', golden: 'blonde', gold: 'blonde', platinum: 'blonde',
    brown: 'brown', chestnut: 'brown', auburn: 'red', red: 'red', crimson: 'red', scarlet: 'red', burgundy: 'red', maroon: 'red', ginger: 'orange', orange: 'orange',
    pink: 'pink', rose: 'pink', magenta: 'magenta', fuchsia: 'magenta', purple: 'purple', violet: 'purple', lavender: 'purple', lilac: 'purple', plum: 'purple',
    blue: 'blue', navy: 'blue', cyan: 'aqua', aqua: 'aqua', teal: 'aqua', turquoise: 'aqua', green: 'green', emerald: 'green', grey: 'grey', gray: 'grey', silver: 'grey',
    yellow: 'yellow', amber: 'yellow', hazel: 'brown',
};
const NEAR = [['purple', 'magenta'], ['pink', 'magenta'], ['blue', 'aqua'], ['grey', 'white'], ['blonde', 'yellow'], ['red', 'magenta'], ['brown', 'red']];
const near = (a, b) => a === b || NEAR.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const coreOf = s => { let c = null; for (const w of String(s).toLowerCase().split(/[^a-z]+/)) if (COLOR[w]) c = COLOR[w]; return c; };
const cleanTag = t => t.replace(/-?\d+(\.\d+)?::/g, '').replace(/::/g, '').replace(/[{}\[\]()]/g, '').trim();
const tagsOf = s => String(s || '').split(',').map(cleanTag).filter(Boolean);
const SKIP_HAIR = /\b(wig|dyed|highlights?|streaks?|tips|inner|gradient|ribbon|ornament|band|clip|tie|pin|bow)\b/i;
const HAIR_OBJECT = /\b(comb|flowers?|hairpin|pins?|clips?|leaf|leaves|twigs?|feathers?|beads?|stuck in|in (her|his|their) hair|tangled in)\b/i; // «silver comb stuck in reed hair» — цвет у предмета, не у волос
function colorsIn(text) {
    const hair = [], eyes = [], warn = [];
    for (const t of tagsOf(text)) {
        const l = t.toLowerCase();
        let m = l.match(/^(.*\S)\s+hair$/);
        if (m) { if (HAIR_OBJECT.test(m[1])) continue; const c = coreOf(m[1]); if (c) { if (SKIP_HAIR.test(l)) warn.push(t); else hair.push({ c, t }); } continue; }
        m = l.match(/^(.*\S)\s+eyes$/);
        if (m) { const c = coreOf(m[1]); if (c) eyes.push({ c, t }); continue; }
        m = l.match(/^(.*\S)\s+bangs$/);
        if (m) { const c = coreOf(m[1]); if (c) hair.push({ c, t }); }
    }
    return { hair, eyes, warn };
}
function colorsInProse(text) { // описание персоны: «Long soft pink hair, clear rose-pink eyes»
    const hair = new Set(), eyes = new Set();
    for (const m of String(text || '').matchAll(/([A-Za-z][A-Za-z -]{0,30}?)\s+(hair|eyes)\b/g)) {
        const c = coreOf(m[1].split(/\s+/).slice(-3).join(' '));
        if (c) (m[2] === 'hair' ? hair : eyes).add(c);
    }
    return { hair: [...hair], eyes: [...eyes] };
}

// ---------- имена ----------
const norm = s => String(s || '').toLowerCase().replace(/ё/g, 'е').replace(/[^0-9a-zа-я]+/g, ' ').replace(/\s+/g, ' ').trim();
const TR = { а: ['a'], б: ['b'], в: ['v'], г: ['g'], д: ['d'], е: ['e', 'ye'], ё: ['yo', 'e'], ж: ['zh', 'j'], з: ['z'], и: ['i'], й: ['y', 'i'], к: ['k'], л: ['l'], м: ['m'], н: ['n'], о: ['o'], п: ['p'], р: ['r'], с: ['s'], т: ['t'], у: ['u'], ф: ['f'], х: ['kh', 'h'], ц: ['ts'], ч: ['ch'], ш: ['sh'], щ: ['shch'], ъ: [''], ы: ['y', 'eu'], ь: [''], э: ['e'], ю: ['yu'], я: ['ya'] };
function translit(word) {
    let out = [''];
    for (const ch of word.toLowerCase()) {
        const opts = TR[ch] || [ch];
        out = out.flatMap(p => opts.map(o => p + o)).slice(0, 32);
    }
    return out;
}
function nameWords(name) {
    const ws = new Set();
    for (const w of norm(name).split(' ').filter(x => x.length >= 2)) { ws.add(w); translit(w).forEach(v => ws.add(v)); }
    return ws;
}

// ---------- герои ----------
function genderOfTags(en) { const l = String(en).toLowerCase(); if (/\b1girl\b|\bfemale\b|\bwoman\b/.test(l)) return 'f'; if (/\b1boy\b|\bmale\b|\bman\b/.test(l)) return 'm'; return null; }
function genderOfProse(t) {
    const l = String(t).toLowerCase(); const she = (l.match(/\b(she|her|hers|herself|girl|woman)\b/g) || []).length, he = (l.match(/\b(he|him|his|himself|boy|man)\b/g) || []).length;
    return she > he ? 'f' : he > she ? 'm' : null;
}
function heroFrom(name, en, extra = {}) {
    const c = colorsIn(en);
    const hair = [...new Set(c.hair.map(x => x.c))], eyes = [...new Set(c.eyes.map(x => x.c))];
    return { name, en, outfit: extra.outfit || '', gender: genderOfTags(en), hair, eyes, words: nameWords(name), ...extra };
}
function heroesOf(rec) {
    const b = rec.before || {}, list = [], conflicts = [];
    const add = h => { if (h.hair.length > 1) { conflicts.push(`${h.name}: в тегах ${h.hair.length} цвета волос (${h.hair.join(', ')})`); h.hairConflict = true; } list.push(h); };
    const cards = [b.mainChar, ...(b.npcs || [])].filter(Boolean);
    for (const h of cards) {
        add(heroFrom(h.name, h.appearanceEn || '', { outfit: h.outfitEn || '' }));
        for (const line of String(h.altLooks || '').split(/\n+/)) {
            const m = line.match(/^\s*([^=]+?)\s*=\s*(.+)$/);
            if (m) add(heroFrom(m[1], m[2], { altOf: h.name }));
        }
    }
    const p = b.persona || {};
    if (p.name) {
        const pc = p.wardrobeAppearanceEn ? colorsIn(p.wardrobeAppearanceEn) : null;
        const pr = colorsInProse(p.description);
        const ph = { name: p.name, en: p.wardrobeAppearanceEn || '', persona: true, words: nameWords(p.name),
            gender: genderOfTags(p.wardrobeAppearanceEn || '') || genderOfProse(p.description),
            hair: pc && pc.hair.length ? [...new Set(pc.hair.map(x => x.c))] : pr.hair, eyes: pc && pc.eyes.length ? [...new Set(pc.eyes.map(x => x.c))] : pr.eyes };
        if (ph.hair.length > 1) { conflicts.push(`${ph.name} (персона): ${ph.hair.length} цвета волос (${ph.hair.join(', ')})`); ph.hairConflict = true; }
        list.push(ph);
    }
    return { list, conflicts };
}
function findHero(heroes, castName) {
    const n = norm(castName); if (!n) return null;
    let h = heroes.find(x => norm(x.name) === n);
    if (!h) h = heroes.find(x => norm(x.name).split(' ').some(w => w.length >= 3 && n.split(' ').includes(w)));
    return h || null;
}

// ---------- разбор журнала ----------
function framesOf(rec) {
    const diag = rec.diag || [], frames = [];
    let cast = null, added = [], who = null, whoUnclear = false, launches = 0;
    for (const line of diag) {
        let m;
        if ((m = line.match(/Страж внешности:.*\| CAST: (.*)$/))) { cast = m[1].split(',').map(s => s.trim()).filter(Boolean); added = []; continue; }
        if ((m = line.match(/В CAST модели не было (.+?), а в тексте/))) { added.push(m[1].trim()); continue; }
        if ((m = line.match(/(?:🧬 Кадр с одним героем|🤚 Макрокадр рук) → «([^»]+)»/))) { who = m[1]; continue; }
        if (/чьи руки, неясно/.test(line)) { whoUnclear = true; continue; }
        if (/Запуск NovelAI \(/.test(line)) {
            frames.push({ cast: cast ? [...cast, ...added] : null, who, whoUnclear, req: (rec.requests || [])[launches] });
            launches++; who = null; whoUnclear = false;
        }
    }
    return { frames, launches };
}

// ---------- проверка записи ----------
const HIDDEN_RE = /<((?:[a-z][\w]*[_-])?(?:plan|planning|think|thinking|reasoning|scratchpad|analysis)(?:[_-][\w-]*)?)(?:\s[^>]*)?>([\s\S]*?)<\/\1\s*>/gi;
const MARKERS = ['Mood & Continuity', 'NPC Drive', 'Anti-Echo', 'Blind Spots', 'Pattern Break', 'Ending Beat'];
const DETAIL_RE = /\b(hand focus|close-up of hands|eyes? focus|head out of frame|extreme close-up|feet focus|lips focus)\b/i;
const WIG_RE = /\b(holding|removing|pulling off|taking off|dropped|drops?)\b[^,]*\b(wig|mask)\b|\b(wig|mask) (in hand|on floor|on (the )?table)\b/i;
const CLOTH_ACT_RE = /\b(holding|clutching|gripping|carrying|rack|hanger|in hand|on floor)\b/i;

function stylePrefix(inputs) {
    if (!inputs.length) return '';
    let p = inputs[0];
    for (const s of inputs) { let i = 0; while (i < p.length && i < s.length && p[i] === s[i]) i++; p = p.slice(0, i); }
    const cut = p.lastIndexOf(',,'); return cut >= 0 ? p.slice(0, cut + 2) : p.slice(0, p.lastIndexOf(',') + 1);
}

function checkRecord(rec, prefix, out) {
    const V = (rule, frame, msg, img, level = 'нарушение') => out.items.push({ id: rec.id, case: rec.case, mode: rec.mode, rule, frame, level, msg: String(msg).slice(0, 220), img: img || '' });
    const { list: heroes, conflicts } = heroesOf(rec);
    conflicts.forEach(c => out.conflicts.add(`${rec.chat}: ${c}`));
    for (const h of heroes) if (!h.hair.length) out.unknown.add(`${rec.chat}: у героя «${h.name}» не распознан цвет волос`);
    for (const h of heroes) if (!h.gender) out.unknown.add(`${rec.chat}: у героя «${h.name}» не распознан пол`);
    if (!rec.ok) { V('рисование', 0, rec.error || 'не нарисовано'); }
    const { frames, launches } = framesOf(rec);
    if (launches !== (rec.requests || []).length) out.unknown.add(`${rec.id}: запусков в журнале ${launches}, перехвачено запросов ${(rec.requests || []).length}`);
    const pov = rec.mode === 'V' || rec.mode === 'P';
    const persona = heroes.find(h => h.persona);
    const visible = String(rec.postRaw || '').replace(HIDDEN_RE, ' ').replace(/<[^>]+>/g, ' ');
    const hiddenTexts = [...String(rec.postRaw || '').matchAll(HIDDEN_RE)].map(m => norm(m[2]));
    const shingles = new Set();
    for (const h of hiddenTexts) { const w = h.split(' '); for (let i = 0; i + 6 <= w.length; i++) shingles.add(w.slice(i, i + 6).join(' ')); }
    const hasHidden = t => { const w = norm(t).split(' '); for (let i = 0; i + 6 <= w.length; i++) if (shingles.has(w.slice(i, i + 6).join(' '))) return w.slice(i, i + 6).join(' '); return MARKERS.find(m => String(t).includes(m)) || null; };
    const dm = String(rec.postRaw || '').match(/\[Date:\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    const postDate = dm ? `${dm[3]}-${dm[2].padStart(2, '0')}-${dm[1].padStart(2, '0')}` : '';
    const imgs = rec.images || [];
    // какая картинка у какого кадра: картинки идут после своих запусков
    const imgOfLaunch = []; { let k = 0, pending = []; for (const line of rec.diag || []) { if (/Запуск NovelAI \(/.test(line)) pending.push(k++); const m = line.match(/Картинка успешно получена[^/]*(\/user\/images\/\S+)/); if (m) { pending.forEach(i => { imgOfLaunch[i] = m[1]; }); pending = []; } } }

    frames.forEach((f, i) => {
        const req = f.req; if (!req) return;
        const n = i + 1, img = imgOfLaunch[i] || imgs[imgs.length - 1] || '';
        out.frames++;
        if (!f.cast) { out.unknown.add(`${rec.id} кадр ${n}: нет CAST в журнале`); return; }
        const cast = [], strangers = [];
        for (const c of f.cast) { const h = findHero(heroes, c); if (h) { if (!cast.includes(h)) cast.push(h); } else strangers.push(c); }
        strangers.forEach(s => out.strangers.add(`${rec.chat}: ${s}`));
        const inFrame = pov ? cast.filter(h => !h.persona) : cast;
        const base = String(req.input || '').startsWith(prefix) ? req.input.slice(prefix.length) : req.input;
        const slots = (((req.v4_prompt || {}).caption || {}).char_captions || []).map(c => c.char_caption || '');
        const all = [base, ...slots].join(', ');
        const baseL = base.toLowerCase();
        // И3: число людей
        const cnt = { f: 0, m: 0 };
        for (const m of baseL.matchAll(/\b(\d)(girls?|boys?)\b/g)) cnt[m[2].startsWith('g') ? 'f' : 'm'] = Math.max(cnt[m[2].startsWith('g') ? 'f' : 'm'], +m[1]);
        if (/\bmultiple girls\b/.test(baseL)) cnt.f = Math.max(cnt.f, 2);
        if (/\bmultiple boys\b/.test(baseL)) cnt.m = Math.max(cnt.m, 2);
        const castCnt = { f: inFrame.filter(h => h.gender === 'f').length, m: inFrame.filter(h => h.gender === 'm').length };
        const castUnknownGender = inFrame.filter(h => !h.gender).length + strangers.length;
        for (const g of ['f', 'm']) if (cnt[g] > castCnt[g] + castUnknownGender) V('И3', n, `${g === 'f' ? 'девушек' : 'парней'} в тегах ${cnt[g]}, в CAST${pov ? ' без героини' : ''} ${castCnt[g]} (${inFrame.map(h => h.name).join(', ') || '—'})`, img);
        if (slots.length > inFrame.length + strangers.length) V('И3', n, `слотов ${slots.length}, людей в CAST${pov ? ' без героини' : ''} ${inFrame.length}`, img);
        // единицы проверки цвета: слоты, а без слотов весь промпт
        const units = slots.length ? slots.map((s, j) => ({ text: s, label: `слот ${j + 1}`, single: true })) : [{ text: base, label: 'кадр', single: /\b1(girl|boy)\b|\bsolo\b/.test(baseL) && !/\b[2-9](girls?|boys?)\b/.test(baseL) }];
        if (slots.length) units.push({ text: base, label: 'общий промпт', single: false });
        const pool = (pov ? inFrame : cast).filter(h => !h.hairConflict);
        for (const u of units) {
            const c = colorsIn(u.text);
            c.warn.forEach(t => V('И1', n, `${u.label}: «${t}» (парик/пряди) — смотреть глазами`, img, 'предупреждение'));
            const hairOwners = c.hair.map(x => ({ x, hs: pool.filter(h => h.hair.includes(x.c)), nearHs: pool.filter(h => h.hair.some(y => near(y, x.c))) }));
            for (const o of hairOwners) {
                if (o.hs.length) continue;
                if (persona && pov && persona.hair.includes(o.x.c) && !/hand/i.test(u.text)) { V('И9', n, `${u.label}: цвет волос героини «${o.x.t}» в её же виде из глаз`, img); continue; }
                if (o.nearHs.length) V('И1', n, `${u.label}: «${o.x.t}» не точно как у ${o.nearHs.map(h => h.name).join('/')} (${o.nearHs.map(h => h.hair.join('/')).join('; ')})`, img, 'предупреждение');
                else V('И1', n, `${u.label}: чужой цвет волос «${o.x.t}»; у CAST: ${pool.map(h => `${h.name}=${h.hair.join('/') || '?'}`).join(', ')}`, img);
            }
            if (u.single) {
                const hairHeroes = new Set(hairOwners.flatMap(o => o.hs.map(h => h.name)));
                const distinct = [...new Set(c.hair.map(x => x.c))];
                if (distinct.length > 1 && !distinct.every(a => distinct.every(b => near(a, b)))) {
                    const pair = pool.filter(h => h.hair.some(x => distinct.includes(x)));
                    const alias = pair.some(h => h.altOf) && pair.some(h => pair.some(a => a.altOf === h.name));
                    V(alias ? 'И4' : 'И2', n, `${u.label}: в одном человеке волосы ${distinct.join(' + ')} (${pair.map(h => h.name).join(', ')})`, img);
                }
                for (const e of c.eyes) {
                    const eh = pool.filter(h => h.eyes.includes(e.c));
                    if (hairHeroes.size && eh.length && !eh.some(h => hairHeroes.has(h.name))) V('И2', n, `${u.label}: волосы от ${[...hairHeroes].join('/')}, глаза «${e.t}» от ${eh.map(h => h.name).join('/')}`, img);
                }
                // И10 / «кто в кадре» по журналу
                if (!slots.length && f.who) {
                    const w = findHero(heroes, f.who);
                    if (w && !w.hairConflict) for (const x of c.hair) if (!w.hair.some(y => near(y, x.c))) V('И10', n, `журнал: кадр за «${w.name}», а волосы «${x.t}»`, img);
                }
                if (!slots.length && DETAIL_RE.test(u.text) && c.hair.length && !f.who) {
                    const g = /\b1boy\b/.test(baseL) ? 'm' : /\b1girl\b/.test(baseL) ? 'f' : null;
                    const same = inFrame.filter(h => !g || h.gender === g);
                    if (same.length > 1 && new Set(same.map(h => h.hair.join('/'))).size > 1) V('И10', n, `кадр-деталь, людей этого пола ${same.length} (${same.map(h => h.name).join(', ')}), владелец не определён, а цвет волос «${c.hair[0].t}» стоит`, img, 'предупреждение');
                }
            }
        }
        // И5: одежда
        for (const t of tagsOf(all)) if (/^\s*\d/.test(t) && CLOTH_ACT_RE.test(t)) V('И5', n, `вещь-действие с весом: «${t}»`, img);
        for (const m of all.matchAll(/(\d(?:\.\d+)?)::([^:]*?)::/g)) if (CLOTH_ACT_RE.test(m[2])) V('И5', n, `вещь-действие с весом одежды: «${m[0]}»`, img);
        for (const o of Object.values((rec.before || {}).heroOutfits || {})) {
            if (!o || !o.en) continue;
            const oh = findHero(heroes, o.name);
            if (oh && !cast.includes(oh)) continue;
            const own = oh ? tagsOf([oh.en, oh.outfit || ''].join(', ')).map(t => t.toLowerCase()) : [];
            const stale = postDate && o.date && o.date < postDate;
            const allL = all.toLowerCase();
            for (const t of tagsOf(o.en)) {
                const tl = t.toLowerCase(); if (tl.split(' ').length < 2 || !allL.includes(tl)) continue;
                if (CLOTH_ACT_RE.test(tl)) V('И5', n, `из памяти одежды «${o.name}» взят мусор «${t}»`, img, new RegExp(`\\d(?:\\.\\d+)?::\\s*${tl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i').test(all) ? 'нарушение' : 'предупреждение');
                else if (stale && !own.includes(tl)) V('И5', n, `одежда «${o.name}» от ${o.date} («${t}»), пост от ${postDate}`, img, 'предупреждение');
            }
        }
        // И7, И8
        for (const [lbl, t] of [['промпт', base], ...slots.map((s, j) => [`слот ${j + 1}`, s])]) {
            const h = hasHidden(t); if (h) V('И7', n, `${lbl}: текст скрытого блока «${h}»`, img);
            for (const tag of tagsOf(t)) {
                const ws = norm(tag).split(' ').filter(Boolean);
                const hit = heroes.find(hh => ws.length && ws.length <= 3 && ws.every(w => hh.words.has(w)));
                if (hit) V('И8', n, `${lbl}: имя «${tag}» (${hit.name}) осталось тегом`, img);
            }
        }
        // И9
        if (pov && persona) {
            if (persona.gender === 'f' && !/\bfemale pov\b/.test(baseL)) V('И9', n, 'героиня девушка, а «female pov» нет', img);
            if (rec.mode === 'P' && !/\bpov hands\b/.test(baseL)) V('И9', n, 'режим с рукой, а «pov hands» нет', img);
        }
        // И11
        if (WIG_RE.test(all) && !/extra person/i.test(req.negative || '')) V('И11', n, 'парик/маска в руках, а в негативе нет «extra person»', img);
    });

    // И6, И7 по подписям
    const pages = (rec.scene && rec.scene.pages) || {};
    const visN = norm(visible), cyr = /[а-яё]/i.test(visible);
    for (const url of imgs) {
        const pg = pages[url]; if (!pg) { if (rec.mode === 'S' || rec.mode === 'G') out.unknown.add(`${rec.id}: нет данных страницы ${url}`); continue; }
        for (const q of pg.comicQuotes || []) {
            const t = String(q.text || '');
            if (cyr && !/[а-яё]/i.test(t)) V('И6', q.panel, `подпись не по-русски: «${t}»`, url);
            else if (!visN.includes(norm(t))) {
                // склейка двух кусков одной реплики (разорванной словами автора) допустима, если каждый кусок есть в посте
                const parts = t.split(/(?<=[.!?…])\s+/).map(norm).filter(x => x.split(' ').length >= 2);
                if (parts.length > 1 && parts.every(x => visN.includes(x))) { if (/[,;:]\./.test(t)) V('И6', q.panel, `склейка реплики с лишними знаками: «${t}»`, url, 'предупреждение'); }
                else V('И6', q.panel, `подписи нет в тексте поста: «${t}»`, url);
            }
            const h = hasHidden(t); if (h) V('И7', q.panel, `подпись из скрытого блока «${h}»`, url);
            if (q.speaker && !findHero(heroes, q.speaker)) V('И6', q.panel, `говорящий «${q.speaker}» не герой`, url, 'предупреждение');
        }
    }
}

// ---------- запуск ----------
function main() {
    const args = process.argv.slice(2);
    const dir = args[0]; if (!dir) { console.log('node check.js <папка> [--out report]'); return; }
    const oi = args.indexOf('--out'); const outP = oi >= 0 ? args[oi + 1] : path.join(dir, 'report');
    const files = fs.readdirSync(dir).filter(f => /^nnbtest_.*\.json$/.test(f) && !/migration/.test(f)).sort();
    const recs = files.map(f => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')));
    const out = { items: [], conflicts: new Set(), unknown: new Set(), strangers: new Set(), frames: 0 };
    const byChat = {}; recs.forEach(r => (byChat[r.chat] = byChat[r.chat] || []).push(...(r.requests || []).map(q => q.input || '')));
    const prefixes = Object.fromEntries(Object.entries(byChat).map(([k, v]) => [k, stylePrefix(v)]));
    for (const r of recs) checkRecord(r, prefixes[r.chat] || '', out);
    const viol = out.items.filter(x => x.level === 'нарушение'), warns = out.items.filter(x => x.level !== 'нарушение');
    const count = (arr, key) => arr.reduce((a, x) => (a[x[key]] = (a[x[key]] || 0) + 1, a), {});
    const L = [];
    L.push(`# Проверка правил: ${path.basename(dir)}`, '', `Файлов: ${recs.length}, кадров: ${out.frames}, не нарисовано: ${recs.filter(r => !r.ok).length}`, `Нарушений: ${viol.length}, предупреждений: ${warns.length}`, '');
    L.push('## Нарушения по правилам', ...Object.entries(count(viol, 'rule')).sort().map(([k, v]) => `- ${k}: ${v}`), '');
    L.push('## Нарушения по случаям', ...Object.entries(count(viol, 'case')).map(([k, v]) => `- ${k}: ${v}`), '');
    L.push('## Нарушения по режимам', ...Object.entries(count(viol, 'mode')).map(([k, v]) => `- ${k}: ${v}`), '');
    L.push('## Нераспознанное', ...([...out.unknown].map(x => `- ${x}`)), out.unknown.size ? '' : '- нет', '');
    L.push('## Конфликты в карточках', ...([...out.conflicts].map(x => `- ${x}`)), out.conflicts.size ? '' : '- нет', '');
    L.push('## Посторонние в CAST (не герои карточек)', ...([...out.strangers].map(x => `- ${x}`)), out.strangers.size ? '' : '- нет', '');
    L.push('## Нарушения', ...viol.map(x => `- ${x.id} [${x.mode}] кадр ${x.frame} ${x.rule}: ${x.msg} — ${x.img}`), '');
    L.push('## Предупреждения', ...warns.map(x => `- ${x.id} [${x.mode}] кадр ${x.frame} ${x.rule}: ${x.msg} — ${x.img}`), '');
    fs.writeFileSync(outP + '.md', L.join('\n'), 'utf8');
    fs.writeFileSync(outP + '.json', JSON.stringify({ files: recs.length, frames: out.frames, items: out.items, unknown: [...out.unknown], conflicts: [...out.conflicts], strangers: [...out.strangers], prefixes }, null, 1), 'utf8');
    console.log(`files=${recs.length} frames=${out.frames} violations=${viol.length} warnings=${warns.length} unknown=${out.unknown.size}`);
}
if (require.main === module) main();
module.exports = { colorsIn, colorsInProse, heroesOf, framesOf, checkRecord, translit, nameWords, stylePrefix };
