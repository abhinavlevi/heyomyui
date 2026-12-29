'use client';

import { Separator } from '@heyomyui/ui';

/** Between sections | Add a label when the break needs a name. | 360 */
export function Horizontal() {
  return (
    <>
      <span>Yesterday’s messages</span>
      <Separator label="Today" />
      <span>New messages</span>
      <Separator />
      <span>Drafts</span>
    </>
  );
}

/** Vertical | Give the row a height, and it fills it. */
export function Vertical() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', height: '1.25rem' }}>
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Themes</span>
      <Separator orientation="vertical" />
      <span>GitHub</span>
    </div>
  );
}
