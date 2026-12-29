import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface Example {
  /** Exported function name, used to render it. */
  name: string;
  title: string;
  description: string;
  /** Width of the preview in pixels. Undefined lets the example size itself. */
  width?: number;
  code: string;
}

const read = (path: string) => readFileSync(join(process.cwd(), 'src/examples', path), 'utf8');

const uses = (code: string, name: string) => new RegExp(`\\b${name}\\b`).test(code);

/** Keeps only the imports a snippet needs, so each one can be pasted on its own. */
function trimImport(statement: string, code: string): string | null {
  const match = statement.match(/^import \{([^}]+)\} from ('[^']+');$/);
  if (!match) return statement;
  const names = match[1]!
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item && uses(code, item.replace(/^type /, '')));
  if (names.length === 0) return null;
  const line = `import { ${names.join(', ')} } from ${match[2]};`;
  return line.length <= 90 ? line : `import {\n  ${names.join(',\n  ')},\n} from ${match[2]};`;
}

/**
 * Reads the examples that the page also renders, so the code shown is always the code that runs.
 * Each one starts with a comment: title | description | optional width.
 */
export function getExamples(slug: string): Example[] {
  const blocks = read(`${slug}.tsx`)
    .replace(/^'use client';\s+/, '')
    .trim()
    .split(/\n\n(?=\S)/);
  const imports = blocks[0]!.split(/\n(?=import )/);
  const shared = blocks.slice(1).filter((block) => !block.startsWith('/**'));

  return blocks
    .filter((block) => block.startsWith('/**'))
    .map((block) => {
      const [, header = '', source = ''] = block.match(/^\/\*\* (.+?) \*\/\n([\s\S]+)$/) ?? [];
      const [title = '', description = '', width] = header.split(' | ');

      // Walk back through the shared values, so one can bring in another that it depends on.
      let code = source;
      for (const block of [...shared].reverse()) {
        const name = block.match(/(?:const|interface|type|function) (\w+)/)?.[1];
        if (name && uses(code, name)) code = `${block}\n\n${code}`;
      }
      const needed = imports.map((item) => trimImport(item, code)).filter(Boolean);
      return {
        name: source.match(/export function (\w+)/)![1]!,
        title,
        description,
        width: width ? Number(width) : undefined,
        code: `${needed.join('\n')}\n\n${code}`,
      };
    });
}

/** Source of a guide's example, exactly as written. */
export const getGuideSource = (file: string) => read(`guides/${file}`).trim();
