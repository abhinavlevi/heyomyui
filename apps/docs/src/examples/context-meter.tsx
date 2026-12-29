'use client';

import { Button, ContextMeter } from '@heyomyui/ui';
import { useState } from 'react';

/** Fill it up | It warns at 75%, and again at 90%. | 440 */
export function Filling() {
  const [conversation, setConversation] = useState(42_000);

  return (
    <>
      <ContextMeter
        limit={200_000}
        segments={[
          { label: 'Instructions', tokens: 6_000 },
          { label: 'Files', tokens: 58_000 },
          { label: 'Conversation', tokens: conversation },
        ]}
      />
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <Button
          size="sm"
          variant="outline"
          disabled={conversation >= 132_000}
          onClick={() => setConversation(conversation + 30_000)}
        >
          Add 30K tokens
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setConversation(12_000)}>
          Compact
        </Button>
      </div>
    </>
  );
}

/** Compact | Fits in a toolbar. */
export function Compact() {
  return (
    <ContextMeter
      compact
      limit={200_000}
      segments={[
        { label: 'Files', tokens: 58_000 },
        { label: 'Conversation', tokens: 42_000 },
      ]}
    />
  );
}
