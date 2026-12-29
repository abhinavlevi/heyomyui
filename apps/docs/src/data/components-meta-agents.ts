import type { ComponentMeta, PropDoc } from './components-meta';

const prop = (name: string, type: string, defaultValue: string, description: string): PropDoc => ({
  name,
  type,
  defaultValue,
  description,
});

export const AGENT_COMPONENTS_META: ComponentMeta[] = [
  {
    slug: 'prompt-input',
    name: 'PromptInput',
    category: 'AI & Agents',
    description:
      'Auto-growing prompt field with send and stop, plus slots for attachments and a toolbar.',
    importCode: "import { PromptInput } from '@heyomyui/ui';",
    usageCode: `<PromptInput
  placeholder="Ask about this repository"
  streaming={isStreaming}
  onSubmit={(prompt) => send(prompt)}
  onStop={() => controller.abort()}
/>`,
    a11yNotes: [
      'Enter sends and Shift+Enter adds a line. Enter is ignored while composing Japanese, Chinese or Korean text.',
      'Send stays disabled until there is something to send, and becomes a labelled Stop button while streaming.',
    ],
    props: [
      prop('onSubmit', '(prompt: string) => void', '-', 'Receives the trimmed prompt.'),
      prop('streaming', 'boolean', 'false', 'Blocks sending and shows Stop when onStop is set.'),
      prop('onStop', '() => void', '-', 'Called when Stop is pressed.'),
      prop('value', 'string', '-', 'Controlled value. Pair it with onValueChange.'),
      prop('attachments', 'ReactNode', '-', 'Content shown above the text.'),
      prop('toolbar', 'ReactNode', '-', 'Controls shown beside the send button.'),
    ],
  },
  {
    slug: 'conversation',
    name: 'Conversation',
    category: 'AI & Agents',
    description:
      'Message log that follows new content, and stays put as soon as the reader scrolls up.',
    importCode: "import { Conversation, Message, MessageActions } from '@heyomyui/ui';",
    usageCode: `<Conversation style={{ height: 320 }} busy={isStreaming}>
  <Message from="user">Why did the build fail?</Message>
  <Message from="assistant" author="Scout">A test timed out.</Message>
</Conversation>`,
    a11yNotes: [
      'Uses role="log", so new messages are announced without moving focus.',
      'The scroll area is reachable by keyboard, and every message names its sender for screen readers.',
    ],
    props: [
      prop('busy', 'boolean', 'false', 'Marks the log busy while a reply is generated.'),
      prop('label', 'string', "'Conversation'", 'Accessible name of the log.'),
      prop('Message.from', "'user' | 'assistant' | 'system'", 'Required', 'Who sent the message.'),
      prop('Message.author', 'string', '-', 'Sender name announced by screen readers.'),
      prop('Message.avatar', 'ReactNode', '-', 'Avatar shown beside the message.'),
    ],
  },
  {
    slug: 'streaming-text',
    name: 'StreamingText',
    category: 'AI & Agents',
    description: 'Turns bursty token streams into an even, readable reveal.',
    importCode: "import { StreamingText } from '@heyomyui/ui';",
    usageCode: `<StreamingText
  text={receivedSoFar}
  streaming={!isFinished}
  onComplete={showActions}
/>`,
    a11yNotes: [
      'Screen readers get the received text directly and never hear a half-revealed word.',
      'With reduced motion turned on, text appears immediately and the caret stops blinking.',
    ],
    props: [
      prop('text', 'string', 'Required', 'Full text received so far. Append as tokens arrive.'),
      prop('streaming', 'boolean', 'false', 'Keeps the caret visible while more text is expected.'),
      prop('speed', 'number', '120', 'Characters revealed per second.'),
      prop('animate', 'boolean', 'true', 'Set to false to skip the reveal.'),
      prop('onComplete', '() => void', '-', 'Called once everything has been revealed.'),
    ],
  },
  {
    slug: 'reasoning',
    name: 'Reasoning',
    category: 'AI & Agents',
    description: 'Shows model thinking as it happens, then folds it into a single line.',
    importCode: "import { Reasoning } from '@heyomyui/ui';",
    usageCode: `<Reasoning streaming={isThinking} duration={seconds}>
  The invoice date is built in UTC, so mornings in Auckland land on the previous day.
</Reasoning>`,
    a11yNotes: [
      'The trigger is a native button with aria-expanded and aria-controls.',
      'Once someone opens or closes the panel, it stops opening and folding on its own.',
    ],
    props: [
      prop('streaming', 'boolean', 'false', 'Opens the panel, then folds it when this ends.'),
      prop('duration', 'number', '-', 'Thinking time in seconds, shown when done.'),
      prop('open', 'boolean', '-', 'Controlled open state. Pair it with onOpenChange.'),
      prop('defaultOpen', 'boolean', 'streaming', 'Initial open state.'),
    ],
  },
  {
    slug: 'tool-call',
    name: 'ToolCall',
    category: 'AI & Agents',
    description: 'One tool invocation with its status, arguments, result and approval controls.',
    importCode: "import { ToolCall } from '@heyomyui/ui';",
    usageCode: `<ToolCall
  name="create_pull_request"
  status="awaiting-approval"
  input={{ base: 'main', title: 'Fix invoice dates' }}
  onApprove={run}
  onDeny={cancel}
/>`,
    a11yNotes: [
      'The arguments cannot be collapsed while approval is pending, so nobody approves something hidden.',
      'Status is written out as well as colored, and changes are announced through role="status".',
    ],
    props: [
      prop('name', 'string', 'Required', 'Tool identifier.'),
      prop(
        'status',
        "'pending' | 'running' | 'awaiting-approval' | 'success' | 'error' | 'denied'",
        'Required',
        'Where the call is in its life.',
      ),
      prop('summary', 'ReactNode', '-', 'Plain-language description beside the name.'),
      prop('input', 'unknown', '-', 'Arguments. Objects render as JSON.'),
      prop('output', 'unknown', '-', 'Result. Objects render as JSON.'),
      prop('duration', 'number', '-', 'Run time in milliseconds.'),
      prop('onApprove', '() => void', '-', 'Shows Approve while approval is pending.'),
      prop('onDeny', '() => void', '-', 'Shows Deny while approval is pending.'),
    ],
  },
  {
    slug: 'agent-plan',
    name: 'AgentPlan',
    category: 'AI & Agents',
    description: 'The steps an agent intends to take, with live progress on each one.',
    importCode: "import { AgentPlan } from '@heyomyui/ui';",
    usageCode: `<AgentPlan
  title="Fix invoice dates"
  steps={[
    { id: 'find', title: 'Find the formatter', status: 'complete' },
    { id: 'fix', title: 'Use the customer time zone', status: 'active' },
    { id: 'test', title: 'Run the tests', status: 'pending' },
  ]}
/>`,
    a11yNotes: [
      'An ordered list where the active step carries aria-current="step".',
      'Each step reads its status aloud, so progress never depends on color or icons.',
    ],
    props: [
      prop('steps', 'AgentPlanStep[]', 'Required', 'Steps with id, title, status and description.'),
      prop('title', 'string', "'Plan'", 'Heading and progress bar label.'),
    ],
  },
  {
    slug: 'agent-status',
    name: 'AgentStatus',
    category: 'AI & Agents',
    description: 'Nine-dot glyph that moves differently for each thing an agent can be doing.',
    importCode: "import { AgentStatus } from '@heyomyui/ui';",
    usageCode: `<AgentStatus state="thinking" />`,
    a11yNotes: [
      'Announces changes through role="status". The glyph itself is decorative.',
      'hideLabel only hides the text visually. Reduced motion shows a still glyph.',
    ],
    props: [
      prop(
        'state',
        "'idle' | 'thinking' | 'searching' | 'writing' | 'waiting' | 'done' | 'error'",
        'Required',
        'What the agent is doing.',
      ),
      prop('label', 'string', 'Per state', 'Overrides the text.'),
      prop('hideLabel', 'boolean', 'false', 'Shows only the glyph.'),
      prop('size', "'sm' | 'md' | 'lg'", "'md'", 'Glyph and text size.'),
    ],
  },
  {
    slug: 'diff-view',
    name: 'DiffView',
    category: 'AI & Agents',
    description: 'Line diff with folding and accept or reject, computed from two strings.',
    importCode: "import { DiffView } from '@heyomyui/ui';",
    usageCode: `<DiffView
  fileName="src/invoice.ts"
  before={original}
  after={proposed}
  onAccept={apply}
  onReject={discard}
/>`,
    a11yNotes: [
      'Changed lines are prefixed with "Added" or "Removed" for screen readers, and + or - on screen.',
      'Wide files scroll inside a labelled region that can be focused by keyboard.',
    ],
    props: [
      prop('fileName', 'string', 'Required', 'Path shown in the header.'),
      prop('before', 'string', 'Required', 'Original text.'),
      prop('after', 'string', 'Required', 'Proposed text.'),
      prop('contextLines', 'number', '3', 'Unchanged lines kept around each change.'),
      prop('status', "'pending' | 'accepted' | 'rejected'", "'pending'", 'Review outcome.'),
      prop('onAccept', '() => void', '-', 'Shows Accept while pending.'),
      prop('onReject', '() => void', '-', 'Shows Reject while pending.'),
    ],
  },
  {
    slug: 'citation',
    name: 'Citation',
    category: 'AI & Agents',
    description: 'Inline source marker that opens a card, with a matching source list.',
    importCode: "import { Citation, SourceList } from '@heyomyui/ui';",
    usageCode: `<p>
  toISOString always returns UTC.
  <Citation index={1} source={{ title: 'Date.prototype.toISOString()', url }} />
</p>`,
    a11yNotes: [
      'Each marker is a button named after its source, so it makes sense out of context.',
      'Only http and https URLs become links. Anything else a model returns stays plain text.',
    ],
    props: [
      prop('index', 'number', 'Required', 'Number shown in the marker.'),
      prop('source', 'CitationSource', 'Required', 'Object with title, url and snippet.'),
      prop('SourceList.sources', 'CitationSource[]', 'Required', 'Sources in citation order.'),
    ],
  },
  {
    slug: 'suggestions',
    name: 'Suggestions',
    category: 'AI & Agents',
    description: 'Ready-made prompts that give people a place to start.',
    importCode: "import { Suggestions, Suggestion } from '@heyomyui/ui';",
    usageCode: `<Suggestions>
  <Suggestion value="Summarize this thread" onSelect={send} />
  <Suggestion value="Draft a reply" onSelect={send} />
</Suggestions>`,
    a11yNotes: ['A labelled group of native buttons, reached with Tab like any other control.'],
    props: [
      prop('Suggestion.value', 'string', 'Required', 'Prompt passed to onSelect.'),
      prop('Suggestion.onSelect', '(value: string) => void', '-', 'Called with the prompt.'),
      prop('Suggestion.icon', 'ReactNode', '-', 'Decorative leading icon.'),
      prop('label', 'string', "'Suggested prompts'", 'Accessible name of the group.'),
    ],
  },
  {
    slug: 'context-meter',
    name: 'ContextMeter',
    category: 'AI & Agents',
    description: 'How full the context window is, what is filling it, and when to act.',
    importCode: "import { ContextMeter } from '@heyomyui/ui';",
    usageCode: `<ContextMeter
  limit={200_000}
  segments={[
    { label: 'Instructions', tokens: 4_200 },
    { label: 'Files', tokens: 61_000 },
    { label: 'Conversation', tokens: 18_500 },
  ]}
/>`,
    a11yNotes: [
      'Uses role="meter" with the percentage and token counts written out as its value text.',
      'Warnings are stated in words as well as color.',
    ],
    props: [
      prop('limit', 'number', 'Required', 'Context window size in tokens.'),
      prop('segments', 'ContextSegment[]', 'Required', 'Label and token count for each part.'),
      prop('compact', 'boolean', 'false', 'Shows only the bar and the total.'),
      prop('warnAt', 'number', '0.75', 'Fraction that triggers the warning.'),
      prop('criticalAt', 'number', '0.9', 'Fraction that triggers the critical state.'),
    ],
  },
];

