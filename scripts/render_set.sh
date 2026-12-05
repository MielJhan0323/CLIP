#!/bin/bash
# render_set.sh <PREFIX> <out_prefix> <Key>... : renders composition <PREFIX><Key> → out/<out_prefix>_<key>.mp4 (+ _4k, + _sheet.jpg)
# SPEED=1.2 scripts/render_set.sh … → speed + pitch up before 4K (BYB default from 2026-12-05)
# e.g. scripts/render_set.sh B40 b40 Patch Peyton   |   scripts/render_set.sh Asp aspire Mom Tour
cd /home/user/clip
P=$1; O=$2; shift 2
for k in "$@"; do n=${O}_$(echo $k | tr A-Z a-z); bash scripts/render.sh $P$k $n 2>&1 | grep -E "duration|Error"; [ -n "$SPEED" ] && bash scripts/speedpitch.sh out/$n.mp4 $SPEED && echo "sped: $(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$n.mp4) s"; bash scripts/finish_4k.sh out/$n.mp4 out/${n}_4k.mp4 >/dev/null 2>&1 && echo "$n 4k ok"; done
