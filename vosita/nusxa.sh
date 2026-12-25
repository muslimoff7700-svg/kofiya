#!/bin/sh
# Нусха рақамини index.html ва nusxa.js да бирга оширади
cd "$(dirname "$0")/.." || exit 1
n=$(sed -n 's/.*AK_NUSXA = "\([0-9]*\)".*/\1/p' nusxa.js)
m=$((n + 1))
sed -i.bak "s/window.AK = { V: \"$n\" }/window.AK = { V: \"$m\" }/" index.html && rm index.html.bak
echo "window.AK_NUSXA = \"$m\";" > nusxa.js
grep -q "V: \"$m\"" index.html && echo "Нусха: $m" || { echo "index.html да рақам топилмади"; exit 1; }
