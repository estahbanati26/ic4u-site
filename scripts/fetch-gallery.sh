#!/usr/bin/env bash
# Downloads the job photos listed in components/photos.js from Thumbtack
# into public/gallery/<id>.jpg so the site can host them itself.
# Run from the repo root: bash scripts/fetch-gallery.sh
set -euo pipefail
mkdir -p public/gallery
ids=$(grep -o "'[0-9]\{15,\}'" components/photos.js | tr -d "'")
for id in $ids; do
  out="public/gallery/$id.jpg"
  [ -s "$out" ] && { echo "have $out"; continue; }
  curl -fsSL "https://production-next-images-cdn.thumbtack.com/i/$id/desktop/standard/fullscreen" -o "$out"
  echo "got  $out ($(wc -c < "$out") bytes)"
done
echo "Done. Now set SELF_HOSTED = true in components/photos.js and commit public/gallery/."
