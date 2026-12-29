'use client';

import { Button, Popover, PopoverContent, PopoverTrigger, Switch } from '@heyomyui/ui';
import { SlidersHorizontal } from 'lucide-react';

/** View options | For small, optional settings that belong to one control. */
export function ViewOptions() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" leftIcon={<SlidersHorizontal size={14} />}>
          View
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" aria-label="View options">
        <div style={{ display: 'grid', gap: '0.875rem' }}>
          <Switch size="sm" label="Compact rows" defaultChecked />
          <Switch size="sm" label="Show token counts" />
          <Switch size="sm" label="Wrap long lines" />
        </div>
      </PopoverContent>
    </Popover>
  );
}
