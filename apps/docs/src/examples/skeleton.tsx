'use client';

import { Avatar, Button, Skeleton } from '@heyomyui/ui';
import { useState } from 'react';

/** Same shape, no jump | Match the size of what is coming, and nothing moves when it lands. | 340 */
export function Profile() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <div aria-busy={!loaded} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        {loaded ? <Avatar name="Priya Nair" /> : <Skeleton shape="circle" width={40} height={40} />}
        <div style={{ display: 'grid', gap: '0.5rem', flex: 1, minHeight: '3rem' }}>
          {loaded ? <strong>Priya Nair</strong> : <Skeleton width="50%" />}
          {loaded ? <span>Owner of 12 agents</span> : <Skeleton width="80%" />}
        </div>
      </div>
      <div>
        <Button size="sm" variant="outline" onClick={() => setLoaded(!loaded)}>
          {loaded ? 'Load again' : 'Finish loading'}
        </Button>
      </div>
    </>
  );
}
