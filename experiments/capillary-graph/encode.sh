#!/bin/sh
set -eu
cd ../evidence
for a in H V; do
 mkdir -p "seq-$a"
 for mode in y loop; do
  offset=0; if [ "$mode" = loop ]; then offset=145; fi
  i=0; while [ "$i" -lt 145 ]; do
   source=$(printf '%s-%s-%03d.png' "$a" "$mode" "$i")
   target=$(printf '%04d.png' "$((offset+i))")
   ln -sf "../$a/$source" "seq-$a/$target"
   i=$((i+1))
  done
 done
 ffmpeg -hide_banner -loglevel error -framerate 24 -i "seq-$a/%04d.png" -c:v libx264 -preset medium -threads 3 -crf 17 -pix_fmt yuv420p -movflags +faststart -y "Capillary-Graph-$a.mp4"
 ffmpeg -hide_banner -loglevel error -i "Capillary-Graph-$a.mp4" -framerate 24 -i "seq-$a/%04d.png" -lavfi "[0:v][1:v]ssim=stats_file=ssim-$a.txt" -f null -
 ffmpeg -v error -i "Capillary-Graph-$a.mp4" -f framemd5 -y "$a.md5"
 ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration,nb_frames -of json "Capillary-Graph-$a.mp4" > "probe-$a.json"
 ffmpeg -v error -i "Capillary-Graph-$a.mp4" -vf "select='eq(n,0)+eq(n,72)+eq(n,144)+eq(n,145)+eq(n,217)+eq(n,289)',scale=640:-2,tile=2x3" -frames:v 1 -y "decoded-$a.png"
done
