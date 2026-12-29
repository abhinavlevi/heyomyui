import { COMPONENTS_META, getComponentMetaBySlug } from '@/data/components-meta';
import { componentMarkdown } from '@/lib/llms';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return COMPONENTS_META.map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const component = getComponentMetaBySlug((await params).slug);
  if (!component) return new Response('Component not found', { status: 404 });
  return new Response(componentMarkdown(component), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
