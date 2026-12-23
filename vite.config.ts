import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
  resolve: { alias: { '@matter/sdk': resolve('packages/sdk/src/index.ts'), '@matter/react': resolve('packages/react/src/index.tsx') } },
  build: { target: 'es2022', outDir: 'dist' },
  server: {
    host: '127.0.0.1',
    strictPort: true,
    port: 5173,
    cors: false,
    fs: {
      strict: true,
      deny: ['.env', '.env.*', '*.{crt,pem,key,p12,pfx}', '**/.git/**',
        '**/.ssh/**', '**/.aws/**', '**/.codex/**', '**/.agents/**',
        '**/.npmrc', '**/.netrc', '**/credentials*.json', '**/secrets*.json']
    }
  },
  preview: { host: '127.0.0.1', cors: false }
});
