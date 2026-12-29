import sizes from './sizes.json';

const kb = (bytes: number) => `${(bytes / 1000).toFixed(1)} kB`;

export const FAQ = [
  {
    question: 'What is heyomyui?',
    answer:
      'heyomyui is an open-source React component library for building AI agent interfaces and the software around them. It covers everyday parts such as buttons, dialogs and tables, and agent parts such as tool approvals, plans, streaming text, diffs and citations.',
  },
  {
    question: 'Which AI models does it work with?',
    answer:
      'All of them. The components only render the state you pass in, and never call a model or need an API key. You connect your own provider, SDK or backend.',
  },
  {
    question: 'Which languages and frameworks can I use?',
    answer:
      'The components are for React 18.2 and newer, in TypeScript or JavaScript. They are tested with Next.js and Vite, and install with npm, pnpm, yarn or bun. Your backend can be in any language, such as Python or Go. Vue, Svelte, Angular and React Native are not supported.',
  },
  {
    question: 'Can my coding agent use it?',
    answer:
      'Yes. Run npx heyomyui init, and it installs the packages, adds notes for your agent and connects an MCP server. Claude Code, Cursor and other agents can then search components and read their real props and examples.',
  },
  {
    question: 'Do I need Tailwind CSS?',
    answer:
      'No. Styles ship as plain CSS built on --hy-* custom properties. If your project already uses Tailwind, the two work side by side.',
  },
  {
    question: 'Does it support Next.js and React 19?',
    answer:
      'Yes. It supports React 18.2 and newer, including React 19, and works with the Next.js App Router and server rendering.',
  },
  {
    question: 'Will it slow my app down?',
    answer: `You only ship the components you import. Badge adds ${kb(sizes.components.badge)} and ToolCall ${kb(sizes.components['tool-call'])}, gzipped and without React. The whole library is ${kb(sizes.all)}, and one stylesheet of ${kb(sizes.css)} covers every component.`,
  },
  {
    question: 'Is it accessible?',
    answer:
      'Accessibility is part of each component: keyboard support, visible focus, screen reader labels and reduced motion. Components are tested with axe-core, and the default accent colors meet WCAG AA contrast for button labels.',
  },
  {
    question: 'Can I match my own brand?',
    answer:
      'Yes. Choose an accent color and corner radius in the theme studio, then copy the generated CSS for light and dark mode into your app.',
  },
];
