#!/bin/sh
# Регрессия Блокнота: lint, цитаты, t_* против эталонов в _tests/baselines (время и случайные раскладки не сравниваются)
cd "$(dirname "$0")/.." || exit 1
T=_tests; OUT=${TMPDIR:-/tmp}/nnb_regress; mkdir -p "$OUT"; fail=0
if node --check index.js; then echo SYNTAX_OK; else echo SYNTAX_ERROR; exit 1; fi
sh $T/lint/run_all.sh 2>&1 | grep -E "PROBLEMS|UNUSED top|never used:|dup top|duplicate object"
node $T/r_e2e2.js > "$OUT/e2e.txt" 2>&1; if [ -s "$OUT/e2e.txt" ] && cmp -s "$OUT/e2e.txt" $T/out_new2.txt; then echo QUOTES_SAME; else echo QUOTES_DIFF; fail=1; fi
: "${NNB_CHAT:=_tests/fixtures/chat_fantasy.jsonl}"; export NNB_CHAT
for t in t_nsfw t_p3 t_looks t_cloak t_lastlook t_soft t_outfit_stale t_worn t_rel; do
  [ -s $T/baselines/$t.out ] || { echo "$t: NO BASELINE"; fail=1; continue; }
  timeout 120 node $T/$t.js > "$OUT/$t.new" 2>&1; r=$?
  sed 's/\[[0-9:]*\]//' $T/baselines/$t.out | grep -v LAYOUTS > "$OUT/a.txt"; sed 's/\[[0-9:]*\]//' "$OUT/$t.new" | grep -v LAYOUTS > "$OUT/b.txt"
  if [ $r -eq 0 ] && cmp -s "$OUT/a.txt" "$OUT/b.txt"; then echo "$t: same"; else echo "$t: CHANGED (exit $r)"; diff "$OUT/a.txt" "$OUT/b.txt" | head -6 | cut -c1-240; fail=1; fi
done
exit $fail
