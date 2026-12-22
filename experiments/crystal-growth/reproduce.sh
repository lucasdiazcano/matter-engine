#!/bin/bash
set -euo pipefail
export OPENBLAS_NUM_THREADS=1
g++ -O3 -std=c++20 -fopenmp -Wall -Wextra -Werror snow.cpp -o snow-new
g++ -O3 -std=c++20 -fopenmp -Wall -Wextra -Werror tests.cpp -o tests
g++ -O3 -std=c++20 -fopenmp -Wall -Wextra -Werror ice_trace.cpp -o ice_trace
g++ -O3 -std=c++20 -fopenmp -Wall -Wextra -Werror optics_test.cpp -o optics_test
./tests
./optics_test
python mesh.py
for m in 0 1 2 3; do ./snow-new 81 25 4000 "$m" 100 "run$m" > "run$m.log"; done
for m in 0 1 3; do ./snow-new 181 31 14000 "$m" 100 "full$m" > "full$m.log"; done
./snow-new 101 51 8000 4 100 col4 > col4.log
./snow-new 241 31 11000 0 100 refined0 > refined0.log
python metrics.py
python additional_metrics.py
python projection.py
bash run_motion.sh
python verify_motion.py
blender -b --factory-startup --disable-autoexec -t 4 --python-exit-code 1 --python glb_export.py -- col4/crystal.csv Ice-Column.glb 2800 .12
blender -b --factory-startup --disable-autoexec -t 4 --python-exit-code 1 --python glb_export.py -- full0/crystal.csv Ice-Branching-Plate.glb 4057 .037
python verify_glb.py
blender -b --factory-startup --disable-autoexec -t 4 --python-exit-code 1 --python reimport.py -- Ice-Column.glb Ice-Branching-Plate.glb > reimport.log 2>&1
python compose_witness.py
