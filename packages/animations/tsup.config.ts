import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'tsup';

function prependUseClient(files: string[]) {
  return async () => {
    for (const file of files) {
      const full = resolve(process.cwd(), file);
      const content = readFileSync(full, 'utf8');
      if (!content.startsWith("'use client'") && !content.startsWith('"use client"')) {
        writeFileSync(full, `'use client';\n${content}`, 'utf8');
      }
    }
  };
}

export default defineConfig({
  entry: ['src/index.ts', 'src/presets.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  sourcemap: true,
  treeshake: true,
  external: ['react', 'motion', 'motion/react'],
  onSuccess: prependUseClient(['dist/index.mjs', 'dist/index.js']),
});
