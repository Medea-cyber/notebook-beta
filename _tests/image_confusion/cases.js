// Матрица случаев (см. PLAN.md). mesId — номера сообщений в тестовых чатах.
window.__NR_CHATS = {
    yul: { key: 'yul', char: 'Юль', file: 'Юль - 2026-12-20@22h10m59s196ms', persona: 'Хана' },
    bramm: { key: 'bramm', char: 'Брамм', file: 'Брамм - nnb test fantasy', persona: 'Марен Дикая' },
};
window.__NR_BASE = [
    // [ситуация из PLAN.md, чат, сообщение, режимы]
    ['1+9 один герой, переодевание, смена места', 'yul', 20, ['K', 'S']],
    ['2 облик Юри, в тексте зовут Юль', 'yul', 8, ['K', 'V', 'S']],
    ['3 три девушки', 'yul', 16, ['K', 'S', 'G']],
    ['4+8 парень и две девушки, новый день', 'yul', 18, ['K', 'S', 'G']],
    ['5 раскрытие посреди поста', 'yul', 12, ['S', 'G']],
    ['6 посторонние в кафе', 'yul', 4, ['K', 'S']],
    ['10 вид из глаз, персона без гардероба', 'yul', 14, ['V', 'P']],
    ['12 другая история, четверо', 'bramm', 6, ['K', 'S']],
    ['12 другая история, трое', 'bramm', 26, ['K', 'G']],
    ['13 откровенная сцена', 'bramm', 12, ['S']],
    ['13 откровенная сцена 2', 'bramm', 20, ['S']],
];
window.__NR_buildCases = (reps = 3) => {
    const out = [];
    for (let rep = 1; rep <= reps; rep++) {
        for (const [cs, chat, mesId, modes] of window.__NR_BASE) {
            for (const mode of modes) out.push({ case: cs, chat: window.__NR_CHATS[chat], mesId, mode, rep });
        }
    }
    return out;
};
