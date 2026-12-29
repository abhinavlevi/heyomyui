import type { ComponentMeta, PropDoc } from './components-meta';

const prop = (name: string, type: string, defaultValue: string, description: string): PropDoc => ({
  name,
  type,
  defaultValue,
  description,
});

/** Parts for watching and steering agents, beyond the chat thread. */
export const SIGNATURE_COMPONENTS_META: ComponentMeta[] = [
  {
    slug: 'agent-graph',
    name: 'AgentGraph',
    category: 'AI & Agents',
    description: 'Shows how several agents pass work to each other, and who is busy right now.',
    importCode: "import { AgentGraph } from '@heyomyui/ui';",
    usageCode: `<AgentGraph
  nodes={[
    { id: 'lead', label: 'Lead', state: 'done' },
    { id: 'writer', label: 'Writer', state: 'writing' },
  ]}
  edges={[{ from: 'lead', to: 'writer', active: true }]}
/>`,
    a11yNotes: [
      'Read as a list. Each agent says its name, its state and who it passes work to.',
      'Wide graphs scroll, and the scroll area can be reached with the keyboard.',
      'With reduced motion turned on, the dots on active links stand still.',
    ],
    props: [
      prop('nodes', 'AgentGraphNode[]', 'Required', 'Agents, with id, label, state and detail.'),
      prop('edges', 'AgentGraphEdge[]', 'Required', 'Links with from, to and active.'),
      prop('label', 'string', "'Agents'", 'Accessible name of the graph.'),
      prop('selected', 'string | null', '-', 'Id of the highlighted agent.'),
      prop('onSelect', '(id: string) => void', '-', 'Makes every agent a button.'),
    ],
  },
  {
    slug: 'run-timeline',
    name: 'RunTimeline',
    category: 'AI & Agents',
    description:
      'A trace of one agent run: every model and tool call, how long it took, and what failed.',
    importCode: "import { RunTimeline } from '@heyomyui/ui';",
    usageCode: `<RunTimeline
  spans={[
    { id: 'run', name: 'Refund agent', kind: 'agent', start: 0, end: 2400 },
    { id: 'order', parentId: 'run', name: 'get_order', kind: 'tool', start: 0, end: 420 },
  ]}
/>`,
    a11yNotes: [
      'Every step reads its name, kind, start time, duration and whether it failed.',
      'Model, tool and agent bars differ in texture as well as color.',
    ],
    props: [
      prop('spans', 'RunSpan[]', 'Required', 'Steps, with times in milliseconds since the start.'),
      prop('now', 'number', 'Latest known time', 'Time so far, so running steps grow.'),
      prop('label', 'string', "'Run timeline'", 'Accessible name of the timeline.'),
      prop('selected', 'string | null', '-', 'Id of the highlighted step.'),
      prop('onSelect', '(id: string) => void', '-', 'Makes every step a button.'),
    ],
  },
  {
    slug: 'agent-question',
    name: 'AgentQuestion',
    category: 'AI & Agents',
    description: 'Lets an agent ask instead of guess, with options, number keys and free text.',
    importCode: "import { AgentQuestion } from '@heyomyui/ui';",
    usageCode: `<AgentQuestion
  question="Where should I deploy this?"
  options={[
    { value: 'staging', label: 'Staging', recommended: true },
    { value: 'production', label: 'Production' },
  ]}
  answer={answer}
  onAnswer={setAnswer}
/>`,
    a11yNotes: [
      'Built on native radios and checkboxes in a fieldset, named by the question.',
      'Number keys are a shortcut. They are ignored while typing in the text field.',
    ],
    props: [
      prop('question', 'string', 'Required', 'What the agent wants to know.'),
      prop(
        'options',
        'AgentQuestionOption[]',
        'Required',
        'Choices with value, label, description and recommended.',
      ),
      prop(
        'onAnswer',
        '(answer: AgentQuestionAnswer) => void',
        'Required',
        'Receives values, and other when text was typed.',
      ),
      prop(
        'answer',
        'AgentQuestionAnswer | null',
        '-',
        'Folds the question and shows this answer.',
      ),
      prop('multiple', 'boolean', 'false', 'Allows more than one choice.'),
      prop('allowOther', 'boolean', 'false', 'Adds “Something else” with a text field.'),
      prop('detail', 'ReactNode', '-', 'Why the agent is asking.'),
      prop('onSkip', '() => void', '-', 'Adds a Skip button.'),
      prop('submitLabel', 'string', "'Answer'", 'Text of the submit button.'),
    ],
  },
  {
    slug: 'voice-wave',
    name: 'VoiceWave',
    category: 'AI & Agents',
    description:
      'A wave of dots for voice agents that follows real sound while listening or speaking.',
    importCode: "import { VoiceWave } from '@heyomyui/ui';",
    usageCode: `<VoiceWave state="listening" getLevel={() => currentLoudness} />`,
    a11yNotes: [
      'The state is announced as text. The dots are decorative.',
      'With reduced motion turned on, stand-in animations stop. The wave still follows real sound.',
    ],
    props: [
      prop(
        'state',
        "'idle' | 'listening' | 'thinking' | 'speaking'",
        'Required',
        'What the voice agent is doing.',
      ),
      prop(
        'getLevel',
        '() => number',
        '-',
        'Returns the loudness from 0 to 1. Read without rendering again.',
      ),
      prop('columns', 'number', '25', 'Number of dot columns.'),
      prop('label', 'string', '-', 'Replaces the default text for the state.'),
      prop('hideLabel', 'boolean', 'false', 'Hides the text, which is still announced.'),
    ],
  },
  {
    slug: 'model-picker',
    name: 'ModelPicker',
    category: 'AI & Agents',
    description: 'Compares models by quality, speed and limits, then switches between them.',
    importCode: "import { ModelPicker } from '@heyomyui/ui';",
    usageCode: `<ModelPicker
  value={model}
  onValueChange={setModel}
  models={[
    { id: 'swift', name: 'Swift', quality: 3, speed: 5 },
    { id: 'deep', name: 'Deep', quality: 5, speed: 2 },
  ]}
/>`,
    a11yNotes: [
      'A menu of radio items, with arrow keys and typing to jump.',
      'Ratings are read as “Quality 4 of 5”.',
    ],
    props: [
      prop(
        'models',
        'ModelOption[]',
        'Required',
        'Models with id, name, description, quality, speed, facts, badge and unavailable.',
      ),
      prop('value', 'string', 'Required', 'Id of the chosen model.'),
      prop('onValueChange', '(id: string) => void', 'Required', 'Called with the new id.'),
      prop('label', 'string', "'Model'", 'Accessible name, read before the model.'),
      prop('footer', 'ReactNode', '-', 'Content below the list.'),
    ],
  },
  {
    slug: 'terminal',
    name: 'Terminal',
    category: 'AI & Agents',
    description: 'A command an agent ran, with streaming output, ANSI colors and how it ended.',
    importCode: "import { Terminal } from '@heyomyui/ui';",
    usageCode: `<Terminal command="pnpm test" output={output} running={isRunning} exitCode={code} />`,
    a11yNotes: [
      'The output is a named region that can be scrolled with the keyboard.',
      'Running, Done and the exit code are announced. Output is not, because it would talk over everything.',
    ],
    props: [
      prop('command', 'string', 'Required', 'The command, which can be copied.'),
      prop('output', 'string', "''", 'Everything printed so far.'),
      prop('running', 'boolean', 'false', 'Shows a cursor and the Running status.'),
      prop('exitCode', 'number', '-', 'Set when the command ends. Zero means it worked.'),
      prop('duration', 'number', '-', 'Milliseconds the command took.'),
      prop('cwd', 'string', '-', 'Folder shown in the bar.'),
      prop('maxHeight', 'number | string', '320', 'Height at which output starts to scroll.'),
    ],
  },
  {
    slug: 'file-tree',
    name: 'FileTree',
    category: 'AI & Agents',
    description: 'Files an agent touched, as folders with line counts and what happened to each.',
    importCode: "import { FileTree } from '@heyomyui/ui';",
    usageCode: `<FileTree
  files={[
    { path: 'src/format-date.ts', status: 'modified', additions: 3, deletions: 1 },
    { path: 'src/time-zone.ts', status: 'added', additions: 11 },
  ]}
  onValueChange={openFile}
/>`,
    a11yNotes: [
      'Follows the WAI-ARIA tree pattern, with one tab stop and arrow keys inside.',
      'Status is read as a word, so “M” is announced as modified.',
    ],
    props: [
      prop('files', 'FileTreeFile[]', 'Required', 'Paths with status, additions and deletions.'),
      prop('value', 'string', '-', 'Path of the open file. Pair it with onValueChange.'),
      prop('onValueChange', '(path: string) => void', '-', 'Called when a file is opened.'),
      prop('defaultCollapsed', 'string[]', '[]', 'Folders that start closed.'),
      prop('label', 'string', "'Files'", 'Accessible name of the tree.'),
    ],
  },
  {
    slug: 'dot-chart',
    name: 'DotChart',
    category: 'Data & Layout',
    description: 'A bar chart made of dots, for runs, cost or usage over time.',
    importCode: "import { DotChart } from '@heyomyui/ui';",
    usageCode: `<DotChart
  label="Agent runs"
  data={[
    { label: 'Mon', value: 120 },
    { label: 'Tue', value: 186 },
  ]}
/>`,
    a11yNotes: [
      'The chart is one tab stop. Arrow keys move between bars and each value is announced.',
      'Any value above zero lights at least one dot, so small numbers do not look like none.',
    ],
    props: [
      prop('label', 'string', 'Required', 'What is measured.'),
      prop('data', 'DotChartPoint[]', 'Required', 'Points with label and value.'),
      prop('max', 'number', 'Largest value', 'Value at the top of the chart.'),
      prop('rows', 'number', '9', 'Dots from bottom to top.'),
      prop(
        'formatValue',
        '(value: number) => string',
        'Thousands separators',
        'Writes the values.',
      ),
    ],
  },
];
