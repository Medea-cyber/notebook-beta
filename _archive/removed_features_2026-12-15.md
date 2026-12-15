# Архив удалённых функций

## 1. Острые трения между героями

Для восстановления верните фрагменты в указанные места исходного файла.

Инициализация направления, исходная строка 1626:

```js
    if (st.direction.spicyFriction === undefined) st.direction.spicyFriction = false;
```

Разметка настроек книги, исходная строка 21031:

```js
        <label class="checkbox_label"><input type="checkbox" id="nnb_spicy_friction_on"> 🌶 С перчинкой: бытовые ссоры, ревность и недопонимания (без угрозы отношениям)</label>
```

Список NNB_MODULES, исходная строка 21589:

```js
    { scope: 'chat', key: 'spicyFriction', label: '🌶 Острые трения между героями' },
```

Обновление настроек книги, исходная строка 21906:

```js
    $('#nnb_spicy_friction_on').prop('checked', st ? st.direction.spicyFriction !== false : true).prop('disabled', !enabled);
```

Обработчики настроек, исходная строка 26432:

```js
    $('#nnb_spicy_friction_on').on('change', function () {
        const st = store();
        if (!st) return;
        st.direction.spicyFriction = $(this).prop('checked');
        saveDirectionSoon();
        updateInjection();
        renderPanel();
    });
```

## 2. Профиль мира в промпте

Для восстановления верните исходные фрагменты в указанные места; заменённые строки верните вместо новых.

Инициализация направления, исходная строка 1662:

```js
    if (st.direction.worldInject === undefined) st.direction.worldInject = true;
```

После livingWorldOn, исходная строка 2464:

```js
function buildWorldProfileInjection(st) {
    if (!st || st.direction?.worldInject === false) return '';
    const wp = st.worldProfile;
    const user = storyNames().user;
    const parts = [];
    if (wp) {
        if (wp.home) parts.push(`— ${user}'s home: ${wp.home}.`);
        if (wp.startVibe) parts.push(`— Starting point: ${wp.startVibe}.`);
        if (wp.job) parts.push(`— ${user}'s job / occupation: ${wp.job}.`);
        if (Array.isArray(wp.hobbies) && wp.hobbies.length) parts.push(`— ${user}'s hobbies: ${wp.hobbies.join(', ')}.`);
        if (wp.wealth) parts.push(`— Means: ${wp.wealth}.`);
        if (wp.pet && wp.pet !== 'Без питомца') parts.push(`— Pet: ${wp.pet}.`);
        if (wp.freeWorld) {
            const favs = (st.npcs || []).filter(n => n.favorite).map(n => n.name);
            if (favs.length) {
                parts.push(`— Open-world play: ${user}'s main focus and romantic/plot interest is now the favourite from the notebook (${favs.join(', ')}). The world stays alive and open to explore.`);
            } else {
                parts.push(`— Open-world play (no single starting favourite): don't handcuff ${user} to one character in every scene. Let ${user} explore the world freely, live her own life, talk to different people and meet potential love interests along the way.`);
            }
        } else if (wp.charRel && wp.charRel !== 'По первому сообщению чата') {
            parts.push(`— Starting tie with the main character: ${wp.charRel}.`);
        }
    }
    if (st.dynasty?.userFamily) parts.push(`— ${user}'s family: ${st.dynasty.userFamily}.`);
    if (st.dynasty?.charFamily) parts.push(`— ${storyNames().char}'s family and close circle: ${st.dynasty.charFamily}.`);
    if (st.dynasty?.socialCircle) parts.push(`— Social circle (neighbours, colleagues, acquaintances): ${st.dynasty.socialCircle}.`);
    if (Array.isArray(st.home?.placed) && st.home.placed.length) {
        const placedStr = st.home.placed.map(p => {
            const it = (st.wardrobe?.box || []).find(x => x.id === p.itemId);
            return it ? `«${it.title}» (${p.spot})` : '';
        }).filter(Boolean).join(', ');
        if (placedStr) parts.push(`— Keepsakes placed in ${user}'s room at home: ${placedStr}.`);
    }
    if (Array.isArray(st.trends) && st.trends.length) {
        const trStr = st.trends.map(t => `«${t.title}» [${t.category}] (${t.desc})`).join('; ');
        parts.push(`— 🔥 In fashion and trending in the city now: ${trStr}. IMPORTANT — NO POSITIVE BIAS FROM RELATIONSHIPS: any character's attitude to a trend depends ONLY on their personality, taste, scepticism, pragmatism or hidden weaknesses, NOT on whether they are friend or foe! A close friend or the favourite may well laugh at the hype and call it a silly waste of money, while a gloomy sceptic, a rival or a strict character may turn out to be a secret fan.`);
    }
    if (!parts.length) return '';
    return `[Profile of the world, surroundings and the character (${user}) — story canon:\n` + parts.join('\n') + ']';
}

```

Начало buildLivingWorldInjection, исходная строка 2519:

```js
function buildLivingWorldInjection(st, includeWorldProfile = true) {
    const profBlock = includeWorldProfile ? buildWorldProfileInjection(st) : '';
    if (!st || !livingWorldOn(st)) return profBlock;
```

Конец buildLivingWorldInjection, исходная строка 2537:

```js
    return [profBlock, lwBlock].filter(Boolean).join('\n\n');
```

Статическая часть updateInjection, исходная строка 3344:

```js
        const worldProfStatic = buildWorldProfileInjection(st);
        if (worldProfStatic) staticBlocks.push(worldProfStatic);
```

Динамическая часть updateInjection, исходная строка 3368:

```js
buildLivingWorldInjection(st, false)
```

Список NNB_MODULES, исходная строка 21583:

```js
    { scope: 'chat', key: 'worldInject', label: '🏠 Профиль мира в промпте (жильё, работа, окружение)' },
```

## 3. Карта мест

Для восстановления верните фрагменты в указанные места; заменённые части верните вместо новых.

store, исходная строка 1675:

```js
    if (st.direction.map === undefined) st.direction.map = false;
```

buildLivingWorldInjection, исходная строка 2524:

```js
mapOn(st) && st.map?.current
```

Перед findPlace, исходная строка 16810:

```js
function mapOn(st) {
    return !!st?.direction?.map;
}
```

buildMapSection: данные для живого мира, исходная строка 16829:

```js
    if (!mapOn(st)) return '';
```

parseAndApply: MAP, исходная строка 4140:

```js
if (st.direction.map) { const pl = addPlace(st, mp[1], 'story'); if (pl) (res.places = res.places || []).push(pl.title); }
```

parseAndApply: HERE, исходная строка 4146:

```js
if (st.direction.map && nnbHeaderMode(st)
```

parseAndApply: HERE без места, исходная строка 4147:

```js
if (st.direction.map && /^(?:нигде
```

parseAndApply: текущее место, исходная строка 4148:

```js
            if (st.direction.map) {
                const pl = findPlace
```

После goToPlace: интерфейс карты, исходная строка 17163:

```js
function placeRow(st, pl, onGo, tools) {
    const row = $('<div class="nnb-note nnb-place"><div class="nnb-place-main"><div class="nnb-npc-text"></div><div class="nnb-npc-status"></div></div></div>');
    const here = st.map.current === pl.id;
    if (here) row.addClass('nnb-place-here');
    row.find('.nnb-npc-text').text(`${here ? '📍 ' : ''}${pl.title}`);
    const meta = [pl.desc, here ? 'вы здесь' : pl.visits ? `уже бывали: ${pl.visits}×` : ''].filter(Boolean).join(' · ');
    if (meta) row.find('.nnb-npc-status').first().text(meta); else row.find('.nnb-npc-status').first().remove();
    row.find('.nnb-place-main').css('cursor', 'pointer').on('click', () => onGo(pl));
    if (tools) {
        const act = $('<div class="nnb-actions"><i class="fa-solid fa-pen" title="Изменить"></i><i class="fa-solid fa-trash" title="Убрать с карты"></i></div>');
        act.find('.fa-pen').on('click', async () => {
            const t = await askText('Название места', pl.title);
            if (t === null) return;
            const d = await askText('Что это за место? (краткая подпись)', pl.desc);
            if (d === null) return;
            if (t.trim()) pl.title = t.trim();
            pl.desc = d.trim();
            await commit();
        });
        act.find('.fa-trash').on('click', async () => { st.map.places = st.map.places.filter(x => x !== pl); if (st.map.current === pl.id) st.map.current = null; await commit(); });
        row.append(act);
    }
    return row;
}
function sortedPlaces(st) {
    // сначала свежие находки сюжета, потом остальное по порядку
    return [...st.map.places].sort((a, b) => (b.origin === 'story' && !b.visits) - (a.origin === 'story' && !a.visits) || a.id - b.id);
}

async function showMapPopup() {
    const st = store();
    if (!st) return toastr.warning('Сначала открой чат', 'Блокнот рассказчика');
    if (!mapOn(st)) {
        st.direction.map = true;
        ctx().saveMetadata();
        renderDirection();
        updateInjection();
        placeMesButtons();
    }
    if (!st.map.places.length) {
        const added = await seedMap();
        if (!added.length) return;
    }
    const el = $('<div class="nnb-pop nnb-map-pop"><h3>🗺 Куда пойти?</h3></div>');
    const homeBanner = $('<div class="nnb-note" style="display:flex; justify-content:space-between; align-items:center; gap:10px; border-color:var(--SmartThemeQuoteColor, #8b78c4); cursor:pointer; padding:8px 12px; margin-bottom:4px;"></div>');
    homeBanner.append($('<div><b>🏠 Мой дом (Комната)</b><div class="nnb-npc-status">Расставить полученные предметы в интерьере (0 токенов) и обновить картинку комнаты</div></div>'));
    homeBanner.append('<div class="menu_button nnb-btn-primary" style="margin:0; white-space:nowrap;"><i class="fa-solid fa-couch"></i> Открыть дом</div>');
    homeBanner.on('click', () => { closePopupOf(el); openHomeModal(); });
    el.append(homeBanner);
    const go = async pl => { closePopupOf(el); await goToPlace(pl); };
    const list = $('<div class="nnb-places"></div>');
    sortedPlaces(st).forEach(pl => list.append(placeRow(st, pl, go, false)));
    el.append(list);
    const custom = $('<div class="nnb-pop-row nnb-map-custom"><input type="text" class="text_pole" placeholder="Свой вариант: куда идём?"><div class="menu_button"><i class="fa-solid fa-person-walking"></i> Пойти</div></div>');
    const doCustom = async () => { const t = String(custom.find('input').val() || '').trim(); if (!t) return; closePopupOf(el); await goToPlace(null, t); };
    custom.find('.menu_button').on('click', doCustom);
    custom.find('input').on('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); doCustom(); } });
    el.append(custom);
    const bottomLinks = $('<div class="nnb-pop-row nnb-pop-links" style="gap:8px; flex-wrap:wrap;"></div>');
    const findNewPlacesBtn = $('<div class="menu_button nnb-btn-primary"><i class="fa-solid fa-compass"></i> Найти новые места</div>').on('click', async () => {
        closePopupOf(el);
        const added = await seedMap();
        if (added.length || store()?.map?.places?.length) {
            await showMapPopup();
        }
    });
    const openMapBookBtn = $('<div class="menu_button"><i class="fa-solid fa-book-open"></i> Карта в блокноте</div>').on('click', () => {
        closePopupOf(el);
        openBook('map');
    });
    bottomLinks.append(findNewPlacesBtn, openMapBookBtn);
    el.append(bottomLinks);
    await openPopup(el);
}

function renderMap(st) {
    const root = $('#nnb_map_box').empty();
    if (!mapOn(st)) return;
    const m = st.map;
    const det = $('<details open class="nnb-section"><summary></summary></details>');
    det.find('summary').text(`🗺 Карта (${m.places.length})`);
    const cur = m.places.find(p => p.id === m.current);
    if (cur) det.append($('<div class="nnb-npc-status"></div>').text(`📍 Сейчас: ${cur.title}`));
    if (!m.places.length) det.append('<div class="nnb-empty">Карта пока пустая. Набросай её — модель предложит несколько мест вокруг, а дальше карта будет расти сама, когда в сюжете появятся новые места.</div>');
    sortedPlaces(st).forEach(pl => det.append(placeRow(st, pl, pl2 => { closeBook(); goToPlace(pl2); }, true)));
    const btns = $('<div class="nnb-buttons"></div>');
    btns.append($('<div class="menu_button nnb-btn-primary"><i class="fa-solid fa-house-chimney"></i> 🏠 Мой дом (Комната)</div>').on('click', () => { closeBook(); openHomeModal(); }));
    btns.append($('<div class="menu_button"><i class="fa-solid fa-map"></i> Куда пойти?</div>').on('click', () => { closeBook(); showMapPopup(); }));
    btns.append($(`<div class="menu_button"><i class="fa-solid fa-wand-magic-sparkles"></i> ${m.places.length ? 'Ещё мест' : 'Набросать карту'}</div>`).on('click', () => seedMap()));
    btns.append($('<div class="menu_button"><i class="fa-solid fa-plus"></i> Добавить место</div>').on('click', async () => {
        const t = await askText('Название места или просто идея («достопримечательность», «бар», «уютная кофейня» — если напишешь общую идею, модель сама придумает название и описание!)');
        if (!t || !t.trim()) return;
        if (isGenericPlaceHint(t.trim())) {
            await seedMap(t.trim());
            return;
        }
        const d = await askText('Что это за место? (краткая подпись — или оставь пустым, чтобы модель додумала описание сама)');
        if (d === null) return;
        if (!d.trim()) {
            await seedMap(t.trim());
            return;
        }
        addPlace(st, `${t.trim()} | ${d.trim()}`, 'user');
        await commit();
    }));
    det.append(btns);
    root.append(det);
}

```

renderBox: кнопка добавления на карту, исходная строка 17633:

```js
                const mapBtn = $('<i class="fa-solid fa-map-location-dot" title="Добавить как место на карту"></i>').on('click', async () => {
                    const pl = addPlace(st, `${c.title} | ${c.desc || c.detail || ''}`, 'user');
                    if (pl) {
                        await commit();
                        toastr.success(`Место «${escapeHtml(pl.title)}» добавлено на карту!`, '🗺 Карта', { escapeHtml: false });
                    } else {
                        toastr.info('Это место уже есть на карте', '🗺 Карта');
                    }
                });
```

renderBox: действия находки, исходная строка 17646:

```js
acts.append(pinBtn, playBtn, mapBtn, delBtn);
```

applyBaseSettings мастера мира, исходная строка 17196:

```js
        st.direction.map = true;
```

BOOK_TABS, исходная строка 20917:

```js
    { id: 'map', icon: '🗺', title: 'Карта', need: d => d.map },
```

BOOK_HTML: настройка, исходная строка 21036:

```js
        <label class="checkbox_label"><input type="checkbox" id="nnb_map_on"> Карта</label>
```

BOOK_HTML: панель, исходная строка 21067:

```js
    <div class="nnb-pane" data-pane="map"><div id="nnb_map_box"></div></div>
```

NNB_MODULES, исходная строка 21581:

```js
    { scope: 'chat', key: 'map', label: '🗺 Карта мест' },
```

renderBook, исходная строка 21838:

```js
    else if (bookTab === 'map') safeRender('карта', renderMap, st);
```

renderDirection, исходная строка 21912:

```js
    $('#nnb_map_on').prop('checked', !!st?.direction.map).prop('disabled', !enabled);
```

placeMesButtons: подпись, исходная строка 25452:

```js
|${!!mapOn(st)}
```

placeMesButtons: кнопка, исходная строка 25457:

```js
            if (lastBox.length && mapOn(st)) lastBox.prepend('<div class="mes_button nnb-mes-btn nnb-mes-map fa-solid fa-map interactable" title="Карта: куда пойти" tabindex="0"></div>');
```

placeMesButtons: фрагмент селектора встречался дважды, исходные строки около 25453:

```js
, .nnb-mes-map
```

openMoreActionsPopup, исходная строка 26039:

```js
        ['fa-map', 'Карта: куда пойти', () => showMapPopup()],
```

Обработчики кнопок сообщений, исходная строка 26131:

```js
    $(document).on('click', '.nnb-mes-map', function (e) {
        e.stopPropagation();
        showMapPopup();
    });
```

Обработчики настроек, исходная строка 26447:

```js
    $('#nnb_map_on').on('change', function () {
        const st = store();
        if (!st) return;
        st.direction.map = $(this).prop('checked');
        placeMesButtons();
        saveDirectionSoon();
        updateInjection();
        renderPanel();
    });
```

После buildMapSection: генерация нового места для окна перемещения, исходная строка 16835:

```js
function isGenericPlaceHint(text) {
    const s = String(text || '').trim().toLowerCase();
    if (!s) return false;
    if (/^(како[еяй]-?нибудь|что-?нибудь|любо[ейя]|незнаком|интересн|новое место|куда-?нибудь)/i.test(s)) return true;
    const genericWords = [
        'достопримечательность', 'туристическое место', 'бар', 'паб', 'кафе', 'кофейня', 'ресторан', 'пекарня',
        'кондитерская', 'парк', 'сквер', 'сад', 'музей', 'галерея', 'театр', 'кинотеатр', 'библиотека',
        'книжный', 'книжный магазин', 'рынок', 'блошиный рынок', 'ярмарка', 'лавка', 'антикварная лавка',
        'магазин', 'торговый центр', 'клуб', 'ночной клуб', 'пляж', 'набережная', 'смотровая площадка',
        'храм', 'церковь', 'собор', 'замок', 'руины', 'лес', 'озеро', 'отель', 'гостиница', 'спа', 'спортзал',
    ];
    return genericWords.includes(s) || (s.split(/\s+/).length <= 3 && genericWords.some(w => s === w || s.endsWith(' ' + w) || s.startsWith(w + ' ')));
}

function mapSeedPrompt(st, customHint = '') {
    const names = storyNames();
    const t = st.time;
    const when = [t.date ? `${formatDate(t.date)}, ${season(t.date).name}` : '', placeLine(st)].filter(Boolean).join('; ');
    const known = st.map.places.map(p => p.title);
    const hintInstruction = customHint
        ? `The player asks to invent a place by request/category: «${customHint}». Do NOT record the request literally as «${customHint}» — invent a concrete, atmospheric, plausible name and description of such a place for this city/world (e.g. if the player wrote «бар» or «достопримечательность», invent a specific colourful bar or a specific landmark with its own name and character). Suggest 1 such place (or 2–3 if the player asked for several).`
        : `Suggest ${known.length ? 4 : 5} places nearby where ${names.user} and the other characters could go in this story. The places differ in mood: cosy, crowded, secret, business-like, outdoors. Take into account the city or world, the genre, where the characters live and work and what was already mentioned in the chat. Real places only if they really exist in this city; otherwise invent plausible ones.`;
    return [
        '[OOC: Roleplay paused. You are NOT writing a character reply now. You are the author\'s assistant drawing a map of places for this story. Write names and descriptions in Russian.',
        when ? `When and where: ${when}.` : '',
        buildDirection(st),
        hintInstruction,
        'Give EVERY place 2–3 concrete hooks right away (points of interest, unusual details, local rumours, oddities or colourful regulars) that are interesting to latch onto in play.',
        known.length ? `Already on the map (don't repeat): ${known.join(', ')}.` : '',
        'Format, no explanations:',
        'MAP: concrete place name | one sentence on what the place is | hook 1; hook 2; hook 3',
    ].filter(Boolean).join('\n') + ']';
}

async function seedMap(customHint = '') {
    let hint = typeof customHint === 'string' ? customHint.trim() : '';
    const st0 = store();
    if (!hint && st0?.map?.places?.length) {
        const asked = await askText('Какое место добавить? Можешь написать просто тип места («достопримечательность», «бар», «книжный», «туристическое место») — модель сама придумает ему название и описание! Или оставь поле пустым, чтобы модель предложила 4 разных места вокруг.');
        if (asked === null) return [];
        hint = asked.trim();
    }
    const statusMsg = hint ? `🗺 Модель придумывает место («${hint}»)…` : '🗺 Модель набрасывает карту…';
    const added = await withBusy(statusMsg, async st => {
        const raw = await nnbGenerateFormatReply(mapSeedPrompt(st, hint));
        st.lastRaw = String(raw ?? '');
        const out = [];
        for (const line of String(raw || '').replace(/\*\*/g, '').split(/\r?\n/)) {
            const m = line.match(/^\s*MAP\s*[:：—–-]\s*(.+)$/i);
            if (m) { const pl = addPlace(st, m[1], hint ? 'user' : 'start'); if (pl) out.push(pl); }
        }
        if (!out.length) nnbWarnModelFormat(raw, 'Модель не прислала места по формату — загляни в «Последний ответ модели»', '🗺 Карта');
        else if (hint) toastr.success(`Добавлено на карту: ${out.map(p => `«${escapeHtml(p.title)}»`).join(', ')}`, '🗺 Карта', { escapeHtml: false });
        return out;
    });
    return added || [];
}

```

После finalizeTravel: запуск и окно новой поездки, исходная строка 16951:

```js
async function executeTravel(place, { skipDays = 0, companion = '', changeOutfit = false } = {}) {
    const st = store();
    if (!st) return toastr.warning('Сначала открой чат', 'Блокнот рассказчика');
    if (busy) return toastr.info('Модель уже занята — подожди пару секунд', 'Блокнот рассказчика');
    let pl = place;
    if (!pl?.title) return;

    if (changeOutfit && st.direction.wardrobe) {
        st.map.pendingTravel = {
            placeId: pl.id || null,
            title: pl.title,
            desc: pl.desc || '',
            hooks: pl.hooks || '',
            skipDays,
            companion: companion || '',
        };
        await ctx().saveMetadata();
        const occasion = `поездка: ${pl.title}`;
        const ok = await withBusy(`👗 Подбираем наряды для: ${pl.title}…`, s2 => generateOutfits(s2, occasion));
        if (ok) presentLooks();
        else {
            delete st.map.pendingTravel;
            await ctx().saveMetadata();
        }
        return;
    }
    await finalizeTravel(pl, { skipDays, companion });
}

async function openTravelModal(place, customText) {
    const st = store();
    if (!st) return toastr.warning('Сначала открой чат', 'Блокнот рассказчика');
    if (busy) return toastr.info('Модель уже занята — подожди пару секунд', 'Блокнот рассказчика');

    let pl = place;
    if (!pl && customText) {
        pl = findPlace(st, customText);
        if (!pl && isGenericPlaceHint(customText)) {
            const gen = await seedMap(customText);
            pl = gen[0] || null;
        }
        if (!pl) pl = addPlace(st, customText, 'user') || { title: customText.trim(), desc: '' };
    }
    if (!pl?.title) return;

    const el = $('<div class="nnb-pop nnb-travel-pop"></div>');
    el.append($('<h3></h3>').text(`🧳 Сборы: ${pl.title}`));

    const metaParts = [];
    if (pl.desc) metaParts.push(pl.desc);
    if (pl.visits) metaParts.push(`бывали здесь: ${pl.visits}×`);
    if (metaParts.length) el.append($('<div class="nnb-pop-sub"></div>').text(metaParts.join(' · ')));

    // 1. Когда отправляемся
    el.append('<div class="nnb-travel-sec-title">📅 Когда отправляемся?</div>');
    const timeChips = $('<div class="nnb-chips-row nnb-travel-chips"></div>');
    let skipDays = 0;

    const timeOptions = [
        { label: '☀️ Сегодня', days: 0 },
        { label: '🌅 Завтра', days: 1 },
        { label: '📅 Через 2 дня', days: 2 },
        { label: '⏳ Через неделю', days: 7 },
    ];

    const dateHint = $('<div class="nnb-pop-sub nnb-travel-date-hint"></div>');
    const updateDateHint = () => {
        if (!st.direction.time || !st.time.date) {
            dateHint.text(skipDays === 0 ? 'Текущий день истории' : skipDays === 1 ? 'Сцена начнётся на следующий день' : `Сцена начнётся через ${daysWord(skipDays)}`);
            return;
        }
        const targetDate = addDays(st.time.date, skipDays);
        dateHint.text(`Дата: ${weekday(targetDate)}, ${formatDate(targetDate)}${skipDays > 0 ? ` (+${daysWord(skipDays)})` : ' (сегодня)'}`);
    };

    const customDaysChip = $('<div class="nnb-travel-chip" tabindex="0">✏️ Свой срок…</div>');
    const customDaysInput = $('<input type="number" min="1" max="365" class="text_pole nnb-travel-custom-days" style="display:none; width:75px; margin:0 4px;" placeholder="дней">');

    timeOptions.forEach(opt => {
        const chip = $('<div class="nnb-travel-chip" tabindex="0"></div>').text(opt.label);
        if (opt.days === skipDays) chip.addClass('active');
        chip.on('click', () => {
            skipDays = opt.days;
            customDaysInput.val('').hide();
            timeChips.find('.nnb-travel-chip').removeClass('active');
            chip.addClass('active');
            updateDateHint();
        });
        timeChips.append(chip);
    });

    customDaysChip.on('click', () => {
        timeChips.find('.nnb-travel-chip').removeClass('active');
        customDaysChip.addClass('active');
        customDaysInput.show().trigger('focus');
        skipDays = Math.max(1, Number(customDaysInput.val()) || 1);
        updateDateHint();
    });
    customDaysInput.on('input change', () => {
        skipDays = Math.max(1, Number(customDaysInput.val()) || 1);
        updateDateHint();
    });
    timeChips.append(customDaysChip, customDaysInput);
    el.append(timeChips, dateHint);
    updateDateHint();

    // 2. Что надеть
    let changeOutfit = false;
    if (st.direction.wardrobe) {
        el.append('<div class="nnb-travel-sec-title">👗 Что надеть?</div>');
        const wardChips = $('<div class="nnb-chips-row nnb-travel-chips"></div>');
        const wardHint = $('<div class="nnb-pop-sub nnb-travel-ward-hint"></div>');

        const curOutfit = st.wardrobe?.active?.status === 'worn' ? st.wardrobe.active.look.title : '';
        const keepChip = $('<div class="nnb-travel-chip active" tabindex="0">🧥 Пойти как есть</div>');
        const changeChip = $('<div class="nnb-travel-chip" tabindex="0">✨ Подобрать наряд под место</div>');

        const updateWardHint = () => {
            if (!changeOutfit) {
                wardHint.text(curOutfit ? `Сейчас надето: «${curOutfit}»` : 'Без смены наряда');
            } else {
                wardHint.text(`Перед отправлением откроется выбор образов для «${pl.title}»`);
            }
        };

        keepChip.on('click', () => {
            changeOutfit = false;
            keepChip.addClass('active');
            changeChip.removeClass('active');
            updateWardHint();
        });
        changeChip.on('click', () => {
            changeOutfit = true;
            changeChip.addClass('active');
            keepChip.removeClass('active');
            updateWardHint();
        });

        wardChips.append(keepChip, changeChip);
        el.append(wardChips, wardHint);
        updateWardHint();
    }

    // 3. С кем идём
    el.append('<div class="nnb-travel-sec-title">👥 Кто с нами?</div>');
    const compChips = $('<div class="nnb-chips-row nnb-travel-chips"></div>');
    let companion = '';

    const soloChip = $('<div class="nnb-travel-chip active" tabindex="0">🚶 В одиночку</div>');
    compChips.append(soloChip);

    const names = storyNames();
    const candidateCompanions = [];
    (st.npcs || []).filter(n => n.favorite).forEach(n => {
        if (n.name && !candidateCompanions.includes(n.name)) candidateCompanions.push(n.name);
    });
    if (!st.worldProfile?.freeWorld) {
        (names.chars || []).forEach(cName => {
            if (cName && !candidateCompanions.includes(cName)) candidateCompanions.push(cName);
        });
    }
    (st.npcs || []).slice(0, 8).forEach(n => {
        if (n.name && !candidateCompanions.includes(n.name)) candidateCompanions.push(n.name);
    });

    candidateCompanions.forEach(cName => {
        const chip = $('<div class="nnb-travel-chip" tabindex="0"></div>').text(`С ${cName}`);
        chip.on('click', () => {
            companion = cName;
            compChips.find('.nnb-travel-chip').removeClass('active');
            chip.addClass('active');
            compInput.val(cName);
        });
        compChips.append(chip);
    });

    const compInput = $('<input type="text" class="text_pole nnb-travel-comp-input" placeholder="Или напиши имя/компанию…">');
    soloChip.on('click', () => {
        companion = '';
        compChips.find('.nnb-travel-chip').removeClass('active');
        soloChip.addClass('active');
        compInput.val('');
    });
    compInput.on('input', () => {
        companion = compInput.val().trim();
        compChips.find('.nnb-travel-chip').removeClass('active');
        if (!companion) soloChip.addClass('active');
    });

    el.append(compChips, compInput);

    // 4. Кнопки
    const actRow = $('<div class="nnb-pop-row nnb-travel-actions"></div>');
    const goBtn = $('<div class="menu_button nnb-btn-primary" tabindex="0"><i class="fa-solid fa-person-walking"></i> Отправиться</div>');
    const cancelBtn = $('<div class="menu_button" tabindex="0"><i class="fa-solid fa-xmark"></i> Отмена</div>');

    goBtn.on('click', async () => {
        closePopupOf(el);
        await executeTravel(pl, { skipDays, companion, changeOutfit });
    });
    cancelBtn.on('click', () => closePopupOf(el));

    actRow.append(goBtn, cancelBtn);
    el.append(actRow);

    await openPopup(el);
}

async function goToPlace(place, customText) {
    return openTravelModal(place, customText);
}

```

## 4. Создать мир

Для восстановления верните фрагменты в указанные места; заменённые части верните вместо новых.

После buildWorldCreationPrompt: заменено разбором духов и аксессуаров, исходная строка 18522:

```js
function applyWorldCreationResult(st, cfg, raw) {
    const counts = { places: 0, npcs: 0, closet: 0, perfumes: 0, accessories: 0, counter: 0 };
    const rawLines = answerLines(raw);
    const WORLD_CMD_RE = /^(?:FLAVOR|APPEARANCE|MAP|NPC|REL|CLOSET|PERF_?ITEM|ACC_?ITEM|BOX|TREND|COUNTER|FAMILY_?USER|FAMILY_?CHAR|SOCIAL_?CIRCLE|HOME_?ROOM|TOPIC)(?:\b|[\s\[:：—–-])/i;
    const lines = [];
    for (const rl of rawLines) {
        if (WORLD_CMD_RE.test(rl) || !lines.length) {
            lines.push(rl);
        } else if (/[:：—–-]\s*$/.test(lines[lines.length - 1])) {
            lines[lines.length - 1] = `${lines[lines.length - 1]} ${rl}`;
        } else {
            lines[lines.length - 1] = `${lines[lines.length - 1]} // ${rl}`;
        }
    }
    const len = ctx().chat?.length ?? 0;

    for (const line of lines) {
        let m = line.match(/^FLAVOR\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            st.time.flavor = cleanFlavor(m[1]);
            continue;
        }
        m = line.match(/^APPEARANCE\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            st.wardrobe.appearance = m[1].trim().replace(/\]$/, '');
            continue;
        }
        m = line.match(/^MAP\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const pl = addPlace(st, m[1], 'start');
            if (pl) {
                counts.places++;
                if (counts.places === 1 && !st.map.current) st.map.current = pl.id;
            }
            continue;
        }
        m = line.match(/^NPC(?!STATE)\s*[:：]?\s*(?:\[([^\]]{1,60})\]|([^:：—–\n]{1,45}?))\s*(?:[:：]|\s+[—–-]\s+)\s*(.+)$/i);
        if (m) {
            const name = (m[1] || m[2] || '').trim();
            const desc = (m[3] || '').trim().replace(/\]$/, '').replace(/\s*\/\/\s*/g, '\n').trim();
            if (name && desc && !nnbFindSameHero(st, name)) {
                st.npcs.push({ id: st.nextNpcId++, name, card: desc, status: '', locked: true, at: len });
                counts.npcs++;
            }
            continue;
        }
        m = line.match(/^REL\s*[:：]?\s*\[?([^\]:：—–\n]+?)\s*(↔|<->|->|→)\s*([^\]:：—–\n]+?)\]?\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const a = m[1].trim();
            const arrow = (m[2] === '->' || m[2] === '→') ? '→' : '↔';
            const b = m[3].trim();
            const rest = m[4].trim().replace(/\]$/, '');
            const parts = rest.split('|').map(x => x.trim());
            const type = parts.length > 1 ? parts[0] : 'знакомые';
            const desc = parts.length > 1 ? parts.slice(1).join(' | ') : rest;
            if (!findRel(st, a, b)) {
                st.relationships.push({ id: st.nextRelId++, a, b, arrow, type, desc, locked: false, at: len });
            }
            continue;
        }
        m = line.match(/^CLOSET\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const parts = m[1].split('|').map(x => x.trim());
            if (parts.length >= 2) {
                const cat = parts.length >= 3 ? parts[0] : 'Повседневный';
                const title = (parts.length >= 3 ? parts[1] : parts[0]).replace(/^[«"]|[»"]$/g, '');
                const desc = (parts.length >= 3 ? parts[2] : parts[1]).replace(/\]$/, '');
                const en = parts.length >= 4 ? parts.slice(3).join(' | ').replace(/\]$/, '') : '';
                if (addLookToCloset(st, { category: cat, title, desc, en })) counts.closet++;
            }
            continue;
        }
        m = line.match(/^PERF_ITEM\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const parts = m[1].split('|').map(x => x.trim());
            if (parts.length >= 1) {
                const title = parts[0].replace(/^[«"]|[»"]$/g, '');
                const desc = (parts[1] || '').replace(/\]$/, '');
                const en = (parts[2] || `elegant glass perfume bottle, ${title}`).replace(/\]$/, '');
                if (title && !st.wardrobe.box.some(x => x.title.toLowerCase() === title.toLowerCase())) {
                    st.wardrobe.box.push({ id: st.wardrobe.nextItemId++, kind: 'perfume', title, desc, en, origin: 'стартовая коллекция духов', onCounter: false, at: len });
                    counts.perfumes++;
                }
            }
            continue;
        }
        m = line.match(/^ACC_ITEM\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const parts = m[1].split('|').map(x => x.trim());
            if (parts.length >= 1) {
                const title = parts[0].replace(/^[«"]|[»"]$/g, '');
                const desc = (parts[1] || '').replace(/\]$/, '');
                const en = (parts[2] || `stylish fashion accessory, ${title}`).replace(/\]$/, '');
                if (title && !st.wardrobe.box.some(x => x.title.toLowerCase() === title.toLowerCase())) {
                    st.wardrobe.box.push({ id: st.wardrobe.nextItemId++, kind: 'accessory', title, desc, en, origin: 'стартовая шкатулка аксессуаров', onCounter: false, at: len });
                    counts.accessories++;
                }
            }
            continue;
        }
        m = line.match(/^BOX\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const parts = m[1].split('|').map(x => x.trim());
            if (parts.length >= 2) {
                const kind = accentKind(parts[0]);
                const title = (parts.length >= 3 ? parts[1] : parts[0]).replace(/^[«"]|[»"]$/g, '');
                const desc = (parts.length >= 3 ? parts[2] : parts[1]).replace(/\]$/, '');
                const en = parts.length >= 4 ? parts[3].replace(/\]$/, '') : '';
                if (title && !st.wardrobe.box.some(x => x.title.toLowerCase() === title.toLowerCase())) {
                    st.wardrobe.box.push({ id: st.wardrobe.nextItemId++, kind, title, desc, en, origin: 'стартовый набор', onCounter: false, at: len });
                    if (kind === 'perfume') counts.perfumes++; else counts.accessories++;
                }
            }
            continue;
        }
        m = line.match(/^FAMILY_USER\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            st.dynasty = st.dynasty || {};
            st.dynasty.userFamily = m[1].trim().replace(/\]$/, '');
            continue;
        }
        m = line.match(/^FAMILY_CHAR\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            st.dynasty = st.dynasty || {};
            st.dynasty.charFamily = m[1].trim().replace(/\]$/, '');
            continue;
        }
        m = line.match(/^HOME_ROOM\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            st.home = st.home || { roomName: cfg.home || 'Моя комната', placed: [] };
            st.home.baseEn = m[1].trim().replace(/\]$/, '');
            st.home.roomName = cfg.home || 'Моя комната';
            continue;
        }
        m = line.match(/^TOPIC\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const parts = m[1].split('|').map(x => x.trim());
            const title = (parts[0] || '').replace(/^[«"]|[»"]$/g, '');
            const promptText = (parts.slice(1).join(' | ') || title).replace(/\]$/, '').trim();
            if (title) {
                if (!Array.isArray(st.topics)) st.topics = [];
                if (!st.nextTopicId) st.nextTopicId = 1;
                st.topics.push({ id: st.nextTopicId++, title, prompt: promptText, at: len });
            }
            continue;
        }
        m = line.match(/^TREND\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const parts = m[1].split('|').map(x => x.trim());
            if (parts.length >= 2) {
                const category = parts[0] || 'Тренд';
                const title = (parts[1] || '').replace(/^[«"]|[»"]$/g, '');
                const desc = (parts[2] || '').replace(/\]$/, '');
                const en = (parts[3] || `${title}, ${category}`).replace(/\]$/, '');
                if (title) {
                    if (!Array.isArray(st.trends)) st.trends = [];
                    if (!st.nextTrendId) st.nextTrendId = 1;
                    st.trends.push({ id: st.nextTrendId++, category, title, desc, en, at: len });
                }
            }
            continue;
        }
        m = line.match(/^COUNTER\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const parts = m[1].split('|').map(x => x.trim());
            if (parts.length >= 2) {
                const rarRaw = parts[0].toLowerCase();
                const rarity = ['common', 'rare', 'epic', 'legendary'].includes(rarRaw) ? rarRaw : 'rare';
                const title = (parts.length >= 3 ? parts[1] : parts[0]).replace(/^[«"]|[»"]$/g, '');
                const desc = (parts.length >= 3 ? parts[2] : parts[1]).replace(/\]$/, '');
                const buyCost = parts.length >= 4 ? parsePriceNumber(parts[3]) : 0;
                if (title && !st.wardrobe.box.some(x => x.title.toLowerCase() === title.toLowerCase())) {
                    const item = {
                        id: st.wardrobe.nextItemId++,
                        kind: findKind(title),
                        title,
                        desc,
                        rarity,
                        origin: 'стартовая витрина лавки',
                        buyPrice: buyCost,
                        onCounter: true,
                        at: len,
                    };
                    ensureCounterPrice(item, st);
                    st.wardrobe.box.push(item);
                    counts.counter++;
                }
            }
            continue;
        }
    }

    // Надеваем первый повседневный наряд + первые духи и первый аксессуар как готовые штрихи (только если на героине ещё ничего не надето!)
    if (st.wardrobe.closet.length && !st.wardrobe.active) {
        const firstLook = st.wardrobe.closet.find(c => c.category === 'Повседневный') || st.wardrobe.closet[0];
        const firstPerfume = personalBoxItems(st).find(x => x.kind === 'perfume');
        const firstAcc = personalBoxItems(st).find(x => x.kind !== 'perfume');
        const selectedAccents = [firstPerfume, firstAcc].filter(Boolean).map(x => ({
            id: x.id,
            kind: x.kind,
            title: x.title,
            desc: x.desc || '',
            origin: x.origin || '',
            image: x.image || '',
            crop: x.crop || null,
            fromBox: true,
        }));
        st.wardrobe.active = {
            occasion: firstLook.category || 'Стартовый образ',
            look: { ...firstLook },
            options: [firstLook],
            accents: [],
            selectedAccents,
            accent: selectedAccents[0] || null,
            status: 'worn',
            wornPlace: nnbCurrentLocationText(st),
            at: len,
            date: st.time.date || '',
        };
    }

    return counts;
}

