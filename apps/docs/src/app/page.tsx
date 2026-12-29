import { Button } from '@heyomyui/ui';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentDiscovery } from '@/components/ComponentDiscovery';
import { DotWordmark } from '@/components/DotWordmark';
import { EventsToUi } from '@/components/EventsToUi';
import { GitHubCommunity } from '@/components/GitHubCommunity';
import { HomeHero } from '@/components/HomeHero';
import { HomeShowcase } from '@/components/HomeShowcase';
import { ImportCost } from '@/components/ImportCost';
import { InstallCommandPill } from '@/components/InstallCommandPill';
import { JsonLd } from '@/components/JsonLd';
import { PartsShowcase } from '@/components/PartsShowcase';
import { ThemeStudio } from '@/components/ThemeStudio';
import { AgentConsole } from '@/examples/guides/agent-console';
import { COMPONENTS_META, getComponentMetaBySlug } from '@/data/components-meta';
import { FAQ } from '@/data/faq';
import { getGitHubCommunityData } from '@/lib/github';
import { componentMarkdown } from '@/lib/llms';
import { COMPONENT_SIZES, TOTAL_SIZE } from '@/lib/sizes';
import { pageMetadata, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  ...pageMetadata({ title: SITE_TITLE, description: SITE_DESCRIPTION, path: '/' }),
  title: { absolute: SITE_TITLE },
};

export default async function HomePage() {
  const githubData = await getGitHubCommunityData();
  const markdownSample = componentMarkdown(getComponentMetaBySlug('tool-call')!)
    .split('\n')
    .slice(0, 18)
    .join('\n');

  return (
    <>
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'WebSite',
              name: SITE_NAME,
              description: SITE_DESCRIPTION,
              ...(SITE_URL ? { url: SITE_URL } : {}),
            },
            {
              '@type': 'SoftwareSourceCode',
              name: SITE_NAME,
              description: SITE_DESCRIPTION,
              programmingLanguage: 'TypeScript',
              runtimePlatform: 'React',
              license: 'https://opensource.org/license/mit',
              ...('repoUrl' in githubData ? { codeRepository: githubData.repoUrl } : {}),
            },
            {
              '@type': 'FAQPage',
              mainEntity: FAQ.map(({ question, answer }) => ({
                '@type': 'Question',
                name: question,
                acceptedAnswer: { '@type': 'Answer', text: answer },
              })),
            },
          ],
        }}
      />
      <HomeHero componentCount={COMPONENTS_META.length} />

      <div className="hy-home-container">
        <section className="hy-home-section">
          <div className="hy-section-intro">
            <h2 className="hy-section-title">Your events in, an interface out</h2>
            <p>
              Agents emit events. Map each one to a component and people can follow along. Step
              through a refund to see how, or{' '}
              <Link className="hy-section-link" href="/docs/connect-an-agent">
                read the guide
              </Link>
              .
            </p>
          </div>
          <EventsToUi />
        </section>

        <section className="hy-home-section">
          <div className="hy-section-intro">
            <h2 className="hy-section-title">See every agent at work</h2>
            <p>
              When several agents share a job, chat is not enough. Follow the handoffs, find the
              slow step, and watch usage grow.{' '}
              <Link className="hy-section-link" href="/docs/agent-dashboard">
                Build this dashboard
              </Link>
              .
            </p>
          </div>
          <div className="hy-preview-card">
            <AgentConsole />
          </div>
        </section>

        <PartsShowcase />

        <section id="studio" className="hy-home-section">
          <div className="hy-section-intro">
            <h2 className="hy-section-title">Make it yours in two choices</h2>
            <p>
              Pick an accent and a radius. The rest of the palette, for light and dark, is worked
              out for you.
            </p>
          </div>
          <ThemeStudio />
        </section>

        <section className="hy-home-section">
          <div className="hy-section-intro">
            <h2 className="hy-section-title">Only pay for what you import</h2>
            <p>
              Each dot is a kilobyte. Pick the parts you need and see what they add to your app.
            </p>
          </div>
          <ImportCost sizes={COMPONENT_SIZES} total={TOTAL_SIZE} />
        </section>

        <section className="hy-home-section hy-split">
          <div className="hy-section-intro">
            <h2 className="hy-section-title">Your coding agent can read the docs too</h2>
            <p>
              Every component page is also plain Markdown, with props, examples and accessibility
              notes. Run <code className="hy-inline-code">npx heyomyui init</code> and your agent
              can search and read them on its own.
            </p>
            <div className="hy-choice-row">
              <Button asChild size="sm" variant="secondary">
                <a href="/llms.txt">Open llms.txt</a>
              </Button>
              <Button asChild size="sm" variant="ghost">
                <Link href="/docs/coding-agents">Connect your agent</Link>
              </Button>
            </div>
          </div>
          <div className="hy-preview-card" data-theme="dark">
            <CodeBlock language="md" code={markdownSample} />
          </div>
        </section>

        <section className="hy-home-section">
          <div className="hy-section-intro">
            <h2 className="hy-section-title">The everyday parts are here as well</h2>
            <p>This team page works. Invite someone, sort the table, or reset it.</p>
          </div>
          <HomeShowcase />
        </section>
      </div>

      <ComponentDiscovery />

      <div className="hy-home-container">
        <section id="community" className="hy-home-section">
          <div className="hy-section-header">
            <h2 className="hy-section-title">Open source, MIT licensed</h2>
            <Link href="/docs/open-source" className="hy-section-link">
              How to contribute
            </Link>
          </div>
          <GitHubCommunity data={githubData} />
        </section>

        <section className="hy-home-section hy-split hy-split--top">
          <h2 className="hy-section-title">Questions people ask first</h2>
          <div className="hy-faq">
            {FAQ.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <section className="hy-band hy-closing">
        <DotWordmark />
        <div className="hy-closing__inner">
          <h2 className="hy-section-title">Build the agent. The interface is ready.</h2>
          <div className="hy-hero__actions">
            <Button asChild size="lg">
              <Link href="/docs/installation">Get started</Link>
            </Button>
            <InstallCommandPill />
          </div>
        </div>
      </section>
    </>
  );
}
