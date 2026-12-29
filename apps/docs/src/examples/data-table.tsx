'use client';

import { Badge, Button, DataTable, type DataTableColumn } from '@heyomyui/ui';
import { useState } from 'react';

interface Run {
  id: string;
  name: string;
  status: 'Passed' | 'Failed';
  tokens: number;
  startedAt: Date;
}

const RUNS: Run[] = [
  { id: '1', name: 'eval-2', status: 'Passed', tokens: 18200, startedAt: new Date(2026, 3, 9) },
  { id: '2', name: 'eval-10', status: 'Failed', tokens: 4100, startedAt: new Date(2026, 10, 2) },
  { id: '3', name: 'eval-1', status: 'Passed', tokens: 96400, startedAt: new Date(2025, 8, 21) },
  { id: '4', name: 'eval-7', status: 'Passed', tokens: 32750, startedAt: new Date(2026, 6, 14) },
];

const COLUMNS: DataTableColumn<Run>[] = [
  { id: 'name', header: 'Run', accessorKey: 'name', sortable: true },
  {
    id: 'status',
    header: 'Status',
    accessorKey: 'status',
    sortable: true,
    cell: (run) => (
      <Badge size="sm" dot variant={run.status === 'Passed' ? 'success' : 'danger'}>
        {run.status}
      </Badge>
    ),
  },
  {
    id: 'startedAt',
    header: 'Started',
    accessorKey: 'startedAt',
    sortable: true,
    cell: (run) => run.startedAt.toLocaleDateString('en-GB', { dateStyle: 'medium' }),
  },
  {
    id: 'tokens',
    header: 'Tokens',
    accessorKey: 'tokens',
    sortable: true,
    align: 'right',
    cell: (run) => run.tokens.toLocaleString('en-US'),
  },
];

/** Search, sort and select | Dates sort by time, and eval-2 comes before eval-10. | 720 */
export function Basic() {
  return (
    <DataTable
      caption="Evaluation runs"
      data={RUNS}
      columns={COLUMNS}
      getRowId={(run) => run.id}
      defaultSort={{ columnId: 'startedAt', direction: 'desc' }}
      searchable
      searchPlaceholder="Search runs"
      selectable
      pageSize={3}
    />
  );
}

/** Loading | Placeholder rows hold the layout. A refresh dims the rows already there. | 720 */
export function Loading() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <DataTable
        caption="Evaluation runs"
        data={loaded ? RUNS : []}
        columns={COLUMNS}
        loading={!loaded}
        pageSize={4}
      />
      <div>
        <Button size="sm" variant="outline" onClick={() => setLoaded(!loaded)}>
          {loaded ? 'Load again' : 'Finish loading'}
        </Button>
      </div>
    </>
  );
}
