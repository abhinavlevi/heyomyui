'use client';

import {
  Button,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  toast,
} from '@heyomyui/ui';
import { Palette, Play, Square } from 'lucide-react';
import { useState } from 'react';

/** Inline | Try "theme". It finds Appearance through its keywords. | 420 */
export function Inline() {
  return (
    <Command>
      <CommandInput placeholder="Type a command" />
      <CommandList>
        <CommandEmpty>No matching commands.</CommandEmpty>
        <CommandGroup heading="Agent">
          <CommandItem onSelect={() => toast('Started a new run')}>
            <Play size={14} aria-hidden="true" /> New run
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => toast('Stopped every run')}>
            <Square size={14} aria-hidden="true" /> Stop all runs
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem
            keywords={['theme', 'dark mode', 'color']}
            onSelect={() => toast('Opened appearance')}
          >
            <Palette size={14} aria-hidden="true" /> Appearance
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

/** In a dialog | Open it from a shortcut or a button. */
export function InDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open the palette
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Go to">
        <CommandInput placeholder="Go to a page" />
        <CommandList>
          <CommandEmpty>No matching pages.</CommandEmpty>
          {['Runs', 'Evaluations', 'Members', 'Billing'].map((page) => (
            <CommandItem
              key={page}
              onSelect={() => {
                setOpen(false);
                toast(`Opened ${page}`);
              }}
            >
              {page}
            </CommandItem>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}
