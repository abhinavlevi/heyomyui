import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CodeBlock } from '@/components/CodeBlock';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { resolveGitHubRepoSlug } from '@/lib/github';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Open source',
  description:
    'How to contribute to heyomyui, report an issue, suggest a component, and what the license allows.',
  path: '/docs/open-source',
});

function getLicenseInfo(): { hasRootLicense: boolean; summary: string } {
  try {
    const licensePath = resolve(process.cwd(), '../../LICENSE');
    if (existsSync(licensePath)) {
      const content = readFileSync(licensePath, 'utf8');
      const firstLine = content.split('\n').find((l) => l.trim().length > 0) ?? 'Custom License';
      return { hasRootLicense: true, summary: firstLine.trim() };
    }
  } catch {
    // Ignore fs errors.
  }
  return {
    hasRootLicense: false,
    summary: 'Every published package declares the MIT license in its package.json.',
  };
}

export default function OpenSourcePage() {
  const repoSlug = resolveGitHubRepoSlug();
  const repoUrl = repoSlug ? `https://github.com/${repoSlug}` : null;
  const license = getLicenseInfo();

  return (
    <DocPage
      href="/docs/open-source"
      title="Open source"
      lead="heyomyui is built in the open. Fixes, components and documentation are all welcome."
    >
      <DocHeading>Set up the project</DocHeading>
      <p className="hy-doc-text">
        You need Node.js 20 or newer and pnpm 10 or newer. The full guide is in{' '}
        <code className="hy-inline-code">CONTRIBUTING.md</code>.
      </p>
      <div className="hy-preview-card">
        <CodeBlock language="bash" code={`pnpm install\npnpm build\npnpm dev`} />
      </div>

      <DocHeading>Before you open a pull request</DocHeading>
      <div className="hy-preview-card">
        <CodeBlock
          language="bash"
          code={`pnpm format:check\npnpm lint && pnpm typecheck && pnpm test && pnpm build`}
        />
      </div>
      <ul className="hy-notes">
        <li>Components need exported prop types, keyboard support and an axe-core test.</li>
        <li>Styles use design tokens, so themes keep working.</li>
        <li>Add a preview and a props table to the docs site.</li>
      </ul>

      {repoUrl ? (
        <>
          <DocHeading>Report an issue or suggest a component</DocHeading>
          <p className="hy-doc-text">
            Open an issue on{' '}
            <a className="hy-section-link" href={`${repoUrl}/issues`}>
              {repoSlug}
            </a>
            .
          </p>
        </>
      ) : null}

      <DocHeading>License</DocHeading>
      <p className="hy-doc-text">{license.summary}</p>
    </DocPage>
  );
}
