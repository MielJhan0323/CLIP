#!/bin/bash
# render_set.sh <PREFIX> <out_prefix> <Key>... : renders composition <PREFIX><Key> → out/<out_prefix>_<key>.mp4 (+ _4k, + _sheet.jpg)
# e.g. scripts/render_set.sh B40 b40 Patch Peyton   |   scripts/render_set.sh Asp aspire Mom Tour
cd /home/user/clip
P=$1; O=$2; shift 2
for k in "$@"; do n=${O}_$(echo $k | tr A-Z a-z); bash scripts/render.sh $P$k $n 2>&1 | grep -E "duration|Error"; bash scripts/finish_4k.sh out/$n.mp4 out/${n}_4k.mp4 >/dev/null 2>&1 && echo "$n 4k ok"; done
