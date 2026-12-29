---
name: heyomyui
description: Build React interfaces for AI agents with heyomyui. Use when adding chat, tool approval, agent plans, run traces, multi-agent graphs, diffs, terminals, voice, or everyday parts such as dialogs, forms and tables to a React app that uses or could use @heyomyui/ui.
---

# Build with heyomyui

heyomyui is a React component library for agent products. Components render state you pass in. They
never call a model.

## Before writing code

1. Check `package.json` for `@heyomyui/ui`. If it is missing, ask before installing, then run
   `npx heyomyui init`. It uses the project's package manager.
2. Find the right component: `npx heyomyui list <purpose>`, for example `list confirm`.
3. Read its docs before using it: `npx heyomyui docs <name>`. Do not guess props.

## Which component

| Need                         | Use                                          |
| ---------------------------- | -------------------------------------------- |
| Chat thread and input        | `Conversation`, `Message`, `PromptInput`     |
| Text that arrives in chunks  | `StreamingText`                              |
| Approve or deny a tool       | `ToolCall` with `status="awaiting-approval"` |
| Ask a question with options  | `AgentQuestion`                              |
| Steps of one agent           | `AgentPlan`                                  |
| Several agents passing work  | `AgentGraph`                                 |
| Where time went, what failed | `RunTimeline`                                |
| Code changes                 | `FileTree`, `DiffView`, `Terminal`           |
| Voice                        | `VoiceWave`                                  |
| Usage over time              | `DotChart`                                   |

## Rules

- Import from `@heyomyui/ui`. There are no per-component entry points.
- Import `@heyomyui/themes/css` and `@heyomyui/ui/styles.css` once, at the root.
- Color with `--hy-*` custom properties, never fixed values, so light and dark both work.
- `IconButton` needs an `aria-label`. `Dialog` needs a `DialogTitle`.
- In Next.js, set `experimental.optimizePackageImports: ['@heyomyui/ui']`.
- Tools that change something need approval. Show the arguments, and wait for `onApprove`.
