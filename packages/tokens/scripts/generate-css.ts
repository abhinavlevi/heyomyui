import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateTokensCss } from '../src/css';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, '../dist/tokens.css');

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, generateTokensCss(), 'utf8');
console.log(`Generated ${outPath}`);
