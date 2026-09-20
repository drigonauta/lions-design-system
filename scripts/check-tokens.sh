#!/usr/bin/env bash
# falha se gold/teal/navy-v1 aparecer fora do bloco aposentado.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

FAIL=0
# gold, navy v1, teal — permitidos só em tokens-lions.json (mapa aposentado)
# e no comentário --gold-aposentado de tokens-lions.css
while IFS= read -r file; do
  case "$file" in
    tokens/tokens-lions.json|tokens/tokens-lions.css) continue ;;
  esac
  if grep -Eiq '#C9A84C|#080[Dd]1[Aa]|#00[Ee]5[Cc]0|#00e5c0' "$file"; then
    echo "FAIL $file: hex aposentado (gold/navy-v1/teal) fora do mapa."
    FAIL=1
  fi
done < <(find tokens componentes index.html -type f \( -name '*.css' -o -name '*.js' -o -name '*.html' -o -name '*.json' \))

if grep -q "simbolo-gold" tokens/tailwind.lions.js; then
  echo "FAIL tailwind.lions.js ainda expõe simbolo-gold"
  FAIL=1
fi

if grep -n 'data-tema="noite"' componentes/componentes.html >/dev/null; then
  echo "FAIL componentes.html ainda usa data-tema=noite"
  FAIL=1
fi

if [[ $FAIL -ne 0 ]]; then
  exit 1
fi
echo "ok — rampa 360, sem ouro em código vivo."
