import type { CSSProperties } from 'react';
import Link from 'next/link';
import { CodeBlock } from '@/components/CodeBlock';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { ImportCost } from '@/components/ImportCost';
import { COMPONENTS_META } from '@/data/components-meta';
import { COMPONENT_SIZES, CSS_SIZE, formatSize, TOTAL_SIZE } from '@/lib/sizes';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Speed and server rendering',
  description:
    'The measured size of every heyomyui component, how tree-shaking works, and how to use the library with React Server Components.',
  path: '/docs/performance',
});

export default function PerformancePage() {
  const ranked = COMPONENTS_META.map(({ slug, name }) => ({
    slug,
    name,
    size: COMPONENT_SIZES[slug] ?? 0,
  })).sort((a, b) => a.size - b.size);
  const largest = Math.max(...ranked.map(({ size }) => size));

  return (
    <DocPage
      href="/docs/performance"
      title="Speed and server rendering"
      lead="Each component is its own file, so an app ships the ones it imports and leaves out the rest."
    >
      <DocHeading>What your app would add</DocHeading>
      <ImportCost sizes={COMPONENT_SIZES} total={TOTAL_SIZE} />

      <DocHeading>Every component, measured</DocHeading>
      <p className="hy-doc-text">
        Minified and gzipped, with everything it depends on except React. Components share code, so
        using several costs less than the sum. The stylesheet is {formatSize(CSS_SIZE)} and covers
        them all.
      </p>
      <div className="hy-table-wrap">
        <table className="hy-table hy-sizes">
          <thead>
            <tr>
              <th scope="col">Component</th>
              <th scope="col">Size on its own</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map(({ slug, name, size }) => (
              <tr key={slug}>
                <th scope="row">
                  <Link href={`/components/${slug}`}>{name}</Link>
                </th>
                <td>
                  <span
                    className="hy-sizes__bar"
                    style={{ '--hy-size': size / largest } as CSSProperties}
                    aria-hidden="true"
                  />
                  {formatSize(size)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DocHeading>Server components</DocHeading>
      <p className="hy-doc-text">
        Components are marked as client components, so you can import them straight into a server
        component. They still render to HTML on the server. Add{' '}
        <code className="hy-inline-code">&apos;use client&apos;</code> to your own file only when it
        passes a function, such as <code className="hy-inline-code">onClick</code>, or uses state.
      </p>
      <div className="hy-preview-card">
        <CodeBlock
          title="app/runs/page.tsx"
          code={`import { AgentPlan, Badge } from '@heyomyui/ui';
import { getRun } from '@/lib/runs';

// A server component. No 'use client' needed.
export default async function RunPage() {
  const run = await getRun();
  return (
    <>
      <Badge variant="success">{run.status}</Badge>
      <AgentPlan steps={run.steps} />
    </>
  );
}`}
        />
      </div>

      <p className="hy-doc-text">
        Next.js needs one setting to leave out unused components here. On this site it took
        component pages from 194 kB of JavaScript to 114 kB.
      </p>
      <div className="hy-preview-card">
        <CodeBlock
          title="next.config.mjs"
          code={`const nextConfig = {
  experimental: { optimizePackageImports: ['@heyomyui/ui'] },
};

export default nextConfig;`}
        />
      </div>

      <DocHeading>Keep it fast</DocHeading>
      <ul className="hy-notes">
        <li>
          Load rarely used overlays on demand, for example a command palette with{' '}
          <code className="hy-inline-code">next/dynamic</code>. This site does.
        </li>
        <li>
          Set <code className="hy-inline-code">pageSize</code> on a DataTable with more than a few
          hundred rows, so only one page is drawn.
        </li>
        <li>
          While text streams, keep its state close to the message, so the rest of the page does not
          render again with every chunk.
        </li>
        <li>
          Add the{' '}
          <Link className="hy-section-link" href="/docs/theming#prevent-a-flash-on-load">
            theme script
          </Link>
          , so the first paint already has the right colors.
        </li>
      </ul>
    </DocPage>
  );
}
