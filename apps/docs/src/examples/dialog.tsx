'use client';

import {
  Button,
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  toast,
} from '@heyomyui/ui';
import { useState } from 'react';

/** Form | Enter submits, Escape closes, and focus returns to the button. */
export function WithForm() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Create workspace</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create workspace</DialogTitle>
          <DialogDescription>A place for your team’s agents and runs.</DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
            toast.success('Workspace created');
          }}
        >
          <Input label="Name" required placeholder="Northwind" />
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Create</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** Long content | DialogBody scrolls while the title and actions stay in view. */
export function LongContent() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Read the changelog</Button>
      </DialogTrigger>
      <DialogContent size="lg">
        <DialogHeader>
          <DialogTitle>Changelog</DialogTitle>
          <DialogDescription>The last 20 releases.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          {Array.from({ length: 20 }, (_, index) => (
            <p key={index}>Version 1.{20 - index} fixes bugs and speeds up search.</p>
          ))}
        </DialogBody>
        <DialogFooter>
          <DialogClose asChild>
            <Button>Done</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
