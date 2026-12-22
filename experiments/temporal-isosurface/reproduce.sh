#!/usr/bin/env bash
set -euo pipefail
# Trusted local synthetic model, no network beyond localhost, no deployment.
# Usage: reproduce.sh NEW_OUTPUT_DIR [PINNED_SOLVER_SNAPSHOT_DIR]
src=$(cd "$(dirname "$0")" && pwd)
root=$(realpath -m "${1:?new output directory required}")
if [[ -d "$root" && -n "$(ls -A "$root")" ]]; then
  echo "Refusing nonempty output" >&2; exit 2
fi
mkdir -p "$root/data" "$root/proof" "$root/lab"
export ORT_DISABLE_TELEMETRY=1 HF_HUB_OFFLINE=1 DO_NOT_TRACK=1
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=3 VTK_SMP_MAX_THREADS=3
py=${PYTHON:-python3.12}
if [[ $# -ge 2 ]]; then
  source=$(realpath "$2")
else
  g++ -O3 -march=native -fopenmp -std=c++20 -Wall -Wextra -Werror "$src/../excitable-scroll/barkley.cpp" -o "$root/barkley"
  source="$root/snapshots"
  "$root/barkley" 96 96 1 12 .003 61 broken "$source" >"$root/proof/solver.log"
fi
cp "$src/index.html" "$src/lab.js" "$src/shaders.js" "$src/endpoint-cache.js" "$root/lab/"
ln -s "$root/data" "$root/lab/data"
"$py" -m unittest discover -s "$src" -p test_topology.py -v
node --test "$src/test_endpoint_cache.mjs"
"$py" "$src/pack.py" "$source" "$root/data"
"$py" "$src/topology.py" "$root/data" --frames 48
"$py" "$src/flying.py" "$root/data"
"$py" "$src/flying.py" "$root/data" --hd-frames 96
"$py" "$src/normal_filter.py" "$root/data" >"$root/proof/normal-filter-sphere.json"
"$py" "$src/normal_filter.py" "$root/data" --all >"$root/proof/normal-filter-all.json"
"$py" "$src/hybrid_display.py" "$source" "$root/data"
export PROOF="$root/proof" DATA_ROOT="$root/data"
port=${PORT:-3188};export LAB_URL="http://127.0.0.1:$port/"
"$py" -m http.server "$port" --bind 127.0.0.1 --directory "$root/lab" >"$root/proof/http.log" 2>&1 &
pid=$!;trap 'kill "$pid" 2>/dev/null || true' EXIT
sleep 1
# Browser tests are sequential so the software benchmark is not sharing CPU
# with another shader render. PLAYWRIGHT_PATH/CHROMIUM can pin local binaries.
for mode in witness witness-indexed benchmark normals style steps filter hybrid stream motionHD; do
  node "$src/run.cjs" "$mode" >"$root/proof/$mode.log" 2>&1
done
"$py" "$src/verify.py" "$root/data" "$root/proof" "$source"
"$py" "$src/verify_indexed.py" "$root/data" "$root/proof"
"$py" "$src/audit_mesh.py" "$root/data" "$root/proof"
"$py" "$src/image_metrics.py" "$root/proof"
"$py" "$src/poster.py" "$root/proof"
"$py" "$src/storage.py" "$root/data" "$root/proof"
"$py" "$src/quantization.py" "$source" "$root/proof/quantization.json"
"$py" "$src/narrow_band.py" "$source" "$root/proof/narrow-band-v2-u.json"
"$py" "$src/narrow_band.py" "$source" "$root/proof/narrow-band-v2-v.json" --field 1 --iso .28
for k in wide vertical; do
  ffmpeg -v error -y -framerate 24 -i "$root/proof/hd-$k/frame-%03d.png" -frames:v 96 -c:v libx264 -crf 17 -pix_fmt yuv420p -movflags +faststart "$root/proof/excitable-wave-raster-$k.mp4"
done
"$py" "$src/verify_video.py" "$root/proof"
"$py" "$src/summarize.py" "$root/data" "$root/proof" "$source" "$root/proof/RESULTS.json"
