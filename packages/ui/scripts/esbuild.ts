import { createRequire } from 'node:module';

interface Esbuild {
  buildSync(options: object): { outputFiles: Array<{ contents: Uint8Array }> };
  transformSync(input: string, options: object): { code: string };
}

const require = createRequire(import.meta.url);

/** The copy of esbuild that tsup already installs. */
export const esbuild = createRequire(require.resolve('tsup'))('esbuild') as Esbuild;
