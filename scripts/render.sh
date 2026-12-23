#!/bin/bash
# render <Comp> <name>: remotion render → limiter → QC (duration, volume, contact sheet). Recreated 2026-12-01 (fresh container).
cd /home/user/clip || exit 1
C=$1; N=$2; B=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell
npx remotion render src/index.ts "$C" "out/raw_$N.mp4" --concurrency=${CONC:-$(nproc)} --x264-preset=veryfast --browser-executable="$B" --log=error --timeout=120000 ${RX:-} || exit 1
ffmpeg -v error -y -i "out/raw_$N.mp4" -c:v copy -af alimiter=limit=0.89:level=disabled -c:a aac -b:a 192k "out/$N.mp4" && rm -f "out/raw_$N.mp4"
echo "duration: $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$N.mp4) s"
ffmpeg -nostats -i "out/$N.mp4" -af volumedetect -f null - 2>&1 | grep -E "mean_volume|max_volume"
ffmpeg -v error -y -i "out/$N.mp4" -vf "fps=1.5,scale=180:-1,tile=6x6" -frames:v 1 "out/${N}_sheet.jpg"
echo "sheet: out/${N}_sheet.jpg"
