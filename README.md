# Matter Engine

Local-first computational graphics and three-dimensional ink simulation. Initial research and implementation checkpoint; not a finished engine.

## Current state

- TypeScript CPU ink solver and mathematical utilities under `packages/fluids` and `packages/math`.
- Three.js volume renderer under `packages/rendering`.
- Vite, Vitest and React dependency setup.

The interactive laboratory, public SDK and offline pipeline are not implemented yet. The HTML entry currently targets the planned laboratory entry point. Do not treat this checkpoint as a working application or as a quantitatively validated simulation.

## Development

Use a supported Node.js version from `package.json`. Install the lockfile with `npm ci --ignore-scripts`. Run numerical tests with `npm test` and type checks with `npm run typecheck`. `npm run dev` and `npm run build` require completing the laboratory entry point first.

See `PROGRESS.md` and `NEXT_STEPS.md` for continuation. No changes are made to portfolio, documentary-engine or spatial-asset-engine.

## Security

See [SECURITY.md](SECURITY.md). This is a local research prototype, not a hosted service. Historical branches are not supported releases; do not install their old dependencies without reviewing and updating them.

Development security smoke: `npm run test:security`. It starts a
loopback-only server and verifies that synthetic credential-shaped files
cannot be served. It never uses real secrets.

For the most recent maintained working laboratory and accumulated
scientific experiments, see [the laboratory checkpoint](https://github.com/lucasdiazcano/matter-engine/tree/work/anisotropic-heat-witness).
This default branch remains the initial scaffold, not a complete build.
