'use client';

import { FileTree, type FileTreeFile } from '@heyomyui/ui';
import { useState } from 'react';

const FILES: FileTreeFile[] = [
  { path: 'src/invoices/format-date.ts', status: 'modified', additions: 3, deletions: 1 },
  { path: 'src/invoices/format-date.test.ts', status: 'added', additions: 24 },
  { path: 'src/customers/time-zone.ts', status: 'added', additions: 11 },
  { path: 'src/customers/legacy-zone.ts', status: 'deleted', deletions: 40 },
  { path: 'package.json' },
];

/** What the agent changed | Pass a flat list of paths. Folders are built for you, and single ones are joined. | 380 */
export function Changes() {
  return <FileTree label="Changed files" files={FILES} />;
}

/** Open a file | Control the open file to show it in a DiffView or an editor. | 380 */
export function Controlled() {
  const [path, setPath] = useState('src/invoices/format-date.ts');

  return (
    <>
      <FileTree label="Files" files={FILES} value={path} onValueChange={setPath} />
      <p>Open: {path}</p>
    </>
  );
}
