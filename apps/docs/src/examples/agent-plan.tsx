'use client';

import { AgentPlan, Button } from '@heyomyui/ui';
import { useState } from 'react';

const STEPS = ['Find the formatter', 'Use the customer time zone', 'Run the tests'];

/** Live progress | Move one status at a time, and the bar follows. | 380 */
export function Progress() {
  const [current, setCurrent] = useState(1);

  return (
    <>
      <AgentPlan
        title="Fix invoice dates"
        steps={STEPS.map((title, index) => ({
          id: title,
          title,
          status: index < current ? 'complete' : index === current ? 'active' : 'pending',
        }))}
      />
      <div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setCurrent(current === STEPS.length ? 0 : current + 1)}
        >
          {current === STEPS.length ? 'Start over' : 'Finish this step'}
        </Button>
      </div>
    </>
  );
}

/** When things go wrong | Say what failed, and what was skipped because of it. | 380 */
export function WithError() {
  return (
    <AgentPlan
      title="Release 2.4"
      steps={[
        { id: 'build', title: 'Build', status: 'complete' },
        { id: 'test', title: 'Test', status: 'error', description: 'checkout.test.ts timed out' },
        { id: 'publish', title: 'Publish', status: 'skipped' },
      ]}
    />
  );
}
