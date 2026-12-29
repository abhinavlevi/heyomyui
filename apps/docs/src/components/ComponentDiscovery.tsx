import { Button } from '@heyomyui/ui';
import Link from 'next/link';
import { COMPONENT_CATEGORIES, COMPONENTS_META } from '@/data/components-meta';
import { ComponentWall } from './ComponentWall';

/** The full set: a wall of live components, then a link to every page for people and crawlers. */
export function ComponentDiscovery() {
  return (
    <section className="hy-discovery" data-theme="dark">
      <div className="hy-discovery__inner hy-discovery__head">
        <h2 className="hy-section-title">{COMPONENTS_META.length} components, one system</h2>
        <Button asChild size="lg">
          <Link href="/components">Browse them all</Link>
        </Button>
      </div>
      <ComponentWall />
      <div className="hy-discovery__inner hy-index">
        {COMPONENT_CATEGORIES.map((category) => (
          <div key={category}>
            <h3>{category}</h3>
            <ul>
              {COMPONENTS_META.filter((item) => item.category === category).map((item) => (
                <li key={item.slug}>
                  <Link href={`/components/${item.slug}`}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
