import { defineConfig, type Options } from 'tsup';

const base: Options = { format: ['esm'], dts: true, minify: true, treeshake: true, splitting: false, external: ['react', 'react-dom', 'react/jsx-runtime'], target: 'es2020' };
export default defineConfig([
  // the React parts are client components
  { ...base, entry: { index: 'src/index.ts', headless: 'src/headless.ts', fixtures: 'src/captain-transcript-fixtures.ts' }, clean: true },
  // the adapter is plain functions, safe to call on the server
  { ...base, entry: { 'ai-sdk': 'src/captain-transcript-ai-sdk.ts' }, clean: false },
]);
