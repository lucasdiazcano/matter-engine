#!/bin/sh
set -eu
cd "$(dirname "$0")"
npm install --ignore-scripts --no-audit --no-fund
mkdir -p ../web/vendor
cp node_modules/three/build/three.module.js node_modules/three/build/three.core.js ../web/vendor/
cp node_modules/three/examples/jsm/environments/RoomEnvironment.js ../web/vendor/
cp node_modules/three/LICENSE ../web/vendor/THREE-LICENSE
