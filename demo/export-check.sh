#!/bin/sh
# Builds the playground's React exports in a fresh Vite React TS app, with React 19 and then React 18.
set -e
cd /home/node && rm -rf ex && mkdir ex && cd ex
npm create vite@6.5.0 app -- --template react-ts > /dev/null 2>&1
cd app && npm i --no-audit --no-fund > /dev/null 2>&1
npm i --no-audit --no-fund github:jawadjalal/transcript > /dev/null 2>&1
for R in 19 18; do
  if [ $R = 18 ]; then npm i --no-audit --no-fund react@18.3.1 react-dom@18.3.1 @types/react@18.3.12 @types/react-dom@18.3.1 > /dev/null 2>&1; fi
  echo "react $(node -p 'require("react/package.json").version')"
  for V in live block; do
    cp /home/node/tx/export/$V.tsx src/App.tsx
    rm -rf dist node_modules/.tmp
    if npx tsc -b > tsc.log 2>&1 && npx vite build > vite.log 2>&1; then echo "  $V: tsc -b and vite build pass"; else echo "  $V: FAIL"; cat tsc.log vite.log | tail -20; fi
  done
done
echo EXPORT_DONE
