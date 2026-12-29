'use client';

import { Citation, SourceList, type CitationSource } from '@heyomyui/ui';

const SOURCES: CitationSource[] = [
  {
    title: 'Date.prototype.toISOString()',
    url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString',
    snippet: 'The returned string is always in UTC, whatever time zone the reader is in.',
  },
  { title: 'Billing runbook, page 4', snippet: 'Invoices show the customer’s local date.' },
];

/** In a sentence | Open a marker to check the source without leaving the page. | 460 */
export function Inline() {
  return (
    <p style={{ margin: 0, lineHeight: 1.7 }}>
      toISOString always returns UTC, so a morning in Auckland prints as the day before.
      <Citation index={1} source={SOURCES[0]!} /> Invoices should show the local date.
      <Citation index={2} source={SOURCES[1]!} />
    </p>
  );
}

/** Source list | Put it under the answer, in the same order. | 460 */
export function List() {
  return <SourceList sources={SOURCES} />;
}