```

generateStarterAccentsOnly, исходная строка 5699:

```js
applyWorldCreationResult(s2, s2.worldProfile || {}, raw)
```

Пресеты и pickRandom перед isShopOwnerJob, исходная строка 18363:

```js
const WORLD_PRESETS = {
    countries: [
        { code: 'UK', label: '🇬🇧 Великобритания', countryName: 'Великобритания', cities: ['Лондон', 'Эдинбург', 'Оксфорд', 'Брайтон', 'Тихий прибрежный городок в Корнуолле'] },
        { code: 'US', label: '🇺🇸 США', countryName: 'США', cities: ['Нью-Йорк', 'Лос-Анджелес', 'Сиэтл', 'Бостон', 'Чикаго', 'Уютный городок в Новой Англии'] },
        { code: 'JP', label: '🇯🇵 Япония', countryName: 'Япония', cities: ['Токио', 'Киото', 'Осака', 'Иокогама', 'Приморский городок на Хоккайдо'] },
        { code: 'RU', label: '🇷🇺 Россия', countryName: 'Россия', cities: ['Москва', 'Санкт-Петербург', 'Владивосток', 'Калининград', 'Уютный южный приморский город'] },
        { code: 'other', label: '🇪🇺 Европа / Азия', countryName: 'Франция', cities: ['Париж, Франция', 'Рим, Италия', 'Сеул, Южная Корея', 'Прага, Чехия', 'Вена, Австрия', 'Барселона, Испания'] },
        { code: 'other', label: '✨ Авторский / Фэнтези', countryName: 'Авторский мир', cities: ['По лору карточки', 'Столица королевства', 'Вольный портовый город', 'Город при Академии магии', 'Неоновый мегаполис'] },
    ],
    seasons: [
        { id: 'autumn', label: '🍂 Осень', date: '2024-10-12' },
        { id: 'winter', label: '❄️ Зима', date: '2024-12-08' },
        { id: 'spring', label: '🌸 Весна', date: '2025-04-14' },
        { id: 'summer', label: '☀️ Лето', date: '2025-07-10' },
    ],
    homes: [
        'Живёт в своей квартире (одна, без соседей)',
        'Квартира прямо над собственной лавкой',
        'Уютная маленькая студия в центре',
        'Квартира с соседом / соседкой',
        'Небольшой частный дом на тихой улочке',
        'Просторный лофт / пентхаус с панорамными окнами',
        'Комната в студенческом кампусе / общежитии',
        'Уединённый загородный коттедж',
    ],
    startVibes: [
        'Давно здесь живёт и знает район как свои пять пальцев',
        'Только переехала и начинает жизнь с чистого листа',
        'Приехала сюда в отпуск / длительную поездку',
    ],
    jobs: [
        'Хозяйка лавки редкостей / антикварной лавки',
        'Хозяйка небольшой книжной или цветочной лавки',
        'Бариста в уютной кофейне',
        'Иллюстратор / дизайнер на фрилансе',
        'Журналистка / писательница',
        'Студентка университета',
        'Фотограф',
        'Детектив / частный расследователь',
        'Врач / психолог',
        'Специалист в офисе / маркетолог',
        'Музыкант / актриса',
        'Преподаватель',
        'Кондитер в пекарне',
        'В свободном поиске (временно без работы)',
    ],
    hobbies: [
        '📷 Фотография на плёнку',
        '🧁 Выпечка и кулинария',
        '📚 Чтение и букинистические лавки',
        '🎨 Живопись и скетчинг',
        '💃 Танцы и пластика',
        '🧘‍♀️ Йога и пробежки по утрам',
        '🎮 Видеоигры и настолки',
        '🌿 Комнатные растения и садоводство',
        '🎸 Музыка и коллекционирование винила',
        '🕰 Блошиные рынки и винтаж',
        '🌙 Ночные прогулки по городу',
        '🧵 Мода и рукоделие',
    ],
    wealths: [
        'Комфортный средний достаток',
        'Бюджет впритык (копит на мечту)',
        'Обеспеченная (ни в чём себе не отказывает)',
    ],
    pets: [
        'Без питомца',
        '🐈 Кот / кошка',
        '🐕 Собака',
        '🐦 Необычный питомец',
    ],
    charModes: [
        { id: 'free', label: '🌍 Свободная игра без стартового любовного интереса (фокус на мире, а фаворита встретим по сюжету и отметим ❤️)', freeWorld: true },
        { id: 'strangers', label: '✨ Ещё не знакомы с {{char}} (случайное пересечение)', freeWorld: false },
        { id: 'colleagues', label: '💼 Коллеги / работаем или учимся вместе', freeWorld: false },
        { id: 'neighbors', label: '🔑 Соседи по дому или улице', freeWorld: false },
        { id: 'friends', label: '🤝 Старые друзья / хорошие знакомые', freeWorld: false },
        { id: 'exes', label: '💔 Бывшие (сложная история в прошлом)', freeWorld: false },
        { id: 'chat', label: '💬 Как задано в первом сообщении чата', freeWorld: false },
    ],
};

function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function isShopOwnerJob
```

После isShopOwnerJob, исходная строка 18453:

```js
function buildWorldCreationPrompt(st, cfg) {
    const names = storyNames();
    const sName = cfg.date ? season(cfg.date).name : 'осень';
    const hobbiesStr = (cfg.hobbies || []).join(', ') || 'прогулки по городу';
    const charLine = cfg.freeWorld
        ? `Game format: FREE EXPLORATION OF THE WORLD without a single starting favourite. Don't tie everything to ${names.char} — build a living environment around ${names.user}, including 1–2 charismatic new NPCs with potential for an interesting acquaintance or a romance line.`
        : `Relationship with ${names.char} at the start: ${cfg.charRel}.`;
    const hasShop = isShopOwnerJob(cfg.job);
    const cur = detectCurrencyForPlace(cfg.countryCode, cfg.countryName, cfg.city);

    return `[OOC: Roleplay paused. You are NOT writing a character reply now. You are the lead author creating the full starter pack of the world and the character (${names.user}) from the chosen parameters. Write all content in Russian except the parts explicitly requested in English.

Starting parameters:
— Setting: ${cfg.city}${cfg.countryName ? `, ${cfg.countryName}` : ''}.
— Date and season: ${cfg.date ? `${formatDate(cfg.date)} (${sName})` : sName}.
— Home of ${names.user}: ${cfg.home}.
— Starting point: ${cfg.startVibe}.
— Job / occupation of ${names.user}: ${cfg.job}.
— Hobbies of ${names.user}: ${hobbiesStr}.
— Means: ${cfg.wealth} (local currency: ${cur}).${cfg.pet && cfg.pet !== 'Без питомца' ? ` Pet at home: ${cfg.pet}.` : ''}
— ${charLine}
${buildDirection(st)}

Generate the whole starter pack in one go strictly by the template below, no intros or explanations:

1) Local colour and looks for the artist (2 lines):
FLAVOR: 2–3 sentences about the local colour (food, currency, transport, weather in the season «${sName}», the atmosphere of the streets and local habits)
APPEARANCE: the looks of ${names.user} in English for the artist — sex, age, hair, eyes, build, notable features

2) 5 starting locations on the Map (the home of ${names.user}, the workplace/shop, a hobby place, a cosy cafe/bar and one unusual/secret place in the city). Give EVERY location 2–3 concrete plot hooks right away, separated by semicolons (an unusual detail, a rumour, a local oddity, a colourful regular or a micro-scene):
MAP: place name | what the place is (1 sentence) | hook 1; hook 2; hook 3
(exactly 5 MAP lines)

3) 4 starting NPCs from the surroundings of ${names.user} (e.g.: a colleague/supplier/regular customer at work «${cfg.job}», a friend or neighbour, an acquaintance from the hobby «${hobbiesStr}», an interesting stranger/potential favourite) and their ties with ${names.user}:
NPC [Name]: who they are, age, detailed looks, personality, biography and attitude to ${names.user} (3–6 sentences on one line)
REL [${names.user} ↔ Name]: type of tie | what is between them now
(4 pairs of NPC and REL lines)

4) Starting wardrobe of ${names.user} for the season «${sName}» — exactly 5 outfits for different occasions (Повседневный, Рабочий, На выход, Домашний, По погоде), taking into account the means (${cfg.wealth}) and the job (${cfg.job}), with a short English description for drawing:
${nnbOutfitStyleRules(names.user)}
CLOSET: category (Повседневный|Рабочий|На выход|Домашний|По погоде) | name of the look | detailed description in Russian: every garment with colour and fabric, shoes, accessory, hairstyle (1–2 sentences) | English tags for the artist: every garment with its colour and fabric, shoes, accessory and hairstyle
(exactly 5 CLOSET lines)

5) 5 ready perfume options (finishing touches) for ${names.user} for different moods — with an English description of the bottle for drawing:
PERF_ITEM: perfume name | description of the scent, notes and mood in Russian in 1 sentence | briefly in English how the bottle looks (elegant perfume bottle...)
(exactly 5 PERF_ITEM lines)

6) 5 ready accessories and pieces of jewellery (finishing touches) for ${names.user} — with an English description of the item for drawing:
ACC_ITEM: accessory name | description of the jewellery, scarf, watch or handbag in Russian in 1 sentence | briefly in English how the item looks (vintage silver locket, silk scarf...)
(exactly 5 ACC_ITEM lines)

7) Family and dynasty (1 line each for ${names.user} and ${names.char} — who their parents/relatives are and what the family atmosphere or history is) + a basic description of the room at home of ${names.user} in English for the artist:
FAMILY_USER: who is in the family of ${names.user}, their relationships and a family detail
FAMILY_CHAR: who is in the family and close circle of ${names.char}, the family history or a detail
HOME_ROOM: description of the cosy room of ${names.user} («${cfg.home}») in English for generating an interior picture (cozy bedroom/studio interior, furniture, window, lighting, no people)

8) 5 starting conversation topics (what ${names.user} could start talking about with the characters in the first scenes — 5 different emotional and plot hooks):
TOPIC: a short topic title | a line or idea on behalf of ${names.user}, how to start this conversation
(exactly 5 TOPIC lines)

9) 3 original, distinctive season trends in this city and setting (1 — a fashionable wardrobe item or accessory, 2 — the season's food hit, pastry, dessert or drink from a local place, 3 — a collectible, souvenir or seasonal item) with a short English description of the look for drawing:
TREND: Одежда|Еда|Коллекция | trend name | what it is and why the city is buzzing about it now (1–2 sentences) | briefly in English how the item, clothing, dessert or object looks for the artist (no people or hands)
(exactly 3 TREND lines)${hasShop ? `

10) Starting goods on the counter of the shop of ${names.user} («${cfg.job}») — 3 colourful curiosities/goods for sale to visitors (the plugin adds a +50% markup to the purchase price itself):
COUNTER: rarity (common|rare|epic) | item name | description and an intriguing detail/story of the item in 1 sentence | purchase price as a number in ${cur}
(exactly 3 COUNTER lines)` : ''}]`;
}

```

store: инициализация династии, исходная строка 1691:

```js
    if (!st.dynasty || typeof st.dynasty !== 'object') {
        st.dynasty = { userFamily: '', charFamily: '', socialCircle: '' };
    }
```

Перед buildCharacterAndWardrobeView, исходная строка 20108:

```js
async function generateDynastyFromChat() {
    const st = store();
    if (!st) return;
    const names = storyNames();
    await withBusy('Семейный архив: определяем семью и близкий круг по чату…', async s2 => {
        const prompt = `[OOC: Roleplay paused. Analyse the current chat and the character descriptions (${names.user} and ${names.char}) and formulate their family history (dynasty, parents/relatives, family traditions or conflicts) and close social circle (neighbours, colleagues, friends or ill-wishers). If some details have not come up in the chat yet, invent them organically in the spirit of the setting and the characters.
Reply with exactly 3 lines in Russian, no explanations:
FAMILY_USER: who is in the family of ${names.user}, what their relationships and family history are (1–2 sentences)
FAMILY_CHAR: who is in the family of ${names.char}, what their relationships and family history are (1–2 sentences)
SOCIAL_CIRCLE: 2–3 people from the social circle (colleagues, neighbours, acquaintances) and their role]`;
        const raw = await quietGenerate(prompt);
        s2.dynasty = s2.dynasty || {};
        for (const line of answerLines(raw)) {
            let m = line.match(/^FAMILY_USER\s*[:：—–-]\s*(.+)$/i);
            if (m) { s2.dynasty.userFamily = m[1].trim().replace(/\]$/, ''); continue; }
            m = line.match(/^FAMILY_CHAR\s*[:：—–-]\s*(.+)$/i);
            if (m) { s2.dynasty.charFamily = m[1].trim().replace(/\]$/, ''); continue; }
            m = line.match(/^SOCIAL_CIRCLE\s*[:：—–-]\s*(.+)$/i);
            if (m) { s2.dynasty.socialCircle = m[1].trim().replace(/\]$/, ''); }
        }
        await commit();
    });
    toastr.success('Семья, династия и социальный круг сформированы по текущему чату!', 'Семья и круг общения');
}

