export const DOCS_LINKS = [
  { href: '/docs/introduction', label: 'Introduction', group: 'Get started' },
  { href: '/docs/installation', label: 'Installation', group: 'Get started' },
  { href: '/docs/frameworks', label: 'Frameworks', group: 'Get started' },
  { href: '/docs/coding-agents', label: 'Use with coding agents', group: 'Get started' },
  { href: '/docs/theming', label: 'Theming', group: 'Get started' },
  { href: '/docs/design-tokens', label: 'Design tokens', group: 'Get started' },
  { href: '/docs/connect-an-agent', label: 'Connect an agent', group: 'Guides' },
  { href: '/docs/agent-dashboard', label: 'Agent dashboard', group: 'Guides' },
  { href: '/docs/coding-agent-ui', label: 'Coding agent UI', group: 'Guides' },
  { href: '/docs/forms', label: 'Forms', group: 'Guides' },
  { href: '/docs/accessibility', label: 'Accessibility', group: 'Guides' },
  { href: '/docs/performance', label: 'Speed and server rendering', group: 'Guides' },
  { href: '/docs/compare', label: 'How it compares', group: 'Project' },
  { href: '/docs/open-source', label: 'Open source', group: 'Project' },
  { href: '/docs/brand', label: 'Brand', group: 'Project' },
] as const;

export const DOCS_GROUPS = ['Get started', 'Guides', 'Project'] as const;

export type DocsHref = (typeof DOCS_LINKS)[number]['href'];
