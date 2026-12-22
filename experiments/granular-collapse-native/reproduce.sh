#!/usr/bin/env bash
set -euo pipefail
# From a clean directory containing these source files. No network.
g++ -O3 -std=c++20 -Wall -Wextra -Werror dem.cpp -o dem
g++ -O3 -std=c++20 -Wall -Wextra -Werror tests.cpp -o tests
./tests
g++ -O3 -std=c++20 -fopenmp -Wall -Wextra -Werror grain_trace.cpp -o grain_trace
g++ -O3 -std=c++20 -fopenmp -Wall -Wextra -Werror optical_tests.cpp -o optical_tests
./optical_tests
./dem 42 360 60 .0105 sim
./dem 42 360 60 .0105 rough-sim rough
./dem 43 360 60 .0105 rough-replicate rough
python analyze.py
MPLCONFIGDIR=/tmp python plot_metrics.py
./grain_trace rough-sim/low/frames.bin motion-low 0 60 600 600 1 1 1 0
./grain_trace rough-sim/high/frames.bin motion-high 0 60 600 600 1 1 1 0
./grain_trace rough-sim/high/frames.bin motion-macro 0 30 720 720 2 1 1 1
./grain_trace rough-sim/high/frames.bin peak-sharp 4 4 900 900 2 1 2 1
./grain_trace rough-sim/high/frames.bin peak-shutter 4 4 900 900 2 1 1 1
ffmpeg -hide_banner -loglevel error -y -i peak-sharp/004.ppm peak-sharp.png
ffmpeg -hide_banner -loglevel error -y -i peak-shutter/004.ppm peak-shutter.png
python compose.py
ffmpeg -hide_banner -loglevel error -y -framerate 24 -i motion-macro/%03d.ppm -c:v libx264 -crf 17 -pix_fmt yuv420p -movflags +faststart Granular-macro.mp4
python verify_motion.py
# Optional independent offline renderer (Blender 4.3.2 tested).
if [[ ${1:-} == --cycles ]]; then
 blender -b --factory-startup --disable-autoexec --python cycles_grains.py -- rough-sim/high/frames.bin cycles-granular-final.png 30
fi
