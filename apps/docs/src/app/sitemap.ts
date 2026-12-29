import type { MetadataRoute } from 'next';
import { COMPONENTS_META } from '@/data/components-meta';
import { DOCS_LINKS } from '@/data/docs-nav';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!SITE_URL) {
    console.warn('sitemap.xml is empty. Set NEXT_PUBLIC_SITE_URL to the public address.');
    return [];
  }
  return [
    '/',
    '/components',
    ...DOCS_LINKS.map((link) => link.href),
    ...COMPONENTS_META.map((component) => `/components/${component.slug}`),
  ].map((path) => ({ url: `${SITE_URL}${path === '/' ? '' : path}` }));
}
