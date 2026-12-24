#!/usr/bin/env bash
# Downloads the site photos from Unsplash's image CDN (free Unsplash License) into $1/img at build time.
# A photo that fails to download is skipped; the page falls back to the brand gradient.
set -u
OUT="${1:-dist}/img"
mkdir -p "$OUT"
while read -r name id; do
  [ -z "$name" ] && continue
  tmp="$OUT/$name.tmp"
  if curl -fsSL -m 60 -A "Mozilla/5.0 (bison-site-build)" \
      "https://images.unsplash.com/$id?ixlib=rb-4.1.0&q=80&fm=jpg&crop=entropy&cs=srgb&w=1920" -o "$tmp"; then
    if [ "$(head -c 3 "$tmp" | od -An -tx1 | tr -d ' \n')" = "ffd8ff" ]; then
      mv "$tmp" "$OUT/$name.jpg"
      echo "fetch-images: $name ok ($(wc -c < "$OUT/$name.jpg") bytes)"
      continue
    fi
  fi
  rm -f "$tmp"
  echo "fetch-images: $name FAILED (id $id)"
done <<'LIST'
herd photo-1742902981629-5aaff2acc4d3
lone photo-1759034577150-a833e4bf06ce
fur photo-1741567462547-e0380a94d42c
switch photo-1682559736721-c2e77ff4c650
racks photo-1762163516269-3c143e04175c
engineer photo-1573164713988-8665fc963095
LIST
exit 0
