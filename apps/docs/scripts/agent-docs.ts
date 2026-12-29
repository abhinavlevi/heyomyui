/** Writes the docs that the `heyomyui` command and its MCP server read. Run `pnpm run docs` in packages/cli. */
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COMPONENTS_META } from '../src/data/components-meta';
import { SEARCH_TERMS } from '../src/data/search-terms';
import { componentMarkdown, connectAgent, SETUP } from '../src/lib/llms';

const app = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// The examples are read relative to the docs app.
process.chdir(app);

const docs = {
  setup: SETUP,
  guides: connectAgent(),
  components: COMPONENTS_META.map((component) => ({
    name: component.name,
    slug: component.slug,
    category: component.category,
    description: component.description,
    terms: SEARCH_TERMS[component.slug]?.terms ?? [],
    markdown: componentMarkdown(component),
  })),
};
const output = resolve(app, '../../packages/cli/data/docs.json');
writeFileSync(output, `${JSON.stringify(docs, null, 2)}\n`);
console.log(`Wrote ${docs.components.length} components to ${output}`);
