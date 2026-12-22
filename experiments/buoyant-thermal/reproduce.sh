#!/usr/bin/env bash
set -euo pipefail
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=4
g++ -O3 -std=c++20 -Wall -Wextra -Werror -fopenmp volume.cpp -o volume
python -m unittest -v test_thermal
args=(--frames 61 --interval .0466666666667 --kappa .0008 --force 2.2)
python thermal.py multilo --n 96 --nu .006 "${args[@]}" --dt .018
python thermal.py multihi --n 96 --nu .032 "${args[@]}" --dt .018
python thermal.py coarse --n 72 --nu .006 "${args[@]}" --dt .018 --save-every 10
python thermal.py refine --n 112 --nu .006 "${args[@]}" --dt .012 --save-every 10
python thermal.py halfdt --n 96 --nu .006 "${args[@]}" --dt .009 --save-every 10
python thermal.py neutral --n 96 --nu .006 --kappa .0008 --force 0 --frames 61 --interval .0466666666667 --dt .018 --save-every 10
python thermal.py billows --n 112 --nu .006 "${args[@]}" --dt .012 --profile billows --diagnostics
python analyze.py
python optical_check.py
python render_series.py multilo low-render
python render_series.py multihi high-render
python render_series.py billows billows-render
python qmesh.py billows q-native
python verify_mesh.py
blender -b --factory-startup --disable-autoexec --python qmesh_blender.py -- q-native q-native-render 600 40 vortices.glb
blender -b --factory-startup --disable-autoexec --python verify_glb.py -- vortices.glb q-native/060.npz glb-verified.json
for c in viscosity schlieren vortices; do python compose.py "$c" final; done
python verify_motion.py
