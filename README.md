# Matter Engine

A public, local-first laboratory for computational graphics. The first
working exhibit is a small periodic ink volume, simulated on the CPU and
rendered in WebGL 2. This is a research prototype, not a calibrated model
of ink in a tank.

## Run the laboratory

Use a supported Node.js version from `package.json`, then `npm ci --ignore-scripts` and `npm run dev`. Open the local Vite URL.
The lab supports pause, individual steps, reproducible reset, and a cyan
injection. Switch between the original blobs and two curled initial
streams under the same optics. Its fixed simulation step is independent of frame time; the
interactive clock drops backlog if the computer cannot keep up. Nothing
is sent to a remote service.

- `npm run build`, `npm run typecheck`, `npm test`: production bundle,
  type verification, numerical contracts.
- `npx playwright install chromium`, then `npm run test:browser`: local
  WebGL and caller-owned renderer tests. Alternatively set
  `MATTER_CHROMIUM_PATH` to an installed browser; Linux software WebGL can
  be requested with `MATTER_SOFTWARE_WEBGL=1`.
- `npm run benchmark`: local CPU pressure and 24-step timings.
- `npm run build && npm run render`: real browser capture from the
  production bundle, with the same Chromium options as above.

## Embed without a second renderer

Create `InkSimulation` and `InkVolume(hostRenderer, simulation)`. Parent
`volume.object` to the host's scene, advance and upload from the host's
clock, and render with the host renderer and camera as usual. When
unmounting, `volume.dispose()` removes the object and frees owned
resources without clearing or disposing the host. The standalone
`volume.render()` uses its own scene and camera only while it owns the
mesh. Keep both consumers separate; this repository does not publish
or deploy them.

See [PROGRESS](PROGRESS.md) and [NEXT STEPS](NEXT_STEPS.md).

## Security

See [SECURITY.md](SECURITY.md). This is a local research prototype, not a hosted service. Historical branches are not supported releases; do not install their old dependencies without reviewing and updating them.

Development security smoke: `npm run test:security`. It starts a
loopback-only server and verifies that synthetic credential-shaped files
cannot be served. It never uses real secrets.

## Hosted laboratory

The public static laboratory is built from this source with
`npm ci --ignore-scripts && npm run build -- --base=/matter-engine/`.
Deploy only the contents of `dist/` to the root of `gh-pages` with an
empty `.nojekyll` file. The public site is
https://lucasdiazcano.github.io/matter-engine/.

If WebGL 2 is unavailable, the same 3D simulation runs with a CPU-side
orthographic Beer–Lambert projection. Append `?view=cpu` to select that
view deliberately. It is a diagnostic view without the GPU's directional
shadow transport; it is not a separate solver.
