# Writes an AVIF copy next to every content picture (photos, product screens,
# farm close-ups, film posters). The site serves the AVIF where the browser
# takes it and the WebP otherwise (src/components/Img.jsx). Run after adding
# or changing a picture:
#   docker run --rm -v "$PWD/src/assets":/a alpine sh /a/../../scripts/images/avif.sh
# (or with the repo mounted at /r: sh /r/scripts/images/avif.sh /r/src/assets)
set -e
A=${1:-/a}
apk add -q libavif-apps imagemagick imagemagick-webp >/dev/null 2>&1
for f in "$A"/photos/*.webp "$A"/photos/kvi/*.webp "$A"/products/*.webp "$A"/valley/kamta-*.webp "$A"/valley/betari-*.webp ; do
  out="${f%.webp}.avif"
  [ "$out" -nt "$f" ] && continue
  magick "$f" /tmp/x.png
  avifenc -q 55 -s 6 /tmp/x.png "$out" >/dev/null
  # keep the AVIF only where it is clearly smaller
  if [ $(stat -c%s "$out") -gt $(( $(stat -c%s "$f") * 9 / 10 )) ]; then rm "$out"; fi
done
