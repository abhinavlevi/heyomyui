import type { AgentState, ToolCallStatus } from '@heyomyui/ui';

/** What the server sends, one JSON object per line. Rename these to match your backend. */
export type AgentEvent =
  | { type: 'reasoning'; text: string }
  | { type: 'tool_call'; id: string; name: string; input: unknown; needsApproval?: boolean }
  | { type: 'tool_result'; id: string; output: unknown; error?: boolean }
  | { type: 'text'; text: string }
  | { type: 'done' };

export interface AgentTool {
  id: string;
  name: string;
  input: unknown;
  output?: unknown;
  status: ToolCallStatus;
}

export interface AgentRun {
  state: AgentState;
  reasoning: string;
  tools: AgentTool[];
  text: string;
}

export const EMPTY_RUN: AgentRun = { state: 'idle', reasoning: '', tools: [], text: '' };

/** Folds one event into the run. It is a pure function, so it is easy to test. */
export function applyEvent(run: AgentRun, event: AgentEvent): AgentRun {
  switch (event.type) {
    case 'reasoning':
      return { ...run, state: 'thinking', reasoning: run.reasoning + event.text };
    case 'tool_call': {
      const { id, name, input, needsApproval } = event;
      const status = needsApproval ? 'awaiting-approval' : 'running';
      return {
        ...run,
        state: needsApproval ? 'waiting' : 'searching',
        tools: [...run.tools, { id, name, input, status }],
      };
    }
    case 'tool_result':
      return {
        ...run,
        state: 'thinking',
        tools: run.tools.map((tool) =>
          tool.id === event.id
            ? { ...tool, output: event.output, status: event.error ? 'error' : 'success' }
            : tool,
        ),
      };
    case 'text':
      return { ...run, state: 'writing', text: run.text + event.text };
    case 'done':
      return { ...run, state: 'done' };
  }
}

/** Reads a response body as events. A line can arrive split across two chunks. */
export async function* readEvents(body: ReadableStream<Uint8Array>): AsyncGenerator<AgentEvent> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      if (line.trim()) yield JSON.parse(line) as AgentEvent;
    }
  }
  if (buffer.trim()) yield JSON.parse(buffer) as AgentEvent;
}
