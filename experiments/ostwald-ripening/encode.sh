#!/bin/sh
set -eu
for F in H V; do
 ffmpeg -v error -y -threads 2 -framerate 24 -i "../evidence/final/$F/%04d.png" -c:v libx264 -threads 3 -crf 15 -preset fast -pix_fmt yuv420p -movflags +faststart -an "../deliver/Ripening-$F.mp4"
done
