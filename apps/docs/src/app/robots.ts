import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

/** Open to every crawler, including the ones behind AI assistants. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(SITE_URL ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
