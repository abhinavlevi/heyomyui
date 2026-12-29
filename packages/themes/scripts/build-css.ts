import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const tokensCssPath = require.resolve('@heyomyui/tokens/css');
const tokensCss = readFileSync(tokensCssPath, 'utf8');

const baseThemeCss = `
.hy-theme-root,
[data-theme] {
  font-family: var(--hy-font-sans);
  color: var(--hy-fg-primary);
  background-color: var(--hy-bg-canvas);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
`;

const outPath = resolve(__dirname, '../dist/themes.css');
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, `${tokensCss}\n${baseThemeCss}`, 'utf8');
console.log(`Generated ${outPath}`);
