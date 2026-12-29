import {
  COMPONENT_CATEGORIES,
  COMPONENTS_META,
  getComponentMetaBySlug,
  type ComponentMeta,
} from '@/data/components-meta';
import { DOCS_LINKS } from '@/data/docs-nav';
import { FAQ } from '@/data/faq';
import { GUIDANCE } from '@/data/guidance';
import { getExamples, getGuideSource } from './examples';
import { SITE_URL } from './site';

const ORIGIN = SITE_URL ?? '';

export const SETUP = `## Setup

Use the package manager the project already uses:

\`\`\`bash
npm install @heyomyui/ui @heyomyui/themes
pnpm add @heyomyui/ui @heyomyui/themes
yarn add @heyomyui/ui @heyomyui/themes
bun add @heyomyui/ui @heyomyui/themes
\`\`\`

\`\`\`tsx
import '@heyomyui/themes/css';
import '@heyomyui/ui/styles.css';
import { ThemeProvider } from '@heyomyui/themes';
import { Toaster } from '@heyomyui/ui';

export function App({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider defaultTheme="system">
      {children}
      <Toaster />
    </ThemeProvider>
  );
}
\`\`\`

## Rules

- Import every component from \`@heyomyui/ui\`. There are no per-component entry points.
- Style with \`--hy-*\` CSS custom properties. Tailwind is not required.
- React 18.2 or newer.
- In Next.js, set \`experimental.optimizePackageImports: ['@heyomyui/ui']\`, so unused components are left out.`;

const escapeCell = (value: string) => value.replace(/\|/g, '\\|');
const fence = (code: string) => `\`\`\`tsx\n${code}\n\`\`\``;

function guidanceMarkdown(slug: string): string {
  const guidance = GUIDANCE[slug];
  if (!guidance) return '';
  const lines = [
    ...guidance.use.map((reason) => `- Use it when: ${reason}`),
    ...(guidance.instead ?? []).map(
      ({ when, use }) => `- ${when}: use ${getComponentMetaBySlug(use)?.name} instead.`,
    ),
  ];
  const keys = (guidance.keys ?? []).map(([key, action]) => `- ${key}: ${action}`);
  return `## When to use it\n\n${lines.join('\n')}\n${
    keys.length > 0 ? `\n## Keyboard\n\n${keys.join('\n')}\n` : ''
  }`;
}

export function componentMarkdown(component: ComponentMeta): string {
  return `# ${component.name}

${component.description}

${fence(`${component.importCode}\n\n${component.usageCode}`)}

${guidanceMarkdown(component.slug)}
## Examples

${getExamples(component.slug)
  .map(({ title, description, code }) => `### ${title}\n\n${description}\n\n${fence(code)}`)
  .join('\n\n')}

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
${component.props
  .map(
    (prop) =>
      `| ${prop.name} | \`${escapeCell(prop.type)}\` | ${escapeCell(prop.defaultValue)} | ${prop.description} |`,
  )
  .join('\n')}

## Accessibility

${component.a11yNotes.map((note) => `- ${note}`).join('\n')}
`;
}

const INTRO = `# heyomyui

> Open-source React components for agent products and the software around them. Accessible, themeable, MIT licensed, no Tailwind required.`;

const GUIDES = `## Guides\n\n${DOCS_LINKS.map(
  ({ href, label }) => `- [${label}](${ORIGIN}${href})`,
).join('\n')}`;

export const connectAgent = () => `# Connect an agent

Stream one JSON event per line, fold each into state, and render that state.

${fence(getGuideSource('agent-events.ts'))}

${fence(getGuideSource('agent-chat.tsx'))}

# Forms

${fence(getGuideSource('create-agent-form.tsx'))}
`;

const QUESTIONS = `## Questions\n\n${FAQ.map(
  ({ question, answer }) => `### ${question}\n\n${answer}`,
).join('\n\n')}`;

export function llmsIndex(): string {
  const sections = COMPONENT_CATEGORIES.map(
    (category) =>
      `## ${category}\n\n${COMPONENTS_META.filter((c) => c.category === category)
        .map((c) => `- [${c.name}](${ORIGIN}/md/${c.slug}): ${c.description}`)
        .join('\n')}`,
  );
  return `${INTRO}\n\nEverything on one page: ${ORIGIN}/llms-full.txt\n\n${GUIDES}\n\n${sections.join('\n\n')}\n\n${SETUP}\n\n${QUESTIONS}\n`;
}

export function llmsFull(): string {
  return `${INTRO}\n\n${SETUP}\n\n${connectAgent()}\n---\n\n${COMPONENTS_META.map(componentMarkdown).join('\n---\n\n')}`;
}
