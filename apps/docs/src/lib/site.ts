import type { Metadata } from 'next';

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** Public origin without a trailing slash, or null until one is configured. */
export const SITE_URL: string | null =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') || (host ? `https://${host}` : null);

export const SITE_NAME = 'heyomyui';
export const SITE_TITLE = 'heyomyui: React components for AI agent interfaces';
export const SITE_DESCRIPTION =
  'Open-source React components for AI agents: chat, tool approvals, run traces, multi-agent graphs and diffs, plus everyday parts. Accessible, no Tailwind needed.';

export function pageMetadata(page: {
  title: string;
  description: string;
  path: string;
  markdownPath?: string;
}): Metadata {
  return {
    title: page.title,
    description: page.description,
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      locale: 'en_US',
      ...(SITE_URL ? { url: page.path } : {}),
    },
    alternates: {
      // A canonical that points at localhost would tell search engines to drop the page.
      ...(SITE_URL ? { canonical: page.path } : {}),
      ...(page.markdownPath ? { types: { 'text/markdown': page.markdownPath } } : {}),
    },
  };
}
