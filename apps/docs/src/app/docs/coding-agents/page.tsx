import { CodeBlock } from '@/components/CodeBlock';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Use heyomyui with coding agents: MCP server and skill',
  description:
    'Let Claude Code, Cursor and other coding agents install heyomyui and look up its components, with one command, an MCP server, a skill and Markdown docs.',
  path: '/docs/coding-agents',
});

export default function CodingAgentsPage() {
  return (
    <DocPage
      href="/docs/coding-agents"
      title="Use it with coding agents"
      lead="Agents write better code when they can look things up. One command gives yours the real props and examples, so it does not have to guess."
    >
      <DocHeading>Set up with one command</DocHeading>
      <p className="hy-doc-text">
        Run this in your app, or ask your agent to. It installs the packages with the package
        manager you already use, then writes the two files below.
      </p>
      <div className="hy-preview-card">
        <CodeBlock language="bash" code="npx heyomyui init" />
      </div>
      <dl className="hy-facts">
        <div>
          <dt>AGENTS.md</dt>
          <dd>
            Short notes on how to use heyomyui. If you have a CLAUDE.md, the notes go there too.
            Your own text is left alone.
          </dd>
        </div>
        <div>
          <dt>.mcp.json</dt>
          <dd>Adds the docs server to your project. Servers you already have stay.</dd>
        </div>
      </dl>
      <p className="hy-doc-text">
        Add <code className="hy-inline-code">--dry-run</code> to see the changes first.
      </p>

      <DocHeading>Or paste this to your agent</DocHeading>
      <div className="hy-preview-card">
        <CodeBlock
          title="Prompt"
          language="md"
          code={`Set up heyomyui in this React app.

1. Run \`npx heyomyui init\`, then follow the last step it prints to add the styles and provider.
2. Before you use a component, read its docs with \`npx heyomyui docs <name>\`. Do not guess props.
3. Add a page with a PromptInput, a Conversation, and a ToolCall that waits for approval.
4. Run the type check and fix anything it finds.`}
        />
      </div>

      <DocHeading>Connect the MCP server yourself</DocHeading>
      <p className="hy-doc-text">
        In Claude Code, use the command. In Cursor and other tools that read a JSON file, add the
        server to it.
      </p>
      <div className="hy-preview-card">
        <CodeBlock language="bash" code="claude mcp add heyomyui -- npx -y heyomyui mcp" />
      </div>
      <div className="hy-preview-card">
        <CodeBlock
          title="mcp.json"
          language="json"
          code={`{
  "mcpServers": {
    "heyomyui": { "command": "npx", "args": ["-y", "heyomyui", "mcp"] }
  }
}`}
        />
      </div>
      <p className="hy-doc-text">
        It runs on your computer, reads docs that ship inside the package, and sends nothing
        anywhere. Your agent gets four tools:
      </p>
      <dl className="hy-facts">
        <div>
          <dt>search_components</dt>
          <dd>Finds a component by purpose. “modal” finds Dialog.</dd>
        </div>
        <div>
          <dt>get_component</dt>
          <dd>Props, examples, keys and accessibility notes for one component.</dd>
        </div>
        <div>
          <dt>get_setup</dt>
          <dd>Install steps and the rules to follow.</dd>
        </div>
        <div>
          <dt>get_guides</dt>
          <dd>Working code for streaming agent events and for a form.</dd>
        </div>
      </dl>

      <DocHeading>Add the skill</DocHeading>
      <p className="hy-doc-text">
        A skill tells an agent when to reach for heyomyui and which part fits. Copy{' '}
        <code className="hy-inline-code">skills/heyomyui</code> from the repository into your
        project. For Claude Code, that is{' '}
        <code className="hy-inline-code">.claude/skills/heyomyui</code>.
      </p>

      <DocHeading>Without installing anything</DocHeading>
      <dl className="hy-facts">
        <div>
          <dt>/llms.txt</dt>
          <dd>An index of every component and guide.</dd>
        </div>
        <div>
          <dt>/llms-full.txt</dt>
          <dd>All the docs in one file.</dd>
        </div>
        <div>
          <dt>/md/tool-call</dt>
          <dd>One component as Markdown. Every component page has a button to copy it.</dd>
        </div>
      </dl>
    </DocPage>
  );
}
