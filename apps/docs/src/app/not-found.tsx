import { Button } from '@heyomyui/ui';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div>
      <h1 className="hy-page-title">This page does not exist</h1>
      <p className="hy-page-lead">
        The address may have changed. Press ⌘K or Ctrl K to search, or start from one of these.
      </p>
      <div className="hy-choice-row">
        <Button asChild>
          <Link href="/components">Browse components</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/docs/introduction">Read the introduction</Link>
        </Button>
      </div>
    </div>
  );
}
