# Matter Engine

Local-first computational graphics and three-dimensional ink simulation. Initial research and implementation checkpoint; not a finished engine.

## Current state

- TypeScript CPU ink solver and mathematical utilities under `packages/fluids` and `packages/math`.
- Three.js volume renderer under `packages/rendering`.
- Vite, Vitest and React dependency setup.

The interactive laboratory, public SDK and offline pipeline are not implemented yet. The HTML entry currently targets the planned laboratory entry point. Do not treat this checkpoint as a working application or as a quantitatively validated simulation.

## Development

Node.js 22 or newer is required. Install with `npm ci`. Run numerical tests with `npm test` and type checks with `npm run typecheck`. `npm run dev` and `npm run build` require completing the laboratory entry point first.

See `PROGRESS.md` and `NEXT_STEPS.md` for continuation. No changes are made to portfolio, documentary-engine or spatial-asset-engine.
