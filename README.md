<picture>
  <source media="(prefers-color-scheme: dark)" srcset="apps/docs/public/brand/heyomyui-logo-dark.png" />
  <img alt="heyomyui" src="apps/docs/public/brand/heyomyui-logo-light.png" height="64" />
</picture>

# heyomyui

Open-source React components for AI agent interfaces and the software around them.

36 accessible components for React 18.2 and newer. You ship only the ones you import: Badge adds 0.9 kB
and ToolCall 4.5 kB, gzipped and without React. Styles are plain CSS, so Tailwind is optional.

## Packages

- `@heyomyui/tokens` — CSS custom properties and TypeScript design tokens
- `@heyomyui/themes` — Light & dark themes and SSR-safe `ThemeProvider`
- `@heyomyui/hooks` — Reusable, SSR-safe React hooks
- `@heyomyui/animations` — Spring-calibrated `motion` presets and reduced-motion wrappers
- `@heyomyui/ui` — Accessible, tree-shakeable React components

## Agent components

`@heyomyui/ui` includes the parts agent products need, alongside the everyday ones:

| Component                                  | What it does                                                       |
| ------------------------------------------ | ------------------------------------------------------------------ |
| `PromptInput`, `Suggestions`               | Collect a prompt, with send, stop and starting points              |
| `Conversation`, `Message`, `StreamingText` | Show a thread that follows new content without fighting the reader |
| `Reasoning`, `AgentPlan`, `AgentStatus`    | Show what the agent is thinking, planning and doing                |
| `ToolCall`                                 | Show arguments and results, and ask for approval                   |
| `DiffView`, `Citation`, `ContextMeter`     | Review changes, check sources, watch the context window            |

They only render state. Bring any model, SDK or backend.

```tsx
<ToolCall
  name="create_pull_request"
  status="awaiting-approval"
  input={{ base: 'main', title: 'Fix invoice dates' }}
  onApprove={run}
  onDeny={cancel}
/>
```

## Guides

The docs site covers installation, theming, connecting an agent's event stream, forms, accessibility,
and speed. Every component page has live examples next to the code that runs them.

In Next.js, add `experimental: { optimizePackageImports: ['@heyomyui/ui'] }` to your config, so server
components leave out what they do not import.

## Docs for coding agents

The docs site serves `/llms.txt` (index), `/llms-full.txt` (everything) and `/md/<component>`.

## Deploying the docs

Set `NEXT_PUBLIC_SITE_URL` to the public address, for example `https://ui.example.com`, when
building. Canonical links, the sitemap, share images and `llms.txt` need it. On Vercel, the
production domain is used if it is not set.

## Component sizes

After changing a component, run `pnpm build` and then `pnpm measure` in `packages/ui`. It updates the
sizes shown in the docs.

## Development

```bash
pnpm install
pnpm build
pnpm test
pnpm lint
pnpm typecheck
```
