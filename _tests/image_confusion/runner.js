// Прогонщик матрицы «путаница персонажей на картинках» (запускается в странице Таверны).
// Рисует по списку случаев, перехватывает запросы в NovelAI (тело запроса, без заголовков с ключом),
// собирает журнал [img-diag], состояние Блокнота до рисования и сцену после, сохраняет каждый случай
// файлом в user/files (nnbtest_<run>_<NNN>.json). Ничего наружу, кроме обычных запросов Блокнота, не шлёт.
(() => {
    const R = window.__NR = window.__NR || { results: [], status: 'idle', cur: null, log: [], stop: false };
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const ctx = () => SillyTavern.getContext();

    if (!window.__NR_hooked) {
        const of = window.fetch.bind(window);
        window.fetch = async function (input, init) {
            try {
                const url = typeof input === 'string' ? input : (input && input.url) || '';
                if (R.cur && /novelai/i.test(url) && /generate-image/i.test(url) && init && typeof init.body === 'string') {
                    const b = JSON.parse(init.body);
                    const p = b.parameters || {};
                    R.cur.requests.push({
                        t: Date.now(), input: b.input ?? p.prompt ?? '', width: p.width, height: p.height,
                        negative: p.negative_prompt || '', v4_prompt: p.v4_prompt || null, v4_negative: p.v4_negative_prompt || null,
                        hasRef: !!(p.director_reference_images || p.reference_image_multiple || p.reference_image),
                    });
                }
            } catch (e) { /* ignore */ }
            return of(input, init);
        };
        const ol = console.log.bind(console);
        console.log = (...a) => {
            try { if (R.cur && String(a[0]).includes('img-diag')) R.cur.diag.push(String(a[1])); } catch (e) { /* ignore */ }
            ol(...a);
        };
        window.__NR_hooked = true;
    }

    const OPT = {
        K: { sel: '.nnb-look', re: /Взгляд со стороны/ },
        V: { sel: '.nnb-look', re: /Чистый взгляд из глаз/ },
        P: { sel: '.nnb-look', re: /POV с эффектом присутствия/ },
        S: { sel: '.menu_button', re: /Весь пост — одна страница манхвы/ },
        G: { sel: '.menu_button', re: /Нарисовать манхву по посту сверху вниз|Нарисовать страницу манхвы по посту/ },
    };

    function closeDialogs() {
        document.querySelectorAll('dialog[open]').forEach(d => {
            const b = [...d.querySelectorAll('.menu_button, .popup-button-cancel')].find(x => /Закрыть|Cancel/.test(x.innerText));
            if (b) b.click();
        });
    }

    async function openChat(chat) {
        const c = ctx();
        if (c.chatId === chat.file) return;
        const i = c.characters.findIndex(x => x.name === chat.char);
        if (i < 0) throw new Error('нет персонажа ' + chat.char);
        if (c.characterId != i) { await c.selectCharacterById(i); await sleep(3000); }
        if (ctx().chatId !== chat.file) { await ctx().openCharacterChat(chat.file); await sleep(3000); }
        if (chat.persona) { await ctx().executeSlashCommandsWithOptions('/persona ' + chat.persona); await sleep(1200); }
        if (ctx().onlineStatus !== 'Valid') {
            document.querySelector('#api_button_openai')?.click();
            for (let k = 0; k < 10 && ctx().onlineStatus !== 'Valid'; k++) await sleep(2000);
        }
    }

    function snapshot() {
        const c = ctx();
        const st = c.chatMetadata?.npc_notebook || {};
        const hero = h => h ? { name: h.name, appearanceEn: h.appearanceEn || '', altLooks: h.altLooks || '', outfitEn: h.outfitEn || '', card: String(h.card || '').slice(0, 600), isMainChar: !!h.isMainChar } : null;
        return {
            persona: { name: c.name1, description: String(c.powerUserSettings?.persona_description || '').slice(0, 1500), wardrobeAppearanceEn: st.wardrobe?.customAppearanceEn || '', wardrobeActive: st.wardrobe?.active ? { status: st.wardrobe.active.status, en: st.wardrobe.active.look?.en || '' } : null },
            mainChar: hero(st.mainCharCard),
            npcs: (st.npcs || []).map(hero),
            heroOutfits: JSON.parse(JSON.stringify(st.heroOutfits || {})),
            castLooks: JSON.parse(JSON.stringify(st.castLooks || {})),
            time: { date: st.time?.date || '', directionTime: !!st.direction?.time },
        };
    }

    function sceneAfter(mesId) {
        const m = ctx().chat[mesId];
        const s = m?.extra?.nnbScene;
        if (!s) return null;
        const pick = x => x ? { desc: x.desc, cast: x.cast, charCaptions: x.charCaptions, panelPrompts: x.panelPrompts, comicQuotes: x.comicQuotes, camMode: x.camMode, chunkText: x.comicOpts?.chunkText, chunkIndex: x.comicOpts?.chunkIndex, chunkTotal: x.comicOpts?.chunkTotal } : null;
        const pages = {};
        for (const [u, pm] of Object.entries(s.pageMetaMap || {})) pages[u] = pick(pm);
        return { last: pick(s), pages };
    }

    async function runCase(cs, idx, runTag) {
        await openChat(cs.chat);
        closeDialogs(); await sleep(600);
        const c = ctx();
        const msg = c.chat[cs.mesId];
        const rec = { id: `${runTag}_${String(idx).padStart(3, '0')}`, run: runTag, case: cs.case, chat: cs.chat.key, mesId: cs.mesId, mode: cs.mode, rep: cs.rep,
            started: new Date().toISOString(), postRaw: msg?.mes || '', postName: msg?.name || '', before: snapshot(), requests: [], diag: [], option: '', expectPages: 1, images: [], ok: false, error: '' };
        R.cur = rec;
        try {
            const btn = document.querySelector(`.mes[mesid="${cs.mesId}"] .nnb-mes-scene`);
            if (!btn) throw new Error('нет кнопки сцены у сообщения');
            btn.click(); await sleep(2500);
            const dlg = [...document.querySelectorAll('dialog[open]')].pop();
            if (!dlg) throw new Error('меню рисования не открылось');
            const o = OPT[cs.mode];
            const el = [...dlg.querySelectorAll(o.sel)].find(e => o.re.test(e.innerText));
            if (!el) throw new Error('нет пункта меню для режима ' + cs.mode);
            rec.option = el.innerText.trim().split('\n')[0];
            const pm = rec.option.match(/\((\d+) стр/);
            if (cs.mode === 'G') rec.expectPages = pm ? Number(pm[1]) : 1;
            el.click();
            const limit = Date.now() + (cs.mode === 'G' ? 9 : 4) * 60000;
            let lastOkAt = 0;
            while (Date.now() < limit) {
                await sleep(2000);
                const oks = rec.diag.filter(x => /Картинка успешно получена/.test(x));
                rec.images = oks.map(x => (x.match(/(\/user\/images\/\S+)/) || [])[1]).filter(Boolean);
                if (rec.diag.some(x => /ОШИБКА|Ошибка генерации|не удалось нарисовать/i.test(x))) { rec.error = 'ошибка в журнале'; break; }
                if (oks.length >= rec.expectPages) { if (!lastOkAt) lastOkAt = Date.now(); if (Date.now() - lastOkAt > 3000) break; }
            }
            if (!rec.error && rec.images.length < rec.expectPages) rec.error = `таймаут: картинок ${rec.images.length} из ${rec.expectPages}`;
            rec.ok = !rec.error;
        } catch (e) {
            rec.error = String(e?.message || e);
        }
        await sleep(1500);
        rec.scene = sceneAfter(cs.mesId);
        rec.after = { heroOutfits: JSON.parse(JSON.stringify(ctx().chatMetadata?.npc_notebook?.heroOutfits || {})) };
        rec.ended = new Date().toISOString();
        R.cur = null;
        closeDialogs();
        const data = btoa(unescape(encodeURIComponent(JSON.stringify(rec))));
        const r = await fetch('/api/files/upload', { method: 'POST', headers: ctx().getRequestHeaders(), body: JSON.stringify({ name: `nnbtest_${rec.id}.json`, data }) });
        R.results.push({ id: rec.id, case: rec.case, mode: rec.mode, ok: rec.ok, error: rec.error, imgs: rec.images.length, saved: r.ok });
        return rec;
    }

    R.start = async (cases, runTag) => {
        if (R.status === 'running') return 'уже идёт';
        R.status = 'running'; R.stop = false; R.results = []; R.total = cases.length; R.done = 0;
        (async () => {
            for (let i = 0; i < cases.length; i++) {
                if (R.stop) break;
                try { await runCase(cases[i], i + 1, runTag); } catch (e) { R.results.push({ id: i + 1, case: cases[i].case, error: 'runner: ' + (e?.message || e) }); }
                R.done = i + 1;
            }
            R.status = R.stop ? 'stopped' : 'done';
        })();
        return 'запущено';
    };
})();
