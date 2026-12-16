#!/bin/sh
# Статические проверки Блокнота: node _tests/lint/run_all.sh (из папки расширения)
cd "$(dirname "$0")" || exit 1
for f in scope.js cyrillic_b.js cyrillic_w.js dead_code.js dead_settings_dups.js dup_names.js; do echo "== $f"; node "$f" || exit 1; done
