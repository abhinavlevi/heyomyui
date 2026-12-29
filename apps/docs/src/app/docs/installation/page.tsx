import { CodeBlock } from '@/components/CodeBlock';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { InstallTabs } from '@/components/InstallTabs';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Install heyomyui with npm, pnpm, yarn or bun',
  description:
    'Install heyomyui in a React or Next.js project with pnpm, npm, yarn or bun, then add the styles and ThemeProvider.',
  path: '/docs/installation',
});

export default function InstallationPage() {
  return (
    <DocPage
      href="/docs/installation"
      title="Installation"
      lead="Three steps, for any project on React 18.2 or newer."
    >
      <DocHeading>1. Install the packages</DocHeading>
      <InstallTabs />

      <DocHeading>2. Add the styles and provider</DocHeading>
      <p className="hy-doc-text">
        In Next.js this goes in <code className="hy-inline-code">app/layout.tsx</code>. Anywhere
        else, use the file that renders your app.
      </p>
      <div className="hy-preview-card">
        <CodeBlock
          code={`import '@heyomyui/themes/css';
import '@heyomyui/ui/styles.css';
import { ThemeProvider } from '@heyomyui/themes';
import { Toaster } from '@heyomyui/ui';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider defaultTheme="system">
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}`}
        />
      </div>

      <DocHeading>3. Use a component</DocHeading>
      <div className="hy-preview-card">
        <CodeBlock
          code={`import { AgentStatus, Button } from '@heyomyui/ui';

export function Example() {
  return (
    <>
      <AgentStatus state="thinking" />
      <Button>Stop</Button>
    </>
  );
}`}
        />
      </div>

      <DocHeading>Using Next.js? Add one line</DocHeading>
      <p className="hy-doc-text">
        Next.js needs a hint to leave out the components you do not import in server components.
        Vite and other bundlers do it on their own.
      </p>
      <div className="hy-preview-card">
        <CodeBlock
          title="next.config.mjs"
          code={`const nextConfig = {
  experimental: { optimizePackageImports: ['@heyomyui/ui'] },
};

export default nextConfig;`}
        />
      </div>

      <DocHeading>Already using Tailwind?</DocHeading>
      <p className="hy-doc-text">
        Keep it. heyomyui does not need Tailwind, but its{' '}
        <code className="hy-inline-code">.hy-*</code> classes sit alongside it, and every component
        accepts a <code className="hy-inline-code">className</code>.
      </p>
    </DocPage>
  );
}
