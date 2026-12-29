import Link from 'next/link';
import { CodeBlock } from '@/components/CodeBlock';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { COMPONENT_CATEGORIES, COMPONENTS_META } from '@/data/components-meta';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Introduction',
  description:
    'What heyomyui is, what it includes and how its React components fit into an AI agent product.',
  path: '/docs/introduction',
});

export default function IntroductionPage() {
  return (
    <DocPage
      href="/docs/introduction"
      title="Introduction"
      lead={`heyomyui is an open-source React component library for AI agent interfaces and the software around them. It has ${COMPONENTS_META.length} components, plus themes, hooks and design tokens.`}
    >
      <DocHeading>What makes it different</DocHeading>
      <dl className="hy-facts">
        <div>
          <dt>Agent parts are first class</dt>
          <dd>Tool approvals, plans, reasoning, diffs and citations are ready to use.</dd>
        </div>
        <div>
          <dt>It works with any model</dt>
          <dd>Components render the state you pass them. They never make network calls.</dd>
        </div>
        <div>
          <dt>Accessible from the start</dt>
          <dd>Keyboard support, screen reader labels and reduced motion are built in.</dd>
        </div>
        <div>
          <dt>Plain CSS underneath</dt>
          <dd>
            Theme everything with <code className="hy-inline-code">--hy-*</code> properties. No
            Tailwind needed.
          </dd>
        </div>
      </dl>

      <DocHeading>A first look</DocHeading>
      <p className="hy-doc-text">
        This asks a person before an agent does something. The arguments stay visible until they
        decide.
      </p>
      <div className="hy-preview-card">
        <CodeBlock
          code={`import { ToolCall } from '@heyomyui/ui';

<ToolCall
  name="issue_refund"
  status="awaiting-approval"
  input={{ order: 1042, amount: 240 }}
  onApprove={approve}
  onDeny={deny}
/>`}
        />
      </div>

      <DocHeading>What is included</DocHeading>
      <dl className="hy-facts">
        {COMPONENT_CATEGORIES.map((category) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd className="hy-inline-links">
              {COMPONENTS_META.filter((item) => item.category === category).map((item) => (
                <Link key={item.slug} href={`/components/${item.slug}`}>
                  {item.name}
                </Link>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </DocPage>
  );
}
