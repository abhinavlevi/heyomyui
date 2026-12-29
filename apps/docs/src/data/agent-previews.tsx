'use client';

import {
  AgentPlan,
  AgentStatus,
  Badge,
  Button,
  Citation,
  ContextMeter,
  Conversation,
  DiffView,
  Kbd,
  Message,
  Progress,
  PromptInput,
  Reasoning,
  Skeleton,
  StreamingText,
  Suggestion,
  Suggestions,
  ToolCall,
  toast,
  type AgentState,
  type DiffViewStatus,
  type ToolCallStatus,
} from '@heyomyui/ui';
import { FileText, Paperclip, RotateCcw } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { INVOICE_DIFF, TO_ISO_STRING_SOURCE } from './demo-content';

const AGENT_STATES: AgentState[] = [
  'idle',
  'thinking',
  'searching',
  'writing',
  'waiting',
  'done',
  'error',
];

function Frame({ width = 520, children }: { width?: number; children: ReactNode }) {
  return <div style={{ width: '100%', maxWidth: width }}>{children}</div>;
}

function PromptInputPreview() {
  const [streaming, setStreaming] = useState(false);
  return (
    <Frame>
      <PromptInput
        placeholder="Ask about this file"
        streaming={streaming}
        onSubmit={() => setStreaming(true)}
        onStop={() => setStreaming(false)}
        attachments={
          <Badge variant="outline">
            <FileText size={12} aria-hidden="true" /> invoice.ts
          </Badge>
        }
        toolbar={
          <Button
            size="sm"
            variant="ghost"
            leftIcon={<Paperclip size={14} />}
            onClick={() => toast({ title: 'Open your file picker here' })}
          >
            Attach
          </Button>
        }
      />
    </Frame>
  );
}

const REPLIES = [
  'The build failed because a test timed out after 5 seconds.',
  'It waits on a network call that the test never mocks.',
  'Mocking the rates endpoint fixes it. The other 212 tests pass.',
];

function ConversationPreview() {
  const [count, setCount] = useState(1);
  return (
    <Frame>
      <Conversation
        style={{
          height: 260,
          border: '1px solid var(--hy-border-default)',
          borderRadius: 'var(--hy-radius-lg)',
        }}
      >
        <Message from="user">Why did the build fail?</Message>
        {Array.from({ length: count }, (_, index) => (
          <Message key={index} from="assistant" author="Scout">
            <p>{REPLIES[index % REPLIES.length]}</p>
          </Message>
        ))}
      </Conversation>
      <Button
        size="sm"
        variant="outline"
        style={{ marginTop: '0.75rem' }}
        onClick={() => setCount((value) => value + 1)}
      >
        Add a message
      </Button>
    </Frame>
  );
}

export function StreamingTextPreview() {
  const [run, setRun] = useState(0);
  return (
    <Frame>
      <p style={{ margin: '0 0 1rem', minHeight: '4.5rem', lineHeight: 1.6 }}>
        <StreamingText
          key={run}
          speed={70}
          text="Tokens arrive in bursts. This component spreads them out, so the text reads at a steady pace however uneven the network is."
        />
      </p>
      <Button
        size="sm"
        variant="outline"
        leftIcon={<RotateCcw size={14} />}
        onClick={() => setRun((value) => value + 1)}
      >
        Replay
      </Button>
    </Frame>
  );
}

function ReasoningPreview() {
  const [streaming, setStreaming] = useState(true);
  return (
    <Frame>
      <div style={{ minHeight: '7.5rem' }}>
        <Reasoning streaming={streaming} duration={6}>
          The invoice date is built with toISOString, which converts to UTC. A morning in Auckland
          is still the previous day in UTC, so the printed date is one day early.
        </Reasoning>
      </div>
      <Button size="sm" variant="outline" onClick={() => setStreaming((value) => !value)}>
        {streaming ? 'Finish thinking' : 'Think again'}
      </Button>
    </Frame>
  );
}