```

buildCharacterAndWardrobeView: династия, исходная строка 20215:

```js
    // Сворачиваемый блок: Семья, династия и близкий круг (можно сгенерировать и в текущей ролевой!)
    const dynDet = $('<details class="nnb-section" style="margin-top:8px; padding-top:4px; border-top:1px solid var(--SmartThemeBorderColor);"><summary style="font-size:0.9em;">Семья, династия и социальный круг (нажми, чтобы раскрыть)</summary></details>');
    const dynInner = $('<div style="margin-top:6px; font-size:0.88em; display:flex; flex-direction:column; gap:4px;"></div>');
    if (st.dynasty?.userFamily || st.dynasty?.charFamily || st.dynasty?.socialCircle) {
        if (st.dynasty.userFamily) dynInner.append($('<div class="nnb-npc-status"></div>').text(`Семья ${names.user}: ${st.dynasty.userFamily}`));
        if (st.dynasty.charFamily) dynInner.append($('<div class="nnb-npc-status"></div>').text(`Семья ${names.char}: ${st.dynasty.charFamily}`));
        if (st.dynasty.socialCircle) dynInner.append($('<div class="nnb-npc-status"></div>').text(`Окружение: ${st.dynasty.socialCircle}`));
    } else {
        dynInner.append('<div class="nnb-npc-status" style="opacity:0.7;">Пока не заполнено. Нажми «Сгенерировать по чату» или впиши вручную!</div>');
    }
    const dynBtns = $('<div class="nnb-buttons" style="margin-top:4px;"></div>');
    dynBtns.append($('<div class="menu_button nnb-btn-primary" style="padding:3px 9px; font-size:0.82em;"><i class="fa-solid fa-wand-magic-sparkles"></i> Сгенерировать по текущему чату</div>').on('click', async () => {
        await generateDynastyFromChat();
        refreshSelf();
    }));
    dynBtns.append($('<div class="menu_button" style="padding:3px 9px; font-size:0.82em;"><i class="fa-solid fa-pen"></i> Изменить вручную</div>').on('click', async () => {
        st.dynasty = st.dynasty || {};
        const uf = await askText(`Семья и семейная история ${names.user}`, st.dynasty.userFamily || '');
        if (uf === null) return;
        const cf = await askText(`Семья и близкий круг ${names.char}`, st.dynasty.charFamily || '');
        if (cf === null) return;
        const sc = await askText('Социальный круг (соседи, коллеги, знакомые)', st.dynasty.socialCircle || '');
        if (sc === null) return;
        st.dynasty.userFamily = uf.trim();
        st.dynasty.charFamily = cf.trim();
        st.dynasty.socialCircle = sc.trim();
        await commit();
        refreshSelf();
    }));
    dynInner.append(dynBtns);
    dynDet.append(dynInner);
    cardBox.append(dynDet);

```

buildCharacterAndWardrobeView: параметры мира, исходная строка 20177:

```js
    headBtns.append($('<div class="menu_button" style="padding:4px 10px; font-size:0.85em;" title="Изменить параметры мира или пересоздать"><i class="fa-solid fa-sliders"></i> Параметры мира</div>').on('click', () => {
        if (opts.closeModal) opts.closeModal();
        closeBook();
        openWorldCreator(true);
    }));
```

После openCharacterCardPopup: мастер и вход в него, исходная строка 20338:

```js
async function openWorldOverviewOrCreator() {
    const st = store();
    if (!st) return toastr.warning('Сначала открой чат', 'Блокнот рассказчика');
    if (st.worldProfile) {
        return openCharacterCardPopup();
    }
    return openWorldCreator(true);
}

async function openWorldCreator(forceEditor = false) {
    const st = store();
    if (!st) return toastr.warning('Сначала открой чат', 'Блокнот рассказчика');
    if (busy) return toastr.info('Модель уже занята — подожди пару секунд', 'Блокнот рассказчика');
    if (st.worldProfile && !forceEditor) {
        return openCharacterCardPopup();
    }

    const prev = st.worldProfile || {};
    const initStartVibe = prev.startVibe && WORLD_PRESETS.startVibes.includes(prev.startVibe) ? prev.startVibe : WORLD_PRESETS.startVibes[0];
    const cfg = {
        countryCode: st.time?.country || prev.countryCode || 'UK',
        countryName: st.time?.countryName || prev.countryName || '',
        city: st.time?.city || prev.city || 'Лондон',
        date: st.time?.date || prev.date || '2024-10-12',
        home: prev.home || WORLD_PRESETS.homes[0],
        startVibe: initStartVibe,
        job: prev.job || WORLD_PRESETS.jobs[0],
        hobbies: Array.isArray(prev.hobbies) && prev.hobbies.length ? [...prev.hobbies] : [WORLD_PRESETS.hobbies[0], WORLD_PRESETS.hobbies[2]],
        wealth: prev.wealth || WORLD_PRESETS.wealths[0],
        pet: prev.pet || WORLD_PRESETS.pets[0],
        charRel: prev.charRel || WORLD_PRESETS.charModes[0].label.replace(/\{\{char\}\}/g, storyNames().char),
        freeWorld: prev.freeWorld !== undefined ? prev.freeWorld : true,
    };

    const el = $('<div class="nnb-pop nnb-world-creator"><h3>🌍 Создание мира и стартового набора</h3></div>');
    el.append('<div class="nnb-pop-sub">Компактный конструктор старта: выбирай из выпадающих списков, крути 🎲 или вписывай своё через ✏️. По кнопке <b>«Создать мир»</b> плагин сгенерирует 5 локаций с крючками, NPC, <b>5 нарядов по сезону с картинками, 5 духов и 5 аксессуаров с картинками</b> и сразу откроет готовую карточку персонажа!</div>');

    if (st.worldProfile) {
        const backRow = $('<div style="margin-bottom:8px;"></div>');
        backRow.append($('<div class="menu_button" style="display:inline-flex; width:auto; padding:4px 10px; font-size:0.85em;"><i class="fa-solid fa-id-card"></i> Открыть готовую карточку персонажа и гардероб</div>').on('click', () => {
            closePopupOf(el);
            openCharacterCardPopup();
        }));
        el.append(backRow);
    }

    const buildSelectSection = (title, options, getVal, setVal, askLabel, onAfterChange) => {
        const sec = $('<div style="margin-top:10px;"></div>');
        sec.append($('<div class="nnb-travel-sec-title" style="margin-bottom:4px;"></div>').text(title));
        const row = $('<div style="display:flex; gap:6px; align-items:center;"></div>');
        const select = $('<select class="text_pole" style="flex:1; margin:0;"></select>');
        const diceBtn = $('<div class="menu_button" style="padding:5px 9px;" title="Случайный вариант"><i class="fa-solid fa-dice"></i></div>');
        const penBtn = $('<div class="menu_button" style="padding:5px 9px;" title="Вписать свой вариант"><i class="fa-solid fa-pen"></i></div>');

        const renderOptions = () => {
            select.empty();
            const cur = getVal();
            const allOpts = options.includes(cur) || !cur ? options : [...options, cur];
            allOpts.forEach(opt => {
                select.append($('<option></option>').val(opt).text(opt));
            });
            select.val(cur);
        };
        select.on('change', () => {
            setVal(String(select.val() || ''));
            if (onAfterChange) onAfterChange();
        });
        diceBtn.on('click', () => {
            setVal(pickRandom(options));
            renderOptions();
            if (onAfterChange) onAfterChange();
        });
        penBtn.on('click', async () => {
            const custom = await askText(askLabel || title, getVal());
            if (custom && custom.trim()) {
                setVal(custom.trim());
                renderOptions();
                if (onAfterChange) onAfterChange();
            }
        });
        renderOptions();
        row.append(select, diceBtn, penBtn);
        sec.append(row);
        el.append(sec);
        return sec;
    };

    // 1. Страна и город
    const locSec = $('<div style="margin-top:10px;"></div>');
    locSec.append('<div class="nnb-travel-sec-title" style="margin-bottom:4px;">🗺 1. Страна и город (или мир)</div>');
    const locRow = $('<div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;"></div>');
    const countrySelect = $('<select class="text_pole" style="flex:1; min-width:140px; margin:0;"></select>');
    const citySelect = $('<select class="text_pole" style="flex:1; min-width:140px; margin:0;"></select>');
    const locDice = $('<div class="menu_button" style="padding:5px 9px;" title="Случайная страна и город"><i class="fa-solid fa-dice"></i></div>');
    const locPen = $('<div class="menu_button" style="padding:5px 9px;" title="Вписать свою страну и город"><i class="fa-solid fa-pen"></i></div>');

    let selectedPresetCountry = WORLD_PRESETS.countries.find(c => c.code === cfg.countryCode && c.code !== 'other') || WORLD_PRESETS.countries[0];
    let updateWalletPreview = () => {};

    const renderLocSelects = () => {
        countrySelect.empty();
        WORLD_PRESETS.countries.forEach((cObj, idx) => {
            countrySelect.append($('<option></option>').val(String(idx)).text(cObj.label));
        });
        const cIdx = Math.max(0, WORLD_PRESETS.countries.indexOf(selectedPresetCountry));
        countrySelect.val(String(cIdx));

        citySelect.empty();
        const cities = [...selectedPresetCountry.cities];
        if (cfg.city && !cities.includes(cfg.city)) cities.push(cfg.city);
        cities.forEach(cStr => {
            citySelect.append($('<option></option>').val(cStr).text(cStr));
        });
        citySelect.val(cfg.city);
        updateWalletPreview();
    };

    countrySelect.on('change', () => {
        const idx = Number(countrySelect.val()) || 0;
        selectedPresetCountry = WORLD_PRESETS.countries[idx] || WORLD_PRESETS.countries[0];
        cfg.countryCode = selectedPresetCountry.code === 'other' ? '' : selectedPresetCountry.code;
        cfg.countryName = selectedPresetCountry.code === 'other' ? selectedPresetCountry.countryName : '';
        cfg.city = selectedPresetCountry.cities[0];
        renderLocSelects();
    });

    citySelect.on('change', () => {
        const cityStr = String(citySelect.val() || '');
        if (cityStr.includes(',')) {
            const [cPart, cnPart] = cityStr.split(',').map(x => x.trim());
            cfg.city = cPart;
            cfg.countryName = cnPart;
            cfg.countryCode = '';
        } else {
            cfg.city = cityStr;
        }
        updateWalletPreview();
    });

    locDice.on('click', () => {
        selectedPresetCountry = pickRandom(WORLD_PRESETS.countries);
        const rawCity = pickRandom(selectedPresetCountry.cities);
        if (rawCity.includes(',')) {
            const [cPart, cnPart] = rawCity.split(',').map(x => x.trim());
            cfg.city = cPart;
            cfg.countryName = cnPart;
            cfg.countryCode = '';
        } else {
            cfg.city = rawCity;
            cfg.countryCode = selectedPresetCountry.code === 'other' ? '' : selectedPresetCountry.code;
            cfg.countryName = selectedPresetCountry.code === 'other' ? selectedPresetCountry.countryName : '';
        }
        renderLocSelects();
    });

    locPen.on('click', async () => {
        const cn = await askText('Страна или название мира (например «Италия», «Южная Корея», «Королевство Эльфов»)', COUNTRIES[cfg.countryCode]?.name || cfg.countryName || '');
        if (cn === null) return;
        const ct = await askText('Город или конкретное место старта', cfg.city);
        if (ct === null) return;
        const detected = detectCountry(cn);
        cfg.countryCode = detected || '';
        cfg.countryName = detected ? '' : cn.trim();
        if (ct.trim()) cfg.city = ct.trim();
        renderLocSelects();
    });

    locRow.append(countrySelect, citySelect, locDice, locPen);
    locSec.append(locRow);
    el.append(locSec);

    // 2. Сезон и стартовая дата
    const seasSec = $('<div style="margin-top:10px;"></div>');
    seasSec.append('<div class="nnb-travel-sec-title" style="margin-bottom:4px;">🍂 2. Сезон и стартовая дата</div>');
    const seasRow = $('<div style="display:flex; gap:6px; align-items:center;"></div>');
    const seasSelect = $('<select class="text_pole" style="flex:1; margin:0;"></select>');
    WORLD_PRESETS.seasons.forEach(sObj => {
        seasSelect.append($('<option></option>').val(sObj.date).text(sObj.label));
    });
    const dateInput = $('<input type="date" class="text_pole" style="width:150px; margin:0;">').val(cfg.date);
    const syncSeasonSelect = () => {
        const curS = cfg.date ? season(cfg.date).name : 'осень';
        const match = WORLD_PRESETS.seasons.find(sObj => sObj.label.toLowerCase().includes(curS)) || WORLD_PRESETS.seasons[0];
        seasSelect.val(match.date);
    };
    syncSeasonSelect();
    seasSelect.on('change', () => {
        cfg.date = String(seasSelect.val() || '2024-10-12');
        dateInput.val(cfg.date);
    });
    dateInput.on('change', () => {
        if (dateInput.val()) {
            cfg.date = dateInput.val();
            syncSeasonSelect();
        }
    });
    seasRow.append(seasSelect, dateInput);
    seasSec.append(seasRow);
    el.append(seasSec);

    // 3. Жильё героини
    buildSelectSection('🏢 3. Где живёт твоя героиня', WORLD_PRESETS.homes, () => cfg.home, v => { cfg.home = v; }, 'Где живёт твоя героиня?');

    // 4. Точка старта
    buildSelectSection('🧭 4. Точка старта в городе', WORLD_PRESETS.startVibes, () => cfg.startVibe, v => { cfg.startVibe = v; }, 'Точка старта / атмосфера');

    // 5. Профессия
    const jobHint = $('<div class="nnb-pop-sub" style="margin-top:3px;"></div>');
    const updateJobHint = () => {
        jobHint.text(isShopOwnerJob(cfg.job)
            ? '🏪 Для хозяйки лавки модель сразу создаст 3 стартовых товара на витрине с автоматической наценкой +50%!'
            : '');
        jobHint.toggle(isShopOwnerJob(cfg.job));
    };
    const jobSec = buildSelectSection('💼 5. Профессия / занятие героини', WORLD_PRESETS.jobs, () => cfg.job, v => { cfg.job = v; }, 'Профессия или занятие твоей героини', updateJobHint);
    jobSec.append(jobHint);
    updateJobHint();

    // 6. Хобби и увлечения
    const hobSec = $('<div style="margin-top:10px;"></div>');
    hobSec.append('<div class="nnb-travel-sec-title" style="margin-bottom:4px;">🎨 6. Хобби и увлечения (можно выбрать несколько)</div>');
    const hobRow = $('<div style="display:flex; gap:6px; align-items:center;"></div>');
    const hobSelect = $('<select class="text_pole" style="flex:1; margin:0;"></select>');
    const hobDice = $('<div class="menu_button" style="padding:5px 9px;" title="Выбрать 2–3 случайных хобби"><i class="fa-solid fa-dice"></i></div>');
    const hobPen = $('<div class="menu_button" style="padding:5px 9px;" title="Вписать своё хобби"><i class="fa-solid fa-pen"></i></div>');
    const hobTags = $('<div class="nnb-chips-row nnb-travel-chips" style="margin-top:6px;"></div>');
    const allHobbies = [...WORLD_PRESETS.hobbies];

    const renderHobbies = () => {
        cfg.hobbies.forEach(h => { if (!allHobbies.includes(h)) allHobbies.push(h); });
        hobSelect.empty();
        hobSelect.append($('<option value=""></option>').text(`Выбрано хобби: ${cfg.hobbies.length} — нажми, чтобы добавить/убрать…`));
        allHobbies.forEach(h => {
            const active = cfg.hobbies.includes(h);
            hobSelect.append($('<option></option>').val(h).text(`${active ? '✓ ' : '+ '}${h}`));
        });
        hobSelect.val('');

        hobTags.empty();
        cfg.hobbies.forEach(h => {
            const tag = $('<div class="nnb-travel-chip active" style="padding:3px 9px; font-size:0.84em;" title="Нажми, чтобы убрать" tabindex="0"></div>').text(`${h} ✕`);
            tag.on('click', () => {
                if (cfg.hobbies.length > 1) {
                    cfg.hobbies = cfg.hobbies.filter(x => x !== h);
                    renderHobbies();
                } else {
                    toastr.info('Оставь хотя бы одно увлечение или выбери другое из списка', '🎨 Хобби');
                }
            });
            hobTags.append(tag);
        });
    };

    hobSelect.on('change', () => {
        const val = String(hobSelect.val() || '');
        if (!val) return;
        if (cfg.hobbies.includes(val)) {
            if (cfg.hobbies.length > 1) cfg.hobbies = cfg.hobbies.filter(x => x !== val);
        } else {
            cfg.hobbies.push(val);
        }
        renderHobbies();
    });
    hobDice.on('click', () => {
        const count = 2 + (Math.random() < 0.5 ? 1 : 0);
        cfg.hobbies = shuffle(allHobbies).slice(0, count);
        renderHobbies();
    });
    hobPen.on('click', async () => {
        const custom = await askText('Добавить своё хобби или увлечение');
        if (custom && custom.trim()) {
            const val = custom.trim();
            if (!allHobbies.includes(val)) allHobbies.push(val);
            if (!cfg.hobbies.includes(val)) cfg.hobbies.push(val);
            renderHobbies();
        }
    });
    renderHobbies();
    hobRow.append(hobSelect, hobDice, hobPen);
    hobSec.append(hobRow, hobTags);
    el.append(hobSec);

    // 7. Достаток и стартовый кошелёк
    const walletHint = $('<div class="nnb-pop-sub" style="margin-top:3px;"></div>');
    updateWalletPreview = () => {
        const cur = detectCurrencyForPlace(cfg.countryCode, cfg.countryName, cfg.city);
        const bal = startingBalanceForWealth(cfg.wealth, cur);
        walletHint.text(`💰 Стартовый капитал в кошельке: ${bal.toLocaleString('ru-RU')} ${cur} (рассчитан автоматически по стране и достатку)`);
    };
    const wealthSec = buildSelectSection('💎 7. Достаток и стартовый бюджет', WORLD_PRESETS.wealths, () => cfg.wealth, v => { cfg.wealth = v; }, 'Достаток героини', updateWalletPreview);
    wealthSec.append(walletHint);
    renderLocSelects();

    // 8. Домашний питомец
    buildSelectSection('🐾 8. Домашний питомец', WORLD_PRESETS.pets, () => cfg.pet, v => { cfg.pet = v; }, 'Какой питомец живёт дома?');

    // 9. Формат романтики / Кем приходится {{char}}
    const charName = storyNames().char;
    const charModes = WORLD_PRESETS.charModes.map(m => ({ ...m, text: m.label.replace(/\{\{char\}\}/g, charName) }));
    const relSec = $('<div style="margin-top:10px;"></div>');
    relSec.append('<div class="nnb-travel-sec-title" style="margin-bottom:4px;">💞 9. Любовный интерес и роль карточки на старте</div>');
    const relRow = $('<div style="display:flex; gap:6px; align-items:center;"></div>');
    const relSelect = $('<select class="text_pole" style="flex:1; margin:0;"></select>');
    const relPen = $('<div class="menu_button" style="padding:5px 9px;" title="Вписать свой вариант"><i class="fa-solid fa-pen"></i></div>');
    const relHint = $('<div class="nnb-pop-sub" style="margin-top:4px;"></div>');

    const renderRelSelect = () => {
        relSelect.empty();
        charModes.forEach(m => {
            relSelect.append($('<option></option>').val(m.text).text(m.text));
        });
        if (cfg.charRel && !charModes.some(m => m.text === cfg.charRel)) {
            relSelect.append($('<option></option>').val(cfg.charRel).text(cfg.charRel));
        }
        relSelect.val(cfg.charRel);
        relHint.text(cfg.freeWorld
            ? '💡 В режиме «Свободная игра без стартового любовного интереса» переписывать карточку потом НЕ нужно — любого приглянувшегося NPC можно в 1 клик сделать главным фаворитом через ❤️ во вкладке «👥 Герои».'
            : `На старте учитывается связь с ${charName}: ${cfg.charRel}`);
    };
    relSelect.on('change', () => {
        const val = String(relSelect.val() || '');
        cfg.charRel = val;
        const found = charModes.find(m => m.text === val);
        cfg.freeWorld = found ? found.freeWorld : false;
        renderRelSelect();
    });
    relPen.on('click', async () => {
        const custom = await askText(`Кем приходится ${charName} на старте?`, cfg.charRel);
        if (custom && custom.trim()) {
            cfg.charRel = custom.trim();
            cfg.freeWorld = false;
            renderRelSelect();
        }
    });
    renderRelSelect();
    relRow.append(relSelect, relPen);
    relSec.append(relRow, relHint);
    el.append(relSec);

    // Кнопки запуска
    const actRow = $('<div class="nnb-pop-row" style="margin-top:16px; gap:10px;"></div>');
    const createBtn = $('<div class="menu_button nnb-btn-primary" style="flex:1; padding:10px 14px; font-weight:600; text-align:center;"><i class="fa-solid fa-wand-magic-sparkles"></i> Создать мир: 5 локаций + NPC + 5 нарядов, 5 духов и 5 аксессуаров с картинками</div>');
    const saveOnlyProfileBtn = $('<div class="menu_button" title="Сохранить настройки и открыть карточку персонажа"><i class="fa-solid fa-floppy-disk"></i> Только сохранить параметры</div>');

    const applyBaseSettings = (preserveWallet = false) => {
        st.worldProfile = { ...cfg };
        st.direction.time = true;
        st.direction.npcs = true;
        st.direction.wardrobe = true;
        st.direction.livingWorld = true;
        st.direction.shopMode = isShopOwnerJob(cfg.job);
        st.time.date = cfg.date;
        st.time.country = cfg.countryCode;
        st.time.countryName = cfg.countryName;
        st.time.city = cfg.city;
        const cur = detectCurrencyForPlace(cfg.countryCode, cfg.countryName, cfg.city);
        const bal = startingBalanceForWealth(cfg.wealth, cur);
        if (!preserveWallet) st.wallet = { balance: bal, currency: cur };
    };

    saveOnlyProfileBtn.on('click', async () => {
        const preserveWallet = Number.isFinite(st.wallet?.balance);
        applyBaseSettings(preserveWallet);
        closePopupOf(el);
        await commit();
        renderDirection();
        toastr.success(`Параметры сохранены! ${preserveWallet ? 'Кошелёк не изменён' : 'Стартовый кошелёк'}: ${formatMoney(st.wallet.balance, st)}`, '🌍 Создание мира');
        await openCharacterCardPopup();
    });

    createBtn.on('click', async () => {
        applyBaseSettings();
        closePopupOf(el);
        await commit();
        renderDirection();
        await withBusy('🌍 Создаём мир, 5 локаций с крючками, NPC, 5 нарядов, 5 духов и 5 аксессуаров…', async s2 => {
            const raw = await quietGenerate(buildWorldCreationPrompt(s2, cfg));
            s2.lastRaw = String(raw ?? '');
            const counts = applyWorldCreationResult(s2, cfg, raw);
            if (settings().events && s2.time.date) await holidayStep(s2);
            if (wantImages()) {
                await drawWorldStarterVisuals(s2, false);
            }
            const counterNote = counts.counter ? ` · На прилавке: ${counts.counter} тов.` : '';
            toastr.success(
                `Готово! На карте: ${counts.places} лок. · NPC: ${counts.npcs} · В шкафу: ${counts.closet} нарядов · Духи: ${counts.perfumes} · Аксессуары: ${counts.accessories}${counterNote}`,
                '🌍 Мир создан!',
                { timeOut: 10000 }
            );
        });
        renderDirection();
        await openCharacterCardPopup();
    });

    actRow.append(createBtn, saveOnlyProfileBtn);
    el.append(actRow);

    await openPopup(el, true);
}

```

PANEL_HTML: кнопка, исходная строка 20750:

```js
        <div class="menu_button" id="nnb_open_world"><i class="fa-solid fa-earth-americas"></i> Создать мир</div>
```

BOOK_HTML: кнопка, исходная строка 20930:

```js
    <div class="menu_button nnb-book-think" id="nnb_world_now" title="Создание мира и стартового набора"><i class="fa-solid fa-earth-americas"></i></div>
```

renderDirection: приглашение к мастеру, исходная строка 21920:

```js
        if (!st.worldProfile) {
            const promo = $(`
              <div class="nnb-direction" style="border:1px solid color-mix(in srgb, var(--SmartThemeQuoteColor, #8b78c4) 40%, transparent); border-radius:10px; padding:10px; margin-bottom:10px;">
                <b>Быстрый старт и конструктор мира</b>
                <small>Можно создать стартовый мир с нуля (5 локаций, NPC, 5 нарядов, 5 духов и 5 аксессуаров) или пользоваться карточкой героини и гардеробом ниже прямо в уже идущей ролевой!</small>
                <div class="nnb-buttons" style="margin-top:6px;">
                  <div class="menu_button nnb-btn-primary" id="nnb_create_world_btn"><i class="fa-solid fa-earth-americas"></i> Открыть конструктор мира</div>
                </div>
              </div>`);
            promo.find('#nnb_create_world_btn').on('click', () => { closeBook(); openWorldCreator(true); });
            worldHost.append(promo);
        }
```

openMoreActionsPopup: сохранить карточку, исходная строка 26046:

```js
['fa-earth-americas', 'Мир и карточка героини', () => openWorldOverviewOrCreator()]
```

Обработчики кнопок, исходная строка 26495:

```js
    $('#nnb_world_now, #nnb_create_world_btn, #nnb_open_world').on('click', () => { closeBook(); openWorldOverviewOrCreator(); });
```

## 5. Характер в быту, границы и тонус

Для восстановления верните фрагменты в указанные места; заменённые части верните вместо новых.

Настроение дня перед friendshipTierLabel, исходная строка 1956:

```js
const DAILY_MOOD_OPTIONS = {
    off: {
        id: 'off',
        short: '',
        label: '⏸ Выключено (естественная реакция по ситуации без навязанного тонуса)',
        desc: '',
    },
    warm: {
        id: 'warm',
        short: '☀️ В хорошем духе',
        label: '☀️ В хорошем духе (тёплый и расположенный)',
        desc: 'в хорошем расположении духа, открыт к теплу и общению, но сохраняет свой характер и собственное мнение',
    },
    edgy: {
        id: 'edgy',
        short: '⚡ На взводе',
        label: '⚡ На взводе / устал (легко вспыхивает из-за мелочей)',
        desc: 'сегодня уставший, немного на взводе и колючий: легко цепляется к бытовым мелочам, бурчит, отвечает резче обычного и не сглаживает углы за один пост',
    },
    jealous: {
        id: 'jealous',
        short: '👀 Ревнивый',
        label: '👀 Ревнивый и собственнический (ищет подвох и чужие взгляды)',
        desc: 'сегодня обострённо собственнический и подозрительный: ревниво замечает любое чужое внимание к {{user}}, её улыбки другим или недомолвки, легко вспыхивает ревностью и требует её внимания себе',
    },
    stubborn: {
        id: 'stubborn',
        short: '🪨 Упрямый',
        label: '🪨 Упрямый и спорщицкий (стоит на своём из принципа)',
        desc: 'сегодня в упрямом, заводном и спорщицком настроении: подкалывает, спорит из принципа по бытовым пустякам и ни за что не соглашается уступить первым',
    },
    sulky: {
        id: 'sulky',
        short: '🌧 Задетый',
        label: '🌧 Задетый / недопонимание (держит прохладцу и ждёт шага)',
        desc: 'чувствует себя немного задетым или неправильно понятым из-за недавней мелочи или двусмысленности: держит горделивую дистанцию и ждёт, пока {{user}} сама сделает шаг навстречу',
    },
};

