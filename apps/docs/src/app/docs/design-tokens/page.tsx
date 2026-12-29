import { darkSemanticTokens, lightSemanticTokens, radii, spacing } from '@heyomyui/tokens';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Design tokens',
  description:
    'Every heyomyui color, spacing and radius token, with its CSS custom property and its light and dark values.',
  path: '/docs/design-tokens',
});

type TokenName = keyof typeof lightSemanticTokens;

const GROUPS: Array<[string, (name: string) => boolean]> = [
  ['Backgrounds', (name) => name.startsWith('bg-')],
  ['Text', (name) => name.startsWith('fg-')],
  ['Borders', (name) => name.startsWith('border-')],
  ['Accent', (name) => name.startsWith('accent') || name === 'focus-ring'],
  ['Status', (name) => /^(success|warning|danger|info)/.test(name)],
];
const NAMES = Object.keys(lightSemanticTokens) as TokenName[];

export default function DesignTokensPage() {
  return (
    <DocPage
      href="/docs/design-tokens"
      title="Design tokens"
      lead={
        <>
          Components never hard-code a color or a corner. They read{' '}
          <code className="hy-inline-code">--hy-*</code> properties, so changing a token changes
          everything that uses it.
        </>
      }
    >
      {GROUPS.map(([title, matches]) => (
        <section key={title}>
          <DocHeading>{title}</DocHeading>
          <ul className="hy-swatches">
            {NAMES.filter(matches).map((name) => (
              <li key={name}>
                <span className="hy-swatches__pair" aria-hidden="true">
                  <span style={{ backgroundColor: lightSemanticTokens['bg-canvas'] }}>
                    <span style={{ backgroundColor: lightSemanticTokens[name] }} />
                  </span>
                  <span style={{ backgroundColor: darkSemanticTokens['bg-canvas'] }}>
                    <span style={{ backgroundColor: darkSemanticTokens[name] }} />
                  </span>
                </span>
                <code>--hy-{name}</code>
                <span>{lightSemanticTokens[name]} light</span>
                <span>{darkSemanticTokens[name]} dark</span>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <DocHeading>Spacing</DocHeading>
      <div className="hy-scale">
        {Object.entries(spacing)
          .filter(([, value]) => value !== '0px')
          .slice(0, 14)
          .map(([name, value]) => (
            <div key={name}>
              <code>--hy-space-{name.replace('.', '_')}</code>
              <span aria-hidden="true" style={{ width: value }} />
              <span>{value}</span>
            </div>
          ))}
      </div>

      <DocHeading>Radius</DocHeading>
      <ul className="hy-radii">
        {Object.entries(radii).map(([name, value]) => (
          <li key={name}>
            <span aria-hidden="true" style={{ borderRadius: value }} />
            <code>--hy-radius-{name}</code>
            <span>{value}</span>
          </li>
        ))}
      </ul>
    </DocPage>
  );
}
