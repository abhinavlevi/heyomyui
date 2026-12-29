import { Badge, Button, Kbd } from '@heyomyui/ui';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CodeBlock } from '@/components/CodeBlock';
import { ComponentPreview } from '@/components/ComponentPreview';
import { CopyForAgents } from '@/components/CopyForAgents';
import { JsonLd } from '@/components/JsonLd';
import { Toc } from '@/components/Toc';
import {
  COMPONENTS_META,
  getAdjacentComponents,
  getComponentMetaBySlug,
} from '@/data/components-meta';
import { GUIDANCE } from '@/data/guidance';
import { SEARCH_TERMS } from '@/data/search-terms';
import { getExamples } from '@/lib/examples';
import { componentMarkdown } from '@/lib/llms';
import { COMPONENT_SIZES, formatSize } from '@/lib/sizes';
import { pageMetadata, SITE_NAME, SITE_URL } from '@/lib/site';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return COMPONENTS_META.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const doc = getComponentMetaBySlug((await params).slug);
  if (!doc) return {};
  return pageMetadata({
    title: `${SEARCH_TERMS[doc.slug]!.title} Component`,
    description: `${doc.description} Live examples, props and keyboard support.`,
    path: `/components/${doc.slug}`,
    markdownPath: `/md/${doc.slug}`,
  });
}

export default async function ComponentPage({ params }: PageProps) {
  const { slug } = await params;
  const doc = getComponentMetaBySlug(slug);

  if (!doc) {
    notFound();
  }

  const { prev, next } = getAdjacentComponents(slug);
  const guidance = GUIDANCE[slug]!;
  const related = guidance.related.map((item) => getComponentMetaBySlug(item)!);
  const examples = getExamples(slug).map((example) => ({
    ...example,
    id: example.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  }));

  return (
    <div className="hy-component-page">
      {SITE_URL ? (
        <JsonLd
          data={{
            '@graph': [
              {
                '@type': 'TechArticle',
                headline: SEARCH_TERMS[slug]!.title,
                description: doc.description,
                url: `${SITE_URL}/components/${slug}`,
                image: `${SITE_URL}/components/${slug}/opengraph-image`,
                keywords: [doc.name, ...SEARCH_TERMS[slug]!.terms].join(', '),
                isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_URL },
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  ['Home', ''],
                  ['Components', '/components'],
                  [doc.name, `/components/${slug}`],
                ].map(([name, path], index) => ({
                  '@type': 'ListItem',
                  position: index + 1,
                  name,
                  item: `${SITE_URL}${path}`,
                })),
              },
            ],
          }}
        />
      ) : null}
      <article>
        <nav className="hy-breadcrumb" aria-label="Breadcrumb">
          <Link href="/components">Components</Link>
          <span aria-hidden="true">/</span>
          <span>{doc.category}</span>
        </nav>

        <div className="hy-component-page__header">
          <h1 className="hy-page-title">{doc.name}</h1>
          <div className="hy-choice-row">
            <CopyForAgents markdown={componentMarkdown(doc)} />
            <Button asChild size="sm" variant="ghost">
              <a href={`/md/${doc.slug}`}>View .md</a>
            </Button>
          </div>
        </div>
        <p className="hy-page-lead">{doc.description}</p>
        <p className="hy-also">Also called: {SEARCH_TERMS[slug]!.terms.join(', ')}</p>

        <div className="hy-import">
          <CodeBlock title="Import" code={doc.importCode} />
          <p>
            <strong>{formatSize(COMPONENT_SIZES[slug] ?? 0)}</strong> gzipped, without React
          </p>
        </div>

        {examples.map(({ id, name, title, description, width, code }) => (
          <section key={id} id={id}>
            <h2 className="hy-doc-heading">
              <a href={`#${id}`}>{title}</a>
            </h2>
            <p className="hy-doc-text">{description}</p>
            <div className="hy-preview-card hy-example">
              <div className="hy-preview-stage">
                <ComponentPreview slug={slug} name={name} width={width} />
              </div>
              <CodeBlock code={code} />
            </div>
          </section>
        ))}

        <section id="when-to-use">
          <h2 className="hy-doc-heading">
            <a href="#when-to-use">When to use it</a>
          </h2>
          <ul className="hy-notes">
            {guidance.use.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
          {guidance.instead ? (
            <dl className="hy-facts hy-instead">
              {guidance.instead.map(({ when, use }) => (
                <div key={when}>
                  <dt>{when}</dt>
                  <dd>
                    Use{' '}
                    <Link className="hy-section-link" href={`/components/${use}`}>
                      {getComponentMetaBySlug(use)!.name}
                    </Link>
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </section>

        <section id="props">
          <h2 className="hy-doc-heading">
            <a href="#props">Props</a>
          </h2>
          <div className="hy-table-wrap">
            <table className="hy-table">
              <thead>
                <tr>
                  <th scope="col">Prop</th>
                  <th scope="col">Type</th>
                  <th scope="col">Default</th>
                  <th scope="col">Description</th>
                </tr>
              </thead>
              <tbody>
                {doc.props.map((prop) => (
                  <tr key={prop.name}>
                    <td>
                      <code className="hy-inline-code">{prop.name}</code>
                    </td>
                    <td>
                      <code className="hy-type">{prop.type}</code>
                    </td>
                    <td>
                      <code className="hy-type">{prop.defaultValue}</code>
                    </td>
                    <td>{prop.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="accessibility">
          <h2 className="hy-doc-heading">
            <a href="#accessibility">Accessibility</a>
          </h2>
          <ul className="hy-notes">
            {doc.a11yNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          {guidance.keys ? (
            <div className="hy-table-wrap hy-keys">
              <table className="hy-table">
                <thead>
                  <tr>
                    <th scope="col">Key</th>
                    <th scope="col">What it does</th>
                  </tr>
                </thead>
                <tbody>
                  {guidance.keys.map(([key, action]) => (
                    <tr key={key}>
                      <td>
                        <Kbd>{key}</Kbd>
                      </td>
                      <td>{action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
        </section>

        {related.length > 0 ? (
          <section>
            <h2 className="hy-doc-heading">Works well with</h2>
            <div className="hy-choice-row">
              {related.map((item) => (
                <Button key={item.slug} asChild size="sm" variant="outline">
                  <Link href={`/components/${item.slug}`}>{item.name}</Link>
                </Button>
              ))}
            </div>
          </section>
        ) : null}

        <nav className="hy-pager" aria-label="Previous and next component">
          <div>
            {prev ? (
              <Button asChild variant="ghost" size="sm">
                <Link href={`/components/${prev.slug}`}>
                  <ArrowLeft size={14} aria-hidden="true" /> {prev.name}
                </Link>
              </Button>
            ) : null}
          </div>
          <div>
            {next ? (
              <Button asChild variant="ghost" size="sm">
                <Link href={`/components/${next.slug}`}>
                  {next.name} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </Button>
            ) : null}
          </div>
        </nav>
      </article>

      <nav className="hy-toc" aria-label="On this page">
        <Badge variant="accent">{doc.category}</Badge>
        <Toc
          items={[
            ...examples.map(({ id, title }) => ({ id, label: title })),
            { id: 'when-to-use', label: 'When to use it' },
            { id: 'props', label: 'Props' },
            { id: 'accessibility', label: 'Accessibility' },
          ]}
        />
      </nav>
    </div>
  );
}
