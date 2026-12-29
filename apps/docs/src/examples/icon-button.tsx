'use client';

import { IconButton, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@heyomyui/ui';
import { Copy, Plus, RotateCcw, ThumbsUp, Trash2 } from 'lucide-react';

const ACTIONS = [
  { label: 'Copy', icon: <Copy size={16} /> },
  { label: 'Regenerate', icon: <RotateCcw size={16} /> },
  { label: 'Good answer', icon: <ThumbsUp size={16} /> },
];

/** Toolbar with tooltips | A tooltip shows sighted people the name screen readers already hear. */
export function Toolbar() {
  return (
    <TooltipProvider>
      {ACTIONS.map(({ label, icon }) => (
        <Tooltip key={label}>
          <TooltipTrigger asChild>
            <IconButton aria-label={label} icon={icon} />
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </TooltipProvider>
  );
}

/** Variants and sizes | The four sizes line up with Button and Input. */
export function VariantsAndSizes() {
  return (
    <>
      <IconButton aria-label="Add" size="xs" variant="outline" icon={<Plus size={12} />} />
      <IconButton aria-label="Add" size="sm" variant="secondary" icon={<Plus size={14} />} />
      <IconButton aria-label="Add" size="md" variant="primary" icon={<Plus size={16} />} />
      <IconButton aria-label="Delete" size="lg" variant="danger" icon={<Trash2 size={18} />} />
      <IconButton aria-label="Refreshing" size="lg" variant="outline" loading icon={<Plus />} />
    </>
  );
}
