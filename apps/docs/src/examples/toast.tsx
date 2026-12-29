'use client';

import { Button, toast } from '@heyomyui/ui';

/** Follow a promise | One toast goes from working to done, or to what went wrong. */
export function FollowPromise() {
  function upload(succeeds: boolean) {
    const request = new Promise<number>((resolve, reject) =>
      setTimeout(() => (succeeds ? resolve(3) : reject(new Error('You are offline'))), 1600),
    );
    toast.promise(request, {
      loading: 'Uploading',
      success: (count) => `Uploaded ${count} files`,
      error: (reason) => (reason as Error).message,
    });
  }

  return (
    <>
      <Button onClick={() => upload(true)}>Upload</Button>
      <Button variant="outline" onClick={() => upload(false)}>
        Upload while offline
      </Button>
    </>
  );
}

/** Undo | Often kinder than asking "are you sure?" first. */
export function WithUndo() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast({
          title: 'Conversation archived',
          action: { label: 'Undo', onClick: () => toast.success('Restored') },
        })
      }
    >
      Archive
    </Button>
  );
}

/** Variants | Say what happened. Add a description only when it helps. */
export function Variants() {
  return (
    <>
      <Button variant="outline" onClick={() => toast.success('Saved')}>
        Success
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.warning('Almost full', { description: '92% of storage is used.' })}
      >
        Warning
      </Button>
      <Button
        variant="outline"
        onClick={() => toast.error('Could not save', { description: 'Check your connection.' })}
      >
        Error
      </Button>
    </>
  );
}
