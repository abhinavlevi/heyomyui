'use client';

import { Button, StreamingText } from '@heyomyui/ui';
import { useEffect, useState } from 'react';

const CHUNKS = [
  'The date is ',
  'stored in UTC, so a morning in Auckland ',
  'prints as the day before.',
];

/** Bursts in, steady text out | Chunks land every second. The reveal never stalls or jumps. | 480 */
export function Bursts() {
  const [received, setReceived] = useState(1);
  const streaming = received < CHUNKS.length;

  useEffect(() => {
    if (!streaming) return;
    const timer = setTimeout(() => setReceived(received + 1), 1000);
    return () => clearTimeout(timer);
  }, [received, streaming]);

  return (
    <>
      <p style={{ margin: 0, minHeight: '3.5rem' }}>
        <StreamingText
          key={received === 1 ? 'start' : 'run'}
          text={CHUNKS.slice(0, received).join('')}
          streaming={streaming}
          speed={40}
        />
      </p>
      <div>
        <Button size="sm" variant="outline" disabled={streaming} onClick={() => setReceived(1)}>
          Replay
        </Button>
      </div>
    </>
  );
}
