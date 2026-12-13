#!/usr/bin/env bash
# ビルド結果の確認。src/lib/apps.ts の全アプリのページと 404.html が書き出されているかを見る。
#   ./scripts/verify-build.sh            （build/ がある状態で）
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=build
fail=0
# apps.ts から slug（path があれば path、無ければ id）を取り出す。
slugs=$(node -e '
const s=require("fs").readFileSync("src/lib/apps.ts","utf8");
const blocks=s.split(/\n\t\{/).slice(1);
for (const b of blocks){const id=(b.match(/id:\s*'"'"'([^'"'"']+)'"'"'/)||[])[1];const p=(b.match(/path:\s*'"'"'([^'"'"']+)'"'"'/)||[])[1];if(id)console.log(p||id);}
')
[[ -n "$slugs" ]] || { echo "NG apps.ts からアプリを読めない" >&2; exit 1; }
for f in index.html privacy-policy.html terms-of-service.html app-ads.txt 404.html; do
  if [[ -f "$OUT/$f" ]]; then echo "OK $f"; else echo "NG $f がない"; fail=1; fi
done
for s in $slugs; do
  if [[ -f "$OUT/$s.html" ]]; then echo "OK $s.html"; else echo "NG $s.html がない"; fail=1; fi
done
exit $fail
