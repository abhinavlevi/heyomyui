'use client';

import { DiffView, type DiffViewStatus } from '@heyomyui/ui';
import { useState } from 'react';

const BEFORE = `export function formatInvoiceDate(invoice: Invoice): string {
  return invoice.issuedAt.toISOString().slice(0, 10);
}`;

const AFTER = `export function formatInvoiceDate(invoice: Invoice): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: invoice.customer.timeZone,
  }).format(invoice.issuedAt);
}`;

/** Review a change | Pass two strings. The diff is worked out for you. | 640 */
export function Review() {
  const [status, setStatus] = useState<DiffViewStatus>('pending');

  return (
    <DiffView
      fileName="src/invoices/format-date.ts"
      before={BEFORE}
      after={AFTER}
      status={status}
      onAccept={() => setStatus('accepted')}
      onReject={() => setStatus('rejected')}
    />
  );
}

const LONG = Array.from({ length: 24 }, (_, index) => `const value${index} = ${index};`);

/** Long files | Unchanged lines fold away, and open again on click. | 640 */
export function Folded() {
  return (
    <DiffView
      fileName="src/values.ts"
      before={LONG.join('\n')}
      after={LONG.map((line, index) => (index === 12 ? 'const value12 = 120;' : line)).join('\n')}
      contextLines={2}
    />
  );
}
