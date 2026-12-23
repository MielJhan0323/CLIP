#!/bin/bash
# render_chunks.sh <Comp> <out_name> : render in ~10 s chunks (low disk makes long Chrome renders fail), concat, limiter, 4K
cd /home/user/clip || exit 1
C=$1; N=$2; B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
T=$(mktemp -d -p /tmp/claude-0); D=$(npx remotion compositions src/index.ts 2>/dev/null | awk -v c="$C" '$1==c{print $4}')
[ -z "$D" ] && { echo "no comp $C"; exit 1; }
: > "$T/list.txt"; s=0
while [ $s -lt $D ]; do e=$((s+299)); [ $e -ge $D ] && e=$((D-1))
  for try in 1 2 3; do npx remotion render src/index.ts "$C" "$T/p_$s.mp4" --frames=$s-$e --x264-preset=veryfast --browser-executable="$B" --log=error --timeout=120000 >/dev/null 2>&1 && break; done
  [ -f "$T/p_$s.mp4" ] || { echo "chunk $s-$e failed"; exit 1; }
  echo "file '$T/p_$s.mp4'" >> "$T/list.txt"; s=$((e+1)); done
ffmpeg -v error -y -f concat -safe 0 -i "$T/list.txt" -c:v copy -af alimiter=limit=0.89:level=disabled -c:a aac -b:a 192k "out/$N.mp4" && bash scripts/finish_4k.sh "out/$N.mp4" "out/${N}_4k.mp4" >/dev/null 2>&1 && echo "$N 4k ok $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/${N}_4k.mp4)"
rm -f "out/$N.mp4"; rm -rf "${T:?}"
