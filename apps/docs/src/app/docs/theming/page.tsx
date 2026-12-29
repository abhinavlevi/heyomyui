import { CodeBlock } from '@/components/CodeBlock';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { ThemeStudio } from '@/components/ThemeStudio';

import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Theming',
  description:
    'Pick an accent color and corner radius, preview heyomyui in light and dark, and copy the generated CSS theme.',
  path: '/docs/theming',
});

export default function ThemingPage() {
  return (
    <DocPage
      href="/docs/theming"
      title="Theming"
      lead="Pick an accent and a radius, check the result in light and dark, then copy the CSS into your app."
    >
      <ThemeStudio />

      <DocHeading>Add the CSS</DocHeading>
      <p className="hy-doc-text">
        Paste the studio output into a stylesheet that loads after{' '}
        <code className="hy-inline-code">@heyomyui/ui/styles.css</code>. Wrap your app in{' '}
        <code className="hy-inline-code">ThemeProvider</code> to switch between light, dark and
        system.
      </p>

      <DocHeading>Prevent a flash on load</DocHeading>
      <p className="hy-doc-text">
        With server rendering, this script sets the saved theme before the first paint.
      </p>
      <div className="hy-preview-card">
        <CodeBlock
          code={`import { getThemeScript } from '@heyomyui/themes/script';

// Inside your RootLayout <head>:
<script dangerouslySetInnerHTML={{ __html: getThemeScript() }} />`}
        />
      </div>
    </DocPage>
  );
}
