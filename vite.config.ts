import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
  resolve: { alias: { '@matter/sdk': resolve('packages/sdk/src/index.ts'), '@matter/react': resolve('packages/react/src/index.tsx') } },
  build: { target: 'es2022', outDir: 'dist' },
  server: { strictPort: true, port: 5173 }
});
