'use client';

import { AgentGraph, Button, type AgentGraphNode, type AgentState } from '@heyomyui/ui';
import { useState } from 'react';

const EDGES = [
  { from: 'lead', to: 'search' },
  { from: 'lead', to: 'billing' },
  { from: 'search', to: 'writer' },
  { from: 'billing', to: 'writer' },
];

const STAGES: Array<Record<string, AgentState>> = [
  { lead: 'thinking', search: 'idle', billing: 'idle', writer: 'idle' },
  { lead: 'done', search: 'searching', billing: 'searching', writer: 'idle' },
  { lead: 'done', search: 'done', billing: 'done', writer: 'writing' },
  { lead: 'done', search: 'done', billing: 'done', writer: 'done' },
];

const TEAM = [
  { id: 'lead', label: 'Lead', detail: 'Splits the work' },
  { id: 'search', label: 'Researcher', detail: 'Reads past tickets' },
  { id: 'billing', label: 'Billing', detail: 'Checks the invoice' },
  { id: 'writer', label: 'Writer', detail: 'Drafts the reply' },
];

/** Hand work between agents | Pass agents and links. Columns are worked out for you, and dots travel along active links. */
export function Handoff() {
  const [stage, setStage] = useState(1);
  const states = STAGES[stage]!;
  const nodes: AgentGraphNode[] = TEAM.map((agent) => ({ ...agent, state: states[agent.id]! }));

  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%' }}>
      <AgentGraph
        label="Support team"
        nodes={nodes}
        edges={EDGES.map((edge) => ({
          ...edge,
          active: states[edge.from] === 'done' && !['idle', 'done'].includes(states[edge.to]!),
        }))}
      />
      <div>
        <Button size="sm" variant="outline" onClick={() => setStage((stage + 1) % STAGES.length)}>
          Next stage
        </Button>
      </div>
    </div>
  );
}

/** Pick an agent | Add onSelect and every agent becomes a button. Use it to open that agent’s details. */
export function Selectable() {
  const [selected, setSelected] = useState('billing');

  return (
    <div style={{ display: 'grid', gap: '1rem', width: '100%' }}>
      <AgentGraph
        label="Refund agents"
        selected={selected}
        onSelect={setSelected}
        nodes={[
          { id: 'billing', label: 'Billing', state: 'waiting', detail: 'Needs approval' },
          { id: 'writer', label: 'Writer', state: 'idle', detail: 'Waits for Billing' },
        ]}
        edges={[{ from: 'billing', to: 'writer' }]}
      />
      <p>Showing: {selected}</p>
    </div>
  );
}
