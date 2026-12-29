import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Options } from 'tsup';

type Plugin = NonNullable<Options['esbuildPlugins']>[number];

/** Bundling drops the directive, so it is put back on every file except the ESM barrel. */
function markAsClient(extension: '.js' | '.mjs') {
  return async () => {
    const dist = resolve(process.cwd(), 'dist');
    for (const file of readdirSync(dist, { recursive: true }) as string[]) {
      // The barrel only re-exports, which lets each component be its own client boundary.
      if (!file.endsWith(extension) || file === 'index.mjs') continue;
      const path = resolve(dist, file);
      const content = readFileSync(path, 'utf8');
      if (!/^['"]use client['"]/.test(content)) {
        writeFileSync(path, `'use client';\n${content}`, 'utf8');
      }
    }
  };
}

/** Leaves imports between source files in place, with the extension that Node.js needs. */
const keepFilesSeparate: Plugin = {
  name: 'keep-files-separate',
  setup(build) {
    build.onResolve({ filter: /^\.\.?\// }, ({ path, kind }) =>
      kind === 'entry-point' ? undefined : { path: `${path}.mjs`, external: true },
    );
  },
};

const shared = {
  sourcemap: true,
  external: ['react', 'react-dom'],
  dts: { entry: { index: 'src/index.ts' } },
};

export default defineConfig([
  {
    ...shared,
    entry: ['src/index.ts'],
    format: 'cjs',
    onSuccess: markAsClient('.js'),
  },
  {
    // One file per source file, so an app that imports Button does not pay for DataTable.
    // Names stay the same between builds, because bundler caches remember them.
    ...shared,
    entry: ['src/**/*.{ts,tsx}', '!src/**/__tests__/**', '!src/test/**'],
    format: 'esm',
    splitting: false,
    esbuildPlugins: [keepFilesSeparate],
    onSuccess: markAsClient('.mjs'),
  },
]);
