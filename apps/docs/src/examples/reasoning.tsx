'use client';

import { Button, Reasoning } from '@heyomyui/ui';
import { useState } from 'react';

/** Opens, then folds | It opens while thinking and folds when done, unless someone has touched it. | 520 */
export function Streaming() {
  const [streaming, setStreaming] = useState(true);

  return (
    <>
      <div style={{ minHeight: '7.5rem' }}>
        <Reasoning streaming={streaming} duration={6}>
          The invoice date is built with toISOString, which converts to UTC. A morning in Auckland
          is still the previous day in UTC, so the printed date is one day early.
        </Reasoning>
      </div>
      <div>
        <Button size="sm" variant="outline" onClick={() => setStreaming(!streaming)}>
          {streaming ? 'Finish thinking' : 'Think again'}
        </Button>
      </div>
    </>
  );
}
