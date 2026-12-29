'use client';

import { Kbd } from '@heyomyui/ui';

/** Shortcuts | One element per key. */
export function Shortcuts() {
  return (
    <>
      <span>
        <Kbd>⌘</Kbd> <Kbd>K</Kbd> opens search
      </span>
      <span>
        <Kbd>Shift</Kbd> <Kbd>Enter</Kbd> adds a line
      </span>
    </>
  );
}
