'use client';

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';

type ExampleModule = Record<string, ComponentType>;

/** One chunk per component, so a page only loads the examples it shows. */
const pick = (load: () => Promise<ExampleModule>) =>
  dynamic(async () => {
    const examples = await load();
    return function Example({ name }: { name: string }) {
      const Component = examples[name];
      return Component ? <Component /> : null;
    };
  });

export const EXAMPLES: Record<string, ComponentType<{ name: string }>> = {
  accordion: pick(() => import('@/examples/accordion')),
  'agent-graph': pick(() => import('@/examples/agent-graph')),
  'agent-plan': pick(() => import('@/examples/agent-plan')),
  'agent-question': pick(() => import('@/examples/agent-question')),
  'agent-status': pick(() => import('@/examples/agent-status')),
  'alert-dialog': pick(() => import('@/examples/alert-dialog')),
  avatar: pick(() => import('@/examples/avatar')),
  badge: pick(() => import('@/examples/badge')),
  button: pick(() => import('@/examples/button')),
  card: pick(() => import('@/examples/card')),
  checkbox: pick(() => import('@/examples/checkbox')),
  citation: pick(() => import('@/examples/citation')),
  command: pick(() => import('@/examples/command')),
  'context-meter': pick(() => import('@/examples/context-meter')),
  conversation: pick(() => import('@/examples/conversation')),
  'data-table': pick(() => import('@/examples/data-table')),
  dialog: pick(() => import('@/examples/dialog')),
  'diff-view': pick(() => import('@/examples/diff-view')),
  'dot-chart': pick(() => import('@/examples/dot-chart')),
  'dropdown-menu': pick(() => import('@/examples/dropdown-menu')),
  'file-tree': pick(() => import('@/examples/file-tree')),
  'icon-button': pick(() => import('@/examples/icon-button')),
  input: pick(() => import('@/examples/input')),
  kbd: pick(() => import('@/examples/kbd')),
  'model-picker': pick(() => import('@/examples/model-picker')),
  popover: pick(() => import('@/examples/popover')),
  progress: pick(() => import('@/examples/progress')),
  'prompt-input': pick(() => import('@/examples/prompt-input')),
  'radio-group': pick(() => import('@/examples/radio-group')),
  reasoning: pick(() => import('@/examples/reasoning')),
  'run-timeline': pick(() => import('@/examples/run-timeline')),
  select: pick(() => import('@/examples/select')),
  separator: pick(() => import('@/examples/separator')),
  skeleton: pick(() => import('@/examples/skeleton')),
  'streaming-text': pick(() => import('@/examples/streaming-text')),
  suggestions: pick(() => import('@/examples/suggestions')),
  switch: pick(() => import('@/examples/switch')),
  tabs: pick(() => import('@/examples/tabs')),
  terminal: pick(() => import('@/examples/terminal')),
  textarea: pick(() => import('@/examples/textarea')),
  toast: pick(() => import('@/examples/toast')),
  'tool-call': pick(() => import('@/examples/tool-call')),
  tooltip: pick(() => import('@/examples/tooltip')),
  'voice-wave': pick(() => import('@/examples/voice-wave')),
};
