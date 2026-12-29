'use client';

import {
  AgentStatus,
  Conversation,
  Message,
  PromptInput,
  Reasoning,
  StreamingText,
  ToolCall,
} from '@heyomyui/ui';
import { useRef, useState } from 'react';
import { applyEvent, EMPTY_RUN, readEvents } from './agent-events';
import { demoFetch } from './agent-server';

export function AgentChat() {
  const [prompt, setPrompt] = useState('');
  const [run, setRun] = useState(EMPTY_RUN);
  const [streaming, setStreaming] = useState(false);
  const controller = useRef<AbortController>(null);

  async function send(request: Parameters<typeof demoFetch>[0]) {
    controller.current = new AbortController();
    const { signal } = controller.current;
    setStreaming(true);
    try {
      // In your app: await fetch('/api/agent', { method: 'POST', body, signal })
      const response = demoFetch(request, signal);
      for await (const event of readEvents(response.body!)) {
        setRun((current) => applyEvent(current, event));
      }
    } catch {
      if (!signal.aborted) setRun((current) => ({ ...current, state: 'error' }));
    } finally {
      setStreaming(false);
    }
  }

  function decide(toolId: string, approved: boolean) {
    setRun((current) => ({
      ...current,
      state: 'thinking',
      tools: current.tools.map((tool) =>
        tool.id === toolId ? { ...tool, status: approved ? 'running' : 'denied' } : tool,
      ),
    }));
    void send({ toolId, approved });
  }

  return (
    <div style={{ display: 'grid', gap: '0.75rem' }}>
      <AgentStatus state={run.state} />

      <Conversation busy={streaming} style={{ height: 380 }}>
        {prompt ? <Message from="user">{prompt}</Message> : null}
        {run.reasoning ? (
          <Message from="assistant" author="Agent">
            <Reasoning streaming={run.state === 'thinking' && run.tools.length === 0}>
              {run.reasoning}
            </Reasoning>
            {run.tools.map(({ id, ...tool }) => (
              <ToolCall
                key={id}
                {...tool}
                onApprove={() => decide(id, true)}
                onDeny={() => decide(id, false)}
              />
            ))}
            {run.text ? <StreamingText text={run.text} streaming={streaming} /> : null}
          </Message>
        ) : null}
      </Conversation>

      <PromptInput
        defaultValue="Refund order 1042, it came late"
        placeholder="Ask the agent"
        streaming={streaming}
        onSubmit={(value) => {
          setPrompt(value);
          setRun(EMPTY_RUN);
          void send({ prompt: value });
        }}
        onStop={() => {
          controller.current?.abort();
          setRun((current) => ({ ...current, state: 'idle' }));
        }}
      />
    </div>
  );
}
