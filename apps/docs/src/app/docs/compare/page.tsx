import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'heyomyui vs AI Elements, assistant-ui and CopilotKit',
  description:
    'An honest comparison of React libraries for AI interfaces: AI Elements, assistant-ui, CopilotKit and heyomyui. What each is for, and when to pick another one.',
  path: '/docs/compare',
});

export default function ComparePage() {
  return (
    <DocPage
      href="/docs/compare"
      title="How heyomyui compares"
      lead="There are good libraries for AI interfaces, and some have been around much longer than this one. Here is when to choose each."
    >
      <DocHeading>At a glance</DocHeading>
      <div className="hy-table-wrap">
        <table className="hy-table">
          <thead>
            <tr>
              <th scope="col">Library</th>
              <th scope="col">What it is</th>
              <th scope="col">Choose it when</th>
            </tr>
          </thead>
          <tbody>
            {[
              [
                'heyomyui',
                'A React package of agent parts and everyday parts, styled with plain CSS',
                'You want approvals, traces, multi-agent views and normal app parts in one style, without Tailwind',
              ],
              [
                'AI Elements',
                'A component registry from Vercel, built on top of shadcn/ui',
                'Your project already uses shadcn/ui, and you want the code in your repository',
              ],
              [
                'assistant-ui',
                'A TypeScript and React library for AI chat',
                'Chat is the product, and you want its state handled for you',
              ],
              [
                'CopilotKit',
                'A frontend stack for agents, for React, Angular and more',
                'You want a framework that also connects the agent to your app',
              ],
            ].map(([name, what, when]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{what}</td>
                <td>{when}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="hy-doc-text">
        Checked in December 2026 against how each project describes itself. If something is out of
        date, please open an issue.
      </p>

      <DocHeading>When heyomyui is the wrong choice</DocHeading>
      <ul className="hy-notes">
        <li>You need a library with years of production use. This one is new.</li>
        <li>You want threads, saved history and message state managed for you. We only draw it.</li>
        <li>You build with Vue, Svelte, Angular or React Native.</li>
        <li>You want to own and edit the source of each component.</li>
      </ul>

      <DocHeading>Where it is different</DocHeading>
      <ul className="hy-notes">
        <li>Plain CSS with custom properties. Tailwind is optional.</li>
        <li>Views for watching agents, not only chatting: AgentGraph, RunTimeline and DotChart.</li>
        <li>An installed package, so fixes arrive with an update.</li>
        <li>Any model, SDK or backend, because nothing here makes a request.</li>
      </ul>
    </DocPage>
  );
}
