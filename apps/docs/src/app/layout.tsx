import './globals.css';
import { ThemeProvider } from '@heyomyui/themes';
import { getThemeScript } from '@heyomyui/themes/script';
import { Toaster } from '@heyomyui/ui';
import type { Metadata, Viewport } from 'next';
import { Funnel_Display, Inter, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { DocsShell } from '@/components/DocsShell';
import { COMPONENT_CATEGORIES, COMPONENTS_META } from '@/data/components-meta';
import { resolveGitHubRepoSlug } from '@/lib/github';
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from '@/lib/site';

const inter = Inter({
  subsets: ['latin'],
  variable: '--hy-font-sans',
  display: 'swap',
});

const funnelDisplay = Funnel_Display({
  subsets: ['latin'],
  variable: '--hy-font-display',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--hy-font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL ?? 'http://localhost:3000'),
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  // Proves ownership to Google Search Console and Bing Webmaster Tools.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
};

/** Only the names. Descriptions and props stay on the server. */
const NAV = COMPONENT_CATEGORIES.map((category) => ({
  name: category,
  items: COMPONENTS_META.filter((item) => item.category === category).map(({ slug, name }) => ({
    slug,
    name,
  })),
}));

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0c0e' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const repoSlug = resolveGitHubRepoSlug();
  const githubUrl = repoSlug ? `https://github.com/${repoSlug}` : null;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${funnelDisplay.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: getThemeScript({ defaultTheme: 'light' }) }} />
      </head>
      <body>
        <ThemeProvider defaultTheme="light">
          <DocsShell components={NAV} githubUrl={githubUrl}>
            {children}
          </DocsShell>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
