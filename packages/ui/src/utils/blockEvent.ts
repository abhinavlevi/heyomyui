import type { SyntheticEvent } from 'react';

/** Capture-phase handler that stops a control from acting while it stays focusable. */
export function blockEvent(event: SyntheticEvent): void {
  event.preventDefault();
  event.stopPropagation();
}
