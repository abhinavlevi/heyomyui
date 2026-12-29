'use client';

import {
  AgentPlan,
  AgentStatus,
  Badge,
  Button,
  Citation,
  ContextMeter,
  Conversation,
  DataTable,
  DiffView,
  Message,
  PromptInput,
  Reasoning,
  StreamingText,
  Suggestion,
  Suggestions,
  ToolCall,
  type AgentPlanStep,
  type AgentState,
  type CitationSource,
  type DiffViewStatus,
  type ToolCallStatus,
} from '@heyomyui/ui';
import { RotateCcw } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { INVOICE_DIFF, TO_ISO_STRING_SOURCE } from '@/data/demo-content';

/** The run moves through these in order. `approval` holds until the visitor decides. */
const STAGES = ['reasoning', 'first', 'second', 'approval', 'action', 'answer', 'done'] as const;
type Stage = (typeof STAGES)[number];

const STAGE_MS: Partial<Record<Stage, number>> = {
  reasoning: 3200,
  first: 1500,
  second: 1900,
  action: 1500,
};

interface DemoTool {
  name: string;
  summary?: string;
  input: unknown;
  output: string;
  duration: number;
}

interface Scenario {
  id: string;
  prompt: string;
  reasoning: string;
  plan: [string, string, string, string];
  tools: [DemoTool, DemoTool, DemoTool];
  approved: string;
  denied: string;
  source?: CitationSource;
  artifact: 'diff' | 'funnel';
}

const SCENARIOS: [Scenario, Scenario] = [
  {
    id: 'invoice',
    prompt: 'Customers in Auckland see the wrong day on their invoices. Can you fix it?',
    reasoning:
      'The date is off by one day, and only for customers far ahead of UTC. That points to a conversion somewhere between storing the date and printing it.',
    plan: [
      'Work out the likely cause',
      'Find where the date is printed',
      'Fix it and run the tests',
      'Open a pull request',
    ],
    tools: [
      {
        name: 'search_code',
        summary: 'toISOString in src/invoices',
        input: { query: 'toISOString', path: 'src/invoices' },
        output: 'src/invoices/format-date.ts:4',
        duration: 212,
      },
      {
        name: 'run_tests',
        summary: 'invoices',
        input: { project: 'invoices' },
        output: '24 passed, 0 failed',
        duration: 1840,
      },
      {
        name: 'create_pull_request',
        input: { base: 'main', title: 'Print invoice dates in the customer time zone' },
        output: 'Pull request opened',
        duration: 930,
      },
    ],
    approved:
      'The pull request is open. Invoice dates were converted to UTC before printing, so mornings in Auckland showed the day before. They now use the customer’s own time zone.',
    denied:
      'No pull request was opened. The fix is ready in format-date.ts whenever you want to look at it.',
    source: TO_ISO_STRING_SOURCE,
    artifact: 'diff',
  },
  {
    id: 'signups',
    prompt: 'Signups dropped this week. Where are we losing people?',
    reasoning:
      'Traffic is steady, so the loss is inside the signup flow. Comparing each step with last week should show which one changed.',
    plan: [
      'Rule out a traffic change',
      'Compare each signup step',
      'Match the drop to a release',
      'Tell the growth team',
    ],
    tools: [
      {
        name: 'query_funnel',
        summary: 'this week against last week',
        input: { funnel: 'signup', compare: 'previous_week' },
        output: 'Verify email: 81% last week, 58% this week',
        duration: 640,
      },
      {
        name: 'list_releases',
        summary: 'last 7 days',
        input: { days: 7 },
        output: 'Tuesday: moved verification emails to a new sender domain',
        duration: 180,
      },
      {
        name: 'post_message',
        input: {
          channel: '#growth',
          text: 'Email verification fell from 81% to 58% after Tuesday’s sender change.',
        },
        output: 'Message posted',
        duration: 410,
      },
    ],
    approved:
      'The growth team has the details. The drop is all in email verification, which fell from 81% to 58% on Tuesday, the day the sender domain changed. Check whether those emails are landing in spam.',
    denied:
      'Nothing was posted. The drop is all in email verification, starting the day the sender domain changed.',
    artifact: 'funnel',
  },
];

