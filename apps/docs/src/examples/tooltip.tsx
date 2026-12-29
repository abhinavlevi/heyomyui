'use client';

import { Button, Kbd, Tooltip, TooltipContent, TooltipTrigger } from '@heyomyui/ui';

/** On hover and focus | No provider needed. Try it with the Tab key. */
export function Basic() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Deploy</Button>
      </TooltipTrigger>
      <TooltipContent>Ships the main branch to production</TooltipContent>
    </Tooltip>
  );
}

/** With a shortcut | A quiet way to teach keyboard shortcuts. */
export function WithShortcut() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline">Search</Button>
      </TooltipTrigger>
      <TooltipContent side="bottom" showArrow={false}>
        Search everything <Kbd>⌘K</Kbd>
      </TooltipContent>
    </Tooltip>
  );
}
