#!/usr/bin/env bash
# Downloads the site photos from Unsplash (free Unsplash License) into $1/img at build time.
# A photo that fails to download is skipped; the page falls back to the brand gradient.
set -u
OUT="${1:-dist}/img"
mkdir -p "$OUT"
while read -r name id; do
  [ -z "$name" ] && continue
  tmp="$OUT/$name.tmp"
  if curl -fsSL -m 60 -A "Mozilla/5.0 (bison-site-build)" \
      "https://unsplash.com/photos/$id/download?force=true&w=1920" -o "$tmp"; then
    if [ "$(head -c 3 "$tmp" | od -An -tx1 | tr -d ' \n')" = "ffd8ff" ]; then
      mv "$tmp" "$OUT/$name.jpg"
      echo "fetch-images: $name ok ($(wc -c < "$OUT/$name.jpg") bytes)"
      continue
    fi
  fi
  rm -f "$tmp"
  echo "fetch-images: $name FAILED (id $id)"
done <<'LIST'
herd 9aTq1QcnJek
lone jajutfiRKkQ
fur NjkDv4LFsMU
wires T-IN5o3kxyA
racks VHmBX7FnXw0
laptop glRqyWJgUeY
serverroom aWslrFhs1w4
LIST
exit 0
