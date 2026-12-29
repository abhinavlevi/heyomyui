/**
 * What people call each component elsewhere. Used by search on this site, and shown on the page, so
 * someone who knows it as a "modal" still finds Dialog. The page title uses `title`.
 */
export const SEARCH_TERMS: Record<string, { title: string; terms: string[] }> = {
  accordion: { title: 'React Accordion', terms: ['collapse', 'expandable section', 'FAQ list'] },
  'agent-graph': {
    title: 'React Multi-Agent Graph',
    terms: ['agent workflow diagram', 'orchestration view', 'node graph'],
  },
  'agent-plan': {
    title: 'React AI Agent Plan and Steps',
    terms: ['task list', 'stepper', 'todo list'],
  },
  'agent-question': {
    title: 'React AI Clarifying Question',
    terms: ['human input', 'multiple choice', 'follow-up question'],
  },
  'agent-status': {
    title: 'React AI Thinking Indicator',
    terms: ['typing indicator', 'loading dots', 'AI loader'],
  },
  'alert-dialog': {
    title: 'React Confirm Dialog',
    terms: ['confirmation modal', 'delete confirmation'],
  },
  avatar: { title: 'React Avatar', terms: ['profile picture', 'user image', 'initials'] },
  badge: { title: 'React Badge', terms: ['tag', 'chip', 'status label', 'pill'] },
  button: { title: 'React Button', terms: ['link button', 'loading button', 'call to action'] },
  card: { title: 'React Card', terms: ['panel', 'tile', 'box'] },
  checkbox: { title: 'React Checkbox', terms: ['tick box', 'multi-select'] },
  citation: {
    title: 'React AI Citations and Sources',
    terms: ['inline source', 'reference', 'footnote'],
  },
  command: {
    title: 'React Command Palette',
    terms: ['cmd+k menu', 'spotlight search', 'quick actions'],
  },
  'context-meter': {
    title: 'React Context Window Meter',
    terms: ['token counter', 'token usage', 'context limit'],
  },
  conversation: {
    title: 'React AI Chat Conversation',
    terms: ['chat window', 'message list', 'chat thread'],
  },
  'data-table': { title: 'React Data Table', terms: ['data grid', 'sortable table', 'pagination'] },
  dialog: { title: 'React Dialog', terms: ['modal', 'popup', 'lightbox'] },
  'diff-view': {
    title: 'React Diff Viewer',
    terms: ['code diff', 'compare changes', 'code review'],
  },
  'dot-chart': {
    title: 'React Dot Matrix Bar Chart',
    terms: ['usage chart', 'analytics graph', 'histogram'],
  },
  'dropdown-menu': {
    title: 'React Dropdown Menu',
    terms: ['context menu', 'actions menu', 'kebab menu'],
  },
  'file-tree': {
    title: 'React File Tree',
    terms: ['file explorer', 'folder tree', 'changed files'],
  },
  'icon-button': { title: 'React Icon Button', terms: ['toolbar button', 'icon only button'] },
  input: { title: 'React Text Input', terms: ['text field', 'form field', 'search box'] },
  kbd: { title: 'React Kbd Keyboard Key', terms: ['shortcut', 'hotkey'] },
  'model-picker': {
    title: 'React AI Model Picker',
    terms: ['model selector', 'LLM dropdown', 'switch model'],
  },
  popover: { title: 'React Popover', terms: ['popup panel', 'floating panel', 'flyout'] },
  progress: { title: 'React Progress Bar', terms: ['loading bar', 'upload progress'] },
  'prompt-input': {
    title: 'React AI Prompt Input',
    terms: ['chat input', 'composer', 'message box'],
  },
  'radio-group': { title: 'React Radio Group', terms: ['radio buttons', 'single choice'] },
  reasoning: {
    title: 'React AI Reasoning and Thinking',
    terms: ['chain of thought', 'thinking block'],
  },
  'run-timeline': {
    title: 'React Agent Trace Viewer',
    terms: ['trace waterfall', 'LLM observability', 'spans', 'gantt'],
  },
  select: { title: 'React Select', terms: ['dropdown', 'picker', 'combo box'] },
  separator: { title: 'React Separator', terms: ['divider', 'horizontal rule'] },
  skeleton: { title: 'React Skeleton', terms: ['loading placeholder', 'shimmer'] },
  'streaming-text': {
    title: 'React Streaming Text for LLMs',
    terms: ['typewriter effect', 'token streaming'],
  },
  suggestions: {
    title: 'React AI Prompt Suggestions',
    terms: ['starter prompts', 'quick replies'],
  },
  switch: { title: 'React Switch', terms: ['toggle', 'on off'] },
  tabs: { title: 'React Tabs', terms: ['tab bar', 'segmented control'] },
  terminal: {
    title: 'React Terminal Output',
    terms: ['console', 'command line', 'ANSI log viewer'],
  },
  textarea: { title: 'React Textarea', terms: ['multiline input', 'auto-resize text box'] },
  toast: { title: 'React Toast', terms: ['notification', 'snackbar', 'alert message'] },
  'tool-call': {
    title: 'React AI Tool Call and Approval',
    terms: ['function call', 'human in the loop', 'permission request'],
  },
  tooltip: { title: 'React Tooltip', terms: ['hint', 'hover label'] },
  'voice-wave': {
    title: 'React Voice Visualizer',
    terms: ['audio waveform', 'voice assistant', 'microphone level'],
  },
};
