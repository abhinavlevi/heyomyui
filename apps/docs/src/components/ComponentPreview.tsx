'use client';

import { Suspense } from 'react';
import { EXAMPLES } from '@/data/components';

/** Renders one example by component slug and function name. */
export function ComponentPreview({
  slug,
  name,
  width,
}: {
  slug: string;
  name: string;
  width?: number;
}) {
  const Examples = EXAMPLES[slug];
  if (!Examples) return null;
  // Its own boundary, so generated ids match the server while the example's code is loading.
  const example = (
    <Suspense>
      <Examples name={name} />
    </Suspense>
  );
  return width ? (
    <div className="hy-example-stack" style={{ maxWidth: width }}>
      {example}
    </div>
  ) : (
    example
  );
}
