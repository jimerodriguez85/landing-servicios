#!/usr/bin/env bash
# Genera los videos promocionales (vertical y horizontal) a partir de la página.
# Requisitos: Node, ffmpeg y Playwright (npm i -D playwright && npx playwright install chromium).
set -euo pipefail
cd "$(dirname "$0")/../.."
OUT="${1:-videos}"
mkdir -p "$OUT"
npm run build
npx vite preview --port 4173 >/dev/null 2>&1 &
PREVIEW=$!
trap 'kill $PREVIEW' EXIT
sleep 2
for MODO in vertical horizontal; do
  rm -rf "$OUT/cuadros-$MODO"
  node scripts/video/grabar.cjs "$OUT/cuadros-$MODO" "$MODO"
  ffmpeg -y -loglevel error -framerate 30 -i "$OUT/cuadros-$MODO/f%04d.jpg" \
    -f lavfi -i anullsrc=channel_layout=stereo:sample_rate=48000 -shortest \
    -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 64k -movflags +faststart \
    "$OUT/trebol-rojo-$MODO.mp4"
  rm -rf "$OUT/cuadros-$MODO"
  echo "Listo: $OUT/trebol-rojo-$MODO.mp4"
done
