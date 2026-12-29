import Link from 'next/link';
import { Kbd } from '@heyomyui/ui';
import { DocHeading } from '@/components/DocHeading';
import { DocPage } from '@/components/DocPage';
import { COMPONENTS_META } from '@/data/components-meta';
import { GUIDANCE } from '@/data/guidance';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Accessibility',
  description:
    'What heyomyui handles for keyboard and screen reader users, every keyboard shortcut by component, and what is left for you to check.',
  path: '/docs/accessibility',
});

export default function AccessibilityPage() {
  return (
    <DocPage
      href="/docs/accessibility"
      title="Accessibility"
      lead="Agents change the page on their own, which makes accessibility harder and matter more. Here is what is handled, and what is left to you."
    >
      <DocHeading>What is handled</DocHeading>
      <dl className="hy-facts">
        <div>
          <dt>Keyboard</dt>
          <dd>Everything works without a mouse. Overlays keep focus inside, then return it.</dd>
        </div>
        <div>
          <dt>Announcements</dt>
          <dd>
            New messages, tool results and status changes are announced without moving focus.
            Streaming text is read as received, not letter by letter.
          </dd>
        </div>
        <div>
          <dt>Reduced motion</dt>
          <dd>
            Movement stops or becomes a fade when the system asks for less. Text appears at once.
          </dd>
        </div>
        <div>
          <dt>Color</dt>
          <dd>Status is always written out too. Default accents meet WCAG AA on button labels.</dd>
        </div>
        <div>
          <dt>Approvals</dt>
          <dd>
            Tool arguments cannot be hidden while approval is pending, so nobody approves something
            they have not seen.
          </dd>
        </div>
      </dl>

      <DocHeading>What is left to you</DocHeading>
      <ul className="hy-notes">
        <li>Give each page one h1, and keep headings in order.</li>
        <li>Write labels that say what happens. “Delete run” beats “OK”.</li>
        <li>Check contrast again after changing the accent. The theme studio shows the ratio.</li>
        <li>Try your main task with only a keyboard, then once with a screen reader.</li>
      </ul>

      <DocHeading>Keyboard reference</DocHeading>
      <div className="hy-table-wrap">
        <table className="hy-table hy-table--keys">
          <thead>
            <tr>
              <th scope="col">Component</th>
              <th scope="col">Key</th>
              <th scope="col">What it does</th>
            </tr>
          </thead>
          {COMPONENTS_META.map(({ slug, name }) => {
            const keys = GUIDANCE[slug]?.keys ?? [];
            return keys.length > 0 ? (
              <tbody key={slug}>
                {keys.map(([key, action], index) => (
                  <tr key={key}>
                    {index === 0 ? (
                      <th scope="rowgroup" rowSpan={keys.length}>
                        <Link href={`/components/${slug}`}>{name}</Link>
                      </th>
                    ) : null}
                    <td>
                      <Kbd>{key}</Kbd>
                    </td>
                    <td>{action}</td>
                  </tr>
                ))}
              </tbody>
            ) : null;
          })}
        </table>
      </div>
    </DocPage>
  );
}
