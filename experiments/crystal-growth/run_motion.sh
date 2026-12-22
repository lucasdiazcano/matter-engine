#!/bin/bash
set -euo pipefail
# Each frame evaluates actual solved attachment times. No interpolation.
for mode in col plate0 plate1; do
 case $mode in
   col) src=col4/crystal.csv; end=2800; sc=.12; cam=column;;
   plate0) src=full0/crystal.csv; end=4057; sc=.037; cam=plate;;
   plate1) src=full1/crystal.csv; end=5083; sc=.037; cam=plate;;
 esac
 steps=$(python -c "print(','.join(str(round(i*$end/47)) for i in range(48)))")
 blender -b --factory-startup --disable-autoexec -t 4 --python-exit-code 1 --python export_sequence.py -- "$src" "mesh-$mode" "$steps" "$sc" > "mesh-$mode.log" 2>&1
 mkdir "frames-$mode"
 for b in "mesh-$mode"/*.bin; do
    k=${b##*/}; k=${k%.bin}
    ./ice_trace "$b" "frames-$mode/$k.ppm" 480 2 1 "$cam" >>"trace-$mode.log"
 done
 ffmpeg -v error -framerate 24 -i "frames-$mode/%03d.ppm" -c:v libx264 -crf 14 -pix_fmt yuv420p -movflags +faststart -threads 2 "growth-$mode.mp4"
done