function parseDailyMoodValue(val) {
    const v = String(val || '').toLowerCase().trim();
    if (!v) return '';
    if (/^(выкл|off|нет|none|-)$/i.test(v)) return 'off';
    if (DAILY_MOOD_OPTIONS[v]) return v;
    if (/взвод|устал|раздраж|колюч|нервн|резк/.test(v)) return 'edgy';
    if (/ревн|собствен|подозр/.test(v)) return 'jealous';
    if (/упрям|спор|принцип|вредн/.test(v)) return 'stubborn';
    if (/задет|обид|недопоним|прохлад|дуется|хмур/.test(v)) return 'sulky';
    if (/тепл|тёпл|хорош|споко|располож|добр/.test(v)) return 'warm';
    return '';
}

```

ensureNpcScales: turnOns, исходная строка 2090:

```js
    if (typeof n.turnOns !== 'string') n.turnOns = '';
```

ensureNpcScales: turnOffs, исходная строка 2091:

```js
    if (typeof n.turnOffs !== 'string') n.turnOffs = '';
```

ensureNpcScales: petPeeves, исходная строка 2093:

```js
    if (typeof n.petPeeves !== 'string') n.petPeeves = '';
```

ensureNpcScales: jealousyTriggers, исходная строка 2094:

```js
    if (typeof n.jealousyTriggers !== 'string') n.jealousyTriggers = '';
```

ensureNpcScales: dailyMood, исходная строка 2095:

```js
    if (!n.dailyMood || !DAILY_MOOD_OPTIONS[n.dailyMood]) n.dailyMood = 'off';
```

NNB_MC_LIVE_KEYS, исходная строка 2203:

```js
new Set(['status', 'spark', 'dailyMood'])
```

nnbMergeNpcIntoMainCard, исходная строка 2227:

```js
k === 'spark' ? Number(mc.spark) > 0 : k === 'dailyMood' ? (mc.dailyMood && mc.dailyMood !== 'off') : !empty(mc[k])
```

formatNpcScaleSummary для чата, исходная строка 2287:

```js
        const moodObj = isRomanticTarget(n) && n.dailyMood && n.dailyMood !== 'off' ? DAILY_MOOD_OPTIONS[n.dailyMood] : null;
```

formatNpcScaleSummary: промпт, исходная строка 2288:

```js
${rel}.${moodObj?.label ? ` Mood: ${nnbTierWords(moodObj.label)}.` : ''}
```

formatNpcScaleSummary для размышления, исходная строка 2294:

```js
    const moodObj = (n.dailyMood && n.dailyMood !== 'off') ? DAILY_MOOD_OPTIONS[n.dailyMood] : null;
    if (moodObj && moodObj.label) parts.push(`Тонус: ${moodObj.label}.`);
```

formatNpcs, исходная строка 2303:

```js
 || mc.turnOns
```

parseAndApply: KEYS, исходная строка 4381:

```js
                        const km = p.match(/^(цепляет|ключи|нравится|turnons?)\s*[=:]\s*(.+)$/i);
                        if (km && (!n.turnOns || n._allowOverwriteKeys)) { n.turnOns = km[2].trim().replace(/\]$/, ''); return; }
                        const om = p.match(/^(охлаждает|отталкивает|стоп|turnoffs?)\s*[=:]\s*(.+)$/i);
                        if (om && (!n.turnOffs || n._allowOverwriteKeys)) { n.turnOffs = om[2].trim().replace(/\]$/, ''); return; }
                        const pm = p.match(/^(заноза|упрямство|пунктик|раздражает|быт|petpeeves?)\s*[=:]\s*(.+)$/i);
                        if (pm && (!n.petPeeves || n._allowOverwriteKeys)) { n.petPeeves = pm[2].trim().replace(/\]$/, ''); return; }
                        const jm = p.match(/^(ревность|собственничество|ревнует|jealousy)\s*[=:]\s*(.+)$/i);
                        if (jm && (!n.jealousyTriggers || n._allowOverwriteKeys)) { n.jealousyTriggers = jm[2].trim().replace(/\]$/, ''); return; }
                        const mm = p.match(/^(тонус|настроение|нога|mood)\s*[=:]\s*(.+)$/i);
                        if (mm) {
                            if (n.dailyMood !== 'off') {
                                const parsedMood = parseDailyMoodValue(mm[2]);
                                if (parsedMood) n.dailyMood = parsedMood;
                            }
                            return;
                        }
```

Обработка тегов: комментарий, исходная строка 18239:

```js
    // 1c. Process real-time SPARK / bodily state, status & dailyMood tag (<!--SPARK: 85 | статус | тонус-->)
```

Обработка тегов: настроение, исходная строка 18244:

```js
    let lastSparkMood = '';
```

Обработка тегов: третье поле, исходная строка 18248:

```js
        if (sparkMatch[3]) {
            const cleanedMood = sparkMatch[3].replace(/^(?:тонус|настроение|mood)\s*[:=]\s*/i, '').trim();
            const pm = parseDailyMoodValue(cleanedMood);
            if (pm) lastSparkMood = pm;
        }
```

Обработка тегов: сохранение настроения, исходная строка 18261:

```js
            if (lastSparkMood && mc.dailyMood !== 'off') mc.dailyMood = lastSparkMood;
```

Промпт событий окружения, исходная строка 19224:

```js
${mc.petPeeves ? ` | Everyday pet peeve: ${mc.petPeeves}` : ''}${mc.jealousyTriggers ? ` | Jealousy triggers: ${mc.jealousyTriggers}` : ''}
```

Выбор полей героя для экспорта, исходная строка 21404:

```js
, ['turnOns', 'заводит']
```

Промпт карточки: правила, исходная строка 22175:

```js
— In the fields «заноза», «ревность», «цепляет», «охлаждает», «мечта», «страх», «любит», «не_любит» write ONLY GENERAL, PERMANENT traits of the character AS A WHOLE!
— It is STRICTLY FORBIDDEN to put one-off situations, items of clothing or specific names from the latest posts into «заноза» or «ревность» (e.g. do NOT write «требует отдать кардиган» or «переписка с Этель вечером» — phrase general tendencies of character instead).
```

Промпт карточки: KEYS, исходная строка 22189:

```js
цепляет=general behaviour and caresses that hook them | охлаждает=general turn-offs of character | заноза=what they usually get stubborn or grumble about BY CHARACTER (no one-off trivia from the last post!) | ревность=what makes them jealous BY CHARACTER (no specific chats/names from the last post!) | 
```

Флаг заполнения карточки, исходная строка 22196:

```js
            n._allowOverwriteKeys = cardMode !== 'append';
```

Очистка флага, исходная строка 22200:

```js
            delete n._allowOverwriteKeys;
```

Карточка героя: ключи, границы и тонус, исходная строка 22743:

```js
            const autoFitKeyArea = elArea => {
                try {
                    elArea.style.height = 'auto';
                    elArea.style.height = Math.max(44, elArea.scrollHeight + 2) + 'px';
                } catch (e) { /* ignore */ }
            };
            const keysGrid = $('<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr)); gap:10px; margin-top:8px;"></div>');
            const onCol = $('<div style="display:flex; flex-direction:column;"><div style="font-size:0.82em; font-weight:600; opacity:0.9; margin-bottom:3px;">Ключи (что его цепляет, влюбляет и заводит):</div></div>');
            const onInp = $('<textarea class="text_pole" rows="2" style="width:100%; margin:0; resize:vertical; line-height:1.38; white-space:pre-wrap;" placeholder="Нажми «Заполнить по чату» вверху или впиши своё…"></textarea>').val(n.turnOns || '');
            onInp.on('input', function () { autoFitKeyArea(this); });
            onInp.on('change', async function () {
                n.turnOns = String($(this).val() || '').trim();
                await commit();
            });
            setTimeout(() => autoFitKeyArea(onInp[0]), 20);
            onCol.append(onInp);

            const offCol = $('<div style="display:flex; flex-direction:column;"><div style="font-size:0.82em; font-weight:600; opacity:0.9; margin-bottom:3px;">Стоп-факторы (что охлаждает и отталкивает):</div></div>');
            const offInp = $('<textarea class="text_pole" rows="2" style="width:100%; margin:0; resize:vertical; line-height:1.38; white-space:pre-wrap;" placeholder="Нажми «Заполнить по чату» вверху или впиши своё…"></textarea>').val(n.turnOffs || '');
            offInp.on('input', function () { autoFitKeyArea(this); });
            offInp.on('change', async function () {
                n.turnOffs = String($(this).val() || '').trim();
                await commit();
            });
            setTimeout(() => autoFitKeyArea(offInp[0]), 20);
            offCol.append(offInp);
            keysGrid.append(onCol, offCol);
            scalesBox.append(keysGrid);

            // 🎭 Тонус («С какой ноги встал» — по умолч. Выключено) + Бытовая заноза и Личные границы
            const spiceBox = $('<div style="margin-top:10px; padding-top:8px; border-top:1px dashed color-mix(in srgb, var(--SmartThemeBorderColor) 60%, transparent);"></div>');
            spiceBox.append('<div style="font-weight:700; font-size:0.88em; margin-bottom:6px;">🌶 Характер в быту, границы и тонус (по желанию)</div>');

            const moodRow = $('<div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap; margin-bottom:8px;"></div>');
            moodRow.append('<div style="font-size:0.82em; opacity:0.85;">🎭 Настроение дня (тонус в сцене):</div>');
            const moodSel = $('<select class="text_pole" style="flex:1; min-width:210px; margin:0;"></select>');
            Object.values(DAILY_MOOD_OPTIONS).forEach(o => moodSel.append($('<option></option>').val(o.id).text(o.label)));
            moodSel.val(n.dailyMood || 'off').on('change', async function () {
                n.dailyMood = String($(this).val() || 'off');
                await commit();
                renderModalContent();
            });
            const moodOffBtn = $('<div class="menu_button" style="width:auto; padding:4px 9px; font-size:0.82em;" title="Отключить настроение дня и очистить триггеры ревности"><i class="fa-solid fa-ban"></i> Отключить тонус и ревность</div>').on('click', async () => {
                n.dailyMood = 'off';
                n.jealousyTriggers = '';
                await commit();
                renderModalContent();
                toastr.info('Настроение дня выключено, а триггеры ревности очищены!', '🎭 Карточка героя');
            });
            moodRow.append(moodSel, moodOffBtn);
            spiceBox.append(moodRow);

            const peevesGrid = $('<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr)); gap:10px;"></div>');
            const peeveCol = $('<div style="display:flex; flex-direction:column;"><div style="font-size:0.82em; font-weight:600; opacity:0.9; margin-bottom:3px;">💢 Бытовая заноза (в чём упрямится и спорит в быту):</div></div>');
            const peeveInp = $('<textarea class="text_pole" rows="2" style="width:100%; margin:0; resize:vertical; line-height:1.38; white-space:pre-wrap;" placeholder="Оставь пустым или укажи бытовую привычку…"></textarea>').val(n.petPeeves || '');
            peeveInp.on('input', function () { autoFitKeyArea(this); });
            peeveInp.on('change', async function () {
                n.petPeeves = String($(this).val() || '').trim();
                await commit();
            });
            setTimeout(() => autoFitKeyArea(peeveInp[0]), 20);
            peeveCol.append(peeveInp);

            const jealCol = $('<div style="display:flex; flex-direction:column;"><div style="font-size:0.82em; font-weight:600; opacity:0.9; margin-bottom:3px;">👀 Личные границы / ревность (оставь пустым, чтобы не ревновал):</div></div>');
            const jealInp = $('<textarea class="text_pole" rows="2" style="width:100%; margin:0; resize:vertical; line-height:1.38; white-space:pre-wrap;" placeholder="Оставь пустым, чтобы персонаж не ревновал к друзьям и знакомым…"></textarea>').val(n.jealousyTriggers || '');
            jealInp.on('input', function () { autoFitKeyArea(this); });
            jealInp.on('change', async function () {
                n.jealousyTriggers = String($(this).val() || '').trim();
                await commit();
            });
            setTimeout(() => autoFitKeyArea(jealInp[0]), 20);
            jealCol.append(jealInp);

            peevesGrid.append(peeveCol, jealCol);
            spiceBox.append(peevesGrid);
            scalesBox.append(spiceBox);
```

Экспорт героя: turnOns, исходная строка 23009:

```js
        turnOns: n.turnOns || '',
```

Импорт героя: turnOns, исходная строка 23152:

```js
                    target.turnOns = src.turnOns || '';
```

Экспорт героя: turnOffs, исходная строка 23010:

```js
        turnOffs: n.turnOffs || '',
```

Импорт героя: turnOffs, исходная строка 23153:

```js
                    target.turnOffs = src.turnOffs || '';
```

Экспорт героя: petPeeves, исходная строка 23011:

```js
        petPeeves: n.petPeeves || '',
```

Импорт героя: petPeeves, исходная строка 23154:

```js
                    target.petPeeves = src.petPeeves || '';
```

Экспорт героя: jealousyTriggers, исходная строка 23012:

```js
        jealousyTriggers: n.jealousyTriggers || '',
```

Импорт героя: jealousyTriggers, исходная строка 23155:

```js
                    target.jealousyTriggers = src.jealousyTriggers || '';
```

Экспорт героя: dailyMood, исходная строка 23016:

```js
        dailyMood: n.dailyMood || 'off',
```

Импорт героя: dailyMood, исходная строка 23159:

```js
                    target.dailyMood = src.dailyMood || 'off';
```

Список героев: значок настроения, исходная строка 23809:

```js
        const moodBadge = isRomanticTarget(n) && n.dailyMood && DAILY_MOOD_OPTIONS[n.dailyMood]
            ? DAILY_MOOD_OPTIONS[n.dailyMood].short
            : '';
```

Список героев: строка шкал, исходная строка 23816:

```js
            moodBadge,
```

## 6. Подарки

Для восстановления верните фрагменты на указанные места; заменённые строки верните вместо новых.

Функции передачи подарков перед toggleItemOnCounter, исходная строка 17318:

```js
async function giftItemToNpc(x, npcName) {
    const st = store();
    if (!st) return;
    x.giftedTo = npcName.trim();
    x.giftedAt = ctx().chat.length;
    st.wardrobe.equipped = (st.wardrobe.equipped || []).filter(id => id !== x.id);
    await commit();
    const names = storyNames();
    const text = `${FF_MARKER} ${names.user} gives «${x.title}» to ${x.giftedTo}. It is a gift (${x.origin || x.desc || 'a special thing'}). Describe the reaction of ${x.giftedTo} in character and how this gesture affects their relationship.]`;
    setSceneAdvancePrompt(text);
    toastr.success(`🎁 «${escapeHtml(x.title)}» теперь у ${escapeHtml(x.giftedTo)}`, 'Подарок', { escapeHtml: false, timeOut: 5000 });
    const send = $('#send_but');
    if (send.length) send.trigger('click');
    else if (typeof ctx().generate === 'function') ctx().generate('normal');
}

async function promptGiftItem(x) {
    const st = store();
    if (!st) return;
    const npcs = (st.npcs || []).map(n => n.name);
    let target = '';
    if (npcs.length) {
        target = await askText(`Кому подарить «${x.title}»? Персонажи: ${npcs.join(', ')}`);
    } else {
        target = await askText(`Кому подарить «${x.title}»? Назови имя персонажа`);
    }
    if (!target || !target.trim()) return;
    await giftItemToNpc(x, target.trim());
}

```

toggleItemOnCounter: удаление отметок, исходная строка 17356:

```js
        delete x.giftedTo;
        delete x.giftedAt;
```

showFind: подпись, исходная строка 17435:

```js
        x.giftedTo ? `🎁 у ${x.giftedTo}` : isEquipped ? '🎒 с собой' : '',
```

showFind: возврат подарка, исходная строка 17499:

```js
    } else if (x.giftedTo) {
        const reclaimBtn = $(`<div class="menu_button"><i class="fa-solid fa-rotate-left"></i> Вернуть в шкатулку</div>`);
        reclaimBtn.on('click', async () => {
            closePopupOf(el);
            delete x.giftedTo;
            delete x.giftedAt;
            await commit();
            toastr.info(`«${escapeHtml(x.title)}» возвращён в шкатулку`, 'Шкатулка', { escapeHtml: false });
        });
        acts.append(reclaimBtn);
```

showFind: кнопка подарка, исходная строка 17519:

```js
        const giftBtn = $('<div class="menu_button"><i class="fa-solid fa-gift"></i> Подарить…</div>');
        giftBtn.on('click', async () => {
            closePopupOf(el);
            await promptGiftItem(x);
        });
```

showFind: действия, исходная строка 17531:

```js
acts.append(eqBtn, giftBtn, applyBtn)
```

renderBox: метка подарка, исходная строка 17769:

```js
        } else if (x.giftedTo) {
            row.find('.nnb-meta, .nnb-npc-status').prepend(`<span class="nnb-item-badge nnb-badge-gifted">🎁 у ${escapeHtml(x.giftedTo)}</span> `);
```

Карточка героя: комментарий, исходная строка 22945:

```js
    // 3. Связи и подарки
```

Карточка героя: список подарков, исходная строка 22947:

```js
        const gifts = (st.wardrobe?.box || []).filter(x => x.giftedTo && matchesCharacterName(x.giftedTo, n.name));
```

Карточка героя: заголовок, исходная строка 22949:

```js
Связи и подарки</div>
```

Карточка героя: список, исходная строка 22950:

```js
        if (gifts.length) {
            relBox.append($('<div class="nnb-npc-status nnb-gift-chips" style="margin-bottom:6px;"></div>').text('Подарки от тебя: ' + gifts.map(g => `«${g.title}»`).join(', ')));
        }
```

Строка героя: подарки, исходная строка 23827:

```js
        const gifts = (st.wardrobe?.box || []).filter(x => x.giftedTo && matchesCharacterName(x.giftedTo, n.name));
        const giftStr = gifts.length ? `🎁 ${gifts.map(g => g.title).join(', ')}` : '';
```

Строка героя: форматирование, исходная строка 23833:

```js
            giftStr,
```

Промпт штрихов, исходная строка 5759:

```js
 a gift worn in front of the giver will surely be noticed.
```

Меню гачи: подсказка подарка, исходная строка 15939:

```js
        '🎁 Подарок для персонажа',
```

## 7. Штрихи к образу

Для восстановления условий вкладки замените изменённые выражения исходными:

boxOn, исходная строка 17274:

```js
return accentsOn(st) || gachaOn(st);
```

BOOK_TABS, элемент box, исходная строка 20916:

```js
need: d => d.gacha || (d.wardrobe && !!settings().accents)
```

Настройки по умолчанию, исходная строка 1438:

```js
    accents: true,
```

Галочка настроек, исходная строка 20757:

```js
      <label class="checkbox_label"><input type="checkbox" id="nnb_accents"> Штрихи к образу и шкатулка</label>
```

Привязка настройки, исходная строка 26151:

```js
    bind('nnb_accents', 'accents', 'checkbox');
```

buildWardrobeSection: совместимость autoBoxItems, исходная строка 5433:

```js
st.direction?.wardrobe || st.direction?.gacha || accentsOn(st)
```

Перед boxList, исходная строка 5411:

```js
function accentsOn(st) {
    return !!settings().accents && !!st?.direction?.wardrobe;
}
```

wardrobePrompt, исходная строка 5729:

```js
    const accents = accentsOn(st);
```

wardrobePrompt: тренды, исходная строка 5751:

```js
 and at least 1 finishing touch (ACCENT)
```

wardrobePrompt: запрос штрихов, исходная строка около 5755 (фрагмент ранее менялся при удалении подарков):

```js
    if (accents) {
        lines.push(`Also suggest 4 finishing touches — perfume, make-up, an accessory (jewellery, handbag, watch, scarf, hairpin etc.) and a small thing in the handbag. ${wearableBox(st).length ? `An item from the keepsake box of ${names.user}: ${boxList(st)} may be used — especially if it fits.` : ''}
— Perfume works in the scene and through memory: the scent is noticed up close, it reminds of something, it may become tied to this evening.
— Make-up — how ${names.user} looks in the face: bold lipstick, light glitter, eyeliner, «almost no make-up». It changes how people look at her in this scene.
— An accessory is a detail that catches the eye and the conversation;
— A small thing in the handbag is something to take out mid-scene: candies, an old ticket, a notebook, a plaster, a photo, a key. It is a plot hook: somewhere it comes in handy, falls out or raises a question.
The touches have hidden consequences too, different in meaning.`);
    }
```

wardrobePrompt: формат штрихов, исходная строка 5777:

```js
    if (accents) {
        lines.push(images ? 'Then three lines per touch:' : 'Then two lines per touch:');
        lines.push('ACCENT: духи|макияж|аксессуар|мелочь | name | description in one sentence');
        if (images) lines.push('EN: the same item briefly in English for the artist: for perfume — the bottle (perfume bottle); for make-up — the make-up on the persona\'s face in close-up (e.g.: close-up beauty portrait of face, natural nose and facial proportions, wearing soft warm eyeshadow and wine-tinted lips, glasses); for an accessory — the jewellery or object; for the small thing — a small item');
        lines.push('EFFECT: consequences — who reacts how; for the small thing — when and how it will surface in the scene');
    }
```

parseLooks, исходная строка 14714:

```js
    const accents = [];
```

parseLooks: игнорирование старого ответа, исходная строка 14740:

```js
        m = line.match(/^ACCENT\s*\d*\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const parts = m[1].split('|').map(x => x.trim());
            const kind = accentKind(parts[0]);
            const title = (parts.length >= 3 ? parts[1] : parts[0]).replace(/^[«"]|[»"]$/g, '');
            const desc = parts.length >= 3 ? parts.slice(2).join(' | ') : (parts[1] || '');
            last = { kind, title, desc: desc.replace(/\]$/, ''), effects: '' };
            if (title) accents.push(last);
            continue;
        }
```

parseLooks: результат, исходная строка 14755:

```js
    out.accents = accents;
```

generateOutfits, исходная строка 14781:

```js
, accents: looks.accents || []
```

wearFromCloset, исходная строка 14797:

```js
    const prevAccents = getActiveAccents(st);
```

wearFromCloset: поля, исходная строка 14812:

```js
        accents: [],
        selectedAccents: prevAccents,
        accent: prevAccents[0] || null,
```

wearFromCloset: выбор штрихов, исходная строка 14821:

```js
    if (!skipAccentPrompt && accentsOn(st) && wearableBox(st).length && !prevAccents.length) {
        presentAccents();
        return;
    }
```

chooseOutfit: выбор штрихов, исходная строка 15362:

```js
    if (accentsOn(st) && ((a.accents || []).length || wearableBox(st).length)) {
        presentAccents();
        return;
    }
