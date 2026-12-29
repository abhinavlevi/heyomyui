import { JsonLd } from '@/components/JsonLd';
import { ComponentGallery } from '@/components/ComponentGallery';
import { COMPONENT_CATEGORIES, COMPONENTS_META } from '@/data/components-meta';
import { SEARCH_TERMS } from '@/data/search-terms';
import { getExamples } from '@/lib/examples';
import { COMPONENT_SIZES, formatSize } from '@/lib/sizes';
import { pageMetadata, SITE_URL } from '@/lib/site';

export const metadata = pageMetadata({
  title: `${COMPONENTS_META.length} React components for AI agents and apps`,
  description: `Browse all ${COMPONENTS_META.length} heyomyui React components with live previews, from tool approvals and streaming text to dialogs and data tables.`,
  path: '/components',
});

/** Shown first, because they are what people will not find elsewhere. */
const FEATURED = ['agent-graph', 'voice-wave', 'agent-question', 'run-timeline', 'tool-call'];
const rank = (slug: string) => FEATURED.indexOf(slug) + 1 || FEATURED.length + 1;

const ITEMS = [...COMPONENTS_META]
  .sort((a, b) => rank(a.slug) - rank(b.slug))
  .map(({ slug, name, category, description }) => {
    const { name: example, width } = getExamples(slug)[0]!;
    return {
      slug,
      name,
      category,
      description,
      terms: SEARCH_TERMS[slug]!.terms.join(' '),
      size: formatSize(COMPONENT_SIZES[slug] ?? 0),
      preview: { name: example, width },
    };
  });

export default function ComponentsPage() {
  return (
    <div>
      {SITE_URL ? (
        <JsonLd
          data={{
            '@type': 'ItemList',
            name: 'heyomyui components',
            itemListElement: COMPONENTS_META.map(({ slug, name }, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name,
              url: `${SITE_URL}/components/${slug}`,
            })),
          }}
        />
      ) : null}
      <h1 className="hy-page-title">Components</h1>
      <p className="hy-page-lead">
        {COMPONENTS_META.length} components from one package. Import the ones you need, and only
        those ship. Sizes are gzipped, without React.
      </p>
      <ComponentGallery items={ITEMS} categories={COMPONENT_CATEGORIES} />
    </div>
  );
}
