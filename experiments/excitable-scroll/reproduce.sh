#!/usr/bin/env bash
set -euo pipefail
# Local, trusted synthetic inputs only. Use a new empty output directory.
src=$(cd "$(dirname "$0")" && pwd)
root=$(realpath -m "${1:?new output directory required}")
if [[ -e "$root" ]] && [[ -n "$(ls -A "$root")" ]]; then
  echo "Refusing a nonempty output directory" >&2; exit 2
fi
mkdir -p "$root/bin"
export OMP_NUM_THREADS="${OMP_NUM_THREADS:-6}"
export PYTHONPATH="$src"
export ORT_DISABLE_TELEMETRY=1 HF_HUB_OFFLINE=1 DO_NOT_TRACK=1
for pair in 'double' 'single BARKLEY_SINGLE' 'isotropic BARKLEY_ISOTROPIC' 'early BARKLEY_EARLY'; do
 read -r name flag <<< "$pair"
 extras=()
 if [[ -n "${flag:-}" ]]; then extras=(-D"$flag"); fi
 g++ -O3 -march=native -fopenmp -std=c++20 -Wall -Wextra -Werror "${extras[@]}" "$src/barkley.cpp" -o "$root/bin/barkley-$name"
done
g++ -O3 -march=native -fopenmp -std=c++20 -Wall -Wextra -Werror "$src/render_volume.cpp" -o "$root/bin/volume"
for name in double isotropic; do
 BARKLEY_BIN="$root/bin/barkley-$name" python3 -m unittest discover -s "$src" -p test_solver.py -v
done
run(){ local exe="$1" name="$2";shift 2; "$root/bin/barkley-$exe" "$@" "$root/$name" >"$root/$name.log"; }
run double planar 128 1 0 18 .003 91 broken
run double scroll 96 96 1 18 .003 91 broken
run double twist2 96 96 2 18 .003 91 broken
run double coarsebase 96 96 1 18 .003 10 broken
run double coarse 80 80 1 18 .003 10 broken
run double fine 112 112 1 18 .003 10 broken
run double fine144 144 144 1 18 .0025 10 broken
run double halfdt 96 96 1 18 .0015 10 broken
run double twist2-fine 112 112 2 18 .003 10 broken
run double twist2-halfdt 96 96 2 18 .0015 10 broken
run double diffusion-match 128 1 0 18 .003 91 broken-diffusion
"$root/bin/barkley-double" 128 1 0 18 .003 91 broken "$root/reactioncontrol" 0 .55 .05 .02 >"$root/reactioncontrol.log"
run double planar-coarse 96 1 0 18 .003 91 broken
run double planar-fine 160 1 0 18 .0015 91 broken
run isotropic iso96 96 96 1 18 .003 10 broken
run isotropic iso144 144 144 1 18 .0025 10 broken
run isotropic iso-twist2 96 96 2 18 .003 10 broken
for n in 48 64 96 128 192; do
 dt=.003; if [[ "$n" == 192 ]]; then dt=.0015; fi
 run double "disk7-$n" "$n" 1 0 2 "$dt" 41 disk
 run isotropic "disk19-$n" "$n" 1 0 2 "$dt" 41 disk
done
mkdir -p "$root/single"
# Compare integration precision using identical time stepping, retain only
# endpoints of the scratch single-precision runs to bound storage.
for row in 'planar 128 1 0' 'scroll 96 96 1' 'twist2 96 96 2'; do
 read -r name n nz twist <<< "$row"
 run single "single/$name" "$n" "$nz" "$twist" 18 .003 91 broken
 find "$root/single/$name" -name 'state-*.f32' ! -name 'state-0000.f32' ! -name 'state-0090.f32' -delete
done
python3 "$src/analysis.py" "$root" "$root/analysis.json"
python3 "$src/core_ring.py" "$root" "$root/core-ring.json"
for name in scroll twist2; do
 python3 "$src/extract.py" "$root/$name" "$root/mesh-$name"
 "$root/bin/volume" 96 600 "$root/$name" "$root/volume-$name" 4 .65
done
# Additional native early observations under the exact original clock.
for row in 'scroll 1' 'twist2 2'; do
 read -r name twist <<< "$row"
 run early "early-$name" 96 96 "$twist" 5 .003 26 broken
 python3 - "$root" "$name" <<'PY'
import sys,numpy as np
from pathlib import Path
root=Path(sys.argv[1]);name=sys.argv[2]
for i in range(26):
    j=i*4 if i<=15 else 60+(i-15)*2
    a=np.memmap(root/("early-"+name)/f"state-{j:04d}.f32",np.float32,mode="r")
    b=np.memmap(root/name/f"state-{i:04d}.f32",np.float32,mode="r")
    assert np.array_equal(a,b),(name,i,j)
print(name,"26 byte-identical common state arrays")
PY
 "$root/bin/volume" 96 600 "$root/early-$name" "$root/volume-early-$name" 4 .65
 find "$root/early-$name" -name 'state-*.f32' ! -name 'state-0000.f32' ! -name 'state-0080.f32' -delete
done
for k in 20 55 90; do
 "$root/bin/volume" 96 600 "$root/scroll" "$root/volume-ref" 4 .35 "$k"
done
python3 "$src/controls.py" "$root" "$root/bin"
blender -b --factory-startup --disable-autoexec -noaudio -t 6 --python "$src/render_mesh.py" -- "$root/mesh-scroll" "$root/render-scroll"
blender -b --factory-startup --disable-autoexec -noaudio -t 6 --python "$src/verify_glb.py" -- "$root/render-scroll/wavefront-final.glb" "$root/mesh-scroll/mesh-0090.npz" "$root/glb-verified.json"
python3 "$src/compare.py" "$root" "$root/final" --mode all
python3 "$src/benchmark.py" "$root/bin" "$root/stencil-benchmark.json" --threads 6
