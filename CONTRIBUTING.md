# Contributing to heyomyui

Thank you for your interest in contributing to heyomyui!

## Prerequisites

- **Node.js** `>= 20`
- **pnpm** `>= 10` (`corepack enable` or `npm i -g pnpm`)

## Getting Started

```bash
pnpm install
pnpm build
pnpm test
```

## Monorepo Layout

- `packages/tokens` — Design tokens (CSS custom properties and TypeScript constants)
- `packages/themes` — Light/dark theme stylesheets and SSR-safe `ThemeProvider`
- `packages/hooks` — Shared, SSR-safe React hooks
- `packages/animations` — `motion` presets and reduced-motion-aware primitives
- `packages/ui` — Core accessible React components
- `apps/docs` — Next.js documentation site
- `apps/playground` — Vite sandbox for isolated testing & Playwright E2E
- `tooling/eslint` & `tooling/typescript` — Shared lint and TypeScript presets

## Quality Standards

Every component contribution must include:

1. Full TypeScript interfaces with exported prop types.
2. Accessible semantic HTML, keyboard navigation, and `axe-core` compliance.
3. Scoped CSS powered by `--hy-*` design tokens (no mandatory Tailwind for consumers).
4. Unit & accessibility tests via Vitest + React Testing Library.
5. Updated documentation and interactive preview in `apps/docs`.

## Pull Request Checklist

```bash
pnpm format:check
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Run `pnpm changeset` if your PR changes a published package.
