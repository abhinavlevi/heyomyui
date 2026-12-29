import { COMPONENTS_META, getComponentMetaBySlug } from '@/data/components-meta';
import { SHARE_IMAGE_SIZE, shareImage } from '@/lib/share-image';

export const alt = 'heyomyui component';
export const size = SHARE_IMAGE_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return COMPONENTS_META.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const doc = getComponentMetaBySlug((await params).slug);
  return shareImage(doc?.name ?? 'Components', doc?.description ?? '');
}