```

drawingKind, исходная строка 6844:

```js
looks: false, accents: false, gacha: false
```

drawWaitersOf, исходная строка 6845:

```js
looks: new Set(), accents: new Set(), gacha: new Set()
```

PIC_FIELDS, исходная строка 6846:

```js
looks: ['image', 'imageFailed'], accents: ['accentImage', 'accentImageFailed'], gacha: ['image', 'imageFailed']
```

ensurePicture: штрихи NovelAI, исходная строка 7081:

```js
        } else if (isNai && kind === 'accents') {
            const items = (a.accents || []).slice(0, 4);
            const singleUrls = [];
            for (let i = 0; i < items.length; i++) {
                const ac = items[i];
                setStatus(`🎨 NovelAI рисует штрих ${i + 1} из ${items.length} («${ac.title}»)…`);
                const singlePrompt = buildSingleAccentPromptForNai(who, ac);
                const isMakeup = ac.kind === 'makeup' || /макияж|makeup|lipstick|тени|помад/i.test(ac.kind || ac.title);
                const singleUrl = await drawViaNovelAi(singlePrompt, isMakeup ? 'portrait' : 'square', isMakeup ? { extraNeg: 'blush, blushing, nose blush, full-face blush, heavy blush, embarrassed, shy, flustered, timid' } : null);
                if (singleUrl) {
                    ac.image = singleUrl;
                    ac.imageLayout = { rows: 1, cols: 1 };
                    ac.crop = { x: 0, y: 0, w: 1, h: 1 };
                    ac.isSingleImage = true;
                    singleUrls.push(singleUrl);
                } else {
                    singleUrls.push('');
                }
            }
            a.individualAccentImages = singleUrls;
            url = singleUrls.find(Boolean) || '';
            if (!url) throw new Error('NovelAI не вернул картинки штрихов');
            a[field] = url;
            a[field + 'Layout'] = { rows: 1, cols: 1 };
            a[failField] = false;
            await ctx().saveMetadata();
```

ensurePicture: состояние, исходная строка 7031:

```js
kind === 'looks' || kind === 'gacha' ? a?.status === 'choosing' : (a && (a.status === 'choosing' || (a.status === 'worn' && !a.accent)) && (a.accents || []).length)
```

ensurePicture: референс, исходная строка 7147:

```js
(kind === 'looks' || kind === 'accents') && settings().imageRef
```

ensurePicture: раскладка, исходная строка 7156:

```js
kind === 'looks' ? looksLayout(Math.min(a.options.length, 5)) : kind === 'accents' ? accentsLayout((a.accents || []).length) : { rows: 1, cols: Math.min(a.options.length, 3) }
```

ensurePicture: ориентация, исходная строка 7157:

```js
(kind === 'looks' || kind === 'accents') && layout.rows === 2
```

ensurePicture: промпт, исходная строка 7160:

```js
kind === 'looks' ? sheetPrompt(a, layout) : kind === 'gacha' ? gachaPicPrompt(a) : accentsPrompt(a, layout)
```

ensurePicture: автозапуск, исходная строка 7183:

```js
    // штрихи рисуем следом за образами, пока игрок выбирает наряд
    if (kind === 'looks' && url && accentsOn(st) && (a.accents || []).length && !a.accentImage && !a.accentImageFailed) ensurePicture('accents', false);
```

presentWaiting, исходная строка 14403:

```js
looks: null, accents: null, gacha: null
```

openWhenReady, исходная строка 14407:

```js
wantImages() && a && (kind !== 'accents' || (a.accents || []).length)
```

openWhenReady: текст, исходная строка 14410:

```js
accents: 'Рисую штрихи… Окно откроется само.', 
```

presentAccents, исходная строка 14419:

```js
const presentAccents = () => openWhenReady('accents', showAccentPopup);
```

visualPicker: раскладка, исходная строка 14577:

```js
(kind === 'accents' ? accentsLayout(n) : { rows: 1, cols: n })
```

visualPicker: изображения, исходная строка 14641:

```js
kind === 'gacha' ? a.individualGachaImages : kind === 'accents' ? a.individualAccentImages : a.individualImages
```

renderActiveWornBanner, исходная строка 15109:

```js
    const acList = getActiveAccents(st);
```

renderActiveWornBanner: картинки, исходная строка 15119:

```js
    acList.forEach(ac => {
        const boxMatch = personalBoxItems(st).find(x => x.title.toLowerCase() === ac.title.toLowerCase());
        const imgObj = ac.image ? ac : boxMatch;
        if (imgObj?.image) {
            const fth = findThumb(imgObj, '62px').attr('title', `${ac.title} (нажми, чтобы открыть картинку)`);
            fth.css('cursor', 'pointer').on('click', () => nnbOpenImageFull(imgObj.image));
            visualsRow.append(fth);
        }
    });
```

renderActiveWornBanner: подпись, исходная строка 15133:

```js
    if (acList.length) {
        const acStr = acList.map(ac => `${(ACCENT_KINDS[ac.kind] || ACCENT_KINDS.accessory).icon} ${ac.title}${ac.desc ? ` (${ac.desc})` : ''}`).join('  ·  ');
        body.append($('<div class="nnb-npc-status" style="margin-top:4px; color:var(--SmartThemeQuoteColor, #e0c068);"></div>').text(`Штрихи образа: ${acStr}`));
    }
```

renderActiveWornBanner: кнопка, исходная строка 15146:

```js
    if (Array.isArray(a.accents) && a.accents.length > 0) {
        curBtns.append($('<div class="menu_button" style="padding:3px 9px; font-size:0.85em;" title="Открыть выбор сгенерированных штрихов к этому образу"><i class="fa-solid fa-wand-magic-sparkles"></i> К новым штрихам</div>').on('click', async () => {
            closeBook();
            await showAccentPopup();
        }));
    }
```

openClosetPopup: контейнер, исходная строка 15178:

```js
    const accentsHost = $('<div></div>');
```

openClosetPopup: обновление, исходная строка 15185:

```js
        accentsHost.empty().append(renderReadyAccentsBlock(st, refreshAll));
```

openClosetPopup: содержимое, исходная строка 15265:

```js
el.append(catRow, listWrap, accentsHost);
```

renderWardrobe, исходная строка 17936:

```js
    // Готовые штрихи: Духи и Аксессуары с картинками прямо во вкладке Гардероба
    det.append(renderReadyAccentsBlock(st, () => renderPanel()));
```

buildCharacterAndWardrobeView, исходная строка 20320:

```js
    // 4. Готовые штрихи: духи и аксессуары
    wrap.append(renderReadyAccentsBlock(st, refreshSelf));
```

drawBoxItemsSheetBatch: старые выбранные штрихи, исходная строка 14932:

```js
        (st.wardrobe?.active?.selectedAccents || []).forEach(ac => {
            if (ac.title.toLowerCase() === x.title.toLowerCase()) {
                ac.image = url;
                ac.crop = x.crop;
                ac.imageLayout = x.imageLayout;
                ac.isSingleImage = !!x.isSingleImage;
            }
        });
```

drawWorldStarterVisuals: отдельные штрихи, исходная строка 14960:

```js
    const perfumesNeed = personalBoxItems(st).filter(x => x.kind === 'perfume' && (forceAll || !x.image)).slice(0, 5);
    if (perfumesNeed.length) {
        setStatus('🌸 Рисуем 5 флаконов духов…');
        try {
            if (await drawBoxItemsSheetBatch(st, perfumesNeed, 'perfume')) anyDrawn = true;
        } catch (e) {
            console.warn('[npc_notebook] perfumes sheet draw error:', e);
            toastr.warning(`Духи нарисовать не вышло: ${escapeHtml(e?.message || e)}`, '🌸 Духи', { escapeHtml: false });
        }
    }
    const accNeed = personalBoxItems(st).filter(x => x.kind !== 'perfume' && (forceAll || !x.image)).slice(0, 5);
    if (accNeed.length) {
        setStatus('💍 Рисуем 5 аксессуаров…');
        try {
            if (await drawBoxItemsSheetBatch(st, accNeed, 'accessory')) anyDrawn = true;
        } catch (e) {
            console.warn('[npc_notebook] accessories sheet draw error:', e);
            toastr.warning(`Аксессуары нарисовать не вышло: ${escapeHtml(e?.message || e)}`, '💍 Аксессуары', { escapeHtml: false });
        }
    }
```

buildCharacterAndWardrobeView: счётчик рисунков, исходная строка 20298:

```js
 + personalBoxItems(st).filter(x => !x.image).length
```

wardrobeInjection: выбранные штрихи, исходная строка 5516:

```js
        const acList = Array.isArray(a.selectedAccents) && a.selectedAccents.length ? a.selectedAccents : (a.accent ? [a.accent] : []);
```

wardrobeInjection: вставка штрихов, исходная строка 5523:

```js
                acList.forEach(ac => {
                    const k = ACCENT_KINDS[ac.kind] || ACCENT_KINDS.accessory;
                    text += `\nFinishing touch (${k.name}): «${ac.title}»${ac.desc ? ` — ${String(ac.desc).replace(/[.\s]+$/, '')}` : ''}${ac.origin ? ` (${ac.origin})` : ''}.`;
                    if (ac.effects) text += ` Hidden consequences: ${ac.effects}.`;
                    if (ac.kind === 'perfume') text += ' The scent can only be noticed up close.';
                });
```

wardrobeInjection: описание штрихов, исходная строка 5533:

```js
            const acDescs = acList.map(ac => String(ac.desc || ac.title || '').replace(/[.\s]+$/, '')).filter(Boolean).join('; ');
```

wardrobeInjection: постоянная вставка, исходная строка 5534:

```js
${acDescs ? `; details: ${acDescs}` : ''}
```

buildWardrobeSection: штрих, исходная строка 5426:

```js
${w.active.accent ? ` + ${w.active.accent.title}` : ''}
```

nnbAutoRetireStaleOutfit, исходная строка 5493:

```js
        others: [], accent: a.accent ? { kind: a.accent.kind, title: a.accent.title, effects: a.accent.effects || '', origin: a.accent.origin || '' } : null,
        otherAccents: [], image:
```

revealPrompt, исходная строка 16268:

```js
        a.accent ? `Finishing touch: ${a.accent.title}${a.accent.effects ? ` (intended: ${a.accent.effects})` : ''}.` : '',
```

revealOutfit: итог штрихов, исходная строка 16294:

```js
        accent: a.accent ? { kind: a.accent.kind, title: a.accent.title, effects: a.accent.effects || '', origin: a.accent.origin || '' } : null,
        otherAccents: (a.accents || []).filter(x => !a.accent || x.title !== a.accent.title).map(x => ({ kind: x.kind, title: x.title, effects: x.effects })),
```

revealOutfit: талисман из штриха, исходная строка 16299:

```js
    if (a.accent?.kind === 'stone') {
        st.wardrobe.aura = { title: a.accent.title, desc: a.accent.desc || '', effects: a.accent.effects || '', until: st.time.date ? addDays(st.time.date, 3) : '', untilMsg: (ctx().chat?.length ?? 0) + 40 };
    }
```

Промпт рисования сцены, исходная строка 9621:

```js
${a.accent ? `; ${a.accent.title}` : ''}
```

Хранение старых картинок штрихов, исходная строка 13435:

```js
            await offloadField(wa, 'accentImage');
```

Хранение старых картинок объектов, исходная строка 13438:

```js
            for (const ac of (wa.accents || [])) await offloadField(ac, 'image');
            for (const sac of (wa.selectedAccents || [])) await offloadField(sac, 'image');
```

Хранение старых картинок набора, исходная строка 13441:

```js
            await offloadArray(wa.individualAccentImages);
```

Функция getActiveAccents, исходная строка 5618:

```js
function getActiveAccents(st) {
    const a = st?.wardrobe?.active;
    if (!a || a.status !== 'worn') return [];
    if (Array.isArray(a.selectedAccents) && a.selectedAccents.length) return a.selectedAccents;
    return a.accent ? [a.accent] : [];
}
```

Функция toggleClosetAccent, исходная строка 5625:

```js
async function toggleClosetAccent(st, boxItem) {
    if (!st || !boxItem) return;
    if (!st.wardrobe.active || st.wardrobe.active.status !== 'worn') {
        const first = (st.wardrobe.closet || [])[0] || {
            title: 'Повседневный образ',
            desc: 'Обычная повседневная одежда по сезону',
            category: 'Повседневный',
        };
        st.wardrobe.active = {
            occasion: first.category || 'Повседневный',
            look: { ...first },
            options: [first],
            accents: [],
            selectedAccents: [],
            status: 'worn',
            wornPlace: nnbCurrentLocationText(st),
            at: ctx().chat?.length ?? 0,
            date: st.time?.date || '',
        };
    }
    const a = st.wardrobe.active;
    if (!Array.isArray(a.selectedAccents)) {
        a.selectedAccents = a.accent ? [a.accent] : [];
    }
    const idx = a.selectedAccents.findIndex(x => x.title.toLowerCase() === boxItem.title.toLowerCase());
    if (idx >= 0) {
        a.selectedAccents.splice(idx, 1);
        a.accent = a.selectedAccents[0] || null;
        await commit();
        toastr.info(`Штрих «${escapeHtml(boxItem.title)}» снят`, 'Штрихи к образу', { escapeHtml: false });
        return;
    }
    const entry = {
        id: boxItem.id,
        kind: boxItem.kind === 'find' ? 'accessory' : boxItem.kind,
        title: boxItem.title,
        desc: boxItem.desc || '',
        origin: boxItem.origin || '',
        image: boxItem.image || '',
        crop: boxItem.crop || null,
        imageLayout: boxItem.imageLayout || null,
        isSingleImage: !!boxItem.isSingleImage,
        effects: boxItem.effects || '',
        fromBox: true,
    };
    if (entry.kind === 'perfume') {
        a.selectedAccents = a.selectedAccents.filter(x => x.kind !== 'perfume');
        a.selectedAccents.unshift(entry);
    } else {
        const nonPerfumes = a.selectedAccents.filter(x => x.kind !== 'perfume');
        if (nonPerfumes.length >= 3) {
            const oldest = nonPerfumes[0];
            a.selectedAccents = a.selectedAccents.filter(x => x !== oldest);
        }
        a.selectedAccents.push(entry);
    }
    a.accent = a.selectedAccents[0] || null;
    await commit();
    toastr.success(`Выбран штрих: «${escapeHtml(entry.title)}»`, 'Штрихи к образу', { escapeHtml: false });
}
```

Функция generateStarterAccentsOnly, исходная строка 5686:

```js
async function generateStarterAccentsOnly() {
    const st = store();
    if (!st) return;
    const names = storyNames();
    const sName = st.time?.date ? season(st.time.date).name : 'осень';
    await withBusy('Создаём 5 духов и 5 аксессуаров…', async s2 => {
        const prompt = `[OOC: Roleplay paused. Come up with, for ${names.user} (season: ${sName}) 5 perfume options and 5 stylish accessories/jewellery for the wardrobe.
Reply with exactly 10 lines, no explanations (names and descriptions in Russian):
PERF_ITEM: perfume name | description of the scent in 1 sentence | short English description of how the bottle looks (elegant glass perfume bottle...)
(5 PERF_ITEM lines)
ACC_ITEM: accessory name | description of the jewellery, watch, scarf or handbag in 1 sentence | short English description of how the item looks (vintage silver locket...)
(5 ACC_ITEM lines)]`;
        const raw = await quietGenerate(prompt);
        applyStarterAccentsResult(s2, raw);
        if (wantImages() && canDrawScene()) {
            await drawWorldStarterVisuals(s2, false);
        }
        await commit();
    });
    toastr.success('5 духов и 5 аксессуаров добавлены в гардероб!', 'Гардероб');
}
```

Функция applyStarterAccentsResult создана при пункте 4 из applyWorldCreationResult, исходная строка около 18522; при восстановлении пункта 7 вернуть её на место после isShopOwnerJob:

```js
function applyStarterAccentsResult(st, raw) {
    const counts = { perfumes: 0, accessories: 0 };
    const rawLines = answerLines(raw);
    const WORLD_CMD_RE = /^(?:FLAVOR|APPEARANCE|MAP|NPC|REL|CLOSET|PERF_?ITEM|ACC_?ITEM|BOX|TREND|COUNTER|FAMILY_?USER|FAMILY_?CHAR|SOCIAL_?CIRCLE|HOME_?ROOM|TOPIC)(?:\b|[\s\[:：—–-])/i;
    const lines = [];
    for (const rl of rawLines) {
        if (WORLD_CMD_RE.test(rl) || !lines.length) {
            lines.push(rl);
        } else if (/[:：—–-]\s*$/.test(lines[lines.length - 1])) {
            lines[lines.length - 1] = `${lines[lines.length - 1]} ${rl}`;
        } else {
            lines[lines.length - 1] = `${lines[lines.length - 1]} // ${rl}`;
        }
    }
    const len = ctx().chat?.length ?? 0;

    for (const line of lines) {
        let m;
        m = line.match(/^PERF_ITEM\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const parts = m[1].split('|').map(x => x.trim());
            if (parts.length >= 1) {
                const title = parts[0].replace(/^[«"]|[»"]$/g, '');
                const desc = (parts[1] || '').replace(/\]$/, '');
                const en = (parts[2] || `elegant glass perfume bottle, ${title}`).replace(/\]$/, '');
                if (title && !st.wardrobe.box.some(x => x.title.toLowerCase() === title.toLowerCase())) {
                    st.wardrobe.box.push({ id: st.wardrobe.nextItemId++, kind: 'perfume', title, desc, en, origin: 'стартовая коллекция духов', onCounter: false, at: len });
                    counts.perfumes++;
                }
            }
            continue;
        }
        m = line.match(/^ACC_ITEM\s*[:：—–-]\s*(.+)$/i);
        if (m) {
            const parts = m[1].split('|').map(x => x.trim());
            if (parts.length >= 1) {
                const title = parts[0].replace(/^[«"]|[»"]$/g, '');
                const desc = (parts[1] || '').replace(/\]$/, '');
                const en = (parts[2] || `stylish fashion accessory, ${title}`).replace(/\]$/, '');
                if (title && !st.wardrobe.box.some(x => x.title.toLowerCase() === title.toLowerCase())) {
                    st.wardrobe.box.push({ id: st.wardrobe.nextItemId++, kind: 'accessory', title, desc, en, origin: 'стартовая шкатулка аксессуаров', onCounter: false, at: len });
                    counts.accessories++;
                }
            }
            continue;
        }
    }

    // Надеваем первый повседневный наряд + первые духи и первый аксессуар как готовые штрихи (только если на героине ещё ничего не надето!)
    if (st.wardrobe.closet.length && !st.wardrobe.active) {
        const firstLook = st.wardrobe.closet.find(c => c.category === 'Повседневный') || st.wardrobe.closet[0];
        const firstPerfume = personalBoxItems(st).find(x => x.kind === 'perfume');
        const firstAcc = personalBoxItems(st).find(x => x.kind !== 'perfume');
        const selectedAccents = [firstPerfume, firstAcc].filter(Boolean).map(x => ({
            id: x.id,
            kind: x.kind,
            title: x.title,
            desc: x.desc || '',
            origin: x.origin || '',
            image: x.image || '',
            crop: x.crop || null,
            fromBox: true,
        }));
        st.wardrobe.active = {
            occasion: firstLook.category || 'Стартовый образ',
            look: { ...firstLook },
            options: [firstLook],
            accents: [],
            selectedAccents,
            accent: selectedAccents[0] || null,
            status: 'worn',
            wornPlace: nnbCurrentLocationText(st),
            at: len,
            date: st.time.date || '',
        };
    }

}
```

Функция renderReadyAccentsBlock, исходная строка 15001:

```js
function renderReadyAccentsBlock(st, onRefresh) {
    const wrap = $('<div style="margin-top:10px;"></div>');
    const perfumes = personalBoxItems(st).filter(x => x.kind === 'perfume');
    const accessories = personalBoxItems(st).filter(x => x.kind !== 'perfume');

    const activeAccs = getActiveAccents(st);
    const isAccActive = x => activeAccs.some(a => a.title.toLowerCase() === x.title.toLowerCase());

    const buildAccentGrid = (title, list, emptyHint, stateKey, kindDefault) => {
        const isOpen = st[stateKey] !== undefined ? !!st[stateKey] : true;
        const sec = $(`<details ${isOpen ? 'open' : ''} class="nnb-section" style="margin-top:8px;"><summary></summary></details>`);
        const activeInGroup = list.filter(isAccActive).map(x => x.title);
        const summarySuffix = activeInGroup.length ? ` · надето: ${activeInGroup.join(', ')}` : ' — нажми на карточку, чтобы надеть или сменить';
        sec.find('summary').text(`${title} (${list.length})${summarySuffix}`);
        sec.on('toggle', function () {
            st[stateKey] = this.open;
        });
        if (!list.length) {
            sec.append($('<div class="nnb-empty" style="margin-top:6px;"></div>').text(emptyHint));
        } else {
            const grid = $('<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(200px, 1fr)); gap:8px; margin-top:6px;"></div>');
            list.forEach(x => {
                const active = isAccActive(x);
                const card = $('<div class="nnb-note" style="display:flex; gap:8px; align-items:center; cursor:pointer; margin:0; padding:8px; transition:all 0.15s ease;"></div>');
                if (active) {
                    card.css({
                        'border': '2px solid var(--SmartThemeQuoteColor, #8b78c4)',
                        'background': 'color-mix(in srgb, var(--SmartThemeQuoteColor, #8b78c4) 16%, transparent)',
                    });
                }
                if (x.image) {
                    card.append(findThumb(x, '56px').css('flex-shrink', '0'));
                }
                const info = $('<div style="flex:1; min-width:0;"></div>');
                info.append($('<div style="font-weight:600; font-size:0.91em; line-height:1.25;"></div>').text(`${x.title}${active ? ' ✓ (надето)' : ''}`));
                if (x.desc) info.append($('<div class="nnb-npc-status" style="font-size:0.8em; margin-top:2px;"></div>').text(x.desc));
                card.append(info);

                const acts = $('<div class="nnb-actions" style="flex-direction:column; gap:4px; flex-shrink:0;"></div>');
                const editIcon = $('<i class="fa-solid fa-pen" title="Изменить"></i>').on('click', async e => {
                    e.stopPropagation();
                    const t = await askText('Название', x.title);
                    if (t === null) return;
                    const d = await askText('Описание', x.desc || '');
                    if (d === null) return;
                    if (t.trim()) x.title = t.trim();
                    x.desc = d.trim();
                    await commit();
                    if (onRefresh) onRefresh();
                });
                const delIcon = $('<i class="fa-solid fa-trash" title="Удалить"></i>').on('click', async e => {
                    e.stopPropagation();
                    st.wardrobe.box = (st.wardrobe.box || []).filter(y => y !== x);
                    await commit();
                    if (onRefresh) onRefresh();
                });
                if (x.image) acts.append($('<i class="fa-solid fa-download" title="Скачать картинку"></i>').on('click', e => { e.stopPropagation(); nnbDownloadItemImage(x); }));
                acts.append(editIcon, delIcon);
                card.append(acts);

                card.on('click', async e => {
                    e.stopPropagation();
                    await toggleClosetAccent(st, x);
                    if (onRefresh) onRefresh();
                });
                grid.append(card);
            });
            sec.append(grid);
        }

        const btnRow = $('<div class="nnb-buttons" style="margin-top:6px;"></div>');
        const addBtn = $(`<div class="menu_button" style="padding:3px 9px; font-size:0.83em;"><i class="fa-solid fa-plus"></i> Добавить ${kindDefault === 'perfume' ? 'духи' : 'аксессуар'}</div>`).on('click', async () => {
            const t = await askText(kindDefault === 'perfume' ? 'Название духов (например «Вечерний бергамот и ваниль»)' : 'Название аксессуара (например «Серебряные серьги-капли»)');
            if (!t || !t.trim()) return;
            const d = await askText('Краткое описание (можно оставить пустым)');
            if (d === null) return;
            st.wardrobe.box.push({
                id: st.wardrobe.nextItemId++,
                kind: kindDefault,
                title: t.trim(),
                desc: d.trim(),
                origin: 'гардероб',
                onCounter: false,
                at: ctx().chat?.length ?? 0,
            });
            await commit();
            if (onRefresh) onRefresh();
        });
        btnRow.append(addBtn);
        if (!perfumes.length && !accessories.length) {
            const genBtn = $('<div class="menu_button nnb-btn-primary" style="padding:3px 9px; font-size:0.83em;"><i class="fa-solid fa-wand-magic-sparkles"></i> Сгенерировать 5 духов и 5 аксессуаров</div>').on('click', async () => {
                await generateStarterAccentsOnly();
                if (onRefresh) onRefresh();
            });
            btnRow.append(genBtn);
        }
        sec.append(btnRow);
        return sec;
    };

    wrap.append(buildAccentGrid('Духи', perfumes, 'Духов пока нет — добавь свои или сгенерируй набор.', '_uiOpenPerfumes', 'perfume'));
    wrap.append(buildAccentGrid('Аксессуары и украшения', accessories, 'Аксессуаров пока нет — добавь свои или сгенерируй набор.', '_uiOpenAccessories', 'accessory'));
    return wrap;
}
```

Функция attachAccentCropsFromActive, исходная строка 15370:

```js
async function attachAccentCropsFromActive(a) {
    if (!a?.accentImage || !Array.isArray(a.accents) || !a.accents.length) return;
    const n = Math.min(a.accents.length, 4);
    if (Array.isArray(a.individualAccentImages) && a.individualAccentImages.some(Boolean)) {
        for (let idx = 0; idx < a.accents.length; idx++) {
            if (idx >= n) break;
            const singleUrl = a.accents[idx].image || a.individualAccentImages[idx] || a.accentImage;
            a.accents[idx].image = singleUrl;
            a.accents[idx].imageLayout = { rows: 1, cols: 1 };
            a.accents[idx].crop = { x: 0, y: 0, w: 1, h: 1 };
            a.accents[idx].isSingleImage = true;
        }
        return;
    }
    const L = a.accentImageLayout || accentsLayout(n);
    let crops = [];
    try {
        crops = await smartCrops(a.accentImage, n, 'accents', L);
    } catch (e) { crops = []; }
    for (let idx = 0; idx < a.accents.length; idx++) {
        if (idx >= n) break;
        if (a.accents[idx].isSingleImage && a.accents[idx].image) continue;
        const r = Math.floor(idx / L.cols), c = idx % L.cols;
        const colW = 1 / L.cols, rowH = 1 / L.rows;
        const fallback = { x: c * colW + colW * 0.08, y: r * rowH + rowH * 0.08, w: colW * 0.84, h: rowH * 0.84 };
        a.accents[idx].image = a.accentImage;
        a.accents[idx].imageLayout = L;
        a.accents[idx].crop = crops[idx] || fallback;
    }
}
```

Функция saveAccentToBox, исходная строка 15401:

```js
function saveAccentToBox(st, ac) {
    if (!st?.wardrobe || !ac?.title) return null;
    if (!Array.isArray(st.wardrobe.box)) st.wardrobe.box = [];
    if (!st.wardrobe.nextItemId) st.wardrobe.nextItemId = 1;
    const existing = st.wardrobe.box.find(x => !x.onCounter && x.title.toLowerCase() === ac.title.toLowerCase());
    if (existing) {
        if (ac.desc) existing.desc = ac.desc;
        if (ac.en) existing.en = ac.en;
        if (ac.effects) existing.effects = ac.effects;
        if (ac.image) existing.image = ac.image;
        if (ac.crop) existing.crop = ac.crop;
        if (ac.imageLayout) existing.imageLayout = ac.imageLayout;
        if (ac.isSingleImage !== undefined) existing.isSingleImage = !!ac.isSingleImage;
        return existing;
    }
    const item = {
        id: st.wardrobe.nextItemId++,
        kind: ac.kind === 'perfume' ? 'perfume' : 'accessory',
        title: ac.title.trim(),
        desc: ac.desc || '',
        en: ac.en || '',
        effects: ac.effects || '',
        origin: ac.origin || 'штрих к образу',
        image: ac.image || '',
        crop: ac.crop || null,
        imageLayout: ac.imageLayout || null,
        isSingleImage: !!ac.isSingleImage,
        onCounter: false,
        at: ctx().chat?.length ?? 0,
    };
    st.wardrobe.box.push(item);
    return item;
}
```

Функция chooseAccent, исходная строка 15435:

```js
async function chooseAccent(accent, extraWearList = [], saveToClosetList = []) {
    const st = store();
    const a = st?.wardrobe.active;
    if (!a || a.status !== 'worn') return;
    await attachAccentCropsFromActive(a);

    const wearAll = [];
    if (accent) wearAll.push(accent);
    (extraWearList || []).forEach(ac => {
        if (ac && !wearAll.some(x => x.title.toLowerCase() === ac.title.toLowerCase())) {
            wearAll.push(ac);
        }
    });

    const saveAll = [...wearAll];
    (saveToClosetList || []).forEach(ac => {
        if (ac && !saveAll.some(x => x.title.toLowerCase() === ac.title.toLowerCase())) {
            saveAll.push(ac);
        }
    });
    saveAll.forEach(ac => {
        if (!ac.fromBox && ac.kind !== 'makeup') {
            saveAccentToBox(st, ac);
        }
    });

    a.selectedAccents = wearAll;
    a.accent = wearAll[0] || null;
    await commit();
    const wornNames = wearAll.map(x => `«${escapeHtml(x.title)}»`).join(', ');
    toastr.success(`Образ «${escapeHtml(a.look.title)}»${wornNames ? ` + ${wornNames}` : ''}${saveAll.length ? ` (сохранено штрихов в шкаф: ${saveAll.filter(x => x.kind !== 'makeup').length})` : ''}.`, '👗 Гардероб', { escapeHtml: false });
    await checkPendingTravel();
}
```

Функция showAccentPopup, исходная строка 15469:

```js
async function showAccentPopup() {
    const st = store();
    const a = st?.wardrobe.active;
    if (!a || a.status !== 'worn') return;
    const accents = a.accents || [];
    const visual = wantImages() && accents.length > 0;
    const icon = k => (ACCENT_KINDS[k] || ACCENT_KINDS.accessory).icon;

    const wearSet = new Set();
    const saveSet = new Set();
    const boxWearSet = new Set();
    let currentSlide = 0;

    if (accents.length) {
        wearSet.add(0);
        saveSet.add(0);
    }

    const el = $(`<div class="nnb-pop${visual ? ' nnb-pop-visual' : ''}"></div>`);

    // Верхняя шапка с кнопкой «⬅ Назад к нарядам»
    const topHead = $('<div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;"></div>');
    const backToLooksBtn = $('<div class="menu_button" style="padding:5px 12px; font-weight:600;" title="Вернуться к выбору из 5 нарядов, чтобы добрать понравившиеся образы в шкаф"><i class="fa-solid fa-arrow-left"></i> Назад к нарядам</div>');
    backToLooksBtn.on('click', async () => {
        closePopupOf(el);
        a.status = 'choosing';
        await commit();
        await showWardrobePopup();
    });
    const headTitle = $('<h3 style="margin:0; flex:1; text-align:center;">✨ Штрихи к образу</h3>');
    const saveAllAccBtn = $('<div class="menu_button" style="padding:5px 10px; font-size:0.84em;"><i class="fa-solid fa-check-double"></i> Все в шкаф</div>');
    topHead.append(backToLooksBtn, headTitle, accents.length ? saveAllAccBtn : $('<span></span>'));
    el.append(topHead);

    el.append($('<div class="nnb-pop-sub"></div>').text(`К образу «${a.look.title}» — можно надеть сразу несколько штрихов (например духи + украшение), а остальные отметить галочкой «☑️ В шкаф», чтобы убрать в коллекцию:`));

    // Навигация карусели (по 1 карточке на экран)
    const carouselNav = $('<div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin:4px 0; padding:6px 10px; border-radius:10px; background:color-mix(in srgb, var(--SmartThemeQuoteColor, #8b78c4) 10%, transparent);"></div>');
    const prevBtn = $('<div class="menu_button" style="padding:5px 12px; font-weight:600;"><i class="fa-solid fa-chevron-left"></i> Предыдущий</div>');
    const slideInfo = $('<div style="font-weight:700; font-size:0.95em; text-align:center;"></div>');
    const nextBtn = $('<div class="menu_button" style="padding:5px 12px; font-weight:600;">Следующий <i class="fa-solid fa-chevron-right"></i></div>');
    carouselNav.append(prevBtn, slideInfo, nextBtn);
    if (accents.length > 1) el.append(carouselNav);

    const cardsHost = $('<div></div>');
    el.append(cardsHost);

    const dotsRow = $('<div class="nnb-dots" style="margin:6px 0;"></div>');
    if (accents.length > 1) el.append(dotsRow);

    const confirmBtn = $('<div class="menu_button nnb-btn-primary" style="padding:8px 14px;"></div>');
    const noneBtn = $('<div class="menu_button" style="padding:8px 12px;"><i class="fa-solid fa-xmark"></i> Без штрихов</div>');

    const n = Math.min(accents.length, 4);
    const layoutOf = () => a.accentImageLayout || accentsLayout(n);
    const cellOf = i => {
        const L = layoutOf();
        const r = Math.floor(i / L.cols), c = i % L.cols;
        const colW = 1 / L.cols, rowH = 1 / L.rows;
        const padX = colW * 0.08, padY = rowH * 0.08;
        return { x: c * colW + padX, y: r * rowH + padY, w: colW - padX * 2, h: rowH - padY * 2 };
    };

    const updateAccentsUI = () => {
        if (accents.length > 1) {
            slideInfo.text(`Штрих ${currentSlide + 1} из ${accents.length}`);
            prevBtn.css({ opacity: currentSlide <= 0 ? 0.4 : 1, pointerEvents: currentSlide <= 0 ? 'none' : 'auto' });
            nextBtn.css({ opacity: currentSlide >= accents.length - 1 ? 0.4 : 1, pointerEvents: currentSlide >= accents.length - 1 ? 'none' : 'auto' });
            dotsRow.children().each((j, d) => $(d).toggleClass('active', j === currentSlide));
        }

        cardsHost.find('.nnb-accent-slide').each(function (idx) {
            const cardEl = $(this);
            cardEl.toggle(idx === currentSlide);
            const isWear = wearSet.has(idx);
            const isSave = saveSet.has(idx);
            cardEl.css({
                'border-color': isWear ? 'var(--SmartThemeQuoteColor, #8b78c4)' : isSave ? 'color-mix(in srgb, var(--SmartThemeQuoteColor, #8b78c4) 60%, transparent)' : 'var(--SmartThemeBorderColor)',
                'border-width': isWear ? '2px' : '1px',
            });
            cardEl.find('.nnb-acc-save-cb').prop('checked', isSave);
            cardEl.find('.nnb-acc-save-label').text(isSave ? 'В шкаф (отмечено)' : 'Убрать в шкаф');
            cardEl.find('.nnb-acc-save-pill').css({
                'border-color': isSave ? 'var(--SmartThemeQuoteColor, #8b78c4)' : 'var(--SmartThemeBorderColor)',
                'background': isSave ? 'color-mix(in srgb, var(--SmartThemeQuoteColor, #8b78c4) 22%, transparent)' : 'transparent',
            });

            const wBtn = cardEl.find('.nnb-acc-wear-btn');
            if (isWear) {
                wBtn.addClass('nnb-btn-primary').html('<i class="fa-solid fa-check"></i> Надеть сейчас (выбрано)');
            } else {
                wBtn.removeClass('nnb-btn-primary').html('<i class="fa-solid fa-sparkles"></i> Надеть сейчас');
            }
        });

        const totalWear = wearSet.size + boxWearSet.size;
        const totalSave = new Set([...wearSet, ...saveSet]).size;
        confirmBtn.html(`<i class="fa-solid fa-check"></i> Применить (надеть: ${totalWear}, в шкаф: ${totalSave})`);
    };

    const renderAccentSlides = url => {
        cardsHost.empty();
        dotsRow.empty();
        const hasUrl = !!url;
        const imgs = [];

        accents.forEach((ac, i) => {
            const kObj = ACCENT_KINDS[ac.kind] || ACCENT_KINDS.accessory;
            const card = $('<div class="nnb-look nnb-accent-slide" style="display:flex; flex-direction:column; gap:8px; padding:12px; border-radius:12px; cursor:pointer;"></div>');

            // Верхняя панель карточки: галочка «☑️ Убрать в шкаф» + кнопка «✨ Надеть сейчас»
            const topBar = $('<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;"></div>');
            const savePill = $(`
                <label class="nnb-acc-save-pill" style="display:inline-flex; align-items:center; gap:7px; padding:5px 10px; border-radius:8px; border:1px solid var(--SmartThemeBorderColor); cursor:pointer; user-select:none; font-size:0.86em;">
                    <input type="checkbox" class="nnb-acc-save-cb" style="width:17px !important; height:17px !important; margin:0 !important; cursor:pointer; accent-color:var(--SmartThemeQuoteColor, #8b78c4); display:inline-block !important; opacity:1 !important; appearance:auto !important; -webkit-appearance:checkbox !important;">
                    <span class="nnb-acc-save-label">Убрать в шкаф</span>
                </label>
            `);
            savePill.on('click', e => e.stopPropagation());
            savePill.find('.nnb-acc-save-cb').on('change', function (e) {
                e.stopPropagation();
                if ($(this).prop('checked')) saveSet.add(i);
                else saveSet.delete(i);
                updateAccentsUI();
            });

            const wearBtn = $('<div class="menu_button nnb-acc-wear-btn" style="padding:5px 12px; font-size:0.86em; margin:0;"></div>');
            wearBtn.on('click', e => {
                e.stopPropagation();
                if (wearSet.has(i)) wearSet.delete(i);
                else { wearSet.add(i); saveSet.add(i); }
                updateAccentsUI();
            });

            topBar.append(savePill, wearBtn);
            card.append(topBar);

            const singleAccUrl = (ac.isSingleImage && ac.image) ? ac.image : (Array.isArray(a.individualAccentImages) && a.individualAccentImages[i]) ? a.individualAccentImages[i] : null;
            if (singleAccUrl) {
                const img = $('<div class="nnb-card-img" style="border-radius:10px; overflow:hidden; width:100%; aspect-ratio:1/1; max-height:320px; margin:2px auto;"></div>');
                applyCrop(img, singleAccUrl, { x: 0, y: 0, w: 1, h: 1 }, 1);
                card.append(img);
            } else if (hasUrl && i < n) {
                const img = $('<div class="nnb-card-img" style="border-radius:10px; overflow:hidden; width:100%; aspect-ratio:1/1; max-height:320px; margin:2px auto;"></div>');
                applyCrop(img, url, cellOf(i), layoutOf().rows === 2 ? 2 / 3 : 1.5);
                card.append(img);
                imgs.push(img);
            }

            card.append($('<div style="font-size:0.78em; text-transform:uppercase; opacity:0.7; letter-spacing:0.06em;"></div>').text(`${kObj.icon} ${kObj.name}`));
            card.append($('<div class="nnb-look-title" style="font-size:1.05em;"></div>').text(`«${ac.title}»`));
            if (ac.desc) card.append($('<div class="nnb-look-desc"></div>').text(ac.desc));

            // Переключение только кнопками-стрелками ◀ и ▶ (без свайпов)

            card.on('click', () => {
                if (saveSet.has(i)) saveSet.delete(i);
                else saveSet.add(i);
                updateAccentsUI();
            });

            cardsHost.append(card);
            dotsRow.append($('<span tabindex="0"></span>').on('click', () => { currentSlide = i; updateAccentsUI(); }));
        });

        updateAccentsUI();

        if (hasUrl && imgs.length && typeof Image === 'function') {
            const probe = new Image();
            probe.onload = async () => {
                const ratio = probe.naturalWidth / probe.naturalHeight || 1.5;
                const crops = await smartCrops(url, n, 'accents', layoutOf());
                imgs.forEach((elImg, idx) => {
                    applyCrop(elImg, url, crops[idx] || cellOf(idx), ratio);
                    if (crops.bg) elImg.css('background-color', crops.bg);
                });
            };
            probe.src = url;
        }
    };

    prevBtn.on('click', () => { if (currentSlide > 0) { currentSlide--; updateAccentsUI(); } });
    nextBtn.on('click', () => { if (currentSlide < accents.length - 1) { currentSlide++; updateAccentsUI(); } });
    saveAllAccBtn.on('click', () => {
        if (saveSet.size === accents.length) saveSet.clear();
        else accents.forEach((_, idx) => saveSet.add(idx));
        updateAccentsUI();
    });

    if (visual && !a.accentImage && !a.accentImageFailed) {
        cardsHost.html('<div class="nnb-pop-sub nnb-wait" style="padding:20px; text-align:center;">🎨 Рисую штрихи…</div>');
        ensurePicture('accents', false, url => renderAccentSlides(url || ''));
    } else if (accents.length) {
        renderAccentSlides(visual ? (a.accentImage || '') : '');
    }

    const fresh = wearableBox(st).filter(x => !accents.some(ac => ac.title.toLowerCase() === x.title.toLowerCase()));
    if (fresh.length) {
        el.append('<div class="nnb-pop-sub nnb-box-head" style="margin-top:6px;">🎁 Или добавь из своих готовых штрихов / шкатулки (можно несколько):</div>');
        const boxRow = $('<div class="nnb-chips-row"></div>');
        fresh.forEach(x => {
            const ch = $('<div class="nnb-travel-chip" tabindex="0"></div>').text(`${icon(x.kind)} ${x.title}`).attr('title', x.origin || x.desc || '');
            ch.on('click', () => {
                if (boxWearSet.has(x)) {
                    boxWearSet.delete(x);
                    ch.removeClass('active');
                } else {
                    boxWearSet.add(x);
                    ch.addClass('active');
                }
                updateAccentsUI();
            });
            boxRow.append(ch);
        });
        el.append(boxRow);
    }

    let accentActionHandled = false;
    backToLooksBtn.off('click').on('click', async () => {
        accentActionHandled = true;
        closePopupOf(el);
        a.status = 'choosing';
        await commit();
        await showWardrobePopup();
    });

    confirmBtn.on('click', async () => {
        accentActionHandled = true;
        closePopupOf(el);
        const wornFromNew = [...wearSet].map(idx => accents[idx]).filter(Boolean);
        const wornFromBox = [...boxWearSet].map(x => ({
            id: x.id,
            kind: x.kind === 'find' ? 'pocket' : x.kind,
            title: x.title,
            desc: x.desc,
            origin: x.origin,
            image: x.image || '',
            crop: x.crop || null,
            effects: '',
            fromBox: true,
        }));
        const allWear = [...wornFromNew, ...wornFromBox];
        const allSave = [...saveSet].map(idx => accents[idx]).filter(Boolean);
        await chooseAccent(allWear[0] || null, allWear.slice(1), allSave);
    });

    noneBtn.on('click', async () => {
        accentActionHandled = true;
        closePopupOf(el);
        const allSave = [...saveSet].map(idx => accents[idx]).filter(Boolean);
        await chooseAccent(null, [], allSave);
    });

    const bottomBackBtn = $('<div class="menu_button" style="padding:8px 12px;"><i class="fa-solid fa-arrow-left"></i> Назад к нарядам</div>').on('click', async () => {
        accentActionHandled = true;
        closePopupOf(el);
        a.status = 'choosing';
        await commit();
        await showWardrobePopup();
    });

    el.append($('<div class="nnb-pop-row" style="margin-top:10px; gap:8px; flex-wrap:wrap;"></div>').append(bottomBackBtn, confirmBtn, noneBtn));
    if (!(await openPopup(el, visual))) {
        if (!accentActionHandled) await chooseAccent(null);
    } else if (!accentActionHandled && st?.map?.pendingTravel) {
        await chooseAccent(null);
    }
}
```

Функция accentsLayout, исходная строка 6916:

```js
function accentsLayout(n) {
    return n >= 4 ? { rows: 2, cols: 2 } : { rows: 1, cols: n };
}
```

Функция cleanMakeupEn, исходная строка 6920:

```js
function cleanMakeupEn(en, x, who) {
    const raw = String(en || '').trim();
    const person = who || 'beautiful young woman';
    let details = raw;
    if (!details || details.length < 5) {
        details = x?.desc || 'subtle elegant makeup';
    }
    return `close-up beauty portrait of ${person}, complete face with natural proportions, well-defined nose, eyes and lips, wearing ${details}, soft studio lighting, looking towards camera`;
}
```

Функция accentEnDesc, исходная строка 6930:

```js
function accentEnDesc(x, who) {
    let en = String(x.en || x.title || '').trim();
    if (x.kind === 'makeup' || /макияж|makeup|lipstick|тени|помад/i.test(x.kind || x.title)) {
        return cleanMakeupEn(en, x, who);
    }
    return en;
}
```

Функция accentsPrompt, исходная строка 6938:

```js
function accentsPrompt(a, layout) {
    const items = (a.accents || []).slice(0, 4);
    const L = layout || accentsLayout(items.length);
    const who = a.appearance || 'young woman';
    if (L.rows === 2) {
        const pos = ['top-left cell', 'top-right cell', 'bottom-left cell', 'bottom-right cell'];
        return cleanForCommand(`${ITEM_STYLE}, sheet arranged as a 2 by 2 grid of 4 equal cells, each cell with its own isolated item or portrait, solid plain light cream background, ` +
            items.map((x, i) => `${pos[i]}: ${accentEnDesc(x, who)}`).join('; ') + ', no text, no captions');
    }
    const pos = ['first', 'second', 'third', 'fourth'];
    return cleanForCommand(`${ITEM_STYLE}, ${items.length} separate elements in a row, wide spacing, each element small and centered with wide empty space around it, solid plain light cream background, ` +
        items.map((x, i) => `${pos[i]} from the left: ${accentEnDesc(x, who)}`).join('; ') + ', no text, no captions');
}
```

Функция buildSingleAccentPromptForNai, исходная строка 7022:

```js
function buildSingleAccentPromptForNai(who, accentObj) {
    return cleanForCommand(`1item, solo, ${ITEM_STYLE}, solid plain light cream background, ${accentEnDesc(accentObj, who)}, no text, no captions`);
}
```

revealCard: старый штрих, исходная строка 16784:

```js
    if (entry.accent) el.append($('<div class="nnb-pop-sub"></div>').text(`${(ACCENT_KINDS[entry.accent.kind] || ACCENT_KINDS.accessory).icon} Штрих «${entry.accent.title}»${entry.accent.effects ? `: ${entry.accent.effects}` : ''}`));
