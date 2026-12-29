'use client';

import { RunTimeline, type RunSpan } from '@heyomyui/ui';
import { useState } from 'react';

const SPANS: RunSpan[] = [
  { id: 'run', name: 'Refund agent', kind: 'agent', start: 0, end: 6400 },
  { id: 'plan', parentId: 'run', name: 'Plan the steps', kind: 'model', start: 0, end: 1300 },
  { id: 'order', parentId: 'run', name: 'get_order', kind: 'tool', start: 1300, end: 1720 },
  { id: 'policy', parentId: 'run', name: 'search_policy', kind: 'tool', start: 1300, end: 2900 },
  { id: 'decide', parentId: 'run', name: 'Decide', kind: 'model', start: 2900, end: 4400 },
  {
    id: 'refund',
    parentId: 'run',
    name: 'issue_refund',
    kind: 'tool',
    start: 4400,
    end: 5100,
    status: 'error',
  },
  { id: 'reply', parentId: 'run', name: 'Write the reply', kind: 'model', start: 5100, end: 6400 },
];

/** See where the time went | Solid bars are model calls, dotted bars are tools. Red ones failed. | 640 */
export function Trace() {
  return <RunTimeline label="Refund run" spans={SPANS} />;
}

/** Open a step | Add onSelect to show the input, output or cost of the chosen step beside the timeline. | 640 */
export function Selectable() {
  const [selected, setSelected] = useState('refund');
  const span = SPANS.find((item) => item.id === selected);

  return (
    <>
      <RunTimeline label="Steps" spans={SPANS} selected={selected} onSelect={setSelected} />
      <p>Selected: {span?.name}</p>
    </>
  );
}

/** While it runs | Leave out end for a step in progress, and pass the time so far as now. | 640 */
export function Live() {
  return (
    <RunTimeline
      label="Live run"
      now={3200}
      spans={[
        { id: 'run', name: 'Build agent', kind: 'agent', start: 0 },
        { id: 'read', parentId: 'run', name: 'read_file', kind: 'tool', start: 0, end: 640 },
        { id: 'fix', parentId: 'run', name: 'Write the fix', kind: 'model', start: 640 },
      ]}
    />
  );
}
