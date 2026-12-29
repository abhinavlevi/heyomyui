import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { esbuild } from './esbuild';

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const srcDir = resolve(__dirname, '../src');
const distDir = resolve(__dirname, '../dist');

function collectCssFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir).sort()) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      files.push(...collectCssFiles(full));
    } else if (entry.endsWith('.css')) {
      files.push(full);
    }
  }
  return files;
}

const cssFiles = collectCssFiles(srcDir);
const componentsCss = cssFiles
  .map((file) => `/* ${file.replace(`${srcDir}/`, '')} */\n${readFileSync(file, 'utf8')}`)
  .join('\n');

const tokensCssPath = require.resolve('@heyomyui/tokens/css');
const tokensCss = readFileSync(tokensCssPath, 'utf8');

const minify = (css: string) => esbuild.transformSync(css, { loader: 'css', minify: true }).code;

mkdirSync(distDir, { recursive: true });
writeFileSync(resolve(distDir, 'components.css'), minify(componentsCss), 'utf8');
writeFileSync(resolve(distDir, 'styles.css'), minify(`${tokensCss}\n${componentsCss}`), 'utf8');
console.log(`Bundled ${cssFiles.length} CSS files into dist/styles.css and dist/components.css`);
