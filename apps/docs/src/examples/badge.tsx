'use client';

import { Badge } from '@heyomyui/ui';

/** Status | A dot makes live states easy to scan. */
export function Status() {
  return (
    <>
      <Badge variant="success" dot>
        Healthy
      </Badge>
      <Badge variant="warning" dot>
        Degraded
      </Badge>
      <Badge variant="danger" dot>
        Down
      </Badge>
      <Badge variant="info" dot>
        Deploying
      </Badge>
      <Badge dot>Paused</Badge>
    </>
  );
}

/** Labels | For versions, counts and categories. */
export function Labels() {
  return (
    <>
      <Badge variant="accent">Beta</Badge>
      <Badge variant="outline">v0.1.0</Badge>
      <Badge size="sm">12</Badge>
      <Badge size="sm" variant="outline">
        TypeScript
      </Badge>
    </>
  );
}
