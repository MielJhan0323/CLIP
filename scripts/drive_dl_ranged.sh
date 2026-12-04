#!/bin/bash
# Download a big public Google Drive file in 50 MB ranged chunks (works when the plain download shows "Quota exceeded").
# Usage: scripts/drive_dl_ranged.sh <id> <out file>
id=$1; out=$2; U="https://drive.usercontent.google.com/download?id=$id&export=download&confirm=t"; C=50000000
tot=$(curl -sL -r 0-0 -D - -o /dev/null "$U" | grep -i '^content-range' | tail -1 | sed 's#.*/##' | tr -d '\r')
[ -z "$tot" ] && { echo "FAILED $out (no size)"; exit 1; }
tmp="$out.parts"; mkdir -p "$tmp"; i=0
for ((s=0; s<tot; s+=C)); do e=$((s+C-1)); [ $e -ge $tot ] && e=$((tot-1)); p=$(printf "%s/%05d" "$tmp" $i)
  want=$((e-s+1)); for try in 1 2 3 4 5; do [ "$(stat -c%s "$p" 2>/dev/null)" = "$want" ] && break; curl -sL -r $s-$e -o "$p" "$U"; [ "$(stat -c%s "$p" 2>/dev/null)" = "$want" ] || sleep $((try*5)); done
  [ "$(stat -c%s "$p" 2>/dev/null)" = "$want" ] || { echo "FAILED $out chunk $i"; exit 1; }; i=$((i+1)); done
cat "$tmp"/* > "$out" && rm -rf "$tmp" && echo "OK $out $tot bytes $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out")"