const FUNNEL = [
  { step: 'Visit pricing', lastWeek: '100%', thisWeek: '100%' },
  { step: 'Create account', lastWeek: '34%', thisWeek: '33%' },
  { step: 'Verify email', lastWeek: '81%', thisWeek: '58%' },
  { step: 'Invite a teammate', lastWeek: '46%', thisWeek: '45%' },
];

const CUSTOM_ANSWER =
  'This demo is scripted, so your message was not sent anywhere. In your app, onSubmit hands you this text to pass to whichever model you use.';

interface Run {
  /** Changes on every run, so components that animate start fresh. */
  id: number;
  scenario: Scenario | null;
  prompt: string;
  stage: Stage;
  approved: boolean | null;
  stopped: boolean;
}

function toolStatus(run: Run, runsAt: Stage): ToolCallStatus {
  const now = STAGES.indexOf(run.stage);
  const at = STAGES.indexOf(runsAt);
  if (now > at) return 'success';
  return run.stopped ? 'error' : 'running';
}

function planSteps(run: Run, scenario: Scenario): AgentPlanStep[] {
  const now = STAGES.indexOf(run.stage);
  // The last step covers both asking for approval and acting on it.
  const spans: Array<[Stage, Stage]> = [
    ['reasoning', 'reasoning'],
    ['first', 'first'],
    ['second', 'second'],
    ['approval', 'action'],
  ];
  return spans.map(([from, to], index) => {
    const step = { id: `${scenario.id}-${index}`, title: scenario.plan[index]! };
    if (index === 3 && run.approved === false) return { ...step, status: 'skipped' };
    if (now > STAGES.indexOf(to)) return { ...step, status: 'complete' };
    if (now < STAGES.indexOf(from)) return { ...step, status: 'pending' };
    return { ...step, status: run.stopped ? 'error' : 'active' };
  });
}

function agentState(run: Run): AgentState {
  if (run.stopped) return 'error';
  switch (run.stage) {
    case 'reasoning':
      return 'thinking';
    case 'first':
    case 'second':
    case 'action':
      return 'searching';
    case 'approval':
      return 'waiting';
    case 'answer':
      return 'writing';
    case 'done':
      return 'done';
  }
}

