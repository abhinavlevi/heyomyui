import type { AgentEvent } from './agent-events';

type Request = { prompt: string } | { toolId: string; approved: boolean };

function script(request: Request): AgentEvent[] {
  if ('prompt' in request) {
    return [
      { type: 'reasoning', text: 'The order arrived late, ' },
      { type: 'reasoning', text: 'so it qualifies for a refund. ' },
      { type: 'reasoning', text: 'Anything over $100 needs a person to approve it.' },
      { type: 'tool_call', id: 'a', name: 'get_order', input: { id: 1042 } },
      { type: 'tool_result', id: 'a', output: 'Paid $240, delivered 9 days late' },
      {
        type: 'tool_call',
        id: 'b',
        name: 'issue_refund',
        input: { order: 1042, amount: 240 },
        needsApproval: true,
      },
    ];
  }
  const { toolId, approved } = request;
  const text = approved
    ? 'Done. $240 is on its way back to the customer.'
    : 'No refund was issued. The order is unchanged.';
  return [
    ...(approved
      ? [{ type: 'tool_result', id: toolId, output: 'Refunded $240' } satisfies AgentEvent]
      : []),
    ...text.split(/(?<= )/).map((word): AgentEvent => ({ type: 'text', text: word })),
    { type: 'done' },
  ];
}

/** Stands in for fetch('/api/agent'). It streams the same bytes a real server would. */
export function demoFetch(request: Request, signal: AbortSignal): Response {
  const encoder = new TextEncoder();
  const lines = script(request).map((event) => `${JSON.stringify(event)}\n`);

  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      for (const line of lines) {
        await new Promise((resolve) => setTimeout(resolve, line.includes('"text"') ? 160 : 700));
        if (signal.aborted) return controller.close();
        controller.enqueue(encoder.encode(line));
      }
      controller.close();
    },
  });
  return new Response(body);
}
