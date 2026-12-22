#!/bin/bash
# NON lanciarlo di norma: basta node src/rapida_test.js (vedi CLAUDE.md). Solo se lo chiede l'utente.
# Tutte le prove del progetto in parallelo, quattro alla volta. Uso: bash prove.sh cartella_uscita [POR NED ...]
# Per i paesi elencati lancia anche check.js su ogni serie e decenni.js. Stampa l'esito di ognuna; il dettaglio è nei file della cartella.
O=$(realpath -m "$1"); shift; mkdir -p "$O"; rm -f "$O"/*.log; cd "$(dirname "$0")/../../src" || exit 1
{ for t in carriera_test coppe_test world_test $(ls *_test.js | sed "s/\.js//" | grep -vE "^(carriera|coppe|world)_test$") test; do echo "$t|node $t.js"; done
  [ $# -gt 0 ] && echo "decenni|node decenni.js $(IFS=,; echo "$*") 12 20"
  for c in "$@"; do
    for s in $(node -e 'console.log(Object.keys(require("./leagues.js")()).filter(k=>k.startsWith(process.argv[1])).join(" "))' "$c"); do echo "check_$s|LG=$s node check.js"; done; done
} | O="$O" xargs -P "$(nproc)" -I{} bash -c 'r="{}"; n=${r%%|*}; t=$SECONDS; if bash -c "${r#*|}" > "$O/$n.log" 2>&1; then e=ok; else e="FALLITA"; fi; if grep -qE "^(KO|NO) " "$O/$n.log"; then e="FALLITA"; fi; echo "$e $n $((SECONDS-t))s"'