export function AgentWorkspace({ onStateChange }: { onStateChange: (state: AgentState) => void }) {
  const [run, setRun] = useState<Run>({
    id: 0,
    scenario: SCENARIOS[0],
    prompt: SCENARIOS[0].prompt,
    stage: 'reasoning',
    approved: null,
    stopped: false,
  });
  const [review, setReview] = useState<DiffViewStatus>('pending');

  const { scenario, stage, stopped } = run;
  const state = agentState(run);
  const at = STAGES.indexOf(stage);
  const reached = (target: Stage) => at >= STAGES.indexOf(target);
  const working = !stopped && stage !== 'done' && stage !== 'approval';

  useEffect(() => onStateChange(state), [state, onStateChange]);

  useEffect(() => {
    const delay = STAGE_MS[stage];
    if (stopped || delay === undefined) return;
    const timer = setTimeout(
      () => setRun((prev) => ({ ...prev, stage: STAGES[STAGES.indexOf(prev.stage) + 1]! })),
      delay,
    );
    return () => clearTimeout(timer);
  }, [run.id, stage, stopped]);

  const start = (prompt: string) => {
    const match = SCENARIOS.find((item) => item.prompt === prompt) ?? null;
    setReview('pending');
    setRun((prev) => ({
      id: prev.id + 1,
      scenario: match,
      prompt,
      stage: match ? 'reasoning' : 'answer',
      approved: null,
      stopped: false,
    }));
  };

  const decide = (approved: boolean) => {
    // Opening the pull request implies the change was accepted.
    if (approved) setReview('accepted');
    setRun((prev) => ({ ...prev, approved, stage: approved ? 'action' : 'answer' }));
  };

  const answer = !scenario
    ? CUSTOM_ANSWER
    : run.approved === false
      ? scenario.denied
      : scenario.approved;

  const tool = (index: 0 | 1, runsAt: Stage): ReactNode => {
    if (!scenario || !reached(runsAt)) return null;
    const { name, summary, input, output, duration } = scenario.tools[index];
    const status = toolStatus(run, runsAt);
    const finished = status === 'success';
    return (
      <ToolCall
        name={name}
        summary={summary}
        status={status}
        input={input}
        output={finished ? output : undefined}
        duration={finished ? duration : undefined}
      />
    );
  };

  const action = scenario?.tools[2];
  const actionStatus: ToolCallStatus =
    stage === 'approval'
      ? 'awaiting-approval'
      : run.approved === false
        ? 'denied'
        : toolStatus(run, 'action');

  return (
    <section className="hy-workspace" aria-label="Agent workspace demo">
      <header className="hy-workspace__bar">
        <AgentStatus state={state} size="sm" />
        <ContextMeter
          compact
          limit={200_000}
          segments={[
            { label: 'Instructions', tokens: 4_200 },
            { label: 'Conversation', tokens: scenario ? 6_400 + at * 7_300 : 900 },
          ]}
        />
      </header>

      <div className="hy-workspace__chat">
        <Conversation key={run.id} busy={working} className="hy-workspace__log">
          <Message from="user">{run.prompt}</Message>
          <Message from="assistant" author="Demo agent">
            {scenario ? (
              <Reasoning streaming={stage === 'reasoning' && !stopped} duration={3}>
                <StreamingText text={scenario.reasoning} speed={80} />
              </Reasoning>
            ) : null}
            {tool(0, 'first')}
            {tool(1, 'second')}
            {action && reached('approval') ? (
              <ToolCall
                name={action.name}
                status={actionStatus}
                input={action.input}
                output={actionStatus === 'success' ? action.output : undefined}
                duration={actionStatus === 'success' ? action.duration : undefined}
                onApprove={() => decide(true)}
                onDeny={() => decide(false)}
              />
            ) : null}
            {reached('answer') ? (
              <p>
                <StreamingText
                  text={answer}
                  speed={110}
                  animate={!stopped}
                  onComplete={() =>
                    setRun((prev) => (prev.stopped ? prev : { ...prev, stage: 'done' }))
                  }
                />
                {scenario?.source && run.approved && stage === 'done' ? (
                  <Citation index={1} source={scenario.source} />
                ) : null}
              </p>
            ) : null}
            {stopped ? <p className="hy-workspace__note">You stopped this run.</p> : null}
            {stopped || stage === 'done' ? (
              <div>
                <Button
                  size="sm"
                  variant="outline"
                  leftIcon={<RotateCcw size={14} />}
                  onClick={() => start(run.prompt)}
                >
                  Run again
                </Button>
              </div>
            ) : null}
          </Message>
        </Conversation>

        <div className="hy-workspace__composer">
          <Suggestions label="Demo scenarios">
            {SCENARIOS.filter((item) => item !== scenario).map((item) => (
              <Suggestion key={item.id} value={item.prompt} onSelect={start} />
            ))}
          </Suggestions>
          <PromptInput
            placeholder="Try your own message"
            streaming={working}
            onSubmit={start}
            onStop={() => setRun((prev) => ({ ...prev, stopped: true }))}
          />
        </div>
      </div>

      <aside className="hy-workspace__side" aria-label="Plan and results">
        {scenario ? (
          <>
            <AgentPlan steps={planSteps(run, scenario)} />
            {reached('second') ? (
              <div className="hy-workspace__artifact">
                {scenario.artifact === 'diff' ? (
                  <DiffView
                    {...INVOICE_DIFF}
                    status={review}
                    onAccept={() => setReview('accepted')}
                    onReject={() => setReview('rejected')}
                  />
                ) : (
                  <DataTable
                    caption="Signup steps, share of people who continue"
                    data={FUNNEL}
                    getRowId={(row) => row.step}
                    columns={[
                      { id: 'step', header: 'Step', accessorKey: 'step' },
                      { id: 'lastWeek', header: 'Last week', accessorKey: 'lastWeek' },
                      { id: 'thisWeek', header: 'This week', accessorKey: 'thisWeek' },
                    ]}
                  />
                )}
              </div>
            ) : null}
          </>
        ) : (
          <p className="hy-workspace__note">
            Pick a suggested prompt to see a plan, tool calls and an approval.{' '}
            <Badge size="sm">Scripted</Badge>
          </p>
        )}
      </aside>
    </section>
  );
}
