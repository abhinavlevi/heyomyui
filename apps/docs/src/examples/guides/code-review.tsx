'use client';

import { Badge, DiffView, FileTree, Terminal, type DiffViewStatus } from '@heyomyui/ui';
import { useState } from 'react';

const CHANGES = {
  'src/format-date.ts': {
    before: `export const formatDate = (date: Date) =>
  date.toISOString().slice(0, 10);
`,
    after: `export const formatDate = (date: Date, timeZone: string) =>
  new Intl.DateTimeFormat('en-CA', { timeZone }).format(date);
`,
  },
  'src/invoice.ts': {
    before: `const issued = formatDate(invoice.issuedAt);
`,
    after: `const issued = formatDate(invoice.issuedAt, customer.timeZone);
`,
  },
};

type Path = keyof typeof CHANGES;

export function CodeReview() {
  const [path, setPath] = useState<Path>('src/format-date.ts');
  const [decisions, setDecisions] = useState<Partial<Record<Path, DiffViewStatus>>>({});
  const decide = (status: DiffViewStatus) => setDecisions({ ...decisions, [path]: status });
  const reviewed = Object.keys(decisions).length;

  return (
    <div className="hy-review">
      <div>
        <FileTree
          label="Changed files"
          value={path}
          onValueChange={(next) => setPath(next as Path)}
          files={[
            { path: 'src/format-date.ts', status: 'modified', additions: 2, deletions: 2 },
            { path: 'src/invoice.ts', status: 'modified', additions: 1, deletions: 1 },
          ]}
        />
        <Badge variant={reviewed === 2 ? 'success' : 'neutral'}>{reviewed} of 2 reviewed</Badge>
      </div>
      <div>
        <DiffView
          key={path}
          fileName={path}
          {...CHANGES[path]}
          status={decisions[path]}
          onAccept={() => decide('accepted')}
          onReject={() => decide('rejected')}
        />
        <Terminal
          command="pnpm test"
          exitCode={0}
          duration={2300}
          output={'\u001b[32m✓\u001b[0m format-date.test.ts\n\u001b[1;32m6 passed\u001b[0m\n'}
        />
      </div>
    </div>
  );
}
