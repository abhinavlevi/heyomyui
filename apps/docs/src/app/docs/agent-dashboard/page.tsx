import Link from 'next/link';
import { CodeBlock } from '@/components/CodeBlock';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { AgentConsole } from '@/examples/guides/agent-console';
import { getGuideSource } from '@/lib/examples';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Build an AI agent dashboard in React',
  description:
    'Show multi-agent handoffs, a trace of every model and tool call, and usage over time in React. Live example with full source, for any agent framework.',
  path: '/docs/agent-dashboard',
});

export default function AgentDashboardPage() {
  return (
    <DocPage
      href="/docs/agent-dashboard"
      title="Build an agent dashboard"
      lead="Chat shows what an agent says. A dashboard shows what it did, how long it took, and where it got stuck."
    >
      <DocHeading>Try it</DocHeading>
      <p className="hy-doc-text">
        Play the run. Two agents work at the same time, and the writer waits for both.
      </p>
      <div className="hy-preview-card hy-guide-demo">
        <AgentConsole />
      </div>

      <DocHeading>Three questions, three parts</DocHeading>
      <dl className="hy-facts">
        <div>
          <dt>Who is busy?</dt>
          <dd>
            <Link className="hy-section-link" href="/components/agent-graph">
              AgentGraph
            </Link>{' '}
            places agents in columns from the links you pass. You never set a position.
          </dd>
        </div>
        <div>
          <dt>Where did the time go?</dt>
          <dd>
            <Link className="hy-section-link" href="/components/run-timeline">
              RunTimeline
            </Link>{' '}
            draws each model and tool call on one time axis, so work done in parallel is easy to
            see.
          </dd>
        </div>
        <div>
          <dt>Is it getting better?</dt>
          <dd>
            <Link className="hy-section-link" href="/components/dot-chart">
              DotChart
            </Link>{' '}
            shows runs, cost or errors over time.
          </dd>
        </div>
      </dl>

      <DocHeading>Turn your traces into spans</DocHeading>
      <p className="hy-doc-text">
        Most tracing tools record a start, an end and a parent for each step. Subtract the start of
        the run, and you have what RunTimeline needs.
      </p>
      <div className="hy-preview-card">
        <CodeBlock
          code={`const spans = trace.map((step) => ({
  id: step.id,
  parentId: step.parentId,
  name: step.name,
  kind: step.type === 'llm' ? 'model' : 'tool',
  start: step.startedAt - run.startedAt,
  end: step.endedAt ? step.endedAt - run.startedAt : undefined,
  status: step.error ? 'error' : undefined,
}));`}
        />
      </div>

      <DocHeading>The full example</DocHeading>
      <div className="hy-preview-card">
        <CodeBlock title="agent-console.tsx" code={getGuideSource('agent-console.tsx')} />
      </div>

      <DocHeading>Make it useful</DocHeading>
      <ul className="hy-notes">
        <li>Lead with what needs a person: a failed step or an approval that is waiting.</li>
        <li>Let people open a step to read its input and output. Pass onSelect to the timeline.</li>
        <li>Name steps after what they do. “Check totals” beats “llm_call_3”.</li>
      </ul>
    </DocPage>
  );
}
