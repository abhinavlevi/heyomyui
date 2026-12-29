import { readFileSync } from 'node:fs';

/** @type {{ setup: string, guides: string, components: Array<{ name: string, slug: string, category: string, description: string, terms: string[], markdown: string }> }} */
const docs = JSON.parse(readFileSync(new URL('../data/docs.json', import.meta.url), 'utf8'));

export const { setup, guides, components } = docs;

const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Accepts "ToolCall", "tool-call" or "tool call". */
export function findComponent(name) {
  const wanted = normalize(name);
  return components.find((component) => normalize(component.slug) === wanted);
}

/** Lets "approve" find "approval", and "tabs" find "tab". */
const stem = (word) => (word.length > 4 ? word.replace(/(ing|(?<=.{5})al|ed|es|e|s)$/, '') : word);

/** Best matches first. An empty query returns everything. */
export function searchComponents(query = '') {
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 1)
    .map(stem);
  if (words.length === 0) return components;
  return components
    .map((component) => {
      const name = `${component.name} ${component.slug}`.toLowerCase();
      const terms = component.terms.join(' ').toLowerCase();
      const rest = `${component.category} ${component.description}`.toLowerCase();
      const score = words.reduce(
        (sum, word) =>
          sum +
          (name.includes(word) ? 5 : 0) +
          (terms.includes(word) ? 3 : 0) +
          (rest.includes(word) ? 1 : 0),
        0,
      );
      return { component, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ component }) => component);
}

export const formatList = (items) =>
  items.map((item) => `${item.name} (${item.category}): ${item.description}`).join('\n');
