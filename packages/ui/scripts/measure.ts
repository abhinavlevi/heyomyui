/**
 * Measures what each component adds to an app, for the docs site. Run it after a build:
 * `pnpm measure`. Sizes are minified and gzipped, include every dependency, and leave out React.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { esbuild } from './esbuild';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(root, 'dist');
const output = resolve(root, '../../apps/docs/src/data/sizes.json');

function measure(contents: string): number {
  const result = esbuild.buildSync({
    stdin: { contents, resolveDir: root },
    bundle: true,
    minify: true,
    write: false,
    format: 'esm',
    external: ['react', 'react-dom', 'react/jsx-runtime'],
    define: { 'process.env.NODE_ENV': '"production"' },
    logLevel: 'error',
  });
  return gzipSync(result.outputFiles[0]!.contents, { level: 9 }).length;
}

const components: Record<string, number> = {};
for (const name of readdirSync(resolve(dist, 'components')).sort()) {
  if (name === 'Field') continue; // Internal. Input, Textarea and Select include it.
  const files = readdirSync(resolve(dist, 'components', name)).filter((f) => f.endsWith('.mjs'));
  const slug = name.replace(/(?<!^)([A-Z])/g, '-$1').toLowerCase();
  components[slug] = measure(
    files.map((file) => `export * from './dist/components/${name}/${file}';`).join('\n'),
  );
}

const sizes = {
  all: measure(`export * from './dist/index.mjs';`),
  css: gzipSync(readFileSync(resolve(dist, 'styles.css')), { level: 9 }).length,
  components,
};
writeFileSync(output, `${JSON.stringify(sizes, null, 2)}\n`);
console.log(sizes);
