import { AGENT_COMPONENTS_META, FOUNDATION_COMPONENTS_META } from './components-meta-agents';
import { SIGNATURE_COMPONENTS_META } from './components-meta-signature';

export interface PropDoc {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export type ComponentCategory =
  | 'AI & Agents'
  | 'Actions & Inputs'
  | 'Selection & Disclosure'
  | 'Data & Layout'
  | 'Navigation'
  | 'Overlays & Feedback';

export interface ComponentMeta {
  slug: string;
  name: string;
  category: ComponentCategory;
  description: string;
  importCode: string;
  usageCode: string;
  a11yNotes: string[];
  props: PropDoc[];
}

export const COMPONENT_CATEGORIES: ComponentCategory[] = [
  'AI & Agents',
  'Actions & Inputs',
  'Selection & Disclosure',
  'Data & Layout',
  'Navigation',
  'Overlays & Feedback',
];

const CORE_COMPONENTS_META: ComponentMeta[] = [
  {
    slug: 'button',
    name: 'Button',
    category: 'Actions & Inputs',
    description:
      'Starts an action. It keeps focus while loading, takes icons, and can render as a link.',
    importCode: "import { Button } from '@heyomyui/ui';",
    usageCode: `<Button variant="primary">Deploy</Button>`,
    a11yNotes: [
      'Uses native <button type="button"> by default to prevent accidental form submission.',
      'Loading sets aria-busy and blocks activation, but keeps keyboard focus on the button.',
      'Visible focus ring meets WCAG contrast on both light and dark surfaces.',
    ],
    props: [
      {
        name: 'variant',
        type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'",
        defaultValue: "'primary'",
        description: 'Visual emphasis of the button.',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        defaultValue: "'md'",
        description: 'Height and padding scale.',
      },
      {
        name: 'loading',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Shows a spinner and ignores activation without losing focus.',
      },
      {
        name: 'asChild',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Merges props onto its immediate child element.',
      },
      {
        name: 'leftIcon',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Icon before the label. The spinner replaces it while loading.',
      },
      {
        name: 'rightIcon',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Icon after the label.',
      },
    ],
  },
  {
    slug: 'icon-button',
    name: 'IconButton',
    category: 'Actions & Inputs',
    description:
      'A button that is only an icon. TypeScript asks for a name, so none ends up unlabeled.',
    importCode: "import { IconButton } from '@heyomyui/ui';",
    usageCode: `<IconButton aria-label="Settings" icon={<Settings size={16} />} variant="outline" />`,
    a11yNotes: [
      'Requires aria-label in TypeScript so icon-only controls are never unlabeled.',
      'Marks the inner icon aria-hidden="true" to avoid duplicate screen reader announcements.',
    ],
    props: [
      {
        name: 'variant',
        type: "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger'",
        defaultValue: "'ghost'",
        description: 'Same looks as Button.',
      },
      {
        name: 'loading',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Shows a spinner and ignores presses.',
      },
      {
        name: 'aria-label',
        type: 'string',
        defaultValue: 'Required',
        description: 'Accessible label announced by screen readers.',
      },
      {
        name: 'icon',
        type: 'ReactNode',
        defaultValue: 'Required',
        description: 'Icon element rendered inside the button.',
      },
      {
        name: 'size',
        type: "'xs' | 'sm' | 'md' | 'lg'",
        defaultValue: "'md'",
        description: 'Square button dimensions.',
      },
    ],
  },
  {
    slug: 'input',
    name: 'Input',
    category: 'Actions & Inputs',
    description: 'One line of text, with a label, help and error that are already linked to it.',
    importCode: "import { Input } from '@heyomyui/ui';",
    usageCode: `<Input label="Email" type="email" description="We only use it to sign you in." />`,
    a11yNotes: [
      'Automatically sets aria-invalid="true" when invalid is passed.',
      'The label, description and error props are linked to the input for you. Without a label, pass aria-label.',
    ],
    props: [
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        defaultValue: "'md'",
        description: 'Input height and font size.',
      },
      {
        name: 'invalid',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Applies error styling and aria-invalid.',
      },
      {
        name: 'leftElement',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Leading icon or adornment.',
      },
      {
        name: 'rightElement',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Trailing icon, text or control, such as a clear button.',
      },
      {
        name: 'label',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Visible label, linked to the control.',
      },
      {
        name: 'description',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Help text, announced with the control.',
      },
      {
        name: 'error',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Error message. Marks the control invalid and is announced.',
      },
    ],
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    category: 'Actions & Inputs',
    description:
      'Longer text that can grow as people type, with the same label, help and error as Input.',
    importCode: "import { Textarea } from '@heyomyui/ui';",
    usageCode: `<Textarea label="Release notes" autoResize placeholder="What changed?" />`,
    a11yNotes: [
      'Supports native disabled, readOnly, and aria-invalid attributes.',
      'Maintains clear focus-visible ring contrast in light and dark modes.',
    ],
    props: [
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        defaultValue: "'md'",
        description: 'Padding and font size scale.',
      },
      {
        name: 'resize',
        type: "'none' | 'vertical' | 'both'",
        defaultValue: "'vertical'",
        description: 'Controls CSS resize handle.',
      },
      {
        name: 'invalid',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Applies error border and aria-invalid.',
      },
      {
        name: 'autoResize',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Grows with its content. Set a CSS max-height to cap it.',
      },
      {
        name: 'label',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Visible label, linked to the control.',
      },
      {
        name: 'description',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Help text, announced with the control.',
      },
      {
        name: 'error',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Error message. Marks the control invalid and is announced.',
      },
    ],
  },
  {
    slug: 'select',
    name: 'Select',
    category: 'Actions & Inputs',
    description:
      'Picks one option from a list. Long lists scroll, and typing a letter jumps ahead.',
    importCode:
      "import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@heyomyui/ui';",
    usageCode: `<Select defaultValue="next">
  <SelectTrigger aria-label="Framework"><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectItem value="react">React</SelectItem>
    <SelectItem value="next">Next.js</SelectItem>
  </SelectContent>
</Select>`,
    a11yNotes: [
      'Supports ArrowUp/ArrowDown, Home/End, type-ahead search, and Escape dismissal.',
      'Uses role="combobox" and role="listbox" with aria-selected state.',
    ],
    props: [
      {
        name: 'value',
        type: 'string',
        defaultValue: '-',
        description: 'On Select. Pair it with onValueChange.',
      },
      {
        name: 'defaultValue',
        type: 'string',
        defaultValue: '-',
        description: 'On Select. The first value when you do not control it.',
      },
      {
        name: 'name',
        type: 'string',
        defaultValue: '-',
        description: 'On Select. Submits the value with a form.',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        defaultValue: "'md'",
        description: 'Trigger height and padding.',
      },
      {
        name: 'invalid',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Marks trigger as invalid.',
      },
      {
        name: 'label, description, error',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'On SelectTrigger. Label, help and error text linked to the control.',
      },
    ],
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    category: 'Selection & Disclosure',
    description: 'Picks any number of options, with a third state for “some of them”.',
    importCode: "import { Checkbox } from '@heyomyui/ui';",
    usageCode: `<Checkbox label="Accept terms" description="Required to continue." />`,
    a11yNotes: [
      'Spacebar toggles checked state; auto-links label via generated htmlFor ID.',
      'Exposes aria-checked="mixed" when checked="indeterminate".',
    ],
    props: [
      {
        name: 'onCheckedChange',
        type: "(checked: boolean | 'indeterminate') => void",
        defaultValue: '-',
        description: 'Called with the new state.',
      },
      {
        name: 'description',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Help text, announced with the checkbox.',
      },
      {
        name: 'invalid',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Shows the error state and sets aria-invalid.',
      },
      {
        name: 'checked',
        type: "boolean | 'indeterminate'",
        defaultValue: '-',
        description: 'Controlled checked state.',
      },
      {
        name: 'label',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Optional associated label.',
      },
      { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'", description: 'Checkbox size.' },
    ],
  },
  {
    slug: 'switch',
    name: 'Switch',
    category: 'Selection & Disclosure',
    description: 'Turns a setting on or off right away.',
    importCode: "import { Switch } from '@heyomyui/ui';",
    usageCode: `<Switch label="Dark mode" defaultChecked />`,
    a11yNotes: [
      'Uses role="switch" with aria-checked synchronized to state.',
      'Respects prefers-reduced-motion for thumb transitions.',
    ],
    props: [
      {
        name: 'checked',
        type: 'boolean',
        defaultValue: '-',
        description: 'Pair it with onCheckedChange.',
      },
      {
        name: 'onCheckedChange',
        type: '(checked: boolean) => void',
        defaultValue: '-',
        description: 'Called with the new state.',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg'",
        defaultValue: "'md'",
        description: 'Track and thumb dimensions.',
      },
      {
        name: 'label',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Optional associated label.',
      },
      {
        name: 'description',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Help text, announced with the switch.',
      },
    ],
  },
  {
    slug: 'radio-group',
    name: 'RadioGroup',
    category: 'Selection & Disclosure',
    description: 'Picks one of a few options that are all in view.',
    importCode: "import { RadioGroup, RadioGroupItem } from '@heyomyui/ui';",
    usageCode: `<RadioGroup defaultValue="pro" orientation="horizontal">
  <RadioGroupItem value="free" label="Free" />
  <RadioGroupItem value="pro" label="Pro" />
</RadioGroup>`,
    a11yNotes: [
      'Roving tabindex lets users Tab into the group and navigate items with Arrow keys.',
      'Each RadioGroupItem links its label automatically via unique IDs.',
    ],
    props: [
      {
        name: 'value',
        type: 'string',
        defaultValue: '-',
        description: 'Pair it with onValueChange.',
      },
      {
        name: 'RadioGroupItem.value',
        type: 'string',
        defaultValue: 'Required',
        description: 'Value of this option.',
      },
      {
        name: 'RadioGroupItem.label',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Text beside the option.',
      },
      {
        name: 'RadioGroupItem.description',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Help text, announced with the option.',
      },
      {
        name: 'orientation',
        type: "'vertical' | 'horizontal'",
        defaultValue: "'vertical'",
        description: 'Layout direction of radio items.',
      },
    ],
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    category: 'Selection & Disclosure',
    description: 'Sections that open and close, one at a time or several at once.',
    importCode:
      "import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@heyomyui/ui';",
    usageCode: `<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Does it support React 19?</AccordionTrigger>
    <AccordionContent>Yes, React 18.2+ and React 19.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    a11yNotes: [
      'ArrowDown/ArrowUp moves focus between triggers; Home/End jumps to first/last.',
      'Sets aria-expanded and aria-controls between trigger and content region.',
    ],
    props: [
      {
        name: 'defaultValue',
        type: 'string | string[]',
        defaultValue: '-',
        description: 'Sections that start open.',
      },
      {
        name: 'value',
        type: 'string | string[]',
        defaultValue: '-',
        description: 'Pair it with onValueChange.',
      },
      {
        name: 'type',
        type: "'single' | 'multiple'",
        defaultValue: "'single'",
        description: 'Whether one or multiple items can be open simultaneously.',
      },
      {
        name: 'collapsible',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Allows closing the open item in single mode.',
      },
    ],
  },
  {
    slug: 'badge',
    name: 'Badge',
    category: 'Data & Layout',
    description: 'A small label for status, counts and categories.',
    importCode: "import { Badge } from '@heyomyui/ui';",
    usageCode: `<Badge variant="success" dot>Operational</Badge>`,
    a11yNotes: [
      'Decorative dot uses aria-hidden="true" so screen readers read only the label text.',
    ],
    props: [
      {
        name: 'variant',
        type: "'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'outline'",
        defaultValue: "'neutral'",
        description: 'Semantic color variant.',
      },
      { name: 'size', type: "'sm' | 'md'", defaultValue: "'md'", description: 'Badge size.' },
      {
        name: 'dot',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Renders a leading status indicator dot.',
      },
    ],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    category: 'Data & Layout',
    description: 'A photo of a person or agent, with initials until it loads or if it fails.',
    importCode: "import { Avatar, AvatarImage, AvatarFallback } from '@heyomyui/ui';",
    usageCode: `<Avatar name="Priya Nair" src="/priya.jpg" />`,
    a11yNotes: [
      'Always provide meaningful alt text on AvatarImage when the image conveys identity.',
    ],
    props: [
      {
        name: 'size',
        type: "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
        defaultValue: "'md'",
        description: 'Diameter of the avatar.',
      },
      {
        name: 'name',
        type: 'string',
        defaultValue: '-',
        description: 'Full name. Labels the avatar and supplies its initials.',
      },
      {
        name: 'src',
        type: 'string',
        defaultValue: '-',
        description: 'Image URL, used with name. Initials show if it fails.',
      },
    ],
  },
  {
    slug: 'card',
    name: 'Card',
    category: 'Data & Layout',
    description: 'A surface that groups related content, and can be one big link.',
    importCode:
      "import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@heyomyui/ui';",
    usageCode: `<Card variant="elevated">
  <CardHeader>
    <CardTitle>API Key</CardTitle>
    <CardDescription>Manage production credentials.</CardDescription>
  </CardHeader>
  <CardContent>Key active</CardContent>
</Card>`,
    a11yNotes: ['Uses semantic heading (h3) in CardTitle and paragraph in CardDescription.'],
    props: [
      {
        name: 'variant',
        type: "'default' | 'elevated' | 'outlined' | 'subtle'",
        defaultValue: "'default'",
        description: 'Surface elevation and border style.',
      },
      {
        name: 'interactive',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Adds hover elevation and pointer cursor.',
      },
      {
        name: 'asChild',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Renders the child element as the card, such as a link.',
      },
    ],
  },
  {
    slug: 'data-table',
    name: 'DataTable',
    category: 'Data & Layout',
    description:
      'Sorting, search, selection, paging and loading, from an array and a list of columns.',
    importCode: "import { DataTable, type DataTableColumn } from '@heyomyui/ui';",
    usageCode: `<DataTable data={rows} columns={columns} searchable selectable pageSize={5} />`,
    a11yNotes: [
      'Sets aria-sort="ascending" | "descending" | "none" on sortable column headers.',
      'Row checkboxes are labeled, and the header checkbox shows partial selection.',
    ],
    props: [
      {
        name: 'selectedRowIds',
        type: 'string[]',
        defaultValue: '-',
        description: 'Controlled selection. Pair it with onSelectedRowIdsChange.',
      },
      {
        name: 'caption',
        type: 'string',
        defaultValue: '-',
        description: 'Names the table for screen readers.',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Shown when nothing matches.',
      },
      {
        name: 'data',
        type: 'TData[]',
        defaultValue: 'Required',
        description: 'Array of row objects.',
      },
      {
        name: 'columns',
        type: 'DataTableColumn<TData>[]',
        defaultValue: 'Required',
        description: 'Column definitions.',
      },
      {
        name: 'searchable',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Renders a filter input above the table.',
      },
      {
        name: 'selectable',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Enables row selection checkboxes.',
      },
      {
        name: 'pageSize',
        type: 'number',
        defaultValue: '-',
        description: 'Enables pagination when set.',
      },
      {
        name: 'getRowId',
        type: '(row, index) => string',
        defaultValue: 'Row index',
        description: 'Stable id for selection.',
      },
      {
        name: 'defaultSort',
        type: "{ columnId: string; direction: 'asc' | 'desc' }",
        defaultValue: '-',
        description: 'Sort applied on first render.',
      },
      {
        name: 'loading',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Shows placeholder rows, or dims the current rows while they refresh.',
      },
      {
        name: 'columns[].sortValue',
        type: '(row) => unknown',
        defaultValue: 'accessorKey value',
        description: 'Value to sort by, for computed columns or custom orders.',
      },
    ],
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    category: 'Navigation',
    description: 'Switches between views that share the same space.',
    importCode: "import { Tabs, TabsList, TabsTrigger, TabsContent } from '@heyomyui/ui';",
    usageCode: `<Tabs defaultValue="preview">
  <TabsList variant="pill">
    <TabsTrigger value="preview">Preview</TabsTrigger>
    <TabsTrigger value="code">Code</TabsTrigger>
  </TabsList>
  <TabsContent value="preview">Preview panel</TabsContent>
  <TabsContent value="code">Code panel</TabsContent>
</Tabs>`,
    a11yNotes: ['ArrowLeft/ArrowRight switches tabs automatically with roving tabindex.'],
    props: [
      {
        name: 'defaultValue',
        type: 'string',
        defaultValue: '-',
        description: 'The tab that starts active.',
      },
      {
        name: 'value',
        type: 'string',
        defaultValue: '-',
        description: 'Pair it with onValueChange.',
      },
      {
        name: 'variant',
        type: "'underline' | 'pill'",
        defaultValue: "'underline'",
        description: 'Visual style of TabsList.',
      },
      {
        name: 'orientation',
        type: "'horizontal' | 'vertical'",
        defaultValue: "'horizontal'",
        description: 'Layout and arrow key direction, set on Tabs.',
      },
    ],
  },
  {
    slug: 'command',
    name: 'Command',
    category: 'Navigation',
    description: 'A searchable list of commands, inline or in a dialog.',
    importCode:
      "import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from '@heyomyui/ui';",
    usageCode: `<Command>
  <CommandInput placeholder="Search..." />
  <CommandList>
    <CommandEmpty>No results.</CommandEmpty>
    <CommandGroup heading="Actions">
      <CommandItem onSelect={() => {}}>Create Project</CommandItem>
    </CommandGroup>
  </CommandList>
</Command>`,
    a11yNotes: [
      'Implements combobox + listbox ARIA roles with aria-activedescendant tracking.',
      'ArrowUp/ArrowDown moves active selection; Enter executes the selected CommandItem.',
    ],
    props: [
      {
        name: 'value',
        type: 'string',
        defaultValue: '-',
        description: 'Controlled search query.',
      },
      {
        name: 'onValueChange',
        type: '(value: string) => void',
        defaultValue: '-',
        description: 'Search query change handler.',
      },
      {
        name: 'shouldFilter',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Set to false when you filter the items yourself, for example on a server.',
      },
      {
        name: 'keywords',
        type: 'string[]',
        defaultValue: '-',
        description: 'On CommandItem. Extra words that find the item.',
      },
    ],
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    category: 'Overlays & Feedback',
    description: 'A window over the page for one focused task.',
    importCode:
      "import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@heyomyui/ui';",
    usageCode: `<Dialog>
  <DialogTrigger asChild><Button>Open</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Create Project</DialogTitle>
      <DialogDescription>Configure your new workspace.</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>`,
    a11yNotes: [
      'Traps focus inside the modal while open and restores focus to the trigger on close.',
      'Escape key or backdrop click dismisses the dialog.',
    ],
    props: [
      {
        name: 'open',
        type: 'boolean',
        defaultValue: '-',
        description: 'On Dialog. Pair it with onOpenChange.',
      },
      {
        name: 'showCloseButton',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Renders the top-right dismiss button.',
      },
      {
        name: 'size',
        type: "'sm' | 'md' | 'lg' | 'xl'",
        defaultValue: "'md'",
        description: 'On DialogContent. Maximum width.',
      },
      {
        name: 'DialogBody',
        type: 'component',
        defaultValue: 'None',
        description: 'Scrolls long content while the header and footer stay in view.',
      },
    ],
  },
  {
    slug: 'dropdown-menu',
    name: 'DropdownMenu',
    category: 'Overlays & Feedback',
    description: 'A list of actions behind a button, with shortcuts, toggles and submenus.',
    importCode:
      "import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@heyomyui/ui';",
    usageCode: `<DropdownMenu>
  <DropdownMenuTrigger asChild><Button variant="outline">Options</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Duplicate</DropdownMenuItem>
    <DropdownMenuItem destructive>Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    a11yNotes: [
      'Full ArrowUp/ArrowDown, type-ahead, submenu ArrowRight/ArrowLeft, and Escape support.',
    ],
    props: [
      {
        name: 'onSelect',
        type: '(event: Event) => void',
        defaultValue: '-',
        description: 'On items. Call event.preventDefault() to keep the menu open.',
      },
      {
        name: 'align',
        type: "'start' | 'center' | 'end'",
        defaultValue: '-',
        description: 'On DropdownMenuContent. Which edge lines up with the trigger.',
      },
      {
        name: 'destructive',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Styles DropdownMenuItem as a destructive action.',
      },
    ],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    category: 'Overlays & Feedback',
    description: 'A short hint on hover and keyboard focus. No provider needed.',
    importCode: "import { Tooltip, TooltipTrigger, TooltipContent } from '@heyomyui/ui';",
    usageCode: `<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="outline">Hover me</Button>
  </TooltipTrigger>
  <TooltipContent>Works on hover and keyboard focus</TooltipContent>
</Tooltip>`,
    a11yNotes: ['Opens on keyboard focus as well as pointer hover; Escape dismisses immediately.'],
    props: [
      {
        name: 'side',
        type: "'top' | 'right' | 'bottom' | 'left'",
        defaultValue: "'top'",
        description: 'On TooltipContent. It flips when there is no room.',
      },
      {
        name: 'showArrow',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Renders the pointer arrow on TooltipContent.',
      },
      {
        name: 'sideOffset',
        type: 'number',
        defaultValue: '6',
        description: 'Distance in pixels from the trigger.',
      },
    ],
  },
  {
    slug: 'toast',
    name: 'Toast',
    category: 'Overlays & Feedback',
    description: 'A short message that comes and goes. Call toast() from anywhere.',
    importCode: "import { Toaster, toast } from '@heyomyui/ui';",
    usageCode: `toast({
  title: 'Deployment complete',
  description: 'Production build is live.',
  variant: 'success',
});`,
    a11yNotes: [
      'Announces notifications via polite live region without stealing keyboard focus.',
      'Supports swipe-to-dismiss and accessible close button.',
    ],
    props: [
      {
        name: 'variant',
        type: "'default' | 'success' | 'warning' | 'danger'",
        defaultValue: "'default'",
        description: 'Semantic accent border on the toast.',
      },
      {
        name: 'duration',
        type: 'number',
        defaultValue: '4000',
        description: 'Auto-dismiss delay in milliseconds.',
      },
      {
        name: 'id',
        type: 'string',
        defaultValue: 'Generated',
        description: 'Reuse an id to update a visible toast.',
      },
      {
        name: 'action',
        type: '{ label: string; onClick: () => void }',
        defaultValue: '-',
        description: 'One follow-up, such as Undo.',
      },
      {
        name: 'toast.success, warning, error, loading',
        type: '(title, options?) => { id, dismiss }',
        defaultValue: 'None',
        description: 'Shortcuts for each variant.',
      },
      {
        name: 'toast.promise',
        type: '(promise, { loading, success, error }) => promise',
        defaultValue: 'None',
        description: 'Follows a promise from loading to its result in one toast.',
      },
      {
        name: 'toast.dismiss',
        type: '(id?: string) => void',
        defaultValue: 'None',
        description: 'Closes one toast, or all of them.',
      },
    ],
  },
  {
    slug: 'popover',
    name: 'Popover',
    category: 'Overlays & Feedback',
    description: 'A small panel attached to a button, for controls and details.',
    importCode: "import { Popover, PopoverTrigger, PopoverContent } from '@heyomyui/ui';",
    usageCode: `<Popover>
  <PopoverTrigger asChild><Button variant="outline">Configure</Button></PopoverTrigger>
  <PopoverContent>Popover content</PopoverContent>
</Popover>`,
    a11yNotes: [
      'Manages focus entry and returns focus to PopoverTrigger on Escape or outside click.',
    ],
    props: [
      {
        name: 'open',
        type: 'boolean',
        defaultValue: '-',
        description: 'On Popover. Pair it with onOpenChange.',
      },
      {
        name: 'showArrow',
        type: 'boolean',
        defaultValue: 'false',
        description: 'Renders a directional arrow.',
      },
      {
        name: 'align',
        type: "'start' | 'center' | 'end'",
        defaultValue: "'center'",
        description: 'Alignment relative to trigger.',
      },
    ],
  },
  {
    slug: 'separator',
    name: 'Separator',
    category: 'Data & Layout',
    description: 'A thin line between things, with an optional label.',
    importCode: "import { Separator } from '@heyomyui/ui';",
    usageCode: `<Separator label="Today" />`,
    a11yNotes: [
      'Decorative by default, so screen readers skip the line. Set decorative={false} when the break carries meaning.',
    ],
    props: [
      {
        name: 'orientation',
        type: "'horizontal' | 'vertical'",
        defaultValue: "'horizontal'",
        description: 'Direction of the line.',
      },
      {
        name: 'label',
        type: 'ReactNode',
        defaultValue: '-',
        description: 'Text in the middle. Horizontal only.',
      },
      {
        name: 'decorative',
        type: 'boolean',
        defaultValue: 'true',
        description: 'Hides the line from screen readers.',
      },
    ],
  },
  {
    slug: 'alert-dialog',
    name: 'AlertDialog',
    category: 'Overlays & Feedback',
    description: 'Asks people to confirm before something that cannot be undone.',
    importCode:
      "import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogTitle, AlertDialogAction } from '@heyomyui/ui';",
    usageCode: `<AlertDialog>
  <AlertDialogTrigger asChild><Button variant="danger">Delete</Button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Delete Northwind?</AlertDialogTitle>
    <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    <AlertDialogFooter>
      <AlertDialogCancel>Keep it</AlertDialogCancel>
      <AlertDialogAction variant="danger" onClick={remove}>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`,
    a11yNotes: [
      'Uses role="alertdialog", and the title and description are read out when it opens.',
      'Focus starts on Cancel, and a click outside does not close it, so nothing happens by accident.',
    ],
    props: [
      {
        name: 'AlertDialogAction.variant',
        type: "'primary' | 'danger'",
        defaultValue: "'primary'",
        description: 'Use danger when something is lost.',
      },
      {
        name: 'open',
        type: 'boolean',
        defaultValue: '-',
        description: 'On AlertDialog. Pair it with onOpenChange.',
      },
    ],
  },
];

/** Ordered by category, so previous and next links match the sidebar. */
export const COMPONENTS_META: ComponentMeta[] = COMPONENT_CATEGORIES.flatMap((category) =>
  [
    ...AGENT_COMPONENTS_META,
    ...SIGNATURE_COMPONENTS_META,
    ...CORE_COMPONENTS_META,
    ...FOUNDATION_COMPONENTS_META,
  ].filter((component) => component.category === category),
);

export function getComponentMetaBySlug(slug: string): ComponentMeta | undefined {
  return COMPONENTS_META.find((c) => c.slug === slug);
}

export function getAdjacentComponents(slug: string): {
  prev: ComponentMeta | null;
  next: ComponentMeta | null;
} {
  const idx = COMPONENTS_META.findIndex((c) => c.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? COMPONENTS_META[idx - 1]! : null,
    next: idx < COMPONENTS_META.length - 1 ? COMPONENTS_META[idx + 1]! : null,
  };
}
