import { Button } from '@heyomyui/ui';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Brand',
  description: 'Download the heyomyui logo and see how to use its name, mark and colors.',
  path: '/docs/brand',
});

const ASSETS = [
  { name: 'Logo for light backgrounds', file: 'heyomyui-logo-light.png', surface: '#ffffff' },
  { name: 'Logo for dark backgrounds', file: 'heyomyui-logo-dark.png', surface: '#0c0c0e' },
  { name: 'App icon', file: 'heyomyui-icon.svg', surface: '#f1f3f9' },
  { name: 'Mark, ultramarine', file: 'heyomyui-mark-blue.svg', surface: '#ffffff' },
  { name: 'Mark, white', file: 'heyomyui-mark-white.svg', surface: '#2337ff' },
  { name: 'Mark, ink', file: 'heyomyui-mark-ink.svg', surface: '#f1f3f9' },
];

const COLORS = [
  { name: 'Ultramarine', value: '#2337ff', use: 'The brand color. Actions and the logo.' },
  { name: 'Ink', value: '#171b2d', use: 'Text on light backgrounds.' },
  { name: 'Night', value: '#0c0c0e', use: 'Dark mode canvas.' },
  { name: 'Mist', value: '#e8ebff', use: 'Selected and highlighted areas.' },
];

export default function BrandPage() {
  return (
    <DocPage
      href="/docs/brand"
      title="Brand"
      lead="The mark is the nine-dot glyph from AgentStatus, with seven dots lit to make an H. The logo is a component state."
    >
      <DocHeading>Logo</DocHeading>
      <ul className="hy-assets">
        {ASSETS.map((asset) => (
          <li key={asset.file}>
            <div style={{ backgroundColor: asset.surface }}>
              <img src={`/brand/${asset.file}`} alt="" />
            </div>
            <span>{asset.name}</span>
            <Button asChild size="sm" variant="ghost">
              <a href={`/brand/${asset.file}`} download aria-label={`Download ${asset.name}`}>
                Download
              </a>
            </Button>
          </li>
        ))}
      </ul>

      <DocHeading>Color</DocHeading>
      <ul className="hy-brand-colors">
        {COLORS.map((color) => (
          <li key={color.value}>
            <span aria-hidden="true" style={{ backgroundColor: color.value }} />
            <strong>{color.name}</strong>
            <code>{color.value}</code>
            <p>{color.use}</p>
          </li>
        ))}
      </ul>

      <DocHeading>Using the name and logo</DocHeading>
      <ul className="hy-notes">
        <li>Write heyomyui in lowercase, as one word, even at the start of a sentence.</li>
        <li>Leave at least one dot of empty space around the mark.</li>
        <li>Below 20 pixels, use the favicon. It swaps the dots for a solid H.</li>
        <li>Please do not recolor, rotate or redraw the mark, or use it to imply endorsement.</li>
      </ul>
    </DocPage>
  );
}
