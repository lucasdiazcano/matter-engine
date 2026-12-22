#!/usr/bin/env bash
set -euo pipefail
src=$(cd "$(dirname "$0")" && pwd)
out=$(realpath -m "${1:?new output directory required}")
if [[ -d "$out" && -n "$(ls -A "$out")" ]]; then echo "Refusing a nonempty output directory" >&2; exit 2; fi
mkdir -p "$out/lab/data" "$out/proof/preview-wide" "$out/proof/preview-portrait"
export OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=3
export ORT_DISABLE_TELEMETRY=1 HF_HUB_OFFLINE=1 DO_NOT_TRACK=1
py=${PYTHON:-python3.12}
cd "$src"
"$py" -m unittest -v test_swelling.py
"$py" swelling.py "$out/lab/data" >"$out/proof/solver.log"
cp index.html lab.js "$out/lab/"
port=${PORT:-3193};export LAB_URL="http://127.0.0.1:$port/" PROOF="$out/proof"
"$py" -m http.server "$port" --bind 127.0.0.1 --directory "$out/lab" >"$out/proof/http.log" 2>&1 &
pid=$!;trap 'kill "$pid" 2>/dev/null || true' EXIT
sleep 1
node capture.cjs geometry >"$out/proof/geometry.log" 2>&1
mkdir -p "$out/proof/native-trig"
PROOF="$out/proof/native-trig" node capture.cjs geometry-native
"$py" compare_candidates.py "$out/lab/data" "$out/proof/native-trig" "$out/proof"
"$py" verify_model.py "$out/lab/data" "$out/proof"
PROOF="$out/proof/preview-wide" node capture.cjs preview
"$py" optics_verify.py "$out/lab/data" "$out/proof/preview-wide"
PROOF="$out/proof/preview-portrait" node capture.cjs portrait-preview
"$py" optics_verify.py "$out/lab/data" "$out/proof/preview-portrait" --portrait
node ui-check.cjs >"$out/proof/ui.log" 2>&1
node capture.cjs motion >"$out/proof/motion.log" 2>&1
"$py" compose.py "$out/lab/data" "$out/proof" "$out/exports"
if [[ "${RUN_CYCLES_STILLS:-0}" = 1 ]];then
 mkdir -p "$out/proof/cycles"
 for mode in one both;do
  blender -b --factory-startup --disable-autoexec --python "$src/blender_witness.py" -- "$out/lab/data/states.json" "$out/proof/cycles" "$mode" 47 900 650 96 >"$out/proof/cycles/$mode.log" 2>&1
  test -f "$out/proof/cycles/$mode-47.json"
 done
fi
"$py" summarize.py "$out/lab/data" "$out/proof" "$out/exports" "$out/RESULTS.json"
