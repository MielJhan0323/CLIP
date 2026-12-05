#!/bin/bash
# speedpitch.sh in.mp4 [factor=1.2] : speed up video + pitch up audio together (nightcore style), in place
# BYB rule 2026-12-05 (user ref vault/.../Viral wins/2026-12-05_ref_speedup_pitch.mp4)
I=$1; K=${2:-1.2}; T="${I%.mp4}.__sp.mp4"
SR=$(ffprobe -v error -select_streams a:0 -show_entries stream=sample_rate -of csv=p=0 "$I"); SR=${SR:-48000}
ffmpeg -v error -y -i "$I" -filter_complex "[0:v]setpts=PTS/$K[v];[0:a]asetrate=$SR*$K,aresample=$SR[a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 16 -c:a aac -b:a 192k "$T" && mv "$T" "$I"
