import type { CitationSource } from '@heyomyui/ui';

export const INVOICE_DIFF = {
  fileName: 'src/invoices/format-date.ts',
  before: `import type { Invoice } from './types';

export function formatInvoiceDate(invoice: Invoice): string {
  return invoice.issuedAt.toISOString().slice(0, 10);
}
`,
  after: `import type { Invoice } from './types';

export function formatInvoiceDate(invoice: Invoice): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: invoice.customer.timeZone,
  }).format(invoice.issuedAt);
}
`,
};

export const TO_ISO_STRING_SOURCE: CitationSource = {
  title: 'Date.prototype.toISOString()',
  url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString',
  snippet: 'The returned string is always in UTC, whatever time zone the reader is in.',
};