```

revealCard: список, исходная строка 16785:

```js
if (entry.others?.length || entry.otherAccents?.length)
```

revealCard: старые альтернативы, исходная строка 16788:

```js
        (entry.otherAccents || []).forEach(o => det.append($('<div class="nnb-pop-other"></div>').text(`${(ACCENT_KINDS[o.kind] || ACCENT_KINDS.accessory).icon} «${o.title}»: ${o.effects || 'реакции не записаны'}`)));
```

wearFromCloset: параметр, исходная строка 14794:

```js
async function wearFromCloset(item, occasion = '', skipAccentPrompt = false)
```

Вызовы wearFromCloset (семь одинаковых замен), исходная строка 15203:

```js
wearFromCloset(item, '', true)
```

Промпт сцен: обычное слово, исходная строка 3088:

```js
Scene beats and required accents:
```

Описание findKind, исходная строка 5294:

```js
// вещь из находок: украшения и духи годятся в штрихи, остальное — просто находка
```

Описание wearableBox, исходная строка 5399:

```js
// в штрихи годится только личное из шкатулки (не товары на прилавке!)
```

Описание drawingKind, исходная строка 6843:

```js
// Состояние рисования: отдельно для образов и для штрихов
```

Описание ensurePicture, исходная строка 7026:

```js
// Рисует картинку для текущего выбора (kind: looks | accents); onDone получает адрес картинки или ''
```

ensurePicture: комментарий, исходная строка 7042:

```js
// Если выбран NovelAI и мы рисуем гардероб (5 образов) или штрихи (4 штриха):
```

ensurePicture: сообщение, исходная строка 7177:

```js
kind === 'looks' ? 'с образами' : kind === 'gacha' ? 'с находками' : 'со штрихами'
```

drawWorldStarterVisuals: сообщение, исходная строка 14946:

```js
картинки гардероба и штрихов
```

runDrawStarterVisuals: статус, исходная строка 14994:

```js
🎨 Рисуем картинки нарядов, духов и аксессуаров…
```

runDrawStarterVisuals: уведомление, исходная строка 14996:

```js
Картинки гардероба, духов и аксессуаров готовы!
```

openClosetPopup: заголовок, исходная строка 15170:

```js
Гардероб, шкаф и готовые штрихи
```

openClosetPopup: описание, исходная строка 15264:

```js
Переодевайся в 1 клик из шкафа (0 запросов) и выбирай готовые духи и аксессуары ниже:
```

openClosetPopup: кнопка, исходная строка 15273:

```js
Нарисовать / обновить картинки шкафа и штрихов
```

renderWardrobe: кнопка шкафа, исходная строка 17888:

```js
Открыть шкаф и штрихи
```

renderWardrobe: кнопка рисунков, исходная строка 17890:

```js
Нарисовать картинки шкафа и штрихов
```

Тренды: уведомление, исходная строка 19547:

```js
добавлена в твою 🎁 Шкатулку и готовые штрихи!
```

Комментарий карточки, исходная строка 20107:

```js
Готовая карточка персонажа и гардероб со штрихами
```

Комментарий карточки, исходная строка 20257:

```js
// 2. Сейчас надето (Наряд + Штрихи)
```

openCharacterCardPopup: заголовок, исходная строка 20329:

```js
Карточка героини и гардероб со штрихами
```

buildCharacterAndWardrobeView: подсказка, исходная строка 20311:

```js
Генерирует иллюстрации для тех нарядов, духов и аксессуаров в шкафу, у которых ещё нет картинки
```

ensurePicture: неиспользуемый промпт макияжа, исходная строка 7150:

```js
const note = kind === 'looks'
                        ? 'The input picture is the reference: keep exactly this character — the same face, hair, eyes and body — and only change the clothes.'
                        : 'The input picture is the reference for the character face: keep the same face, hair, eyes, nose and facial features recognizable, showing her with the specified makeup in the portrait cell.';
```

drawClosetSheetBatch: описание, исходная строка 14829:

```js
// Рисуем пакетно картинки для нарядов в шкафу, духов и аксессуаров
```

## 8. Авто-шкатулка

Чтобы восстановить функцию, верните фрагменты на указанные места; заменённые строки верните вместо новых. Удалённый код распознавания старых тегов в сообщениях при восстановлении следует согласовать с обработчиком ITEM и форматом гачи.

store: настройка, исходная строка 1659:

```js
    if (st.direction.autoBoxItems === undefined) st.direction.autoBoxItems = false;
```

parseAndApply: разбор ITEM и DROP_ITEM, исходная строка 4070:

```js
        const mdItem = line.match(/^DROP_?ITEM\s*[:：—–-]\s*(.+)$/i);
        if (mdItem) {
            if (st.wardrobe && Array.isArray(st.wardrobe.box)) {
                const targetTitle = mdItem[1].trim().replace(/^[«"']|[»"'\]]$/g, '').toLowerCase();
                if (targetTitle) {
                    st.wardrobe.box = st.wardrobe.box.filter(x => x.onCounter || x.title.toLowerCase() !== targetTitle);
                }
            }
            continue;
        }

        const mi = line.match(/^ITEM\s*(?:\[([^\]]{1,30})\])?\s*[:：—–-]\s*(.+)$/i);
        if (mi) {
            if (st.wardrobe && Array.isArray(st.wardrobe.box) && st.direction?.autoBoxItems === true) {
                const rawBody = mi[2].trim().replace(/\]$/, '');
                let t = '', desc = '', en = '', origin = '';
                if (rawBody.includes('|')) {
                    const parts = rawBody.split('|').map(x => x.trim());
                    t = (parts[0] || '').replace(/^[«"]|[»"]$/g, '');
                    if (parts.length >= 4) {
                        desc = parts[1] || '';
                        en = parts[2] || '';
                        origin = parts.slice(3).join(' | ');
                    } else if (parts.length === 3) {
                        const p1En = /[a-zA-Z]{3,}/.test(parts[1]) && !/[а-яА-ЯёЁ]/.test(parts[1]);
                        const p2En = /[a-zA-Z]{3,}/.test(parts[2]) && !/[а-яА-ЯёЁ]/.test(parts[2]);
                        if (p1En) {
                            en = parts[1];
                            origin = parts[2];
                        } else if (p2En) {
                            desc = parts[1];
                            en = parts[2];
                        } else {
                            desc = parts[1];
                            origin = parts[2];
                        }
                    } else if (parts.length === 2) {
                        desc = parts[1] || '';
                    }
                } else {
                    const [titlePart, ...rest] = rawBody.split(/\s[—–-]\s/);
                    t = (titlePart || '').trim().replace(/^[«"]|[»"]$/g, '');
                    origin = rest.join(' — ').trim();
                }
                const fullCheckStr = `${t} ${desc} ${origin}`.toLowerCase();
                const isKeeperItem = /духи|парфюм|аромат|флакон|кольц|серьг|кулон|брош|браслет|ожерел|колье|подвеск|часы|заколк|гребн|шарф|платок|сумоч|сумк|клатч|медальон|цепочк|книг|дневник|ключ|письм|карт|шкатулк|статуэтк|свеч|зеркал|артефакт|талисман|амулет|фоторамк|картин|ваз|пластинк|игрушк|брелок|значок/i.test(fullCheckStr);
                const isFoodOrGivenAway = (!isKeeperItem && /(шоколад|карамел|конфет|леденец|леденц|мармелад|зефир|печень|пирожн|торт|булочк|круассан|хлеб|бутерброд|сэндвич|пицц|суп|салат|мяс|рыб|яблок|груш|апельсин|мандарин|ягод|фрукт|морожен|жвачк|вафл|чипс|орех|фундук|кофе|какао|чай|сок|лимонад|вода|молоко|вино|пиво|сигарет|салфетк|одноразов|(?:^|[^а-яё])чек(?=[^а-яё]|$)|тарелк|чашк|стакан)/i.test(fullCheckStr))
                    || /(отдал[аи]?|раздал[аи]?|угостил[аи]?|съел[аи]?|выпил[аи]?|выбросил[аи]?|подарил[аи]? детям|отдали детям)/i.test(fullCheckStr);
                if (t && !isFoodOrGivenAway && !st.wardrobe.box.some(x => x.title.toLowerCase() === t.toLowerCase()) && st.wardrobe.box.length < 50) {
                    const kindStr = `${mi[1] || ''} ${t}`;
                    const resolvedKind = findKind(kindStr) !== 'find' ? findKind(kindStr) : (mi[1] ? accentKind(mi[1]) : 'find');
                    const newItem = {
                        id: st.wardrobe.nextItemId++,
                        kind: resolvedKind,
                        title: t,
                        desc: desc || '',
                        en: en || '',
                        origin: origin || 'получено по сюжету',
                        onCounter: false,
                        at: len,
                    };
                    st.wardrobe.box.push(newItem);
                    (res.items = res.items || []).push(t);
                    (res.newBoxItems = res.newBoxItems || []).push(newItem);
                }
            }
            continue;
        }
```

Сообщение о результатах размышления, исходная строка 4682:

```js
    if (res.items) parts.push(`🎁 в шкатулку: ${res.items.join(', ')}`);
