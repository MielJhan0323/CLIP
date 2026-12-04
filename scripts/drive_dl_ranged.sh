#!/bin/bash
# Download a big public Google Drive file in 5 MB ranged chunks, 2 in parallel (plain downloads and chunks over ~25 MB
# return the "Quota exceeded" page; 5 MB ranges go through). Usage: scripts/drive_dl_ranged.sh <id> <out file>
id=$1; out=$2; U="https://drive.usercontent.google.com/download?id=$id&export=download&confirm=t"; C=5000000
tot=$(curl -sL -r 0-0 -D - -o /dev/null "$U" | grep -i '^content-range' | tail -1 | sed 's#.*/##' | tr -d '\r')
[ -z "$tot" ] && { echo "FAILED $out (no size)"; exit 1; }
tmp="$out.parts"; mkdir -p "$tmp"
get() { local s=$1 tot=$2 U=$3 tmp=$4 C=$5; local e=$((s+C-1)); [ $e -ge $tot ] && e=$((tot-1)); local p=$(printf "%s/%08d" "$tmp" $((s/C))) want=$((e-s+1))
  for try in $(seq 1 30); do [ "$(stat -c%s "$p" 2>/dev/null)" = "$want" ] && return 0; curl -sL -r $s-$e -o "$p" "$U"; [ "$(stat -c%s "$p" 2>/dev/null)" = "$want" ] || sleep 10; done; return 1; }
export -f get
seq 0 $C $((tot-1)) | xargs -P 2 -I{} bash -c "get {} $tot '$U' '$tmp' $C" || { echo "FAILED $out"; exit 1; }
cat "$tmp"/* > "$out" && [ "$(stat -c%s "$out")" = "$tot" ] && rm -rf "$tmp" && echo "OK $out $tot bytes $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out")" || echo "FAILED $out (size)"
