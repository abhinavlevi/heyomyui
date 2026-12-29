import Link from 'next/link';
import { CodeBlock } from '@/components/CodeBlock';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { CodeReview } from '@/examples/guides/code-review';
import { getGuideSource } from '@/lib/examples';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Build a coding agent UI in React',
  description:
    'A React interface for coding agents: changed files, a diff with accept and reject, and terminal output with ANSI colors. Live example and full source.',
  path: '/docs/coding-agent-ui',
});

export default function CodingAgentUiPage() {
  return (
    <DocPage
      href="/docs/coding-agent-ui"
      title="Build a coding agent UI"
      lead="People trust an agent’s code when they can see what changed, read the tests, and say no."
    >
      <DocHeading>Try it</DocHeading>
      <p className="hy-doc-text">Open each file, then accept or reject the change.</p>
      <div className="hy-preview-card hy-guide-demo">
        <CodeReview />
      </div>

      <DocHeading>What each part does</DocHeading>
      <dl className="hy-facts">
        <div>
          <dt>What changed</dt>
          <dd>
            <Link className="hy-section-link" href="/components/file-tree">
              FileTree
            </Link>{' '}
            takes a flat list of paths, so the output of git status is close to what it needs.
          </dd>
        </div>
        <div>
          <dt>Is it right?</dt>
          <dd>
            <Link className="hy-section-link" href="/components/diff-view">
              DiffView
            </Link>{' '}
            compares two strings. You do not have to create a patch.
          </dd>
        </div>
        <div>
          <dt>Does it work?</dt>
          <dd>
            <Link className="hy-section-link" href="/components/terminal">
              Terminal
            </Link>{' '}
            shows the test run as it streams, with its colors and exit code.
          </dd>
        </div>
      </dl>

      <DocHeading>The full example</DocHeading>
      <div className="hy-preview-card">
        <CodeBlock title="code-review.tsx" code={getGuideSource('code-review.tsx')} />
      </div>

      <DocHeading>Good habits</DocHeading>
      <ul className="hy-notes">
        <li>Show the command before it runs when it can change or delete something.</li>
        <li>Keep failed output on screen. It is usually what people came to read.</li>
        <li>Let people review one file at a time, and show how many are left.</li>
      </ul>
    </DocPage>
  );
}
