'use client';

import { AgentStatus, Button, type AgentState } from '@heyomyui/ui';
import { useState } from 'react';

const STATES: AgentState[] = [
  'idle',
  'thinking',
  'searching',
  'writing',
  'waiting',
  'done',
  'error',
];

/** Every state | Each one moves differently, so you can tell them apart at a glance. | 440 */
export function States() {
  const [state, setState] = useState<AgentState>('thinking');

  return (
    <>
      <AgentStatus state={state} size="lg" />
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {STATES.map((item) => (
          <Button
            key={item}
            size="sm"
            variant={item === state ? 'primary' : 'outline'}
            aria-pressed={item === state}
            onClick={() => setState(item)}
          >
            {item}
          </Button>
        ))}
      </div>
    </>
  );
}

/** Say more | A specific label beats a generic one. */
export function CustomLabel() {
  return (
    <>
      <AgentStatus state="searching" label="Reading 14 files" />
      <AgentStatus state="waiting" label="Needs your approval" />
    </>
  );
}
