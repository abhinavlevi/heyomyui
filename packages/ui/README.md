# @heyomyui/ui

React components for AI agents, and the everyday parts around them. Accessible, styled with plain CSS,
and free of any model or backend.

```bash
npm install @heyomyui/ui @heyomyui/themes
```

pnpm, yarn and bun work too. Or run `npx heyomyui init`, which also sets up your coding agent.

```tsx
import '@heyomyui/themes/css';
import '@heyomyui/ui/styles.css';
import { ThemeProvider } from '@heyomyui/themes';
import { ToolCall } from '@heyomyui/ui';

export function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <ToolCall
        name="create_pull_request"
        status="awaiting-approval"
        input={{ base: 'main', title: 'Fix invoice dates' }}
        onApprove={() => {}}
        onDeny={() => {}}
      />
    </ThemeProvider>
  );
}
```

## What is inside

- **Chat:** PromptInput, Conversation, StreamingText, Reasoning, Suggestions, Citation, ModelPicker
- **Control:** ToolCall with approval, AgentQuestion, AgentPlan, AgentStatus, ContextMeter
- **Watching agents:** AgentGraph, RunTimeline, DotChart
- **Coding agents:** DiffView, FileTree, Terminal
- **Voice:** VoiceWave
- **Everyday parts:** buttons, forms, dialogs, menus, tables, toasts and more

Needs React 18.2 or newer. Tested with Next.js and Vite. In Next.js, set
`experimental.optimizePackageImports: ['@heyomyui/ui']`.

[Source and docs](https://github.com/abhinavlevi/heyomyui)

## License

MIT
