'use client';

import { Textarea } from '@heyomyui/ui';
import { useState } from 'react';

/** Grows as you type | Set a max height and it scrolls from there. | 400 */
export function AutoResize() {
  return (
    <Textarea
      label="Release notes"
      description="Press Enter a few times."
      autoResize
      placeholder="What changed?"
      style={{ maxHeight: '14rem' }}
    />
  );
}

/** Length limit | Say how much room is left before it becomes an error. | 400 */
export function LengthLimit() {
  const [bio, setBio] = useState('I build tools for people who build tools.');
  const left = 60 - bio.length;

  return (
    <Textarea
      label="Bio"
      value={bio}
      onChange={(event) => setBio(event.target.value)}
      description={left >= 0 ? `${left} characters left` : undefined}
      error={left < 0 ? `Remove ${-left} characters.` : undefined}
    />
  );
}