```

buildWardrobeSection: запрос на авто-шкатулку, исходная строка около 5433 (условие ранее менялось в пункте 7):

```js
    if ((st.direction?.wardrobe || st.direction?.gacha) && st.direction?.autoBoxItems === true) {
        parts.push(`{{user}}'s keepsake box: ${w.box.length ? boxList(st, true) : '(empty)'}.
Rules: put into ITEM ONLY lasting meaningful things that stayed with {{user}} (jewellery, perfume, accessories, books, keys, letters, artefacts). NEVER food/drinks/rubbish or things already eaten, given away or lost (for those write DROP_ITEM: exact name).
Format: ITEM [духи|аксессуар|украшение|находка]: name in Russian | 1 phrase in Russian | 5–10 words in English, no people | where the item came from (Russian).`);
    }
```

Функция boxList, исходная строка 5414:

```js
function boxList(st, all = false) {
    return (all ? personalBoxItems(st) : wearableBox(st)).map(x => `${ACCENT_KINDS[x.kind]?.icon || '🎁'} ${x.title}${x.origin ? ` (${x.origin})` : ''}`).join('; ');
}
```

Функция wearableBox, исходная строка 5400:

```js
function wearableBox(st) {
    return personalBoxItems(st);
}
```

renderBox: галочка авто-шкатулки, исходная строка 17733:

```js
    const autoBoxLabel = $('<label class="checkbox_label" style="margin:4px 0 6px; font-size:0.88em;"><input type="checkbox"> <span>Автоматически складывать полученные по сюжету долговечные вещи в шкатулку (без еды и сладостей)</span></label>');
    autoBoxLabel.find('input').prop('checked', st.direction?.autoBoxItems === true).on('change', async function () {
        st.direction.autoBoxItems = $(this).prop('checked');
        await commit();
    });
    det.append(autoBoxLabel);
```

NNB_MODULES, исходная строка 21588:

```js
    { scope: 'chat', key: 'autoBoxItems', label: '📦 Авто-шкатулка (вещи из сюжета)' },
```

processReplyTags: начало очистки сообщений, исходная строка 18169:

```js
    let modified = false;

    let relLineCut = false;
```

processReplyTags: обновление видимых сообщений, исходная строка 18283:

```js
(hadVisibleActionsText || relLineCut) && typeof c.updateMessageBlock
```

## 9. Лавка

Чтобы восстановить функцию, верните фрагменты на указанные места; заменённые строки верните вместо новых. Обработку старых SOLD следует согласовать с восстановленным обработчиком продаж.

Функция detectCurrencyForPlace, исходная строка 5303:

```js
function detectCurrencyForPlace(countryCode, countryName = '', city = '') {
    if (countryCode === 'UK') return '£';
    if (countryCode === 'US') return '$';
    if (countryCode === 'JP') return '¥';
    if (countryCode === 'RU') return '₽';
    const t = `${countryName} ${city}`.toLowerCase();
    if (/коре|сеул/.test(t)) return '₩';
    if (/франц|париж|итал|рим|испан|барселон|герман|берлин|австр|вен|европ/.test(t)) return '€';
    if (/ чехи|праг/.test(t)) return 'крон';
    if (/авторск|фэнтез|королевств|маги|импери/.test(t)) return 'золотых';
    return '$';
}
```

Функция currencyScale, исходная строка 5316:

```js
function currencyScale(cur) {
    if (cur === '₽') return 100;
    if (cur === '¥' || cur === '₩') return 150;
    if (cur === 'золотых') return 0.35;
    if (cur === 'крон') return 25;
    return 1;
}
```

Функция roundNicePrice, исходная строка 5324:

```js
function roundNicePrice(val, cur) {
    const n = Math.max(1, Math.round(val));
    if (cur === '₽' || cur === '¥' || cur === '₩') {
        return Math.max(50, Math.round(n / 50) * 50);
    }
    return n;
}
```

Функция startingBalanceForWealth, исходная строка 5332:

```js
function startingBalanceForWealth(wealthStr, cur) {
    const w = String(wealthStr || '').toLowerCase();
    const scale = currencyScale(cur);
    let base = 1200;
    if (/впритык|копит|бедн|скромн/.test(w)) base = 180;
    else if (/обеспечен|богат|ни в чём/.test(w)) base = 7500;
    return roundNicePrice(base * scale, cur);
}
```

Функция autoBasePrice, исходная строка 5362:

```js
function autoBasePrice(x, st) {
    if (x.buyPrice && x.buyPrice > 0) return x.buyPrice;
    const parsed = parsePriceNumber(x.price);
    if (parsed > 0) return parsed;
    const cur = st?.wallet?.currency || '£';
    const scale = currencyScale(cur);
    const rarBase = { common: 18, rare: 55, epic: 140, legendary: 380 }[x.rarity || 'common'] || 25;
    return roundNicePrice(rarBase * scale, cur);
}
```

Функция calcAutoSellPrice, исходная строка 5372:

```js
function calcAutoSellPrice(x, st, mult = 1.5) {
    const cur = st?.wallet?.currency || '£';
    const base = autoBasePrice(x, st);
    return roundNicePrice(base * mult, cur);
}
```

Функция ensureCounterPrice, исходная строка 5378:

```js
function ensureCounterPrice(x, st) {
    if (!x.buyPrice) x.buyPrice = parsePriceNumber(x.price) || autoBasePrice(x, st);
    if (!x.marginMult) x.marginMult = 1.5;
    if (!x.sellPrice || x.sellPrice <= 0) {
        x.sellPrice = calcAutoSellPrice(x, st, x.marginMult);
    }
}
```

Функция shopModeOn, исходная строка 5386:

```js
function shopModeOn(st) {
    return !!st?.direction?.shopMode;
}
```

Функция shopCounterItems, исходная строка 5390:

```js
function shopCounterItems(st) {
    if (!shopModeOn(st)) return [];
    return (st?.wardrobe?.box || []).filter(x => !!x.onCounter);
}
```

Функция toggleItemOnCounter, исходная строка 17348:

```js
async function toggleItemOnCounter(x) {
    const st = store();
    if (!st) return;
    if (x.onCounter) {
        x.onCounter = false;
        await commit();
        toastr.info(`«${escapeHtml(x.title)}» убрано с прилавка в личную шкатулку`, '🎁 Личная шкатулка', { escapeHtml: false });
    } else {
        st.wardrobe.equipped = (st.wardrobe.equipped || []).filter(id => id !== x.id);
        x.onCounter = true;
        ensureCounterPrice(x, st);
        await commit();
        const profit = Math.max(0, x.sellPrice - (x.buyPrice || 0));
        toastr.success(
            `«${escapeHtml(x.title)}» выставлено на прилавок за <b>${escapeHtml(formatMoney(x.sellPrice, st))}</b>${x.buyPrice ? ` (чистая прибыль: +${escapeHtml(formatMoney(profit, st))})` : ''}`,
            '🏪 Прилавок лавки',
            { escapeHtml: false, timeOut: 6000 }
        );
    }
}
```

Функция sellCounterItemNow, исходная строка 17371:

```js
async function sellCounterItemNow(x, inScene = false) {
    const st = store();
    if (!st || !st.wardrobe.box.includes(x)) return;
    ensureCounterPrice(x, st);
    const revenue = x.sellPrice;
    const profit = Math.max(0, revenue - (x.buyPrice || 0));
    st.wallet.balance = (st.wallet.balance || 0) + revenue;
    st.wardrobe.box = st.wardrobe.box.filter(y => y !== x);
    if (st.direction.time && st.time.date) {
        addEvent(st, st.time.date, `Продано в лавке: «${x.title}» за ${formatMoney(revenue, st)}`);
    }
    await commit();
    toastr.success(
        `Продано: «${escapeHtml(x.title)}» за <b>+${escapeHtml(formatMoney(revenue, st))}</b>${x.buyPrice ? ` (прибыль: +${escapeHtml(formatMoney(profit, st))})` : ''}! В кошельке: ${escapeHtml(formatMoney(st.wallet.balance, st))}`,
        '💰 Выручка лавки',
        { escapeHtml: false, timeOut: 7000 }
    );
    if (inScene) {
        const names = storyNames();
        const text = `${FF_MARKER} A visitor in the shop of ${names.user} buys an item from the counter «${x.title}»${x.desc ? ` (${x.desc})` : ''} for ${formatMoney(revenue, st)}.${x.hook ? ` The item's plot detail: ${x.hook}.` : ''} Describe a lively purchase scene: who exactly took an interest in this item, a short dialogue at the counter, the clink of coins/payment and an interesting detail or hook the buyer leaves behind. No SOLD tag needed — the money is already credited.]`;
        setSceneAdvancePrompt(text);
        closeBook();
        const send = $('#send_but');
        if (send.length) send.trigger('click');
        else if (typeof ctx().generate === 'function') ctx().generate('normal');
    }
}
```

Функция nextShopCustomer, исходная строка 17399:

```js
async function nextShopCustomer() {
    const st = store();
    if (!st) return toastr.warning('Сначала открой чат', '🏪 Лавка');
    if (busy) return toastr.info('Модель уже занята — подожди пару секунд', '🏪 Лавка');
    const customWish = await askText('Кто заглянет в лавку? (Оставь поле пустым — нейросеть сама придумает колоритного покупателя со своей историей, или напиши пожелание: например «богатый коллекционер», «странный незнакомец с вещью на продажу», «знакомый NPC»)');
    if (customWish === null) return;

    const names = storyNames();
    const counter = shopCounterItems(st);
    counter.forEach(x => ensureCounterPrice(x, st));
    const counterDesc = counter.length
        ? `Now on display for sale: ${counter.map(x => `«${x.title}» (price tag: ${formatMoney(x.sellPrice, st)}${x.desc ? `, ${x.desc}` : ''}${x.hook ? `; the item's story: ${x.hook}` : ''})`).join('; ')}.`
        : `The counter is empty now or the goods are still being laid out — the buyer may ask for a rare thing to order, bring an unusual curiosity for appraisal/sale to ${names.user} or start an intriguing conversation.`;
    const wishLine = customWish.trim() ? ` The player's wish for this visitor: ${customWish.trim()}.` : '';

    const text = `${FF_MARKER} The bell over the door of the shop of ${names.user} rings — the next visitor comes in.${wishLine} ${counterDesc} Describe a lively, atmospheric scene: who exactly came in (looks, manner, a curious detail), how they look around at the counter, which goods on display interest them (or with what unusual offer/request they came to ${names.user}) and with what line your dialogue begins. Don't close the deal in a single post — let ${names.user} talk to the buyer, haggle or discuss the curiosity! Write it as a normal reply.]`;

    setSceneAdvancePrompt(text);
    closeBook();
    toastr.info('Звенит колокольчик над дверью — в лавку заходит покупатель…', '🛎 Следующий покупатель', { timeOut: 5000 });
    const send = $('#send_but');
    if (send.length) send.trigger('click');
    else if (typeof ctx().generate === 'function') ctx().generate('normal');
}
```

Функция isShopOwnerJob, исходная строка 18449:

```js
function isShopOwnerJob(jobStr) {
    return /лавк|антиквар|редкост|магазин|бутик|витрин/i.test(String(jobStr || ''));
}
```

store: настройка, исходная строка 1677:

```js
    if (st.direction.shopMode === undefined) {
        st.direction.shopMode = !!(st.worldProfile?.job && isShopOwnerJob(st.worldProfile.job)) || (st.wardrobe?.box || []).some(x => x.onCounter);
    }
```

personalBoxItems: старые товары, исходная строка 5396:

```js
!x.onCounter && !x.giftedTo
```

wardrobeInjection: прилавок, исходная строка 5548:

```js
    const counter = shopCounterItems(st);
    if (counter.length) {
        counter.forEach(x => ensureCounterPrice(x, st));
        out.push(`[🏪 ${user}'s shop counter — goods FOR SALE to visitors (${user}'s personal items from her own box are NOT for sale!): ${counter.map(x => `«${x.title}» — price tag: ${formatMoney(x.sellPrice, st)}${x.desc ? ` (${x.desc})` : ''}${x.hook ? ` [the item's story: ${x.hook}]` : ''}`).join('; ')}. Visitors and NPCs may look at these goods, ask about them, haggle and buy them. When a visitor or NPC buys an item from the counter in your reply, add the hidden tag <!--SOLD: exact item name--> at the very end of the reply — the plugin removes the item from the counter and credits the money to ${user}'s wallet.]`);
    }
```

showFind: цена продажи, исходная строка 17428:

```js
    if (x.onCounter && st) ensureCounterPrice(x, st);
```

showFind: цена покупки, исходная строка 17434:

```js
x.onCounter ? `🏪 На прилавке за ${formatMoney(x.sellPrice, st)}` : (x.price ? `Куплено: ${x.price}` : '')
```

showFind: ценообразование, исходная строка 17441:

```js
    if (x.onCounter && st) {
        const priceSec = $('<div style="margin:10px 0; padding:8px 10px; border-radius:8px; border:1px solid var(--SmartThemeBorderColor); background:color-mix(in srgb, var(--SmartThemeQuoteColor, #8b78c4) 10%, transparent);"></div>');
        const updatePriceLabel = () => {
            const base = x.buyPrice || autoBasePrice(x, st);
            const profit = Math.max(0, x.sellPrice - base);
            priceInfo.html(`🏷 Цена продажи: <b>${escapeHtml(formatMoney(x.sellPrice, st))}</b> <span style="opacity:0.8;">(себестоимость: ${escapeHtml(formatMoney(base, st))}, наценка +${escapeHtml(formatMoney(profit, st))})</span>`);
        };
        const priceInfo = $('<div style="font-size:0.92em; margin-bottom:6px;"></div>');
        updatePriceLabel();
        const multRow = $('<div class="nnb-chips-row" style="gap:6px;"></div>');
        [
            { m: 1.2, label: 'Быстро (×1.2)' },
            { m: 1.5, label: 'Обычная (×1.5)' },
            { m: 2.5, label: 'Коллекционеру (×2.5)' },
        ].forEach(preset => {
            const btn = $('<div class="menu_button nnb-look-chip" style="padding:3px 8px; font-size:0.82em;"></div>').text(preset.label);
            if (Math.abs((x.marginMult || 1.5) - preset.m) < 0.05) btn.addClass('active');
            btn.on('click', async () => {
                x.marginMult = preset.m;
                x.sellPrice = calcAutoSellPrice(x, st, preset.m);
                multRow.find('.nnb-look-chip').removeClass('active');
                btn.addClass('active');
                updatePriceLabel();
                await commit();
            });
            multRow.append(btn);
        });
        const customPriceBtn = $('<div class="menu_button nnb-look-chip" style="padding:3px 8px; font-size:0.82em;"><i class="fa-solid fa-pen"></i> Своя цена</div>').on('click', async () => {
            const val = await askText(`Какую цену поставить для «${x.title}» (в ${st.wallet.currency})?`, String(x.sellPrice));
            if (val === null) return;
            const num = parsePriceNumber(val);
            if (num > 0) {
                x.sellPrice = num;
                multRow.find('.nnb-look-chip').removeClass('active');
                updatePriceLabel();
                await commit();
            }
        });
        multRow.append(customPriceBtn);
        priceSec.append(priceInfo, multRow);
        el.append(priceSec);
    }

```

showFind: действия лавки, исходная строка около 17485 (фрагмент изменён пунктом 6):

```js
    if (x.onCounter) {
        const sellSceneBtn = $('<div class="menu_button nnb-btn-primary"><i class="fa-solid fa-comments-dollar"></i> Отыграть продажу в сцене</div>').on('click', async () => {
            closePopupOf(el);
            await sellCounterItemNow(x, true);
        });
        const sellQuickBtn = $('<div class="menu_button"><i class="fa-solid fa-coins"></i> Продать сразу (+в кошелёк)</div>').on('click', async () => {
            closePopupOf(el);
            await sellCounterItemNow(x, false);
        });
        const toPersonalBtn = $('<div class="menu_button"><i class="fa-solid fa-box-open"></i> Убрать в личную шкатулку</div>').on('click', async () => {
            closePopupOf(el);
            await toggleItemOnCounter(x);
        });
        acts.append(sellSceneBtn, sellQuickBtn, toPersonalBtn);
    } else {
        const toCounterBtn = shopModeOn(st) ? $('<div class="menu_button"><i class="fa-solid fa-store"></i> На прилавок (на продажу)</div>').on('click', async () => {
            closePopupOf(el);
            await toggleItemOnCounter(x);
        }) : null;
```

showFind: действия предмета, исходная строка около 17531 (фрагмент изменён пунктом 6):

```js
if (toCounterBtn) acts.append(toCounterBtn); acts.append(eqBtn, applyBtn);
```

showFind: скобка ветки, исходная строка около 17531 (фрагмент изменён пунктом 6):

```js
        acts.append(eqBtn, applyBtn);
    }

    el.append(acts);
```

renderBox: прилавок, исходная строка 17653:

```js
    // 3. 🏪 Прилавок лавки (только когда включён режим хозяйки лавки / продавца!)
    if (shopModeOn(st)) {
    const counterList = shopCounterItems(st);
    const shopDet = $('<details open class="nnb-section"><summary></summary></details>');
    shopDet.find('summary').text(`🏪 Прилавок лавки — на продажу (${counterList.length})`);
    shopDet.append('<div class="nnb-npc-status">Посетители видят и покупают ТОЛЬКО товары с этого прилавка. Наценка (+50%) ставится автоматически, чтобы ты всегда была в плюсе без лишних подсчётов!</div>');
    if (!counterList.length) {
        shopDet.append('<div class="nnb-empty">Прилавок пока пуст. Нажми 🏪 на любой вещи в личной шкатулке ниже, чтобы выставить её на продажу с авто-наценкой, или добавь товар сразу на витрину.</div>');
    }
    [...counterList].reverse().forEach(x => {
        ensureCounterPrice(x, st);
        const r = x.rarity ? rarityOf(x.rarity) : null;
        const base = x.buyPrice || autoBasePrice(x, st);
        const profit = Math.max(0, x.sellPrice - base);
        const row = $('<div class="nnb-note nnb-box-item"><div class="nnb-box-main"><div class="nnb-npc-text"></div><div class="nnb-npc-status"></div></div><div class="nnb-actions"></div></div>');
        if (x.rarity) row.addClass(`nnb-rar nnb-rar-${x.rarity}`);
        row.find('.nnb-npc-text').text(`${x.title}${r ? ` ${r.stars}` : ''} · ${formatMoney(x.sellPrice, st)}`);
        const statusParts = [
            x.buyPrice ? `закупка: ${formatMoney(x.buyPrice, st)} (прибыль +${formatMoney(profit, st)})` : `чистая прибыль +${formatMoney(x.sellPrice, st)}`,
            x.desc,
        ].filter(Boolean);
        row.find('.nnb-npc-status').text(statusParts.join(' · '));
        if (x.image) row.prepend(findThumb(x, '64px'));
        row.find('.nnb-box-main, .nnb-find-thumb').css('cursor', 'pointer').on('click', () => showFind(x));

        const acts = row.find('.nnb-actions');
        const sellSceneIcon = $('<i class="fa-solid fa-comments-dollar" title="Отыграть покупку посетителем в сцене (+деньги в кошелёк)"></i>').on('click', async e => {
            e.stopPropagation();
            await sellCounterItemNow(x, true);
        });
        const sellQuickIcon = $('<i class="fa-solid fa-coins" title="Продать сразу (+деньги в кошелёк)"></i>').on('click', async e => {
            e.stopPropagation();
            await sellCounterItemNow(x, false);
        });
        const backToBoxIcon = $('<i class="fa-solid fa-box-open" title="Убрать с прилавка в личную шкатулку"></i>').on('click', async e => {
            e.stopPropagation();
            await toggleItemOnCounter(x);
        });
        const delIcon = $('<i class="fa-solid fa-trash" title="Удалить"></i>').on('click', async e => {
            e.stopPropagation();
            w.box = w.box.filter(y => y !== x);
            await commit();
        });
        acts.append(sellSceneIcon, sellQuickIcon, backToBoxIcon, delIcon);
        shopDet.append(row);
    });
    const addShopItemBtn = $('<div class="menu_button"><i class="fa-solid fa-store"></i> Добавить товар на прилавок</div>').on('click', async () => {
        const t = await askText('Название товара для прилавка (например «Старинный латунный компас», «Флакон лунных духов»)');
        if (!t || !t.trim()) return;
        const d = await askText('Краткое описание или история диковинки (можно оставить пустым)');
        if (d === null) return;
        const p = await askText(`Закупочная цена (или оставь пустым — плагин сам назначит выгодную цену в ${st.wallet.currency})`);
        if (p === null) return;
        const buyCost = parsePriceNumber(p);
        const item = {
            id: w.nextItemId++,
            kind: findKind(t),
            title: t.trim(),
            desc: d.trim(),
            origin: 'товар лавки',
            buyPrice: buyCost,
            onCounter: true,
            at: ctx().chat.length,
        };
        ensureCounterPrice(item, st);
        w.box.push(item);
        await commit();
        toastr.success(`Товар «${escapeHtml(item.title)}» выставлен по цене ${escapeHtml(formatMoney(item.sellPrice, st))}!`, '🏪 Прилавок лавки', { escapeHtml: false });
    });
    const shopBtnsRow = $('<div class="nnb-buttons" style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;"></div>');
    const nextCustBtn = $('<div class="menu_button nnb-btn-primary"><i class="fa-solid fa-bell-concierge"></i> Следующий покупатель</div>').on('click', () => nextShopCustomer());
    shopBtnsRow.append(nextCustBtn, addShopItemBtn);
    shopDet.append(shopBtnsRow);
    root.append(shopDet);
    }

```

renderBox: все сохранённые вещи, исходная строка 17730:

```js
(st.wardrobe.box || []).filter(x => !x.onCounter)
```

renderBox: пустая шкатулка, исходная строка 17749:

```js
Здесь хранятся только твои личные вещи, духи, подарки и украшения (посетители лавки на них не покушаются). Нажми 🏪 на любой вещи, если захочешь выставить её на прилавок.
```

renderBox: кнопка прилавка, исходная строка 17779:

```js
        if (shopModeOn(st)) {
            const quickCounter = $('<i class="fa-solid fa-store" title="Выставить на прилавок лавки (с авто-наценкой)"></i>').on('click', async (e) => {
                e.stopPropagation();
                await toggleItemOnCounter(x);
            });
            row.find('.nnb-actions').prepend(quickCounter);
        }
```

Гача: поля лавки, исходная строка 16177:

```js
, buyPrice: cost, onCounter: false
```

renderBox: новый предмет, исходная строка 17799:

```js
, onCounter: false, at: ctx().chat.length
```

Тренд: поле лавки, исходная строка 4128:

```js
                        onCounter: false,
