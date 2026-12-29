'use client';

import {
  AgentGraph,
  Button,
  DotChart,
  RunTimeline,
  type AgentState,
  type RunSpan,
} from '@heyomyui/ui';
import { useEffect, useState } from 'react';

const AGENTS = [
  { id: 'lead', label: 'Lead', detail: 'Splits the work' },
  { id: 'search', label: 'Researcher', detail: 'Reads past tickets' },
  { id: 'billing', label: 'Billing', detail: 'Checks the invoice' },
  { id: 'writer', label: 'Writer', detail: 'Drafts the reply' },
];

const LINKS = [
  { from: 'lead', to: 'search' },
  { from: 'lead', to: 'billing' },
  { from: 'search', to: 'writer' },
  { from: 'billing', to: 'writer' },
];

const RUN = [
  { id: 'lead', name: 'Lead', kind: 'agent', start: 0, end: 1200 },
  { id: 'plan', parentId: 'lead', name: 'Plan the work', kind: 'model', start: 0, end: 1200 },
  { id: 'search', name: 'Researcher', kind: 'agent', start: 1200, end: 3400 },
  { id: 'find', parentId: 'search', name: 'search_tickets', kind: 'tool', start: 1200, end: 3400 },
  { id: 'billing', name: 'Billing', kind: 'agent', start: 1200, end: 4200 },
  { id: 'get', parentId: 'billing', name: 'get_invoice', kind: 'tool', start: 1200, end: 2200 },
  { id: 'check', parentId: 'billing', name: 'Check totals', kind: 'model', start: 2200, end: 4200 },
  { id: 'writer', name: 'Writer', kind: 'agent', start: 4200, end: 6000 },
  { id: 'draft', parentId: 'writer', name: 'Draft reply', kind: 'model', start: 4200, end: 6000 },
] satisfies RunSpan[];

const WORKING: Record<string, AgentState> = {
  lead: 'thinking',
  search: 'searching',
  billing: 'thinking',
  writer: 'writing',
};

const HOURS = [14, 22, 19, 31, 42, 38, 55, 61, 48, 66, 72, 58, 80, 91].map((value, index) => ({
  label: `${index + 6}:00`,
  value,
}));

const STEP = 200;
const LENGTH = 6000;

export function AgentConsole() {
  // One number drives everything on screen, just as events from your server would.
  const [now, setNow] = useState(2600);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setNow((time) => (time >= LENGTH ? 0 : time + STEP)), STEP);
    return () => clearInterval(timer);
  }, [playing]);

  const stateOf = (id: string): AgentState => {
    const span = RUN.find((item) => item.id === id)!;
    if (now >= span.end) return 'done';
    return now >= span.start ? WORKING[id]! : 'idle';
  };

  return (
    <div className="hy-console">
      <div className="hy-console__graph">
        <AgentGraph
          label="Support agents"
          nodes={AGENTS.map((agent) => ({ ...agent, state: stateOf(agent.id) }))}
          edges={LINKS.map((link) => ({
            ...link,
            active: stateOf(link.from) === 'done' && stateOf(link.to) === WORKING[link.to],
          }))}
        />
      </div>
      <div className="hy-console__run">
        <RunTimeline
          label="This run"
          now={LENGTH}
          spans={RUN.filter((span) => span.start <= now).map((span) => ({
            ...span,
            // Drawn up to now, so bars grow while the run plays.
            end: Math.min(span.end, now),
            status: now < span.end ? 'running' : 'complete',
          }))}
        />
      </div>
      <div className="hy-console__usage">
        <DotChart label="Runs today" data={HOURS} rows={8} />
        <Button size="sm" variant="outline" onClick={() => setPlaying(!playing)}>
          {playing ? 'Pause the run' : 'Play the run'}
        </Button>
      </div>
    </div>
  );
}
