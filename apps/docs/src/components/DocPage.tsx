import { Button } from '@heyomyui/ui';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { DOCS_LINKS, type DocsHref } from '@/data/docs-nav';
import { SITE_URL } from '@/lib/site';
import { JsonLd } from './JsonLd';

/** Shared template for every guide: title, lead, content, and links to the next guide. */
export function DocPage({
  href,
  title,
  lead,
  children,
}: {
  href: DocsHref;
  title: string;
  lead: ReactNode;
  children: ReactNode;
}) {
  const index = DOCS_LINKS.findIndex((link) => link.href === href);
  const prev = DOCS_LINKS[index - 1];
  const next = DOCS_LINKS[index + 1] ?? { href: '/components', label: 'Components' };

  return (
    <article className="hy-doc">
      {SITE_URL ? (
        <JsonLd
          data={{
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
              { '@type': 'ListItem', position: 2, name: title, item: `${SITE_URL}${href}` },
            ],
          }}
        />
      ) : null}
      <h1 className="hy-page-title">{title}</h1>
      <p className="hy-page-lead">{lead}</p>
      {children}
      <nav className="hy-pager" aria-label="Previous and next guide">
        <div>
          {prev ? (
            <Button asChild variant="ghost" size="sm">
              <Link href={prev.href}>
                <ArrowLeft size={14} aria-hidden="true" /> {prev.label}
              </Link>
            </Button>
          ) : null}
        </div>
        <Button asChild variant="ghost" size="sm">
          <Link href={next.href}>
            {next.label} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </Button>
      </nav>
    </article>
  );
}
