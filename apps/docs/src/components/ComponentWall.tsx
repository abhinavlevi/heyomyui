'use client';

import {
  AgentPlan,
  AgentStatus,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Checkbox,
  Citation,
  ContextMeter,
  DiffView,
  DotChart,
  Input,
  Kbd,
  Progress,
  PromptInput,
  RadioGroup,
  RadioGroupItem,
  Skeleton,
  Suggestion,
  Suggestions,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
  Terminal,
  ToolCall,
} from '@heyomyui/ui';
import { Pause, Play, Search } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { INVOICE_DIFF, TO_ISO_STRING_SOURCE } from '@/data/demo-content';

type Piece = [width: number, content: ReactNode];

const ROWS: Piece[][] = [
  [
    [
      400,
      <ToolCall
        key="tool"
        name="send_invoice"
        status="awaiting-approval"
        input={{ customer: 'Northwind', total: 1840 }}
        onApprove={() => {}}
        onDeny={() => {}}
      />,
    ],
    [
      300,
      <AgentPlan
        key="plan"
        title="Plan a launch"
        steps={[
          { id: '1', title: 'Collect the changes', status: 'complete' },
          { id: '2', title: 'Write the announcement', status: 'active' },
          { id: '3', title: 'Schedule it', status: 'pending' },
        ]}
      />,
    ],
    [
      420,
      <Terminal
        key="terminal"
        command="pnpm test"
        exitCode={0}
        duration={2300}
        output={'\u001b[32m✓\u001b[0m invoices.test.ts\n\u001b[1;32m27 passed\u001b[0m\n'}
      />,
    ],
    [560, <DiffView key="diff" {...INVOICE_DIFF} contextLines={1} />],
    [
      320,
      <ContextMeter
        key="meter"
        limit={200_000}
        segments={[
          { label: 'Files', tokens: 92_000 },
          { label: 'Conversation', tokens: 64_000 },
        ]}
      />,
    ],
    [
      260,
      <div key="switches" className="hy-wall__stack">
        <Switch label="Ask before running tools" defaultChecked />
        <Switch label="Remember this thread" />
        <Checkbox label="Share with the team" defaultChecked />
      </div>,
    ],
  ],
  [
    [
      400,
      <PromptInput
        key="prompt"
        defaultValue="Summarize the open pull requests"
        toolbar={<Badge variant="outline">3 files</Badge>}
      />,
    ],
    [
      360,
      <DotChart
        key="chart"
        label="Agent runs"
        rows={6}
        data={[12, 18, 16, 27, 34, 30, 41].map((value, day) => ({
          label: `Day ${day + 1}`,
          value,
        }))}
      />,
    ],
    [220, <AgentStatus key="status" state="searching" size="lg" />],
    [
      330,
      <Suggestions key="suggestions">
        <Suggestion value="Explain this error" />
        <Suggestion value="Write a test" />
        <Suggestion value="Find similar issues" />
      </Suggestions>,
    ],
    [
      300,
      <div key="progress" className="hy-wall__stack">
        <Progress label="Indexing" value={72} showLabel />
        <Progress label="Storage" value={91} tone="warning" showLabel />
      </div>,
    ],
    [
      280,
      <div key="buttons" className="hy-choice-row">
        <Button>Deploy</Button>
        <Button variant="secondary">Preview</Button>
        <Badge variant="success" dot>
          Healthy
        </Badge>
        <Badge variant="accent">Beta</Badge>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </div>,
    ],
    [
      320,
      <p key="citation" className="hy-wall__text">
        Dates are stored in UTC and shown in the customer’s time zone.
        <Citation index={1} source={TO_ISO_STRING_SOURCE} />
      </p>,
    ],
    [
      290,
      <div key="fields" className="hy-wall__stack">
        <Input aria-label="Search" leftElement={<Search size={14} />} placeholder="Search" />
        <Tabs defaultValue="all">
          <TabsList variant="pill">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="open">Open</TabsTrigger>
            <TabsTrigger value="done">Done</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>,
    ],
    [
      280,
      <div key="people" className="hy-wall__stack">
        <span className="hy-team__person">
          <Avatar size="sm">
            <AvatarFallback>PN</AvatarFallback>
          </Avatar>
          Priya Nair
        </span>
        <Skeleton width="80%" />
        <RadioGroup defaultValue="edit" orientation="horizontal">
          <RadioGroupItem value="edit" label="Can edit" />
          <RadioGroupItem value="view" label="Can view" />
        </RadioGroup>
      </div>,
    ],
  ],
];

/** Drifting rows of real components. Decorative, so it is hidden from assistive technology. */
export function ComponentWall() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="hy-wall" data-paused={paused || undefined}>
      <div inert aria-hidden="true">
        {ROWS.map((row, index) => (
          <div key={index} className="hy-wall__row">
            {/* The second copy makes the loop seamless. */}
            {[0, 1].map((copy) =>
              row.map(([width, content], piece) => (
                <div key={`${copy}-${piece}`} className="hy-wall__piece">
                  <div style={{ width }}>{content}</div>
                </div>
              )),
            )}
          </div>
        ))}
      </div>
      <div className="hy-wall__control">
        <Button
          size="sm"
          variant="ghost"
          leftIcon={paused ? <Play size={14} /> : <Pause size={14} />}
          onClick={() => setPaused(!paused)}
        >
          {paused ? 'Resume motion' : 'Pause motion'}
        </Button>
      </div>
    </div>
  );
}
