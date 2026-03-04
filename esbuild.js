// @ts-check

import * as esbuild from 'esbuild';

await esbuild.build({
  entryPoints: ['src/index.ts', 'src/style.css'],
  outdir: 'dist/esbuild',
  bundle: true,
  format: 'esm',
});
