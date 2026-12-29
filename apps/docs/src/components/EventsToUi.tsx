'use client';

import {
  AgentPlan,
  Button,
  Reasoning,
  StreamingText,
  ToolCall,
  type AgentPlanStepStatus,
  type ToolCallStatus,
} from '@heyomyui/ui';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const EVENTS = [
  { type: 'reasoning', text: 'The refund is over the limit…' },
  { type: 'plan', steps: ['Check the order', 'Refund $240'] },
  { type: 'tool_call', name: 'get_order', input: { id: 1042 } },
  { type: 'tool_result', name: 'get_order', output: 'Paid, delivered late' },
  { type: 'approval_request', name: 'issue_refund', input: { amount: 240 } },
  { type: 'approval', name: 'issue_refund', approved: true },
  { type: 'text', text: 'Refunded $240 for order 1042.' },
];
const LAST = EVENTS.length - 1;
const APPROVAL = EVENTS.findIndex((event) => event.type === 'approval_request');
const COMPONENT = [
  'Reasoning',
  'AgentPlan',
  'ToolCall',
  'ToolCall',
  'ToolCall',
  'ToolCall',
  'StreamingText',
];

export function EventsToUi() {
  const [at, setAt] = useState(4);
  const [playing, setPlaying] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Plays itself once, up to the approval, when it first scrolls into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setAt(0);
        setPlaying(true);
      },
      { threshold: 0.5 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    // A person has to approve, so playback waits for them.
    if (at >= LAST || at === APPROVAL) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setAt(at + 1), 1100);
    return () => clearTimeout(timer);
  }, [playing, at]);

  const step = (from: number, to: number): AgentPlanStepStatus =>
    at >= to ? 'complete' : at >= from ? 'active' : 'pending';
  const refund: ToolCallStatus = at === APPROVAL ? 'awaiting-approval' : 'success';

  return (
    <div ref={rootRef} className="hy-events">
      <div className="hy-events__log">
        <div className="hy-events__bar">
          <span>Your agent sends</span>
          <Button
            size="sm"
            variant="ghost"
            leftIcon={playing ? <Pause size={14} /> : <Play size={14} />}
            onClick={() => {
              if (!playing && at >= LAST) setAt(0);
              if (!playing && at === APPROVAL) setAt(APPROVAL + 1);
              setPlaying(!playing);
            }}
          >
            {playing ? 'Pause' : 'Play'}
          </Button>
        </div>
        <ol>
          {EVENTS.map((event, index) => (
            <li key={index}>
              <button
                type="button"
                aria-current={index === at ? 'step' : undefined}
                data-sent={index <= at || undefined}
                onClick={() => {
                  setPlaying(false);
                  setAt(index);
                }}
              >
                <code>{JSON.stringify(event)}</code>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="hy-events__result">
        <div className="hy-events__bar">
          <span>People see</span>
          <code className="hy-inline-code">{`<${COMPONENT[at]} />`}</code>
        </div>
        <div className="hy-events__stage">
          <Reasoning streaming={at === 0} duration={2}>
            The refund is over the limit for automatic approval, so a person needs to confirm it.
          </Reasoning>
          {at >= 1 ? (
            <AgentPlan
              steps={[
                { id: 'order', title: 'Check the order', status: step(1, 3) },
                { id: 'refund', title: 'Refund $240', status: step(3, 5) },
              ]}
            />
          ) : null}
          {at >= 2 ? (
            <ToolCall
              name="get_order"
              status={at >= 3 ? 'success' : 'running'}
              input={{ id: 1042 }}
              output={at >= 3 ? 'Paid, delivered late' : undefined}
            />
          ) : null}
          {at >= 4 ? (
            <ToolCall
              name="issue_refund"
              status={refund}
              input={{ amount: 240 }}
              onApprove={() => {
                setAt(APPROVAL + 1);
                setPlaying(true);
              }}
            />
          ) : null}
          {at >= 6 ? <StreamingText text="Refunded $240 for order 1042." speed={50} /> : null}
        </div>
      </div>
    </div>
  );
}