export const FOUNDATION_COMPONENTS_META: ComponentMeta[] = [
  {
    slug: 'progress',
    name: 'Progress',
    category: 'Overlays & Feedback',
    description: 'Progress bar for known and unknown durations.',
    importCode: "import { Progress } from '@heyomyui/ui';",
    usageCode: `<Progress label="Uploading" value={64} showLabel />`,
    a11yNotes: [
      'label is required, so the progress bar always has an accessible name.',
      'Leaves out aria-valuenow while the total is unknown.',
    ],
    props: [
      prop('label', 'string', 'Required', 'Accessible name, shown when showLabel is set.'),
      prop('value', 'number | null', 'Required', 'Current value, or null while unknown.'),
      prop('max', 'number', '100', 'Value that counts as complete.'),
      prop('tone', "'accent' | 'success' | 'warning' | 'danger'", "'accent'", 'Bar color.'),
      prop('size', "'sm' | 'md'", "'md'", 'Track height.'),
      prop('showLabel', 'boolean', 'false', 'Shows the label and percentage.'),
    ],
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    category: 'Data & Layout',
    description: 'Placeholder shapes that hold the layout while content loads.',
    importCode: "import { Skeleton } from '@heyomyui/ui';",
    usageCode: `<div aria-busy="true">
  <Skeleton shape="circle" />
  <Skeleton width="60%" />
</div>`,
    a11yNotes: [
      'Hidden from screen readers. Set aria-busy on the region that is loading.',
      'Stops pulsing when reduced motion is turned on.',
    ],
    props: [
      prop('shape', "'text' | 'rect' | 'circle'", "'text'", 'Placeholder shape.'),
      prop('width', 'number | string', '-', 'Any CSS width.'),
      prop('height', 'number | string', '-', 'Any CSS height.'),
    ],
  },
  {
    slug: 'kbd',
    name: 'Kbd',
    category: 'Data & Layout',
    description: 'Keyboard key, for shortcuts in menus, tooltips and help text.',
    importCode: "import { Kbd } from '@heyomyui/ui';",
    usageCode: `<Kbd>⌘</Kbd> <Kbd>K</Kbd>`,
    a11yNotes: ['Renders the native <kbd> element.'],
    props: [prop('children', 'ReactNode', 'Required', 'Key name or symbol.')],
  },
];