```

processReplyTags: продажи, исходная строка 18206:

```js
    // 1b. Process shop SOLD tags (<!--SOLD: название--> or <!--ПРОДАНО: название-->)
    const soldRegex = /<!--\s*(?:SOLD|ПРОДАНО)\s*[:：]\s*([^>]+?)\s*-->/gi;
    let soldMatch;
    const soldTitles = [];
    while ((soldMatch = soldRegex.exec(msg.mes)) !== null) {
        soldTitles.push(soldMatch[1].trim().replace(/^[«"']|[»"']$/g, ''));
    }
    if (soldTitles.length) {
        msg.mes = msg.mes.replace(soldRegex, '').trimEnd();
        modified = true;
        const counter = shopCounterItems(st);
        const soldReport = [];
        for (const rawTitle of soldTitles) {
            const key = rawTitle.toLowerCase();
            const found = counter.find(x => x.title.toLowerCase() === key || x.title.toLowerCase().includes(key) || key.includes(x.title.toLowerCase()));
            if (found) {
                ensureCounterPrice(found, st);
                const rev = found.sellPrice;
                st.wallet.balance = (st.wallet.balance || 0) + rev;
                st.wardrobe.box = st.wardrobe.box.filter(y => y !== found);
                counter.splice(counter.indexOf(found), 1);
                if (st.direction.time && st.time.date) {
                    addEvent(st, st.time.date, `Продано с витрины: «${found.title}» за ${formatMoney(rev, st)}`);
                }
                soldReport.push(`💰 Продано «${escapeHtml(found.title)}» (+${escapeHtml(formatMoney(rev, st))})`);
            }
        }
        if (soldReport.length) {
            await c.saveMetadata();
            toastr.success(`${soldReport.join('<br>')}<br>В кошельке: <b>${escapeHtml(formatMoney(st.wallet.balance, st))}</b>`, '🏪 Выручка лавки', { escapeHtml: false, timeOut: 8000 });
        }
    }

```

BOOK_HTML: галочка, исходная строка 21038:

```js
        <label class="checkbox_label"><input type="checkbox" id="nnb_shop_mode_on"> Режим хозяйки лавки (прилавок и покупатели)</label>
```

NNB_MODULES, исходная строка 21587:

```js
    { scope: 'chat', key: 'shopMode', label: '🏪 Лавка' },
```

renderDirection, исходная строка 21914:

```js
    $('#nnb_shop_mode_on').prop('checked', !!st?.direction?.shopMode).prop('disabled', !enabled);
```

placeMesButtons: сигнатура, исходная строка 25452:

```js
|${!!shopModeOn(st)}
```

placeMesButtons: оба селектора, исходная строка 25453:

```js
, .nnb-mes-customer
```

placeMesButtons: кнопка, исходная строка 25456:

```js
            if (lastBox.length && shopModeOn(st)) lastBox.prepend('<div class="mes_button nnb-mes-btn nnb-mes-customer fa-solid fa-bell-concierge interactable" title="Лавка: следующий покупатель" tabindex="0"></div>');
```

openMoreActionsPopup: кнопка, исходная строка 26047:

```js
        shopModeOn(store()) ? ['fa-bell-concierge', 'Лавка: следующий покупатель', () => nextShopCustomer()] : null,
```

Обработчик кнопки сообщения, исходная строка 26139:

```js
    $(document).on('click', '.nnb-mes-customer', function (e) {
        e.stopPropagation();
        nextShopCustomer();
    });
```

Обработчик галочки, исходная строка 26464:

```js
    $('#nnb_shop_mode_on').on('change', function () {
        const st = store();
        if (!st) return;
        st.direction.shopMode = $(this).prop('checked');
        placeMesButtons();
        saveDirectionSoon();
        updateInjection();
        renderPanel();
    });
```

Описание общего кошелька, исходная строка 5302:

```js
// ===================== 💰 Кошелёк и 🏪 Прилавок лавки =====================
```

renderBox: подсказка поиска, исходная строка 17595:

```js
«оптовая закупка у старьёвщика для лавки», «блошиный рынок»
```

renderBox: описание, исходная строка 17729:

```js
// 4. 🎁 Личная шкатулка (личные вещи, не для продажи)
```

chooseFind: уведомление о прилавке, исходная строка 16201:

```js
 Можно выставить на прилавок в один клик!
```

## 10. Мой дом

Чтобы восстановить функцию, верните фрагменты на указанные места. Данные старых чатов сохранены.

store: инициализация данных дома, исходная строка около 1687:

```js
    if (!st.home || typeof st.home !== 'object') {
        st.home = { roomName: 'Уютная комната', styleDesc: '', baseEn: '', image: '', placed: [] };
    }
    if (!Array.isArray(st.home.placed)) st.home.placed = [];
```

Перенос картинок старого дома в файлы, исходная строка около 13449:

```js
        if (st.home) {
            await offloadField(st.home, 'image');
            await offloadArray(st.home.images);
        }
```

После интерфейса: HOME_SPOTS, cropItemToDataUrl, drawHomeRoom, openHomeModal, исходная строка около 18746:

```js
// ===================== 🏠 Мой дом (Комната с расстановкой предметов за 0 токенов и картинкой по референсам) =====================
const HOME_SPOTS = [
    'на прикроватном столике',
    'на книжной полке',
    'на рабочем столе',
    'на подоконнике у окна',
    'на стене (как декор)',
    'на комоде у зеркала',
    'на журнальном столике',
];

// Вырезаем точную картинку предмета из общего листа в отдельный dataURL через canvas, чтобы передать генератору как референс!
async function cropItemToDataUrl(item) {
    if (!item?.image) return '';
    try {
        const srcDataUrl = await fileToDataUrl(item.image);
        const imgSrc = srcDataUrl || item.image;
        return await new Promise(resolve => {
            const img = new Image();
            img.crossOrigin = 'anonymous';
            img.onload = () => {
                try {
                    const W = img.naturalWidth || 512;
                    const H = img.naturalHeight || 512;
                    const c = item.crop || { x: 0, y: 0, w: 1, h: 1 };
                    const sx = Math.max(0, Math.round(c.x * W));
                    const sy = Math.max(0, Math.round(c.y * H));
                    const sw = Math.max(16, Math.min(W - sx, Math.round(c.w * W)));
                    const sh = Math.max(16, Math.min(H - sy, Math.round(c.h * H)));
                    const cv = document.createElement('canvas');
                    cv.width = 384;
                    cv.height = 384;
                    const g = cv.getContext('2d');
                    g.fillStyle = '#f4f1ee';
                    g.fillRect(0, 0, 384, 384);
                    const scale = Math.min(360 / sw, 360 / sh);
                    const dw = Math.round(sw * scale);
                    const dh = Math.round(sh * scale);
                    g.drawImage(img, sx, sy, sw, sh, Math.round((384 - dw) / 2), Math.round((384 - dh) / 2), dw, dh);
                    resolve(cv.toDataURL('image/png'));
                } catch (e) {
                    resolve(srcDataUrl || '');
                }
            };
            img.onerror = () => resolve(srcDataUrl || '');
            img.src = imgSrc;
        });
    } catch (e) {
        return '';
    }
}

async function drawHomeRoom(st, forceBaseReset = false) {
    if (!canDrawScene()) {
        toastr.warning('Выбери источник картинок в настройках «🎨 Картинки»', '🏠 Мой дом');
        return '';
    }
    if (!st.home) st.home = { roomName: st.worldProfile?.home || 'Моя комната', styleDesc: '', baseEn: '', image: '', placed: [] };
    const home = st.home;
    const sName = st.time?.date ? season(st.time.date).name : 'осень';
    const baseRoomEn = home.baseEn || `cozy detailed room interior (${home.roomName || st.worldProfile?.home || 'apartment bedroom and living area'}), warm inviting lighting, window with ${sName} view outside, bed, desk, shelves, nightstand`;

    const placedItems = (home.placed || []).map(p => {
        const it = (st.wardrobe?.box || []).find(x => x.id === p.itemId);
        return it ? { item: it, spot: p.spot } : null;
    }).filter(Boolean);

    const spotEnMap = {
        'на прикроватном столике': 'on the nightstand next to the bed',
        'на книжной полке': 'on the wooden bookshelf',
        'на рабочем столе': 'on the writing desk',
        'на подоконнике у окна': 'on the windowsill by the window',
        'на стене (как декор)': 'mounted/displayed on the wall',
        'на комоде у зеркала': 'on the dresser near the mirror',
        'на журнальном столике': 'on the coffee table',
    };

    const placedPromptParts = placedItems.map((p, idx) => {
        const itemEn = p.item.en || p.item.desc || p.item.title;
        const whereEn = spotEnMap[p.spot] || p.spot;
        return `${idx + 1}) ${itemEn} (${p.item.title}) placed ${whereEn}`;
    });

    const isNai = settings().imageSource === 'novelai';
    let resolvedBaseRoomEn = baseRoomEn;
    let resolvedPlacedParts = placedPromptParts;

    // Если выбран NovelAI, а стиль комнаты или названия предметов написаны по-русски — автоматически переводим их в точные английские теги интерьера Danbooru!
    if (isNai && (/[а-яА-ЯёЁ]/.test(resolvedBaseRoomEn) || placedItems.some(p => /[а-яА-ЯёЁ]/.test(p.item.en || p.item.desc || p.item.title)))) {
        try {
            const itemsListRu = placedItems.map((p, idx) => `${idx + 1}) "${p.item.title}" (${p.item.en || p.item.desc || p.item.title}) — location: ${spotEnMap[p.spot] || p.spot}`).join('\n');
            const trPrompt = `[OOC: Translate this room interior description and placed items into concise English Danbooru/NovelAI tags for an anime background illustration (scenery, indoors, no humans).
Room description: ${resolvedBaseRoomEn}
${itemsListRu ? `Placed items in the room:\n${itemsListRu}` : ''}
Reply strictly with one single line of English comma-separated tags describing the room architecture, lighting, furniture, and each placed item in its location. Do NOT include any people or characters.]`;
            const rawTr = await quietGenerateImagePrompt(trPrompt);
            const cleanedTr = String(rawTr || '').replace(/^(?:ROOM|PROMPT|SCENE)\s*[:：—–-]\s*/i, '').replace(/[\r\n]+/g, ', ').trim();
            if (cleanedTr && /[a-zA-Z]{4,}/.test(cleanedTr)) {
                resolvedBaseRoomEn = cleanedTr;
                resolvedPlacedParts = [];
            }
        } catch (e) {
            console.warn('[npc_notebook] room translation for NovelAI failed:', e);
        }
    }

    // Собираем картинки-референсы только для генераторов, поддерживающих редактирование интерьеров (НЕ для NovelAI Character Reference, который предназначен только для лиц людей!)
    const refImages = [];
    const refNotes = [];
    if (!isNai) {
        if (home.image && !forceBaseReset) {
            const roomDataUrl = await fileToDataUrl(home.image);
            if (roomDataUrl) {
                refImages.push(roomDataUrl);
                refNotes.push('Image #1 is the existing room interior: keep the exact same room architecture, furniture layout, camera angle, walls, window, and lighting.');
            }
        }
        for (const p of placedItems) {
            if (refImages.length >= 5) break;
            if (p.item.image) {
                const croppedUrl = await cropItemToDataUrl(p.item);
                if (croppedUrl) {
                    refImages.push(croppedUrl);
                    const whereEn = spotEnMap[p.spot] || p.spot;
                    refNotes.push(`Image #${refImages.length} is the exact visual reference for the item "${p.item.en || p.item.title}" — draw this exact item (matching its design, colors, and shape from the reference image) ${whereEn}.`);
                }
            }
        }
    }

    const refs = isNai
        ? { extraNeg: '1girl, 1boy, person, character, human, multiple girls, multiple boys, face, hands, text, watermark' }
        : (refImages.length ? {
            images: refImages,
            note: refNotes.join(' ') + ' Keep the room cohesive and natural.',
        } : null);

    const fullPrompt = cleanForCommand(
        (isNai ? 'no humans, scenery, indoors, detailed room interior, ' : `${ITEM_STYLE}, detailed cozy room interior illustration: `) +
        `${resolvedBaseRoomEn}. ` +
        (resolvedPlacedParts.length ? `Visible personal items arranged in the room: ${resolvedPlacedParts.join('; ')}. ` : '') +
        `No people, no characters, no text, no captions.`
    );

    const prevImg = home.image;
    const url = await drawPicture(fullPrompt, refs, 'landscape');
    if (url) {
        if (!Array.isArray(home.images)) home.images = [];
        if (prevImg && !home.images.includes(prevImg)) home.images.push(prevImg);
        if (!home.images.includes(url)) home.images.push(url);
        home.image = url;
        await ctx().saveMetadata();
    }
    return url;
}

async function openHomeModal() {
    const st = store();
    if (!st) return toastr.warning('Сначала открой чат', '🏠 Мой дом');
    if (!st.home || typeof st.home !== 'object') {
        st.home = { roomName: st.worldProfile?.home || 'Уютная комната', styleDesc: '', baseEn: '', image: '', images: [], placed: [] };
    }
    if (!Array.isArray(st.home.placed)) st.home.placed = [];
    if (!Array.isArray(st.home.images)) st.home.images = st.home.image ? [st.home.image] : [];
    (st.wardrobe?.box || []).forEach(item => {
        if (item && (typeof item.id !== 'number' || Number.isNaN(item.id))) {
            item.id = st.wardrobe.nextItemId++;
        }
    });

    const batchChecked = new Set();
    const batchSpotMap = new Map();

    const flushCheckedIntoPlaced = () => {
        let added = 0;
        batchChecked.forEach(itemId => {
            const spot = batchSpotMap.get(itemId) || HOME_SPOTS[0];
            const existing = st.home.placed.find(p => p.itemId === itemId);
            if (existing) {
                existing.spot = spot;
            } else {
                st.home.placed.push({ itemId, spot });
                added++;
            }
        });
        batchChecked.clear();
        return added;
    };

    const el = $('<div class="nnb-pop nnb-pop-visual"></div>');
    const renderRoomUI = () => {
        el.empty();
        const home = st.home;
        el.append($('<h3></h3>').text(`🏠 ${home.roomName || st.worldProfile?.home || 'Мой дом: Комната'}`));
        el.append('<div class="nnb-pop-sub">Отметь галочками вещи из шкатулки (или нажми «➕ Поставить» на нужной вещи), выбери для каждой место и обнови картинку комнаты! Все сгенерированные варианты комнаты сохраняются — между ними можно свободно переключаться.</div>');

        if (home.image) {
            const imgWrap = $('<div style="text-align:center; margin:8px 0;"></div>');
            const img = $('<img alt="Комната" style="max-width:100%; max-height:360px; border-radius:12px; border:2px solid var(--SmartThemeQuoteColor, #8b78c4); box-shadow:0 4px 16px rgba(0,0,0,0.3); cursor:pointer;">')
                .attr('src', home.image)
                .attr('title', 'Нажми, чтобы открыть во весь экран')
                .on('click', () => nnbOpenImageFull(home.image));
            imgWrap.append(img);

            const homeImgs = Array.isArray(home.images) && home.images.length ? home.images : [home.image];
            let curHomeIdx = homeImgs.indexOf(home.image);
            if (curHomeIdx < 0) curHomeIdx = homeImgs.length - 1;
            const isLastHome = curHomeIdx >= homeImgs.length - 1;
            const verRow = $('<div style="display:flex; justify-content:center; gap:6px; flex-wrap:wrap; margin-top:6px; align-items:center;"></div>');
            const prevHomeBtn = $(`<div class="menu_button" style="padding:3px 9px; font-size:0.82em; margin:0; ${curHomeIdx <= 0 ? 'opacity:0.35; pointer-events:none;' : ''}" title="Предыдущий вариант комнаты (◀)"><i class="fa-solid fa-chevron-left"></i></div>`).on('click', async () => {
                if (curHomeIdx <= 0) return;
                home.image = homeImgs[curHomeIdx - 1];
                await commit();
                renderRoomUI();
            });
            verRow.append(prevHomeBtn);
            homeImgs.forEach((imgUrl, vIdx) => {
                const isCur = imgUrl === home.image;
                const vBtn = $(`<div class="menu_button ${isCur ? 'nnb-btn-primary' : ''}" style="padding:3px 9px; font-size:0.8em; margin:0;">Вариант ${vIdx + 1}</div>`).on('click', async () => {
                    home.image = imgUrl;
                    await commit();
                    renderRoomUI();
                });
                verRow.append(vBtn);
            });
            const nextHomeBtn = $(`<div class="menu_button ${isLastHome ? 'nnb-btn-primary' : ''}" style="padding:3px 10px; font-size:0.82em; margin:0;" title="${isLastHome ? 'Сделать ещё одну генерацию комнаты по тому же промпту (▶)' : 'Следующий вариант комнаты (▶)'}"><i class="fa-solid fa-chevron-right"></i>${isLastHome ? ' + Ещё' : ''}</div>`).on('click', async () => {
                if (!isLastHome) {
                    home.image = homeImgs[curHomeIdx + 1];
                    await commit();
                    renderRoomUI();
                } else {
                    if (batchChecked.size > 0) {
                        flushCheckedIntoPlaced();
                        await commit();
                    }
                    await withBusy('🎨 Рисую ещё один вариант комнаты по тому же промпту…', async s2 => {
                        await drawHomeRoom(s2, false);
                    });
                    renderRoomUI();
                }
            });
            verRow.append(nextHomeBtn);
            imgWrap.append(verRow);
            el.append(imgWrap);
        } else {
            el.append('<div class="nnb-empty" style="text-align:center; padding:12px; border:1px dashed var(--SmartThemeBorderColor); border-radius:10px; margin:6px 0;">Картинка комнаты ещё не создана. Можешь сразу отметить предметы ниже и нажать «Расставить и нарисовать комнату»!</div>');
        }

        const drawBtns = $('<div class="nnb-pop-row" style="gap:8px; flex-wrap:wrap; margin-bottom:10px;"></div>');
        const updatePicBtn = $(`<div class="menu_button nnb-btn-primary"><i class="fa-solid fa-wand-magic-sparkles"></i> ${home.image ? 'Обновить картинку комнаты (по референсам)' : 'Нарисовать комнату'}</div>`).on('click', async () => {
            if (batchChecked.size > 0) {
                flushCheckedIntoPlaced();
                await commit();
            }
            const toastWait = toastr.info('Рисую интерьер комнаты с твоими предметами (предыдущая картинка тоже сохранится)…', '🏠 Мой дом', { timeOut: 60000 });
            try {
                await withBusy('🎨 Рисую комнату с твоими предметами…', async s2 => {
                    const ok = await drawHomeRoom(s2, false);
                    if (ok) toastr.success('Интерьер комнаты обновлён!', '🏠 Мой дом');
                });
            } catch (e) {
                if (!nnbIsStopError(e)) {
                    console.error('[npc_notebook] home image', e);
                    toastr.error(`Не удалось обновить картинку комнаты: ${escapeHtml(e?.message || e)}`, '🏠 Мой дом', { escapeHtml: false });
                }
            } finally {
                try { toastr.clear(toastWait); } catch (e) { /* ignore */ }
            }
            renderRoomUI();
        });
        const redrawNewBaseBtn = $('<div class="menu_button" title="Перерисовать базовый вид комнаты с нуля (предыдущий вариант тоже сохранится!)"><i class="fa-solid fa-rotate"></i> Новый ракурс с нуля</div>').on('click', async () => {
            if (batchChecked.size > 0) {
                flushCheckedIntoPlaced();
                await commit();
            }
            await withBusy('🎨 Рисую новый вид комнаты…', async s2 => {
                const ok = await drawHomeRoom(s2, true);
                if (ok) toastr.success('Новый интерьер комнаты готов (оба варианта сохранены)!', '🏠 Мой дом');
            });
            renderRoomUI();
        });
        const editStyleBtn = $('<div class="menu_button" title="Описать стиль комнаты для художника"><i class="fa-solid fa-pen"></i> Стиль интерьера</div>').on('click', async () => {
            const val = await askText('Опиши стиль комнаты (например «уютная мансарда с тёплым светом гирлянд, деревянными полками и большим окном»)', home.baseEn || home.roomName || '');
            if (val === null) return;
            home.baseEn = val.trim();
            await commit();
            renderRoomUI();
        });
        drawBtns.append(updatePicBtn, editStyleBtn);
        if (home.image) drawBtns.append(redrawNewBaseBtn);
        el.append(drawBtns);

        // Уже расставленные в комнате предметы
        const placedSec = $('<div class="nnb-note" style="padding:10px 12px; margin-bottom:10px;"></div>');
        placedSec.append($('<div style="font-weight:700; margin-bottom:6px;"></div>').text(`Сейчас стоит в комнате (${home.placed.length})`));
        if (!home.placed.length) {
            placedSec.append('<div class="nnb-npc-status">Пока ничего не выставлено. Отметь галочками вещи из шкатулки ниже или нажми «➕ Поставить»!</div>');
        } else {
            const pGrid = $('<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(210px, 1fr)); gap:8px;"></div>');
            home.placed.forEach((p, idx) => {
                const it = (st.wardrobe?.box || []).find(x => x.id === p.itemId);
                if (!it) return;
                const card = $('<div class="nnb-note" style="display:flex; gap:8px; align-items:center; margin:0; border-color:var(--SmartThemeQuoteColor, #8b78c4);"></div>');
                if (it.image) card.append(findThumb(it, '50px').css('flex-shrink', '0'));
                const info = $('<div style="flex:1; min-width:0;"></div>');
                info.append($('<div style="font-weight:600; font-size:0.9em;"></div>').text(it.title));
                info.append($('<div class="nnb-npc-status" style="font-size:0.78em;"></div>').text(p.spot));
                const removeBtn = $('<i class="fa-solid fa-xmark" style="cursor:pointer; padding:4px; opacity:0.75;" title="Убрать обратно в шкатулку"></i>').on('click', async () => {
                    home.placed.splice(idx, 1);
                    await commit();
                    renderRoomUI();
                });
                card.append(info, removeBtn);
                pGrid.append(card);
            });
            placedSec.append(pGrid);
        }
        el.append(placedSec);

        // Мультивыбор предметов из шкатулки для пакетной расстановки
        const placedIds = new Set(home.placed.map(p => p.itemId));
        const available = personalBoxItems(st).filter(x => !placedIds.has(x.id));
        const availSec = $('<div class="nnb-note" style="padding:10px 12px;"></div>');
        availSec.append($('<div style="font-weight:700; margin-bottom:6px;"></div>').text(`Вещи в шкатулке, которые можно поставить в комнату (${available.length})`));

        if (!available.length) {
            availSec.append('<div class="nnb-npc-status">Все вещи из шкатулки уже расставлены или шкатулка пока пуста.</div>');
        } else {
            const batchBar = $('<div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px; align-items:center;"></div>');
            const selectAllAvailBtn = $('<div class="menu_button" style="margin:0; padding:6px 10px;"><i class="fa-solid fa-check-double"></i> Выбрать все</div>');
            const placeOnlyBtn = $('<div class="menu_button" style="margin:0; padding:6px 12px;"></div>');
            const placeAndDrawBtn = $('<div class="menu_button nnb-btn-primary" style="margin:0; padding:6px 12px;"></div>');
            const updateBatchBtns = () => {
                const cnt = batchChecked.size;
                placeOnlyBtn.html(`<i class="fa-solid fa-couch"></i> Расставить выбранные (${cnt}) без перерисовки`);
                placeAndDrawBtn.html(`<i class="fa-solid fa-wand-magic-sparkles"></i> Расставить выбранные (${cnt}) и нарисовать комнату`);
                selectAllAvailBtn.html(cnt === available.length
                    ? '<i class="fa-solid fa-square-minus"></i> Снять отметки'
                    : `<i class="fa-solid fa-check-double"></i> Выбрать все (${available.length})`);
            };

            selectAllAvailBtn.on('click', () => {
                if (batchChecked.size === available.length) {
                    batchChecked.clear();
                } else {
                    available.forEach(it => batchChecked.add(it.id));
                }
                renderRoomUI();
            });

            const applyBatchToRoom = async (andDraw) => {
                if (!batchChecked.size) {
                    toastr.info('Сначала отметь галочками хотя бы один предмет ниже (или нажми «➕ Поставить» прямо на карточке предмета)!', '🏠 Мой дом');
                    return;
                }
                const addedCount = flushCheckedIntoPlaced();
                await commit();
                renderRoomUI();
                if (andDraw) {
                    await withBusy('🎨 Рисую комнату со всеми расставленными предметами…', async s2 => {
                        await drawHomeRoom(s2, false);
                    });
                    toastr.success(`Размещено предметов: ${addedCount}, картинка комнаты обновлена!`, '🏠 Мой дом');
                    renderRoomUI();
                } else {
                    toastr.success(`Размещено в комнате: ${addedCount} предм. (0 токенов)! Теперь они отображаются в блоке «Сейчас стоит в комнате» выше.`, '🏠 Мой дом');
                }
            };

            placeOnlyBtn.on('click', () => applyBatchToRoom(false));
            placeAndDrawBtn.on('click', () => applyBatchToRoom(true));
            batchBar.append(placeAndDrawBtn, placeOnlyBtn, selectAllAvailBtn);
            availSec.append(batchBar);

            const aGrid = $('<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(240px, 1fr)); gap:8px; max-height:340px; overflow-y:auto;"></div>');
            available.forEach((it, idx) => {
                if (!batchSpotMap.has(it.id)) batchSpotMap.set(it.id, HOME_SPOTS[idx % HOME_SPOTS.length]);
                const card = $('<div class="nnb-note" style="display:flex; flex-direction:column; gap:6px; margin:0; padding:8px; cursor:pointer;"></div>');
                const cb = $('<input type="checkbox" style="width:18px !important; height:18px !important; margin:0 !important; cursor:pointer; accent-color:var(--SmartThemeQuoteColor, #8b78c4); display:inline-block !important; opacity:1 !important; appearance:auto !important; -webkit-appearance:checkbox !important;">');

                const syncCardStyle = () => {
                    const checked = batchChecked.has(it.id);
                    card.css({
                        'border-color': checked ? 'var(--SmartThemeQuoteColor, #8b78c4)' : 'var(--SmartThemeBorderColor)',
                        'background': checked ? 'color-mix(in srgb, var(--SmartThemeQuoteColor, #8b78c4) 14%, transparent)' : '',
                    });
                    cb.prop('checked', checked);
                };

                const topRow = $('<div style="display:flex; gap:8px; align-items:center;"></div>');
                cb.on('click', e => e.stopPropagation());
                cb.on('change', function () {
                    if ($(this).prop('checked')) batchChecked.add(it.id);
                    else batchChecked.delete(it.id);
                    syncCardStyle();
                    updateBatchBtns();
                });
                topRow.append(cb);
                if (it.image) topRow.append(findThumb(it, '46px').css('flex-shrink', '0'));
                const info = $('<div style="flex:1; min-width:0;"></div>');
                info.append($('<div style="font-weight:600; font-size:0.9em;"></div>').text(it.title));
                if (it.desc) info.append($('<div class="nnb-npc-status" style="font-size:0.76em;"></div>').text(it.desc));
                topRow.append(info);

                const spotRow = $('<div style="display:flex; gap:6px; align-items:center;"></div>');
                const spotSel = $('<select class="text_pole" style="flex:1; margin:0; font-size:0.82em; padding:3px 6px;"></select>');
                HOME_SPOTS.forEach(sp => spotSel.append($('<option></option>').val(sp).text(`Куда: ${sp}`)));
                spotSel.val(batchSpotMap.get(it.id));
                spotSel.on('click', e => e.stopPropagation());
                spotSel.on('change', function () {
                    batchSpotMap.set(it.id, String($(this).val() || HOME_SPOTS[0]));
                    batchChecked.add(it.id);
                    syncCardStyle();
                    updateBatchBtns();
                });

                const placeSingleBtn = $('<div class="menu_button" style="margin:0; padding:3px 8px; font-size:0.8em; white-space:nowrap;" title="Сразу поставить этот предмет на выбранное место в комнате"><i class="fa-solid fa-plus"></i> Поставить</div>').on('click', async e => {
                    e.stopPropagation();
                    const spot = batchSpotMap.get(it.id) || HOME_SPOTS[0];
                    if (!home.placed.some(p => p.itemId === it.id)) {
                        home.placed.push({ itemId: it.id, spot });
                    }
                    batchChecked.delete(it.id);
                    await commit();
                    toastr.success(`«${escapeHtml(it.title)}» поставлено ${escapeHtml(spot)}!`, '🏠 Мой дом', { escapeHtml: false });
                    renderRoomUI();
                });

                spotRow.append(spotSel, placeSingleBtn);

                card.on('click', () => {
                    if (batchChecked.has(it.id)) batchChecked.delete(it.id);
                    else batchChecked.add(it.id);
                    syncCardStyle();
                    updateBatchBtns();
                });

                card.append(topRow, spotRow);
                syncCardStyle();
                aGrid.append(card);
            });
            updateBatchBtns();
            availSec.append(aGrid);
        }
        el.append(availSec);
    };

    renderRoomUI();
    await openPopup(el, true);
}

```

buildCharacterAndWardrobeView: кнопка дома, исходная строка около 20162:

```js
    headBtns.append($('<div class="menu_button nnb-btn-primary" style="padding:4px 10px; font-size:0.85em;" title="Открыть комнату дома и расставить предметы (0 токенов)"><i class="fa-solid fa-house-chimney"></i> Мой дом</div>').on('click', () => {
        if (opts.closeModal) opts.closeModal();
        closeBook();
        openHomeModal();
    }));
```

openMoreActionsPopup: плитка дома, исходная строка около 26045:

```js
        ['fa-house-chimney', 'Мой дом: комната и предметы', () => openHomeModal()],
```

processReplyTags: прежняя регулярная строка очистки, добавленная в пункте 8; исходная функция находится около строки 18158:

```js
    const legacyItemTag = /<!--[ \t]*(?:DROP_?ITEM|ITEM)(?:[ \t]*\[[^\]\r\n]*\])?[ \t]*[:：—–-][\s\S]*?-->|\[(?:DROP_?ITEM|ITEM)(?:[ \t]*\[[^\]\r\n]*\])?[ \t]*[:：—–-][^\]\r\n]*\]|^[ \t]*(?:DROP_?ITEM|ITEM)(?:[ \t]*\[[^\]\r\n]*\])?[ \t]*[:：—–-][^\r\n]*(?:\r?\n|$)/gim;
```

processReplyTags: прежний комментарий (создан в пункте 8):

```js
    // Удаляем старые служебные метки из обычного ответа, не затрагивая формат ITEM в гаче.
```

