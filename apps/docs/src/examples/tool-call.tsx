'use client';

import { Button, ToolCall, type ToolCallStatus } from '@heyomyui/ui';
import { useEffect, useState } from 'react';

/** Ask first | The arguments stay visible until someone decides. | 520 */
export function Approval() {
  const [status, setStatus] = useState<ToolCallStatus>('awaiting-approval');

  useEffect(() => {
    if (status !== 'running') return;
    const timer = setTimeout(() => setStatus('success'), 1400);
    return () => clearTimeout(timer);
  }, [status]);

  return (
    <>
      <ToolCall
        name="create_pull_request"
        status={status}
        input={{ base: 'main', title: 'Fix invoice dates across time zones' }}
        output={status === 'success' ? 'Pull request opened' : undefined}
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
    </>
  );
}

/** Every other state | Open one to see what went in and what came out. | 520 */
export function States() {
  return (
    <>
      <ToolCall name="search_code" status="running" summary="toISOString in src/" />
      <ToolCall
        name="run_tests"
        status="success"
        summary="invoices"
        duration={1840}
        input={{ project: 'invoices' }}
        output="24 passed, 0 failed"
      />
      <ToolCall
        name="deploy"
        status="error"
        output={{ code: 403, message: 'This key cannot deploy to production.' }}
      />
    </>
  );
}