function ToolCallPreview() {
  const [status, setStatus] = useState<ToolCallStatus>('awaiting-approval');

  useEffect(() => {
    if (status !== 'running') return;
    const timer = setTimeout(() => setStatus('success'), 1400);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <Frame>
      <div style={{ display: 'grid', gap: '0.625rem' }}>
        <ToolCall
          name="run_tests"
          status="success"
          summary="invoices"
          duration={1840}
          output="24 passed, 0 failed"
        />
        <ToolCall
          name="create_pull_request"
          status={status}
          input={{ base: 'main', title: 'Fix invoice dates across time zones' }}
          onApprove={() => setStatus('running')}
          onDeny={() => setStatus('denied')}
        />
        {status === 'success' || status === 'denied' ? (
          <div>
            <Button size="sm" variant="outline" onClick={() => setStatus('awaiting-approval')}>
              Reset
            </Button>
          </div>
        ) : null}
      </div>
    </Frame>
  );
}

export function AgentStatusPreview() {
  const [state, setState] = useState<AgentState>('thinking');
  return (
    <div style={{ display: 'grid', gap: '1.5rem', justifyItems: 'center' }}>
      <AgentStatus state={state} size="lg" />
      <div className="hy-choice-row" role="group" aria-label="Agent state">
        {AGENT_STATES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === state}
            className="hy-filter-pill"
            onClick={() => setState(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function DiffViewPreview() {
  const [status, setStatus] = useState<DiffViewStatus>('pending');
  return (
    <Frame width={640}>
      <DiffView
        {...INVOICE_DIFF}
        status={status}
        onAccept={() => setStatus('accepted')}
        onReject={() => setStatus('rejected')}
      />
      {status === 'pending' ? null : (
        <Button
          size="sm"
          variant="outline"
          style={{ marginTop: '0.75rem' }}
          onClick={() => setStatus('pending')}
        >
          Review again
        </Button>
      )}
    </Frame>
  );
}

export function CitationPreview() {
  return (
    <Frame width={440}>
      <p style={{ margin: 0, lineHeight: 1.7 }}>
        toISOString always returns UTC, so a morning in Auckland prints as the day before.
        <Citation index={1} source={TO_ISO_STRING_SOURCE} />
      </p>
    </Frame>
  );
}

export function ContextMeterPreview() {
  const [conversation, setConversation] = useState(42_000);
  return (
    <Frame width={440}>
      <ContextMeter
        limit={200_000}
        segments={[
          { label: 'Instructions', tokens: 6_000 },
          { label: 'Files', tokens: 58_000 },
          { label: 'Conversation', tokens: conversation },
        ]}
      />
      <label className="hy-range">
        <span>Conversation length</span>
        <input
          type="range"
          min={0}
          max={136_000}
          step={1_000}
          value={conversation}
          onChange={(event) => setConversation(Number(event.target.value))}
        />
      </label>
    </Frame>
  );
}

export const AGENT_PREVIEWS: Record<string, () => ReactNode> = {
  'prompt-input': () => <PromptInputPreview />,
  conversation: () => <ConversationPreview />,
  'streaming-text': () => <StreamingTextPreview />,
  reasoning: () => <ReasoningPreview />,
  'tool-call': () => <ToolCallPreview />,
  'agent-plan': () => (
    <Frame width={360}>
      <AgentPlan
        title="Fix invoice dates"
        steps={[
          { id: 'find', title: 'Find the formatter', status: 'complete' },
          {
            id: 'fix',
            title: 'Use the customer time zone',
            description: 'Editing format-date.ts',
            status: 'active',
          },
          { id: 'test', title: 'Run the tests', status: 'pending' },
          { id: 'docs', title: 'Update the changelog', status: 'skipped' },
        ]}
      />
    </Frame>
  ),
  'agent-status': () => <AgentStatusPreview />,
  'diff-view': () => <DiffViewPreview />,
  citation: () => <CitationPreview />,
  suggestions: () => (
    <Suggestions>
      {['Summarize this thread', 'Draft a reply', 'List open questions'].map((value) => (
        <Suggestion key={value} value={value} onSelect={(prompt) => toast({ title: prompt })} />
      ))}
    </Suggestions>
  ),
  'context-meter': () => <ContextMeterPreview />,
  progress: () => (
    <div style={{ display: 'grid', gap: '1.25rem', width: '100%', maxWidth: 360 }}>
      <Progress label="Uploading" value={64} showLabel />
      <Progress label="Indexing files" value={null} showLabel />
      <Progress label="Storage" value={92} tone="warning" size="sm" showLabel />
    </div>
  ),
  skeleton: () => (
    <div style={{ display: 'flex', gap: '1rem', width: '100%', maxWidth: 320 }}>
      <Skeleton shape="circle" />
      <div style={{ display: 'grid', gap: '0.625rem', flex: 1 }}>
        <Skeleton width="55%" />
        <Skeleton />
        <Skeleton width="80%" />
      </div>
    </div>
  ),
  kbd: () => (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
      <span style={{ marginLeft: '0.5rem', color: 'var(--hy-fg-muted)' }}>opens search</span>
    </span>
  ),
};
