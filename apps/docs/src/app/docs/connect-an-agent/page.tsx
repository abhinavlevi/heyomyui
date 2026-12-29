import Link from 'next/link';
import { CodeBlock } from '@/components/CodeBlock';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { AgentChat } from '@/examples/guides/agent-chat';
import { getGuideSource } from '@/lib/examples';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'React AI chat UI with streaming and tool approval',
  description:
    'Turn a stream of agent events into a React interface with reasoning, tool calls, approvals and streaming text. Works with any model or backend.',
  path: '/docs/connect-an-agent',
});

export default function ConnectAgentPage() {
  return (
    <DocPage
      href="/docs/connect-an-agent"
      title="Connect an agent"
      lead="Your server streams events, a small function folds them into state, and the components draw that state. This works with any model."
    >
      <DocHeading>Try it</DocHeading>
      <p className="hy-doc-text">
        Send the message, then approve or deny the refund. The demo server is a script in this page,
        but the bytes it streams are read the same way as real ones.
      </p>
      <div className="hy-preview-card hy-guide-demo">
        <AgentChat />
      </div>

      <DocHeading>1. Decide what the server sends</DocHeading>
      <p className="hy-doc-text">
        One JSON object per line is enough. If you use an SDK, translate its events into these on
        the server, so a change of model never touches the interface. The same file turns each event
        into state.
      </p>
      <div className="hy-preview-card">
        <CodeBlock title="agent-events.ts" code={getGuideSource('agent-events.ts')} />
      </div>

      <DocHeading>2. Draw the state</DocHeading>
      <p className="hy-doc-text">
        Replace <code className="hy-inline-code">demoFetch</code> with a real request and the rest
        stays as it is.
      </p>
      <div className="hy-preview-card">
        <CodeBlock title="agent-chat.tsx" code={getGuideSource('agent-chat.tsx')} />
      </div>

      <DocHeading>3. Stream from a route</DocHeading>
      <p className="hy-doc-text">
        This is a Next.js route handler. <code className="hy-inline-code">runAgent</code> is your
        code: anything that yields the events above.
      </p>
      <div className="hy-preview-card">
        <CodeBlock
          title="app/api/agent/route.ts"
          code={`import { runAgent } from '@/lib/run-agent';

export async function POST(request: Request) {
  const input = await request.json();
  const encoder = new TextEncoder();
  const events = runAgent(input, request.signal);

  const body = new ReadableStream({
    async pull(controller) {
      const { done, value } = await events.next();
      if (done) controller.close();
      else controller.enqueue(encoder.encode(JSON.stringify(value) + '\\n'));
    },
  });

  return new Response(body, { headers: { 'Content-Type': 'application/x-ndjson' } });
}`}
        />
      </div>

      <DocHeading>Before you ship</DocHeading>
      <ul className="hy-notes">
        <li>
          Check approvals on the server. The Approve button records a decision, but your backend
          must refuse to run the tool without one.
        </li>
        <li>
          Treat tool output and citations as untrusted. Components render them as text, and{' '}
          <Link className="hy-section-link" href="/components/citation">
            Citation
          </Link>{' '}
          only links to web addresses.
        </li>
        <li>Pass the abort signal to your model call, so Stop also stops the cost.</li>
        <li>Send an error event when something fails. Silence looks the same as thinking.</li>
      </ul>
    </DocPage>
  );
}
