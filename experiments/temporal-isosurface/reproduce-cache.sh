#!/usr/bin/env bash
set -euo pipefail
# A/B from the exact prior Git revision. Generated data live outside the repo.
# Usage: reproduce-cache.sh NEW_OUTPUT_DIR
src=$(cd "$(dirname "$0")" && pwd)
repo=$(git -C "$src" rev-parse --show-toplevel)
root=$(realpath -m "${1:?new output directory required}")
if [[ -d "$root" && -n "$(ls -A "$root")" ]]; then echo "Refusing nonempty output" >&2; exit 2; fi
mkdir -p "$root/data" "$root/proof" "$root/web"
export OMP_NUM_THREADS=3 OPENBLAS_NUM_THREADS=1 VTK_SMP_MAX_THREADS=3
export ORT_DISABLE_TELEMETRY=1 HF_HUB_OFFLINE=1 DO_NOT_TRACK=1
py=${PYTHON:-python3.12}
g++ -O3 -march=native -fopenmp -std=c++20 -Wall -Wextra -Werror "$src/../excitable-scroll/barkley.cpp" -o "$root/barkley"
"$root/barkley" 96 96 1 12 .003 61 broken "$root/snapshots" >"$root/proof/solver.log"
"$py" -m unittest discover -s "$src" -p test_topology.py -v
node --test "$src/test_endpoint_cache.mjs"
"$py" "$src/pack.py" "$root/snapshots" "$root/data"
# The HD path constructs its own clock; flying.py requires the clock file.
printf '[]\n' >"$root/data/barkley96/topology.json"
"$py" "$src/flying.py" "$root/data" --hd-frames 96
cp "$src/index.html" "$src/lab.js" "$src/shaders.js" "$src/endpoint-cache.js" "$root/web/"
ln -s "$root/data" "$root/web/data"
parent=c9194abb282733f5ee5218ada71a435c44cc5725
for file in lab.js shaders.js index.html; do
 git -C "$repo" show "$parent:experiments/temporal-isosurface/$file" >"$root/web/baseline-$file"
done
mv "$root/web/baseline-shaders.js" "$root/web/shaders-baseline.js"
sed -i.bak "s|'./shaders.js'|'./shaders-baseline.js'|" "$root/web/baseline-lab.js"
mv "$root/web/baseline-lab.js" "$root/web/lab-baseline.js"
sed 's/src="lab.js"/src="lab-baseline.js"/' "$root/web/baseline-index.html" >"$root/web/baseline.html"
# Inject only identical measurement code, preserving all baseline draw/load logic.
"$py" - "$root/web" <<'PY'
from pathlib import Path
import sys
root=Path(sys.argv[1]);new=(root/'lab.js').read_text()
f=new[new.index('async function playbackFrame('):new.index('const enqueue=serialQueue();')]
p=root/'lab-baseline.js';p.write_text(p.read_text().replace('window.lab={',f+'window.lab={playbackFrame,'))
PY
port=${PORT:-3188};export LAB_URL="http://127.0.0.1:$port/" PROOF="$root/proof"
"$py" "$src/cache-server.py" "$root/web" --port "$port" >"$root/proof/http.log" 2>&1 &
pid=$!;trap 'kill "$pid" 2>/dev/null || true' EXIT
sleep 1
node "$src/cache-benchmark.cjs" | tee "$root/proof/benchmark.log"
node "$src/cache-regression.cjs" | tee "$root/proof/regression.log"
PROOF="$root/proof/mobile" WIDTH=390 HEIGHT=844 node "$src/cache-benchmark.cjs" | tee "$root/proof/mobile.log"
"$py" "$src/cache-summary.py" "$root/proof" "$root/data" "$root/proof/CACHE_RESULTS.json"
