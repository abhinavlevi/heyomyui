/** The part of the docs a type signature cannot tell you: when to reach for it, and the keys. */
export interface Guidance {
  /** Good reasons to use it. */
  use: string[];
  /** Cases where something else fits better, with the component to use instead. */
  instead?: Array<{ when: string; use: string }>;
  /** Keys and what they do. */
  keys?: Array<[string, string]>;
  /** Components that are often used with it. */
  related: string[];
}

const MENU_KEYS: Array<[string, string]> = [
  ['Enter, Space or Down', 'Opens the menu'],
  ['Up, Down', 'Moves between items'],
  ['Any letter', 'Jumps to an item that starts with it'],
  ['Escape', 'Closes and returns to the trigger'],
];
const DIALOG_KEYS: Array<[string, string]> = [
  ['Tab, Shift + Tab', 'Moves through the controls and stays inside'],
  ['Escape', 'Closes and returns to the trigger'],
];

export const GUIDANCE: Record<string, Guidance> = {
  'agent-graph': {
    use: ['More than one agent works on a task.', 'People ask which agent is holding things up.'],
    instead: [{ when: 'One agent works through steps in order', use: 'agent-plan' }],
    related: ['run-timeline', 'agent-status', 'agent-plan'],
  },
  'run-timeline': {
    use: ['You need to find the slow or failed step.', 'Steps overlap in time.'],
    instead: [{ when: 'People only need to know what is left', use: 'agent-plan' }],
    keys: [
      ['Tab', 'Moves between steps, when they can be opened'],
      ['Enter or Space', 'Opens a step, or folds the ones inside it'],
    ],
    related: ['agent-graph', 'dot-chart', 'tool-call'],
  },
  'agent-question': {
    use: ['A wrong guess would waste work.', 'There are a few likely answers.'],
    instead: [{ when: 'You need a yes or no before a tool runs', use: 'tool-call' }],
    keys: [
      ['1 to 9', 'Chooses that option'],
      ['Up, Down', 'Moves between options, when only one can be chosen'],
      ['Enter', 'Sends the answer'],
    ],
    related: ['tool-call', 'conversation', 'suggestions'],
  },
  'voice-wave': {
    use: ['People talk to your agent.', 'They need to see that it can hear them.'],
    instead: [{ when: 'The agent only reads and writes text', use: 'agent-status' }],
    related: ['agent-status', 'conversation'],
  },
  'model-picker': {
    use: ['People can choose the model.', 'The choice trades speed for quality.'],
    instead: [{ when: 'The options are plain names', use: 'select' }],
    keys: MENU_KEYS,
    related: ['prompt-input', 'context-meter'],
  },
  terminal: {
    use: ['An agent runs shell commands.', 'People need to check the output themselves.'],
    instead: [{ when: 'The tool returns data, not text', use: 'tool-call' }],
    keys: [['Up, Down', 'Scrolls the output, when it has focus']],
    related: ['file-tree', 'diff-view', 'tool-call'],
  },
  'file-tree': {
    use: ['An agent changed several files.', 'People open files one at a time.'],
    instead: [{ when: 'Only one file changed', use: 'diff-view' }],
    keys: [
      ['Up, Down', 'Moves between rows'],
      ['Right, Left', 'Opens and closes a folder, or moves in and out of it'],
      ['Home, End', 'Moves to the first or last row'],
      ['Enter or Space', 'Opens the file'],
    ],
    related: ['diff-view', 'terminal'],
  },
  'dot-chart': {
    use: ['You show one number over time.', 'The trend matters more than exact values.'],
    instead: [{ when: 'People compare many columns of data', use: 'data-table' }],
    keys: [
      ['Left, Right', 'Moves between bars'],
      ['Home, End', 'Moves to the first or last bar'],
    ],
    related: ['progress', 'context-meter', 'data-table'],
  },
  'prompt-input': {
    use: ['People write free text to an agent.', 'They need to stop a reply that is under way.'],
    instead: [{ when: 'The text is part of a form', use: 'textarea' }],
    keys: [
      ['Enter', 'Sends the prompt'],
      ['Shift + Enter', 'Adds a line'],
    ],
    related: ['suggestions', 'conversation', 'context-meter'],
  },
  conversation: {
    use: ['Messages arrive while someone is reading.', 'You mix text with tool calls and plans.'],
    related: ['prompt-input', 'streaming-text', 'reasoning', 'tool-call'],
  },
  'streaming-text': {
    use: ['Text arrives in chunks of uneven size.'],
    instead: [{ when: 'You are waiting for the first word', use: 'agent-status' }],
    related: ['conversation', 'reasoning', 'citation'],
  },
  reasoning: {
    use: ['Your model returns its thinking.', 'People may want to check how it got there.'],
    instead: [{ when: 'You have a list of steps, not prose', use: 'agent-plan' }],
    keys: [['Enter or Space', 'Opens or closes the panel']],
    related: ['conversation', 'agent-plan', 'agent-status'],
  },
  'tool-call': {
    use: [
      'An agent calls a function, and people should see what went in and out.',
      'An action needs a person to say yes first.',
    ],
    instead: [
      { when: 'The change is an edit to a file', use: 'diff-view' },
      { when: 'A person, not an agent, started something final', use: 'alert-dialog' },
    ],
    keys: [
      ['Enter or Space', 'Opens or closes the details'],
      ['Tab', 'Moves to Approve and Deny'],
    ],
    related: ['agent-plan', 'diff-view', 'agent-status'],
  },
  'agent-plan': {
    use: ['Work takes several steps.', 'People should see what comes next, not only what is done.'],
    instead: [{ when: 'You only know a percentage', use: 'progress' }],
    related: ['tool-call', 'agent-status', 'reasoning'],
  },
  'agent-status': {
    use: ['One short line can say what the agent is doing.', 'Several agents run side by side.'],
    instead: [
      { when: 'You know how far along it is', use: 'progress' },
      { when: 'Content is loading, not an agent working', use: 'skeleton' },
    ],
    related: ['agent-plan', 'conversation', 'context-meter'],
  },
  'diff-view': {
    use: ['An agent proposes an edit.', 'People need to accept or reject it.'],
    keys: [
      ['Tab', 'Moves to fold buttons, Reject and Accept'],
      ['Left, Right', 'Scrolls long lines when the code has focus'],
    ],
    related: ['tool-call', 'agent-plan', 'conversation'],
  },
  citation: {
    use: ['An answer makes claims people may want to check.'],
    instead: [{ when: 'You need to explain a term, not cite it', use: 'popover' }],
    keys: [
      ['Enter or Space', 'Opens the source'],
      ['Escape', 'Closes it and returns to the marker'],
    ],
    related: ['streaming-text', 'conversation', 'popover'],
  },
  suggestions: {
    use: ['The conversation is empty.', 'There is an obvious next question.'],
    instead: [{ when: 'The choices are settings, not prompts', use: 'radio-group' }],
    keys: [['Enter or Space', 'Sends the suggestion']],
    related: ['prompt-input', 'conversation'],
  },
  'context-meter': {
    use: ['Long sessions can run out of context.', 'People can do something about it.'],
    instead: [{ when: 'The total has nothing to do with tokens', use: 'progress' }],
    related: ['prompt-input', 'agent-status', 'progress'],
  },
  button: {
    use: ['Something happens when people press it.'],
    instead: [
      { when: 'There is only room for an icon', use: 'icon-button' },
      { when: 'It turns a setting on or off', use: 'switch' },
    ],
    keys: [['Enter or Space', 'Presses the button']],
    related: ['icon-button', 'dropdown-menu', 'toast'],
  },
  'icon-button': {
    use: ['Space is tight and the icon is widely understood.'],
    instead: [{ when: 'People would have to guess', use: 'button' }],
    keys: [['Enter or Space', 'Presses the button']],
    related: ['tooltip', 'button', 'dropdown-menu'],
  },
  input: {
    use: ['The answer fits on one line.'],
    instead: [
      { when: 'The answer may take several lines', use: 'textarea' },
      { when: 'There are a few known answers', use: 'select' },
    ],
    related: ['textarea', 'select', 'button'],
  },
  textarea: {
    use: ['People may write more than one line.'],
    instead: [{ when: 'The text goes to an agent', use: 'prompt-input' }],
    related: ['input', 'prompt-input', 'button'],
  },
  select: {
    use: ['There are about five or more options, and people know what they want.'],
    instead: [
      { when: 'There are two to four options', use: 'radio-group' },
      { when: 'The list is long enough to search', use: 'command' },
    ],
    keys: [
      ['Enter, Space, Up or Down', 'Opens the list'],
      ['Up, Down', 'Moves between options'],
      ['Home, End', 'Goes to the first or last option'],
      ['Any letter', 'Jumps to an option that starts with it'],
      ['Escape', 'Closes without changing the value'],
    ],
    related: ['radio-group', 'input', 'command'],
  },
  checkbox: {
    use: ['People can pick any number of options.', 'They agree to something before submitting.'],
    instead: [
      { when: 'The change applies right away', use: 'switch' },
      { when: 'Only one option can be chosen', use: 'radio-group' },
    ],
    keys: [['Space', 'Checks or unchecks']],
    related: ['switch', 'radio-group', 'data-table'],
  },
  switch: {
    use: ['A setting is on or off, and changes right away.'],
    instead: [{ when: 'The change waits for a Save button', use: 'checkbox' }],
    keys: [['Enter or Space', 'Turns it on or off']],
    related: ['checkbox', 'popover'],
  },
  'radio-group': {
    use: ['People pick one of a few options and benefit from seeing them all.'],
    instead: [{ when: 'There are more than about five', use: 'select' }],
    keys: [
      ['Tab', 'Moves to the chosen option'],
      ['Arrow keys', 'Moves and chooses'],
      ['Space', 'Chooses the focused option'],
    ],
    related: ['select', 'checkbox', 'tabs'],
  },
  accordion: {
    use: ['Most people need one or two of many sections.'],
    instead: [{ when: 'People switch back and forth between sections', use: 'tabs' }],
    keys: [
      ['Enter or Space', 'Opens or closes the section'],
      ['Up, Down', 'Moves between headings'],
      ['Home, End', 'Goes to the first or last heading'],
    ],
    related: ['tabs', 'card'],
  },
  badge: {
    use: ['A word or a number describes the thing beside it.'],
    instead: [{ when: 'People can press it', use: 'button' }],
    related: ['avatar', 'data-table', 'card'],
  },
  avatar: {
    use: ['A person or agent should be easy to spot in a list.'],
    related: ['badge', 'conversation', 'card'],
  },
  card: {
    use: ['Several things of the same kind sit side by side.'],
    instead: [
      { when: 'People compare values across many items', use: 'data-table' },
      { when: 'You only need space between sections', use: 'separator' },
    ],
    related: ['badge', 'avatar', 'button'],
  },
  'data-table': {
    use: ['People compare, sort or pick from rows with the same fields.'],
    instead: [{ when: 'Each item has its own shape', use: 'card' }],
    keys: [
      ['Enter or Space', 'Sorts by the focused column'],
      ['Space', 'Selects the focused row'],
    ],
    related: ['badge', 'checkbox', 'dropdown-menu'],
  },
  separator: {
    use: ['Space alone does not make a break clear.'],
    related: ['card', 'dropdown-menu'],
  },
  skeleton: {
    use: ['You know the shape of what is coming.', 'Loading usually takes under a few seconds.'],
    instead: [
      { when: 'You can measure how far along it is', use: 'progress' },
      { when: 'An agent is working', use: 'agent-status' },
    ],
    related: ['progress', 'data-table', 'card'],
  },
  kbd: {
    use: ['You mention a key or a shortcut.'],
    related: ['tooltip', 'command', 'dropdown-menu'],
  },
  tabs: {
    use: ['Views of the same thing share one space.'],
    instead: [
      { when: 'Each view is its own page', use: 'button' },
      { when: 'People need two sections at once', use: 'accordion' },
    ],
    keys: [
      ['Tab', 'Moves to the active tab, then into its panel'],
      ['Left, Right', 'Switches tabs. Up and Down when vertical'],
      ['Home, End', 'Goes to the first or last tab'],
    ],
    related: ['accordion', 'card'],
  },
  command: {
    use: ['There is more to find than fits in a menu.', 'People use the app every day.'],
    instead: [{ when: 'There are fewer than ten actions', use: 'dropdown-menu' }],
    keys: [
      ['Up, Down', 'Moves between results'],
      ['Enter', 'Runs the highlighted result'],
      ['Escape', 'Closes, when used in a dialog'],
    ],
    related: ['dialog', 'kbd', 'dropdown-menu'],
  },
  dialog: {
    use: ['A short task needs full attention, then people return to where they were.'],
    instead: [
      { when: 'You are confirming something final', use: 'alert-dialog' },
      { when: 'It is a small setting beside a control', use: 'popover' },
      { when: 'You only need to say something', use: 'toast' },
    ],
    keys: DIALOG_KEYS,
    related: ['alert-dialog', 'popover', 'input'],
  },
  'alert-dialog': {
    use: ['An action cannot be undone, and doing it by accident would hurt.'],
    instead: [
      { when: 'You can offer Undo', use: 'toast' },
      { when: 'An agent is asking', use: 'tool-call' },
    ],
    keys: [
      ['Tab, Shift + Tab', 'Moves between Cancel and the action'],
      ['Escape', 'Cancels and returns to the trigger'],
    ],
    related: ['dialog', 'toast', 'button'],
  },
  'dropdown-menu': {
    use: ['Several actions belong to one thing.'],
    instead: [
      { when: 'People are choosing a value', use: 'select' },
      { when: 'It holds inputs or text', use: 'popover' },
    ],
    keys: [...MENU_KEYS, ['Right, Left', 'Opens or closes a submenu']],
    related: ['button', 'popover', 'command'],
  },
  tooltip: {
    use: ['An icon needs a name.', 'A short hint helps but is not essential.'],
    instead: [
      { when: 'It explains a form field, so everyone should see it', use: 'input' },
      { when: 'It holds links or buttons', use: 'popover' },
    ],
    keys: [
      ['Tab', 'Shows it when the trigger gets focus'],
      ['Escape', 'Hides it'],
    ],
    related: ['icon-button', 'popover', 'kbd'],
  },
  toast: {
    use: ['Something finished, and people can carry on.', 'You can offer Undo.'],
    instead: [{ when: 'People have to act before going on', use: 'alert-dialog' }],
    keys: [
      ['F8', 'Moves focus to the messages'],
      ['Escape', 'Closes the focused message'],
    ],
    related: ['alert-dialog', 'button', 'progress'],
  },
  popover: {
    use: ['A few controls or details belong to one button.'],
    instead: [
      { when: 'It is a list of actions', use: 'dropdown-menu' },
      { when: 'It is only a label', use: 'tooltip' },
    ],
    keys: [
      ['Enter or Space', 'Opens it'],
      ['Tab', 'Moves through the controls inside'],
      ['Escape', 'Closes and returns to the trigger'],
    ],
    related: ['dropdown-menu', 'dialog', 'tooltip'],
  },
  progress: {
    use: ['Work takes more than a few seconds and you can measure it.'],
    instead: [
      { when: 'You know the steps by name', use: 'agent-plan' },
      { when: 'It is a page loading', use: 'skeleton' },
    ],
    related: ['skeleton', 'agent-plan', 'toast'],
  },
};
