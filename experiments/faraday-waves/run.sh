#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
out="${1:?absolute output directory}"
mkdir -p "$out"
out="$(cd "$out" && pwd)"
export OPENBLAS_NUM_THREADS=1
python3.12 faraday.py state.json > "$out/physics.log"
python3.12 -m unittest -v test_faraday > "$out/tests.log" 2>&1
python3.12 -m http.server 8782 --bind 127.0.0.1 > "$out/server.log" 2>&1 & server=$!
trap 'kill "$server"' EXIT
sleep .4
node capture.cjs "$out" > "$out/capture.log" 2>&1
python3.12 validate.py state.json "$out" > "$out/oracle.log"
python3.12 compose.py state.json "$out" > "$out/compose.log"
python3.12 stability_map.py "$out" > "$out/stability.log"
