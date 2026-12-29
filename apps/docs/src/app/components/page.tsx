import { ComponentGallery } from '@/components/ComponentGallery';
import { COMPONENT_CATEGORIES, COMPONENTS_META } from '@/data/components-meta';
import { getExamples } from '@/lib/examples';
import { COMPONENT_SIZES, formatSize } from '@/lib/sizes';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'React components for AI agents and apps',
  description: `Browse all ${COMPONENTS_META.length} heyomyui React components with live previews, from tool approvals and streaming text to dialogs and data tables.`,
  path: '/components',
});

const ITEMS = COMPONENTS_META.map(({ slug, name, category, description }) => {
  const { name: example, width } = getExamples(slug)[0]!;
  return {
    slug,
    name,
    category,
    description,
    size: formatSize(COMPONENT_SIZES[slug] ?? 0),
    preview: { name: example, width },
  };
});

export default function ComponentsPage() {
  return (
    <div>
      <h1 className="hy-page-title">Components</h1>
      <p className="hy-page-lead">
        {COMPONENTS_META.length} components from one package. Import the ones you need, and only
        those ship. Sizes are gzipped, without React.
      </p>
      <ComponentGallery items={ITEMS} categories={COMPONENT_CATEGORIES} />
    </div>
  );
}
